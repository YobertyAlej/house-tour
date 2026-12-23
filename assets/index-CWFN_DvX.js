(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const kt=-1.55,zn=kt-1,Or=[5.2,15.52],er=[2.46,14.39],tr=[7.56,14.62],Rr=.32,Ho=.548,St=9.6,Fn=St+1.95,gn=Fn+.31,Bn=[zn+.49,(11.2+14.54)/2],Qc=[1.18,3.51,5.73,8.38,Bn[1]-2.18,Bn[1]+2.18],eu=[-1.65,.75,3.33,6.31,8.94,11.56,13.56],Ps=kt-.15,tu=[7.68,9.36,10.82];function nu(i){return i.filter(e=>e.id!=="VEG-002"&&e.id!=="VEG-007").map(e=>e.id==="VEG-001"?{...e,anclaje_xz:[...Or]}:e)}function vh(i){const{terreno:e,cerramientos:t}=i;i.vegetacion=nu(i.vegetacion);const n=t.find(o=>o.id==="CER-002"),r=zn-n.espesor/2,s=r-n.espesor/2;n.desde[0]=n.hasta[0]=r;for(const o of t)["CER-003","CER-008"].includes(o.id)&&(o.desde[0]=r),["CER-001","CER-002","CER-003","CER-006","CER-008"].includes(o.id)&&(o.material_interior=o.material_exterior="arena"),["CER-004","CER-005","CER-007"].includes(o.id)&&(o.material_interior="travertino");for(const o of["franja_frontal","franja_lateral_izquierda","retorno_izquierdo","patio_posterior"]){const a=e[o];a[0][0]=a[3][0]=s}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ga="180",nr={ROTATE:0,DOLLY:1,PAN:2},Ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xh=0,Rl=1,Mh=2,iu=1,ru=2,Ln=3,ii=0,Ft=1,Ut=2,ti=0,ir=1,Go=2,Pl=3,Il=4,yh=5,gi=100,bh=101,Eh=102,Sh=103,Ah=104,Th=200,wh=201,Ch=202,Rh=203,Wo=204,Xo=205,Ph=206,Ih=207,Dh=208,Lh=209,Uh=210,Nh=211,Fh=212,Oh=213,zh=214,jo=0,Yo=1,qo=2,or=3,$o=4,Zo=5,Ko=6,Jo=7,Wa=0,Bh=1,kh=2,ni=0,Vh=1,Hh=2,Gh=3,Wh=4,Xh=5,jh=6,Yh=7,su=300,ar=301,lr=302,Qo=303,ea=304,Gs=306,zr=1e3,Mi=1001,ta=1002,Kt=1003,qh=1004,ts=1005,Zt=1006,Qs=1007,On=1008,pn=1009,ou=1010,au=1011,Br=1012,Xa=1013,Ti=1014,Mn=1015,pr=1016,ja=1017,Ya=1018,kr=1020,lu=35902,cu=35899,uu=1021,hu=1022,dn=1023,Vr=1026,Hr=1027,Ws=1028,qa=1029,du=1030,$a=1031,Za=1033,Is=33776,Ds=33777,Ls=33778,Us=33779,na=35840,ia=35841,ra=35842,sa=35843,oa=36196,aa=37492,la=37496,ca=37808,ua=37809,ha=37810,da=37811,fa=37812,pa=37813,ma=37814,_a=37815,ga=37816,va=37817,xa=37818,Ma=37819,ya=37820,ba=37821,Ea=36492,Sa=36494,Aa=36495,Ta=36283,wa=36284,Ca=36285,Ra=36286,$h=3200,Zh=3201,Ka=0,Kh=1,Jn="",Vt="srgb",cr="srgb-linear",Os="linear",rt="srgb",Ui=7680,Dl=519,Jh=512,Qh=513,ed=514,fu=515,td=516,nd=517,id=518,rd=519,Ll=35044,Ul="300 es",yn=2e3,zs=2001;class Pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nl=1234567;const Pr=Math.PI/180,Gr=180/Math.PI;function Ii(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Ja(i,e){return(i%e+e)%e}function sd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function od(i,e,t){return i!==e?(t-i)/(e-i):0}function Ir(i,e,t){return(1-t)*i+t*e}function ad(i,e,t,n){return Ir(i,e,1-Math.exp(-t*n))}function ld(i,e=1){return e-Math.abs(Ja(i,e*2)-e)}function cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ud(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function dd(i,e){return i+Math.random()*(e-i)}function fd(i){return i*(.5-Math.random())}function pd(i){i!==void 0&&(Nl=i);let e=Nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function md(i){return i*Pr}function _d(i){return i*Gr}function gd(i){return(i&i-1)===0&&i!==0}function vd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Md(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),d=o((e+n)/2),u=s((e-n)/2),h=o((e-n)/2),f=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(a*d,l*u,l*h,a*c);break;case"YZY":i.set(l*h,a*d,l*u,a*c);break;case"ZXZ":i.set(l*u,l*h,a*d,a*c);break;case"XZX":i.set(a*d,l*_,l*f,a*c);break;case"YXY":i.set(l*f,a*d,l*_,a*c);break;case"ZYZ":i.set(l*_,l*f,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Dr={DEG2RAD:Pr,RAD2DEG:Gr,generateUUID:Ii,clamp:He,euclideanModulo:Ja,mapLinear:sd,inverseLerp:od,lerp:Ir,damp:ad,pingpong:ld,smoothstep:cd,smootherstep:ud,randInt:hd,randFloat:dd,randFloatSpread:fd,seededRandom:pd,degToRad:md,radToDeg:_d,isPowerOfTwo:gd,ceilPowerOfTwo:vd,floorPowerOfTwo:xd,setQuaternionFromProperEuler:Md,normalize:It,denormalize:Zi};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vn{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],d=n[r+2],u=n[r+3];const h=s[o+0],f=s[o+1],_=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=f,e[t+2]=_,e[t+3]=v;return}if(u!==v||l!==h||c!==f||d!==_){let m=1-a;const p=l*h+c*f+d*_+u*v,g=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const b=Math.sqrt(x),S=Math.atan2(b,p*g);m=Math.sin(m*S)/b,a=Math.sin(a*S)/b}const M=a*g;if(l=l*m+h*M,c=c*m+f*M,d=d*m+_*M,u=u*m+v*M,m===1-a){const b=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=b,c*=b,d*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],d=n[r+3],u=s[o],h=s[o+1],f=s[o+2],_=s[o+3];return e[t]=a*_+d*u+l*f-c*h,e[t+1]=l*_+d*h+c*u-a*f,e[t+2]=c*_+d*f+a*h-l*u,e[t+3]=d*_-a*u-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(r/2),u=a(s/2),h=l(n/2),f=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=h*d*u+c*f*_,this._y=c*f*u-h*d*_,this._z=c*d*_+h*f*u,this._w=c*d*u-h*f*_;break;case"YXZ":this._x=h*d*u+c*f*_,this._y=c*f*u-h*d*_,this._z=c*d*_-h*f*u,this._w=c*d*u+h*f*_;break;case"ZXY":this._x=h*d*u-c*f*_,this._y=c*f*u+h*d*_,this._z=c*d*_+h*f*u,this._w=c*d*u-h*f*_;break;case"ZYX":this._x=h*d*u-c*f*_,this._y=c*f*u+h*d*_,this._z=c*d*_-h*f*u,this._w=c*d*u+h*f*_;break;case"YZX":this._x=h*d*u+c*f*_,this._y=c*f*u+h*d*_,this._z=c*d*_-h*f*u,this._w=c*d*u-h*f*_;break;case"XZY":this._x=h*d*u-c*f*_,this._y=c*f*u-h*d*_,this._z=c*d*_+h*f*u,this._w=c*d*u+h*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-n*c,this._z=s*d+o*c+n*l-r*a,this._w=o*d-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),d=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*d,this.y=n+l*d+a*c-s*u,this.z=r+l*u+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new D,Fl=new Vn;class Xe{constructor(e,t,n,r,s,o,a,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],f=n[5],_=n[8],v=r[0],m=r[3],p=r[6],g=r[1],x=r[4],M=r[7],b=r[2],S=r[5],T=r[8];return s[0]=o*v+a*g+l*b,s[3]=o*m+a*x+l*S,s[6]=o*p+a*M+l*T,s[1]=c*v+d*g+u*b,s[4]=c*m+d*x+u*S,s[7]=c*p+d*M+u*T,s[2]=h*v+f*g+_*b,s[5]=h*m+f*x+_*S,s[8]=h*p+f*M+_*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*s*d+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,h=a*l-d*s,f=c*s-o*l,_=t*u+n*h+r*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=u*v,e[1]=(r*c-d*n)*v,e[2]=(a*n-r*o)*v,e[3]=h*v,e[4]=(d*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(to.makeScale(e,t)),this}rotate(e){return this.premultiply(to.makeRotation(-e)),this}translate(e,t){return this.premultiply(to.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const to=new Xe;function pu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){const i=Bs("canvas");return i.style.display="block",i}const Ol={};function Wr(i){i in Ol||(Ol[i]=!0,console.warn(i))}function bd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const zl=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ed(){const i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===rt&&(r.r=kn(r.r),r.g=kn(r.g),r.b=kn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Jn?Os:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Wr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Wr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:e,whitePoint:n,transfer:Os,toXYZ:zl,fromXYZ:Bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:zl,fromXYZ:Bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),i}const Je=Ed();function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ni;class Sd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ni===void 0&&(Ni=Bs("canvas")),Ni.width=e.width,Ni.height=e.height;const r=Ni.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ni}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=kn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ad=0;class Qa{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(no(r[o].image)):s.push(no(r[o]))}else s=no(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function no(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Td=0;const io=new D;class Rt extends Pi{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=Mi,r=Mi,s=Zt,o=On,a=dn,l=pn,c=Rt.DEFAULT_ANISOTROPY,d=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ii(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(io).x}get height(){return this.source.getSize(io).y}get depth(){return this.source.getSize(io).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==su)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zr:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zr:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=su;Rt.DEFAULT_ANISOTROPY=1;class et{constructor(e=0,t=0,n=0,r=1){et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],f=l[5],_=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,M=(f+1)/2,b=(p+1)/2,S=(d+h)/4,T=(u+v)/4,C=(_+m)/4;return x>M&&x>b?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=S/n,s=T/n):M>b?M<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),n=S/r,s=C/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=T/s,r=C/s),this.set(n,r,s,t),this}let g=Math.sqrt((m-_)*(m-_)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(g)<.001&&(g=1),this.x=(m-_)/g,this.y=(u-v)/g,this.z=(h-d)/g,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wd extends Pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Rt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qa(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends wd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class mu extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cd extends Rt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gn{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,on):on.fromBufferAttribute(s,o),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ns.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ns.copy(n.boundingBox)),ns.applyMatrix4(e.matrixWorld),this.union(ns)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),is.subVectors(this.max,vr),Fi.subVectors(e.a,vr),Oi.subVectors(e.b,vr),zi.subVectors(e.c,vr),Wn.subVectors(Oi,Fi),Xn.subVectors(zi,Oi),ui.subVectors(Fi,zi);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ui.z,ui.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ui.z,0,-ui.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ui.y,ui.x,0];return!ro(t,Fi,Oi,zi,is)||(t=[1,0,0,0,1,0,0,0,1],!ro(t,Fi,Oi,zi,is))?!1:(rs.crossVectors(Wn,Xn),t=[rs.x,rs.y,rs.z],ro(t,Fi,Oi,zi,is))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const wn=[new D,new D,new D,new D,new D,new D,new D,new D],on=new D,ns=new Gn,Fi=new D,Oi=new D,zi=new D,Wn=new D,Xn=new D,ui=new D,vr=new D,is=new D,rs=new D,hi=new D;function ro(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){hi.fromArray(i,s);const a=r.x*Math.abs(hi.x)+r.y*Math.abs(hi.y)+r.z*Math.abs(hi.z),l=e.dot(hi),c=t.dot(hi),d=n.dot(hi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Rd=new Gn,xr=new D,so=new D;class Kr{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);const t=xr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(xr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(so.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(so)),this.expandByPoint(xr.copy(e.center).sub(so))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Cn=new D,oo=new D,ss=new D,jn=new D,ao=new D,os=new D,lo=new D;class el{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){oo.copy(e).add(t).multiplyScalar(.5),ss.copy(t).sub(e).normalize(),jn.copy(this.origin).sub(oo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ss),a=jn.dot(this.direction),l=-jn.dot(ss),c=jn.lengthSq(),d=Math.abs(1-o*o);let u,h,f,_;if(d>0)if(u=o*l-a,h=o*a-l,_=s*d,u>=0)if(h>=-_)if(h<=_){const v=1/d;u*=v,h*=v,f=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;else h<=-_?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c):h<=_?(u=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(oo).addScaledVector(ss,h),f}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);const n=Cn.dot(this.direction),r=Cn.dot(Cn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,r,s){ao.subVectors(t,e),os.subVectors(n,e),lo.crossVectors(ao,os);let o=this.direction.dot(lo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,e);const l=a*this.direction.dot(os.crossVectors(jn,os));if(l<0)return null;const c=a*this.direction.dot(ao.cross(jn));if(c<0||l+c>o)return null;const d=-a*jn.dot(lo);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,r,s,o,a,l,c,d,u,h,f,_,v,m){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,d,u,h,f,_,v,m)}set(e,t,n,r,s,o,a,l,c,d,u,h,f,_,v,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),o=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const h=o*d,f=o*u,_=a*d,v=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=f+_*c,t[5]=h-v*c,t[9]=-a*l,t[2]=v-h*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*d,f=l*u,_=c*d,v=c*u;t[0]=h+v*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=f*a-_,t[6]=v+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*d,f=l*u,_=c*d,v=c*u;t[0]=h-v*a,t[4]=-o*u,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*d,t[9]=v-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*d,f=o*u,_=a*d,v=a*u;t[0]=l*d,t[4]=_*c-f,t[8]=h*c+v,t[1]=l*u,t[5]=v*c+h,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,f=o*c,_=a*l,v=a*c;t[0]=l*d,t[4]=v-h*u,t[8]=_*u+f,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=f*u+_,t[10]=h-v*u}else if(e.order==="XZY"){const h=o*l,f=o*c,_=a*l,v=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+v,t[5]=o*d,t[9]=f*u-_,t[2]=_*u-f,t[6]=a*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Id)}lookAt(e,t,n){const r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Yn.crossVectors(n,Xt),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Yn.crossVectors(n,Xt)),Yn.normalize(),as.crossVectors(Xt,Yn),r[0]=Yn.x,r[4]=as.x,r[8]=Xt.x,r[1]=Yn.y,r[5]=as.y,r[9]=Xt.y,r[2]=Yn.z,r[6]=as.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],f=n[13],_=n[2],v=n[6],m=n[10],p=n[14],g=n[3],x=n[7],M=n[11],b=n[15],S=r[0],T=r[4],C=r[8],E=r[12],y=r[1],A=r[5],P=r[9],L=r[13],N=r[2],z=r[6],F=r[10],X=r[14],G=r[3],ee=r[7],te=r[11],ae=r[15];return s[0]=o*S+a*y+l*N+c*G,s[4]=o*T+a*A+l*z+c*ee,s[8]=o*C+a*P+l*F+c*te,s[12]=o*E+a*L+l*X+c*ae,s[1]=d*S+u*y+h*N+f*G,s[5]=d*T+u*A+h*z+f*ee,s[9]=d*C+u*P+h*F+f*te,s[13]=d*E+u*L+h*X+f*ae,s[2]=_*S+v*y+m*N+p*G,s[6]=_*T+v*A+m*z+p*ee,s[10]=_*C+v*P+m*F+p*te,s[14]=_*E+v*L+m*X+p*ae,s[3]=g*S+x*y+M*N+b*G,s[7]=g*T+x*A+M*z+b*ee,s[11]=g*C+x*P+M*F+b*te,s[15]=g*E+x*L+M*X+b*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],f=e[14],_=e[3],v=e[7],m=e[11],p=e[15];return _*(+s*l*u-r*c*u-s*a*h+n*c*h+r*a*f-n*l*f)+v*(+t*l*f-t*c*h+s*o*h-r*o*f+r*c*d-s*l*d)+m*(+t*c*u-t*a*f-s*o*u+n*o*f+s*a*d-n*c*d)+p*(-r*a*d-t*l*u+t*a*h+r*o*u-n*o*h+n*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],f=e[11],_=e[12],v=e[13],m=e[14],p=e[15],g=u*m*c-v*h*c+v*l*f-a*m*f-u*l*p+a*h*p,x=_*h*c-d*m*c-_*l*f+o*m*f+d*l*p-o*h*p,M=d*v*c-_*u*c+_*a*f-o*v*f-d*a*p+o*u*p,b=_*u*l-d*v*l-_*a*h+o*v*h+d*a*m-o*u*m,S=t*g+n*x+r*M+s*b;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/S;return e[0]=g*T,e[1]=(v*h*s-u*m*s-v*r*f+n*m*f+u*r*p-n*h*p)*T,e[2]=(a*m*s-v*l*s+v*r*c-n*m*c-a*r*p+n*l*p)*T,e[3]=(u*l*s-a*h*s-u*r*c+n*h*c+a*r*f-n*l*f)*T,e[4]=x*T,e[5]=(d*m*s-_*h*s+_*r*f-t*m*f-d*r*p+t*h*p)*T,e[6]=(_*l*s-o*m*s-_*r*c+t*m*c+o*r*p-t*l*p)*T,e[7]=(o*h*s-d*l*s+d*r*c-t*h*c-o*r*f+t*l*f)*T,e[8]=M*T,e[9]=(_*u*s-d*v*s-_*n*f+t*v*f+d*n*p-t*u*p)*T,e[10]=(o*v*s-_*a*s+_*n*c-t*v*c-o*n*p+t*a*p)*T,e[11]=(d*a*s-o*u*s-d*n*c+t*u*c+o*n*f-t*a*f)*T,e[12]=b*T,e[13]=(d*v*r-_*u*r+_*n*h-t*v*h-d*n*m+t*u*m)*T,e[14]=(_*a*r-o*v*r-_*n*l+t*v*l+o*n*m-t*a*m)*T,e[15]=(o*u*r-d*a*r+d*n*l-t*u*l-o*n*h+t*a*h)*T,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+n,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,d=o+o,u=a+a,h=s*c,f=s*d,_=s*u,v=o*d,m=o*u,p=a*u,g=l*c,x=l*d,M=l*u,b=n.x,S=n.y,T=n.z;return r[0]=(1-(v+p))*b,r[1]=(f+M)*b,r[2]=(_-x)*b,r[3]=0,r[4]=(f-M)*S,r[5]=(1-(h+p))*S,r[6]=(m+g)*S,r[7]=0,r[8]=(_+x)*T,r[9]=(m-g)*T,r[10]=(1-(h+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Bi.set(r[0],r[1],r[2]).length();const o=Bi.set(r[4],r[5],r[6]).length(),a=Bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],an.copy(this);const c=1/s,d=1/o,u=1/a;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=d,an.elements[5]*=d,an.elements[6]*=d,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,t.setFromRotationMatrix(an),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=yn,l=!1){const c=this.elements,d=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r);let _,v;if(l)_=s/(o-s),v=o*s/(o-s);else if(a===yn)_=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===zs)_=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=yn,l=!1){const c=this.elements,d=2/(t-e),u=2/(n-r),h=-(t+e)/(t-e),f=-(n+r)/(n-r);let _,v;if(l)_=1/(o-s),v=o/(o-s);else if(a===yn)_=-2/(o-s),v=-(o+s)/(o-s);else if(a===zs)_=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Bi=new D,an=new tt,Pd=new D(0,0,0),Id=new D(1,1,1),Yn=new D,as=new D,Xt=new D,kl=new tt,Vl=new Vn;class mn{constructor(e=0,t=0,n=0,r=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],u=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class tl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const Hl=new D,ki=new Vn,Rn=new tt,ls=new D,Mr=new D,Ld=new D,Ud=new Vn,Gl=new D(1,0,0),Wl=new D(0,1,0),Xl=new D(0,0,1),jl={type:"added"},Nd={type:"removed"},Vi={type:"childadded",child:null},co={type:"childremoved",child:null};class xt extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xt.DEFAULT_UP.clone();const e=new D,t=new mn,n=new Vn,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new Xe}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=xt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.multiply(ki),this}rotateOnWorldAxis(e,t){return ki.setFromAxisAngle(e,t),this.quaternion.premultiply(ki),this}rotateX(e){return this.rotateOnAxis(Gl,e)}rotateY(e){return this.rotateOnAxis(Wl,e)}rotateZ(e){return this.rotateOnAxis(Xl,e)}translateOnAxis(e,t){return Hl.copy(e).applyQuaternion(this.quaternion),this.position.add(Hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gl,e)}translateY(e){return this.translateOnAxis(Wl,e)}translateZ(e){return this.translateOnAxis(Xl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ls.copy(e):ls.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Mr,ls,this.up):Rn.lookAt(ls,Mr,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),ki.setFromRotationMatrix(Rn),this.quaternion.premultiply(ki.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jl),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),co.child=e,this.dispatchEvent(co),co.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jl),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),h=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}xt.DEFAULT_UP=new D(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ln=new D,Pn=new D,uo=new D,In=new D,Hi=new D,Gi=new D,Yl=new D,ho=new D,fo=new D,po=new D,mo=new et,_o=new et,go=new et;class hn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ln.subVectors(e,t),r.cross(ln);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ln.subVectors(r,t),Pn.subVectors(n,t),uo.subVectors(e,t);const o=ln.dot(ln),a=ln.dot(Pn),l=ln.dot(uo),c=Pn.dot(Pn),d=Pn.dot(uo),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;const h=1/u,f=(c*l-a*d)*h,_=(o*d-a*l)*h;return s.set(1-f-_,_,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(o,In.y),l.addScaledVector(a,In.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return mo.setScalar(0),_o.setScalar(0),go.setScalar(0),mo.fromBufferAttribute(e,t),_o.fromBufferAttribute(e,n),go.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(mo,s.x),o.addScaledVector(_o,s.y),o.addScaledVector(go,s.z),o}static isFrontFacing(e,t,n,r){return ln.subVectors(n,t),Pn.subVectors(e,t),ln.cross(Pn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ln.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),ln.cross(Pn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return hn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return hn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Hi.subVectors(r,n),Gi.subVectors(s,n),ho.subVectors(e,n);const l=Hi.dot(ho),c=Gi.dot(ho);if(l<=0&&c<=0)return t.copy(n);fo.subVectors(e,r);const d=Hi.dot(fo),u=Gi.dot(fo);if(d>=0&&u<=d)return t.copy(r);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Hi,o);po.subVectors(e,s);const f=Hi.dot(po),_=Gi.dot(po);if(_>=0&&f<=_)return t.copy(s);const v=f*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Gi,a);const m=d*_-f*u;if(m<=0&&u-d>=0&&f-_>=0)return Yl.subVectors(s,r),a=(u-d)/(u-d+(f-_)),t.copy(r).addScaledVector(Yl,a);const p=1/(m+v+h);return o=v*p,a=h*p,t.copy(n).addScaledVector(Hi,o).addScaledVector(Gi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},cs={h:0,s:0,l:0};function vo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Je.workingColorSpace){if(e=Ja(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=vo(o,s,e+1/3),this.g=vo(o,s,e),this.b=vo(o,s,e-1/3)}return Je.colorSpaceToWorking(this,r),this}setStyle(e,t=Vt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=_u[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Je.workingToColorSpace(wt.copy(this),e),Math.round(He(wt.r*255,0,255))*65536+Math.round(He(wt.g*255,0,255))*256+Math.round(He(wt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.workingToColorSpace(wt.copy(this),t);const n=wt.r,r=wt.g,s=wt.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Je.workingColorSpace){return Je.workingToColorSpace(wt.copy(this),t),e.r=wt.r,e.g=wt.g,e.b=wt.b,e}getStyle(e=Vt){Je.workingToColorSpace(wt.copy(this),e);const t=wt.r,n=wt.g,r=wt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(qn),this.setHSL(qn.h+e,qn.s+t,qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(qn),e.getHSL(cs);const n=Ir(qn.h,cs.h,t),r=Ir(qn.s,cs.s,t),s=Ir(qn.l,cs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wt=new Be;Be.NAMES=_u;let Fd=0;class mr extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=ir,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wo,this.blendDst=Xo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wo&&(n.blendSrc=this.blendSrc),this.blendDst!==Xo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Dl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xs extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new D,us=new le;let Od=0;class fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Od++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)us.fromBufferAttribute(this,t),us.applyMatrix3(e),this.setXY(t,us.x,us.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ll&&(e.usage=this.usage),e}}class gu extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class vu extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let zd=0;const en=new tt,xo=new xt,Wi=new D,jt=new Gn,yr=new Gn,bt=new D;class At extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pu(e)?vu:gu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Xe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return en.makeRotationFromQuaternion(e),this.applyMatrix4(en),this}rotateX(e){return en.makeRotationX(e),this.applyMatrix4(en),this}rotateY(e){return en.makeRotationY(e),this.applyMatrix4(en),this}rotateZ(e){return en.makeRotationZ(e),this.applyMatrix4(en),this}translate(e,t,n){return en.makeTranslation(e,t,n),this.applyMatrix4(en),this}scale(e,t,n){return en.makeScale(e,t,n),this.applyMatrix4(en),this}lookAt(e){return xo.lookAt(e),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];jt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];yr.setFromBufferAttribute(a),this.morphTargetsRelative?(bt.addVectors(jt.min,yr.min),jt.expandByPoint(bt),bt.addVectors(jt.max,yr.max),jt.expandByPoint(bt)):(jt.expandByPoint(yr.min),jt.expandByPoint(yr.max))}jt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)bt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(bt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)bt.fromBufferAttribute(a,c),l&&(Wi.fromBufferAttribute(e,c),bt.add(Wi)),r=Math.max(r,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new D,l[C]=new D;const c=new D,d=new D,u=new D,h=new le,f=new le,_=new le,v=new D,m=new D;function p(C,E,y){c.fromBufferAttribute(n,C),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,y),h.fromBufferAttribute(s,C),f.fromBufferAttribute(s,E),_.fromBufferAttribute(s,y),d.sub(c),u.sub(c),f.sub(h),_.sub(h);const A=1/(f.x*_.y-_.x*f.y);isFinite(A)&&(v.copy(d).multiplyScalar(_.y).addScaledVector(u,-f.y).multiplyScalar(A),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-_.x).multiplyScalar(A),a[C].add(v),a[E].add(v),a[y].add(v),l[C].add(m),l[E].add(m),l[y].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let C=0,E=g.length;C<E;++C){const y=g[C],A=y.start,P=y.count;for(let L=A,N=A+P;L<N;L+=3)p(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const x=new D,M=new D,b=new D,S=new D;function T(C){b.fromBufferAttribute(r,C),S.copy(b);const E=a[C];x.copy(E),x.sub(b.multiplyScalar(b.dot(E))).normalize(),M.crossVectors(S,E);const A=M.dot(l[C])<0?-1:1;o.setXYZW(C,x.x,x.y,x.z,A)}for(let C=0,E=g.length;C<E;++C){const y=g[C],A=y.start,P=y.count;for(let L=A,N=A+P;L<N;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,d=new D,u=new D;if(e)for(let h=0,f=e.count;h<f;h+=3){const _=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bt.fromBufferAttribute(e,t),bt.normalize(),e.setXYZ(t,bt.x,bt.y,bt.z)}toNonIndexed(){function e(a,l){const c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d);let f=0,_=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*d;for(let p=0;p<d;p++)h[_++]=c[f++]}return new fn(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let d=0,u=c.length;d<u;d++){const h=c[d],f=e(h,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const f=c[u];d.push(f.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],u=s[c];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,d=o.length;c<d;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ql=new tt,di=new el,hs=new Kr,$l=new D,ds=new D,fs=new D,ps=new D,Mo=new D,ms=new D,Zl=new D,_s=new D;class ct extends xt{constructor(e=new At,t=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){ms.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=a[l],u=s[l];d!==0&&(Mo.fromBufferAttribute(u,e),o?ms.addScaledVector(Mo,d):ms.addScaledVector(Mo.sub(t),d))}t.add(ms)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(s),di.copy(e.ray).recast(e.near),!(hs.containsPoint(di.origin)===!1&&(di.intersectSphere(hs,$l)===null||di.origin.distanceToSquared($l)>(e.far-e.near)**2))&&(ql.copy(s).invert(),di.copy(e.ray).applyMatrix4(ql),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,di)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const m=h[_],p=o[m.materialIndex],g=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=g,b=x;M<b;M+=3){const S=a.getX(M),T=a.getX(M+1),C=a.getX(M+2);r=gs(this,p,e,n,c,d,u,S,T,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){const g=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);r=gs(this,o,e,n,c,d,u,g,x,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=h.length;_<v;_++){const m=h[_],p=o[m.materialIndex],g=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=g,b=x;M<b;M+=3){const S=M,T=M+1,C=M+2;r=gs(this,p,e,n,c,d,u,S,T,C),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){const g=m,x=m+1,M=m+2;r=gs(this,o,e,n,c,d,u,g,x,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Bd(i,e,t,n,r,s,o,a){let l;if(e.side===Ft?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ii,a),l===null)return null;_s.copy(a),_s.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(_s);return c<t.near||c>t.far?null:{distance:c,point:_s.clone(),object:i}}function gs(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,ds),i.getVertexPosition(l,fs),i.getVertexPosition(c,ps);const d=Bd(i,e,t,n,ds,fs,ps,Zl);if(d){const u=new D;hn.getBarycoord(Zl,ds,fs,ps,u),r&&(d.uv=hn.getInterpolatedAttribute(r,a,l,c,u,new le)),s&&(d.uv1=hn.getInterpolatedAttribute(s,a,l,c,u,new le)),o&&(d.normal=hn.getInterpolatedAttribute(o,a,l,c,u,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new D,materialIndex:0};hn.getNormal(ds,fs,ps,h.normal),d.face=h,d.barycoord=u}return d}class oi extends At{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],d=[],u=[];let h=0,f=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(u,2));function _(v,m,p,g,x,M,b,S,T,C,E){const y=M/T,A=b/C,P=M/2,L=b/2,N=S/2,z=T+1,F=C+1;let X=0,G=0;const ee=new D;for(let te=0;te<F;te++){const ae=te*A-L;for(let Ie=0;Ie<z;Ie++){const q=Ie*y-P;ee[v]=q*g,ee[m]=ae*x,ee[p]=N,c.push(ee.x,ee.y,ee.z),ee[v]=0,ee[m]=0,ee[p]=S>0?1:-1,d.push(ee.x,ee.y,ee.z),u.push(Ie/T),u.push(1-te/C),X+=1}}for(let te=0;te<C;te++)for(let ae=0;ae<T;ae++){const Ie=h+ae+z*te,q=h+ae+z*(te+1),J=h+(ae+1)+z*(te+1),ce=h+(ae+1)+z*te;l.push(Ie,q,ce),l.push(q,J,ce),G+=6}a.addGroup(f,G,E),f+=G,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ur(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Dt(i){const e={};for(let t=0;t<i.length;t++){const n=ur(i[t]);for(const r in n)e[r]=n[r]}return e}function kd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}const Mu={clone:ur,merge:Dt};var Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Sn extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=Hd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=kd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class yu extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $n=new D,Kl=new le,Jl=new le;class Ht extends yu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gr*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,Kl,Jl),t.subVectors(Jl,Kl)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Xi=-90,ji=1;class Gd extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ht(Xi,ji,e,t);r.layers=this.layers,this.add(r);const s=new Ht(Xi,ji,e,t);s.layers=this.layers,this.add(s);const o=new Ht(Xi,ji,e,t);o.layers=this.layers,this.add(o);const a=new Ht(Xi,ji,e,t);a.layers=this.layers,this.add(a);const l=new Ht(Xi,ji,e,t);l.layers=this.layers,this.add(l);const c=new Ht(Xi,ji,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===yn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class bu extends Rt{constructor(e=[],t=ar,n,r,s,o,a,l,c,d){super(e,t,n,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wd extends ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new bu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oi(5,5,5),s=new Sn({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:ti});s.uniforms.tEquirect.value=t;const o=new ct(r,s),a=t.minFilter;return t.minFilter===On&&(t.minFilter=Zt),new Gd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class qt extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Xd={type:"move"};class yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,_=.005;c.inputState.pinching&&h>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Xd)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class nl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new nl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Eu extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class js extends Rt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Kt,d=Kt,u,h){super(null,o,a,l,c,d,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ql extends fn{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Yi=new tt,ec=new tt,vs=[],tc=new Gn,jd=new tt,br=new ct,Er=new Kr;class Su extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ql(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,jd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),tc.copy(e.boundingBox).applyMatrix4(Yi),this.boundingBox.union(tc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yi),Er.copy(e.boundingSphere).applyMatrix4(Yi),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),e.ray.intersectsSphere(Er)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Yi),ec.multiplyMatrices(n,Yi),br.matrixWorld=ec,br.raycast(e,vs);for(let o=0,a=vs.length;o<a;o++){const l=vs[o];l.instanceId=s,l.object=this,t.push(l)}vs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ql(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(r*this.count),r,this.count,Ws,Mn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bo=new D,Yd=new D,qd=new Xe;class Un{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=bo.subVectors(n,t).cross(Yd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(bo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||qd.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new Kr,$d=new le(.5,.5),xs=new D;class il{constructor(e=new Un,t=new Un,n=new Un,r=new Un,s=new Un,o=new Un){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],d=s[4],u=s[5],h=s[6],f=s[7],_=s[8],v=s[9],m=s[10],p=s[11],g=s[12],x=s[13],M=s[14],b=s[15];if(r[0].setComponents(c-o,f-d,p-_,b-g).normalize(),r[1].setComponents(c+o,f+d,p+_,b+g).normalize(),r[2].setComponents(c+a,f+u,p+v,b+x).normalize(),r[3].setComponents(c-a,f-u,p-v,b-x).normalize(),n)r[4].setComponents(l,h,m,M).normalize(),r[5].setComponents(c-l,f-h,p-m,b-M).normalize();else if(r[4].setComponents(c-l,f-h,p-m,b-M).normalize(),t===yn)r[5].setComponents(c+l,f+h,p+m,b+M).normalize();else if(t===zs)r[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){fi.center.set(0,0,0);const t=$d.distanceTo(e.center);return fi.radius=.7071067811865476+t,fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(xs.x=r.normal.x>0?e.max.x:e.min.x,xs.y=r.normal.y>0?e.max.y:e.min.y,xs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zd extends Rt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Au extends Rt{constructor(e,t,n=Ti,r,s,o,a=Kt,l=Kt,c,d=Vr,u=1){if(d!==Vr&&d!==Hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,r,s,o,a,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Tu extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Di extends At{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],u=[],h=[],f=[];let _=0;const v=[],m=n/2;let p=0;g(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(f,2));function g(){const M=new D,b=new D;let S=0;const T=(t-e)/n;for(let C=0;C<=s;C++){const E=[],y=C/s,A=y*(t-e)+e;for(let P=0;P<=r;P++){const L=P/r,N=L*l+a,z=Math.sin(N),F=Math.cos(N);b.x=A*z,b.y=-y*n+m,b.z=A*F,u.push(b.x,b.y,b.z),M.set(z,T,F).normalize(),h.push(M.x,M.y,M.z),f.push(L,1-y),E.push(_++)}v.push(E)}for(let C=0;C<r;C++)for(let E=0;E<s;E++){const y=v[E][C],A=v[E+1][C],P=v[E+1][C+1],L=v[E][C+1];(e>0||E!==0)&&(d.push(y,A,L),S+=3),(t>0||E!==s-1)&&(d.push(A,P,L),S+=3)}c.addGroup(p,S,0),p+=S}function x(M){const b=_,S=new le,T=new D;let C=0;const E=M===!0?e:t,y=M===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,m*y,0),h.push(0,y,0),f.push(.5,.5),_++;const A=_;for(let P=0;P<=r;P++){const N=P/r*l+a,z=Math.cos(N),F=Math.sin(N);T.x=E*F,T.y=m*y,T.z=E*z,u.push(T.x,T.y,T.z),h.push(0,y,0),S.x=z*.5+.5,S.y=F*.5*y+.5,f.push(S.x,S.y),_++}for(let P=0;P<r;P++){const L=b+P,N=A+P;M===!0?d.push(N,N+1,L):d.push(N+1,N,L),C+=3}c.addGroup(p,C,M===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Di(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rl extends At{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),c(n),d(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const x=new D,M=new D,b=new D;for(let S=0;S<t.length;S+=3)f(t[S+0],x),f(t[S+1],M),f(t[S+2],b),l(x,M,b,g)}function l(g,x,M,b){const S=b+1,T=[];for(let C=0;C<=S;C++){T[C]=[];const E=g.clone().lerp(M,C/S),y=x.clone().lerp(M,C/S),A=S-C;for(let P=0;P<=A;P++)P===0&&C===S?T[C][P]=E:T[C][P]=E.clone().lerp(y,P/A)}for(let C=0;C<S;C++)for(let E=0;E<2*(S-C)-1;E++){const y=Math.floor(E/2);E%2===0?(h(T[C][y+1]),h(T[C+1][y]),h(T[C][y])):(h(T[C][y+1]),h(T[C+1][y+1]),h(T[C+1][y]))}}function c(g){const x=new D;for(let M=0;M<s.length;M+=3)x.x=s[M+0],x.y=s[M+1],x.z=s[M+2],x.normalize().multiplyScalar(g),s[M+0]=x.x,s[M+1]=x.y,s[M+2]=x.z}function d(){const g=new D;for(let x=0;x<s.length;x+=3){g.x=s[x+0],g.y=s[x+1],g.z=s[x+2];const M=m(g)/2/Math.PI+.5,b=p(g)/Math.PI+.5;o.push(M,1-b)}_(),u()}function u(){for(let g=0;g<o.length;g+=6){const x=o[g+0],M=o[g+2],b=o[g+4],S=Math.max(x,M,b),T=Math.min(x,M,b);S>.9&&T<.1&&(x<.2&&(o[g+0]+=1),M<.2&&(o[g+2]+=1),b<.2&&(o[g+4]+=1))}}function h(g){s.push(g.x,g.y,g.z)}function f(g,x){const M=g*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function _(){const g=new D,x=new D,M=new D,b=new D,S=new le,T=new le,C=new le;for(let E=0,y=0;E<s.length;E+=9,y+=6){g.set(s[E+0],s[E+1],s[E+2]),x.set(s[E+3],s[E+4],s[E+5]),M.set(s[E+6],s[E+7],s[E+8]),S.set(o[y+0],o[y+1]),T.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),b.copy(g).add(x).add(M).divideScalar(3);const A=m(b);v(S,y+0,g,A),v(T,y+2,x,A),v(C,y+4,M,A)}}function v(g,x,M,b){b<0&&g.x===1&&(o[x]=g.x-1),M.x===0&&M.z===0&&(o[x]=b/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function p(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.vertices,e.indices,e.radius,e.details)}}class An{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const d=n[r],h=n[r+1]-d,f=(o-d)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new le:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,r=[],s=[],o=[],a=new D,l=new tt;for(let f=0;f<=e;f++){const _=f/e;r[f]=this.getTangentAt(_,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const d=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(He(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(He(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],f*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class sl extends An{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*d-f*u+this.aX,c=h*u+f*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Kd extends sl{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function ol(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,u){let h=(o-s)/c-(a-s)/(c+d)+(a-o)/d,f=(a-o)/d-(l-o)/(d+u)+(l-a)/u;h*=d,f*=d,r(o,a,h,f)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const Ms=new D,Eo=new ol,So=new ol,Ao=new ol;class wu extends An{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(Ms.subVectors(r[0],r[1]).add(r[0]),c=Ms);const u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(Ms.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=Ms),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),Eo.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,_,v,m),So.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,_,v,m),Ao.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,_,v,m)}else this.curveType==="catmullrom"&&(Eo.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),So.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),Ao.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set(Eo.calc(l),So.calc(l),Ao.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function nc(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Jd(i,e){const t=1-i;return t*t*e}function Qd(i,e){return 2*(1-i)*i*e}function ef(i,e){return i*i*e}function Lr(i,e,t,n){return Jd(i,e)+Qd(i,t)+ef(i,n)}function tf(i,e){const t=1-i;return t*t*t*e}function nf(i,e){const t=1-i;return 3*t*t*i*e}function rf(i,e){return 3*(1-i)*i*i*e}function sf(i,e){return i*i*i*e}function Ur(i,e,t,n,r){return tf(i,e)+nf(i,t)+rf(i,n)+sf(i,r)}class Cu extends An{constructor(e=new le,t=new le,n=new le,r=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new le){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,r.x,s.x,o.x,a.x),Ur(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class of extends An{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,r.x,s.x,o.x,a.x),Ur(e,r.y,s.y,o.y,a.y),Ur(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ru extends An{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class af extends An{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends An{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Lr(e,r.x,s.x,o.x),Lr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iu extends An{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Lr(e,r.x,s.x,o.x),Lr(e,r.y,s.y,o.y),Lr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Du extends An{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],d=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(nc(a,l.x,c.x,d.x,u.x),nc(a,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new le().fromArray(r))}return this}}var Pa=Object.freeze({__proto__:null,ArcCurve:Kd,CatmullRomCurve3:wu,CubicBezierCurve:Cu,CubicBezierCurve3:of,EllipseCurve:sl,LineCurve:Ru,LineCurve3:af,QuadraticBezierCurve:Pu,QuadraticBezierCurve3:Iu,SplineCurve:Du});class lf extends An{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new Pa[r.type]().fromJSON(r))}return this}}class ic extends lf{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Ru(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new Pu(this.currentPoint.clone(),new le(e,t),new le(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Cu(this.currentPoint.clone(),new le(e,t),new le(n,r),new le(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Du(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new sl(e,t,n,r,s,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Lu extends ic{constructor(e){super(e),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new ic().fromJSON(r))}return this}}function cf(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=Uu(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=pf(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let d=-1/0,u=-1/0;for(let h=t;h<r;h+=t){const f=i[h],_=i[h+1];f<a&&(a=f),_<l&&(l=_),f>d&&(d=f),_>u&&(u=_)}c=Math.max(d-a,u-l),c=c!==0?32767/c:0}return Xr(s,o,t,a,l,c,0),o}function Uu(i,e,t,n,r){let s;if(r===Af(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=rc(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=rc(o/n|0,i[o],i[o+1],s);return s&&hr(s,s.next)&&(Yr(s),s=s.next),s}function wi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(hr(t,t.next)||ft(t.prev,t,t.next)===0)){if(Yr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Xr(i,e,t,n,r,s,o){if(!i)return;!o&&s&&xf(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?hf(i,n,r,s):uf(i)){e.push(l.i,i.i,c.i),Yr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=df(wi(i),e),Xr(i,e,t,n,r,s,2)):o===2&&ff(i,e,t,n,r,s):Xr(wi(i),e,t,n,r,s,1);break}}}function uf(i){const e=i.prev,t=i,n=i.next;if(ft(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=Math.min(r,s,o),u=Math.min(a,l,c),h=Math.max(r,s,o),f=Math.max(a,l,c);let _=n.next;for(;_!==e;){if(_.x>=d&&_.x<=h&&_.y>=u&&_.y<=f&&wr(r,a,s,l,o,c,_.x,_.y)&&ft(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function hf(i,e,t,n){const r=i.prev,s=i,o=i.next;if(ft(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,d=r.y,u=s.y,h=o.y,f=Math.min(a,l,c),_=Math.min(d,u,h),v=Math.max(a,l,c),m=Math.max(d,u,h),p=Ia(f,_,e,t,n),g=Ia(v,m,e,t,n);let x=i.prevZ,M=i.nextZ;for(;x&&x.z>=p&&M&&M.z<=g;){if(x.x>=f&&x.x<=v&&x.y>=_&&x.y<=m&&x!==r&&x!==o&&wr(a,d,l,u,c,h,x.x,x.y)&&ft(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=f&&M.x<=v&&M.y>=_&&M.y<=m&&M!==r&&M!==o&&wr(a,d,l,u,c,h,M.x,M.y)&&ft(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=_&&x.y<=m&&x!==r&&x!==o&&wr(a,d,l,u,c,h,x.x,x.y)&&ft(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=g;){if(M.x>=f&&M.x<=v&&M.y>=_&&M.y<=m&&M!==r&&M!==o&&wr(a,d,l,u,c,h,M.x,M.y)&&ft(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function df(i,e){let t=i;do{const n=t.prev,r=t.next.next;!hr(n,r)&&Fu(n,t,t.next,r)&&jr(n,r)&&jr(r,n)&&(e.push(n.i,t.i,r.i),Yr(t),Yr(t.next),t=i=r),t=t.next}while(t!==i);return wi(t)}function ff(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bf(o,a)){let l=Ou(o,a);o=wi(o,o.next),l=wi(l,l.next),Xr(o,e,t,n,r,s,0),Xr(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function pf(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=Uu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(yf(c))}r.sort(mf);for(let s=0;s<r.length;s++)t=_f(r[s],t);return t}function mf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function _f(i,e){const t=gf(i,e);if(!t)return e;const n=Ou(t,i);return wi(n,n.next),wi(t,t.next)}function gf(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(hr(i,t))return t;do{if(hr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Nu(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const u=Math.abs(r-t.y)/(n-t.x);jr(t,i)&&(u<d||u===d&&(t.x>o.x||t.x===o.x&&vf(o,t)))&&(o=t,d=u)}t=t.next}while(t!==a);return o}function vf(i,e){return ft(i.prev,i,e.prev)<0&&ft(e.next,i,i.next)<0}function xf(i,e,t,n){let r=i;do r.z===0&&(r.z=Ia(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Mf(r)}function Mf(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ia(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function yf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Nu(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function wr(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Nu(i,e,t,n,r,s,o,a)}function bf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ef(i,e)&&(jr(i,e)&&jr(e,i)&&Sf(i,e)&&(ft(i.prev,i,e.prev)||ft(i,e.prev,e))||hr(i,e)&&ft(i.prev,i,i.next)>0&&ft(e.prev,e,e.next)>0)}function ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function hr(i,e){return i.x===e.x&&i.y===e.y}function Fu(i,e,t,n){const r=bs(ft(i,e,t)),s=bs(ft(i,e,n)),o=bs(ft(t,n,i)),a=bs(ft(t,n,e));return!!(r!==s&&o!==a||r===0&&ys(i,t,e)||s===0&&ys(i,n,e)||o===0&&ys(t,i,n)||a===0&&ys(t,e,n))}function ys(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function bs(i){return i>0?1:i<0?-1:0}function Ef(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Fu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jr(i,e){return ft(i.prev,i,i.next)<0?ft(i,e,i.next)>=0&&ft(i,i.prev,e)>=0:ft(i,e,i.prev)<0||ft(i,i.next,e)<0}function Sf(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ou(i,e){const t=Da(i.i,i.x,i.y),n=Da(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function rc(i,e,t,n){const r=Da(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Da(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Af(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Tf{static triangulate(e,t,n=2){return cf(e,t,n)}}class Nr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Nr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];sc(e),oc(n,e);let o=e.length;t.forEach(sc);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,oc(n,t[l]);const a=Tf.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function sc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function oc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ks extends rl{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ks(e.radius,e.detail)}}class al extends At{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=He(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],d=1/t,u=new D,h=new le,f=new D,_=new D,v=new D;let m=0,p=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[g+1].x-e[g].x,p=e[g+1].y-e[g].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(_)}for(let g=0;g<=t;g++){const x=n+g*d*r,M=Math.sin(x),b=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*b,o.push(u.x,u.y,u.z),h.x=g/t,h.y=S/(e.length-1),a.push(h.x,h.y);const T=l[3*S+0]*M,C=l[3*S+1],E=l[3*S+0]*b;c.push(T,C,E)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){const M=x+g*e.length,b=M,S=M+e.length,T=M+e.length+1,C=M+1;s.push(b,S,C),s.push(T,C,S)}this.setIndex(s),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.points,e.segments,e.phiStart,e.phiLength)}}class Jr extends At{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,d=l+1,u=e/a,h=t/l,f=[],_=[],v=[],m=[];for(let p=0;p<d;p++){const g=p*h-o;for(let x=0;x<c;x++){const M=x*u-s;_.push(M,-g,0),v.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let g=0;g<a;g++){const x=g+c*p,M=g+c*(p+1),b=g+1+c*(p+1),S=g+1+c*p;f.push(x,M,S),f.push(M,b,S)}this.setIndex(f),this.setAttribute("position",new Ze(_,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.width,e.height,e.widthSegments,e.heightSegments)}}class ll extends At{constructor(e=new Lu([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let d=0;d<e.length;d++)c(e[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(s,3)),this.setAttribute("uv",new Ze(o,2));function c(d){const u=r.length/3,h=d.extractPoints(t);let f=h.shape;const _=h.holes;Nr.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=_.length;m<p;m++){const g=_[m];Nr.isClockWise(g)===!0&&(_[m]=g.reverse())}const v=Nr.triangulateShape(f,_);for(let m=0,p=_.length;m<p;m++){const g=_[m];f=f.concat(g)}for(let m=0,p=f.length;m<p;m++){const g=f[m];r.push(g.x,g.y,0),s.push(0,0,1),o.push(g.x,g.y)}for(let m=0,p=v.length;m<p;m++){const g=v[m],x=g[0]+u,M=g[1]+u,b=g[2]+u;n.push(x,M,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return wf(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new ll(n,e.curveSegments)}}function wf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class cl extends At{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],u=new D,h=new D,f=[],_=[],v=[],m=[];for(let p=0;p<=n;p++){const g=[],x=p/n;let M=0;p===0&&o===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let b=0;b<=t;b++){const S=b/t;u.x=-e*Math.cos(r+S*s)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(r+S*s)*Math.sin(o+x*a),_.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(S+M,1-x),g.push(c++)}d.push(g)}for(let p=0;p<n;p++)for(let g=0;g<t;g++){const x=d[p][g+1],M=d[p][g],b=d[p+1][g],S=d[p+1][g+1];(p!==0||o>0)&&f.push(x,M,S),(p!==n-1||l<Math.PI)&&f.push(M,b,S)}this.setIndex(f),this.setAttribute("position",new Ze(_,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ul extends At{constructor(e=new Iu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new le;let d=new D;const u=[],h=[],f=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(f,2));function v(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),g(),p()}function m(x){d=e.getPointAt(x/t,d);const M=o.normals[x],b=o.binormals[x];for(let S=0;S<=r;S++){const T=S/r*Math.PI*2,C=Math.sin(T),E=-Math.cos(T);l.x=E*M.x+C*b.x,l.y=E*M.y+C*b.y,l.z=E*M.z+C*b.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,u.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let M=1;M<=r;M++){const b=(r+1)*(x-1)+(M-1),S=(r+1)*x+(M-1),T=(r+1)*x+M,C=(r+1)*(x-1)+M;_.push(b,S,C),_.push(S,T,C)}}function g(){for(let x=0;x<=t;x++)for(let M=0;M<=r;M++)c.x=x/t,c.y=M/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ul(new Pa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Ci extends mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Cf extends Ci{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Rf extends mr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Pf extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$h,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class If extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class hl extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Df extends hl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const To=new tt,ac=new D,lc=new D;class zu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ac.setFromMatrixPosition(e.matrixWorld),t.position.copy(ac),lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lc),t.updateMatrixWorld(),To.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(To,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(To)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const cc=new tt,Sr=new D,wo=new D;class Lf extends zu{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sr),wo.copy(n.position),wo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(wo),n.updateMatrixWorld(),r.makeTranslation(-Sr.x,-Sr.y,-Sr.z),cc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cc,n.coordinateSystem,n.reversedDepth)}}class Bu extends hl{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ku extends yu{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Uf extends zu{constructor(){super(new ku(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nf extends hl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Uf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ff extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const uc=new tt;class Of{constructor(e,t,n=0,r=1/0){this.ray=new el(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new tl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return uc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uc),this}intersectObject(e,t=!0,n=[]){return La(e,this,n,t),n.sort(hc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)La(e[r],this,n,t);return n.sort(hc),n}}function hc(i,e){return i.distance-e.distance}function La(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)La(s[o],e,t,!0)}}class dc{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class zf extends Pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function fc(i,e,t,n){const r=Bf(n);switch(t){case uu:return i*e;case Ws:return i*e/r.components*r.byteLength;case qa:return i*e/r.components*r.byteLength;case du:return i*e*2/r.components*r.byteLength;case $a:return i*e*2/r.components*r.byteLength;case hu:return i*e*3/r.components*r.byteLength;case dn:return i*e*4/r.components*r.byteLength;case Za:return i*e*4/r.components*r.byteLength;case Is:case Ds:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ls:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ia:case sa:return Math.max(i,16)*Math.max(e,8)/4;case na:case ra:return Math.max(i,8)*Math.max(e,8)/2;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ha:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case da:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fa:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ma:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case _a:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ga:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case va:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ma:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ya:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ba:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ea:case Sa:case Aa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ta:case wa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Ra:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bf(i){switch(i){case pn:case ou:return{byteLength:1,components:1};case Br:case au:case pr:return{byteLength:2,components:1};case ja:case Ya:return{byteLength:2,components:4};case Ti:case Xa:case Mn:return{byteLength:4,components:1};case lu:case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ga}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ga);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vu(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function kf(i){const e=new WeakMap;function t(a,l){const c=a.array,d=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),a.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((f,_)=>f.start-_.start);let h=0;for(let f=1;f<u.length;f++){const _=u[h],v=u[f];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,_=u.length;f<_;f++){const v=u[f];i.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",v0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,R0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,U0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,z0=`PhysicalMaterial material;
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
#endif`,B0=`struct PhysicalMaterial {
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
}`,k0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,H0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Z0=`#if defined( USE_POINTS_UV )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,J0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ep=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,np=`#ifdef USE_MORPHTARGETS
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
#endif`,ip=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ap=`float getShadowMask() {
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
}`,Tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Cp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#ifdef USE_TRANSMISSION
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,qp=`#define DISTANCE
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
}`,$p=`#define DISTANCE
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
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`uniform float scale;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#define LAMBERT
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
}`,im=`#define LAMBERT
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
}`,rm=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,om=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,lm=`#define PHONG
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
}`,cm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,hm=`#define STANDARD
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
}`,dm=`#define TOON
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
}`,fm=`#define TOON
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
}`,pm=`uniform float size;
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
}`,mm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,vm=`uniform float rotation;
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
}`,xm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Vf,alphahash_pars_fragment:Hf,alphamap_fragment:Gf,alphamap_pars_fragment:Wf,alphatest_fragment:Xf,alphatest_pars_fragment:jf,aomap_fragment:Yf,aomap_pars_fragment:qf,batching_pars_vertex:$f,batching_vertex:Zf,begin_vertex:Kf,beginnormal_vertex:Jf,bsdfs:Qf,iridescence_fragment:e0,bumpmap_pars_fragment:t0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:i0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:s0,color_fragment:o0,color_pars_fragment:a0,color_pars_vertex:l0,color_vertex:c0,common:u0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:d0,displacementmap_pars_vertex:f0,displacementmap_vertex:p0,emissivemap_fragment:m0,emissivemap_pars_fragment:_0,colorspace_fragment:g0,colorspace_pars_fragment:v0,envmap_fragment:x0,envmap_common_pars_fragment:M0,envmap_pars_fragment:y0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:L0,envmap_vertex:E0,fog_vertex:S0,fog_pars_vertex:A0,fog_fragment:T0,fog_pars_fragment:w0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:R0,lights_lambert_fragment:P0,lights_lambert_pars_fragment:I0,lights_pars_begin:D0,lights_toon_fragment:U0,lights_toon_pars_fragment:N0,lights_phong_fragment:F0,lights_phong_pars_fragment:O0,lights_physical_fragment:z0,lights_physical_pars_fragment:B0,lights_fragment_begin:k0,lights_fragment_maps:V0,lights_fragment_end:H0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:W0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:j0,map_fragment:Y0,map_pars_fragment:q0,map_particle_fragment:$0,map_particle_pars_fragment:Z0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:J0,morphinstance_vertex:Q0,morphcolor_vertex:ep,morphnormal_vertex:tp,morphtarget_pars_vertex:np,morphtarget_vertex:ip,normal_fragment_begin:rp,normal_fragment_maps:sp,normal_pars_fragment:op,normal_pars_vertex:ap,normal_vertex:lp,normalmap_pars_fragment:cp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:hp,clearcoat_pars_fragment:dp,iridescence_pars_fragment:fp,opaque_fragment:pp,packing:mp,premultiplied_alpha_fragment:_p,project_vertex:gp,dithering_fragment:vp,dithering_pars_fragment:xp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:bp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Sp,shadowmask_pars_fragment:Ap,skinbase_vertex:Tp,skinning_pars_vertex:wp,skinning_vertex:Cp,skinnormal_vertex:Rp,specularmap_fragment:Pp,specularmap_pars_fragment:Ip,tonemapping_fragment:Dp,tonemapping_pars_fragment:Lp,transmission_fragment:Up,transmission_pars_fragment:Np,uv_pars_fragment:Fp,uv_pars_vertex:Op,uv_vertex:zp,worldpos_vertex:Bp,background_vert:kp,background_frag:Vp,backgroundCube_vert:Hp,backgroundCube_frag:Gp,cube_vert:Wp,cube_frag:Xp,depth_vert:jp,depth_frag:Yp,distanceRGBA_vert:qp,distanceRGBA_frag:$p,equirect_vert:Zp,equirect_frag:Kp,linedashed_vert:Jp,linedashed_frag:Qp,meshbasic_vert:em,meshbasic_frag:tm,meshlambert_vert:nm,meshlambert_frag:im,meshmatcap_vert:rm,meshmatcap_frag:sm,meshnormal_vert:om,meshnormal_frag:am,meshphong_vert:lm,meshphong_frag:cm,meshphysical_vert:um,meshphysical_frag:hm,meshtoon_vert:dm,meshtoon_frag:fm,points_vert:pm,points_frag:mm,shadow_vert:_m,shadow_frag:gm,sprite_vert:vm,sprite_frag:xm},pe={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},vn={basic:{uniforms:Dt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Dt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Be(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Dt([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Dt([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Dt([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Be(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Dt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Dt([pe.points,pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Dt([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Dt([pe.common,pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Dt([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Dt([pe.sprite,pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:Dt([pe.common,pe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:Dt([pe.lights,pe.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};vn.physical={uniforms:Dt([vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};const Es={r:0,b:0,g:0},pi=new mn,Mm=new tt;function ym(i,e,t,n,r,s,o){const a=new Be(0);let l=s===!0?0:1,c,d,u=null,h=0,f=null;function _(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?t:e).get(M)),M}function v(x){let M=!1;const b=_(x);b===null?p(a,l):b&&b.isColor&&(p(b,1),M=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,M){const b=_(M);b&&(b.isCubeTexture||b.mapping===Gs)?(d===void 0&&(d=new ct(new oi(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:ur(vn.backgroundCube.uniforms),vertexShader:vn.backgroundCube.vertexShader,fragmentShader:vn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(S,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),pi.copy(M.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(pi)),d.material.toneMapped=Je.getTransfer(b.colorSpace)!==rt,(u!==b||h!==b.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=b,h=b.version,f=i.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ct(new Jr(2,2),new Sn({name:"BackgroundMaterial",uniforms:ur(vn.background.uniforms),vertexShader:vn.background.vertexShader,fragmentShader:vn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Je.getTransfer(b.colorSpace)!==rt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,h=b.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,M){x.getRGB(Es,xu(i)),n.buffers.color.setClear(Es.r,Es.g,Es.b,M,o)}function g(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),l=M,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:v,addToRenderList:m,dispose:g}}function bm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null);let s=r,o=!1;function a(y,A,P,L,N){let z=!1;const F=u(L,P,A);s!==F&&(s=F,c(s.object)),z=f(y,L,P,N),z&&_(y,L,P,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,M(y,A,P,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function u(y,A,P){const L=P.wireframe===!0;let N=n[y.id];N===void 0&&(N={},n[y.id]=N);let z=N[A.id];z===void 0&&(z={},N[A.id]=z);let F=z[L];return F===void 0&&(F=h(l()),z[L]=F),F}function h(y){const A=[],P=[],L=[];for(let N=0;N<t;N++)A[N]=0,P[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:L,object:y,attributes:{},index:null}}function f(y,A,P,L){const N=s.attributes,z=A.attributes;let F=0;const X=P.getAttributes();for(const G in X)if(X[G].location>=0){const te=N[G];let ae=z[G];if(ae===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor)),te===void 0||te.attribute!==ae||ae&&te.data!==ae.data)return!0;F++}return s.attributesNum!==F||s.index!==L}function _(y,A,P,L){const N={},z=A.attributes;let F=0;const X=P.getAttributes();for(const G in X)if(X[G].location>=0){let te=z[G];te===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(te=y.instanceColor));const ae={};ae.attribute=te,te&&te.data&&(ae.data=te.data),N[G]=ae,F++}s.attributes=N,s.attributesNum=F,s.index=L}function v(){const y=s.newAttributes;for(let A=0,P=y.length;A<P;A++)y[A]=0}function m(y){p(y,0)}function p(y,A){const P=s.newAttributes,L=s.enabledAttributes,N=s.attributeDivisors;P[y]=1,L[y]===0&&(i.enableVertexAttribArray(y),L[y]=1),N[y]!==A&&(i.vertexAttribDivisor(y,A),N[y]=A)}function g(){const y=s.newAttributes,A=s.enabledAttributes;for(let P=0,L=A.length;P<L;P++)A[P]!==y[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function x(y,A,P,L,N,z,F){F===!0?i.vertexAttribIPointer(y,A,P,N,z):i.vertexAttribPointer(y,A,P,L,N,z)}function M(y,A,P,L){v();const N=L.attributes,z=P.getAttributes(),F=A.defaultAttributeValues;for(const X in z){const G=z[X];if(G.location>=0){let ee=N[X];if(ee===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ee=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ee=y.instanceColor)),ee!==void 0){const te=ee.normalized,ae=ee.itemSize,Ie=e.get(ee);if(Ie===void 0)continue;const q=Ie.buffer,J=Ie.type,ce=Ie.bytesPerElement,k=J===i.INT||J===i.UNSIGNED_INT||ee.gpuType===Xa;if(ee.isInterleavedBufferAttribute){const W=ee.data,ne=W.stride,ve=ee.offset;if(W.isInstancedInterleavedBuffer){for(let fe=0;fe<G.locationSize;fe++)p(G.location+fe,W.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let fe=0;fe<G.locationSize;fe++)m(G.location+fe);i.bindBuffer(i.ARRAY_BUFFER,q);for(let fe=0;fe<G.locationSize;fe++)x(G.location+fe,ae/G.locationSize,J,te,ne*ce,(ve+ae/G.locationSize*fe)*ce,k)}else{if(ee.isInstancedBufferAttribute){for(let W=0;W<G.locationSize;W++)p(G.location+W,ee.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let W=0;W<G.locationSize;W++)m(G.location+W);i.bindBuffer(i.ARRAY_BUFFER,q);for(let W=0;W<G.locationSize;W++)x(G.location+W,ae/G.locationSize,J,te,ae*ce,ae/G.locationSize*W*ce,k)}}else if(F!==void 0){const te=F[X];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(G.location,te);break;case 3:i.vertexAttrib3fv(G.location,te);break;case 4:i.vertexAttrib4fv(G.location,te);break;default:i.vertexAttrib1fv(G.location,te)}}}}g()}function b(){C();for(const y in n){const A=n[y];for(const P in A){const L=A[P];for(const N in L)d(L[N].object),delete L[N];delete A[P]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;const A=n[y.id];for(const P in A){const L=A[P];for(const N in L)d(L[N].object),delete L[N];delete A[P]}delete n[y.id]}function T(y){for(const A in n){const P=n[A];if(P[y.id]===void 0)continue;const L=P[y.id];for(const N in L)d(L[N].object),delete L[N];delete P[y.id]}}function C(){E(),o=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:g}}function Em(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let f=0;for(let _=0;_<u;_++)f+=d[_];t.update(f,n,1)}function l(c,d,u,h){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],d[_],h[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let _=0;for(let v=0;v<u;v++)_+=d[v]*h[v];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sm(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==dn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const C=T===pr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==pn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Mn&&!C)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),g=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:b,maxSamples:S}}function Am(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Un,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||r;return r=h,n=u.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){const _=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!r||_===null||_.length===0||s&&!m)s?d(null):c();else{const g=s?0:n,x=g*4;let M=p.clippingState||null;l.value=M,M=d(_,h,x,f);for(let b=0;b!==x;++b)M[b]=t[b];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,f,_){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,_!==!0||m===null){const p=f+v*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=f;x!==v;++x,M+=4)o.copy(u[x]).applyMatrix4(g,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Tm(i){let e=new WeakMap;function t(o,a){return a===Qo?o.mapping=ar:a===ea&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Qo||a===ea)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Wd(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Ji=4,pc=[.125,.215,.35,.446,.526,.582],vi=20,Co=new ku,mc=new Be;let Ro=null,Po=0,Io=0,Do=!1;const _i=(1+Math.sqrt(5))/2,qi=1/_i,_c=[new D(-_i,qi,0),new D(_i,qi,0),new D(-qi,0,_i),new D(qi,0,_i),new D(0,_i,-qi),new D(0,_i,qi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],wm=new D;class Ua{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=wm}=s;Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ro,Po,Io),this._renderer.xr.enabled=Do,e.scissorTest=!1,Ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ro=this._renderer.getRenderTarget(),Po=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:pr,format:dn,colorSpace:cr,depthBuffer:!1},r=gc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gc(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cm(s)),this._blurMaterial=Rm(s,e,t)}return r}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,Co)}_sceneToCubeUV(e,t,n,r,s){const l=new Ht(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(mc),u.toneMapping=ni,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));const v=new Xs({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),m=new ct(new oi,v);let p=!1;const g=e.background;g?g.isColor&&(v.color.copy(g),e.background=null,p=!0):(v.color.copy(mc),p=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[x],s.y,s.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[x]));const b=this._cubeSize;Ss(r,M*b,x>2?b:0,b,b),u.setRenderTarget(r),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===ar||e.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vc());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;Ss(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Co)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_c[(r-s-1)%_c.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new ct(this._lodPlanes[r],c),h=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*vi-1),v=s/_,m=isFinite(s)?1+Math.floor(d*v):vi;m>vi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const p=[];let g=0;for(let T=0;T<vi;++T){const C=T/v,E=Math.exp(-C*C/2);p.push(E),T===0?g+=E:T<m&&(g+=2*E)}for(let T=0;T<p.length;T++)p[T]=p[T]/g;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=_,h.mipInt.value=x-n;const M=this._sizeLods[r],b=3*M*(r>x-Ji?r-x+Ji:0),S=4*(this._cubeSize-M);Ss(t,b,S,3*M,2*M),l.setRenderTarget(t),l.render(u,Co)}}function Cm(i){const e=[],t=[],n=[];let r=i;const s=i-Ji+1+pc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Ji?l=pc[o-i+Ji-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,_=6,v=3,m=2,p=1,g=new Float32Array(v*_*f),x=new Float32Array(m*_*f),M=new Float32Array(p*_*f);for(let S=0;S<f;S++){const T=S%3*2/3-1,C=S>2?0:-1,E=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];g.set(E,v*_*S),x.set(h,m*_*S);const y=[S,S,S,S,S,S];M.set(y,p*_*S)}const b=new At;b.setAttribute("position",new fn(g,v)),b.setAttribute("uv",new fn(x,m)),b.setAttribute("faceIndex",new fn(M,p)),e.push(b),r>Ji&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function gc(i,e,t){const n=new ri(i,e,t);return n.texture.mapping=Gs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ss(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Rm(i,e,t){const n=new Float32Array(vi),r=new D(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:dl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function vc(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dl(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function xc(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function dl(){return`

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
	`}function Pm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Qo||l===ea,d=l===ar||l===lr;if(c||d){let u=e.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Ua(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||d&&f&&r(f)?(t===null&&(t=new Ua(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Im(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Wr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Dm(i,e,t,n){const r={},s=new WeakMap;function o(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const _ in h.attributes)e.remove(h.attributes[_]);h.removeEventListener("dispose",o),delete r[h.id];const f=s.get(h);f&&(e.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const f in h)e.update(h[f],i.ARRAY_BUFFER)}function c(u){const h=[],f=u.index,_=u.attributes.position;let v=0;if(f!==null){const g=f.array;v=f.version;for(let x=0,M=g.length;x<M;x+=3){const b=g[x+0],S=g[x+1],T=g[x+2];h.push(b,S,S,T,T,b)}}else if(_!==void 0){const g=_.array;v=_.version;for(let x=0,M=g.length/3-1;x<M;x+=3){const b=x+0,S=x+1,T=x+2;h.push(b,S,S,T,T,b)}}else return;const m=new(pu(h)?vu:gu)(h,1);m.version=v;const p=s.get(u);p&&e.remove(p),s.set(u,m)}function d(u){const h=s.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function Lm(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){i.drawElements(n,f,s,h*o),t.update(f,n,1)}function c(h,f,_){_!==0&&(i.drawElementsInstanced(n,f,s,h*o,_),t.update(f,n,_))}function d(h,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,n,1)}function u(h,f,_,v){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,v,0,_);let p=0;for(let g=0;g<_;g++)p+=f[g]*v[g];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Um(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Nm(i,e,t){const n=new WeakMap,r=new et;function s(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;h!==void 0&&h.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let b=a.attributes.position.count*M,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const T=new Float32Array(b*S*4*u),C=new mu(T,b,S,u);C.type=Mn,C.needsUpdate=!0;const E=M*4;for(let A=0;A<u;A++){const P=p[A],L=g[A],N=x[A],z=b*S*4*A;for(let F=0;F<P.count;F++){const X=F*E;_===!0&&(r.fromBufferAttribute(P,F),T[z+X+0]=r.x,T[z+X+1]=r.y,T[z+X+2]=r.z,T[z+X+3]=0),v===!0&&(r.fromBufferAttribute(L,F),T[z+X+4]=r.x,T[z+X+5]=r.y,T[z+X+6]=r.z,T[z+X+7]=0),m===!0&&(r.fromBufferAttribute(N,F),T[z+X+8]=r.x,T[z+X+9]=r.y,T[z+X+10]=r.z,T[z+X+11]=N.itemSize===4?r.w:1)}}h={count:u,texture:C,size:new le(b,S)},n.set(a,h),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function Fm(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Hu=new Rt,Mc=new Au(1,1),Gu=new mu,Wu=new Cd,Xu=new bu,yc=[],bc=[],Ec=new Float32Array(16),Sc=new Float32Array(9),Ac=new Float32Array(4);function _r(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=yc[r];if(s===void 0&&(s=new Float32Array(r),yc[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Mt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ys(i,e){let t=bc[e];t===void 0&&(t=new Int32Array(e),bc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Om(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function Bm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function Vm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;Ac.set(n),i.uniformMatrix2fv(this.addr,!1,Ac),yt(t,n)}}function Hm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;Sc.set(n),i.uniformMatrix3fv(this.addr,!1,Sc),yt(t,n)}}function Gm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Mt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(Mt(t,n))return;Ec.set(n),i.uniformMatrix4fv(this.addr,!1,Ec),yt(t,n)}}function Wm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function jm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function Ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function qm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function $m(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function Zm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function Km(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function Jm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Mc.compareFunction=fu,s=Mc):s=Hu,t.setTexture2D(e||s,r)}function Qm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Wu,r)}function e_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Xu,r)}function t_(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Gu,r)}function n_(i){switch(i){case 5126:return Om;case 35664:return zm;case 35665:return Bm;case 35666:return km;case 35674:return Vm;case 35675:return Hm;case 35676:return Gm;case 5124:case 35670:return Wm;case 35667:case 35671:return Xm;case 35668:case 35672:return jm;case 35669:case 35673:return Ym;case 5125:return qm;case 36294:return $m;case 36295:return Zm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return t_}}function i_(i,e){i.uniform1fv(this.addr,e)}function r_(i,e){const t=_r(e,this.size,2);i.uniform2fv(this.addr,t)}function s_(i,e){const t=_r(e,this.size,3);i.uniform3fv(this.addr,t)}function o_(i,e){const t=_r(e,this.size,4);i.uniform4fv(this.addr,t)}function a_(i,e){const t=_r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function l_(i,e){const t=_r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function c_(i,e){const t=_r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function u_(i,e){i.uniform1iv(this.addr,e)}function h_(i,e){i.uniform2iv(this.addr,e)}function d_(i,e){i.uniform3iv(this.addr,e)}function f_(i,e){i.uniform4iv(this.addr,e)}function p_(i,e){i.uniform1uiv(this.addr,e)}function m_(i,e){i.uniform2uiv(this.addr,e)}function __(i,e){i.uniform3uiv(this.addr,e)}function g_(i,e){i.uniform4uiv(this.addr,e)}function v_(i,e,t){const n=this.cache,r=e.length,s=Ys(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Hu,s[o])}function x_(i,e,t){const n=this.cache,r=e.length,s=Ys(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Wu,s[o])}function M_(i,e,t){const n=this.cache,r=e.length,s=Ys(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Xu,s[o])}function y_(i,e,t){const n=this.cache,r=e.length,s=Ys(t,r);Mt(n,s)||(i.uniform1iv(this.addr,s),yt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Gu,s[o])}function b_(i){switch(i){case 5126:return i_;case 35664:return r_;case 35665:return s_;case 35666:return o_;case 35674:return a_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return u_;case 35667:case 35671:return h_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return __;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return y_}}class E_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n_(t.type)}}class S_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b_(t.type)}}class A_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const Lo=/(\w+)(\])?(\[|\.)?/g;function Tc(i,e){i.seq.push(e),i.map[e.id]=e}function T_(i,e,t){const n=i.name,r=n.length;for(Lo.lastIndex=0;;){const s=Lo.exec(n),o=Lo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Tc(t,c===void 0?new E_(a,i,e):new S_(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new A_(a),Tc(t,u)),t=u}}}class Ns{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);T_(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function wc(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const w_=37297;let C_=0;function R_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Cc=new Xe;function P_(i){Je._getMatrix(Cc,Je.workingColorSpace,i);const e=`mat3( ${Cc.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Os:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+R_(i.getShaderSource(e),a)}else return s}function I_(i,e){const t=P_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function D_(i,e){let t;switch(e){case Vh:t="Linear";break;case Hh:t="Reinhard";break;case Gh:t="Cineon";break;case Wh:t="ACESFilmic";break;case jh:t="AgX";break;case Yh:t="Neutral";break;case Xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const As=new D;function L_(){Je.getLuminanceCoefficients(As);const i=As.x.toFixed(4),e=As.y.toFixed(4),t=As.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function N_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function F_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Cr(i){return i!==""}function Pc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ic(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const O_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Na(i){return i.replace(O_,B_)}const z_=new Map;function B_(i,e){let t=je[e];if(t===void 0){const n=z_.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Na(t)}const k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dc(i){return i.replace(k_,V_)}function V_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Lc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function H_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===iu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ru?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(e="SHADOWMAP_TYPE_VSM"),e}function G_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case lr:e="ENVMAP_TYPE_CUBE";break;case Gs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function W_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function X_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wa:e="ENVMAP_BLENDING_MULTIPLY";break;case Bh:e="ENVMAP_BLENDING_MIX";break;case kh:e="ENVMAP_BLENDING_ADD";break}return e}function j_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Y_(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=H_(t),c=G_(t),d=W_(t),u=X_(t),h=j_(t),f=U_(t),_=N_(s),v=r.createProgram();let m,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Cr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Cr).join(`
`),p.length>0&&(p+=`
`)):(m=[Lc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[Lc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?je.tonemapping_pars_fragment:"",t.toneMapping!==ni?D_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,I_("linearToOutputTexel",t.outputColorSpace),L_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),o=Na(o),o=Pc(o,t),o=Ic(o,t),a=Na(a),a=Pc(a,t),a=Ic(a,t),o=Dc(o),a=Dc(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=g+m+o,M=g+p+a,b=wc(r,r.VERTEX_SHADER,x),S=wc(r,r.FRAGMENT_SHADER,M);r.attachShader(v,b),r.attachShader(v,S),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(A){if(i.debug.checkShaderErrors){const P=r.getProgramInfoLog(v)||"",L=r.getShaderInfoLog(b)||"",N=r.getShaderInfoLog(S)||"",z=P.trim(),F=L.trim(),X=N.trim();let G=!0,ee=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,b,S);else{const te=Rc(r,b,"vertex"),ae=Rc(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+te+`
`+ae)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||X==="")&&(ee=!1);ee&&(A.diagnostics={runnable:G,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:X,prefix:p}})}r.deleteShader(b),r.deleteShader(S),C=new Ns(r,v),E=F_(r,v)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(v,w_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=S,this}let q_=0;class $_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Z_(e),t.set(e,n)),n}}class Z_{constructor(e){this.id=q_++,this.code=e,this.usedTimes=0}}function K_(i,e,t,n,r,s,o){const a=new tl,l=new $_,c=new Set,d=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures;let f=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,y,A,P,L){const N=P.fog,z=L.geometry,F=E.isMeshStandardMaterial?P.environment:null,X=(E.isMeshStandardMaterial?t:e).get(E.envMap||F),G=X&&X.mapping===Gs?X.image.height:null,ee=_[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const te=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=te!==void 0?te.length:0;let Ie=0;z.morphAttributes.position!==void 0&&(Ie=1),z.morphAttributes.normal!==void 0&&(Ie=2),z.morphAttributes.color!==void 0&&(Ie=3);let q,J,ce,k;if(ee){const Qe=vn[ee];q=Qe.vertexShader,J=Qe.fragmentShader}else q=E.vertexShader,J=E.fragmentShader,l.update(E),ce=l.getVertexShaderID(E),k=l.getFragmentShaderID(E);const W=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),ve=L.isInstancedMesh===!0,fe=L.isBatchedMesh===!0,Ve=!!E.map,nt=!!E.matcap,U=!!X,De=!!E.aoMap,de=!!E.lightMap,Ee=!!E.bumpMap,Me=!!E.normalMap,$e=!!E.displacementMap,xe=!!E.emissiveMap,ye=!!E.metalnessMap,Ye=!!E.roughnessMap,ut=E.anisotropy>0,I=E.clearcoat>0,w=E.dispersion>0,V=E.iridescence>0,Z=E.sheen>0,Q=E.transmission>0,$=ut&&!!E.anisotropyMap,Ce=I&&!!E.clearcoatMap,ue=I&&!!E.clearcoatNormalMap,we=I&&!!E.clearcoatRoughnessMap,Re=V&&!!E.iridescenceMap,se=V&&!!E.iridescenceThicknessMap,ge=Z&&!!E.sheenColorMap,Oe=Z&&!!E.sheenRoughnessMap,Pe=!!E.specularMap,me=!!E.specularColorMap,We=!!E.specularIntensityMap,O=Q&&!!E.transmissionMap,oe=Q&&!!E.thicknessMap,he=!!E.gradientMap,Se=!!E.alphaMap,ie=E.alphaTest>0,K=!!E.alphaHash,Te=!!E.extensions;let ke=ni;E.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(ke=i.toneMapping);const at={shaderID:ee,shaderType:E.type,shaderName:E.name,vertexShader:q,fragmentShader:J,defines:E.defines,customVertexShaderID:ce,customFragmentShaderID:k,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:fe,batchingColor:fe&&L._colorsTexture!==null,instancing:ve,instancingColor:ve&&L.instanceColor!==null,instancingMorph:ve&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:cr,alphaToCoverage:!!E.alphaToCoverage,map:Ve,matcap:nt,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:G,aoMap:De,lightMap:de,bumpMap:Ee,normalMap:Me,displacementMap:h&&$e,emissiveMap:xe,normalMapObjectSpace:Me&&E.normalMapType===Kh,normalMapTangentSpace:Me&&E.normalMapType===Ka,metalnessMap:ye,roughnessMap:Ye,anisotropy:ut,anisotropyMap:$,clearcoat:I,clearcoatMap:Ce,clearcoatNormalMap:ue,clearcoatRoughnessMap:we,dispersion:w,iridescence:V,iridescenceMap:Re,iridescenceThicknessMap:se,sheen:Z,sheenColorMap:ge,sheenRoughnessMap:Oe,specularMap:Pe,specularColorMap:me,specularIntensityMap:We,transmission:Q,transmissionMap:O,thicknessMap:oe,gradientMap:he,opaque:E.transparent===!1&&E.blending===ir&&E.alphaToCoverage===!1,alphaMap:Se,alphaTest:ie,alphaHash:K,combine:E.combine,mapUv:Ve&&v(E.map.channel),aoMapUv:De&&v(E.aoMap.channel),lightMapUv:de&&v(E.lightMap.channel),bumpMapUv:Ee&&v(E.bumpMap.channel),normalMapUv:Me&&v(E.normalMap.channel),displacementMapUv:$e&&v(E.displacementMap.channel),emissiveMapUv:xe&&v(E.emissiveMap.channel),metalnessMapUv:ye&&v(E.metalnessMap.channel),roughnessMapUv:Ye&&v(E.roughnessMap.channel),anisotropyMapUv:$&&v(E.anisotropyMap.channel),clearcoatMapUv:Ce&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Re&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:se&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&v(E.sheenRoughnessMap.channel),specularMapUv:Pe&&v(E.specularMap.channel),specularColorMapUv:me&&v(E.specularColorMap.channel),specularIntensityMapUv:We&&v(E.specularIntensityMap.channel),transmissionMapUv:O&&v(E.transmissionMap.channel),thicknessMapUv:oe&&v(E.thicknessMap.channel),alphaMapUv:Se&&v(E.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Me||ut),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(Ve||Se),fog:!!N,useFog:E.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:L.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:Ie,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ke,decodeVideoTexture:Ve&&E.map.isVideoTexture===!0&&Je.getTransfer(E.map.colorSpace)===rt,decodeVideoTextureEmissive:xe&&E.emissiveMap.isVideoTexture===!0&&Je.getTransfer(E.emissiveMap.colorSpace)===rt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ut,flipSided:E.side===Ft,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Te&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&E.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const A in E.defines)y.push(A),y.push(E.defines[A]);return E.isRawShaderMaterial===!1&&(g(y,E),x(y,E),y.push(i.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function g(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function x(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const y=_[E.type];let A;if(y){const P=vn[y];A=Mu.clone(P.uniforms)}else A=E.uniforms;return A}function b(E,y){let A;for(let P=0,L=d.length;P<L;P++){const N=d[P];if(N.cacheKey===y){A=N,++A.usedTimes;break}}return A===void 0&&(A=new Y_(i,y,E,s),d.push(A)),A}function S(E){if(--E.usedTimes===0){const y=d.indexOf(E);d[y]=d[d.length-1],d.pop(),E.destroy()}}function T(E){l.remove(E)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:b,releaseProgram:S,releaseShaderCache:T,programs:d,dispose:C}}function J_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Uc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,h,f,_,v,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:_,renderOrder:u.renderOrder,z:v,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,h,f,_,v,m){const p=o(u,h,f,_,v,m);f.transmission>0?n.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(u,h,f,_,v,m){const p=o(u,h,f,_,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,h){t.length>1&&t.sort(u||Q_),n.length>1&&n.sort(h||Uc),r.length>1&&r.sort(h||Uc)}function d(){for(let u=e,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function eg(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Nc,i.set(n,[o])):r>=s.length?(o=new Nc,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function tg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Be};break;case"SpotLight":t={position:new D,direction:new D,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function ng(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let ig=0;function rg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sg(i){const e=new tg,t=ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const r=new D,s=new tt,o=new tt;function a(c){let d=0,u=0,h=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,_=0,v=0,m=0,p=0,g=0,x=0,M=0,b=0,S=0,T=0;c.sort(rg);for(let E=0,y=c.length;E<y;E++){const A=c[E],P=A.color,L=A.intensity,N=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)d+=P.r*L,u+=P.g*L,h+=P.b*L;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],L);T++}else if(A.isDirectionalLight){const F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){const X=A.shadow,G=t.get(A);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=z,n.directionalShadowMatrix[f]=A.shadow.matrix,g++}n.directional[f]=F,f++}else if(A.isSpotLight){const F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(P).multiplyScalar(L),F.distance=N,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[v]=F;const X=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,X.updateMatrices(A),A.castShadow&&S++),n.spotLightMatrix[v]=X.matrix,A.castShadow){const G=t.get(A);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=z,M++}v++}else if(A.isRectAreaLight){const F=e.get(A);F.color.copy(P).multiplyScalar(L),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=F,m++}else if(A.isPointLight){const F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){const X=A.shadow,G=t.get(A);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=z,n.pointShadowMatrix[_]=A.shadow.matrix,x++}n.point[_]=F,_++}else if(A.isHemisphereLight){const F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(L),F.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==f||C.pointLength!==_||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==g||C.numPointShadows!==x||C.numSpotShadows!==M||C.numSpotMaps!==b||C.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=M+b-S,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,C.directionalLength=f,C.pointLength=_,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=g,C.numPointShadows=x,C.numSpotShadows=M,C.numSpotMaps=b,C.numLightProbes=T,n.version=ig++)}function l(c,d){let u=0,h=0,f=0,_=0,v=0;const m=d.matrixWorldInverse;for(let p=0,g=c.length;p<g;p++){const x=c[p];if(x.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),u++}else if(x.isSpotLight){const M=n.spot[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),f++}else if(x.isRectAreaLight){const M=n.rectArea[_];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const M=n.point[h];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const M=n.hemi[v];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:l,state:n}}function Fc(i){const e=new sg(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function og(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Fc(i),e.set(r,[a])):s>=o.length?(a=new Fc(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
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
}`;function cg(i,e,t){let n=new il;const r=new le,s=new le,o=new et,a=new Pf({depthPacking:Zh}),l=new If,c={},d=t.maxTextureSize,u={[ii]:Ft,[Ft]:ii,[Ut]:Ut},h=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:ag,fragmentShader:lg}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const _=new At;_.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ct(_,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let p=this.type;this.render=function(S,T,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const E=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ti),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=p!==Ln&&this.type===Ln,N=p===Ln&&this.type!==Ln;for(let z=0,F=S.length;z<F;z++){const X=S[z],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ee=G.getFrameExtents();if(r.multiply(ee),s.copy(G.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ee.x),r.x=s.x*ee.x,G.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ee.y),r.y=s.y*ee.y,G.mapSize.y=s.y)),G.map===null||L===!0||N===!0){const ae=this.type!==Ln?{minFilter:Kt,magFilter:Kt}:{};G.map!==null&&G.map.dispose(),G.map=new ri(r.x,r.y,ae),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const te=G.getViewportCount();for(let ae=0;ae<te;ae++){const Ie=G.getViewport(ae);o.set(s.x*Ie.x,s.y*Ie.y,s.x*Ie.z,s.y*Ie.w),P.viewport(o),G.updateMatrices(X,ae),n=G.getFrustum(),M(T,C,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===Ln&&g(G,C),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,y,A)};function g(S,T){const C=e.update(v);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ri(r.x,r.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,C,h,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,C,f,v,null)}function x(S,T,C,E){let y=null;const A=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(A!==void 0)y=A;else if(y=C.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const P=y.uuid,L=T.uuid;let N=c[P];N===void 0&&(N={},c[P]=N);let z=N[L];z===void 0&&(z=y.clone(),N[L]=z,T.addEventListener("dispose",b)),y=z}if(y.visible=T.visible,y.wireframe=T.wireframe,E===Ln?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const P=i.properties.get(y);P.light=C}return y}function M(S,T,C,E,y){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===Ln)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);const L=e.update(S),N=S.material;if(Array.isArray(N)){const z=L.groups;for(let F=0,X=z.length;F<X;F++){const G=z[F],ee=N[G.materialIndex];if(ee&&ee.visible){const te=x(S,ee,E,y);S.onBeforeShadow(i,S,T,C,L,te,G),i.renderBufferDirect(C,null,L,te,S,G),S.onAfterShadow(i,S,T,C,L,te,G)}}}else if(N.visible){const z=x(S,N,E,y);S.onBeforeShadow(i,S,T,C,L,z,null),i.renderBufferDirect(C,null,L,z,S,null),S.onAfterShadow(i,S,T,C,L,z,null)}}const P=S.children;for(let L=0,N=P.length;L<N;L++)M(P[L],T,C,E,y)}function b(S){S.target.removeEventListener("dispose",b);for(const C in c){const E=c[C],y=S.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const ug={[jo]:Yo,[qo]:Ko,[$o]:Jo,[or]:Zo,[Yo]:jo,[Ko]:qo,[Jo]:$o,[Zo]:or};function hg(i,e){function t(){let O=!1;const oe=new et;let he=null;const Se=new et(0,0,0,0);return{setMask:function(ie){he!==ie&&!O&&(i.colorMask(ie,ie,ie,ie),he=ie)},setLocked:function(ie){O=ie},setClear:function(ie,K,Te,ke,at){at===!0&&(ie*=ke,K*=ke,Te*=ke),oe.set(ie,K,Te,ke),Se.equals(oe)===!1&&(i.clearColor(ie,K,Te,ke),Se.copy(oe))},reset:function(){O=!1,he=null,Se.set(-1,0,0,0)}}}function n(){let O=!1,oe=!1,he=null,Se=null,ie=null;return{setReversed:function(K){if(oe!==K){const Te=e.get("EXT_clip_control");K?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),oe=K;const ke=ie;ie=null,this.setClear(ke)}},getReversed:function(){return oe},setTest:function(K){K?W(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(K){he!==K&&!O&&(i.depthMask(K),he=K)},setFunc:function(K){if(oe&&(K=ug[K]),Se!==K){switch(K){case jo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case qo:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case Zo:i.depthFunc(i.GEQUAL);break;case Ko:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=K}},setLocked:function(K){O=K},setClear:function(K){ie!==K&&(oe&&(K=1-K),i.clearDepth(K),ie=K)},reset:function(){O=!1,he=null,Se=null,ie=null,oe=!1}}}function r(){let O=!1,oe=null,he=null,Se=null,ie=null,K=null,Te=null,ke=null,at=null;return{setTest:function(Qe){O||(Qe?W(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(Qe){oe!==Qe&&!O&&(i.stencilMask(Qe),oe=Qe)},setFunc:function(Qe,Tn,_n){(he!==Qe||Se!==Tn||ie!==_n)&&(i.stencilFunc(Qe,Tn,_n),he=Qe,Se=Tn,ie=_n)},setOp:function(Qe,Tn,_n){(K!==Qe||Te!==Tn||ke!==_n)&&(i.stencilOp(Qe,Tn,_n),K=Qe,Te=Tn,ke=_n)},setLocked:function(Qe){O=Qe},setClear:function(Qe){at!==Qe&&(i.clearStencil(Qe),at=Qe)},reset:function(){O=!1,oe=null,he=null,Se=null,ie=null,K=null,Te=null,ke=null,at=null}}}const s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let d={},u={},h=new WeakMap,f=[],_=null,v=!1,m=null,p=null,g=null,x=null,M=null,b=null,S=null,T=new Be(0,0,0),C=0,E=!1,y=null,A=null,P=null,L=null,N=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,X=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=X>=2);let ee=null,te={};const ae=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),q=new et().fromArray(ae),J=new et().fromArray(Ie);function ce(O,oe,he,Se){const ie=new Uint8Array(4),K=i.createTexture();i.bindTexture(O,K),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Te=0;Te<he;Te++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(oe+Te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return K}const k={};k[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(or),Ee(!1),Me(Rl),W(i.CULL_FACE),De(ti);function W(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function ne(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function ve(O,oe){return u[O]!==oe?(i.bindFramebuffer(O,oe),u[O]=oe,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function fe(O,oe){let he=f,Se=!1;if(O){he=h.get(oe),he===void 0&&(he=[],h.set(oe,he));const ie=O.textures;if(he.length!==ie.length||he[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Te=ie.length;K<Te;K++)he[K]=i.COLOR_ATTACHMENT0+K;he.length=ie.length,Se=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Se=!0);Se&&i.drawBuffers(he)}function Ve(O){return _!==O?(i.useProgram(O),_=O,!0):!1}const nt={[gi]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Eh]:i.FUNC_REVERSE_SUBTRACT};nt[Sh]=i.MIN,nt[Ah]=i.MAX;const U={[Th]:i.ZERO,[wh]:i.ONE,[Ch]:i.SRC_COLOR,[Wo]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ph]:i.DST_ALPHA,[Rh]:i.ONE_MINUS_SRC_COLOR,[Xo]:i.ONE_MINUS_SRC_ALPHA,[Lh]:i.ONE_MINUS_DST_COLOR,[Ih]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[Fh]:i.ONE_MINUS_CONSTANT_COLOR,[Oh]:i.CONSTANT_ALPHA,[zh]:i.ONE_MINUS_CONSTANT_ALPHA};function De(O,oe,he,Se,ie,K,Te,ke,at,Qe){if(O===ti){v===!0&&(ne(i.BLEND),v=!1);return}if(v===!1&&(W(i.BLEND),v=!0),O!==yh){if(O!==m||Qe!==E){if((p!==gi||M!==gi)&&(i.blendEquation(i.FUNC_ADD),p=gi,M=gi),Qe)switch(O){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFunc(i.ONE,i.ONE);break;case Pl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Il:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Il:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}g=null,x=null,b=null,S=null,T.set(0,0,0),C=0,m=O,E=Qe}return}ie=ie||oe,K=K||he,Te=Te||Se,(oe!==p||ie!==M)&&(i.blendEquationSeparate(nt[oe],nt[ie]),p=oe,M=ie),(he!==g||Se!==x||K!==b||Te!==S)&&(i.blendFuncSeparate(U[he],U[Se],U[K],U[Te]),g=he,x=Se,b=K,S=Te),(ke.equals(T)===!1||at!==C)&&(i.blendColor(ke.r,ke.g,ke.b,at),T.copy(ke),C=at),m=O,E=!1}function de(O,oe){O.side===Ut?ne(i.CULL_FACE):W(i.CULL_FACE);let he=O.side===Ft;oe&&(he=!he),Ee(he),O.blending===ir&&O.transparent===!1?De(ti):De(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const Se=O.stencilWrite;a.setTest(Se),Se&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),xe(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(O){y!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),y=O)}function Me(O){O!==xh?(W(i.CULL_FACE),O!==A&&(O===Rl?i.cullFace(i.BACK):O===Mh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),A=O}function $e(O){O!==P&&(F&&i.lineWidth(O),P=O)}function xe(O,oe,he){O?(W(i.POLYGON_OFFSET_FILL),(L!==oe||N!==he)&&(i.polygonOffset(oe,he),L=oe,N=he)):ne(i.POLYGON_OFFSET_FILL)}function ye(O){O?W(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function Ye(O){O===void 0&&(O=i.TEXTURE0+z-1),ee!==O&&(i.activeTexture(O),ee=O)}function ut(O,oe,he){he===void 0&&(ee===null?he=i.TEXTURE0+z-1:he=ee);let Se=te[he];Se===void 0&&(Se={type:void 0,texture:void 0},te[he]=Se),(Se.type!==O||Se.texture!==oe)&&(ee!==he&&(i.activeTexture(he),ee=he),i.bindTexture(O,oe||k[O]),Se.type=O,Se.texture=oe)}function I(){const O=te[ee];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Q(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ue(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function we(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Re(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ge(O){q.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),q.copy(O))}function Oe(O){J.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),J.copy(O))}function Pe(O,oe){let he=c.get(oe);he===void 0&&(he=new WeakMap,c.set(oe,he));let Se=he.get(O);Se===void 0&&(Se=i.getUniformBlockIndex(oe,O.name),he.set(O,Se))}function me(O,oe){const Se=c.get(oe).get(O);l.get(oe)!==Se&&(i.uniformBlockBinding(oe,Se,O.__bindingPointIndex),l.set(oe,Se))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ee=null,te={},u={},h=new WeakMap,f=[],_=null,v=!1,m=null,p=null,g=null,x=null,M=null,b=null,S=null,T=new Be(0,0,0),C=0,E=!1,y=null,A=null,P=null,L=null,N=null,q.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:ne,bindFramebuffer:ve,drawBuffers:fe,useProgram:Ve,setBlending:De,setMaterial:de,setFlipSided:Ee,setCullFace:Me,setLineWidth:$e,setPolygonOffset:xe,setScissorTest:ye,activeTexture:Ye,bindTexture:ut,unbindTexture:I,compressedTexImage2D:w,compressedTexImage3D:V,texImage2D:Re,texImage3D:se,updateUBOMapping:Pe,uniformBlockBinding:me,texStorage2D:ue,texStorage3D:we,texSubImage2D:Z,texSubImage3D:Q,compressedTexSubImage2D:$,compressedTexSubImage3D:Ce,scissor:ge,viewport:Oe,reset:We}}function dg(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,w){return f?new OffscreenCanvas(I,w):Bs("canvas")}function v(I,w,V){let Z=1;const Q=ut(I);if((Q.width>V||Q.height>V)&&(Z=V/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const $=Math.floor(Z*Q.width),Ce=Math.floor(Z*Q.height);u===void 0&&(u=_($,Ce));const ue=w?_($,Ce):u;return ue.width=$,ue.height=Ce,ue.getContext("2d").drawImage(I,0,0,$,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Ce+")."),ue}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function g(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,w,V,Z,Q=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=w;if(w===i.RED&&(V===i.FLOAT&&($=i.R32F),V===i.HALF_FLOAT&&($=i.R16F),V===i.UNSIGNED_BYTE&&($=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.R8UI),V===i.UNSIGNED_SHORT&&($=i.R16UI),V===i.UNSIGNED_INT&&($=i.R32UI),V===i.BYTE&&($=i.R8I),V===i.SHORT&&($=i.R16I),V===i.INT&&($=i.R32I)),w===i.RG&&(V===i.FLOAT&&($=i.RG32F),V===i.HALF_FLOAT&&($=i.RG16F),V===i.UNSIGNED_BYTE&&($=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RG8UI),V===i.UNSIGNED_SHORT&&($=i.RG16UI),V===i.UNSIGNED_INT&&($=i.RG32UI),V===i.BYTE&&($=i.RG8I),V===i.SHORT&&($=i.RG16I),V===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGB8UI),V===i.UNSIGNED_SHORT&&($=i.RGB16UI),V===i.UNSIGNED_INT&&($=i.RGB32UI),V===i.BYTE&&($=i.RGB8I),V===i.SHORT&&($=i.RGB16I),V===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&($=i.RGBA8UI),V===i.UNSIGNED_SHORT&&($=i.RGBA16UI),V===i.UNSIGNED_INT&&($=i.RGBA32UI),V===i.BYTE&&($=i.RGBA8I),V===i.SHORT&&($=i.RGBA16I),V===i.INT&&($=i.RGBA32I)),w===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){const Ce=Q?Os:Je.getTransfer(Z);V===i.FLOAT&&($=i.RGBA32F),V===i.HALF_FLOAT&&($=i.RGBA16F),V===i.UNSIGNED_BYTE&&($=Ce===rt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function M(I,w){let V;return I?w===null||w===Ti||w===kr?V=i.DEPTH24_STENCIL8:w===Mn?V=i.DEPTH32F_STENCIL8:w===Br&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ti||w===kr?V=i.DEPTH_COMPONENT24:w===Mn?V=i.DEPTH_COMPONENT32F:w===Br&&(V=i.DEPTH_COMPONENT16),V}function b(I,w){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Kt&&I.minFilter!==Zt?Math.log2(Math.max(w.width,w.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?w.mipmaps.length:1}function S(I){const w=I.target;w.removeEventListener("dispose",S),C(w),w.isVideoTexture&&d.delete(w)}function T(I){const w=I.target;w.removeEventListener("dispose",T),y(w)}function C(I){const w=n.get(I);if(w.__webglInit===void 0)return;const V=I.source,Z=h.get(V);if(Z){const Q=Z[w.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(I),Object.keys(Z).length===0&&h.delete(V)}n.remove(I)}function E(I){const w=n.get(I);i.deleteTexture(w.__webglTexture);const V=I.source,Z=h.get(V);delete Z[w.__cacheKey],o.memory.textures--}function y(I){const w=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let Q=0;Q<w.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(w.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)i.deleteFramebuffer(w.__webglFramebuffer[Z]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const V=I.textures;for(let Z=0,Q=V.length;Z<Q;Z++){const $=n.get(V[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(V[Z])}n.remove(I)}let A=0;function P(){A=0}function L(){const I=A;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),A+=1,I}function N(I){const w=[];return w.push(I.wrapS),w.push(I.wrapT),w.push(I.wrapR||0),w.push(I.magFilter),w.push(I.minFilter),w.push(I.anisotropy),w.push(I.internalFormat),w.push(I.format),w.push(I.type),w.push(I.generateMipmaps),w.push(I.premultiplyAlpha),w.push(I.flipY),w.push(I.unpackAlignment),w.push(I.colorSpace),w.join()}function z(I,w){const V=n.get(I);if(I.isVideoTexture&&ye(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){const Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(V,I,w);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function F(I,w){const V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){k(V,I,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function X(I,w){const V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){k(V,I,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function G(I,w){const V=n.get(I);if(I.version>0&&V.__version!==I.version){W(V,I,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}const ee={[zr]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},te={[Kt]:i.NEAREST,[qh]:i.NEAREST_MIPMAP_NEAREST,[ts]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[Qs]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},ae={[Jh]:i.NEVER,[rd]:i.ALWAYS,[Qh]:i.LESS,[fu]:i.LEQUAL,[ed]:i.EQUAL,[id]:i.GEQUAL,[td]:i.GREATER,[nd]:i.NOTEQUAL};function Ie(I,w){if(w.type===Mn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Zt||w.magFilter===Qs||w.magFilter===ts||w.magFilter===On||w.minFilter===Zt||w.minFilter===Qs||w.minFilter===ts||w.minFilter===On)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ee[w.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ee[w.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ee[w.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,te[w.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,te[w.minFilter]),w.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ae[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Kt||w.minFilter!==ts&&w.minFilter!==On||w.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function q(I,w){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,w.addEventListener("dispose",S));const Z=w.source;let Q=h.get(Z);Q===void 0&&(Q={},h.set(Z,Q));const $=N(w);if($!==I.__cacheKey){Q[$]===void 0&&(Q[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),Q[$].usedTimes++;const Ce=Q[I.__cacheKey];Ce!==void 0&&(Q[I.__cacheKey].usedTimes--,Ce.usedTimes===0&&E(w)),I.__cacheKey=$,I.__webglTexture=Q[$].texture}return V}function J(I,w,V){return Math.floor(Math.floor(I/V)/w)}function ce(I,w,V,Z){const $=I.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,V,Z,w.data);else{$.sort((se,ge)=>se.start-ge.start);let Ce=0;for(let se=1;se<$.length;se++){const ge=$[Ce],Oe=$[se],Pe=ge.start+ge.count,me=J(Oe.start,w.width,4),We=J(ge.start,w.width,4);Oe.start<=Pe+1&&me===We&&J(Oe.start+Oe.count-1,w.width,4)===me?ge.count=Math.max(ge.count,Oe.start+Oe.count-ge.start):(++Ce,$[Ce]=Oe)}$.length=Ce+1;const ue=i.getParameter(i.UNPACK_ROW_LENGTH),we=i.getParameter(i.UNPACK_SKIP_PIXELS),Re=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let se=0,ge=$.length;se<ge;se++){const Oe=$[se],Pe=Math.floor(Oe.start/4),me=Math.ceil(Oe.count/4),We=Pe%w.width,O=Math.floor(Pe/w.width),oe=me,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),t.texSubImage2D(i.TEXTURE_2D,0,We,O,oe,he,V,Z,w.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function k(I,w,V){let Z=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=i.TEXTURE_3D);const Q=q(I,w),$=w.source;t.bindTexture(Z,I.__webglTexture,i.TEXTURE0+V);const Ce=n.get($);if($.version!==Ce.__version||Q===!0){t.activeTexture(i.TEXTURE0+V);const ue=Je.getPrimaries(Je.workingColorSpace),we=w.colorSpace===Jn?null:Je.getPrimaries(w.colorSpace),Re=w.colorSpace===Jn||ue===we?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let se=v(w.image,!1,r.maxTextureSize);se=Ye(w,se);const ge=s.convert(w.format,w.colorSpace),Oe=s.convert(w.type);let Pe=x(w.internalFormat,ge,Oe,w.colorSpace,w.isVideoTexture);Ie(Z,w);let me;const We=w.mipmaps,O=w.isVideoTexture!==!0,oe=Ce.__version===void 0||Q===!0,he=$.dataReady,Se=b(w,se);if(w.isDepthTexture)Pe=M(w.format===Hr,w.type),oe&&(O?t.texStorage2D(i.TEXTURE_2D,1,Pe,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Pe,se.width,se.height,0,ge,Oe,null));else if(w.isDataTexture)if(We.length>0){O&&oe&&t.texStorage2D(i.TEXTURE_2D,Se,Pe,We[0].width,We[0].height);for(let ie=0,K=We.length;ie<K;ie++)me=We[ie],O?he&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,me.width,me.height,ge,Oe,me.data):t.texImage2D(i.TEXTURE_2D,ie,Pe,me.width,me.height,0,ge,Oe,me.data);w.generateMipmaps=!1}else O?(oe&&t.texStorage2D(i.TEXTURE_2D,Se,Pe,se.width,se.height),he&&ce(w,se,ge,Oe)):t.texImage2D(i.TEXTURE_2D,0,Pe,se.width,se.height,0,ge,Oe,se.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){O&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Pe,We[0].width,We[0].height,se.depth);for(let ie=0,K=We.length;ie<K;ie++)if(me=We[ie],w.format!==dn)if(ge!==null)if(O){if(he)if(w.layerUpdates.size>0){const Te=fc(me.width,me.height,w.format,w.type);for(const ke of w.layerUpdates){const at=me.data.subarray(ke*Te/me.data.BYTES_PER_ELEMENT,(ke+1)*Te/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ke,me.width,me.height,1,ge,at)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,me.width,me.height,se.depth,ge,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,Pe,me.width,me.height,se.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,me.width,me.height,se.depth,ge,Oe,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,Pe,me.width,me.height,se.depth,0,ge,Oe,me.data)}else{O&&oe&&t.texStorage2D(i.TEXTURE_2D,Se,Pe,We[0].width,We[0].height);for(let ie=0,K=We.length;ie<K;ie++)me=We[ie],w.format!==dn?ge!==null?O?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,me.width,me.height,ge,me.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,Pe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?he&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,me.width,me.height,ge,Oe,me.data):t.texImage2D(i.TEXTURE_2D,ie,Pe,me.width,me.height,0,ge,Oe,me.data)}else if(w.isDataArrayTexture)if(O){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Pe,se.width,se.height,se.depth),he)if(w.layerUpdates.size>0){const ie=fc(se.width,se.height,w.format,w.type);for(const K of w.layerUpdates){const Te=se.data.subarray(K*ie/se.data.BYTES_PER_ELEMENT,(K+1)*ie/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,se.width,se.height,1,ge,Oe,Te)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ge,Oe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,se.width,se.height,se.depth,0,ge,Oe,se.data);else if(w.isData3DTexture)O?(oe&&t.texStorage3D(i.TEXTURE_3D,Se,Pe,se.width,se.height,se.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ge,Oe,se.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,se.width,se.height,se.depth,0,ge,Oe,se.data);else if(w.isFramebufferTexture){if(oe)if(O)t.texStorage2D(i.TEXTURE_2D,Se,Pe,se.width,se.height);else{let ie=se.width,K=se.height;for(let Te=0;Te<Se;Te++)t.texImage2D(i.TEXTURE_2D,Te,Pe,ie,K,0,ge,Oe,null),ie>>=1,K>>=1}}else if(We.length>0){if(O&&oe){const ie=ut(We[0]);t.texStorage2D(i.TEXTURE_2D,Se,Pe,ie.width,ie.height)}for(let ie=0,K=We.length;ie<K;ie++)me=We[ie],O?he&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ge,Oe,me):t.texImage2D(i.TEXTURE_2D,ie,Pe,ge,Oe,me);w.generateMipmaps=!1}else if(O){if(oe){const ie=ut(se);t.texStorage2D(i.TEXTURE_2D,Se,Pe,ie.width,ie.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Oe,se)}else t.texImage2D(i.TEXTURE_2D,0,Pe,ge,Oe,se);m(w)&&p(Z),Ce.__version=$.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function W(I,w,V){if(w.image.length!==6)return;const Z=q(I,w),Q=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);const $=n.get(Q);if(Q.version!==$.__version||Z===!0){t.activeTexture(i.TEXTURE0+V);const Ce=Je.getPrimaries(Je.workingColorSpace),ue=w.colorSpace===Jn?null:Je.getPrimaries(w.colorSpace),we=w.colorSpace===Jn||Ce===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Re=w.isCompressedTexture||w.image[0].isCompressedTexture,se=w.image[0]&&w.image[0].isDataTexture,ge=[];for(let K=0;K<6;K++)!Re&&!se?ge[K]=v(w.image[K],!0,r.maxCubemapSize):ge[K]=se?w.image[K].image:w.image[K],ge[K]=Ye(w,ge[K]);const Oe=ge[0],Pe=s.convert(w.format,w.colorSpace),me=s.convert(w.type),We=x(w.internalFormat,Pe,me,w.colorSpace),O=w.isVideoTexture!==!0,oe=$.__version===void 0||Z===!0,he=Q.dataReady;let Se=b(w,Oe);Ie(i.TEXTURE_CUBE_MAP,w);let ie;if(Re){O&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,We,Oe.width,Oe.height);for(let K=0;K<6;K++){ie=ge[K].mipmaps;for(let Te=0;Te<ie.length;Te++){const ke=ie[Te];w.format!==dn?Pe!==null?O?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,0,0,ke.width,ke.height,Pe,ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,We,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,0,0,ke.width,ke.height,Pe,me,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te,We,ke.width,ke.height,0,Pe,me,ke.data)}}}else{if(ie=w.mipmaps,O&&oe){ie.length>0&&Se++;const K=ut(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,We,K.width,K.height)}for(let K=0;K<6;K++)if(se){O?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ge[K].width,ge[K].height,Pe,me,ge[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,We,ge[K].width,ge[K].height,0,Pe,me,ge[K].data);for(let Te=0;Te<ie.length;Te++){const at=ie[Te].image[K].image;O?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,0,0,at.width,at.height,Pe,me,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,We,at.width,at.height,0,Pe,me,at.data)}}else{O?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Pe,me,ge[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,We,Pe,me,ge[K]);for(let Te=0;Te<ie.length;Te++){const ke=ie[Te];O?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,0,0,Pe,me,ke.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Te+1,We,Pe,me,ke.image[K])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),$.__version=Q.version,w.onUpdate&&w.onUpdate(w)}I.__version=w.version}function ne(I,w,V,Z,Q,$){const Ce=s.convert(V.format,V.colorSpace),ue=s.convert(V.type),we=x(V.internalFormat,Ce,ue,V.colorSpace),Re=n.get(w),se=n.get(V);if(se.__renderTarget=w,!Re.__hasExternalTextures){const ge=Math.max(1,w.width>>$),Oe=Math.max(1,w.height>>$);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,we,ge,Oe,w.depth,0,Ce,ue,null):t.texImage2D(Q,$,we,ge,Oe,0,Ce,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,se.__webglTexture,0,$e(w)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,se.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(I,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),w.depthBuffer){const Z=w.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,$=M(w.stencilBuffer,Q),Ce=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=$e(w);xe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,$,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,I)}else{const Z=w.textures;for(let Q=0;Q<Z.length;Q++){const $=Z[Q],Ce=s.convert($.format,$.colorSpace),ue=s.convert($.type),we=x($.internalFormat,Ce,ue,$.colorSpace),Re=$e(w);V&&xe(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,we,w.width,w.height):xe(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Re,we,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,we,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(I,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);const Q=Z.__webglTexture,$=$e(w);if(w.depthTexture.format===Vr)xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(w.depthTexture.format===Hr)xe(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Ve(I){const w=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==I.depthTexture){const Z=I.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){const Q=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),w.__depthDisposeCallback=Q}w.__boundDepthTexture=Z}if(I.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Z=I.texture.mipmaps;Z&&Z.length>0?fe(w.__webglFramebuffer[0],I):fe(w.__webglFramebuffer,I)}else if(V){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=i.createRenderbuffer(),ve(w.__webglDepthbuffer[Z],I,!1);else{const Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,$)}}else{const Z=I.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ve(w.__webglDepthbuffer,I,!1);else{const Q=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(I,w,V){const Z=n.get(I);w!==void 0&&ne(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ve(I)}function U(I){const w=I.texture,V=n.get(I),Z=n.get(w);I.addEventListener("dispose",T);const Q=I.textures,$=I.isWebGLCubeRenderTarget===!0,Ce=Q.length>1;if(Ce||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=w.version,o.memory.textures++),$){V.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ue]=[];for(let we=0;we<w.mipmaps.length;we++)V.__webglFramebuffer[ue][we]=i.createFramebuffer()}else V.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ue=0;ue<w.mipmaps.length;ue++)V.__webglFramebuffer[ue]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let ue=0,we=Q.length;ue<we;ue++){const Re=n.get(Q[ue]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&xe(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ue=0;ue<Q.length;ue++){const we=Q[ue];V.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ue]);const Re=s.convert(we.format,we.colorSpace),se=s.convert(we.type),ge=x(we.internalFormat,Re,se,we.colorSpace,I.isXRRenderTarget===!0),Oe=$e(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ge,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,V.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(V.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,w);for(let ue=0;ue<6;ue++)if(w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)ne(V.__webglFramebuffer[ue][we],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,we);else ne(V.__webglFramebuffer[ue],I,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(w)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let ue=0,we=Q.length;ue<we;ue++){const Re=Q[ue],se=n.get(Re);let ge=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ge=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,se.__webglTexture),Ie(ge,Re),ne(V.__webglFramebuffer,I,Re,i.COLOR_ATTACHMENT0+ue,ge,0),m(Re)&&p(ge)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ue=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),Ie(ue,w),w.mipmaps&&w.mipmaps.length>0)for(let we=0;we<w.mipmaps.length;we++)ne(V.__webglFramebuffer[we],I,w,i.COLOR_ATTACHMENT0,ue,we);else ne(V.__webglFramebuffer,I,w,i.COLOR_ATTACHMENT0,ue,0);m(w)&&p(ue),t.unbindTexture()}I.depthBuffer&&Ve(I)}function De(I){const w=I.textures;for(let V=0,Z=w.length;V<Z;V++){const Q=w[V];if(m(Q)){const $=g(I),Ce=n.get(Q).__webglTexture;t.bindTexture($,Ce),p($),t.unbindTexture()}}}const de=[],Ee=[];function Me(I){if(I.samples>0){if(xe(I)===!1){const w=I.textures,V=I.width,Z=I.height;let Q=i.COLOR_BUFFER_BIT;const $=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(I),ue=w.length>1;if(ue)for(let Re=0;Re<w.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer);const we=I.texture.mipmaps;we&&we.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Re=0;Re<w.length;Re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);const se=n.get(w[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,Q,i.NEAREST),l===!0&&(de.length=0,Ee.length=0,de.push(i.COLOR_ATTACHMENT0+Re),I.depthBuffer&&I.resolveDepthBuffer===!1&&(de.push($),Ee.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Re=0;Re<w.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Re]);const se=n.get(w[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function $e(I){return Math.min(r.maxSamples,I.samples)}function xe(I){const w=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ye(I){const w=o.render.frame;d.get(I)!==w&&(d.set(I,w),I.update())}function Ye(I,w){const V=I.colorSpace,Z=I.format,Q=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==cr&&V!==Jn&&(Je.getTransfer(V)===rt?(Z!==dn||Q!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function ut(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=nt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ve,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=xe}function fg(i,e){function t(n,r=Jn){let s;const o=Je.getTransfer(r);if(n===pn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ou)return i.BYTE;if(n===au)return i.SHORT;if(n===Br)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===Ti)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===pr)return i.HALF_FLOAT;if(n===uu)return i.ALPHA;if(n===hu)return i.RGB;if(n===dn)return i.RGBA;if(n===Vr)return i.DEPTH_COMPONENT;if(n===Hr)return i.DEPTH_STENCIL;if(n===Ws)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===du)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Za)return i.RGBA_INTEGER;if(n===Is||n===Ds||n===Ls||n===Us)if(o===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Us)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===na||n===ia||n===ra||n===sa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===na)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ia)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ra)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oa||n===aa||n===la)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===oa||n===aa)return o===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===la)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ca||n===ua||n===ha||n===da||n===fa||n===pa||n===ma||n===_a||n===ga||n===va||n===xa||n===Ma||n===ya||n===ba)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ca)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ua)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ha)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===da)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ma)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_a)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ga)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===va)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xa)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ma)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ya)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ba)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===Sa||n===Aa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ea)return o===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Aa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ta||n===wa||n===Ca||n===Ra)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ta)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ra)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mg=`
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

}`;class _g{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Tu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Sn({vertexShader:pg,fragmentShader:mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Jr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gg extends Pi{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,f=null,_=null;const v=typeof XRWebGLBinding<"u",m=new _g,p={},g=t.getContextAttributes();let x=null,M=null;const b=[],S=[],T=new le;let C=null;const E=new Ht;E.viewport=new et;const y=new Ht;y.viewport=new et;const A=[E,y],P=new Ff;let L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let W=b[k];return W===void 0&&(W=new yo,b[k]=W),W.getTargetRaySpace()},this.getControllerGrip=function(k){let W=b[k];return W===void 0&&(W=new yo,b[k]=W),W.getGripSpace()},this.getHand=function(k){let W=b[k];return W===void 0&&(W=new yo,b[k]=W),W.getHandSpace()};function z(k){const W=S.indexOf(k.inputSource);if(W===-1)return;const ne=b[W];ne!==void 0&&(ne.update(k.inputSource,k.frame,c||o),ne.dispatchEvent({type:k.type,data:k.inputSource}))}function F(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",X);for(let k=0;k<b.length;k++){const W=S[k];W!==null&&(S[k]=null,b[k].disconnect(W))}L=null,N=null,m.reset();for(const k in p)delete p[k];e.setRenderTarget(x),f=null,h=null,u=null,r=null,M=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){s=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(k){if(r=k,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",F),r.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ve=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?Hr:Vr,ve=g.stencil?kr:Ti);const Ve={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(Ve),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new ri(h.textureWidth,h.textureHeight,{format:dn,type:pn,depthTexture:new Au(h.textureWidth,h.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ri(f.framebufferWidth,f.framebufferHeight,{format:dn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(k){for(let W=0;W<k.removed.length;W++){const ne=k.removed[W],ve=S.indexOf(ne);ve>=0&&(S[ve]=null,b[ve].disconnect(ne))}for(let W=0;W<k.added.length;W++){const ne=k.added[W];let ve=S.indexOf(ne);if(ve===-1){for(let Ve=0;Ve<b.length;Ve++)if(Ve>=S.length){S.push(ne),ve=Ve;break}else if(S[Ve]===null){S[Ve]=ne,ve=Ve;break}if(ve===-1)break}const fe=b[ve];fe&&fe.connect(ne)}}const G=new D,ee=new D;function te(k,W,ne){G.setFromMatrixPosition(W.matrixWorld),ee.setFromMatrixPosition(ne.matrixWorld);const ve=G.distanceTo(ee),fe=W.projectionMatrix.elements,Ve=ne.projectionMatrix.elements,nt=fe[14]/(fe[10]-1),U=fe[14]/(fe[10]+1),De=(fe[9]+1)/fe[5],de=(fe[9]-1)/fe[5],Ee=(fe[8]-1)/fe[0],Me=(Ve[8]+1)/Ve[0],$e=nt*Ee,xe=nt*Me,ye=ve/(-Ee+Me),Ye=ye*-Ee;if(W.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Ye),k.translateZ(ye),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),fe[10]===-1)k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const ut=nt+ye,I=U+ye,w=$e-Ye,V=xe+(ve-Ye),Z=De*U/I*ut,Q=de*U/I*ut;k.projectionMatrix.makePerspective(w,V,Z,Q,ut,I),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function ae(k,W){W===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(W.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(r===null)return;let W=k.near,ne=k.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),P.near=y.near=E.near=W,P.far=y.far=E.far=ne,(L!==P.near||N!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),L=P.near,N=P.far),P.layers.mask=k.layers.mask|6,E.layers.mask=P.layers.mask&3,y.layers.mask=P.layers.mask&5;const ve=k.parent,fe=P.cameras;ae(P,ve);for(let Ve=0;Ve<fe.length;Ve++)ae(fe[Ve],ve);fe.length===2?te(P,E,y):P.projectionMatrix.copy(E.projectionMatrix),Ie(k,P,ve)};function Ie(k,W,ne){ne===null?k.matrix.copy(W.matrixWorld):(k.matrix.copy(ne.matrixWorld),k.matrix.invert(),k.matrix.multiply(W.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(W.projectionMatrix),k.projectionMatrixInverse.copy(W.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Gr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(k){l=k,h!==null&&(h.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(k){return p[k]};let q=null;function J(k,W){if(d=W.getViewerPose(c||o),_=W,d!==null){const ne=d.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ve=!1;ne.length!==P.cameras.length&&(P.cameras.length=0,ve=!0);for(let U=0;U<ne.length;U++){const De=ne[U];let de=null;if(f!==null)de=f.getViewport(De);else{const Me=u.getViewSubImage(h,De);de=Me.viewport,U===0&&(e.setRenderTargetTextures(M,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(M))}let Ee=A[U];Ee===void 0&&(Ee=new Ht,Ee.layers.enable(U),Ee.viewport=new et,A[U]=Ee),Ee.matrix.fromArray(De.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(De.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(de.x,de.y,de.width,de.height),U===0&&(P.matrix.copy(Ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ve===!0&&P.cameras.push(Ee)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const U=u.getDepthInformation(ne[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let U=0;U<ne.length;U++){const De=ne[U].camera;if(De){let de=p[De];de||(de=new Tu,p[De]=de);const Ee=u.getCameraImage(De);de.sourceTexture=Ee}}}}for(let ne=0;ne<b.length;ne++){const ve=S[ne],fe=b[ne];ve!==null&&fe!==void 0&&fe.update(ve,W,c||o)}q&&q(k,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),_=null}const ce=new Vu;ce.setAnimationLoop(J),this.setAnimationLoop=function(k){q=k},this.dispose=function(){}}}const mi=new mn,vg=new tt;function xg(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,g,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,g,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const g=e.get(p),x=g.envMap,M=g.envMapRotation;x&&(m.envMap.value=x,mi.copy(M),mi.x*=-1,mi.y*=-1,mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(vg.makeRotationFromEuler(mi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,g,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*g,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,g){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const g=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Mg(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,x){const M=x.program;n.uniformBlockBinding(g,M)}function c(g,x){let M=r[g.id];M===void 0&&(_(g),M=d(g),r[g.id]=M,g.addEventListener("dispose",m));const b=x.program;n.updateUBOMapping(g,b);const S=e.render.frame;s[g.id]!==S&&(h(g),s[g.id]=S)}function d(g){const x=u();g.__bindingPointIndex=x;const M=i.createBuffer(),b=g.__size,S=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,M),M}function u(){for(let g=0;g<a;g++)if(o.indexOf(g)===-1)return o.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(g){const x=r[g.id],M=g.uniforms,b=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let S=0,T=M.length;S<T;S++){const C=Array.isArray(M[S])?M[S]:[M[S]];for(let E=0,y=C.length;E<y;E++){const A=C[E];if(f(A,S,E,b)===!0){const P=A.__offset,L=Array.isArray(A.value)?A.value:[A.value];let N=0;for(let z=0;z<L.length;z++){const F=L[z],X=v(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,P+N,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(g,x,M,b){const S=g.value,T=x+"_"+M;if(b[T]===void 0)return typeof S=="number"||typeof S=="boolean"?b[T]=S:b[T]=S.clone(),!0;{const C=b[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return b[T]=S,!0}else if(C.equals(S)===!1)return C.copy(S),!0}return!1}function _(g){const x=g.uniforms;let M=0;const b=16;for(let T=0,C=x.length;T<C;T++){const E=Array.isArray(x[T])?x[T]:[x[T]];for(let y=0,A=E.length;y<A;y++){const P=E[y],L=Array.isArray(P.value)?P.value:[P.value];for(let N=0,z=L.length;N<z;N++){const F=L[N],X=v(F),G=M%b,ee=G%X.boundary,te=G+ee;M+=ee,te!==0&&b-te<X.storage&&(M+=b-te),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=X.storage}}}const S=M%b;return S>0&&(M+=b-S),g.__size=M,g.__cache={},this}function v(g){const x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=48,x.storage=48):g.isMatrix4?(x.boundary=64,x.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),x}function m(g){const x=g.target;x.removeEventListener("dispose",m);const M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const g in r)i.deleteBuffer(r[g]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class yg{constructor(e={}){const{canvas:t=yd(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const g=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let b=!1;this._outputColorSpace=Vt;let S=0,T=0,C=null,E=-1,y=null;const A=new et,P=new et;let L=null;const N=new Be(0);let z=0,F=t.width,X=t.height,G=1,ee=null,te=null;const ae=new et(0,0,F,X),Ie=new et(0,0,F,X);let q=!1;const J=new il;let ce=!1,k=!1;const W=new tt,ne=new D,ve=new et,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function nt(){return C===null?G:1}let U=n;function De(R,B){return t.getContext(R,B)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ga}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Se,!1),t.addEventListener("webglcontextcreationerror",ie,!1),U===null){const B="webgl2";if(U=De(B,R),U===null)throw De(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let de,Ee,Me,$e,xe,ye,Ye,ut,I,w,V,Z,Q,$,Ce,ue,we,Re,se,ge,Oe,Pe,me,We;function O(){de=new Im(U),de.init(),Pe=new fg(U,de),Ee=new Sm(U,de,e,Pe),Me=new hg(U,de),Ee.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),$e=new Um(U),xe=new J_,ye=new dg(U,de,Me,xe,Ee,Pe,$e),Ye=new Tm(M),ut=new Pm(M),I=new kf(U),me=new bm(U,I),w=new Dm(U,I,$e,me),V=new Fm(U,w,I,$e),se=new Nm(U,Ee,ye),ue=new Am(xe),Z=new K_(M,Ye,ut,de,Ee,me,ue),Q=new xg(M,xe),$=new eg,Ce=new og(de),Re=new ym(M,Ye,ut,Me,V,f,l),we=new cg(M,V,Ee),We=new Mg(U,$e,Ee,Me),ge=new Em(U,de,$e),Oe=new Lm(U,de,$e),$e.programs=Z.programs,M.capabilities=Ee,M.extensions=de,M.properties=xe,M.renderLists=$,M.shadowMap=we,M.state=Me,M.info=$e}O();const oe=new gg(M,U);this.xr=oe,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const R=de.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=de.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(F,X,!1))},this.getSize=function(R){return R.set(F,X)},this.setSize=function(R,B,j=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,X=B,t.width=Math.floor(R*G),t.height=Math.floor(B*G),j===!0&&(t.style.width=R+"px",t.style.height=B+"px"),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(F*G,X*G).floor()},this.setDrawingBufferSize=function(R,B,j){F=R,X=B,G=j,t.width=Math.floor(R*j),t.height=Math.floor(B*j),this.setViewport(0,0,R,B)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(ae)},this.setViewport=function(R,B,j,Y){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,B,j,Y),Me.viewport(A.copy(ae).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Ie)},this.setScissor=function(R,B,j,Y){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,B,j,Y),Me.scissor(P.copy(Ie).multiplyScalar(G).round())},this.getScissorTest=function(){return q},this.setScissorTest=function(R){Me.setScissorTest(q=R)},this.setOpaqueSort=function(R){ee=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,j=!0){let Y=0;if(R){let H=!1;if(C!==null){const re=C.texture.format;H=re===Za||re===$a||re===qa}if(H){const re=C.texture.type,_e=re===pn||re===Ti||re===Br||re===kr||re===ja||re===Ya,Ae=Re.getClearColor(),be=Re.getClearAlpha(),Fe=Ae.r,ze=Ae.g,Le=Ae.b;_e?(_[0]=Fe,_[1]=ze,_[2]=Le,_[3]=be,U.clearBufferuiv(U.COLOR,0,_)):(v[0]=Fe,v[1]=ze,v[2]=Le,v[3]=be,U.clearBufferiv(U.COLOR,0,v))}else Y|=U.COLOR_BUFFER_BIT}B&&(Y|=U.DEPTH_BUFFER_BIT),j&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Se,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Re.dispose(),$.dispose(),Ce.dispose(),xe.dispose(),Ye.dispose(),ut.dispose(),V.dispose(),me.dispose(),We.dispose(),Z.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",_n),oe.removeEventListener("sessionend",El),li.stop()};function he(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const R=$e.autoReset,B=we.enabled,j=we.autoUpdate,Y=we.needsUpdate,H=we.type;O(),$e.autoReset=R,we.enabled=B,we.autoUpdate=j,we.needsUpdate=Y,we.type=H}function ie(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function K(R){const B=R.target;B.removeEventListener("dispose",K),Te(B)}function Te(R){ke(R),xe.remove(R)}function ke(R){const B=xe.get(R).programs;B!==void 0&&(B.forEach(function(j){Z.releaseProgram(j)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,j,Y,H,re){B===null&&(B=fe);const _e=H.isMesh&&H.matrixWorld.determinant()<0,Ae=dh(R,B,j,Y,H);Me.setMaterial(Y,_e);let be=j.index,Fe=1;if(Y.wireframe===!0){if(be=w.getWireframeAttribute(j),be===void 0)return;Fe=2}const ze=j.drawRange,Le=j.attributes.position;let qe=ze.start*Fe,it=(ze.start+ze.count)*Fe;re!==null&&(qe=Math.max(qe,re.start*Fe),it=Math.min(it,(re.start+re.count)*Fe)),be!==null?(qe=Math.max(qe,0),it=Math.min(it,be.count)):Le!=null&&(qe=Math.max(qe,0),it=Math.min(it,Le.count));const mt=it-qe;if(mt<0||mt===1/0)return;me.setup(H,Y,Ae,j,be);let lt,ot=ge;if(be!==null&&(lt=I.get(be),ot=Oe,ot.setIndex(lt)),H.isMesh)Y.wireframe===!0?(Me.setLineWidth(Y.wireframeLinewidth*nt()),ot.setMode(U.LINES)):ot.setMode(U.TRIANGLES);else if(H.isLine){let Ne=Y.linewidth;Ne===void 0&&(Ne=1),Me.setLineWidth(Ne*nt()),H.isLineSegments?ot.setMode(U.LINES):H.isLineLoop?ot.setMode(U.LINE_LOOP):ot.setMode(U.LINE_STRIP)}else H.isPoints?ot.setMode(U.POINTS):H.isSprite&&ot.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Wr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))ot.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ne=H._multiDrawStarts,ht=H._multiDrawCounts,Ke=H._multiDrawCount,Gt=be?I.get(be).bytesPerElement:1,Li=xe.get(Y).currentProgram.getUniforms();for(let Wt=0;Wt<Ke;Wt++)Li.setValue(U,"_gl_DrawID",Wt),ot.render(Ne[Wt]/Gt,ht[Wt])}else if(H.isInstancedMesh)ot.renderInstances(qe,mt,H.count);else if(j.isInstancedBufferGeometry){const Ne=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ht=Math.min(j.instanceCount,Ne);ot.renderInstances(qe,mt,ht)}else ot.render(qe,mt)};function at(R,B,j){R.transparent===!0&&R.side===Ut&&R.forceSinglePass===!1?(R.side=Ft,R.needsUpdate=!0,es(R,B,j),R.side=ii,R.needsUpdate=!0,es(R,B,j),R.side=Ut):es(R,B,j)}this.compile=function(R,B,j=null){j===null&&(j=R),p=Ce.get(j),p.init(B),x.push(p),j.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==j&&R.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const Y=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const re=H.material;if(re)if(Array.isArray(re))for(let _e=0;_e<re.length;_e++){const Ae=re[_e];at(Ae,j,H),Y.add(Ae)}else at(re,j,H),Y.add(re)}),p=x.pop(),Y},this.compileAsync=function(R,B,j=null){const Y=this.compile(R,B,j);return new Promise(H=>{function re(){if(Y.forEach(function(_e){xe.get(_e).currentProgram.isReady()&&Y.delete(_e)}),Y.size===0){H(R);return}setTimeout(re,10)}de.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let Qe=null;function Tn(R){Qe&&Qe(R)}function _n(){li.stop()}function El(){li.start()}const li=new Vu;li.setAnimationLoop(Tn),typeof self<"u"&&li.setContext(self),this.setAnimationLoop=function(R){Qe=R,oe.setAnimationLoop(R),R===null?li.stop():li.start()},oe.addEventListener("sessionstart",_n),oe.addEventListener("sessionend",El),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(B),B=oe.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,B,C),p=Ce.get(R,x.length),p.init(B),x.push(p),W.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J.setFromProjectionMatrix(W,yn,B.reversedDepth),k=this.localClippingEnabled,ce=ue.init(this.clippingPlanes,k),m=$.get(R,g.length),m.init(),g.push(m),oe.enabled===!0&&oe.isPresenting===!0){const re=M.xr.getDepthSensingMesh();re!==null&&Ks(re,B,-1/0,M.sortObjects)}Ks(R,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ee,te),Ve=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ve&&Re.addToRenderList(m,R),this.info.render.frame++,ce===!0&&ue.beginShadows();const j=p.state.shadowsArray;we.render(j,R,B),ce===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,H=m.transmissive;if(p.setupLights(),B.isArrayCamera){const re=B.cameras;if(H.length>0)for(let _e=0,Ae=re.length;_e<Ae;_e++){const be=re[_e];Al(Y,H,R,be)}Ve&&Re.render(R);for(let _e=0,Ae=re.length;_e<Ae;_e++){const be=re[_e];Sl(m,R,be,be.viewport)}}else H.length>0&&Al(Y,H,R,B),Ve&&Re.render(R),Sl(m,R,B);C!==null&&T===0&&(ye.updateMultisampleRenderTarget(C),ye.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(M,R,B),me.resetDefaultState(),E=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],ce===!0&&ue.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function Ks(R,B,j,Y){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||J.intersectsSprite(R)){Y&&ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(W);const _e=V.update(R),Ae=R.material;Ae.visible&&m.push(R,_e,Ae,j,ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||J.intersectsObject(R))){const _e=V.update(R),Ae=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ve.copy(R.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),ve.copy(_e.boundingSphere.center)),ve.applyMatrix4(R.matrixWorld).applyMatrix4(W)),Array.isArray(Ae)){const be=_e.groups;for(let Fe=0,ze=be.length;Fe<ze;Fe++){const Le=be[Fe],qe=Ae[Le.materialIndex];qe&&qe.visible&&m.push(R,_e,qe,j,ve.z,Le)}}else Ae.visible&&m.push(R,_e,Ae,j,ve.z,null)}}const re=R.children;for(let _e=0,Ae=re.length;_e<Ae;_e++)Ks(re[_e],B,j,Y)}function Sl(R,B,j,Y){const H=R.opaque,re=R.transmissive,_e=R.transparent;p.setupLightsView(j),ce===!0&&ue.setGlobalState(M.clippingPlanes,j),Y&&Me.viewport(A.copy(Y)),H.length>0&&Qr(H,B,j),re.length>0&&Qr(re,B,j),_e.length>0&&Qr(_e,B,j),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Al(R,B,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new ri(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?pr:pn,minFilter:On,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));const re=p.state.transmissionRenderTarget[Y.id],_e=Y.viewport||A;re.setSize(_e.z*M.transmissionResolutionScale,_e.w*M.transmissionResolutionScale);const Ae=M.getRenderTarget(),be=M.getActiveCubeFace(),Fe=M.getActiveMipmapLevel();M.setRenderTarget(re),M.getClearColor(N),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear(),Ve&&Re.render(j);const ze=M.toneMapping;M.toneMapping=ni;const Le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ce===!0&&ue.setGlobalState(M.clippingPlanes,Y),Qr(R,j,Y),ye.updateMultisampleRenderTarget(re),ye.updateRenderTargetMipmap(re),de.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let it=0,mt=B.length;it<mt;it++){const lt=B[it],ot=lt.object,Ne=lt.geometry,ht=lt.material,Ke=lt.group;if(ht.side===Ut&&ot.layers.test(Y.layers)){const Gt=ht.side;ht.side=Ft,ht.needsUpdate=!0,Tl(ot,j,Y,Ne,ht,Ke),ht.side=Gt,ht.needsUpdate=!0,qe=!0}}qe===!0&&(ye.updateMultisampleRenderTarget(re),ye.updateRenderTargetMipmap(re))}M.setRenderTarget(Ae,be,Fe),M.setClearColor(N,z),Le!==void 0&&(Y.viewport=Le),M.toneMapping=ze}function Qr(R,B,j){const Y=B.isScene===!0?B.overrideMaterial:null;for(let H=0,re=R.length;H<re;H++){const _e=R[H],Ae=_e.object,be=_e.geometry,Fe=_e.group;let ze=_e.material;ze.allowOverride===!0&&Y!==null&&(ze=Y),Ae.layers.test(j.layers)&&Tl(Ae,B,j,be,ze,Fe)}}function Tl(R,B,j,Y,H,re){R.onBeforeRender(M,B,j,Y,H,re),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(M,B,j,Y,R,re),H.transparent===!0&&H.side===Ut&&H.forceSinglePass===!1?(H.side=Ft,H.needsUpdate=!0,M.renderBufferDirect(j,B,Y,H,R,re),H.side=ii,H.needsUpdate=!0,M.renderBufferDirect(j,B,Y,H,R,re),H.side=Ut):M.renderBufferDirect(j,B,Y,H,R,re),R.onAfterRender(M,B,j,Y,H,re)}function es(R,B,j){B.isScene!==!0&&(B=fe);const Y=xe.get(R),H=p.state.lights,re=p.state.shadowsArray,_e=H.state.version,Ae=Z.getParameters(R,H.state,re,B,j),be=Z.getProgramCacheKey(Ae);let Fe=Y.programs;Y.environment=R.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(R.isMeshStandardMaterial?ut:Ye).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,Fe===void 0&&(R.addEventListener("dispose",K),Fe=new Map,Y.programs=Fe);let ze=Fe.get(be);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===_e)return Cl(R,Ae),ze}else Ae.uniforms=Z.getUniforms(R),R.onBeforeCompile(Ae,M),ze=Z.acquireProgram(Ae,be),Fe.set(be,ze),Y.uniforms=Ae.uniforms;const Le=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Le.clippingPlanes=ue.uniform),Cl(R,Ae),Y.needsLights=ph(R),Y.lightsStateVersion=_e,Y.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.lightProbe.value=H.state.probe,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.directionalShadowMap.value=H.state.directionalShadowMap,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotShadowMap.value=H.state.spotShadowMap,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMap.value=H.state.pointShadowMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),Y.currentProgram=ze,Y.uniformsList=null,ze}function wl(R){if(R.uniformsList===null){const B=R.currentProgram.getUniforms();R.uniformsList=Ns.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Cl(R,B){const j=xe.get(R);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.batchingColor=B.batchingColor,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function dh(R,B,j,Y,H){B.isScene!==!0&&(B=fe),ye.resetTextureUnits();const re=B.fog,_e=Y.isMeshStandardMaterial?B.environment:null,Ae=C===null?M.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:cr,be=(Y.isMeshStandardMaterial?ut:Ye).get(Y.envMap||_e),Fe=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ze=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Le=!!j.morphAttributes.position,qe=!!j.morphAttributes.normal,it=!!j.morphAttributes.color;let mt=ni;Y.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(mt=M.toneMapping);const lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ot=lt!==void 0?lt.length:0,Ne=xe.get(Y),ht=p.state.lights;if(ce===!0&&(k===!0||R!==y)){const Pt=R===y&&Y.id===E;ue.setState(Y,R,Pt)}let Ke=!1;Y.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==ht.state.version||Ne.outputColorSpace!==Ae||H.isBatchedMesh&&Ne.batching===!1||!H.isBatchedMesh&&Ne.batching===!0||H.isBatchedMesh&&Ne.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ne.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ne.instancing===!1||!H.isInstancedMesh&&Ne.instancing===!0||H.isSkinnedMesh&&Ne.skinning===!1||!H.isSkinnedMesh&&Ne.skinning===!0||H.isInstancedMesh&&Ne.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ne.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ne.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ne.instancingMorph===!1&&H.morphTexture!==null||Ne.envMap!==be||Y.fog===!0&&Ne.fog!==re||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ue.numPlanes||Ne.numIntersection!==ue.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==ze||Ne.morphTargets!==Le||Ne.morphNormals!==qe||Ne.morphColors!==it||Ne.toneMapping!==mt||Ne.morphTargetsCount!==ot)&&(Ke=!0):(Ke=!0,Ne.__version=Y.version);let Gt=Ne.currentProgram;Ke===!0&&(Gt=es(Y,B,H));let Li=!1,Wt=!1,gr=!1;const dt=Gt.getUniforms(),Jt=Ne.uniforms;if(Me.useProgram(Gt.program)&&(Li=!0,Wt=!0,gr=!0),Y.id!==E&&(E=Y.id,Wt=!0),Li||y!==R){Me.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),dt.setValue(U,"projectionMatrix",R.projectionMatrix),dt.setValue(U,"viewMatrix",R.matrixWorldInverse);const Ot=dt.map.cameraPosition;Ot!==void 0&&Ot.setValue(U,ne.setFromMatrixPosition(R.matrixWorld)),Ee.logarithmicDepthBuffer&&dt.setValue(U,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&dt.setValue(U,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Wt=!0,gr=!0)}if(H.isSkinnedMesh){dt.setOptional(U,H,"bindMatrix"),dt.setOptional(U,H,"bindMatrixInverse");const Pt=H.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),dt.setValue(U,"boneTexture",Pt.boneTexture,ye))}H.isBatchedMesh&&(dt.setOptional(U,H,"batchingTexture"),dt.setValue(U,"batchingTexture",H._matricesTexture,ye),dt.setOptional(U,H,"batchingIdTexture"),dt.setValue(U,"batchingIdTexture",H._indirectTexture,ye),dt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&dt.setValue(U,"batchingColorTexture",H._colorsTexture,ye));const Qt=j.morphAttributes;if((Qt.position!==void 0||Qt.normal!==void 0||Qt.color!==void 0)&&se.update(H,j,Gt),(Wt||Ne.receiveShadow!==H.receiveShadow)&&(Ne.receiveShadow=H.receiveShadow,dt.setValue(U,"receiveShadow",H.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Jt.envMap.value=be,Jt.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Jt.envMapIntensity.value=B.environmentIntensity),Wt&&(dt.setValue(U,"toneMappingExposure",M.toneMappingExposure),Ne.needsLights&&fh(Jt,gr),re&&Y.fog===!0&&Q.refreshFogUniforms(Jt,re),Q.refreshMaterialUniforms(Jt,Y,G,X,p.state.transmissionRenderTarget[R.id]),Ns.upload(U,wl(Ne),Jt,ye)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ns.upload(U,wl(Ne),Jt,ye),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&dt.setValue(U,"center",H.center),dt.setValue(U,"modelViewMatrix",H.modelViewMatrix),dt.setValue(U,"normalMatrix",H.normalMatrix),dt.setValue(U,"modelMatrix",H.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const Pt=Y.uniformsGroups;for(let Ot=0,Js=Pt.length;Ot<Js;Ot++){const ci=Pt[Ot];We.update(ci,Gt),We.bind(ci,Gt)}}return Gt}function fh(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function ph(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,B,j){const Y=xe.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),xe.get(R.texture).__webglTexture=B,xe.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){const j=xe.get(R);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0};const mh=U.createFramebuffer();this.setRenderTarget=function(R,B=0,j=0){C=R,S=B,T=j;let Y=!0,H=null,re=!1,_e=!1;if(R){const be=xe.get(R);if(be.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(be.__webglFramebuffer===void 0)ye.setupRenderTarget(R);else if(be.__hasExternalTextures)ye.rebindTextures(R,xe.get(R.texture).__webglTexture,xe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Le=R.depthTexture;if(be.__boundDepthTexture!==Le){if(Le!==null&&xe.has(Le)&&(R.width!==Le.image.width||R.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(R)}}const Fe=R.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(_e=!0);const ze=xe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?H=ze[B][j]:H=ze[B],re=!0):R.samples>0&&ye.useMultisampledRTT(R)===!1?H=xe.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?H=ze[j]:H=ze,A.copy(R.viewport),P.copy(R.scissor),L=R.scissorTest}else A.copy(ae).multiplyScalar(G).floor(),P.copy(Ie).multiplyScalar(G).floor(),L=q;if(j!==0&&(H=mh),Me.bindFramebuffer(U.FRAMEBUFFER,H)&&Y&&Me.drawBuffers(R,H),Me.viewport(A),Me.scissor(P),Me.setScissorTest(L),re){const be=xe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,j)}else if(_e){const be=B;for(let Fe=0;Fe<R.textures.length;Fe++){const ze=xe.get(R.textures[Fe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Fe,ze.__webglTexture,j,be)}}else if(R!==null&&j!==0){const be=xe.get(R.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,be.__webglTexture,j)}E=-1},this.readRenderTargetPixels=function(R,B,j,Y,H,re,_e,Ae=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){Me.bindFramebuffer(U.FRAMEBUFFER,be);try{const Fe=R.textures[Ae],ze=Fe.format,Le=Fe.type;if(!Ee.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-Y&&j>=0&&j<=R.height-H&&(R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae),U.readPixels(B,j,Y,H,Pe.convert(ze),Pe.convert(Le),re))}finally{const Fe=C!==null?xe.get(C).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,B,j,Y,H,re,_e,Ae=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be)if(B>=0&&B<=R.width-Y&&j>=0&&j<=R.height-H){Me.bindFramebuffer(U.FRAMEBUFFER,be);const Fe=R.textures[Ae],ze=Fe.format,Le=Fe.type;if(!Ee.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,qe),U.bufferData(U.PIXEL_PACK_BUFFER,re.byteLength,U.STREAM_READ),R.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ae),U.readPixels(B,j,Y,H,Pe.convert(ze),Pe.convert(Le),0);const it=C!==null?xe.get(C).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,it);const mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await bd(U,mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,qe),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,re),U.deleteBuffer(qe),U.deleteSync(mt),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,j=0){const Y=Math.pow(2,-j),H=Math.floor(R.image.width*Y),re=Math.floor(R.image.height*Y),_e=B!==null?B.x:0,Ae=B!==null?B.y:0;ye.setTexture2D(R,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,_e,Ae,H,re),Me.unbindTexture()};const _h=U.createFramebuffer(),gh=U.createFramebuffer();this.copyTextureToTexture=function(R,B,j=null,Y=null,H=0,re=null){re===null&&(H!==0?(Wr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=H,H=0):re=0);let _e,Ae,be,Fe,ze,Le,qe,it,mt;const lt=R.isCompressedTexture?R.mipmaps[re]:R.image;if(j!==null)_e=j.max.x-j.min.x,Ae=j.max.y-j.min.y,be=j.isBox3?j.max.z-j.min.z:1,Fe=j.min.x,ze=j.min.y,Le=j.isBox3?j.min.z:0;else{const Qt=Math.pow(2,-H);_e=Math.floor(lt.width*Qt),Ae=Math.floor(lt.height*Qt),R.isDataArrayTexture?be=lt.depth:R.isData3DTexture?be=Math.floor(lt.depth*Qt):be=1,Fe=0,ze=0,Le=0}Y!==null?(qe=Y.x,it=Y.y,mt=Y.z):(qe=0,it=0,mt=0);const ot=Pe.convert(B.format),Ne=Pe.convert(B.type);let ht;B.isData3DTexture?(ye.setTexture3D(B,0),ht=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ye.setTexture2DArray(B,0),ht=U.TEXTURE_2D_ARRAY):(ye.setTexture2D(B,0),ht=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const Ke=U.getParameter(U.UNPACK_ROW_LENGTH),Gt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Li=U.getParameter(U.UNPACK_SKIP_PIXELS),Wt=U.getParameter(U.UNPACK_SKIP_ROWS),gr=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,lt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,lt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Fe),U.pixelStorei(U.UNPACK_SKIP_ROWS,ze),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Le);const dt=R.isDataArrayTexture||R.isData3DTexture,Jt=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){const Qt=xe.get(R),Pt=xe.get(B),Ot=xe.get(Qt.__renderTarget),Js=xe.get(Pt.__renderTarget);Me.bindFramebuffer(U.READ_FRAMEBUFFER,Ot.__webglFramebuffer),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Js.__webglFramebuffer);for(let ci=0;ci<be;ci++)dt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xe.get(R).__webglTexture,H,Le+ci),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xe.get(B).__webglTexture,re,mt+ci)),U.blitFramebuffer(Fe,ze,_e,Ae,qe,it,_e,Ae,U.DEPTH_BUFFER_BIT,U.NEAREST);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||xe.has(R)){const Qt=xe.get(R),Pt=xe.get(B);Me.bindFramebuffer(U.READ_FRAMEBUFFER,_h),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,gh);for(let Ot=0;Ot<be;Ot++)dt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.__webglTexture,H,Le+Ot):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qt.__webglTexture,H),Jt?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Pt.__webglTexture,re,mt+Ot):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Pt.__webglTexture,re),H!==0?U.blitFramebuffer(Fe,ze,_e,Ae,qe,it,_e,Ae,U.COLOR_BUFFER_BIT,U.NEAREST):Jt?U.copyTexSubImage3D(ht,re,qe,it,mt+Ot,Fe,ze,_e,Ae):U.copyTexSubImage2D(ht,re,qe,it,Fe,ze,_e,Ae);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Jt?R.isDataTexture||R.isData3DTexture?U.texSubImage3D(ht,re,qe,it,mt,_e,Ae,be,ot,Ne,lt.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(ht,re,qe,it,mt,_e,Ae,be,ot,lt.data):U.texSubImage3D(ht,re,qe,it,mt,_e,Ae,be,ot,Ne,lt):R.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,re,qe,it,_e,Ae,ot,Ne,lt.data):R.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,re,qe,it,lt.width,lt.height,ot,lt.data):U.texSubImage2D(U.TEXTURE_2D,re,qe,it,_e,Ae,ot,Ne,lt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ke),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Gt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Li),U.pixelStorei(U.UNPACK_SKIP_ROWS,Wt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,gr),re===0&&B.generateMipmaps&&U.generateMipmap(ht),Me.unbindTexture()},this.initRenderTarget=function(R){xe.get(R).__webglFramebuffer===void 0&&ye.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ye.setTextureCube(R,0):R.isData3DTexture?ye.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ye.setTexture2DArray(R,0):ye.setTexture2D(R,0),Me.unbindTexture()},this.resetState=function(){S=0,T=0,C=null,Me.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}}const bg={version:"4.0.0",fecha:"2026-12-22",uso:"Maqueta visual del levantamiento conversacional. Sin verificación en sitio.",unidad:"m",niveles:1,origen:[0,0,0],referencia:"Esquina frontal izquierda del terreno a ras del suelo. Vista desde la calle.",ejes:{X:"derecha, calle ascendente",Y:"arriba",Z:"fondo"},marco:{estimado:!0,nombre:"local de la casa",origen:"Esquina frontal izquierda del porche principal al nivel de piso terminado",traslacion_a_global:[1.9,1.15,2],regla:"Sumar la traslación una sola vez a cada posición local. En XZ sumar [1.90,2.00]. No trasladar tamaños, alturas relativas ni vectores. Toda la geometría, terreno y cámaras se expresan en local salvo indicación global. Para escena dextrógira con Y arriba invertir Z global y ajustar el orden de caras."},dimensiones_totales:{estimado:!0,frente_referencia_confirmado:12.35,cuerpo_con_porche_sin_extension_xz:[12.35,9.6],envolvente_con_extension_xz:[13.9,9.6],altura_sobre_porche:3.6,terreno_visual_xz:[17.75,19],area_nominal_sin_extension_m2:100.62,area_extension_m2:10.695,terreno_real_xz:null,area_con_extension_m2:111.315},plano:{archivo:"image.webp",frente:12.35,tramos:[3.7,8.6],profundidades:[6.9,2.7],cota_en_revision:8.1},ajustes:{estimado:!0,cierre:"3.70 + 8.60 = 12.30. Se asignan 0.05 al segundo tramo para cerrar en 12.35. Fondo provisional 6.90 + 2.70 = 9.60. Retiro 9.60 − 8.10 = 1.50.",ambiguedad:"La cota de frente incluye rejas y parte del muro blanco. El croquis no ubica la extensión respecto a sus extremos. Se preservan los ejes aprobados y se añade el corredor hacia X negativo. El tramo visible de referencia de 12.35 va de X local −1.55 a 10.80. El ancho físico total del lote queda desconocido. La envolvente visual incluye franjas laterales estimadas."},convenciones:["estimado se hereda por todos los valores descendientes salvo hechos explícitos confirmados. Todas las cotas de modelado son hipótesis salvo medidas documentadas. Precisión de escritura 0.001 m.","Límites nominales XZ. Muros interiores centrados y exteriores desde cara exterior hacia el vector interior XZ. Unir esquinas, recortar cruces y sustraer vanos una vez. Pisos bajo muros, sin caras internas coincidentes.","Cajas por dos esquinas XYZ mínimas y máximas. Alturas Y absolutas locales salvo antepechos y alturas relativas. Cubiertas por vértices XYZ de la cara inferior. Interpolar linealmente.","Fotografías identificadas en orden de recepción, las tres primeras separadas. No se incrustan archivos. HEX sRGB y parámetros PBR normalizados.","En iluminación, lista vacía significa ausencia de luminaria documentada. No equivale a ausencia de luz natural. Valores null indican información pendiente."],confirmado:["Una planta. Porche y sala al mismo nivel. Se sube un escalón hacia el pasillo. Desde cocina el principal queda a la izquierda.","Porche extendido hasta patio. Circulación exterior por ambos lados. Ventanas principales hacia patio frontal.","Pisos lisos de cemento, pintados rojos en porche y sala. Gris sin pintar en cuartos, cocina y pasillo. Misma pintura verde dentro y fuera. Paneles de anime.","Zinc verde y zinc gris de cocina. Composición de láminas antiguas claras desconocida. Mesón reforzado con cabillas. Conducto de campana antigua.","Puertas interiores de madera. Puerta posterior metálica desmontada. Mamón y cactus. Garaje y construcciones independientes excluidos."],fuentes:{"F01-A":"Fachada central","F01-B":"Frente derecho","F01-C":"Frente izquierdo","IMG-01":"Porche hacia patio frontal","IMG-02":"Portón interior","IMG-03":"Extensión","IMG-04":"Corredor a patio","IMG-05":"Sala hacia acceso","IMG-06":"Sala lateral","IMG-07":"Espacio sin uso","IMG-08":"Calle en subida","IMG-09":"Fachada posterior","IMG-10":"Árbol y patio","IMG-11":"Terraza y garaje excluido","IMG-12":"Salida cocina oblicua","IMG-13":"Salida cocina frontal","IMG-14":"Patio frontal hacia porche","IMG-15":"Lateral cocina","IMG-16":"Escalera superior","IMG-17":"Principal desde puerta","IMG-18":"Principal lateral","IMG-19":"Cocina hacia pasillo","IMG-20":"Cocina izquierda","IMG-21":"Cocina derecha","IMG-22":"Puertas enfrentadas","IMG-23":"Lavaplatos","IMG-24":"Cocina hacia patio","IMG-25":"Cocina desde patio","IMG-26":"Acceso baño","IMG-27":"Vano hacia sala","IMG-28":"Secundario","IMG-29":"Tabique residual","IMG-30":"Puerta desmontada y terraza"},criterio_terreno:"La envolvente 17.75 × 19.00 es una ventana de modelado estimada que incluye la terraza y el paso lateral. No sustituye la referencia de frente de 12.35 m."},Eg={inicial:"actual",opciones:{estimado:!0,mostrar_electrodomesticos:!0,mostrar_mobiliario:!1,mostrar_objetos_temporales:!1,mostrar_vegetacion:!0,mostrar_cubiertas:!0,mostrar_cielos_rasos:!0,mostrar_cerramientos:!0,mostrar_instalaciones:!0},excluir:["garaje","construcciones independientes"],regla:"Las variantes se aplican antes de los controles de visibilidad. Mantener mesón, lavaplatos y grifería al ocultar electrodomésticos. P-07 tiene una única hoja maciza con dos posiciones alternativas.",actual:{desgaste:!0,tabique_closet:!0,hoja_P07:"apoyada en terraza",paneles:"usar huecos y desplazamientos",suelo_exterior:"mezcla irregular",tuberias:!0},restaurado:{desgaste:!1,tabique_closet:!1,remate:"Continuar cemento, pared y cielo raso en huella de ARQ-001",hoja_P07:{estimado:!0,posicion:"reinstalada cerrada",apertura:"hacia cocina"},paneles:"reponer y alinear",suelo_exterior:"MAT-059",tuberias:!0,conservar:["verde y rojo originales","mamón","cactus","rejas","pendientes","mesón abierto"],reparar:["pintura","óxido","escaleras","pañete","cubiertas","cableado superficial"],objetos_temporales:!1}},Sg={estimado:!0,fotos:["F01-A","F01-B","F01-C","IMG-03","IMG-04","IMG-08","IMG-09","IMG-10","IMG-11","IMG-12","IMG-13","IMG-14","IMG-15","IMG-16","IMG-30"],dominio_visual:[[-1.9,-2],[15.85,-2],[15.85,17],[-1.9,17]],nota:"La terraza alta queda dentro del ámbito visual. Límites legales desconocidos. Los cierres no medidos se pueden ocultar.",calle:{estimado:!0,limites:[[-4,-7],[17,-7],[17,-2],[-4,-2]],perfil_xy:[[-4,-1.25],[-1.9,-1.15],[2.2,-.95],[7.05,-.65],[13.95,-.15],[17,.08]],material:"MAT-055"},terreno:{estimado:!0,instruccion:"Interpolación lineal por paño. Recortar huella de casa, escalones y pisos. Conectar borde de calle con frente. Interrumpir en desniveles. No desplazar encuentros rígidos. Recortar caja de la escalera superior en el desnivel, cerrar cantos. No cubrir tubo, paso de cocina ni el umbral del porche.",patio_frontal:[[7.05,0],[12.35,0],[12.35,1.5],[7.05,1.5]],lateral_derecho:[[12.35,0],[15.85,0],[15.85,9.6],[12.35,9.6]],patio_posterior:[[-1.9,9.6],[14.21,9.6],[14.21,17],[-1.9,17]],retorno_izquierdo:[[-1.9,6.9],[3.7,6.9],[3.7,9.6],[-1.9,9.6]],y_patio:0,terraza_alta:[[14.21,9.6],[15.85,9.6],[15.85,17],[14.21,17]],y_terraza:.85,relieve_max:.06,pesos_actual:{"MAT-042":.4,"MAT-045":.25,"MAT-047":.15,"MAT-044":.1,"MAT-056":.07,"MAT-046":.03},restaurado:"MAT-059",excepciones:"Mantener raíces, árboles, cactus, escaleras, cerramientos, tubos y pavimentos.",franja_lateral_izquierda:[[-1.9,0],[-1.55,0],[-1.55,6.9],[-1.9,6.9]],franja_frontal:[[-1.9,-2],[15.85,-2],[15.85,0],[-1.9,0]],borde_desnivel_terraza:[[14.21,9.6],[15.85,9.6]]},cerramientos:[{estimado:!0,id:"CER-001",desde:[7.05,0],hasta:[15.85,0],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:"MAT-002",base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-002",desde:[-1.85,0],hasta:[-1.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-003",desde:[-1.85,17],hasta:[15.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-004",desde:[14.21,9.6],hasta:[14.21,12.3],alto:.85,espesor:.2,material_interior:"MAT-054",material_exterior:null,base:"Y=0",tipo:"contención",modulo:2.5},{estimado:!0,id:"CER-005",desde:[14.21,13.5],hasta:[14.21,17],alto:.85,espesor:.2,material_interior:"MAT-054",material_exterior:null,base:"Y=0",tipo:"contención",modulo:2.5},{estimado:!0,id:"CER-006",desde:[15.85,0],hasta:[15.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-007",desde:[14.21,9.6],hasta:[15.85,9.6],espesor:.2,alto:.85,base:"Y=0",tipo:"retorno provisional de contención",material_interior:"MAT-054"},{estimado:!0,id:"CER-008",desde:[-1.85,0],hasta:[-1.55,0],espesor:.15,alto:2,base:"terreno local",tipo:"cierre frontal lateral",material_interior:"MAT-013"}],escaleras:[{estimado:!0,id:"ESC-EXT-001",origen_centro_primer_frente_xyz:[2.2,-.8,-1.5],direccion_xz:[0,1],contrahuellas:5,altura:.16,huella:.3,ancho:3.9,y_llegada:0,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-IZQ",origen_centro_primer_frente_xyz:[-.65,-1.04,-1.5],direccion_xz:[0,1],contrahuellas:2,altura:.16,huella:.3,ancho:1.8,y_llegada:-.72,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-DER",origen_centro_primer_frente_xyz:[5.6,-.64,-1.2],direccion_xz:[0,1],contrahuellas:2,altura:.16,huella:.3,ancho:2.9,y_llegada:-.32,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-EXT-002",origen_centro_primer_frente_xyz:[13.05,0,12.9],direccion_xz:[1,0],contrahuellas:5,altura:.17,huella:.29,ancho:1.2,y_llegada:.85,materiales:["MAT-009"],fotos:["IMG-11","IMG-16","IMG-30"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."}],plataformas:{estimado:!0,material:"MAT-005",cajas:[[[-1.55,-.87,-.9],[.25,-.72,0]],[[4.15,-.47,-.6],[7.05,-.32,0]],[[.25,-.95,-2],[4.15,-.8,-1.5]],[[.25,-.15,-.3],[4.15,0,0]]],basamento_izquierdo:{estimado:!0,material:"MAT-007",caja:[[-1.55,-.72,-.1],[.25,0,0]]},nota:"Frente central unido al descanso del porche. Laterales bajos junto al basamento. Ajustar terreno en los encuentros con calle."},vegetacion:[{estimado:!0,id:"VEG-001",nombre:"Mamón (Melicoccus bijugatus)",anclaje_xz:[5.2,13.5],base:"terreno",altura:9,diametro:8,materiales:["MAT-048","MAT-049","MAT-050","MAT-051"],detalle:"Tronco irregular de 0.55, ramificar desde 2.20 m, copa asimétrica densa",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-002",nombre:"Cactus, especie sin identificar",anclaje_xz:[4.9,10.18],base:"terreno",altura:2.4,diametro:.65,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-003",nombre:"Arbusto frontal",anclaje_xz:[7.85,-.36],base:"terreno",altura:.8,diametro:.85,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-004",nombre:"Vegetación sobre contención",anclaje_xz:[14.35,11.4],base:"terreno",altura:.45,diametro:1,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-005",nombre:"Maleza frontal",anclaje_xz:[9.4,.75],base:"terreno",altura:.25,diametro:1.5,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual"]},{estimado:!0,id:"VEG-006",nombre:"Vegetación lateral",anclaje_xz:[13.66,5.4],base:"terreno",altura:.5,diametro:.9,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-007",nombre:"Tocón",anclaje_xz:[8.15,14.7],base:"terreno",altura:.6,diametro:.52,materiales:["MAT-048"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]}],instalaciones:[{estimado:!0,id:"HID-001",nombre:"Tubo posterior",diametro:.05,recorrido_xyz:[[4,.04,9.96],[12.68,.04,9.96]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-002",nombre:"Tubo lateral",diametro:.05,recorrido_xyz:[[12.68,.04,9.96],[12.68,.04,1.8]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-003",nombre:"Manguera",diametro:.02,recorrido_xyz:[[5,.03,10.1],[9.7,.03,10.16],[12.73,.03,10.05],[12.8,.03,4]],material:"MAT-057",funcion:null},{estimado:!0,id:"HID-004",nombre:"Codo",diametro:.05,recorrido_xyz:[[12.63,.04,9.96],[12.68,.04,9.96],[12.68,.04,9.91]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-005",nombre:"Salida de muro",diametro:.02,recorrido_xyz:[[12.35,.44,6.3],[12.49,.44,6.3]],material:"MAT-038",funcion:null}],contexto_opcional:{estimado:!0,tendido_aereo:"Hilos paralelos a la calle, sin reproducción de edificios vecinos",temporales:["andamio","carretilla","cubetas","herramientas","colchón","perfiles y residuos"]}},Ag=JSON.parse('[{"id":"N-01","muros":[{"estimado":true,"id":"MEX-01","desde":[0,1.5],"hasta":[0,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[1,0],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-02","desde":[0,6.9],"hasta":[3.7,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.3],"espesor":0.15,"material":"MAT-002","normal_interior":[0,-1],"material_interior":"MAT-001"},{"estimado":true,"id":"MEX-03","desde":[3.7,6.9],"hasta":[3.7,9.6],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.15,"material":"MAT-053","normal_interior":[1,0],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-04","desde":[3.7,9.6],"hasta":[6,9.6],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.15,"material":"MAT-053","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-05","desde":[6,9.6],"hasta":[9.3,9.6],"y_base":0,"y_coronacion_extremos":[3,3],"espesor":0.15,"material":"MAT-053","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-06","desde":[9.3,9.6],"hasta":[12.35,9.6],"y_base":0,"y_coronacion_extremos":[3,2.5],"espesor":0.15,"material":"MAT-027","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-07","desde":[12.35,9.6],"hasta":[12.35,1.5],"y_base":0,"y_coronacion_extremos":[2.5,2.5],"espesor":0.15,"material":"MAT-027","normal_interior":[-1,0],"material_interior":"MAT-018","tramos_acabado_exterior_z":[[1.5,4.85,"MAT-013"],[4.85,9.6,"MAT-027"]]},{"estimado":true,"id":"MEX-08","desde":[12.35,1.5],"hasta":[9.3,1.5],"y_base":0,"y_coronacion_extremos":[2.5,3],"espesor":0.15,"material":"MAT-027","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-09","desde":[9.3,1.5],"hasta":[6,1.5],"y_base":0,"y_coronacion_extremos":[3,3.3],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-10","desde":[6,1.5],"hasta":[3.7,1.5],"y_base":0,"y_coronacion_extremos":[3.3,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-11","desde":[3.7,1.5],"hasta":[0,1.5],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MIN-01","desde":[3.7,1.5],"hasta":[3.7,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-02","desde":[6,1.5],"hasta":[6,5.78],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-03","desde":[3.7,6.9],"hasta":[6,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-04","desde":[6,6.9],"hasta":[6,9.6],"y_base":0,"y_coronacion_extremos":[3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-05","desde":[6,5.78],"hasta":[9.3,5.78],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-06","desde":[6,6.9],"hasta":[9.3,6.9],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null,"nota":"Cerrar la diferencia de altura sobre el lado del baño con un remate junto a la cubierta verde, desde X=6."},{"estimado":true,"id":"MIN-07","desde":[9.3,1.5],"hasta":[9.3,9.6],"y_base":0,"y_coronacion_extremos":[2.9,2.9],"espesor":0.12,"material":"MAT-018","normal_interior":null,"nota":"Abertura superior de luz estimada entre dintel longitudinal y zinc, IMG-20."},{"estimado":true,"id":"MIN-08","desde":[6,5.78],"hasta":[6,6.9],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"POR-D","desde":[7.05,0],"hasta":[7.05,1.5],"y_base":0,"y_coronacion_extremos":[2.5,2.5],"espesor":0.1,"material":"MAT-002","normal_interior":null},{"estimado":true,"id":"REJ-C","desde":[0.25,0],"hasta":[4.15,0],"y_base":0,"y_coronacion_extremos":[2.15,2.15],"espesor":0.04,"material":"MAT-003","normal_interior":null,"tipo":"reja fija con portón","patrones":["ORN-001","ORN-002"]}],"aberturas":[{"estimado":true,"id":"P-01","muro":"MEX-11","desde_inicio":1.2,"segmento_xz":[[2.5,1.5],[1.6,1.5]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"abatible hacia sala","material":"MAT-024","fotos":["IMG-05","IMG-01"],"diagonales":true,"zonas":["HAB-01","HAB-02"]},{"estimado":true,"id":"P-02","muro":"MIN-01","desde_inicio":4.4,"segmento_xz":[[3.7,5.9],[3.7,6.8]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"marco sin hoja","material":"MAT-018","fotos":["IMG-27"],"zonas":["HAB-02","HAB-03"]},{"estimado":true,"id":"P-03","muro":"MIN-03","desde_inicio":0.6,"segmento_xz":[[4.3,6.9],[5,6.9]],"ancho":0.7,"alto":2.05,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible, umbral sobre espacio sin uso","material":"MAT-023","fotos":["IMG-26"],"pomo":"MAT-025","zonas":["HAB-03","HAB-05"]},{"estimado":true,"id":"P-04","muro":"MIN-05","desde_inicio":0.35,"segmento_xz":[[6.35,5.78],[7.15,5.78]],"ancho":0.8,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible hacia cuarto","material":"MAT-029","fotos":["IMG-22","IMG-17"],"marco":"MAT-028","pomo":"MAT-025","zonas":["HAB-04","HAB-07"]},{"estimado":true,"id":"P-05","muro":"MIN-06","desde_inicio":0.35,"segmento_xz":[[6.35,6.9],[7.15,6.9]],"ancho":0.8,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible hacia cuarto","material":"MAT-029","fotos":["IMG-22","IMG-29"],"marco":"MAT-028","pomo":"MAT-025","zonas":["HAB-06","HAB-07"]},{"estimado":true,"id":"P-06","muro":"MIN-07","desde_inicio":4.365,"segmento_xz":[[9.3,5.865],[9.3,6.815]],"ancho":0.95,"alto":2.15,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"vano libre","material":"MAT-018","fotos":["IMG-19","IMG-21"],"zonas":["HAB-07","HAB-08"]},{"estimado":true,"id":"P-07","muro":"MEX-06","desde_inicio":0.35,"segmento_xz":[[9.65,9.6],[10.55,9.6]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"reja exterior abatible y hoja metálica independiente","material":"MAT-041","fotos":["IMG-09","IMG-12","IMG-24","IMG-30"],"reja":"MAT-003","hoja":"MAT-058","actual":{"estimado":true,"centro_xyz":[14,1.04,11.6],"normal_xz":[-1,0],"inclinacion_grados":10},"restaurado":{"estimado":true,"reinstalada":true,"material":"MAT-024"},"zonas":["HAB-08"]},{"estimado":true,"id":"P-08","muro":"MIN-08","desde_inicio":0.06,"segmento_xz":[[6,5.84],[6,6.84]],"ancho":1,"alto":2.15,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"vano sobre escalón ESC-01","material":"MAT-018","fotos":["IMG-22","IMG-27"],"zonas":["HAB-03","HAB-07"]},{"estimado":true,"id":"P-09","muro":"POR-D","desde_inicio":0.38,"segmento_xz":[[7.05,0.38],[7.05,1.23]],"ancho":0.85,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"paso al patio frontal","material":"MAT-002","fotos":["IMG-01","IMG-14"],"zonas":["HAB-01"]},{"estimado":true,"id":"P-10","muro":"REJ-C","desde_inicio":1.425,"segmento_xz":[[1.675,0],[2.725,0]],"ancho":1.05,"alto":2.15,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"portón hacia dentro","material":"MAT-003","fotos":["F01-A","F01-B","F01-C","IMG-02"],"angulo_max_grados":90,"zonas":["HAB-01"]},{"estimado":true,"id":"V-01","muro":"MEX-01","desde_inicio":1.95,"segmento_xz":[[0,3.45],[0,4.95]],"ancho":1.5,"alto":1,"y_piso_referencia":0,"antepecho":0.9,"y_inferior":0.9,"tipo":"solo reja","material":"MAT-003","fotos":["IMG-05","IMG-06"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-02"]},{"estimado":true,"id":"V-02","muro":"MEX-10","desde_inicio":0.75,"segmento_xz":[[5.25,1.5],[4.45,1.5]],"ancho":0.8,"alto":1,"y_piso_referencia":0,"antepecho":1,"y_inferior":1,"tipo":"solo reja","material":"MAT-003","fotos":["IMG-01","IMG-07"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-01","HAB-03"]},{"estimado":true,"id":"V-03","muro":"MEX-09","desde_inicio":0.5,"segmento_xz":[[8.8,1.5],[8.4,1.5]],"ancho":0.4,"alto":0.4,"y_piso_referencia":0.15,"antepecho":1.6,"y_inferior":1.75,"tipo":"solo protector","material":"MAT-003","fotos":["IMG-17"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-04"]},{"estimado":true,"id":"V-04","muro":"MEX-09","desde_inicio":1.3,"segmento_xz":[[8,1.5],[7.1,1.5]],"ancho":0.9,"alto":1,"y_piso_referencia":0.15,"antepecho":1,"y_inferior":1.15,"tipo":"solo protector","material":"MAT-003","fotos":["IMG-17"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-04"]},{"estimado":true,"id":"V-05","muro":"MEX-04","desde_inicio":0.9,"segmento_xz":[[4.6,9.6],[5.1,9.6]],"ancho":0.5,"alto":0.4,"y_piso_referencia":0.15,"antepecho":1.7,"y_inferior":1.85,"tipo":"ventana alta probable","material":"MAT-003","fotos":["IMG-09"],"vidrio":null,"protector":true,"detalle":{},"zonas":["HAB-05"]},{"estimado":true,"id":"V-06","muro":"MEX-05","desde_inicio":1.15,"segmento_xz":[[7.15,9.6],[8.15,9.6]],"ancho":1,"alto":1,"y_piso_referencia":0.15,"antepecho":0.95,"y_inferior":1.1,"tipo":"panorámica y protector","material":"MAT-003","fotos":["IMG-09","IMG-28","IMG-29"],"vidrio":true,"protector":true,"detalle":{"patron":"ORN-004","vidrio":"MAT-030","marco_estimado":"MAT-031","mecanismo":null},"zonas":["HAB-06"]},{"estimado":true,"id":"V-07","muro":"MEX-07","desde_inicio":5.7,"segmento_xz":[[12.35,3.9],[12.35,3.3]],"ancho":0.6,"alto":0.55,"y_piso_referencia":0.15,"antepecho":1.15,"y_inferior":1.3,"tipo":"hoja hacia afuera","material":"MAT-003","fotos":["IMG-15","IMG-23"],"vidrio":null,"protector":true,"detalle":{"conjunto":"cocina","marco":"MAT-031"},"zonas":["HAB-08"]},{"estimado":true,"id":"V-08","muro":"MEX-07","desde_inicio":6.3,"segmento_xz":[[12.35,3.3],[12.35,2.7]],"ancho":0.6,"alto":0.55,"y_piso_referencia":0.15,"antepecho":1.15,"y_inferior":1.3,"tipo":"hoja hacia afuera","material":"MAT-003","fotos":["IMG-15","IMG-23"],"vidrio":null,"protector":true,"detalle":{"conjunto":"cocina","marco":"MAT-031"},"zonas":["HAB-08"]}],"pisos":[{"estimado":true,"id":"PIS-01","limites":[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],"y":0,"espesor":0.1,"material":"MAT-004"},{"estimado":true,"id":"PIS-02","limites":[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],"y":0,"espesor":0.1,"material":"MAT-004"},{"estimado":true,"id":"PIS-03","limites":[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],"y":0,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-04","limites":[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-05","limites":[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-06","limites":[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-07","limites":[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-08","limites":[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-09","nombre":"Extensión cubierta hasta patio","limites":[[-1.55,0],[0,0],[0,6.9],[-1.55,6.9]],"y":0,"espesor":0.12,"material":"MAT-004"}],"techos":[{"estimado":true,"id":"CUB-001","vertices":[[0,2.67,-0.2],[7.1,2.67,-0.2],[7.1,2.67,1.5],[0,2.67,1.5]],"material":"MAT-002","zonas":["HAB-01"],"fotos":["F01-A","F01-B","F01-C"],"espesor":0.12,"nota":"Volumen de referencia, sistema superior desconocido"},{"estimado":true,"id":"CUB-002","vertices":[[-1.69,2.27,-0.15],[0,2.57,-0.15],[0,2.57,7.05],[-1.69,2.27,7.05]],"material":"MAT-011","zonas":["PIS-09"],"fotos":["IMG-03","IMG-04"],"paso":0.15,"onda_pico_valle":0.035,"espesor":0.006},{"estimado":true,"id":"CUB-003","vertices":[[3.7,3.6,1.5],[6,3.3,1.5],[6,3.3,6.9],[3.7,3.6,6.9]],"material":"MAT-017","zonas":["HAB-03"],"fotos":["IMG-07","IMG-26","IMG-27"],"paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-004","vertices":[[9.3,3,1.35],[12.5,2.475,1.35],[12.5,2.475,9.75],[9.3,3,9.75]],"material":"MAT-032","zonas":["HAB-08"],"fotos":["IMG-20","IMG-21","IMG-23","IMG-24","IMG-25"],"entrada_luz":"Separación provisional de 0.10 sobre MIN-07, cerramiento desconocido","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-005","vertices":[[0,3.6,1.5],[3.7,3.6,1.5],[3.7,3.6,7],[0,3.6,7]],"material":"MAT-017","zonas":["HAB-02"],"fotos":["IMG-05","IMG-06"],"nota":"Cubierta oculta, plano auxiliar","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-006","vertices":[[6,3.3,1.35],[9.3,3,1.35],[9.3,3,9.75],[6,3.3,9.75]],"material":"MAT-017","zonas":["HAB-04","HAB-07","HAB-06"],"fotos":["IMG-17","IMG-22","IMG-28"],"nota":"Continuidad sobre secundario estimada","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-007","vertices":[[3.7,3.3,6.9],[6,3,6.9],[6,3,9.75],[3.7,3.3,9.75]],"material":"MAT-017","zonas":["HAB-05"],"fotos":["IMG-09"],"nota":"Forma y material de baño estimados","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005}],"cielos_rasos":[{"estimado":true,"id":"CR-01","zona":"HAB-01","y":2.5,"material":"MAT-010","modulo_xz":[0.25,1.5],"espesor":0.015,"perfil":null,"ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[],"inclinado_actual":null},{"estimado":true,"id":"CR-02","zona":"HAB-02","y":2.6,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[[0,0],[1,0],[0,1]],"inclinado_actual":null},{"estimado":true,"id":"CR-04","zona":"HAB-04","y":2.75,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[[0,1],[4,0],[4,1],[5,1]],"inclinado_actual":[4,2]},{"estimado":true,"id":"CR-06","zona":"HAB-06","y":2.75,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[],"inclinado_actual":null}],"elementos_estructurales":[{"estimado":true,"id":"COL-001","eje_xyz":[[0.125,0,0.125],[0.125,2.5,0.125]],"seccion":[0.25,0.25],"material":"MAT-001"},{"estimado":true,"id":"COL-002","eje_xyz":[[4.3,0,0.125],[4.3,2.5,0.125]],"seccion":[0.3,0.25],"material":"MAT-001"},{"estimado":true,"id":"COL-003","eje_xyz":[[6.925,0,0.125],[6.925,2.5,0.125]],"seccion":[0.25,0.25],"material":"MAT-001"},{"estimado":true,"id":"VIG-001","eje_xyz":[[0,2.36,0.125],[7.05,2.36,0.125]],"seccion":[0.25,0.28],"material":"MAT-001"},{"estimado":true,"id":"VIG-002","eje_xyz":[[0.125,2.375,0.25],[0.125,2.375,1.5]],"seccion":[0.2,0.25],"material":"MAT-001"},{"estimado":true,"id":"VIG-003","eje_xyz":[[4.3,2.375,0.25],[4.3,2.375,1.5]],"seccion":[0.2,0.25],"material":"MAT-001"},{"estimado":true,"id":"POSTE-1","eje_xyz":[[-1.5,0,0.05],[-1.5,2.3,0.05]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-2","eje_xyz":[[-1.5,0,2.3],[-1.5,2.3,2.3]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-3","eje_xyz":[[-1.5,0,4.6],[-1.5,2.3,4.6]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-4","eje_xyz":[[-1.5,0,6.85],[-1.5,2.3,6.85]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"PERFIL-1","eje_xyz":[[9.55,2.919,1.5],[9.55,2.919,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"PERFIL-2","eje_xyz":[[10.85,2.706,1.5],[10.85,2.706,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"PERFIL-3","eje_xyz":[[12.15,2.492,1.5],[12.15,2.492,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"ARQ-001","eje_xyz":[[6.06,0.15,8.12],[6.61,0.15,8.12]],"seccion":[0.12,2.6],"material":"MAT-018","nota":"Tabique residual de clóset. Eje de base, extruir hacia arriba, sin puertas ni estantes.","solo":"actual","fotos":["IMG-29"]},{"estimado":true,"id":"ESC-01","frente_xz":[[6,5.84],[6,6.84]],"desde_y":0,"hasta_y":0.15,"sentido":"+X","material":"MAT-022","regla":"Remate de piso elevado en P-08. Sin peldaño adicional."},{"estimado":true,"id":"REM-01","eje_xyz":[[6,3,6.96],[6,3,9.6]],"seccion":[0.12,0.3],"material":"MAT-018","nota":"Eje inferior. Cerrar hasta CUB-006 en el encuentro de faldones."},{"estimado":true,"id":"REM-02","vertices":[[3.7,3.3,6.9],[6,3,6.9],[6,3.3,6.9],[3.7,3.6,6.9]],"material":"MAT-018","nota":"Pañete sobre el desnivel de cubiertas. Parte de MIN-03, no duplicar caras."}],"herreria":{"estimado":true,"material":"MAT-003","marco":0.04,"barrote":0.018,"separacion_ejes":0.15,"diametro_ornamento":0.01,"patrones":[{"estimado":true,"id":"ORN-001","forma":"Volutas inferiores enfrentadas","paso":0.3,"centro_y_rel":0.35,"alto":0.18},{"estimado":true,"id":"ORN-002","forma":"Rombo con extremos enrollados","paso":1.2,"ancho":0.3,"alto":0.65,"centro_y_rel":1.1},{"estimado":true,"id":"ORN-003","forma":"Remate trapezoidal bajo cubierta lateral, barrotes ajustados a pendiente"},{"estimado":true,"id":"ORN-004","forma":"Cuatro cuadrantes con radios diagonales convergentes en cada centro","reticula":[2,2],"diametro":0.01}],"paños":[{"estimado":true,"id":"frontal derecho","desde":[4.45,0],"hasta":[6.8,0],"alturas":[2.15,2.15],"ornamentos":[1,2]},{"estimado":true,"id":"extensión","desde":[-1.55,0],"hasta":[0,0],"alturas":[2.22,2.48],"ornamentos":[1,3]},{"estimado":true,"id":"lateral","desde":[-1.55,0],"hasta":[-1.55,2.3],"alturas":[2.22,2.22],"ornamentos":[]}],"nota":"Frontal central en REJ-C. Marco compartido en V-07 y V-08."},"cocina":{"estimado":true,"fotos":["IMG-15","IMG-20","IMG-21","IMG-23","IMG-24","IMG-25"],"meson":{"estimado":true,"id":"MOB-001","material":"MAT-034","armado":"Cabillas interiores ocultas, cuantía desconocida","encimera_union":[[[11.6,0.985,1.65],[12.2,1.05,5.05]],[[9.9,0.985,1.65],[11.6,1.05,2.25]]],"divisiones_z":[2.25,3.25,4.35,5.01],"divisiones_x":[9.94,10.75,11.56],"espesor":0.08,"alto":0.835,"base_y":0.15,"gabinetes":"abiertos","salpicadero":{"estimado":true,"material":"MAT-035","alto":0.65,"espesor":0.015,"criterio":"Seguir ambos muros, recortar ventanas"},"hueco_libre_xz":[[11.68,4.45],[12.12,4.45],[12.12,4.92],[11.68,4.92]]},"lavaplatos":{"estimado":true,"id":"SAN-001","centro":[11.9,1.05,3.6],"tamano_xz":[0.5,1],"cubeta_xyz":[0.4,0.18,0.45],"material":"MAT-036","recortar_encimera":true,"grifo":{"estimado":true,"material":"MAT-037","altura":0.32},"sifon":"MAT-038"},"conducto":{"estimado":true,"id":"INS-001","funcion":"Antigua campana extractora","material":"MAT-039","diametro":0.15,"recorrido":[[12.2,2.33,4.85],[11.98,2.33,4.85],[11.98,2.14,4.85]],"codo_grados":90},"nevera":{"estimado":true,"id":"MOB-002","grupo":"electrodomesticos","caja":[[9.38,0.15,2.32],[10.06,1.8,2.97]],"material":"MAT-040","puertas":2,"frente":"+X"}},"luces":[{"estimado":true,"id":"LUZ-001","posicion":[2.2,2.48,0.79],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-002","posicion":[5.58,2.48,0.79],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-003","posicion":[0.125,2,-0.03],"tipo":"aplique","material":"MAT-016","normal":[0,0,-1],"diametro":0.18,"flujo_lm":400,"kelvin":4000,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-004","posicion":[4.3,2,-0.03],"tipo":"aplique","material":"MAT-016","normal":[0,0,-1],"diametro":0.18,"flujo_lm":400,"kelvin":4000,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-005","posicion":[1.85,2.58,4.2],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":1000,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-006","posicion":[7.65,2.73,3.64],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":1000,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-007","posicion":[7.65,2.73,8.25],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-008","posicion":[12.17,2.13,7.8],"tipo":"aplique","material":"MAT-016","normal":[-1,0,0],"diametro":0.18,"flujo_lm":null,"kelvin":null,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-009","posicion":[12.17,2.13,3.99],"tipo":"aplique","material":"MAT-016","normal":[-1,0,0],"diametro":0.18,"flujo_lm":null,"kelvin":null,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-010","posicion":[12.39,2.26,6.25],"tipo":"reflector exterior","material":"MAT-016","normal":[1,0,0],"diametro":null,"flujo_lm":1200,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false}],"electricidad":[{"estimado":true,"id":"ELE-001","detalle":"Cable de sala","posicion":[0.17,1.2,6.3]},{"estimado":true,"id":"ELE-002","detalle":"Punto cerca del acceso","posicion":[3.62,1.3,2]},{"estimado":true,"id":"ELE-003","detalle":"Cable sobre cielo raso","posicion":[1.4,2.7,1.8]},{"estimado":true,"id":"ELE-004","detalle":"Cable suspendido","posicion":[4.1,3,4]},{"estimado":true,"id":"ELE-005","detalle":"Cable junto a baño","posicion":[5.92,1.3,6.3]},{"estimado":true,"id":"ELE-006","detalle":"Interruptor principal","posicion":[6.27,1.35,5.71]},{"estimado":true,"id":"ELE-007","detalle":"Toma principal","posicion":[9.23,0.6,3.5]},{"estimado":true,"id":"ELE-008","detalle":"Toma cerca de ventana","posicion":[8.9,0.6,1.66]},{"estimado":true,"id":"ELE-009","detalle":"Cable superficial","posicion":[9.22,0.3,4]},{"estimado":true,"id":"ELE-010","detalle":"Punto alto secundario","posicion":[6.07,2.67,7.2]},{"estimado":true,"id":"ELE-011","detalle":"Interruptor de cocina","posicion":[9.37,1.37,5.6]},{"estimado":true,"id":"ELE-012","detalle":"Toma salpicadero","posicion":[10.8,1.43,1.67]},{"estimado":true,"id":"ELE-013","detalle":"Toma lavaplatos","posicion":[12.17,1.41,2.65]},{"estimado":true,"id":"ELE-014","detalle":"Punto nevera","posicion":[9.38,1.45,2.5]},{"estimado":true,"id":"ELE-015","detalle":"Interruptor salida","posicion":[10.8,1.32,9.44]},{"estimado":true,"id":"ELE-016","detalle":"Punto superior","posicion":[12.17,2.14,5.9]}],"material_cable":"MAT-026","luz_natural":{"estimado":true,"norte":null,"solar":"Iluminación diurna configurable, sombras de rejas, copa y aleros. Sin orientación solar medida."},"reglas_acabado":{"estimado":true,"actual":"Desgaste fotográfico por manchas localizadas, mortero y oxidación. Preservar sombras de barrotes. Sin vidrio en V-01 a V-04.","restaurado":"Resanar y repintar sin cambiar tonos. Retirar ARQ-001. Mantener rejas y tuberías. Reponer anime solo donde existe cielo raso.","ventana_desconocida":"Omitir superficies de vidrio cuando falte confirmación. No borrar los marcos ni la protección."}}]'),Tg=[{estimado:!0,id:"HAB-01",nombre:"Porche",limites:[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],piso:"PIS-01",y:0,camara:"CAM-016",iluminacion:["LUZ-001","LUZ-002","LUZ-003","LUZ-004"],acabados:{piso:"MAT-004",pared:"MAT-002",cielo_raso:"MAT-010"},fotos:["F01-A","F01-B","F01-C","IMG-01","IMG-02"],aberturas:["P-01","P-09","P-10","V-02"],otras_camaras:[],area_nominal_m2:10.575,muros:["MEX-09","MEX-10","MEX-11","POR-D","REJ-C"],luz_natural:"rejas y patio"},{estimado:!0,id:"HAB-02",nombre:"Sala",limites:[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],piso:"PIS-02",y:0,camara:"CAM-001",iluminacion:["LUZ-005"],acabados:{piso:"MAT-004",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-05","IMG-06","IMG-27"],otras_camaras:["CAM-002","CAM-003"],aberturas:["P-01","P-02","V-01"],area_nominal_m2:19.98,muros:["MEX-01","MEX-02","MEX-11","MIN-01"],luz_natural:"V-01 y P-01"},{estimado:!0,id:"HAB-03",nombre:"Espacio sin uso",limites:[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],piso:"PIS-03",y:0,camara:"CAM-004",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-07","IMG-26","IMG-27"],otras_camaras:["CAM-005"],aberturas:["P-02","P-03","P-08","V-02"],area_nominal_m2:12.42,muros:["MEX-10","MIN-01","MIN-02","MIN-03","MIN-08"],luz_natural:"V-02 y vanos"},{estimado:!0,id:"HAB-04",nombre:"Cuarto principal",limites:[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],piso:"PIS-04",y:.15,camara:"CAM-006",iluminacion:["LUZ-006"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-17","IMG-18"],otras_camaras:["CAM-007"],aberturas:["P-04","V-03","V-04"],area_nominal_m2:14.124,muros:["MEX-09","MIN-02","MIN-05","MIN-07"],luz_natural:"V-03 y V-04"},{estimado:!0,id:"HAB-05",nombre:"Baño",limites:[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],piso:"PIS-05",y:.15,camara:"CAM-017",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-09","IMG-26"],interior_documentado:!1,criterio:"Solo envolvente provisional. Sin asignar sanitarios, luminarias, revestimientos ni cielo raso.",aberturas:["P-03","V-05"],otras_camaras:[],area_nominal_m2:6.21,muros:["MEX-03","MEX-04","MIN-03","MIN-04"],luz_natural:"V-05 provisional"},{estimado:!0,id:"HAB-06",nombre:"Cuarto secundario",limites:[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],piso:"PIS-06",y:.15,camara:"CAM-008",iluminacion:["LUZ-007"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-09","IMG-28","IMG-29"],otras_camaras:["CAM-009"],aberturas:["P-05","V-06"],area_nominal_m2:8.91,muros:["MEX-05","MIN-04","MIN-06","MIN-07"],luz_natural:"V-06"},{estimado:!0,id:"HAB-07",nombre:"Pasillo",limites:[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],piso:"PIS-07",y:.15,camara:"CAM-010",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-19","IMG-22","IMG-27"],otras_camaras:["CAM-011"],aberturas:["P-04","P-05","P-06","P-08"],area_nominal_m2:3.696,muros:["MIN-05","MIN-06","MIN-07","MIN-08"],luz_natural:"luz indirecta por vanos"},{estimado:!0,id:"HAB-08",nombre:"Cocina",limites:[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],piso:"PIS-08",y:.15,camara:"CAM-012",iluminacion:["LUZ-008","LUZ-009"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-15","IMG-20","IMG-21","IMG-23","IMG-24","IMG-25","IMG-30"],otras_camaras:["CAM-013","CAM-014","CAM-015"],aberturas:["P-06","P-07","V-07","V-08"],area_nominal_m2:24.705,muros:["MEX-06","MEX-07","MEX-08","MIN-07"],luz_natural:"V-07, V-08, P-07 y franja alta"}],wg={"MAT-001":{estimado:!0,nombre:"Pintura verde",color_hex:"#B5BD54",rugosidad:.82,metalicidad:0,textura_procedural:"Pañete mate, grano 1.5 mm, tono ±4 %"},"MAT-002":{estimado:!0,nombre:"Pañete blanco exterior",color_hex:"#E9E9E3",rugosidad:.88,metalicidad:0,textura_procedural:"Grano fino, manchas bajas"},"MAT-003":{estimado:!0,nombre:"Hierro pintado blanco",color_hex:"#EAECE9",rugosidad:.45,metalicidad:0,textura_procedural:"Esmalte, desgaste revela acero y óxido"},"MAT-004":{estimado:!0,nombre:"Cemento pintado rojo",color_hex:"#804E46",rugosidad:.62,metalicidad:0,textura_procedural:"Máscara de desgaste sobre MAT-022, manchas de 0.8 m, fisuras de 1 a 3 mm"},"MAT-005":{estimado:!0,nombre:"Baldosa roja",color_hex:"#A34B3B",rugosidad:.68,metalicidad:0,textura_procedural:"Piezas de 0.30 m, junta de 8 mm y bisel de 2 mm"},"MAT-006":{estimado:!0,nombre:"Contrahuella roja",color_hex:"#812F26",rugosidad:.65,metalicidad:0,textura_procedural:"Juntas alineadas a huellas"},"MAT-007":{estimado:!0,nombre:"Revestimiento ladrillo",color_hex:"#94452F",rugosidad:.89,metalicidad:0,textura_procedural:"Hiladas alternas, mortero gris"},"MAT-008":{estimado:!0,nombre:"Mortero",color_hex:"#9A9184",rugosidad:.96,metalicidad:0,textura_procedural:"Árido fino y juntas hundidas"},"MAT-009":{estimado:!0,nombre:"Concreto exterior",color_hex:"#A49F94",rugosidad:.94,metalicidad:0,textura_procedural:"Poros y árido descubierto"},"MAT-010":{estimado:!0,nombre:"Cielo raso lineal",color_hex:"#E3E1D8",rugosidad:.71,metalicidad:0,textura_procedural:"Estrías y juntas paralelas"},"MAT-011":{estimado:!0,nombre:"Lámina antigua clara",color_hex:"#C2BBAE",rugosidad:.87,metalicidad:0,textura_procedural:"Ondas físicas y pátina, composición desconocida"},"MAT-012":{estimado:!0,nombre:"Perfil gris",color_hex:"#90918B",rugosidad:.53,metalicidad:.75,textura_procedural:"Metal satinado irregular"},"MAT-013":{estimado:!0,nombre:"Bloque gris",color_hex:"#777976",rugosidad:.96,metalicidad:0,textura_procedural:"Hiladas trabadas de 0.40 × 0.20 m, juntas de 0.01 m"},"MAT-014":{estimado:!0,nombre:"Óxido",color_hex:"#81432C",rugosidad:.94,metalicidad:0,textura_procedural:"Picaduras en bordes y uniones"},"MAT-015":{estimado:!0,nombre:"Acero",color_hex:"#777A7C",rugosidad:.42,metalicidad:1,textura_procedural:"Rayas finas"},"MAT-016":{estimado:!0,nombre:"Difusor",color_hex:"#F4F5EF",rugosidad:.35,metalicidad:0,textura_procedural:"Opalino, emisión según luz"},"MAT-017":{estimado:!0,nombre:"Zinc verde",color_hex:"#176649",rugosidad:.48,metalicidad:0,textura_procedural:"Ondulado opaco, reverso #155541, pintura sobre metal"},"MAT-018":{estimado:!0,nombre:"Pañete interior",color_hex:"#E5E3DA",rugosidad:.86,metalicidad:0,textura_procedural:"Ondulación leve y mate"},"MAT-019":{estimado:!0,nombre:"Verde interior",color_hex:"#B5BD54",rugosidad:.82,metalicidad:0,textura_procedural:"Referencia única a MAT-001",alias_de:"MAT-001"},"MAT-020":{estimado:!0,nombre:"Anime EPS",color_hex:"#E8E5DB",rugosidad:.94,metalicidad:0,textura_procedural:"Rombos y cuadrados concéntricos con ondas de 2 mm y microgránulos"},"MAT-021":{estimado:!0,nombre:"Retícula",color_hex:"#A8A69D",rugosidad:.48,metalicidad:.7,textura_procedural:"Metal gris satinado"},"MAT-022":{estimado:!0,nombre:"Cemento liso",color_hex:"#918E85",rugosidad:.88,metalicidad:0,textura_procedural:"Nubes de 0.65 m, grano fino y marcas de alisado"},"MAT-023":{estimado:!0,nombre:"Madera barnizada",color_hex:"#A56537",rugosidad:.38,metalicidad:0,textura_procedural:"Veta vertical miel y marrón"},"MAT-024":{estimado:!0,nombre:"Puerta blanca",color_hex:"#E1E1D9",rugosidad:.51,metalicidad:0,textura_procedural:"Esmalte y diagonales en relieve"},"MAT-025":{estimado:!0,nombre:"Pomo",color_hex:"#AAA497",rugosidad:.3,metalicidad:.95,textura_procedural:"Metal pulido con microrrayas"},"MAT-026":{estimado:!0,nombre:"Aislante negro",color_hex:"#252525",rugosidad:.65,metalicidad:0,textura_procedural:"Caucho liso"},"MAT-027":{estimado:!0,nombre:"Mortero visto",color_hex:"#807C73",rugosidad:.95,metalicidad:0,textura_procedural:"Paños irregulares y porosos"},"MAT-028":{estimado:!0,nombre:"Marco madera",color_hex:"#A75F35",rugosidad:.45,metalicidad:0,textura_procedural:"Veta longitudinal por jamba y dintel"},"MAT-029":{estimado:!0,nombre:"Puerta interior",color_hex:"#98552F",rugosidad:.42,metalicidad:0,textura_procedural:"Veta vertical satinada"},"MAT-030":{estimado:!0,nombre:"Vidrio",color_hex:"#F2FAF8",rugosidad:.05,metalicidad:0,textura_procedural:"Transparente con leve tinte",transmision:.98,ior:1.52,espesor:.004},"MAT-031":{estimado:!0,nombre:"Marco panorámico",color_hex:"#B7B9B8",rugosidad:.3,metalicidad:.9,textura_procedural:"Aluminio satinado supuesto"},"MAT-032":{estimado:!0,nombre:"Zinc gris",color_hex:"#A6A69D",rugosidad:.67,metalicidad:.85,textura_procedural:"Ondas físicas opacas con envejecimiento"},"MAT-033":{estimado:!0,nombre:"Perfil blanco",color_hex:"#DEDCD2",rugosidad:.52,metalicidad:0,textura_procedural:"Pintura semimate y uniones"},"MAT-034":{estimado:!0,nombre:"Mesón armado",color_hex:"#85847C",rugosidad:.79,metalicidad:0,textura_procedural:"Cemento alisado y cantos porosos"},"MAT-035":{estimado:!0,nombre:"Salpicadero",color_hex:"#72736E",rugosidad:.9,metalicidad:0,textura_procedural:"Gris irregular de llana"},"MAT-036":{estimado:!0,nombre:"Lavaplatos",color_hex:"#BABFBD",rugosidad:.28,metalicidad:1,textura_procedural:"Acero cepillado lineal"},"MAT-037":{estimado:!0,nombre:"Grifería",color_hex:"#CBD0CE",rugosidad:.16,metalicidad:1,textura_procedural:"Cromo pulido"},"MAT-038":{estimado:!0,nombre:"Tubería blanca",color_hex:"#DBDCD5",rugosidad:.48,metalicidad:0,textura_procedural:"Superficie lisa, uniones anulares"},"MAT-039":{estimado:!0,nombre:"Conducto",color_hex:"#747675",rugosidad:.55,metalicidad:.85,textura_procedural:"Anillos corrugados"},"MAT-040":{estimado:!0,nombre:"Nevera",color_hex:"#E1E2DC",rugosidad:.29,metalicidad:0,textura_procedural:"Esmalte brillante"},"MAT-041":{estimado:!0,nombre:"Marco posterior",color_hex:"#214C3F",rugosidad:.57,metalicidad:0,textura_procedural:"Pintura verde oscura"},"MAT-042":{estimado:!0,nombre:"Tierra compactada",color_hex:"#81634B",rugosidad:.98,metalicidad:0,textura_procedural:"Grano y manchas secas"},"MAT-043":{estimado:!0,nombre:"Tierra rojiza",color_hex:"#955A3D",rugosidad:.97,metalicidad:0,textura_procedural:"Taludes terrosos"},"MAT-044":{estimado:!0,nombre:"Tierra oscura",color_hex:"#504337",rugosidad:.91,metalicidad:0,textura_procedural:"Parches bajo copa"},"MAT-045":{estimado:!0,nombre:"Pasto irregular",color_hex:"#627D37",rugosidad:.92,metalicidad:0,textura_procedural:"Mechones dispersos"},"MAT-046":{estimado:!0,nombre:"Hierba seca",color_hex:"#AC915E",rugosidad:.94,metalicidad:0,textura_procedural:"Fibras ocres"},"MAT-047":{estimado:!0,nombre:"Hojarasca",color_hex:"#69513A",rugosidad:.96,metalicidad:0,textura_procedural:"Hojas de 4 a 20 cm"},"MAT-048":{estimado:!0,nombre:"Corteza",color_hex:"#625342",rugosidad:.96,metalicidad:0,textura_procedural:"Surcos verticales"},"MAT-049":{estimado:!0,nombre:"Follaje oscuro",color_hex:"#254625",rugosidad:.82,metalicidad:0,textura_procedural:"Hojas interiores nervadas"},"MAT-050":{estimado:!0,nombre:"Follaje medio",color_hex:"#487331",rugosidad:.79,metalicidad:0,textura_procedural:"Hojas asimétricas"},"MAT-051":{estimado:!0,nombre:"Follaje claro",color_hex:"#779642",rugosidad:.76,metalicidad:0,textura_procedural:"Brotes y bordes iluminados"},"MAT-052":{estimado:!0,nombre:"Mampostería antigua",color_hex:"#887561",rugosidad:.96,metalicidad:0,textura_procedural:"Manchas ocres por hilada"},"MAT-053":{estimado:!0,nombre:"Pañete posterior",color_hex:"#B1A28B",rugosidad:.94,metalicidad:0,textura_procedural:"Relieve rugoso beige"},"MAT-054":{estimado:!0,nombre:"Concreto envejecido",color_hex:"#756A56",rugosidad:.93,metalicidad:0,textura_procedural:"Manchas inferiores difusas"},"MAT-055":{estimado:!0,nombre:"Calle",color_hex:"#77746B",rugosidad:.95,metalicidad:0,textura_procedural:"Pavimento con agregado visto"},"MAT-056":{estimado:!0,nombre:"Grava",color_hex:"#998B77",rugosidad:.96,metalicidad:0,textura_procedural:"Cantos angulosos de 1 a 12 cm"},"MAT-057":{estimado:!0,nombre:"Manguera",color_hex:"#376458",rugosidad:.6,metalicidad:0,textura_procedural:"Verde flexible liso"},"MAT-058":{estimado:!0,nombre:"Puerta metálica",color_hex:"#B99B8D",rugosidad:.81,metalicidad:0,textura_procedural:"Pintura gastada sobre metal con diagonales"},"MAT-059":{estimado:!0,nombre:"Césped uniforme",color_hex:"#52843B",rugosidad:.89,metalicidad:0,textura_procedural:"Altura 0.05 m, variación tonal ±8 %"}},Cg=[{estimado:!0,id:"CAM-001",posicion:[2.8,1.6,6.2],objetivo:[1.7,1.3,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-002",posicion:[3.2,1.6,4.2],objetivo:[0,1.4,4.2],fov_vertical_grados:62},{estimado:!0,id:"CAM-003",posicion:[.55,1.6,2.05],objetivo:[3.1,1.35,6.2],fov_vertical_grados:62},{estimado:!0,id:"CAM-004",posicion:[4.85,1.6,6.3],objetivo:[4.85,1.4,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-005",posicion:[4.85,1.6,2.1],objetivo:[4.85,1.2,6.9],fov_vertical_grados:62},{estimado:!0,id:"CAM-006",posicion:[6.75,1.75,5.4],objetivo:[7.65,1.4,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-007",posicion:[8.8,1.75,2],objetivo:[6.75,1.4,5.78],fov_vertical_grados:62},{estimado:!0,id:"CAM-008",posicion:[6.75,1.75,7.2],objetivo:[7.65,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-009",posicion:[8.85,1.75,9.1],objetivo:[6.35,1.4,7.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-010",posicion:[9,1.75,6.34],objetivo:[3.7,1.45,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-011",posicion:[6.2,1.75,6.34],objetivo:[10.8,1.45,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-012",posicion:[10.2,1.75,9.2],objetivo:[10.9,1.4,2],fov_vertical_grados:62},{estimado:!0,id:"CAM-013",posicion:[10.6,1.75,2.8],objetivo:[10.1,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-014",posicion:[10.1,1.75,3.5],objetivo:[12.1,1.2,3.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-015",posicion:[11.8,1.75,6.34],objetivo:[5,1.4,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-016",posicion:[.45,1.6,.72],objetivo:[6,.95,.7],fov_vertical_grados:62},{estimado:!0,id:"CAM-017",posicion:[4.85,1.75,7.32],objetivo:[4.85,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-018",posicion:[3.3,.75,-5],objetivo:[3.3,1.1,.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-019",posicion:[8,1.65,15],objetivo:[8,1.3,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-020",posicion:[11.7,1.7,.75],objetivo:[7,1.35,.8],fov_vertical_grados:62},{estimado:!0,id:"CAM-021",posicion:[-1,1.6,.55],objetivo:[-1,1.2,7],fov_vertical_grados:62},{estimado:!0,id:"CAM-022",posicion:[10.1,1.75,10],objetivo:[6,1.5,14],fov_vertical_grados:62}],Rg=["Verificar ancho total, extensión y ubicación de linderos antes de usar como levantamiento métrico.","Revisar cota 8.10, espesores, alturas, caídas, escalones y geometría de cubierta oculta.","Baño sin fotos interiores. Ventana alta probable. Sin datos de instalaciones sanitarias.","Sistema de apertura de V-06 y vidrio de V-07 y V-08 desconocidos. No asumir hoja de vidrio donde vidrio sea null.","Calibrar colores, intensidad de luz y posiciones con mediciones. Láminas claras antiguas sin identificar.","Posiciones de objetos desmontados, vegetación, huecos del cielo raso y puntos eléctricos aproximadas.","Reinstalar la puerta maciza en restaurado es propuesta. Dirección de giro sin confirmar. Luz superior de cocina y continuidad de techos inferidas."],Pg={alcance:"Comprobación numérica de la especificación, sin ensayo de montaje 3D.",comprobaciones:["JSON leído de vuelta, sin números no finitos","Identificadores de objetos únicos y materiales resueltos","Perímetro exterior cerrado, polígonos de piso sin superposición de área","Segmentos de aberturas dentro del muro y de los recintos asociados, sin cruce de vanos en un mismo muro","Cámaras interiores dentro de límites nominales XZ","Desniveles de escaleras coherentes con número de contrahuellas","33 referencias de imagen utilizadas"]},dr={metadata:bg,configuracion:Eg,terreno_y_exterior:Sg,niveles:Ag,habitaciones:Tg,materiales:wg,camaras:Cg,pendientes:Rg,control:Pg},Ig=[{id:"HAB-01",nombre:"Porche",limites:[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],aberturas:["P-01","P-09","P-10","V-02"]},{id:"HAB-02",nombre:"Sala",limites:[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],aberturas:["P-01","P-02","V-01"]},{id:"HAB-03",nombre:"Espacio sin uso",limites:[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],aberturas:["P-02","P-03","P-08","V-02"]},{id:"HAB-04",nombre:"Cuarto principal",limites:[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],aberturas:["P-04","V-03","V-04"]},{id:"HAB-05",nombre:"Baño",limites:[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],aberturas:["P-03","V-05"]},{id:"HAB-06",nombre:"Cuarto secundario",limites:[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],aberturas:["P-05","V-06"]},{id:"HAB-07",nombre:"Pasillo",limites:[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],aberturas:["P-04","P-05","P-06","P-08"]},{id:"HAB-08",nombre:"Cocina",limites:[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],aberturas:["P-06","P-07","V-07","V-08"]}],Dg=[{id:"P-01",muro:"MEX-11",segmento_xz:[[2.5,1.5],[1.6,1.5]]},{id:"P-02",muro:"MIN-01",segmento_xz:[[3.7,5.9],[3.7,6.8]]},{id:"P-03",muro:"MIN-03",segmento_xz:[[4.3,6.9],[5,6.9]]},{id:"P-04",muro:"MIN-05",segmento_xz:[[6.35,5.78],[7.15,5.78]]},{id:"P-05",muro:"MIN-06",segmento_xz:[[6.35,6.9],[7.15,6.9]]},{id:"P-06",muro:"MIN-07",segmento_xz:[[9.3,5.865],[9.3,6.815]]},{id:"P-07",muro:"MEX-06",segmento_xz:[[9.65,9.6],[10.55,9.6]]},{id:"P-08",muro:"MIN-08",segmento_xz:[[6,5.84],[6,6.84]]},{id:"P-09",muro:"POR-D",segmento_xz:[[7.05,.38],[7.05,1.23]]},{id:"P-10",muro:"REJ-C",segmento_xz:[[1.675,0],[2.725,0]]},{id:"V-01",muro:"MEX-01",segmento_xz:[[0,3.45],[0,4.95]]},{id:"V-02",muro:"MEX-10",segmento_xz:[[5.25,1.5],[4.45,1.5]]},{id:"V-03",muro:"MEX-09",segmento_xz:[[8.8,1.5],[8.4,1.5]]},{id:"V-04",muro:"MEX-09",segmento_xz:[[8,1.5],[7.1,1.5]]},{id:"V-05",muro:"MEX-04",segmento_xz:[[4.6,9.6],[5.1,9.6]]},{id:"V-06",muro:"MEX-05",segmento_xz:[[7.15,9.6],[8.15,9.6]]},{id:"V-07",muro:"MEX-07",segmento_xz:[[12.35,3.9],[12.35,3.3]]},{id:"V-08",muro:"MEX-07",segmento_xz:[[12.35,3.3],[12.35,2.7]]}],Lg={blanco:"#F5F1E8",arena:"#C9AE8E",madera:"#B17A48",oliva:"#74794E"},Ug=[{zona:"frente",estado:"P-10, escalera y descanso alineados con P-01. Ventana y jardinera a la izquierda",cierre_en_z:0,vanos:["puerta amplia","ventana panorámica privada"],lado_izquierdo:"ciego desde calle",rampa:"desde la derecha, desarrollo horizontal estimado de 2,80 m y una baranda del lado de la calle",revisar:["P-10","REJ-C"]},{zona:"HAB-01",estado:"acceso a sala y muro continuo hacia el tendedero",cerrar:"P-09",mantener:["profundidad"]},{zona:"lateral izquierdo",cubierta:"independiente",hamacas:2,ancho_base:1.55,ancho_final:1.55,jardin_continuo_estimado_m:1,cercado_electrico:"Cara exterior del muro CER-002, desde la fachada hasta el fondo"},{zona:"HAB-02",cama_m:[1.5,2],armario_estimado_ancho_fondo_alto:[1.95,.6,2.6],tv:!0,nombre:"Dormitorio principal",acceso:"P-02"},{zona:"suite nueva",estado:"aprobado detrás del dormitorio principal",rectangulo_xz:[[0,6.9],[3.7,9.6]],acceso_solo:"HAB-02",piezas:["ducha","sanitario","lavamanos","gabinetes compartidos"]},{zona:"HAB-03",nombre:"Sala",ancho_puerta_m:1.06,sustituye:"V-02"},{zona:"HAB-04",nombre:"Oficina",uso:"Trabajo de tech lead",conservar:["V-03","V-04"]},{zona:"TEND",nombre:"Tendederos",acceso:"lateral derecho exterior",cubierta:!1},{zona:"HAB-06",cama_m:[1.35,1.9],armario_estimado_m:[1.2,.5],retirar:["ARQ-001"],conservar:["V-06"]},{zona:"HAB-08",meson:"L con península",acceso:"Único escalón interior de 15 cm desde el pasillo por P-06",puestos_barra:2,puestos_comedor:4,mesa_estimada_m:[1.25,.78],mantener:["P-06","P-07","orientación V-07 y V-08"],electrodomesticos_conmutables:!0},{zona:"HAB-07",conservar:["P-04","P-05","P-06","P-08","paso a nivel desde HAB-03"],eje_muro_oficina_z:5.1},{zona:"cubierta",propuesta:"platabanda",excluir:["corredor lateral","corredor posterior","TEND"],estructura_calculada:!1,columnas:12,alineacion_intermedia:"Cuatro columnas en el eje del muro de la oficina",seccion_ilustrativa_m:[.24,.24]}],fl={zonas_base:Ig,vanos_base:Dg,paleta_srgb_sugerida:Lg,cambios:Ug},Ct=4.95,pl=Ct-.95,ml=Ct+.95,yi=Ct-1.21,Ei=Ct+1.21,_l=Ei+1.44,Ng=2.8,ju=_l+Ng;function gl(i,e){const t=i.findIndex(([a],l)=>l>0&&a>=e),[n,r]=i[t-1],[s,o]=i[t];return r+(o-r)*((e-n)/(s-n))}function Fg(i){const e=i.escaleras.find(r=>r.id==="ESC-EXT-001"),t=gl(i.calle.perfil_xy,Ct);Object.assign(e,{origen_centro_primer_frente_xyz:[Ct,t,-2],altura:-t/e.contrahuellas,huella:.27,ancho:Ei-yi,materiales:["gres","gres"]});const n=-2+e.huella*e.contrahuellas;i.plataformas={material:"gres",cajas:[[[yi,-1.28,n],[Ei,0,0]],[[Ei,-1.28,-2],[_l,0,0]]],basamento_izquierdo:{material:"travertino",caja:[[-1.39,-1.08,-.895],[yi-.05,.14,-.025]]},nota:"Descanso, giro hacia la rampa y base de la jardinera."}}const rn=(i,e,t)=>[i,e,-t],$t=(i,e,t)=>i+(e-i)*t,Si=i=>[...new Set(i.map(e=>+e.toFixed(8)))].sort((e,t)=>e-t),vl=i=>[Math.min(...i),Math.max(...i)];function Et(i){return[0,1].map(e=>vl(i.map(t=>t[e])))}const qr=(i,e)=>i.every(([t,n],r)=>e[r]>=t&&e[r]<=n);function pt(i,e,t,n,r){const s=n.map(d=>rn(...d)),[o,a,l]=rn(...r),c=s[0];for(let d=2;d<s.length;d++){const u=s[d-1],h=s[d],[f,_,v]=u.map((M,b)=>M-c[b]),[m,p,g]=h.map((M,b)=>M-c[b]),x=o*(_*g-v*p)+a*(v*m-f*g)+l*(f*p-_*m);Math.abs(x)<1e-12||i.push({id:e,mat:t,xyz:x>0?[...c,...u,...h]:[...c,...h,...u]})}}function si(i,e,t,n,r,s=t,o=[!0,!0,!0,!0]){const a=n.map(([c,,d],u)=>[c,Array.isArray(r)?r[u]:r,d]);pt(i,e,t,n,[0,1,0]),pt(i,e,t,a,[0,-1,0]),[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]].forEach((c,d)=>{const u=(d+1)%4;o[d]&&pt(i,e,Array.isArray(s)?s[d]:s,[n[d],n[u],a[u],a[d]],c)})}function Nt(i,e,t,[[n,r,s],[o,a,l]],c,d){si(i,e,t,[[n,a,s],[o,a,s],[o,a,l],[n,a,l]],r,c,d)}const xn=(i,e,t,n)=>[[i,e],[t,e],[t,n],[i,n]];function Og(i,e,t){const n=i.niveles[0],r=i.terreno_y_exterior,s=y=>e.cambios.find(A=>A.zona===y),o=y=>n.muros.find(A=>A.id===y),a=y=>n.aberturas.find(A=>A.id===y),l=y=>i.habitaciones.find(A=>A.id===y);function c(y,A){const P=l(y),[[L,N],,[z,F]]=A;P.limites=A,P.area_nominal_m2=+((z-L)*(F-N)).toFixed(3),n.pisos.find(X=>X.id===P.piso).limites=A}function d(y,A,P,L,N){const z="PIS-"+y;n.pisos.push({id:z,material:L,y:0,espesor:.1}),i.habitaciones.push({id:y,nombre:A,piso:z,y:0,muros:N,otras_camaras:[]}),c(y,P)}for(const y of["HAB-02","HAB-03","HAB-04"])l(y).nombre=s(y).nombre;l("HAB-05").nombre="Baño común",l("HAB-06").nombre="Cuarto de huéspedes";const u=s("HAB-03").ancho_puerta_m/2,h=Ct-u,f=Ct+u;n.aberturas=n.aberturas.filter(y=>y.id!==s("HAB-03").sustituye),Object.assign(a("P-01"),{muro:"MEX-10",segmento_xz:[[f,1.5],[h,1.5]],zonas:["HAB-01","HAB-03"]}),l("HAB-02").luz_natural="V-01",l("HAB-03").luz_natural="P-01 y vanos",Object.assign(a("P-02"),{tipo:"Abatible hacia el dormitorio",segmento_xz:[[3.7,5.78],[3.7,6.68]]}),a("P-03").tipo="Abatible hacia el baño común";const _=s("HAB-07").eje_muro_oficina_z;c("HAB-04",xn(6,1.5,9.3,_)),c("HAB-07",xn(6,_,9.3,6.9)),o("MIN-02").hasta[1]=o("MIN-08").desde[1]=_,o("MIN-05").desde[1]=o("MIN-05").hasta[1]=_,a("P-04").tipo="Abatible hacia la oficina",a("P-04").segmento_xz=[[6.35,_],[7.15,_]];for(const[y,A]of[["P-08",6],["P-06",9.3]])a(y).segmento_xz=[[A,_+.15],[A,6.84]];i.metadata.confirmado[0]="Moderno mantiene el nivel del porche hasta P-06. Solo se sube al entrar en la cocina.";const v=l("HAB-08");for(const y of n.pisos)y.id!==v.piso&&(y.y=0);for(const y of i.habitaciones)y!==v&&(y.y=0);for(const y of n.aberturas)y.y_piso_referencia!=null&&(y.y_piso_referencia=y.zonas.includes(v.id)?v.y:0,y.y_inferior=+(y.y_piso_referencia+y.antepecho).toFixed(4));a("P-08").tipo="Vano a nivel de la sala",Object.assign(a("P-06"),{tipo:"Vano sobre escalón ESC-01",remate_en_piso:!0});for(const y of["P-08","P-06"]){const A=a(y),P=o(A.muro);A.alto=P.y_coronacion_extremos[0]-A.y_inferior,delete P.nota}Object.assign(n.elementos_estructurales.find(y=>y.id==="ESC-01"),{frente_xz:a("P-06").segmento_xz,desde_y:0,hasta_y:v.y,regla:"Único escalón interior, del pasillo a la cocina en P-06."}),n.aberturas=n.aberturas.filter(y=>y.id!==s("HAB-01").cerrar),d("TEND",s("TEND").nombre,r.terreno.patio_frontal,"gres",["POR-D","MEX-09","MEX-08"]),delete r.terreno.patio_frontal,l("TEND").camara="CAM-020";for(const y of["V-03","V-04"])a(y).zonas.push("TEND");const m=s("suite nueva"),[[p,g],[x,M]]=m.rectangulo_xz,b=["MEX-02","MEX-03"];if(d("SUITE",t?"Baño privado":"Área cubierta",xn(p,g,x,M),t?"travertino":"gres",b),t){for(const[y,A,P,L]of[["SUITE-I",[p,g],[p,M],[1,0]],["SUITE-F",[p,M],[x,M],[0,-1]]])n.muros.push({...o("MEX-01"),id:y,desde:A,hasta:P,normal_interior:L,material_interior:"travertino"}),b.push(y);o("MEX-02").material=o("MEX-03").material="travertino",n.aberturas.push({id:"P-11",tipo:"Corredera empotrada",muro:"MEX-02",segmento_xz:[[1.23,g],[2.09,g]],alto:2.14,y_piso_referencia:0,antepecho:0,y_inferior:0,zonas:[m.acceso_solo,"SUITE"]})}for(const y of n.aberturas){const[A,P]=y.segmento_xz,L=o(y.muro).desde;y.ancho=+Math.hypot(A[0]-P[0],A[1]-P[1]).toFixed(5),y.desde_inicio=+Math.hypot(A[0]-L[0],A[1]-L[1]).toFixed(5)}for(const y of i.habitaciones)y.aberturas=n.aberturas.filter(A=>A.zonas.includes(y.id)).map(A=>A.id);const S=s("cubierta"),[T,C]=S.seccion_ilustrativa_m.map(y=>y/2);let E=0;for(const y of[p+T,3.7,6,9.3])for(const A of[1.5+C,_,M-C])n.elementos_estructurales.push({id:"COL-"+String(++E).padStart(3,"0"),estimado:!0,material:"arena",recorta_muros:!0,eje_xyz:[[y,0,A],[y,3.05,A]],seccion:[...S.seccion_ilustrativa_m]});if(E!==S.columnas)throw Error("Revisar columnas de Moderno");for(const[y,A,P]of[["CAM-001",[2.52,1.58,6.12],[1.81,1.06,2.42]],["CAM-002",[1.25,1.58,4.43],[3.34,1.33,4.69]],["CAM-003",[.62,1.58,2.93],[2.3,1.35,6.5]],["CAM-004",[5.24,1.58,6.26],[4.26,1.12,3.56]],["CAM-005",[5.2,1.58,2.17],[4.44,1.12,4.58]],["CAM-006",[6.86,1.56,4.55],[8.73,1.19,3.18]],["CAM-007",[8.04,1.56,2.12],[6.32,1.27,3.25]],["CAM-008",[6.75,1.6,7.2],[7.65,1.25,9.6]],["CAM-009",[8.85,1.6,9.1],[6.35,1.25,7.6]],["CAM-010",[9,1.6,6.34],[3.7,1.3,6.34]],["CAM-011",[6.2,1.6,6.34],[10.8,1.45,6.34]],["CAM-017",[4.85,1.6,7.32],[4.85,1.25,9.6]],["CAM-018",[Ct,.85,-6.8],[Ct,1.1,.5]],["CAM-020",[7.46,1.55,1.08],[10.3,1.29,.5]]])Object.assign(i.camaras.find(L=>L.id===y),{posicion:A,objetivo:P})}const Ar=new D;function tn(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ar.copy(e),Ar[n]=0,Ar.normalize();const c=.5*o/(o+a),d=1-Ar.angleTo(i)/l;return Math.sign(Ar[t])===1?d*c:a/(o+a)+c+c*(1-d)}class xl extends oi{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,d=new D(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,_=u.length/6,v=new D,m=.5/o;for(let p=0,g=0;p<u.length;p+=3,g+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=d.x*Math.sign(l.x)+c.x*s,u[p+1]=d.y*Math.sign(l.y)+c.y*s,u[p+2]=d.z*Math.sign(l.z)+c.z*s,h[p+0]=c.x,h[p+1]=c.y,h[p+2]=c.z,Math.floor(p/_)){case 0:v.set(1,0,0),f[g+0]=tn(v,c,"z","y",s,n),f[g+1]=1-tn(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),f[g+0]=1-tn(v,c,"z","y",s,n),f[g+1]=1-tn(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),f[g+0]=1-tn(v,c,"x","z",s,e),f[g+1]=tn(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),f[g+0]=1-tn(v,c,"x","z",s,e),f[g+1]=1-tn(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),f[g+0]=1-tn(v,c,"x","y",s,e),f[g+1]=1-tn(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),f[g+0]=tn(v,c,"x","y",s,e),f[g+1]=1-tn(v,c,"y","x",s,t);break}}static fromJSON(e){return new xl(e.width,e.height,e.depth,e.segments,e.radius)}}const{sin:vt,cos:Qi,PI:un}=Math,Dn=un*(3-Math.sqrt(5)),Uo=["esmeralda","hoja","helecho"];function zt([i,e,t],n,r,s,o=0){return[i+Qi(n)*r-vt(n)*o,e+s,t+vt(n)*r+Qi(n)*o]}function zg({vessel:i,round:e},t,n,r,s,o){i(o,t,n,r,s,s*.27,s,[[.1,0],[.143,.14],[.174,.5],[.165,.83],[.14,1],[.122,.98],[.12,.9]],16),e("tierra",t,n+.25*s,r,.26*s,.018*s,.26*s)}function Bg(i,e,t,n,r,s,o="ceramica"){const a=o==="bed";a||zg(i,e,t,n,r,o);const l=r*(a?1:.74),c=t+(a?0:.26*r),d=e*31+n*17,u=[0,0,0],h=([g,x,M])=>[e+g*l,c+x*l,n+M*l];function f(g,x,M=.012,b="hoja"){if(!a||b==="polen"||b==="ocre")return i.rod(b,h(g),h(x),M*l);_(b,4,1,(S,T)=>zt(T?x:g,2*un*S,M/2,0))}const _=(g,x,M,b)=>i.patch(g,x,M,(S,T)=>h(b(S,T)));function v(g,x,M,b,S,T,C,E){const y=(L,N)=>{const z=(L-.5)*T*(.035+vt(un*N)**.72);return zt(x,M,b*N,S*N+C*vt(un*N)+.29*Math.abs(z),z)},A=a?4:6;if(!E)return _(g,2,A,y);const P=s==="sansevieria"?.105:.37;_(g,1,A,(L,N)=>y(L*P,N)),_(E,2,A,(L,N)=>y(P+L*(1-2*P),N)),_(g,1,A,(L,N)=>y(1-P+L*P,N))}function m(g,x,M,b,S,T=Uo,C){for(let E=0;E<g;E++){const y=E/g,A=d+E*Dn,P=x*(1-.64*y)*(.93+.07*vt(A*3));v(T[E%T.length],u,A,P,M*(.23+.77*y),b*(1-.38*y),S*(1-y),C)}}function p(g,x,M,b,S){const T=.5+.48*Math.abs(vt(x*3)),C=(E,y,A)=>zt(g,x,E*Qi(T)+A*vt(T),A*Qi(T)-E*vt(T),y);for(let E=0;E<S;E++){const y=E*2*un/S+x;_(b,a&&S>5?1:2,3,(A,P)=>{const L=(A-.5)*M*(S===5?1.06:.47)*(.09+vt(P*2.73)**.55),N=M*(.04+P);return C(N*Qi(y)-L*vt(y),N*vt(y)+L*Qi(y),M*(.32*P*P+.12*A))})}f(g,C(0,0,M*.24),M*.47,b==="polen"?"ocre":"polen"),S===5&&f(g,C(0,0,M*.63),M*.082,"polen")}switch(s){case"helecho":case"areca":{const g=s==="helecho",x=g?8:7;for(let M=0;M<x;M++){const b=d+M*Dn,S=M/x,T=g?.59-.34*S:.43-.27*S,C=g?.16+.58*S:.49+.55*S,E=y=>zt(u,b,T*y**1.38,C*y+(g?.32:.28)*(1-.74*S)*vt(un*y));_("salvia",1,8,(y,A)=>zt(E(A),b,0,0,(y-.5)*.014));for(let y=1;y<8;y++){const A=y/8,P=(g?.139:.207)*vt(A*un)**.67;for(const L of[-1,1]){const N=g?["helecho","palma","salvia"][M%3]:Uo[M%3];_(N,1,g?2:3,(z,F)=>{const X=(z-.5)*(.038+.09*vt(un*F));return zt(E(A+.102*F+X),b,.064*F+.22*X,(g?.023:.06)*vt(un*F)-(g?.034:.115)*F*F,L*P*F)})}}}break}case"platanillo":for(let g=0;g<8;g++){const x=d+un*g+.38*vt(g*2),M=zt(u,x,.134,.24+.043*g);f(u,M,.018),v(Uo[g%3],M,x,.262-.027*g,.21+g*.035,.139,.126,"salvia")}break;case"calatea":for(let g=0;g<9;g++){const x=d+g*Dn,M=zt(u,x,.105,.22+.046*g);f(u,M),v(g%2?"esmeralda":"helecho",M,x,.34-.025*g,.07+.04*g,.245,.13,"lima")}break;case"sansevieria":for(let g=0;g<12;g++){const x=d+g*Dn,M=zt(u,x,.088,0);v("lima",M,x,.12-.009*g,.57+.036*g+.081*vt(g*3.8),.102,.025,g%2?"esmeralda":"helecho")}break;case"echeveria":m(18,.52,.54,.265,.015,["agave","salvia","agave"]);break;case"albahaca":for(let g=0;g<5;g++){const x=d+g*Dn,M=b=>zt(u,x,.22*b,(.65+.055*g)*b);f(u,M(1));for(let b=1;b<=3;b++)for(const S of[-1,1])v(b===3?"palma":"helecho",M(b/3),x+S*(b%2?1.09:2.05),.19,.045,.139,.054)}break;case"bromelia":m(14,.47,.61,.124,.27),f(u,[0,.86,0],.023);for(let g=0;g<13;g++)v(g<8?"coral":"ocre",[0,.43+g*.032,0],d+g*Dn,.225-.016*g,.14,.126-.006*g,.026);break;case"lavanda":m(12,.36,.57,.066,.19,["salvia","agave"]);for(let g=0;g<6;g++){const x=d+g*Dn,M=zt(u,x,.28-.038*g,.65+.044*g);f(u,M,.009,"salvia");for(let b=0;b<10;b++){const S=zt(M,x,0,-.17+.019*b);_(b<7?"violeta":"lila",1,2,(T,C)=>zt(S,x+b*Dn,(.065-b*.003)*C,C*.074,(T-.5)*.075*(.08+vt(un*C))))}}break;case"hibisco":case"margarita":case"gerbera":{const g=s==="hibisco",x=g?"rosa":s==="gerbera"?"polen":"azahar";m(10,.42,.53,g?.209:.089,.14);for(let M=0;M<(g?3:4);M++){const b=d+M*Dn,S=.64+.19*vt(M*2.6+d)**2,T=zt(u,b,M===0?.05:.27,S);f(u,T),g&&v("helecho",T.map(C=>.63*C),b,.18,.049,.143,.04),p(T,b,g?.155:.114,x,g?5:9)}break}default:throw Error("Planta desconocida "+s)}}const Oc=new Di(.5,.5,1,24),kg=new Di(.5,.5,1,8),Vg=new Di(.5,.31,1,10),Hg=new D(0,1,0),No=new Map;function Ge(i,e){function t(u,h,f=0,_=0,v=0,m=1,p=1,g=1,x){var E,y;const{position:M,normal:b}=u.attributes,S=new D,T=new D(m,p,g),C=((E=u.index)==null?void 0:E.count)??M.count;for(let A=0;A<C;A+=3){const P=[],L=[];for(let N=A;N<A+3;N++){const z=((y=u.index)==null?void 0:y.getX(N))??N;S.fromBufferAttribute(M,z).multiply(T),x&&S.applyQuaternion(x),P.push(S.x+f,S.y+_,S.z-v),S.fromBufferAttribute(b,z).divide(T).normalize(),x&&S.applyQuaternion(x),L.push(S.x,S.y,S.z)}i.push({id:e,mat:h,xyz:P,normals:L})}}function n(u,h,f,_,v,m,p,g=.46*Math.min(v,m,p),x){const M=Math.min(g,.49*Math.min(v,m,p)),b=[v,m,p,M].join("/");No.has(b)||No.set(b,new xl(v,m,p,M>.018?2:1,M)),t(No.get(b),u,h,f,_,1,1,1,x)}function r(u,h,f,_,v,m,p){Math.min(v,m,p)>.031&&Math.max(v,m,p)<2.7&&!["luz","tarea","cristal"].includes(u)?n(u,h,f+m/2,_,v,m,p,.008):Nt(i,e,u,[[h-v/2,f,_-p/2],[h+v/2,f+m,_+p/2]])}const s=(u,h,f,_,v,m,p)=>t(Oc,u,h,f,_,v,m,p);function o(u,h,f,_,v=!1){const m=new D(...rn(...f)).sub(new D(...rn(...h))),p=m.length();t(v?Vg:u.startsWith("MAT-")?Oc:kg,u,...h.map((g,x)=>(g+f[x])/2),_,p,_,new Vn().setFromUnitVectors(Hg,m.normalize()))}function a(u,h,f,_=!1,v=h.length){const m=new wu(h.map(p=>new D(...rn(...p))),_);t(new ul(m,v,f/2,6,_),u)}function l(u,h,f,_,v,m,p,g,x=24){const M=new al(g.map(([b,S])=>new le(b,S)),x);t(M,u,h,f,_,v,m,p)}function c(u,h,f,_){const v=[],m=[];for(let g=0;g<=f;g++)for(let x=0;x<=h;x++){v.push(...rn(..._(x/h,g/f)));const M=g*(h+1)+x,b=M+h+1;x<h&&g<f&&m.push(M,M+1,b,b,M+1,b+1)}const p=new At;p.setAttribute("position",new Ze(v,3)),p.setIndex(m),p.computeVertexNormals(),t(p,u)}return{block:r,soft:n,round:s,rod:o,plant:(...u)=>Bg({patch:c,rod:o,round:s,vessel:l},...u),patch:c,vessel:l,tube:a}}function qs(i,[e,t,n],[r,s,o],a){const l=Math.round(Math.cos(a*Math.PI/2)),c=Math.round(Math.sin(a*Math.PI/2));for(const{xyz:d,normals:u}of i)for(const h of[0,3,6]){const f=d[h]-e,_=-d[h+2]-n;if(d[h]=r+l*f-c*_,d[h+1]+=s-t,d[h+2]=-(o+c*f+l*_),u){const v=u[h],m=u[h+2];u[h]=l*v+c*m,u[h+2]=-c*v+l*m}}}const bi=12.35,Vs=Fn+.15,xi=2.75,Fr=2.38;function Gg(i,e){const t=e.terreno,[[n],[r],[,s]]=t.patio_posterior;t.retorno_izquierdo=xn(n,t.retorno_izquierdo[0][1],kt,Fn),t.patio_posterior=xn(n,Fn,r,s),t.paso_terraza=xn(bi,St,r,Fn);const o=i.pisos.find(d=>d.id==="PIS-09");o.limites=xn(kt,0,0,St),o.cubierta_independiente=!0;const a={...o,id:"PIS-PATIO",nombre:"Corredor posterior",limites:xn(kt,St,bi,Fn)};i.pisos.push(a);const l=i.techos.find(d=>d.id==="CUB-002");l.material="arena",l.vertices=[[kt,2.27,.15],[0,2.57,.15],[0,2.57,St],[kt,2.27,St]];const c={id:"CUB-PATIO",material:l.material,zonas:[a.id],caida:"z",paso:l.paso,onda_pico_valle:l.onda_pico_valle,espesor:l.espesor,vertices:[[kt,xi,St],[bi+.1,xi,St],[bi+.1,Fr,Vs],[kt,Fr,Vs]]};return[l,c]}function Wg(i){const e=Ge(i.estructura,"Postes del corredor"),t=Ge(i.cubiertas,"Vigas del corredor");function n(u,h,f){e.block("roble",u,0,h,.146,f,.146),e.block("bronce",u,0,h,.153,.067,.153)}const r=kt+.073,s=Fn-.1,o=bi-kt,a=(bi+kt)/2;n(r,St+.073,xi-.035);const l=6.955;t.block("roble",r,2.185,(l+St)/2,.137,.106,St-l),si(i.cubiertas,"Encuentro del corredor","roble",xn(kt,St,0,St+.075).map(([u,h])=>[u,xi,h]),[2.27,2.57,2.57,2.27]),t.block("roble",a,xi-.18,St+.065,o,.145,.12),t.block("roble",a,Fr-.175,s,o,.15,.14);const c=xn(-.04,St,.04,Vs-.04),d=[r,1.1,3.7,6,9.3,bi-.09];for(const[u,h]of d.entries()){n(h,s,Fr-.025);for(const f of u?[h,(h+d[u-1])/2]:[h]){const _=c.map(([v,m])=>[f+v,xi+(Fr-xi)*(m-St)/(Vs-St),m]);si(i.cubiertas,"Cabios del corredor","roble",_,_.map(v=>v[1]-.08))}}}function Xg(i,e){const{segmento_xz:[[t,n]],ancho:r,alto:s,y_inferior:o}=e,a=Ge(i,"Protector V-M"),l=(c,d,u,h)=>a.block("bronce",t+c,o+d,n+.014,u,h,.02);for(const c of[.024,s-.054])l(r/2,c,r+.04,.03);for(const c of[.024,r-.024])l(c,-.015,.03,s+.03);for(let c=1;c<21;c++)l(c*r/21,.054,c%7===0?.032:.019,s-.108);a.block("bronce",t+r/2,o+s/2-.012,n+.006,r+.04,.024,.01)}const Fa=[.105,.235,.365,.495,.625],zc=i=>.036+.31*i;function Ts(i,{start:e,end:t,height:n,edge:r,signs:s=[],lateral:o=!1}){const a=o?"Cercado eléctrico":"Cercado eléctrico frontal",l=Ge(i,a),c=(f,_,v)=>o?[r-f,n+_,v]:[v,n+_,r-f],d=(f,_,v,m,p,g,x)=>l.block(f,...c(_,v,m),o?p:x,g,o?x:p),u=(f,_)=>c(zc(f),f,_);for(const f of Fa)l.rod("carbon",u(f,e),u(f,t),.009);const h=Math.ceil((t-e)/2.5);for(let f=0;f<=h;f++){const _=e+.06+(t-e-.12)*f/h;d("bronce",.018,-.23,_,.036,.23,.09),l.rod("negro",u(0,_),u(.67,_),.038);for(const v of Fa)l.rod("negro",u(v,_-.036),u(v,_+.036),.053)}for(const f of s){const _=zc(.365);d("negro",_,.26,f,.014,.21,.25),d("ocre",_,.27,f,.017,.19,.23);for(const v of[-1,1]){const m=(g,x)=>c(_-v*.009,.365+x,f+v*g),p=o?[v,0,0]:[0,0,v];pt(i,a,"negro",[m(-.014,.074),m(.03,.074),m(-.01,-.009),m(-.047,-.009)],p),pt(i,a,"negro",[m(-.03,.012),m(.042,.012),m(.015,-.009),m(-.03,-.009)],p),pt(i,a,"negro",[m(.001,.012),m(.042,.012),m(-.025,-.078)],p)}}return{start:f=>u(f,e),end:f=>u(f,t)}}function jg(i,e,t){const n=h=>e.cerramientos.find(f=>f.id===h),r=n("CER-002"),s=n("CER-008"),o=n("CER-001"),a=Ts(i,{start:r.desde[1],end:r.hasta[1],height:r.alto,edge:r.desde[0]-r.espesor/2,lateral:!0,signs:[3.55,8.4,15.06]}),l=Ts(i,{start:s.desde[0],end:s.hasta[0]-.18,height:s.alto,edge:s.desde[1]-s.espesor/2}),c=Ts(i,{start:t.desde[0],end:t.hasta[0],height:t.y_coronacion_extremos[0],edge:-.309,signs:[.16,6.45]}),d=Ts(i,{start:o.desde[0]+.18,end:o.hasta[0],height:o.alto,edge:o.desde[1]-o.espesor/2,signs:[11.4]}),u=Ge(i,"Cercado eléctrico frontal");for(const h of Fa)u.rod("carbon",a.start(h),l.start(h),.009),u.rod("carbon",l.end(h),c.start(h),.009),u.rod("carbon",c.end(h),d.start(h),.009)}function Fo(i,e,t,[n,r],[s,o],a){pt(i,e,t,[[n,s],[r,s],[r,o],[n,o]].map(([c,d])=>[c,a(c,d),d]),[0,1,0])}function Nn(i){const[e,,t]=i.origen_centro_primer_frente_xyz;return[e,t].map((n,r)=>i.direccion_xz[r]?[n,n+i.huella*i.contrahuellas]:[n-i.ancho/2,n+i.ancho/2])}function Yg(i){const e=[],{calle:t,terreno:n,escaleras:r,plataformas:s}=i,o=Object.entries(n.pesos_actual).sort((E,y)=>y[1]-E[1])[0][0],a=t.perfil_xy,l=E=>{const y=a.findIndex(([z],F)=>F>0&&z>=E),[A,P]=a[y-1],[L,N]=a[y];return $t(P,N,(E-A)/(L-A))};for(let E=1;E<a.length;E++)Fo(e,"Calle",t.material,[a[E-1][0],a[E][0]],Et(t.limites)[1],l);const c=r.filter(E=>E.direccion_xz[1]),[[d,u],[h,f]]=Et(n.franja_frontal),_=Si([d,u,...a.map(E=>E[0]),...c.flatMap(E=>Nn(E)[0])]).filter(E=>E>=d&&E<=u);for(let E=1;E<_.length;E++){const y=_[E-1],A=_[E],P=c.find(F=>{const[[X,G]]=Nn(F);return(y+A)/2>X&&(y+A)/2<G}),L=s.cajas.find(([[F,,X],[G]])=>X===h&&y>=F&&A<=G),[,,N]=(P==null?void 0:P.origen_centro_primer_frente_xyz)??[0,0,f],z=(P==null?void 0:P.origen_centro_primer_frente_xyz[1])??n.y_patio;if(L){const F=L[1][1];pt(e,"Franja frontal",s.material,[[y,l(y),h],[A,l(A),h],[A,F,h],[y,F,h]],[0,0,-1])}else Fo(e,"Franja frontal",o,[y,A],[h,N],(F,X)=>X===h?l(F):z)}for(const E of Si(c.flatMap(y=>Nn(y)[0]))){const y=[1,0].map(P=>{const L=c.find(te=>Math.abs(Nn(te)[0][P]-E)<1e-6),N=L==null?void 0:L.origen_centro_primer_frente_xyz[0],z=L&&s.cajas.find(([[te,,ae],[Ie]])=>ae===h&&N>=te&&N<=Ie),[,F,X]=(L==null?void 0:L.origen_centro_primer_frente_xyz)??[E,n.y_patio,f],G=L?Nn(L)[1][1]:f,ee=L&&s.cajas.find(([[te,,ae],[Ie]])=>Math.abs(ae-G)<1e-6&&N>=te&&N<=Ie);return{z:X,end:G,base:te=>z?z[1][1]:$t(l(E),F,(te-h)/(X-h)),middle:F,last:(ee==null?void 0:ee[0][1])??F}}),A=Si([h,f,...y.flatMap(P=>[P.z,P.end])]);for(let P=1;P<A.length;P++){const L=A[P-1],N=A[P],z=(L+N)/2,[F,X]=y.map(ae=>z<ae.z?ae.base:()=>z<ae.end?ae.middle:ae.last),G=F(L)-X(L),ee=F(N)-X(N),te=G*ee<0?[L,$t(L,N,G/(G-ee)),N]:[L,N];for(let ae=1;ae<te.length;ae++){const Ie=te[ae-1],q=te[ae],J=(Ie+q)/2;pt(e,"Franja frontal",o,[[E,F(Ie),Ie],[E,F(q),q],[E,X(q),q],[E,X(Ie),Ie]],[F(J)>X(J)?1:-1,0,0])}}}const v=r.find(E=>E.direccion_xz[0]),[[m,p],[g,x]]=Nn(v);for(const[E,y]of Object.entries(n)){if(!Array.isArray(y)||y.length!==4||E==="franja_frontal")continue;const[[A,P],[L,N]]=Et(y),z=E==="terraza_alta",F=z?n.y_terraza:n.y_patio,X=P<=m||A>=p||N<=g||L>=x?[[[A,P],[L,N]]]:[[[A,P],[L,g]],[[A,P],[x,N]],[z?[p,P]:[A,m],[g,x]]];for(const[G,ee]of X)Fo(e,E,o,G,ee,()=>F)}const[[M,b],[S,T]]=Et(n.terraza_alta),C=([E,y],[A,P],L)=>pt(e,"Terraza",o,[[E,n.y_patio,y],[A,n.y_patio,P],[A,n.y_terraza,P],[E,n.y_terraza,y]],L);return C([M,S],[b,S],[0,0,-1]),C([M,S],[M,g],[-1,0,0]),C([M,x],[M,T],[-1,0,0]),C([b,S],[b,T],[1,0,0]),C([M,T],[b,T],[0,0,1]),e}function qg(i,e){const t=[],{plataformas:n}=i;for(const o of i.escaleras){const a=Nn(o),l=o.direccion_xz[0]?0:1,[c,d=c]=o.materiales,u=o.origen_centro_primer_frente_xyz[1];for(let h=0;h<o.contrahuellas;h++){const f=a[l][0]+h*o.huella,_=f+o.huella,v=u+o.altura*(h+1),[[m,p],[g,x]]=a.map((C,E)=>E===l?[f,_]:C);if(n.cajas.some(([[C,,E],[y,A,P]])=>Math.abs(C-m)+Math.abs(y-p)+Math.abs(E-g)+Math.abs(P-x)+Math.abs(A-v)<1e-7))continue;const b=l===0?[!0,!1,!0,!1]:[!1,!0,!1,!0];Nt(t,o.id,c,[[m,u,g],[p,v,x]],d,b);const S=l===0?m:p,T=l===0?x:g;pt(t,o.id,d,[[m,v,g],[S,v,T],[S,v-o.altura,T],[m,v-o.altura,g]],l===0?[-1,0,0]:[0,0,-1])}}const r=Et(i.calle.limites)[1][1];for(const o of n.cajas){const a=o[0][2];if(a===r)Nt(t,"Plataformas",n.material,o,n.material,[!1,!1,!0,!1]);else if(i.escaleras.some(l=>Math.abs(Nn(l)[1][1]-a)<1e-7))Nt(t,"Plataformas",n.material,o);else{const[[l,,c],[d,u,h]]=o,f=i.escaleras.find(_=>Math.abs(Nn(_)[0][0]-l)<1e-7);Nt(t,"Plataformas",n.material,o,n.material,[!1,!0,!0,!0]),pt(t,f.id,f.materiales[1],[[l,u,c],[d,u,c],[d,u-f.altura,c],[l,u-f.altura,c]],[0,0,-1])}}const s=n.basamento_izquierdo;Nt(t,"Basamento",s.material,s.caja);for(const[[o],[a,l,c]]of n.cajas){const d=e.find(h=>Et(h.limites)[1][0]===c&&Et(h.limites)[0][0]<=o&&Et(h.limites)[0][1]>=a);if(!d||o===s.caja[0][0])continue;const u=d.y-d.espesor;l<u&&pt(t,"Basamento",n.material,[[o,l,c],[a,l,c],[a,u,c],[o,u,c]],[0,0,-1])}return t}function $g(i){const e=[],t=i.terreno,[[n],[r]]=Et(t.terraza_alta);for(const s of i.cerramientos){const{desde:o,hasta:a,espesor:l,material_interior:c,material_exterior:d}=s,u=o[0]===a[0]?1:0,h=o[u],f=a[u],_=o[1-u],v=[h,f,u?r:n];if(s.modulo)for(let p=h+s.modulo;p<f;p+=s.modulo)v.push(p);const m=Si(v).filter(p=>p>=h&&p<=f);for(let p=1;p<m.length;p++){const g=m[p-1],x=m[p],[M,b]=u?[_,g]:[g,_],T=M>=n&&b>=r&&s.base!=="Y=0"?t.y_terraza:t.y_patio,C=l/2,E=u?[_-C,T,g]:[g,T,_-C],y=u?[_+C,T+s.alto,x]:[x,T+s.alto,_+C];Nt(e,s.id,c,[E,y],[d??c,c,c,c])}}return e}function Zg(i,e){const{desde:t,hasta:n,espesor:r,normal_interior:s,y_coronacion_extremos:[o,a]}=i,l=t[0]===n[0]?1:0,c=1-l,d=Et([t,n]);d[c]=s?vl([t[c],t[c]+s[c]*r]):[t[c]-r/2,t[c]+r/2];const u=e.aberturas.filter(f=>f.muro===i.id).map(f=>({span:Et(f.segmento_xz)[l],low:f.remate_en_piso?i.y_base:f.y_inferior,high:f.y_inferior+f.alto}));return{w:i,axis:l,rect:d,holes:u,top:f=>$t(o,a,(f[l]-t[l])/(n[l]-t[l]))+(f[c]-t[c])*(i.pendiente_transversal??0)}}const Kg=([i,e],[t,n])=>[[i,t],[e,t],[e,n],[i,n]],Lt=([i,e],t)=>[i,t,e],Yu=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]];function Jg(i){const e=[],t=new Map,n=i.muros.map(a=>Zg(a,i)),r=i.elementos_estructurales.filter(a=>a.recorta_muros).map(({eje_xyz:[[a,,l]],seccion:[c,d]})=>[[a-c/2,a+c/2],[l-d/2,l+d/2]]),[s,o]=[0,1].map(a=>Si([...r.flatMap(l=>l[a]),...n.flatMap(({rect:l,axis:c,holes:d,w:u})=>[...l[a],...a===c?d.flatMap(h=>h.span):[],...(a===1?u.tramos_acabado_exterior_z??[]:[]).flatMap(([h,f])=>[h,f])])]));for(let a=1;a<s.length;a++)for(let l=1;l<o.length;l++){const c=Kg(s.slice(a-1,a+1),o.slice(l-1,l+1)),d=c[0].map((x,M)=>(c[2][M]+x)/2),u=n.filter(x=>qr(x.rect,d));if(!u.length||r.some(x=>qr(x,d)))continue;const h=x=>x.holes.find(({span:[M,b]})=>M<d[x.axis]&&d[x.axis]<b),f=u.find(h)??u[0],{w:_,top:v}=f,m=h(f),p=()=>_.y_base;let g=m?[[p,()=>m.low],[()=>m.high,v]]:[[p,v]];if(_.patrones){const x=i.herreria.marco;g=m?[]:[[p,()=>p()+x],[M=>v(M)-x,v]]}g=g.filter(([x,M])=>M(d)>x(d)+1e-8),t.set([a,l].join(),{i:a,j:l,points:c,mid:d,w:_,bands:g})}for(const{i:a,j:l,points:c,mid:d,w:u,bands:h}of t.values())for(const[f,_]of h)pt(e,u.id,u.material,c.map(v=>Lt(v,_(v))),[0,1,0]),pt(e,u.id,u.material,c.map(v=>Lt(v,f(v))),[0,-1,0]),Yu.forEach(([v,m,p],g)=>{var P;const x=t.get([a+v,l+p].join()),M=c[g],b=c[(g+1)%4],S=u.normal_interior,T=S&&S[0]*v+S[1]*p>0,C=(P=u.tramos_acabado_exterior_z)==null?void 0:P.find(([L,N])=>L<=d[1]&&d[1]<N),E=(T?u.material_interior:C==null?void 0:C[2])??u.material;let y=f;function A(L){const N=F=>y(F),z=F=>Math.max(N(F),Math.min(_(F),L(F)));pt(e,u.id,E,[Lt(M,N(M)),Lt(b,N(b)),Lt(b,z(b)),Lt(M,z(M))],[v,m,p])}for(const[L,N]of(x==null?void 0:x.bands)??[]){A(L);const z=y;y=F=>Math.max(z(F),N(F))}A(_)});return e}function Qg(i){const e=[];for(const t of i.pisos){const n=t.limites.map(r=>Lt(r,t.y));si(e,t.id,t.material,n,t.y-t.espesor,t.material,[]),Yu.forEach((r,s)=>{const o=t.limites[s],a=t.limites[(s+1)%4],l=s%2,c=1-l,[d,u]=vl([o[l],a[l]]),h=i.pisos.filter(_=>_!==t&&_.y===t.y&&Et(_.limites)[c].includes(o[c])),f=Si([d,u,...h.flatMap(_=>Et(_.limites)[l])]).filter(_=>_>=d&&_<=u);for(let _=1;_<f.length;_++){const v=b=>l?[o[0],b]:[b,o[1]],m=v(f[_-1]),p=v(f[_]),g=h.find(b=>qr(Et(b.limites),v((f[_-1]+f[_])/2))),x=t.y-t.espesor,M=t.y-((g==null?void 0:g.espesor)??0);M>x&&pt(e,t.id,t.material,[Lt(m,x),Lt(p,x),Lt(p,M),Lt(m,M)],r)}})}return e}function e1(i){const e=[];for(const t of i.elementos_estructurales){const{id:n,material:r}=t;if(t.vertices)continue;if(t.frente_xz){const[p,g]=t.frente_xz,x=i.pisos.find(b=>b.y===t.hasta_y&&qr(Et(b.limites),p)),M=t.hasta_y-x.espesor;pt(e,n,r,[Lt(p,t.desde_y),Lt(g,t.desde_y),Lt(g,M),Lt(p,M)],[-1,0,0]);continue}const[[s,o,a],[l,c,d]]=t.eje_xyz,[u,h]=t.seccion,f=o!==c,_=s===l?u/2:0,v=a===d?(f?h:u)/2:0,m=f||n.startsWith("ARQ")||n.startsWith("REM")?o:o-h/2;Nt(e,n,r,[[s-_,m,a-v],[l+_,f?c:m+h,d+v]])}return e}function t1(i){const e=[];for(const n of i){let m=function(p,g,x){const M=p.map((b,S)=>$t(b,g[S],x));return u&&(M[1]+=h/2*(1-Math.cos(2*Math.PI*_*x/u))),M};var t=m;const{id:r,vertices:[s,o,a,l],espesor:c,material:d,paso:u,onda_pico_valle:h}=n,f=n.caida==="z",_=f?o[0]-s[0]:l[2]-s[2],v=u?Math.ceil(_/u*12):1;for(let p=0;p<v;p++){const g=p/v,x=(p+1)/v,M=f?[m(s,o,g),m(s,o,x),m(l,a,x),m(l,a,g)]:[m(s,l,g),m(o,a,g),m(o,a,x),m(s,l,x)];si(e,r,d,M.map(([b,S,T])=>[b,S+c,T]),M.map(b=>b[1]),d,f?[!0,p===v-1,!0,p===0]:[p===0,!0,p===v-1,!0])}}return e}function qu(i){function e(r,s){if(!r)throw new Error("Especificación inválida en "+s)}const t=i.niveles[0];e(i.metadata.unidad==="m","unidad");const n=new Set;for(const r of[...t.muros,...t.aberturas,...t.pisos,...t.techos,...t.elementos_estructurales,...i.camaras,...i.terreno_y_exterior.escaleras,...i.terreno_y_exterior.cerramientos])e(r.id&&!n.has(r.id),r.id),n.add(r.id),r.material&&e(i.materiales[r.material],r.id);for(const r of t.muros)e(r.desde.filter((s,o)=>s!==r.hasta[o]).length===1&&r.espesor>0&&r.y_coronacion_extremos.every(s=>s>r.y_base),r.id);for(const r of t.aberturas){const s=t.muros.find(l=>l.id===r.muro),[o,a]=r.segmento_xz;e(s&&r.segmento_xz.every(l=>qr(Et([s.desde,s.hasta]),l))&&Math.abs(Math.hypot(o[0]-a[0],o[1]-a[1])-r.ancho)<1e-6&&r.y_inferior>=s.y_base&&r.alto>0,r.id)}for(const r of i.camaras)e([r.posicion,r.objetivo].every(s=>s.length===3&&s.every(Number.isFinite))&&r.fov_vertical_grados>0&&r.fov_vertical_grados<180,r.id);for(const r of i.terreno_y_exterior.escaleras)e(Math.abs(r.origen_centro_primer_frente_xyz[1]+r.contrahuellas*r.altura-r.y_llegada)<1e-6,r.id)}function $u(i){qu(i);const e=i.niveles[0],t=i.terreno_y_exterior,n={terreno:Yg(t),escaleras:qg(t,e.pisos),cerramientos:$g(t),pisos:Qg(e),muros:Jg(e),estructura:e1(e),cubiertas:t1(e.techos)};for(const r of Object.values(n))for(const{id:s,xyz:o,mat:a}of r)if(!o.every(Number.isFinite)||!i.materiales[a])throw Error("Geometría inválida en "+s);return n}function Bc(i){const e=["Fachada","Patio posterior","Patio frontal","Corredor lateral","Terraza posterior"];return i.camaras.map(t=>{const n=i.habitaciones.find(r=>[r.camara,...r.otras_camaras].includes(t.id));return{id:t.id,name:(n==null?void 0:n.nombre)??e[Number(t.id.slice(4))-18]??"Exterior",eye:rn(...t.posicion),target:rn(...t.objetivo),fov:t.fov_vertical_grados}})}function ai(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const cn=i=>Math.max(0,Math.min(1,i)),kc=i=>i*i*(3-2*i),Fs=(i,e,t)=>i+(e-i)*t,Oa=i=>i.slice(1).match(/../g).map(e=>parseInt(e,16)),Oo=new Map;function ei(i,e){const t=i+"/"+e;if(Oo.has(t))return Oo.get(t);const n=ai(e+728),r=e,s=Float32Array.from({length:r*r},()=>n()*2-1),o=new Float32Array(i*i);for(let a=0;a<i;a++){const l=a*r/i,c=Math.floor(l),d=c*r,u=(c+1)%r*r,h=kc(l-c);for(let f=0;f<i;f++){const _=f*r/i,v=Math.floor(_),m=(v+1)%r,p=kc(_-v);o[a*i+f]=Fs(Fs(s[d+v],s[d+m],p),Fs(s[u+v],s[u+m],p),h)}}return Oo.set(t,o),o}function n1(i,e,t){const n=t.slice().sort();let r=0;return Object.entries(i).map(([s,o])=>(r+=o,{id:s,color:Oa(e[s].color_hex),limit:n[Math.min(n.length-1,Math.floor(r*n.length))]}))}function i1(i,e,t,n,r=!1){var ce;const s=e[i],o=s.textura_procedural,a=Number(i.slice(4)),l=!!n,c=/Hiladas trabadas/.test(o),d=/Hiladas alternas|por hilada/.test(o),u=/Piezas|Juntas alineadas/.test(o),h=/Veta|Surcos/.test(o),f=/Pañete|Grano fino|Ondulación leve|Relieve rugoso|Manchas inferiores|Referencia única/.test(o),_=/Ondas físicas|Ondulado/.test(o),v=/Nubes|Paños irregulares|Cemento|llana|árido/i.test(o),m=a===59||a===45||a===46,p=l||a===4||c||m?1024:512,g=l?9.6:u||a===20?1.2:d?1.6:c?4:a===10?1:h?1.6:m?3.2:4.8,x=Oa(r?((ce=o.match(/#[0-9A-Fa-f]{6}/))==null?void 0:ce[0])??s.color_hex:s.color_hex),M=k=>Oa(e[k].color_hex),b=M("MAT-008"),S=M("MAT-022"),T=M("MAT-014"),C=ei(p,3),E=ei(p,7),y=ei(p,29),A=ei(p,113),P=ai(173+a),L=new Uint8ClampedArray(p*p*4),N=new Uint8Array(p*p),z=l?C.map((k,W)=>k*.48+E[W]*.43+y[W]*.27+A[W]*.16):null,F=(n==null?void 0:n["MAT-056"])??0,X=(n==null?void 0:n["MAT-047"])??0,G=(n==null?void 0:n["MAT-046"])??0,ee=M("MAT-056"),te=M("MAT-047"),ae=M("MAT-046"),Ie=l?Object.fromEntries(Object.entries(n).filter(([k])=>!["MAT-056","MAT-047","MAT-046"].includes(k)).map(([k,W])=>[k,W/(1-F-X-G)])):null,q=l?n1(Ie,e,z):null,J=Math.PI*2;for(let k=0;k<p;k++){const W=(k+.5)*g/p;for(let ne=0;ne<p;ne++){const ve=k*p+ne,fe=(ne+.5)*g/p,Ve=C[ve],nt=E[ve],U=y[ve],De=A[ve],de=P()*2-1,Ee=.45*Ve+.32*nt+.17*U+.06*De;let Me=x,$e=x,xe=0,ye=1+.046*Ee+.025*de,Ye=.5+.09*de+.065*U;if(l){let I=0;for(;I<q.length-1&&z[ve]>q[I].limit;)I++;Me=q[I].color;const w=q[I].id;ye=1+.28*de+.23*U+.15*De+.12*nt,Ye=.5+.24*De+.19*de+.11*U;const V=(de+1)/2;V<F?(Me=ee,Ye+=.2,ye=1+.26*De):V<F+X?(Me=te,ye=1+.3*De+.29*U,Ye+=.12):V<F+X+G&&(Me=ae,ye=.93+.12*U),w==="MAT-045"&&(ye+=.14*Math.sin(ne*2+De*3))}else if(m){const I=Math.sin(ne*2.53+De*4+k*.32);ye=1+.08*(.55*nt+.45*Ve)+.19*de+.13*I+.08*U,Ye=.5+.27*I+.2*de}else if(u||c||d){const I=u?.3:c?.4:.2,w=u?.3:c?.2:.08,V=fe+(u?0:Math.floor(W/w)%2*I/2),Z=Math.min(V%I,I-V%I,a===6?w:Math.min(W%w,w-W%w)),$=cn((Z-(u?.004:.005))/.002);ye=1+Math.sin(Math.floor(V/I)*37+Math.floor(W/w)*53)*(u?.045:.12)+.09*nt+.06*De+de*(u?.045:.14),t&&(ye-=.19*cn((Ee+.15)*2)),$e=b,xe=(1-$)*(u?.62:.92),Ye=.19+.49*$+.06*de+.04*De,ye*=.74+.26*$}else if(a===4||v||a===55){const I=a===55,w=Math.sin(W*40+U*2+Ve*5);ye=1+.19*Ee+.055*De+.06*U+.024*w+de*(I?.26:.085),Ye=.5+.16*de+.09*De+.06*nt,I&&(ye=1+.09*Ee+.1*De+.26*de),(I||a===9)&&(de>.78&&(ye+=.23),de<-.83&&(ye-=.23),Ye+=.16*de),t&&(ye-=.24*cn((nt+.38*U+.18*De)*1.8),a===4&&($e=S,xe=cn((.25*Ve+.55*nt+.24*U+.22*De+.12*de-.21)*3),de>.976&&U>.05&&(xe=1),Ye-=xe*.13))}else if(f){if(ye=1+(a===1||a===19?.04:.075)*Ee+.035*de+.02*De,Ye=.5+.14*de+.06*De+.08*U,t){const w=cn(1-W/(.49+.24*nt+.12*U+.06*De)),V=cn((Ee+.07*De-.19)*2);$e=S,xe=.42*w+.23*V+.11*cn((U+De-1)*3),ye-=.17*w+.055*V}}else if(a===20){const I=Math.abs(fe%.3-.15),w=Math.abs(W%.3-.15),V=Math.cos(2*J*Math.max(I,w)/.15)+Math.cos(J*(I+w)/.075);Ye=.48+.18*V+.08*de,ye=1+.047*V+.025*de}else if(a===10||a===39){const I=a===10?fe/.25:W/.04,w=I%1<.029;ye=w?.68:1+.034*Math.cos(I*J*5)+.026*de,Ye=w?.13:.57+.12*Math.cos(I*J*5)}else if(h){const I=Math.sin(88*J*fe/g+6*Ee+1.8*U+De);ye=1+.2*Ee+.115*I+.05*de,Ye=.5+.17*I+.05*de}else if(a===24||a===58){const I=(fe+W)%.24;Ye=I<.018?.25:.64,ye=I<.018?.83:1+.04*Ee,t&&($e=T,xe=cn((Ee+.18*De-.39)*3))}else _||/Metal|Esmalte|Acero|Pintura|Rayas|Aluminio|Picaduras/.test(o)?(ye=1+.065*Ee+.03*de+.02*Math.sin(k*3),Ye=.5+.065*de+.04*De,t&&($e=T,xe=cn((.32*Ve+.44*nt+.26*De+.17*de-(_?.36:.48))*3),ye-=.17*cn((Ee+.35)*1.4),Ye+=.12*xe)):a>=42&&a<=56&&(ye=1+.19*Ee+.21*de+.14*De,Ye=.5+.19*De+.19*de);const ut=ve*4;for(let I=0;I<3;I++)L[ut+I]=Fs(Me[I],$e[I],xe)*ye;L[ut+3]=255,N[ve]=255*cn(Ye)}}return{size:p,meters:g,data:L,height:N}}const Zu={esmeralda:"#235946",helecho:"#418149",agave:"#75A798",lima:"#B9CF70",coral:"#EF482F",rosa:"#F45180",azahar:"#FFF6E5",polen:"#FFBC26",violeta:"#8F59C6",lila:"#CC9EEA"};function Ku(i){const e=i.paleta_srgb_sugerida;return{...Zu,cal:e.blanco,arena:e.arena,roble:e.madera,oliva:e.oliva,nogal:"#815334",yute:"#C6A574",terracota:"#B56643",ceramica:"#FFF9EE",tierra:"#493629",salvia:"#708746",ocre:"#F5A133",arcilla:"#CE5720",pergamino:"#E9D4AF",espiga:"#A8AE65",lino:"#EDE1C9",algodon:"#FFF9EE",tapiz:"#DBBA92",cuarzo:"#F1E7D9",travertino:"#E4CEAF",gres:"#D6B894",porcelana:"#DAC2A4",bronce:"#443327",carbon:"#332b29",negro:"#242425",acero:"#9DABA9",espejo:"#a2b7b3",cristal:"#739594",visillo:"#BDA98B",luz:"#FFDF9E",tarea:"#FFF8E5",hoja:"#546D37",palma:"#829443",barro:"#BF7044",estudio:"#E35A2D",eje:"#278EBA"}}function r1(i){const t=new Uint8ClampedArray(1048576),n=ai(157),r=i==="roble"||i==="nogal",s=i==="porcelana"||i==="gres",o=ei(512,3),a=ei(512,7),l=ei(512,113),c=ei(512,29);for(let u=0;u<512;u++)for(let h=0;h<512;h++){const f=u*512+h,_=h*2*Math.PI/512,v=u*2*Math.PI/512,m=o[f]*.48+a[f]*.29+c[f]*.16+l[f]*.07,p=n()-.5;let g=247+m*12+p*8,x=0;if(r){const M=21*_+.56*Math.sin(3*v+2*_)+1.28*Math.sin(6*_)+m*3.4;g=233+Math.sin(M)*8+Math.sin(M*3+m)*6+p*14+19*m-16*Math.pow(Math.abs(Math.sin(M*.5)),14),x=5+4*m}else if(i==="cloth"||i==="visillo"){const M=Math.cos(86*_+.5*Math.sin(62*v))*Math.sin(74*v)+.52*Math.sin(5*_+7*v);g=i==="visillo"?u%6===0?169:240:234+M*19+p*26+m*14}else if(i!=="plaster"){const M=i==="travertino"?7*v+m*2:3*_+2*v+m*6,b=Math.pow(Math.max(0,Math.cos(M)),14);g=242+m*19+l[f]*6-b*8+p*11-10*Math.exp(-Math.abs(a[f]*8+3*c[f]+l[f])),i==="travertino"&&l[f]>.69&&(g-=32),s&&(h<2||u<2)&&(g=192),x=b*3}t[4*f]=g+x,t[4*f+1]=g,t[4*f+2]=g-x,t[4*f+3]=255}const d=new js(new Uint8Array(t.buffer),512,512);return d.wrapS=d.wrapT=zr,d.colorSpace=Vt,d.magFilter=Zt,d.minFilter=On,d.generateMipmaps=!0,d.anisotropy=4,d.repeat.set(r?1.4:1/1.2,r?.42:1/1.2),i==="cloth"&&d.repeat.set(2.3,2.3),i==="plaster"&&d.repeat.set(.43,.43),d.needsUpdate=!0,d}function s1(i){const e={},t=new Map;for(const[n,r]of Object.entries(Ku(i))){const s=["bronce","acero"].includes(n),o=n==="cristal",a=n==="estudio"||n==="eje",l=new Ci({name:n,color:r,roughness:o?.15:s?.32:.74,metalness:s?.52:0,transparent:o||a,opacity:o?.32:a?.68:1,depthWrite:!(o||a)});(Object.hasOwn(Zu,n)||["visillo","lino","tapiz","algodon","oliva","terracota","hoja","salvia","palma","ocre","arcilla","cristal","yute","roble"].includes(n))&&(l.side=Ut);const c=["algodon","tapiz","oliva","lino","terracota","yute"].includes(n)?"cloth":["cal","arena"].includes(n)?"plaster":n;["cloth","plaster","roble","nogal","porcelana","gres","cuarzo","travertino","visillo"].includes(c)&&(t.has(c)||t.set(c,r1(c)),l.map=l.bumpMap=t.get(c),l.bumpScale=c==="cloth"?.011:c==="plaster"?.006:.007,["cuarzo","porcelana"].includes(c)&&(l.roughness=.47)),n==="cristal"&&(l.metalness=.24,l.envMapIntensity=.77),n==="ceramica"&&(l.roughness=.235),n==="negro"&&(l.roughness=.188),n==="espejo"&&(l.roughness=.14,l.metalness=.24),(["luz","tarea"].includes(n)||a)&&l.emissive.set(r),e[n]=l}return e}function $r(i,e,t,n,r){for(let s=0;s<2;s++){const o=a=>[e+.027*Math.sin(7*a+s),t-r*a*(1-.34*s),n+.061*s+.018*Math.cos(11*a)];for(let a=0;a<8;a++){const l=o(a/8);i.rod("hoja",l,o((a+1)/8),.004),i.patch(a%3?"salvia":"hoja",2,4,(c,d)=>{const u=.058*(c-.5)*(.037+Math.sin(d*Math.PI));return[l[0]-.042*d+u,l[1]-.071*d-.009*Math.sin(d*Math.PI),l[2]+(a%2?1:-1)*(.056*d+u)]})}}}function fr({block:i,rod:e,patch:t},n,r,s,o,a,l="rama",c=!1){const d=(_,v,m)=>c?[n+_*o,r+v*a,s-m]:[n-m,r+v*a,s+_*o],u=(_,v,m,p,g)=>i(_,...d(0,-m/2,p),c?v*o:g,m*a,c?g:v*o);u("nogal",1,1,.017,.034),u("algodon",.925,.95,.035,.004),u("pergamino",.74,.81,.039,.004);const h=l==="ave",f=l==="monstera";e("hoja",d(-.065,-.35,.044),d(.05,.29,.044),.008);for(let _=0;_<10;_++){const v=_%2?1:-1,m=_/10,p=f?-.15+.43*m:-.32+.53*m,g=(f?.27:.22)*(.72+.34*Math.sin(m*4)),x=(f?.014:-.054)+.095*m,M=f?-.16+.24*m:h?.29-.12*m:.16,b=(S,T)=>{const C=(S-.5)*(f?.17:.09)*(.03+Math.sin(Math.PI*T)**.65);return d(x+v*(g*T-C*.43),p+T*M+C+.036*Math.sin(Math.PI*T),.046+_*7e-4)};t(["hoja","salvia","palma"][_%3],2,7,b),e("espiga",b(.5,0),b(.5,.82),.002)}if(h)for(let _=0;_<5;_++)t(_%2?"arcilla":"ocre",2,6,(v,m)=>d(.025+(_-2)*.086*m+(_===2?(v-.5)*(.004+.045*Math.sin(Math.PI*m)):0),.18+m*(.17-.045*Math.abs(_))+(v-.5)*(.004+.053*Math.sin(Math.PI*m)),.056+_*6e-4))}function za({patch:i},e,t,n,r,s,o,a,l=0){for(const c of[-1,1])i(e,10,12,(d,u)=>{const h=(d-.5)*2,f=(u-.5)*2,_=Math.pow(Math.max(0,(1-h*h)*(1-f*f)),.4);return[t+l*h+c*s*.5*_*(1+.045*Math.cos(13*f)*h*h),n+o*.5*h*(1-.08*f*f),r+a*.5*f*(1-.09*h*h)]})}function Vc(i,e,t){const n=i.mobiliario.length,r=Ge(i.mobiliario,e.zona),{block:s,soft:o,rod:a,plant:l,vessel:c,patch:d}=r,[u,h]=e.cama_m,[f,_,v=2.45]=e.armario_estimado_ancho_fondo_alto??e.armario_estimado_m,m=t?3.33:8.25,p=9.12-h/2,g=t?"tapiz":"terracota";t&&s("yute",p-.23,.151,m,h+.62,.014,u+.71);for(const b of[-1,1])for(const S of[-1,1])s("nogal",p+S*(h/2-.09),.165,m+b*(u/2-.09),.086,.14,.086);s("roble",p,.29,m,h,.13,u+.035),o("algodon",p,.55,m,h,.29,u);function x(b,S,T=!1){const C=2*S-1,E=Math.max(0,Math.abs(C)-.77)/.23,y=T?0:Math.max(0,.14-b)/.14,A=T?.3+b*.51:(b-.14)*(h-.38)/.86,P=.007*Math.cos(49*A+4*C)+.01*Math.sin(16*C+3*A)+.006*Math.cos(37*C-2*A);return[9.12-h+Math.max(0,A)-.084*Math.sin(y*1.5)+E*P,.756+P-(.374*E**1.7+.33*y**1.7)/(1+y*E)+(T?.022:0),m+Math.sign(C)*(Math.min(.77,Math.abs(C))*u/1.54+.077*Math.sin(E*1.6)+E*P+(T?.017*E:0))]}d("algodon",36,32,(b,S)=>x(b,S)),d(g,18,36,(b,S)=>x(b,S,!0));for(const b of[0,1])for(let S=0;S<28;S++){const T=x((S+.5)/28,b,!0);a(g,T,[T[0]+.006*Math.sin(S),T[1]-.084-.013*Math.cos(S*4),T[2]+(b-.5)*.014],.009)}if(o("lino",8.58,.757,m,.28,.079,u+.085),t){s("nogal",9.194,.16,m,.076,1.31,u+1.04);for(let b=-21;b<=21;b++)s("roble",9.14,.19,m+b*.059,.038,1.279,.051);s("luz",9.166,1.476,m,.039,.015,u+1);for(const b of[-1,1])fr(r,9.237,1.98,m+b*.35,.56,.74,b<0?"rama":"monstera")}else fr(r,9.237,1.99,m,.69,.81,"monstera");o("tapiz",9.046,.89,m,.144,1.046,u+.09,.067);for(const b of[-1,1]){za(r,"algodon",8.852,.965,m+b*u*.24,.27,.57,u*.474,.102),za(r,"oliva",8.581,.916,m+b*.201,.233,.425,.425,.079);const S=m+b*(u/2+.262);s("roble",8.904,.477,S,.422,.197,.436),s("roble",8.681,.493,S,.026,.164,.41),l(8.87,.675,S,.322,b<0?t?"margarita":"helecho":"calatea"),b===1&&(a("hoja",[8.87,.764,S],[8.659,.729,S],.006),$r(r,8.659,.729,S,.284)),a("bronce",[9.176,1.28,S],[8.927,1.28,S],.023),a("bronce",[9.106,1.28,S],[9.238,1.28,S],.13),a("bronce",[8.928,1.28,S],[8.928,1.21,S],.022),c("bronce",8.928,1.078,S,.202,.164,.202,[[.5,0],[.461,.45],[.334,.83],[.19,.98],[.053,1]]),r.round("luz",8.928,1.079,S,.197,.011,.197)}if(t){qs(i.mobiliario.slice(n),[9.24,.15,m],[1.85,0,1.65],-1);const b=.31;for(const S of[3.31,5.09])d("lino",28,6,(T,C)=>[b+.047*Math.sin(T*32),.053+2.496*C,S+(T-.5)*.371]);s("roble",b,2.547,4.193,.105,.09,2.17);for(const S of[3.18,4.91])s("bronce",.21,2.574,S,.12,.035,.035)}const M=t?3:2;for(let b=0;b<M;b++){const S=(b+.5)*f/M,T=b===0?"arena":"roble";t?(s(T,3.56-_/2,0,3.58+S,_,v,f/M-.008),s("bronce",3.55-_,.94,3.58+S-.24,.022,.23,.017)):(s(T,6.07+_/2,.15,7.53+S,_,v,f/M-.008),s("bronce",6.08+_,1,7.53+S-.21,.022,.23,.017))}for(const b of[.15,.15+v-.052])t?s("nogal",3.26,b-.15,3.58+f/2,_+.028,.052,f+.031):s("nogal",6.323,b,8.13,_+.025,.052,f+.023);t?(o("bronce",2.86,1.415,6.704,1.36,.818,.076,.019),Ge(i.mobiliario,"Televisor").block("negro",2.86,1.023,6.66,1.33,.784,.014),l(.568,0,6.164,1.38,"areca","barro"),o("ceramica",.27,2.39,5.95,.224,.278,.9,.04),s("acero",.385,2.291,5.95,.011,.02,.803)):(s("travertino",7.652,1.067,9.412,1.113,.033,.187),l(7.28,1.1,9.369,.258,"echeveria"),$r(r,7.305,1.182,9.297,.343))}function o1(i){const e=Ge(i.mobiliario,"HAB-04"),{block:t,rod:n,soft:r,round:s,plant:o}=e;t("yute",7.98,.152,3.29,2.12,.013,2.49),t("roble",8.785,.866,3.27,.81,.054,2.25);for(const a of[2.29,4.25])t("bronce",8.79,.165,a,.664,.048,.083),t("bronce",8.84,.213,a,.102,.653,.083);for(const a of[2.905,3.635]){r("bronce",9.022,.935,a,.243,.029,.306),t("bronce",9.075,.945,a,.06,.438,.058),n("bronce",[9.075,1.36,a],[8.953,1.36,a],.042),r("negro",8.949,1.38,a,.05,.421,.719,.013),t("bronce",8.922,1.19,a,.005,.381,.688),t("negro",8.918,1.197,a+.263,.005,.363,.136);for(let l=0;l<13;l++){const c=.12+.18*Math.cos(2*l)**2,d=1.532-.025*l;t(l%4?"salvia":"ocre",8.916,d,a+.16-.018*(l%4)-c/2,.004,.008,c),t("arena",8.913,d,a+.262,.004,.006,.091)}}t("negro",8.588,.921,3.21,.339,.007,.828),r("acero",8.604,.941,3.294,.153,.024,.452,.009);for(let a=0;a<5;a++)for(let l=0;l<15;l++)t("negro",8.548+a*.028,.952,3.098+l*.028,.023,.006,.024);r("ceramica",8.603,.951,2.935,.106,.05,.062),o(8.933,.92,2.33,.402,"echeveria"),t("oliva",8.657,.922,4.118,.288,.028,.217),t("pergamino",8.657,.95,4.118,.275,.009,.205);for(let a=0;a<5;a++){const l=a*2*Math.PI/5,c=7.897+.328*Math.cos(l),d=3.27+.328*Math.sin(l);n("bronce",[7.897,.327,3.27],[c,.241,d],.038),s("negro",c,.206,d,.071,.082,.071)}s("acero",7.897,.423,3.27,.085,.327,.085),r("bronce",7.897,.612,3.27,.506,.119,.536),r("oliva",7.646,.995,3.27,.121,.742,.51,.055),r("oliva",7.621,1.466,3.27,.117,.19,.36);for(const a of[2.983,3.557])n("bronce",[7.83,.59,a],[7.83,.826,a],.038),r("bronce",7.882,.84,a,.276,.044,.066);t("roble",9.055,1.929,3.27,.35,.045,2.249),t("tarea",8.926,1.914,3.27,.042,.015,2.15);for(let a=0;a<12;a++)t(["oliva","pergamino","terracota","nogal"][a%4],9.063,1.974,3.29+.049*a,.194,.23+a%3*.027,.046);o(9.041,1.974,2.493,.457,"helecho"),fr(e,8.13,1.637,5.037,1.056,.84,"ave",!0),o(6.58,.15,2.159,1.25,"sansevieria","barro")}function a1(i){const{block:e,rod:t,patch:n}=Ge(i.mobiliario,"Tendederos");for(const r of[7.71,11.96])e("bronce",r,0,.37,.059,1.91,.059),e("bronce",r,1.91,.37,.063,.048,.551),e("acero",r,0,.37,.159,.033,.16);for(const r of[.143,.37,.597])t("acero",[7.71,1.94,r],[11.96,1.94,r],.011);for(const[r,s,o,a,l]of[[8.37,.597,.73,.94,"lino"],[9.16,.597,.59,.73,"oliva"],[10.27,.37,1.12,1.18,"algodon"],[11.32,.597,.68,.89,"tapiz"]]){const c=(d,u)=>[r+o*(d-.5)+.034*u*u,1.943-a*u-.026*Math.sin(Math.PI*d),s+(.014+u*.031)*Math.sin(22*d+u)+.073*u**2];n(l,32,12,c);for(const d of[.07,.93])e("roble",...c(d,.047),.022,.086,.039)}}function l1(i){const{block:e,round:t,rod:n,plant:r,soft:s}=Ge(i.mobiliario,"Comedor exterior"),[o,a]=er;for(let l=-3;l<=3;l++)e("roble",o,.746,a+.13*l,2.02,.078,.125);for(const l of[-1,1]){for(const c of[-1,1])e("bronce",o+l*.78,0,a+c*.34,.066,.75,.066);for(let c=-1;c<=1;c++){const d=o+c*.67,u=a+l*.766;for(const h of[-.17,.17])for(const f of[-.17,.17])n("nogal",[d+h*1.149,.036,u+f*1.14],[d+h,.45,u+f],.04,!0);s("oliva",d,.466,u,.466,.084,.455);for(const h of[-.192,.192])n("roble",[d+h,.448,u+.18*l],[d+h,.876,u+.24*l],.035);for(let h=0;h<3;h++)s("roble",d,.674+h*.084,u+(.21+h*.012)*l,.445,.069,.036,.014);t("yute",d,.828,a+l*.259,.313,.008,.313),t("ceramica",d,.843,a+l*.259,.238,.019,.238)}}r(o,.824,a,.454,"hibisco","barro");for(const l of[-.37,.37])t("bronce",o+l,.843,a,.124,.038,.124),t("luz",o+l,.922,a,.071,.121,.071),t("cristal",o+l,.936,a,.113,.162,.113)}function c1(i){const[e,t]=tr,n=Ge(i.mobiliario,"Sillón colgante"),{tube:r,rod:s,soft:o,patch:a}=n,l=(h,f,_)=>[e+h,f,t+_],c=(h,f)=>Array.from({length:36},(_,v)=>l(h*Math.cos(v*Math.PI/18),f,h*Math.sin(v*Math.PI/18)));Ge(i.pisos,"Base circular").vessel("travertino",e,0,t,2.72,.047,2.72,[[.5,0],[.5,.82],[.494,1],[.001,1]],64),r("bronce",c(1.025,.087),.073,!0);for(const h of[-1,1]){const f=.321*h;r("bronce",[l(f,.08,.965),l(f,1.26,1.005),l(f,2.08,.737),l(f,2.441,.327),l(f,2.491,.05)],.057,!1,24);for(let _=0;_<6;_++){const v=Array.from({length:10},(m,p)=>{const g=p*Math.PI/5,x=.023*Math.cos(g);return l(f+(_%2?x:0),2.464-_*.061+.047*Math.sin(g),.05+(_%2?0:x))});r("bronce",v,.009,!0)}s("bronce",l(f,2.121,.051),l(f,2.005,.065),.022)}const d=(h,f)=>l(1.142*Math.cos(f)*Math.sin(h),1.239+.87*Math.sin(f),.063+.831*Math.cos(f)*Math.cos(h)),u=2.063;for(let h=0;h<=24;h++){const f=u*(h/12-1);r(h%4?"nogal":"bronce",Array.from({length:22},(_,v)=>d(f,-1.46+2.92*v/21)),h%4?.014:.026)}for(let h=0;h<16;h++){const f=-1.465+2.93*h/15;r(h%3?"nogal":"bronce",Array.from({length:26},(_,v)=>d(u*(v/12.5-1),f)),.016)}for(const h of[-1.46,1.46])s("bronce",d(-2.063,h),d(u,h),.029);for(const h of[.458,.495,.532])r("nogal",Array.from({length:32},(f,_)=>l(.895*Math.cos(_*Math.PI/16),h,.521*Math.sin(_*Math.PI/16))),.026,!0);o("lino",e,.588,t-.025,1.79,.246,1.037,.115),o("tapiz",e,1.06,t+.468,1.52,.834,.271,.118);for(const h of[-1,1]){o("algodon",e+h*.758,.814,t+.025,.276,.418,.741,.121),o("lino",e+h*.351,1.122,t+.255,.722,.781,.292,.143);for(const f of[-1,1])a("oliva",10,10,(_,v)=>{const m=2*_-1,p=2*v-1;return l(h*.53+.21*m*(1-.105*p*p),.932+.214*p*(1-.094*m*m)-.041*h*m,-.024+.053*p+f*.105*((1-p*p)*(1-m*m))**.42)})}}function u1(i){const[e,t]=Bn,{block:n,rod:r,plant:s,round:o,tube:a}=Ge(i.mobiliario,"Parrillera");for(const h of[-1,1]){for(const f of[.676,1.694])n("travertino",e,.038,t+h*f,.886,.853,.127);n("travertino",e,.89,t+h*.676,.886,.824,.127),n("travertino",e,.837,t+h*1.188,.9,.078,1.024)}n("travertino",e,.037,t,.883,.092,1.46),n("travertino",e,.754,t,.906,.148,1.46),n("tierra",e-.402,.125,t,.071,1.597,1.234);for(let h=0;h<4;h++)for(let f=0;f<7-h;f++){const _=t+(f-(6-h)/2)*.164,v=.209+h*.142,m=e+.344-.035*Math.cos(f*24+h);r("nogal",[m,v,_],[e-.328,v,_],.157),r("roble",[m+.006,v,_],[m,v,_],.127)}for(let h=0;h<8;h++)for(let f=0;f<4;f++)n((f+h)%3?"tierra":"nogal",e-.352,.912+h*.096,t+(f-1.5)*.307,.035,.092,.302);n("bronce",e,.909,t,.678,.113,1.207),Ge(i.mobiliario,"Brasas").block("carbon",e,1.023,t,.637,.025,1.161);for(let h=-9;h<=9;h++){const f=t+h*.063;r("acero",[e+.383,1.071,f],[e-.322,1.071,f],.013)}for(const h of[-1,1]){const f=t+h*.586;r("bronce",[e+.335,.899,f],[e+.335,1.402,f],.03)}n("travertino",e,1.692,t,.947,.127,1.547);const l=(h,f,_)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([v,m])=>[e+v*h,_,t+m*f]),c=l(.243,.284,2.486),d=l(.461,.749,1.819);for(const[h,f]of[[0,[0,0,-1]],[1,[1,0,0]],[2,[0,0,1]],[3,[-1,0,0]]]){const _=(h+1)%4;pt(i.mobiliario,"Parrillera","travertino",[d[h],d[_],c[_],c[h]],f)}n("travertino",e,2.482,t,.486,.694,.568);for(const h of[-.227,.227])n("travertino",e,3.172,t+h,.481,.143,.104);n("travertino",e,3.313,t,.624,.069,.728),s(e,.916,t-.961,.43,"albahaca"),s(e-.126,.916,t+.936,.442,"helecho","barro");const u=t+1.387;n("acero",e,.914,u,.357,.023,.493),n("bronce",e,.936,u,.302,.006,.434),a("bronce",[[e-.247,.908,u],[e-.247,1.223,u],[e-.062,1.26,u],[e-.032,1.181,u]],.021),o("barro",e,1.013,t-1.434,.209,.193,.209)}const Ba=.754,zo=2.5*Ba;function h1(i){const e=Ge(i.pisos,"Camino exterior");for(let s=0;s<8;s++)for(let o=0;o<4;o++)e.block("travertino",-1.219+.718*s,.002,13.318+.773*o,.712,.034,.767);for(let s=-2;s<=2;s++)e.block("travertino",Bn[0],.002,Bn[1]+Ba*s,.964,.034,Ba-.006);for(let s=0;s<2;s++)e.block("travertino",Rr,.002,gn+s*Ho,1.044,.024,.431);e.block("travertino",10.1,.002,gn,1.026,.024,.443);for(let s=0;s<11;s++)e.block("travertino",Rr+.941+s*.79,.002,gn,.67,.024,.477);const t=(12.93-Fn)/2;for(let s=0;s<2;s++)e.block("gres",-.943,.002,Fn+(s+.5)*t,1.192,.025,t-.006);const n=Ge(i.muros,"Zócalo del jardín");n.block("travertino",-.021,0,8.25,.041,.191,2.701);for(const[s,o]of[[0,9.648],[10.552,12.35]])n.block("travertino",(s+o)/2,0,9.619,o-s,.191,.042);const r=Ge(i.cerramientos,"Balizas");for(const s of tu)r.round("bronce",Ps,.144,s,.089,.288,.089),r.round("luz",Ps,.277,s,.091,.082,.091),r.round("bronce",Ps,.332,s,.106,.028,.106)}function d1(i){const e=Ge(i.cerramientos,"Muro del jardín");for(const t of Qc){e.round("bronce",zn+.068,1.49,t,.133,.254,.133);for(const n of[1.359,1.621])e.round("luz",zn+.068,n,t,.117,.014,.117)}for(const t of eu){e.round("bronce",t,1.506,16.857,.135,.257,.135);for(const n of[1.373,1.638])e.round("luz",t,n,16.857,.12,.015,.12)}for(let t=0;t<8;t++){const n=.003+.25*t;for(const r of[2.32,4.58,7.023,9.72,15.91])e.block("travertino",zn+.015,n,r,.03,.245,.438);for(const r of[-.94,2.415,4.688,7.61,10.341,12.548])e.block("travertino",r,n,16.909,.441,.245,.03)}}function f1(i,e){const t=ai(821),n=Ge(i.vegetacion,"Jardín lateral");Ge(i.pisos,"Borde del corredor").block("travertino",kt-.029,0,5.555,.058,.112,10.81);for(const[h,f]of[[.15,Bn[1]-zo],[Bn[1]+zo,16.83]])n.block("tierra",zn+.207,.001,(h+f)/2,.412,.011,f-h);const s=(h,f)=>Math.abs(h-Bn[1])>zo+f,o=["areca","calatea","sansevieria","sansevieria","platanillo","calatea","helecho","bromelia","calatea","sansevieria"],a=h=>h==="platanillo"||h==="areca"?1.41+.32*t():h==="sansevieria"?.91+.36*t():.64+.25*t();for(let h=0;h<37;h++){const f=.55+h*.441,_=o[h%o.length],v=a(_),m=zn+.425+.055*t();if(s(f,v*.52)&&n.plant(m,.012,f,v,_,"bed"),h%2===0&&s(f+.177,.315)){const p=h===10||h===12?"margarita":"helecho";n.plant(zn+.65,.008,f+.177,.48+.082*t(),p,"bed")}}const l=Ge(i.vegetacion,"Jardín del fondo");for(let h=0;h<37;h++){const f=-1.67+.423*h,_=h===24||h===25?"hibisco":o[h%o.length],v=a(_);l.plant(f,0,16.36-.082*t(),v,_,"bed");const m=h===8||h===9?"lavanda":h%4===3?"echeveria":"helecho";l.plant(f-.119,0,f<4.3?16.253:16.04,.428+.136*t(),m,"bed")}for(let h=0;h<7;h++)l.plant(13.695,0,13.938+h*.32,.72+.2*t(),h%3?"sansevieria":"helecho","bed");const c=Ge(i.vegetacion,"Jardín derecho");for(let h=0;h<20;h++){const f=.72+h*.444,_=o[h%o.length];c.plant(15.15,0,f,a(_),_,"bed"),h%2&&c.plant(14.81,0,f-.11,.56,h===11?"gerbera":"helecho","bed")}const d=Ge(i.vegetacion,"Terraza alta"),u=e.terreno.y_terraza;for(let h=0;h<14;h++){const f=10.08+.488*h;if(f>11.95&&f<13.85)continue;const _=o[h%o.length];d.plant(15.24,u,f,a(_)*.81,_,"bed"),Math.abs(f-11.4)>.42&&d.plant(14.543,u,f,.536,h===11?"margarita":"helecho","bed")}for(const h of["VEG-004","VEG-006"]){const[f,_]=e.vegetacion.find(m=>m.id===h).anclaje_xz,v=h==="VEG-004";for(const m of[-1,0,1])(v?d:c).plant(f,v?u:0,_+m*.29,m?.44:.65,m?"helecho":"calatea","bed")}}function p1(i,e){h1(i),d1(i),f1(i,e),l1(i),c1(i),u1(i)}const Ju=(3.9+4.64)/2;function m1({block:i,round:e,rod:t,soft:n,patch:r,tube:s}){const a=Ju;n("negro",11.885,1.068,a,.495,.026,.61,.008);for(const c of[-.114,.114])for(const d of[-.144,.144]){const u=11.885+c,h=a+d;e("acero",u,1.087,h,.124,.013,.124),e("negro",u,1.098,h,.101,.012,.101);for(const f of[-1,1])t("bronce",[u+f*.096,1.081,h],[u+f*.063,1.122,h],.012),t("bronce",[u,1.081,h+f*.096],[u,1.122,h+f*.063],.012)}i("negro",11.555,.316,a,.038,.548,.594),i("bronce",11.555,.866,a,.038,.105,.594);for(const c of[-.218,-.136,.136,.218])t("acero",[11.536,.918,a+c],[11.5,.918,a+c],.043);for(const c of[-1,1])t("acero",[11.536,.797,a+c*.223],[11.48,.797,a+c*.223],.023);t("acero",[11.48,.797,a-.245],[11.48,.797,a+.245],.024),n("acero",12.043,2.445,a,.308,.99,.308,.038),n("acero",11.913,1.918,a,.558,.084,.353,.022);const l=(c,d)=>[11.592+.605*c,1.961-.083*(2*d-1)**2,a+.698*(d-.5)];r("cristal",2,24,l),s("acero",Array.from({length:25},(c,d)=>l(0,d/24)),.009);for(const c of[-1,1])e("tarea",11.71,1.875,a+c*.103,.055,.009,.055)}function _1(i,e){const t=Ge(i.mobiliario,"HAB-08"),{block:n,round:r,rod:s,soft:o,plant:a,vessel:l}=t;n("nogal",11.89,.15,3.46,.55,.662,2.36);for(const[p,g]of[[2.58,.6],[4.08,1.12]])n("nogal",11.89,.812,p,.55,.178,g);n("nogal",11.28,.15,1.951,1.76,.84,.582),n("cuarzo",11.28,.99,1.975,1.83,.065,.65);for(let p=0;p<3;p++)n("roble",10.692,.235+p*.251,2.261,.6,.244,.038);for(const p of[11.14,11.431])n("roble",p,.235,2.261,.284,.75,.038);for(let p=0;p<4;p++)n("cal",10.581+p*.46,1.79,1.86,.452,1.144,.396);n("cuarzo",11.27,1.055,1.661,1.84,.734,.02),n("tarea",11.27,1.77,2.03,1.808,.019,.038);for(const p of[2.574,3.125,3.676])n("roble",11.594,.235,p,.038,.75,.544);n("roble",11.594,.235,Ju,.038,.75,.63);for(const[p,g]of[[2.59,.58],[4.08,1.12]])n("cuarzo",11.885,.99,p,.622,.065,g);for(const p of[11.625,12.145])n("cuarzo",p,.99,3.2,.102,.065,.64);n("acero",11.885,.816,3.2,.418,.021,.64);for(const p of[-1,1])n("acero",11.885+.202*p,.831,3.2,.015,.227,.64),n("acero",11.885,.831,3.2+.313*p,.414,.227,.015);s("bronce",[12.132,1.055,3.21],[12.132,1.351,3.21],.032);const c=p=>[12.012+.12*Math.cos(Math.PI*p),1.351+.12*Math.sin(Math.PI*p),3.21];for(let p=0;p<12;p++)s("bronce",c(p/12),c((p+1)/12),.032);s("bronce",c(1),[11.892,1.282,3.21],.039),s("bronce",[12.132,1.122,3.21],[12.132,1.122,3.291],.027),s("bronce",[12.132,1.122,3.291],[12.098,1.248,3.291],.014),n("roble",11.36,.15,4.99,1.51,.92,.64);for(let p=0;p<29;p++)n("nogal",10.65+p*.051,.19,5.324,.023,.86,.028);n("cuarzo",11.34,1.07,5.063,1.69,.068,.84),n("luz",11.35,1.045,5.35,1.49,.021,.02),n("roble",12,1.138,4.84,.355,1.697,.044),n("roble",12.154,1.138,5.039,.035,1.697,.38),n("roble",11.846,1.138,4.855,.035,1.697,.061);for(let p=0;p<4;p++){const g=1.138+p*.415;n("roble",12,g,5.056,.301,.031,.38),n("luz",12,g+.39,4.91,.286,.014,.014),p%2?a(12,g+.031,5.077,.317,p===1?"echeveria":"helecho"):l("ceramica",12,g+.031,5.077,.179,.227,.179,[[.26,0],[.47,.25],[.41,.56],[.22,.76],[.21,1],[.17,1]])}for(let p=0;p<2;p++){const g=10.592+p*.179;r("ceramica",g,1.157,1.836,.117,.204,.117),r("roble",g,1.263,1.836,.121,.019,.121)}o("roble",11.176,1.301,1.736,.234,.49,.042,.02),a(11.842,1.055,1.985,.52,"albahaca","barro"),a(11.656,1.138,5.047,.403,"helecho"),r("bronce",11.884,.839,3.175,.074,.007,.074);const d=Ge(i.electrodomesticos,"Equipos"),{block:u}=d;u("acero",9.89,.15,2.04,.82,1.97,.73),u("negro",9.89,.86,2.411,.816,.019,.015),u("bronce",10.246,1.02,2.43,.031,.8,.04),m1(d),$r(t,11.804,2.568,5.223,.429),s("hoja",[12,2.51,5.041],[11.804,2.568,5.223],.007);const h=Ge(i.cielos_rasos,"Barra");h.block("roble",11.31,2.835,5.05,1.73,.103,.76);for(let p=0;p<e.puestos_barra;p++){const g=10.84+p*.623;for(const x of[-.15,.15]){for(const M of[-.14,.14])s("roble",[g+x*1.22,.15,5.71+M*1.22],[g+x,.846,5.71+M],.046,!0);s("roble",[g+x*1.12,.42,5.55],[g+x*1.12,.42,5.87],.028)}s("roble",[g-.17,.42,5.55],[g+.17,.42,5.55],.033),o("tapiz",g,.875,5.71,.435,.107,.412),o("tapiz",g,1.019,5.885,.424,.307,.085),h.round("bronce",g,2.625,5.04,.013,.42,.013),h.round("bronce",g,2.819,5.04,.108,.031,.108),h.round("luz",g,2.268,5.04,.118,.167,.118);for(let x=0;x<24;x++){const M=Math.PI*x/12,b=(S,T)=>[g+S*Math.cos(M),T,5.04+S*Math.sin(M)];h.rod("yute",b(.187,2.147),b(.133,2.327),.012),h.rod("yute",b(.133,2.327),b(.022,2.438),.012)}for(let x=0;x<10;x++){const M=.187-.008*x-.015*Math.max(0,x-6);h.vessel("roble",g,2.149+x*.03,5.04,M,.009,M,[[1,0],[1,1]],24)}}const[f,_]=e.mesa_estimada_m,v=11.24,m=7.83;l("roble",v,.15,m,.43,.7,.47,[[.49,0],[.48,.06],[.34,.83],[.46,1]]),l("roble",v,.842,m,_,.078,f,[[.005,0],[.474,0],[.5,.4],[.5,.87],[.482,1],[.005,1]],48),a(v,.92,m,.388,"margarita","barro"),a(11.816,.15,9.093,1.106,"calatea","barro"),d.plant(9.878,2.122,2.045,.453,"sansevieria");for(const p of[7.42,8.22])fr(t,12.198,1.816,p,.621,.868,"ave");for(let p=0;p<e.puestos_comedor;p++){const g=p%2?1:-1,x=v+g*.59,M=m+(p<2?-.294:.294);for(const S of[-.15,.15])for(const T of[-.145,.145])s("nogal",[x+S*1.15,.15,M+T*1.15],[x+S,.58,M+T],.046,!0);o("oliva",x,.61,M,.43,.11,.455),t.patch("oliva",20,8,(S,T)=>{const C=S*2*Math.PI,E=Math.cos(C);return[x+g*(.161+.067*T-.089*E*E+.056*Math.sin(C)),.577+T*(.504-.047*E**4),M+E*(.233-.022*T)]}),o("oliva",x+g*.184,1.039,M,.11,.084,.405);const b=v+g*.205;r("yute",b,.924,M,.305,.008,.305),l("ceramica",b,.928,M,.242,.026,.242,[[.31,0],[.5,.89],[.497,1],[.454,1],[.33,.27],[.004,.26]]),s("acero",[b-.086,.959,M],[b+.086,.959,M],.012),r("cristal",v+g*.086,.999,M+(p<2?.111:-.111),.071,.155,.071)}}function g1(i,e){const{block:t,round:n}=Ge(i.muros,"Fachada");t("roble",2.76,2.76,-.133,8.58,.129,.26),t("cal",2.76,2.89,-.155,8.62,.21,.307);for(const x of[-1.37,6.91])t("roble",x,0,-.077,.24,2.76,.15);for(const x of[.17,3.81,6.45,8.5,11.4]){const M=x<7?-.064:-.139;t("bronce",x,1.45,M,.155,.28,.129);for(const b of[1.44,1.74])t("luz",x,b,M,.119,.02,.109)}for(let x=0;x<6;x++)n("luz",-.96+x*1.465,2.749,-.14,.095,.018,.095);const r=Ge(i.vegetacion,"Jardineras"),[[s,o,a],[l,c,d]]=e.plataformas.basamento_izquierdo.caja,u=(s+l)/2,h=l-s;r.block("travertino",u,o,-.46,h,c-o,d-a),r.block("tierra",u,c,-.465,h-.108,.019,.756);const f=["platanillo","sansevieria","calatea","sansevieria","helecho","calatea","helecho","sansevieria","helecho","calatea","helecho"];for(const[x,M]of f.entries()){const b=s+.4+x*(h-.75)/(f.length-1),S=x<4?[1.64,1.21,.92,1.02][x]:.58+.051*Math.cos(x);if(r.plant(b,c+.017,-.37,S,M,"bed"),x<f.length-1){const T=x===4||x===5?"margarita":x%3===1?"echeveria":"helecho";r.plant(b+.208,c+.017,-.68,.404,T,"bed")}}const _=e.terreno.franja_frontal[1][0],v=ju+.61,m=["sansevieria","calatea","areca","sansevieria","sansevieria","platanillo","calatea","areca","sansevieria","platanillo"];for(const[x,M]of m.entries()){const b=v+(_-.72-v)*x/(m.length-1),S=M==="platanillo"||M==="areca",T=S?1.66+.23*Math.sin(x):.89+.22*Math.cos(x),C=y=>-gl(e.calle.perfil_xy,b)*y*.5,E=S?-.81:-.505;r.plant(b,C(E)-.038,E,T,M,"bed"),r.plant(b-.11,C(-1.16)-.031,-1.16,.54+.094*Math.sin(x),x===5||x===6?"bromelia":"helecho","bed")}for(const x of[11.03,12.652]){const M=Ge(i.vegetacion,"Enredadera");M.block("barro",x,1.594,.178,.388,.26,.203),M.plant(x,1.854,.174,.333,"helecho","bed");for(const b of[x,x+.124])M.rod("hoja",[x,1.998,.174],[b,2.011,-.16],.013);$r(M,x,2.011,-.153,.682),$r(M,x+.124,2.011,-.149,.404)}const p=Ge(i.mobiliario,"Hamacas"),g=[2.3,4.6,6.85];for(const x of g)p.block("roble",-1.484,0,x,.146,2.285,.143),p.block("bronce",-1.484,0,x,.153,.067,.15),p.rod("bronce",[-1.48,1.558,x],[-1.35,1.558,x],.052);p.block("roble",-1.479,2.185,4.56,.137,.106,4.79);for(let x=0;x<2;x++){const M=g[x],b=g[x+1]-M,S=(T,C)=>{const E=.125+.75*C,y=Math.sin(Math.PI*E),A=2*T-1;return[-1.35+(.205+.276*A)*y,1.555-(.986-.151*A*A)*y+.017*Math.sin(26*T+4*C)*y,M+b*E]};p.patch("lino",16,32,S);for(const T of[0,1])for(let C=0;C<=10;C++)p.rod("lino",[-1.35,1.555,M+b*T],S(C/10,T),.011);for(let T=0;T<32;T++){const C=S(1,T/32),E=S(1,(T+1)/32),y=[C[0]+.018,C[1]-.104,(C[2]+E[2])/2];p.rod("yute",C,E,.019);for(const A of[C,E])p.rod("lino",A,y,.009);p.rod("lino",y,[y[0],y[1]-.108-.023*Math.sin(T),y[2]],.016,!0)}}}function v1(i){const e=i.mobiliario.length,t=Ge(i.mobiliario,"Sala"),{block:n,soft:r,round:s,plant:o}=t;n("yute",1.16,.003,4.4,1.78,.018,2.83);for(const l of[.366,.903])for(const c of[3.358,5.396])n("nogal",l,.021,c,.076,.119,.076);r("lino",.633,.231,4.38,.859,.245,2.334,.082),r("lino",.348,.587,4.38,.26,.717,2.336,.093);for(const l of[3.301,5.459])r("lino",.676,.439,l,.87,.557,.186,.08);for(let l=0;l<3;l++){const c=3.726+l*.655;r("algodon",.758,.425,c,.653,.198,.648,.068),r("lino",.497,.696,c,.278,.637,.638,.106),l!==1&&za(t,l?"oliva":"tapiz",.746,.701,c,.211,.435,.414,-.104)}s("nogal",.46,.206,2.79,.314,.369,.314),s("travertino",.46,.412,2.79,.543,.095,.543),o(.46,.461,2.79,.43,"helecho"),qs(i.mobiliario.slice(e),[.2,0,4.38],[3.82,0,4.08],0),n("roble",5.785,.383,3.83,.292,.279,1.842);for(const l of[3.235,3.83,4.425])n("roble",5.627,.401,l,.022,.239,.581);for(const l of[3.41,4.25])fr(t,5.936,1.54,l,.71,.948,l<4?"ave":"monstera");n("oliva",5.76,.664,4.14,.192,.034,.267),n("pergamino",5.752,.698,4.12,.187,.026,.24),o(5.745,.664,3.245,.362,"calatea");const a=Ge(i.mobiliario,"Porche");fr(a,2.16,1.578,1.499,1.04,.963,"ave",!0),a.plant(6.512,0,1.112,1.31,"sansevieria","barro"),a.plant(1.053,0,1.128,1.24,"areca","barro"),Ge(i.mobiliario,"Pasillo").plant(8.801,0,5.552,.842,"sansevieria"),Ge(i.mobiliario,"Baño común").plant(5.565,0,9.081,.876,"calatea");for(const[l,c,d,u,h=0]of[[.013,.16,pl-.005,.16],[ml+.005,.16,6.991,.16],[.013,1.489,4.415,1.489],[5.485,1.489,7,1.489],[6.99,.16,6.99,1.489],[.16,1.66,.16,6.741],[.16,6.741,1.224,6.741],[2.096,6.741,3.633,6.741],[3.63,1.66,3.63,5.77],[3.77,1.66,3.77,5.77],[5.93,1.66,5.93,5.09],[3.77,1.66,4.415,1.66],[5.485,1.66,5.93,1.66],[6.07,1.66,6.07,5.03],[6.07,1.66,9.23,1.66],[7.16,5.17,9.226,5.17],[7.16,6.83,9.226,6.83],[6.072,9.44,9.227,9.44],[9.37,1.67,9.37,5.24,.15],[9.37,6.82,9.37,9.44,.15],[10.56,9.44,12.19,9.44,.15],[12.19,5.48,12.19,9.44,.15],[-.01,1.5,-.01,6.898]])a.block("arena",(l+d)/2,h,(c+u)/2,d-l||.019,.082,u-c||.019)}function x1(i,e,t,n){for(const h of["mobiliario","electrodomesticos","vegetacion","anclajes"])i[h]=[];const r=h=>e.cambios.find(f=>f.zona===h);_1(i,r("HAB-08")),Vc(i,r("HAB-02"),!0);const s=i.mobiliario.length;o1(i),Vc(i,r("HAB-06"),!1),qs(i.mobiliario.slice(s),[0,.15,0],[0,0,0],0),a1(i),g1(i,n),v1(i),t&&M1(i),p1(i,n);const o=Ge(i.cielos_rasos,"Iluminación");for(const[h,f]of[[1.11,3.2],[2.776,3.2],[1.11,5.53],[2.776,5.53],[4.85,2.853],[4.85,5.513],[4.85,8.18],[6.757,2.79],[8.682,2.79],[6.757,4.556],[8.682,4.556],[7.014,8.18],[8.697,8.18],[10.303,8.608],[11.7,8.608],[10.301,6.421],[11.756,6.421],[10.6,3.25],[11.2,7.86],[1,.74],[3.5,.74],[6,.74],[7.69,6.35]])o.round("luz",h,2.929,f,.14,.02,.14);for(const h of[.264,1.386])o.block("roble",3.5,2.832,h,6.95,.108,.112);for(const h of[.193,1.454])o.block("luz",3.5,2.851,h,6.75,.03,.044);const a=n.vegetacion.find(h=>h.id==="VEG-001"),l=n.escaleras.find(h=>h.id==="ESC-EXT-002"),[c,d]=a.anclaje_xz;Ge(i.anclajes,a.id).round("estudio",c,.95,d,.28,1.9,.28);const u=Ge(i.anclajes,"Ejes P-07");for(const[h,f]of[a.anclaje_xz,[10.1,16.5],l.origen_centro_primer_frente_xyz.filter((_,v)=>v!==1)])u.rod("eje",[10.1,.2,9.6],[h,.2,f],.047)}function M1(i){const{block:e,soft:t,round:n,rod:r,plant:s,vessel:o,patch:a}=Ge(i.mobiliario,"SUITE"),l=i.mobiliario.length;e("travertino",10.01,.151,1.39,1.02,.042,2.51),e("cristal",9.49,.19,.94,.017,2.14,1.63),e("bronce",9.49,.19,1.746,.026,2.15,.024),e("bronce",9.49,2.31,.94,.034,.033,1.64),r("bronce",[10.46,2.33,.78],[10.025,2.33,.78],.034),r("bronce",[10.46,2.33,.78],[10.46,1.11,.78],.032),n("bronce",10.025,2.3,.78,.27,.035,.27),r("bronce",[10.52,1.089,.78],[10.406,1.089,.78],.126),r("bronce",[10.404,1.089,.78],[10.404,1.229,.78],.022),r("bronce",[10.45,1.361,1.031],[10.45,1.954,1.031],.026),r("bronce",[10.45,1.627,1.031],[10.382,1.889,1.031],.046);const c=u=>[10.407-.068*Math.sin(u*Math.PI),1.086+.55*u-.671*Math.sin(u*Math.PI),.78+.25*u];for(let u=0;u<20;u++)r("bronce",c(u/20),c((u+1)/20),.014);for(const u of[1.024,1.344])r("bronce",[9.49,u,1.666],[9.435,u,1.666],.017);r("bronce",[9.435,1.024,1.666],[9.435,1.344,1.666],.021),e("acero",10,.193,.332,.704,.004,.055),e("negro",10,.197,.332,.655,.003,.012),e("arena",9.99,1.122,.13,.62,.41,.018),e("tarea",9.99,1.52,.182,.62,.014,.104);for(let u=0;u<3;u++)n("bronce",9.86+u*.13,1.366,.19,.034,.05,.034);e("travertino",9.99,1.06,.2,.62,.063,.155);for(let u=0;u<3;u++)n(u===1?"nogal":"lino",9.86+u*.13,1.22,.19,.084,.25,.084);for(const u of[8.47,9.15])for(const h of[.47,.72])e("roble",u,h,.366,.672,.24,.46);e("cuarzo",8.81,.965,.36,1.39,.056,.48),o("ceramica",8.81,1.019,.406,.609,.081,.317,[[.39,0],[.492,.79],[.5,.95],[.486,1],[.451,.982],[.398,.34],[.293,.114],[.006,.108]],40),n("acero",8.81,1.031,.406,.043,.009,.043),n("ceramica",9.277,1.114,.369,.084,.183,.084),n("bronce",9.277,1.223,.369,.027,.043,.027),r("bronce",[9.277,1.244,.369],[9.208,1.244,.369],.013),r("bronce",[8.81,1.28,.37],[8.81,1.236,.37],.026),r("bronce",[8.048,1.709,.125],[8.048,1.709,.231],.048),a("oliva",16,9,(u,h)=>[8.048+(u-.5)*(.058+.193*h),1.712-h*(.46+.04*Math.sin(8*u)),.221+.022*Math.sin(18*u+h)]),r("bronce",[8.81,1.01,.21],[8.81,1.28,.21],.028),r("bronce",[8.81,1.28,.21],[8.81,1.28,.37],.028),e("luz",8.81,.455,.36,1.22,.02,.34),s(8.3,1.022,.38,.36,"helecho"),t("ceramica",7.62,.618,.244,.414,.911,.226,.047),n("acero",7.62,1.077,.235,.069,.012,.069),o("ceramica",7.62,.15,.552,.427,.437,.601,[[.34,0],[.35,.21],[.422,.58],[.495,.868],[.5,1],[.005,1]],32),o("ceramica",7.62,.594,.552,.43,.044,.603,[[.472,0],[.499,.44],[.487,.9],[.39,1],[.005,1]],32);for(const u of[7.431,7.808])e("roble",u,1.49,.27,.371,.91,.29);e("travertino",7.996,.15,.142,.033,1.075,.044),e("travertino",7.614,1.202,.162,.793,.033,.078),qs(i.mobiliario.slice(l),[10.53,.15,.12],[.15,0,9.45],2);const d=Ge(i.cielos_rasos,"Luz de baño");for(const u of[.67,1.87,3.04])d.round("tarea",u,2.925,8.22,.132,.024,.132)}const Qu=i=>!i.cubierta_independiente&&i.id!=="PIS-TEND";function eh(i,e,t=!0){const n=structuredClone(i),r=n.niveles[0];for(const[c,d]of[[n.habitaciones,e.zonas_base],[r.aberturas,e.vanos_base]])for(const u of d){const h=c.find(f=>f.id===u.id);if(!h||Object.keys(u).some(f=>JSON.stringify(u[f])!==JSON.stringify(h[f])))throw Error("Revisar referencia de Moderno "+u.id)}for(const[c,d]of Object.entries(Ku(e)))n.materiales[c]={color_hex:d};const o=e.cambios.find(c=>c.zona==="frente").cierre_en_z,a=r.muros.find(c=>c.id==="REJ-C");delete a.patrones,Object.assign(a,{desde:[-1.55,o],hasta:[7.05,o],espesor:.15,normal_interior:[0,1]});for(const c of r.muros)c.y_coronacion_extremos=[3.05,3.05],c.material=c.material_interior="cal",delete c.tramos_acabado_exterior_z;Fg(n.terreno_y_exterior);const l=r.aberturas.find(c=>c.id==="P-10");Object.assign(l,{segmento_xz:[[pl,o],[ml,o]],ancho:1.9,alto:2.35}),r.aberturas.push({id:"V-M",muro:a.id,segmento_xz:[[.54,o],[3.62,o]],ancho:3.08,alto:1.44,y_piso_referencia:0,antepecho:.78,y_inferior:.78,zonas:["HAB-01"]}),r.herreria.paños=[],r.elementos_estructurales=r.elementos_estructurales.filter(c=>c.id==="ESC-01"||c.id.startsWith("POSTE-")&&+c.id.slice(-1)>2);for(const c of r.elementos_estructurales)c.material="roble";for(const c of r.pisos)c.id!=="PIS-05"&&(c.material=["PIS-01","PIS-09"].includes(c.id)?"gres":"porcelana");return Og(n,e,t),vh(n.terreno_y_exterior),r.techos=[...Gg(r,n.terreno_y_exterior),...r.pisos.filter(Qu).map(c=>({id:"LOSA-"+c.id,material:"cal",espesor:.19,vertices:c.limites.map(([d,u])=>[d,3.05,u])}))],qu(n),n}function y1(i,e){for(const{id:n,segmento_xz:[[r,s],[o,a]],alto:l,y_inferior:c,ancho:d}of i.aberturas){let m=function(x,M,b,S,T,C,E){const y=(A,P,L)=>r===o?[f+v+L,c+P,_+A]:[f+A,c+P,_+v+L];Nt(e,n,x,[y(M,b,S),y(T,C,E)])};var t=m;if(["P-06","P-08"].includes(n))continue;const u=n.startsWith("V"),h=n==="P-10",f=Math.min(r,o),_=Math.min(s,a),v=["P-02","P-03","P-04","P-05"].includes(n)?0:["V-05","V-06","V-07","V-08","P-07","P-11"].includes(n)?-.075:.075,p=Ge(e,n),g=u?"bronce":"nogal";for(const x of[0,d-.045])m(g,x,0,-.049,x+.045,l,.049);if(m(g,.045,l-.045,-.049,d-.045,l,.049),u){m(g,.045,0,-.049,d-.045,.045,.049);const x=n==="V-M"?3:d>1?2:1;for(let M=1;M<x;M++)m(g,M*d/x-.018,.045,-.04,M*d/x+.018,l-.045,.04);if(m("cristal",.045,.045,-.006,d-.045,l-.045,.006),(n==="V-M"||n==="V-05"||n==="V-06")&&m("visillo",.045,n==="V-06"?l*.68:.045,n==="V-M"?.052:-.06,d-.045,l-.045,n==="V-M"?.06:-.052),n==="V-06"||n==="V-M"){const M=_+v+(n==="V-M"?.063:-.063),b=c+(n==="V-06"?l*.68:.045),S=n==="V-06"?4:13;for(let T=0;T<S;T++){const C=(c+l-.045-b)/S;p.patch("visillo",5,5,(E,y)=>[f+.044+(d-.088)*E,b+(T+y)*C-.008*Math.sin(Math.PI*E),M+(n==="V-M"?1:-1)*(.008+.02*Math.sin(y*Math.PI))])}}}else{const x=h?2:1;for(let M=0;M<x;M++){const b=.045+(d-.09)*M/x,S=b+(d-.09)/x,T=e.length;m("roble",b+.003,.008,-.032,S-.003,l-.045,.032);for(const C of[-1,1]){const E=(A,P,L)=>r===o?[f+v+C*L,c+P,_+A]:[f+A,c+P,_+v+C*L];if(n==="P-07")for(let A=-.6;A<1.97;A+=.295){const P=Math.max(b+.016,b+.016-A),L=Math.min(S-.016,b+l-.061-A);L>P&&p.rod("nogal",E(P,A+P-b,.032),E(L,A+L-b,.032),.008)}else if(h)for(let A=b+.129;A<S-.022;A+=.129)p.rod("nogal",E(A,.015,.032),E(A,l-.049,.032),.008);const y=M||n==="P-05"?b+.09:S-.09;if(h){for(const A of[.933,1.664])p.rod("bronce",E(y,A,.032),E(y,A,.102),.027);p.rod("bronce",E(y,.846,.102),E(y,1.76,.102),.038)}else n==="P-11"?p.block("bronce",...E(y,.854,.033),.037,.181,.008):(p.rod("bronce",E(y,.98,.031),E(y,.98,.049),.073),p.rod("bronce",E(y,.98,.043),E(y,.98,.098),.028),p.rod("bronce",E(y,.98,.095),E(y+(n==="P-05"?.117:-.117),.98,.095),.024))}for(let C=T;C<e.length;C++)e[C].leaf=M?n+"/right":n}}}}function b1(i,e){const t=e.escaleras,n=i.calle.perfil_xy,r=_l,s=ju,o=b=>gl(n,b),a=b=>o(s)*(b-r)/(s-r),l=(b,S,T,C,E,y,A,P="gres")=>si(t,b,P,[[S,y,C],[T,A,C],[T,A,E],[S,y,E]],-1.28),[c,d]=i.plataformas.cajas;Nt(t,"Descanso","gres",c),Nt(t,"Giro","gres",d);const u=i.escaleras.find(b=>b.id==="ESC-EXT-001"),[,,h]=u.origen_centro_primer_frente_xyz;for(let b=0;b<u.contrahuellas;b++){const S=h+b*u.huella,T=-u.altura*(u.contrahuellas-1-b);l(u.id,yi,Ei,S,S+u.huella,T,T),Nt(t,"Peldaños","luz",[[yi+.06,T-.038,S-.009],[Ei-.06,T-.023,S]])}const f=s-1.35;l("Rampa",r,f,-2,0,0,a(f)),l("Rampa",f,s,-1.45,0,a(f),a(s)),si(t,"Rampa","gres",[[f,o(f),-2],[s,o(s),-2],[s,a(s),-1.45],[f,a(f),-1.45]],-1.28),pt(t,"Rampa","gres",[[f,o(f),-2],[f,a(f),-2],[f,a(f),-1.45]],[1,0,0]),pt(e.terreno,"Jardín","MAT-059",[[s,o(s),-2],[s,o(s),0],[s,0,0]],[-1,0,0]),pt(t,"Zócalo de fachada","arena",[[r,0,0],[s,a(s),0],[s,0,0]],[0,0,-1]);const _=Ge(t,"Pasamanos"),v=Ei+.18,m=f-.065,p=(b,S)=>[b,a(Math.max(r,b))+S,-1.935];_.rod("bronce",p(v,.871),p(r,.871),.045),_.rod("bronce",p(r,.871),p(m,.871),.045);for(const b of[v,r,m])_.rod("bronce",p(b,0),p(b,.877),.036),_.round("bronce",...p(b,.016),.105,.028,.105);const[[g],[x]]=i.terreno.franja_frontal,M=Si([g,x,yi,s,...n.map(([b])=>b).filter(b=>b>g&&b<x)]);for(let b=1;b<M.length;b++){const S=M[b-1],T=M[b],C=(T+S)/2;C>yi&&C<s||pt(e.terreno,"Jardín","MAT-059",[[S,o(S),-2],[T,o(T),-2],[T,0,0],[S,0,0]],[0,1,0])}}function E1(i,e,t=!0){const n=eh(i,e,t),r=n.niveles[0],s=$u(n);s.aberturas=[],y1(r,s.aberturas),s.escaleras=s.escaleras.filter(o=>o.id==="ESC-EXT-002"),s.terreno=s.terreno.filter(o=>o.id!=="Franja frontal"),b1(n.terreno_y_exterior,s),s.cielos_rasos=[];for(const o of r.pisos.filter(Qu)){const[[a,l],,[c,d]]=o.limites;Nt(s.cielos_rasos,"Cielo "+o.id,"cal",[[a,2.94,l],[c,3.045,d]])}return Wg(s),jg(s.cerramientos,n.terreno_y_exterior,r.muros.find(o=>o.id==="REJ-C")),Xg(s.aberturas,r.aberturas.find(o=>o.id==="V-M")),x1(s,e,t,n.terreno_y_exterior),s}class S1 extends Eu{constructor(){super();const e=new oi;e.deleteAttribute("uv");const t=new Ci({side:Ft}),n=new Ci,r=new Bu(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new ct(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new Su(e,n,6),a=new xt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new ct(e,$i(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new ct(e,$i(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const d=new ct(e,$i(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);const u=new ct(e,$i(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const h=new ct(e,$i(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const f=new ct(e,$i(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function $i(i){return new Rf({color:0,emissive:16777215,emissiveIntensity:i})}function A1(i){const t=new Uint8Array(36864);for(let r=0;r<96;r++)for(let s=0;s<96;s++){const o=Math.abs(2*(s+.5)/96-1),a=Math.abs(2*(r+.5)/96-1),l=i==="aplique"?(1-a)**2*Math.exp(-6*(o/(.22+a))**2):i==="linea"?(1-o**12)*(1-a)**2:Math.max(0,1-o**3-a**3)**2;t.set([255,255,255,Math.round(255*l)],4*(r*96+s))}const n=new js(t,96,96);return n.magFilter=n.minFilter=Zt,n.needsUpdate=!0,n}function T1(i,e){const t=new qt,n=new qt,r=new qt,s=new qt,o=new qt,a=new qt;r.add(s,o,a,t,n),i.add(r);const l=new Jr;function c(v,m,p){const g=new Xs({map:A1(v),color:m,transparent:!0,depthWrite:!1,opacity:p,side:Ut});return v!=="apoyo"&&(g.blending=Go),g}const d=c("apoyo",3218704,.37),u=c("aplique",16758865,.54),h=c("linea",16757847,.48);function f(v,m,p,g,x,M,b,S="floor"){const T=new ct(l,m);T.name="Iluminación indirecta",T.position.set(p,g,-x),S==="floor"&&(T.rotation.x=-Math.PI/2),S==="side"&&(T.rotation.y=Math.PI/2),T.scale.set(M,b,1),v.add(T)}for(const[v,m,p,g,x]of[[1.85,.017,2.79,2.134,2.62],[8.19,.002,8.25,2.42,1.967],[11.25,.153,7.83,1.914,1.697],[11.23,.152,5.564,1.766,1.138],[4.397,.023,4.108,1.158,2.702],[7.897,.017,3.27,.966,1.041],[6.428,.003,2.02,.71,.694],[11.818,.152,9.076,.69,.68],[er[0],.038,er[1],3.125,2.671],[tr[0],.049,tr[1],2.451,1.95]])f(s,d,v,m,p,g,x);for(const[v,m]of[[.17,-.003],[3.81,-.003],[6.45,-.003],[11.4,-.078]])f(o,u,v,1.601,m,.852,2.285,"wall");for(const v of Qc)f(t,u,zn+.006,1.49,v,.972,1.936,"side");for(const v of eu)f(t,u,v,1.504,16.918,.995,1.968,"wall");for(const v of tu)f(t,u,Ps,.03,v,1.14,1.228);f(n,d,Or[0],.006,Or[1],2.85,2.425);for(const v of[.238,1.403])f(o,h,3.5,2.937,v,6.978,.394);f(o,h,1.85,1.347,1.656,2.71,.806,"wall");for(const v of[.838,2.862])f(o,u,v,.94,1.772,.687,1.224,"wall");f(o,h,11.346,1.044,5.343,1.604,.829,"wall"),f(a,h,1.873,.004,9.139,1.538,.975);let _=null;if(e.isWebGLRenderer){const v=new Ua(e),m=new S1;_=v.fromScene(m,.04).texture,m.dispose(),v.dispose()}return(v,m,p)=>{i.environment=v?_:null,i.environmentIntensity=m.atardecer?.08:.19,r.visible=v,n.visible=p.vegetacion.visible&&p.terreno.visible,t.visible=m.ambiental&&p.cerramientos.visible,s.visible=p.mobiliario.visible&&p.pisos.visible,o.visible=m.ambiental&&p.muros.visible&&p.mobiliario.visible,a.visible=o.visible&&m.bath}}class $s extends ct{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ht;const n=this,r=t.color!==void 0?new Be(t.color):new Be(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||$s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,d=new Un,u=new D,h=new D,f=new D,_=new tt,v=new D(0,0,-1),m=new et,p=new D,g=new D,x=new et,M=new tt,b=this.camera,S=new ri(s,o,{samples:c,type:pr}),T=new Sn({name:l.name!==void 0?l.name:"unspecified",uniforms:Mu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=S.texture,T.uniforms.color.value=r,T.uniforms.textureMatrix.value=M,this.material=T,this.onBeforeRender=function(C,E,y){if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(y.matrixWorld),_.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(_),p.subVectors(h,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(h),_.extractRotation(y.matrixWorld),v.set(0,0,-1),v.applyMatrix4(_),v.add(f),g.subVectors(h,v),g.reflect(u).negate(),g.add(h),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(_),b.up.reflect(u),b.lookAt(g),b.far=y.far,b.updateMatrixWorld(),b.projectionMatrix.copy(y.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(b.projectionMatrix),M.multiply(b.matrixWorldInverse),M.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(u,h),d.applyMatrix4(b.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const P=b.projectionMatrix;x.x=(Math.sign(m.x)+P.elements[8])/P.elements[0],x.y=(Math.sign(m.y)+P.elements[9])/P.elements[5],x.z=-1,x.w=(1+P.elements[10])/P.elements[14],m.multiplyScalar(2/m.dot(x)),P.elements[2]=m.x,P.elements[6]=m.y,P.elements[10]=m.z+1-a,P.elements[14]=m.w,n.visible=!1;const L=C.getRenderTarget(),N=C.xr.enabled,z=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(S),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(E,b),C.xr.enabled=N,C.shadowMap.autoUpdate=z,C.setRenderTarget(L);const F=y.viewport;F!==void 0&&C.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()}}}$s.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Hc(i,e,t){const n=i/2,r=e/2,s=new Lu;return s.moveTo(-n+t,-r),s.lineTo(n-t,-r),s.quadraticCurveTo(n,-r,n,-r+t),s.lineTo(n,r-t),s.quadraticCurveTo(n,r,n-t,r),s.lineTo(-n+t,r),s.quadraticCurveTo(-n,r,-n,r-t),s.lineTo(-n,-r+t),s.quadraticCurveTo(-n,-r,-n+t,-r),new ll(s)}function w1(i,e){const t=new ct(Hc(1.306,.983,.145),e.tarea),n=Hc(1.26,.938,.122),r=new ct(n,e.espejo),s=new $s(n,{textureWidth:640,textureHeight:480,multisample:0,color:12368567});s.getRenderTarget().texture.type=pn;for(const[o,a]of[t,r,s].entries())a.position.set(1.87,1.65,-9.411+.004*o),a.name="Espejo del baño",i.add(a);return(o,a)=>{const{x:l,y:c,z:d}=o.position,u=l>0&&l<3.7&&d<-4.2&&d>-9.403&&c<3;t.visible=a,s.visible=a&&u,r.visible=a&&!u}}function C1(i){const e=structuredClone(i),t=e.niveles[0],n=9.3,r=2.45,s=l=>$t(r+.1,3.05,(l-n)/(12.35-n)),o=l=>$t(3,r,(l-6)/(n-6)),a=l=>$t(3.14,3,(l-3.7)/(6-3.7));for(const l of t.techos){const c={"CUB-004":s,"CUB-006":o,"CUB-007":a}[l.id];if(c)for(const d of l.vertices)l.id==="CUB-004"&&d[0]===n&&(d[0]-=.07),l.id==="CUB-004"&&d[2]>9.6&&(d[2]=9.84),d[1]=c(d[0])}for(const l of t.muros){const c={"MEX-03":a,"MEX-04":a,"MEX-05":o,"MEX-06":s,"MEX-07":s,"MEX-08":s,"MEX-09":o,"MIN-04":()=>o(6+l.espesor/2),"MIN-05":o,"MIN-06":o,"MIN-07":()=>r}[l.id];if(!c)continue;const d=l.desde[0];l.y_coronacion_extremos=[c(d),c(l.hasta[0])],d===l.hasta[0]&&(l.pendiente_transversal=c(d+1)-c(d))}t.elementos_estructurales=t.elementos_estructurales.filter(l=>l.id!=="REM-01");for(const l of t.elementos_estructurales){if(!l.id.startsWith("PERFIL-"))continue;const[c,d]=l.seccion;for(const u of l.eje_xyz)u[1]=s(u[0]-c/2)-d/2;l.eje_xyz[0][2]+=.02,l.eje_xyz[1][2]-=.02}for(const l of t.cielos_rasos)["HAB-04","HAB-06"].includes(l.zona)&&(l.y=r-.04);return e}function R1(i,e){const t=i.habitaciones.find(s=>s.id===e.zona),n=Et(t.limites),r=n.map(s=>s.slice());for(const s of i.niveles[0].muros){if(s.patrones)continue;const o=s.desde[0]===s.hasta[0]?0:1,a=n[o].indexOf(s.desde[o]),[l,c]=Et([s.desde,s.hasta])[1-o];if(a<0||c<=n[1-o][0]||l>=n[1-o][1])continue;const d=a?-1:1;s.normal_interior&&s.normal_interior[o]!==d||(r[o][a]=n[o][a]+d*s.espesor*(s.normal_interior?1:.5))}return r}function P1(i){const e=[];for(const t of i.niveles[0].cielos_rasos){const[[n,r],[s,o]]=R1(i,t),[a,l]=t.modulo_xz,{y:c,espesor:d,ancho_perfil:u,perfil:h,id:f}=t,_=h?u/2:0,v=(m,p,g)=>(m==null?void 0:m[0])===p&&m[1]===g;for(let m=0;n+m*a<r-1e-6;m++){const p=n+m*a,g=Math.min(p+a,r);h&&Nt(e,f,h,[[p-_,c-d,s],[p+_,c+d,o]]);for(let x=0;s+x*l<o-1e-6;x++){const M=s+x*l,b=Math.min(M+l,o);if(g-p<=2*_||b-M<=2*_||(h&&Nt(e,f,h,[[p+_,c-d,M-_],[g-_,c+d,M+_]]),t.huecos_actuales.some(C=>v(C,m,x))))continue;const S=v(t.inclinado_actual,m,x)?u:0,T=[[p+_,c+d,M+_],[g-_,c+d,M+_],[g-_,c+d-S,b-_],[p+_,c+d-S,b-_]];si(e,f,t.material,T,T.map(C=>C[1]-d))}}}return e}function I1(i){const e=i.vegetacion.find(a=>a.id==="VEG-005"),[t,n]=e.anclaje_xz,r=i.terreno.y_patio,s=ai(5),o=[];for(let a=0;a<320;a++){const l=2*Math.PI*s(),c=Math.sqrt(s())*e.diametro/2,d=t+c*Math.cos(l),u=n+c*Math.sin(l);for(let h=0;h<4;h++){const f=e.altura*(.35+.65*s()),_=l+h*1.57,v=Math.cos(_)*f*.08,m=Math.sin(_)*f*.08,p=[...rn(d-v,r,u-m),...rn(d+v,r,u+m),...rn(d-5*m,r+f,u+5*v)];o.push({id:e.id,mat:e.materiales[a%e.materiales.length],xyz:p})}}return o}const D1=new oi().toNonIndexed(),L1=new D(0,1,0),Zn=(i,e,t)=>new D(...rn(i,e,t));function Kn(i,e,t,n,r,s,o=s){const a=r.clone().sub(n),l=new D(s,a.length(),o),c=new Vn().setFromUnitVectors(L1,a.normalize()),d=new tt().compose(n.clone().lerp(r,.5),c,l),u=D1.attributes.position;for(let h=0;h<u.count;h+=3){const f=[];for(let _=h;_<h+3;_++)f.push(...new D().fromBufferAttribute(u,_).applyMatrix4(d).toArray());i.push({id:e,mat:t,xyz:f})}}function U1(i,e){var d;const t=[],n=i.herreria,r=n.marco;function s(u,h,f,_,v,m=[],p=!1){const[[g,x],[M,b]]=h,S=Math.hypot(M-g,b-x),T=(A,P)=>Zn($t(g,M,A/S),f+P,$t(x,b,A/S)),C=A=>$t(..._,A/S),E=(A,P,L,N,z)=>Kn(t,u,v,T(A,P),T(L,N),z);E(0,r/2,S,r/2,r),E(0,_[0]-r/2,S,_[1]-r/2,r);for(const A of[r/2,S-r/2])E(A,r,A,C(A)-r,r);if(m.includes(4)){const[A,P]=n.patrones.find(z=>z.id==="ORN-004").reticula,L=S/A,N=_[0]/P;for(let z=0;z<A;z++)for(let F=0;F<P;F++)z&&E(z*L,F*N,z*L,(F+1)*N,n.barrote),F&&E(z*L,F*N,(z+1)*L,F*N,n.barrote),E(z*L,F*N,(z+1)*L,(F+1)*N,n.diametro_ornamento),E(z*L,(F+1)*N,(z+1)*L,F*N,n.diametro_ornamento);return}const y=Math.round(S/n.separacion_ejes);for(let A=1;A<y;A++){const P=A*S/y;E(P,r,P,C(P)-r,n.barrote)}if(!p)for(const A of m){const P=n.patrones.find(N=>N.id==="ORN-00"+A);if(!(P!=null&&P.paso))continue;const L=Math.max(1,Math.floor(S/P.paso));for(let N=0;N<L;N++){const z=S/2+(N-(L-1)/2)*P.paso,F=P.centro_y_rel;for(const X of[-1,1]){if(A===2){const ae=z+X*P.ancho/2;E(z,F-P.alto/2,ae,F,n.diametro_ornamento),E(ae,F,z,F+P.alto/2,n.diametro_ornamento)}const G=A===1?P.alto/2:n.marco,ee=A===1?F:F+X*P.alto/2;let te=[z,ee];for(let ae=1;ae<=16;ae++){const Ie=ae/16,q=G*(1-.82*Ie),J=[z+X*(G-q*Math.cos(8*Ie)),ee+X*q*Math.sin(8*Ie)];E(...te,...J,n.diametro_ornamento),te=J}}}}}for(const u of n.paños)s(u.id,[u.desde,u.hasta],0,u.alturas,n.material,u.ornamentos);const o=(u,h)=>{const f=t.length;h();for(let _=f;_<t.length;_++)t[_].leaf=u},a=i.aberturas.find(u=>u.id==="P-10"),l=i.muros.find(u=>u.id===a.muro),c=[l.desde,...a.segmento_xz,l.hasta];for(let u=0;u<3;u++){const h=()=>s(u===1?a.id:l.id,[c[u],c[u+1]],l.y_base,l.y_coronacion_extremos,l.material,[1,2]);u===1?o(a.id,h):h()}for(const u of i.aberturas){const{id:h,segmento_xz:f,ancho:_,alto:v,y_inferior:m}=u,[[p,g],[x,M]]=f,b=(p+x)/2,S=(g+M)/2,T=i.muros.find(A=>A.id===u.muro),[C,E]=T.normal_interior??[0,0],y=(A,P=0)=>Zn(b+C*P,A,S+E*P);if(u.protector&&(s(h,f,m,[v,v],u.material,((d=u.detalle)==null?void 0:d.patron)==="ORN-004"?[4]:[],!0),u.vidrio===!0)){const A=T.espesor/2,P=u.detalle.vidrio,L=e[P].espesor;Kn(t,h,P,y(m+r,A),y(m+v-r,A),p===x?L:_-2*r,p===x?_-2*r:L)}if(h==="P-07"){o(h,()=>s(h,f,m,[v,v],u.reja));for(const X of[p+r/2,x-r/2])Kn(t,h,u.material,Zn(X,m,g+E*T.espesor/2),Zn(X,m+v,g+E*T.espesor/2),r);Kn(t,h,u.material,y(m+v-r,T.espesor/2),y(m+v,T.espesor/2),_-2*r,r);const{centro_xyz:A,normal_xz:P,inclinacion_grados:L}=u.actual,N=Zn(...A),z=L*Math.PI/180,F=Zn(-P[0]*Math.sin(z),Math.cos(z),-P[1]*Math.sin(z));Kn(t,h,u.hoja,N.clone().addScaledVector(F,-v/2),N.clone().addScaledVector(F,v/2),r,_)}if(["P-01","P-03","P-04","P-05"].includes(h)){const A=T.espesor/2,P=u.material,L=u.marco??u.material;for(const[N,z]of f){const F=$t(N,b,r/_)+C*A,X=$t(z,S,r/_)+E*A;Kn(t,h,L,Zn(F,m,X),Zn(F,m+v,X),r)}Kn(t,h,L,y(m+v-r,A),y(m+v,A),_-2*r,r),o(h,()=>Kn(t,h,P,y(m,A),y(m+v-r,A),_-2*r,r))}}return t}function N1(i){const{position:e,normal:t}=i.attributes,n=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const s=Math.abs(t.getY(r))>.707,o=!s&&Math.abs(t.getX(r))>Math.abs(t.getZ(r));n[2*r]=o?-e.getZ(r):e.getX(r),n[2*r+1]=s?-e.getZ(r):e.getY(r)}i.setAttribute("uv",new Ze(n,2))}function F1(i,e,t){const n=ai(411);i.strokeStyle="rgba(35,25,20,.48)",i.lineWidth=.002*e/t;for(let r=0;r<7;r++){let s=n()*e,o=n()*e,a=n()*2*Math.PI;i.beginPath(),i.moveTo(s,o);for(let l=0;l<34;l++)a+=(n()-.5)*1.5,s+=Math.cos(a)*6,o+=Math.sin(a)*6,i.lineTo(s,o);i.stroke()}}function O1(i,e,t=4){const n=new Map;return(r,s,o=!1,a=!1)=>{o&&!s&&(r="MAT-059");const l=i[r],c=s&&!/MAT-(010|020|021|030|045|049|050|051|055|059)$/.test(r),d=[r,c,o,a].join("/");if(n.has(d))return n.get(d);const u={name:r,roughness:l.rugosidad,metalness:l.metalicidad};if(l.transmision){const S=new Cf({...u,color:l.color_hex,transmission:l.transmision,ior:l.ior,thickness:l.espesor});return n.set(d,S),S}const{size:h,meters:f,data:_,height:v}=i1(r,i,c,o&&c?e.pesos_actual:null,a),m=document.createElement("canvas");m.width=m.height=h;const p=m.getContext("2d");p.putImageData(new ImageData(_,h,h),0,0),c&&r==="MAT-004"&&F1(p,h,f);const g=new Zd(m);g.flipY=!1,g.colorSpace=Vt;const x=new js(v,h,h,Ws);for(const S of[g,x])S.wrapS=S.wrapT=zr,S.repeat.set(1/f,1/f),S.generateMipmaps=!0,S.magFilter=Zt,S.minFilter=On,S.anisotropy=t,S.needsUpdate=!0;const M=o?.04:/MAT-(005|006|007|013|055)/.test(r)?.026:.009,b=new Ci({...u,map:g,bumpMap:x,bumpScale:M});return n.set(d,b),b}}function z1(i,e,t,n){e.shadowMap.enabled=!0,e.shadowMap.type=ru;const r=new Nf(16774110,2.15);r.target.position.copy(t),r.position.copy(t).addScaledVector({x:-.65,y:1.2,z:.8},n),r.castShadow=!0,r.shadow.mapSize.set(2048,2048);const s=n*.75;Object.assign(r.shadow.camera,{left:-s,right:s,bottom:-s,top:s,near:.1,far:n*3}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.012,r.shadow.bias=-12e-5;const o=new Df(15988991,16772052,1.75);i.add(r,r.target,o);const a=[[2.22,2.64,-.51,16761211],[4.95,2.62,-.49,16761211],[10.9,2.35,3.1,16774103],[11.26,2.36,7.84,16764816],[8.37,2.27,3.27,16774103],[7.63,2.39,8.14,16766884],[1.87,2.33,8.36,16770493],[2.4,2.17,15.66,16760435],[-1.923,1.95,3.29,16765602],[7.35,2.26,15.994,16763265],[1.4,2.39,4.21,16772053],[4.92,2.56,3.78,16768943]].map(([l,c,d,u])=>{const h=new Bu(u,0,3.5,2);return h.position.set(l,c,-d),i.add(h),h});return function(c,d){const u=d.atardecer;r.intensity=u?.38:2.15,r.color.setHex(u?16758138:16774110),o.intensity=c?u?.51:1.29:u?.68:1.75,a.forEach((h,f)=>{const _=c&&(f!==6||d.bath)&&(f===2||f===4||f===6?d.tareas:d.ambiental);h.visible=_,h.intensity=_?u?3.28:1.755:0})}}function B1(){const i=[],e=new Set;function t(s,o){const[a,l]=o.split("/"),c=s.geometry;c.computeBoundingBox();const d=s.userData.mode==="moderno",[u,h,f]={"P-10":d?l==="right"?[ml-.045,.075,1]:[pl+.045,.075,-1]:[1.675,0,-1],"P-01":d?[4.465,1.575,1]:[1.64,1.575,1],"P-02":[3.7,5.825,1],"P-03":[4.34,6.9,1],"P-04":[6.39,d?5.1:5.78,-1],"P-05":[7.11,6.9,-1],"P-07":[9.69,d?9.525:9.6,1],"P-11":[1.23,6.825,0]}[a],_=new D(u,0,-h);c.translate(-u,0,h),s.position.copy(_),s.userData.door=a,i.push({mesh:s,pivot:_,turn:f,id:a,t:0})}function n(s,o){o?e.add(s):e.delete(s)}function r(s,o){let a=!1;for(const l of i){const c=Number(e.has(l.id));if(l.t===c)continue;l.t+=Math.sign(c-l.t)*Math.min(Math.abs(c-l.t),o?1:s/.38);const d=l.t*l.t*(3-2*l.t);l.turn?l.mesh.rotation.y=l.turn*d*Math.PI/2:l.mesh.position.x=l.pivot.x-.88*d,a=!0}return a}return{register:t,set:n,tick:r,isOpen:s=>e.has(s)}}function Gc(i,e,t,n,r=!1){const s=new At;s.setAttribute("position",new Ze(t,3)),s.setAttribute("color",new Ze(n,3)),s.computeVertexNormals();const o=r?Ci:Xs,a=new ct(s,new o({vertexColors:!0,side:Ut}));a.name=e,a.receiveShadow=r,i.add(a)}function k1(i){const e=new qt;i.add(e);const t=new ct(new cl(1,48,24),new Sn({side:Ut,depthWrite:!1,uniforms:{dusk:{value:0}},vertexShader:`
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
      }`}));t.frustumCulled=!1,t.renderOrder=-10,t.name="Cielo",i.add(t),i.fog=new nl(14873852,24,140);const n=ai(52);for(const a of[0,1]){const l=[],c=[],u=[];for(let h=0;h<240;h++){const f=h*2*Math.PI/240,_=f+a*1.71,v=12+7*a+4.5*Math.sin(4*_)+3.2*Math.cos(7*_)+1.8*Math.sin(12*_)+.77*Math.sin(29*_)+n()*1.15,m=[];for(let p=0;p<=6;p++){const g=p/6,x=32+g*29+a*32+n()*2.6;m.push([6+x*Math.cos(f),-2+(v+2)*g+(1-g)*n()*2,-5+x*Math.sin(f)])}u.push(m)}for(let h=0;h<240;h++)for(let f=0;f<6;f++){const _=u[h],v=u[(h+1)%240],m=new Be(a?"#568097":"#477c6b").multiplyScalar(.84+.18*n()+.13*Math.cos(h*.46));for(const p of[_[f],_[f+1],v[f+1],v[f+1],v[f],_[f]])l.push(...p),c.push(...m.clone().lerp(new Be("#98aea3"),Math.max(0,p[1]/55)).toArray())}Gc(e,"Sierra "+a,l,c)}const r=[],s=[];function o(a,l,c,d,u,h,f){const _=new Be(f);for(const[v,m,p]of[[a,c,u],[l,c,u],[l,d,h],[a,c,u],[l,d,h],[a,d,h]])r.push(v,p,-m),s.push(..._.toArray())}o(-74,84,-67,75,-1.44,-1.44,"#94ad70"),o(-53,-4,-7,-2,-1.25,-1.25,"#686e71"),o(17,60,-7,-2,.08,.08,"#686e71"),o(-9,-4,-2,52,-1.25,-1.25,"#616972");for(const a of[-9.37,-4])o(a,a+.37,-2,52,-1.219,-1.219,"#c1baab");for(let a=0;a<50;a+=4)o(-6.54,-6.46,a,a+1.85,-1.238,-1.238,"#ffe5a1");return o(-3.63,-1.9,-2,17,-1.15,.005,"#86a15b"),o(-1.9,15.85,17.01,42,-.01,-1.32,"#8fae68"),o(15.86,45,-1,32,-.1,-1.37,"#88a662"),Gc(e,"Carretera lateral",r,s,!0),{group:e,update(a){t.material.uniforms.dusk.value=Number(a),i.fog.color.set(a?16104339:14873852)}}}function V1(){const i=new Di(1,1,1,48,20,!0),e=i.attributes.position,t=[];for(let n=0;n<e.count;n++){const r=e.getY(n)+.5,s=Math.atan2(e.getZ(n),e.getX(n)),o=s+.12*Math.sin(5*r+s),a=.076*Math.sin(8*o)+.037*Math.cos(16*o),l=.82+.88*Math.exp(-12*r)+.13*Math.pow(r,6)+a;e.setXYZ(n,Math.cos(s)*l+.196*Math.sin(5*r),r-.5,Math.sin(s)*l+.117*Math.sin(8*r));const c=.74+a*2+.11*Math.sin(21*o);t.push(c,c,c)}return i.setAttribute("color",new Ze(t,3)),i.computeVertexNormals(),i}function th(i,e=!1){const t=new qt,n=ai(124),r=new Map,s=new Di(.74,1,1,10),o=s.attributes.position;for(let m=0;m<o.count;m++){const p=1+.066*Math.sin(7*o.getX(m)+3*o.getZ(m));o.setXYZ(m,o.getX(m)*p,o.getY(m),o.getZ(m)*p)}s.computeVertexNormals();const a=new At;if(e){const m=[],p=[];for(let g=0;g<=3;g++){const x=g/3,M=.01+.847*Math.sin(Math.PI*x)**.76;if(m.push(-M,2*x-1,-.39*x*x,0,2*x-1,.186*M-.39*x*x,M,2*x-1,-.39*x*x),g<3)for(let b=3*g;b<3*g+2;b++)p.push(b,b+1,b+3,b+3,b+1,b+4)}a.setAttribute("position",new Ze(m,3)),a.setIndex(p)}else a.setAttribute("position",new Ze([0,-1,0,-1,.12,0,0,.11,.32,1,.12,0,0,1,-.24],3)),a.setIndex([0,2,1,0,3,2,1,2,4,2,3,4]);a.computeVertexNormals();const l=new xt,c=new D(0,1,0);function d(m,p,g,x,M,b){l.position.set(x[0],x[1],-x[2]),l.scale.set(...M),b?l.quaternion.setFromUnitVectors(c,b):l.rotation.set(n()*.8,n()*Math.PI,n()*.7),l.updateMatrix(),r.has(m)||r.set(m,[]),r.get(m).push({name:p,matrix:l.matrix.clone(),color:new Be(g).multiplyScalar(.74+n()*.38)})}function u(m,p,g,x="#76543b"){const M=new D(p[0]-m[0],p[1]-m[1],m[2]-p[2]);d(s,"Ramas",x,m.map((b,S)=>(b+p[S])/2),[g,M.length(),g],M.normalize())}const h=m=>i.vegetacion.find(p=>p.id===m).anclaje_xz,[f,_]=h("VEG-001"),v=[f-.14,2.23,_+.06];e?d(V1(),"Tronco","#836345",[f-.072,1.122,_+.028],[.399,2.335,.383],new D(-.064,1,-.026).normalize()):u([f,0,_],v,.31);for(let m=0;m<10;m++){const p=m*2.4,g=Math.cos(p),x=Math.sin(p);if(e){const b=.694+.314*n();u([f,.237,_],[f+b*g,-.156,_+b*x],.145,"#675039")}else u([f,.19,_],[f+.8*g,.02,_+.8*x],.092);const M=[f+g*.92,2.82+n(),_+x*.92];e?u([f-.138,1.536+n()*.633,_+.052],M,.132+.045*n(),"#664930"):u(v,M,.146);for(let b=0;b<4;b++){const S=p+(n()-.5)*1.24,T=.91+n()*2.185,C=[f+Math.cos(S)*T,6.53-T*.936+n()*.83,_+Math.sin(S)*T],E=M.map((y,A)=>(y+C[A])*.5+(n()-.5)*.44);u(M,E,.08),u(E,C,.059);for(let y=0;y<7;y++){const A=S+y*2.3999,P=[C[0]+Math.cos(A)*.645,C[1]+n()*.91-.26,C[2]+Math.sin(A)*.645];u(C,P,.024);for(let L=0;L<5;L++){const N=A+L*2.4,z=[P[0]+Math.cos(N)*.414,P[1]+n()*.644-.194,P[2]+Math.sin(N)*.414];u(P,z,.0095);for(let F=0;F<8;F++){const X=N+F*2.4,G=n()-.34,ee=Math.sqrt(1-G*G),te=new D(ee*Math.cos(X),G,ee*Math.sin(X)),ae=[z[0]+.118*te.x,z[1]+.118*G,z[2]-.118*te.z];d(a,"Follaje",G>.42?"#87a443":F%2?"#43672a":"#648434",ae,e?[.081,.157+.063*n(),.081]:[.086,.187,.082],te)}}}}}if(!e){const m=new ks(1,1),[p,g]=h("VEG-002");for(let M=0;M<6;M++){const b=p+Math.cos(M*2.4)*.21,S=g+Math.sin(M*2.4)*.21,T=M===0?2.4:.55+n()*1.55;u([p,0,g],[b,.47,S],.079,"#527039"),u([b,.43,S],[b,T,S],.083,"#63884b"),d(m,"Cactus","#83a452",[b,T,S],[.063,.084,.063])}const x=new ks(1,0);for(const M of["VEG-004","VEG-006"]){const[b,S]=h(M);for(let T=0;T<32;T++)d(x,"Arbustos","#669147",[b+n()-.5,(M==="VEG-004"?.85:0)+n()*.35,S+n()-.5],[.19,.16,.16])}}if(i.vegetacion.some(m=>m.id==="VEG-007")){const[m,p]=h("VEG-007");u([m,0,p],[m-.13,.59,p],.26)}for(const[m,p]of r){const g=new Su(m,new Ci({roughness:.9,side:Ut,vertexColors:!!m.attributes.color}),p.length);g.name=m===s?e?"Troncos":"Troncos y cactus":m.attributes.color?"Mamón":"Follaje",p.forEach(({matrix:x,color:M},b)=>{g.setMatrixAt(b,x),g.setColorAt(b,M)}),g.castShadow=g.receiveShadow=!0,t.add(g)}return t}const Wc={type:"change"},Ml={type:"start"},nh={type:"end"},ws=new el,Xc=new Un,H1=Math.cos(70*Dr.DEG2RAD),gt=new D,Bt=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bo=1e-6;class G1 extends zf{constructor(e,t=null){super(e,t),this.state=st.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:nr.ROTATE,MIDDLE:nr.DOLLY,RIGHT:nr.PAN},this.touches={ONE:Ki.ROTATE,TWO:Ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Vn,this._lastTargetPosition=new D,this._quat=new Vn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new dc,this._sphericalDelta=new dc,this._scale=1,this._panOffset=new D,this._rotateStart=new le,this._rotateEnd=new le,this._rotateDelta=new le,this._panStart=new le,this._panEnd=new le,this._panDelta=new le,this._dollyStart=new le,this._dollyEnd=new le,this._dollyDelta=new le,this._dollyDirection=new D,this._mouse=new le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=X1.bind(this),this._onPointerDown=W1.bind(this),this._onPointerUp=j1.bind(this),this._onContextMenu=Q1.bind(this),this._onMouseWheel=$1.bind(this),this._onKeyDown=Z1.bind(this),this._onTouchStart=K1.bind(this),this._onTouchMove=J1.bind(this),this._onMouseDown=Y1.bind(this),this._onMouseMove=q1.bind(this),this._interceptControlDown=ev.bind(this),this._interceptControlUp=tv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Wc),this.update(),this.state=st.NONE}update(e=null){const t=this.object.position;gt.copy(t).sub(this.target),gt.applyQuaternion(this._quat),this._spherical.setFromVector3(gt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Bt:n>Math.PI&&(n-=Bt),r<-Math.PI?r+=Bt:r>Math.PI&&(r-=Bt),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(gt.setFromSpherical(this._spherical),gt.applyQuaternion(this._quatInverse),t.copy(this.target).add(gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=gt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ws.origin.copy(this.object.position),ws.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ws.direction))<H1?this.object.lookAt(this.target):(Xc.setFromNormalAndCoplanarPoint(this.object.up,this.target),ws.intersectPlane(Xc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Bo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bo||this._lastTargetPosition.distanceToSquared(this.target)>Bo?(this.dispatchEvent(Wc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Bt/60*this.autoRotateSpeed*e:Bt/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){gt.setFromMatrixColumn(t,0),gt.multiplyScalar(-e),this._panOffset.add(gt)}_panUp(e,t){this.screenSpacePanning===!0?gt.setFromMatrixColumn(t,1):(gt.setFromMatrixColumn(t,0),gt.crossVectors(this.object.up,gt)),gt.multiplyScalar(e),this._panOffset.add(gt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;gt.copy(r).sub(this.target);let s=gt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Bt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Bt*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Bt*this._rotateDelta.x/t.clientHeight),this._rotateUp(Bt*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new le,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function W1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function X1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function j1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nh),this.state=st.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Y1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case nr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=st.DOLLY;break;case nr.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}break;case nr.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Ml)}function q1(i){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function $1(i){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(i.preventDefault(),this.dispatchEvent(Ml),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(nh))}function Z1(i){this.enabled!==!1&&this._handleKeyDown(i)}function K1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=st.TOUCH_ROTATE;break;case Ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case Ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=st.TOUCH_DOLLY_PAN;break;case Ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Ml)}function J1(i){switch(this._trackPointer(i),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=st.NONE}}function Q1(i){this.enabled!==!1&&i.preventDefault()}function ev(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.20.0
 * @author George Michael Brower
 * @license MIT
 */class En{constructor(e,t,n,r,s="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(s),this.domElement.classList.add("controller"),this.domElement.classList.add(r),this.$name=document.createElement("div"),this.$name.classList.add("name"),En.nextNameID=En.nextNameID||0,this.$name.id=`lil-gui-name-${++En.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class nv extends En{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function ka(i){let e,t;return(e=i.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}const iv={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:ka,toHexString:ka},Zr={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},rv={isPrimitive:!1,match:i=>Array.isArray(i),fromHexString(i,e,t=1){const n=Zr.fromHexString(i);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(n&255)/255*t},toHexString([i,e,t],n=1){n=255/n;const r=i*n<<16^e*n<<8^t*n<<0;return Zr.toHexString(r)}},sv={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,e,t=1){const n=Zr.fromHexString(i);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(n&255)/255*t},toHexString({r:i,g:e,b:t},n=1){n=255/n;const r=i*n<<16^e*n<<8^t*n<<0;return Zr.toHexString(r)}},ov=[iv,Zr,rv,sv];function av(i){return ov.find(e=>e.match(i))}class lv extends En{constructor(e,t,n,r){super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=av(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const s=ka(this.$text.value);s&&this._setValueFromHexString(s)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class ko extends En{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",r=>{r.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class cv extends En{constructor(e,t,n,r,s,o){super(e,t,n,"number"),this._initInput(),this.min(r),this.max(s);const a=o!==void 0;this.step(a?o:this._getImplicitStep(),a),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const t=()=>{let g=parseFloat(this.$input.value);isNaN(g)||(this._stepExplicit&&(g=this._snap(g)),this.setValue(this._clamp(g)))},n=g=>{const x=parseFloat(this.$input.value);isNaN(x)||(this._snapClampSetValue(x+g),this.$input.value=this.getValue())},r=g=>{g.key==="Enter"&&this.$input.blur(),g.code==="ArrowUp"&&(g.preventDefault(),n(this._step*this._arrowKeyMultiplier(g))),g.code==="ArrowDown"&&(g.preventDefault(),n(this._step*this._arrowKeyMultiplier(g)*-1))},s=g=>{this._inputFocused&&(g.preventDefault(),n(this._step*this._normalizeMouseWheel(g)))};let o=!1,a,l,c,d,u;const h=5,f=g=>{a=g.clientX,l=c=g.clientY,o=!0,d=this.getValue(),u=0,window.addEventListener("mousemove",_),window.addEventListener("mouseup",v)},_=g=>{if(o){const x=g.clientX-a,M=g.clientY-l;Math.abs(M)>h?(g.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(x)>h&&v()}if(!o){const x=g.clientY-c;u-=x*this._step*this._arrowKeyMultiplier(g),d+u>this._max?u=this._max-d:d+u<this._min&&(u=this._min-d),this._snapClampSetValue(d+u)}c=g.clientY},v=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",_),window.removeEventListener("mouseup",v)},m=()=>{this._inputFocused=!0},p=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",r),this.$input.addEventListener("wheel",s,{passive:!1}),this.$input.addEventListener("mousedown",f),this.$input.addEventListener("focus",m),this.$input.addEventListener("blur",p)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=(p,g,x,M,b)=>(p-g)/(x-g)*(b-M)+M,t=p=>{const g=this.$slider.getBoundingClientRect();let x=e(p,g.left,g.right,this._min,this._max);this._snapClampSetValue(x)},n=p=>{this._setDraggingStyle(!0),t(p.clientX),window.addEventListener("mousemove",r),window.addEventListener("mouseup",s)},r=p=>{t(p.clientX)},s=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",r),window.removeEventListener("mouseup",s)};let o=!1,a,l;const c=p=>{p.preventDefault(),this._setDraggingStyle(!0),t(p.touches[0].clientX),o=!1},d=p=>{p.touches.length>1||(this._hasScrollBar?(a=p.touches[0].clientX,l=p.touches[0].clientY,o=!0):c(p),window.addEventListener("touchmove",u,{passive:!1}),window.addEventListener("touchend",h))},u=p=>{if(o){const g=p.touches[0].clientX-a,x=p.touches[0].clientY-l;Math.abs(g)>Math.abs(x)?c(p):(window.removeEventListener("touchmove",u),window.removeEventListener("touchend",h))}else p.preventDefault(),t(p.touches[0].clientX)},h=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",u),window.removeEventListener("touchend",h)},f=this._callOnFinishChange.bind(this),_=400;let v;const m=p=>{if(Math.abs(p.deltaX)<Math.abs(p.deltaY)&&this._hasScrollBar)return;p.preventDefault();const x=this._normalizeMouseWheel(p)*this._step;this._snapClampSetValue(this.getValue()+x),this.$input.value=this.getValue(),clearTimeout(v),v=setTimeout(f,_)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",d,{passive:!1}),this.$slider.addEventListener("wheel",m,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class uv extends En{constructor(e,t,n,r){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{const n=document.createElement("option");n.textContent=t,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}}class hv extends En{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",r=>{r.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var dv=`.lil-gui {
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
}`;function fv(i){const e=document.createElement("style");e.innerHTML=i;const t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}let jc=!1;class Hs{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:s="Controls",closeFolders:o=!1,injectStyles:a=!0,touchStyles:l=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(s),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),l&&this.domElement.classList.add("allow-touch-styles"),!jc&&a&&(fv(dv),jc=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty("--width",r+"px"),this._closeFolders=o}add(e,t,n,r,s){if(Object(n)===n)return new uv(this,e,t,n);const o=e[t];switch(typeof o){case"number":return new cv(this,e,t,n,r,s);case"boolean":return new nv(this,e,t);case"string":return new hv(this,e,t);case"function":return new ko(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,o)}addColor(e,t,n=1){return new lv(this,e,t,n)}addFolder(e){const t=new Hs({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof ko||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof ko)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const n=s=>{s.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=r+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}function pv(i,e,t,n,r,s){const o=new G1(i,e);o.enableDamping=!0,o.dampingFactor=.1,o.minDistance=.12,o.maxDistance=120,o.maxPolarAngle=Math.PI-.01;const a=E=>document.getElementById(E),l={view:"general"},c=new Hs({title:"Capas",width:205}),d={cubiertas:"Cubiertas",cielos_rasos:"Cielos rasos",aberturas:"Puertas y rejas",vegetacion:"Vegetación",muros:"Muros",estructura:"Estructura",pisos:"Pisos",escaleras:"Escaleras",cerramientos:"Cerramientos",terreno:"Terreno y calle"},u=()=>window.dispatchEvent(new Event("layers"));let h,f;for(const[E,y]of Object.entries(d)){const A=c.add(t[E],"visible").name(y).onChange(u);E==="cubiertas"&&(h=A),E==="cielos_rasos"&&(f=A)}const _=c.add(t.instalaciones,"visible").name("Instalaciones").onChange(u),v=c.addFolder("Moderno");for(const[E,y]of Object.entries({mobiliario:"Mobiliario",electrodomesticos:"Electrodomésticos",anclajes:"Guías del patio"}))v.add(t[E],"visible").name(y).listen().onChange(u);v.add(s,"bath").name("Baño privado").listen().onChange(u),v.add(s,"piso",["120 × 120","120 × 240"]).name("Piso · cm").onChange(u);for(const[E,y]of[["ambiental","Luz ambiental"],["tareas","Luz de trabajo"],["atardecer","Atardecer"]])v.add(s,E).name(y).listen().onChange(u);v.add({frontal(){t.anclajes.visible=!0,v.controllers.forEach(E=>E.updateDisplay()),T("frontal")}},"frontal").name("Vista desde P-07");const m=()=>{_.show(document.body.dataset.scene==="actual"),v.show(document.body.dataset.scene==="moderno")};window.addEventListener("layers",m),m(),c.close();const p=new Hs({container:a("views"),title:"Cámaras"}),g={"Vista general":"general",Planta:"planta","Acceso desde la calle":"acceso","P-07 · Hacia el patio":"frontal"};let x=n[document.body.dataset.scene];function M(){const E={...g};for(const y of x)E[y.id+" · "+y.name]=y.id;return E}const b=p.add(l,"view",M()).name("Cámara").onChange(T);b.domElement.querySelector("select").setAttribute("aria-label","Cámara"),window.addEventListener("layers",()=>{const E=n[document.body.dataset.scene];E!==x&&(x=E,b.options(M()),o.enabled&&l.view.startsWith("CAM-")&&T(l.view))});let S=null;function T(E){l.view=E,b.updateDisplay();const y=E==="planta";y&&S===null&&(S=[t.cubiertas.visible,t.cielos_rasos.visible]),y?(h.setValue(!1),f.setValue(!1)):S!==null&&(h.setValue(S[0]),f.setValue(S[1]),S=null),a("home").classList.toggle("active",E==="general"),a("plan").classList.toggle("active",y),o.enableDamping=!1,o.update();const A=E==="acceso"?{eye:[4.8,1.35,Math.max(8.6,14/i.aspect)],target:[4.8,1.18,0],fov:55}:E==="frontal"?{eye:[10.1,1.75,-9.61],target:[10.1,1.45,-14],fov:62}:x.find(P=>P.id===E);if(A)i.near=.025,i.far=200,i.fov=document.body.dataset.scene==="moderno"?Math.min(86,A.fov+10):A.fov,i.position.fromArray(A.eye),o.target.fromArray(A.target);else{const P=r.getSize(new D);r.getCenter(o.target),i.fov=y?12:42;const L=Math.max(P.x/i.aspect,P.z)/2/Math.tan(i.fov*Math.PI/360),N=y?new D(0,1,1e-4):new D(-.52,.86,1);i.position.copy(o.target).addScaledVector(N.normalize(),L*(y?1.34:1.55)),o.maxDistance=Math.max(120,L*2),i.near=y?.2:.05,i.far=o.maxDistance+P.length()*2}i.updateProjectionMatrix(),o.update(),o.enableDamping=!0,u()}function C(E){const y=x.findIndex(P=>P.id===l.view),A=y===-1&&E<0?0:y;T(x[(A+E+x.length)%x.length].id)}return a("home").onclick=()=>T("general"),a("plan").onclick=()=>T("planta"),a("reset").onclick=()=>T(l.view),a("prev").onclick=()=>C(-1),a("next").onclick=()=>C(1),window.addEventListener("keydown",E=>{!o.enabled||document.querySelector("dialog[open]")||E.target.matches("select,input")||E.metaKey||E.ctrlKey||E.altKey||(E.key==="ArrowRight"&&C(1),E.key==="ArrowLeft"&&C(-1),E.key==="Home"&&T("general"),E.key.toLowerCase()==="r"&&T(l.view))}),o.enabled=!1,{orbit:o,start(){o.enabled=!0,T(l.view)},stop(){S!==null&&(h.setValue(S[0]),f.setValue(S[1]),S=null),o.enabled=!1,c.close()},resize(){l.view.startsWith("CAM-")||T(l.view)}}}function Yc(i,e=!0){const t={};function n(v,m,p,g,x=[],M){t[v]={id:v,name:m,pos:p,look:g,images:x,feature:M,edges:{}}}function r(v,m,p,g,x,M){t[v].edges[m]={to:p,door:x,via:M},t[p].edges[g]={to:v,door:x,via:[...M].reverse()}}function s(v,m,p,g,...x){r(v,m,p,"s",g,x)}const o=["fachada-A"],a=["porche-interior"],l=["corredor"],c=["principal-suite","principal-armario"],d=["cocina-trabajo","cocina-comedor"],u=i?Ct:2.2;n("street","Fachada",i?[Ct,.84,-7.4]:[2.2,.69,-6.6],i?[Ct,1.24,0]:[3.9,1.24,0],o,"day"),n("steps","Entrada",i?[Ct,1.112,-1.61]:[2.2,1.19,-1.37],[u,1.24,.4],o),n("porch","Porche",i?[Ct,1.58,.79]:[2.05,1.57,.79],i?[-.48,1.37,.927]:[2.05,1.48,2.6],a,"day");const h=i?["patio-jardin"]:[];n("gallery","Corredor",i?[-.378,1.47,1.115]:[-.51,1.57,1.16],i?[-.881,1.172,5.895]:[-.7,1.36,5.67],l,"day"),n("hammocks","Lateral izquierdo",[-.5,1.57,4.42],[-1.08,1.14,6.6],l),n("garden","Jardín lateral",i?[-.943,1.503,8.062]:[-.48,1.57,8.05],i?[-2.41,1.598,10.21]:[4.85,1.3,13.5],h,"tree"),n("porchEnd","Fondo del porche",[6.23,i?1.58:1.57,.76],i?[1.2,1.37,.87]:[9.1,1.37,.75],a),n("living","Sala",i?[5.253,1.58,2.58]:[2.05,1.58,3.19],i?[4.318,1.05,4.368]:[1.3,1.28,6.4],[],"day"),n("livingEnd","Fondo de la sala",i?[5.123,1.58,5.607]:[2.63,1.58,6.34],i?[4.344,1.25,3.65]:[4.82,1.38,6.34]),n("hall","Distribuidor",[4.66,1.58,6.34],[7.7,1.48,6.34]),i?n("office","Oficina",[6.86,1.58,4.55],[8.73,1.19,3.18],[],"task"):n("spare","Espacio sin uso",[4.84,1.58,3.87],[4.65,1.24,1.5]),n("common","Baño común",[4.66,i?1.58:1.73,7.94],[5.1,i?1.31:1.46,9.6]),n("passage","Pasillo",[6.75,i?1.58:1.73,6.34],[10,1.53,6.34]),n("guest","Huéspedes",i?[6.806,1.58,7.776]:[6.83,1.73,7.29],i?[7.966,1.071,8.521]:[8.36,1.12,8.53],["huespedes"],"day"),n("guestWindow","Ventana de huéspedes",[6.89,i?1.58:1.73,8.94],[7.65,i?1.44:1.59,9.63],["huespedes"],"shade"),n("master","Dormitorio principal",i?[2.42,1.58,5.95]:[6.75,1.73,4.74],i?[1.747,1.022,2.495]:[8.22,1.07,3.32],c,"tv"),n("closet","Armario",i?[1.25,1.58,4.43]:[6.76,1.73,2.14],i?[3.34,1.33,4.69]:[7.98,1.39,5.38],[...c].reverse(),"day"),n("kitchen","Cocina",[9.98,1.73,6.33],i?[11.316,1.406,3.22]:[11.44,1.25,4.12],d,"appliances"),n("counter","Zona de trabajo",[9.98,1.73,4.12],i?[11.82,1.45,3.36]:[11.49,1.33,2.42],d,"task"),n("dining","Comedor",i?[9.901,1.73,6.758]:[10.01,1.73,7.29],i?[10.985,1.253,8.367]:[11.27,1,7.91],[...d].reverse(),"day"),n("backDoor","Salida de cocina",[10.1,1.73,8.66],[10.1,1.42,11],[...d].reverse()),n("patio","Patio posterior",[10.1,1.58,10.55],i?[er[0],1.25,13.55]:[7.4,1.79,15],h,"tree"),n("tree","Mamón",i?[5.92,1.58,gn]:[6.89,1.58,11.77],i?[Or[0],2.08,Or[1]]:[5.2,2.69,13.5],h,"tree"),n("terrace","Escalera exterior",[11.94,1.58,12.9],[14.25,1.12,12.9]),n("upper","Terraza alta",[14.98,2.43,12.9],[7.8,1.52,10],[],"day"),n("road","Calle lateral",[-5.2,.36,-4.38],[-6.45,.78,6],o,"day"),s("street","a","road",null,[-2,.46,-5.3]),s("street","w","steps",null,[u,i?.8:.66,-2.03]),s("steps","w","porch","P-10",[u,1.58,-.38],[u,1.58,.36]),s("porch","a","gallery",null,[-.51,1.57,.79]),s("gallery","w","hammocks"),s("hammocks","w","garden",null,...i?[[-.943,1.54,7.137]]:[]),s("porch","d","porchEnd"),s("porch","w","living","P-01",...i?[[Ct,1.58,1.91]]:[]),s("living","w","livingEnd"),s("livingEnd","w","hall"),i?(s("hall","a","common","P-03"),s("hall","w","passage"),s("passage","w","kitchen",null,[9.12,1.58,6.34],[9.45,1.73,6.34]),s("livingEnd","a","master","P-02",[4.39,1.58,6.23],[2.82,1.58,6.23]),s("passage","d","office","P-04")):(s("hall","a","common","P-03",[4.66,1.58,6.73],[4.66,1.73,7.08]),s("hall","w","passage",null,[5.81,1.58,6.34],[6.14,1.73,6.34]),s("passage","w","kitchen"),s("hall","d","spare"),s("passage","d","master","P-04")),s("passage","a","guest","P-05"),s("guest","w","guestWindow"),s("master","w","closet"),s("kitchen","d","counter"),s("kitchen","w","dining"),s("dining","w","backDoor");const f=[[10.1,1.73,9.43],[10.1,1.58,9.82]];if(s("backDoor","w","patio","P-07",...f),s("patio","a","tree",null,...i?[[10.1,1.58,gn]]:[]),s("patio","d","terrace"),s("terrace","w","upper",null,[12.99,1.58,12.9],[14.35,2.43,12.9]),i){n("outdoor","Comedor exterior",[3.742,1.562,12.212],[er[0]-.319,1.121,er[1]],h,"day");const[v,m]=Bn;n("grill","Parrillera",[1.03,1.55,m+.28],[v,1.655,m],h,"grill"),n("basket","Sillón colgante",[7.555,1.491,12.261],[tr[0],1.17,tr[1]],h,"day"),n("stones","Sendero del jardín",[Rr,1.528,gn-2*Ho],[v,1.66,m+.74],h,"day"),n("porchGarden","Jardín del porche",[-.462,1.487,.86],[-2.342,.834,1.548],l,"day"),s("gallery","a","porchGarden"),s("garden","w","stones",null,[-.943,1.539,9.945],[Rr,1.53,9.945]),n("rearGallery","Corredor posterior",[1.92,1.56,10.98],[10.1,1.3,10.68],h,"day"),n("rearKitchen","Corredor junto a la cocina",[9.05,1.56,10.98],[11.35,1.41,10.15],h,"day"),s("stones","d","rearGallery"),s("rearGallery","w","rearKitchen"),r("kitchen","a","rearKitchen","w","P-07",[t.dining.pos,t.backDoor.pos,...f,t.patio.pos]),s("stones","w","grill",null,[Rr,1.54,gn+Ho]),s("patio","w","basket",null,[10.1,1.58,gn],[tr[0],1.58,gn]),s("tree","a","outdoor",null,[3.742,1.58,gn]),n("cookout","Cocina exterior",[-.69,1.56,m+.49],[v,1.15,m+.18],h,"grill"),s("outdoor","a","cookout",null,[1.118,1.58,12.585])}return i&&e&&(n("bathEntry","Acceso al baño",[1.66,1.58,6.13],[1.84,1.38,9.35],["bano-privado"]),n("suite","Baño privado",[1.66,1.58,7.322],[1.856,1.184,9.39],["bano-privado"],"task"),s("master","d","bathEntry"),s("bathEntry","w","suite","P-11")),i?(n("drying","Tendederos",[7.46,1.58,1.08],[10.3,1.29,.5],[],"day"),n("rightSide","Lateral derecho",[12.9,1.58,6.1],[12.8,1.21,.62],[],"day"),s("terrace","d","rightSide",null,[12.9,1.58,10.4]),s("rightSide","w","drying",null,[12.9,1.58,1.08])):(n("frontYard","Patio frontal",[9.82,1.57,.83],[7.05,1.28,.74],a),s("porchEnd","w","frontYard")),[["steps","street"],["porch","gallery"],["living","garden"],["passage","common"],["master",t.suite?"suite":"closet"],["guest","guestWindow"],["kitchen","counter"],["dining",t.outdoor?"outdoor":"backDoor"],["patio",t.grill?"grill":"upper"]].forEach(([v,m],p)=>{t[v].shortcut=String(p+1),t[m].shortcut="Shift+"+(p+1)}),t}function mv({key:i,code:e,shiftKey:t}){var r;const n=((r=/^Digit([1-9])$/.exec(e))==null?void 0:r[1])??i;return/^[1-9]$/.test(n)?t?"Shift+"+n:n:null}const Cs={"patio-jardin":"Patio y jardín · referencia","fachada-A":"Fachada con rampa · referencia anterior","porche-interior":"Interior del porche · referencia anterior",corredor:"Corredor y hamacas","principal-suite":"Dormitorio principal · referencia anterior","principal-armario":"Armario del dormitorio · referencia anterior","bano-privado":"Baño privado · referencia anterior",huespedes:"Dormitorio de huéspedes","cocina-trabajo":"Cocina · zona de trabajo","cocina-comedor":"Cocina · comedor de cuatro plazas"},_v={"P-01":"sala","P-02":"dormitorio principal","P-03":"baño común","P-04":"principal","P-05":"huéspedes","P-07":"patio","P-10":"entrada","P-11":"baño privado"};function gv(i,e,t=!0){if(!t)return e<1?82:i==="street"?60:70;if(["garden","gallery","stones"].includes(i))return Va(72+Math.max(0,1.6-e)*20);const n=["suite","guest","master","office","living","dining","steps","bathEntry"].includes(i);return Va((i==="street"?69:n?82:77)+Math.max(0,1.5-e)*13)}function Va(i){return Math.min(86,Math.max(32,i))}function vv(i,e){const t=i.slice(1).map((r,s)=>Math.hypot(...r.map((o,a)=>o-i[s][a])));let n=e*t.reduce((r,s)=>r+s,0);for(let r=0;r<t.length;r++){if(n<=t[r])return i[r].map((s,o)=>s+(i[r+1][o]-s)*n/t[r]);n-=t[r]}return i.at(-1)}const Ue=i=>document.getElementById(i),Vo=i=>[...document.querySelectorAll(i)],Rs=Dr.clamp,ih=i=>"./renders/"+i+".png",qc={a:"Izquierda",s:"Volver",w:"Avanzar",d:"Derecha"};function xv(i){const e=Ue("gallery"),t=Ue("picture-list"),n=Object.keys(Cs);for(const a of n)t.add(new Option(Cs[a],a));let r=[],s=0;function o(a){s=(a+r.length)%r.length;const l=r[s];t.value=l,Ue("picture").src=ih(l),Ue("picture").alt=Cs[l],Ue("caption").textContent=Cs[l]+" · "+(s+1)+" / "+r.length}Ue("render").onclick=()=>{const{images:a,name:l}=i();r=[...a,...n.filter(c=>!a.includes(c))],Ue("missing").hidden=a.length>0,Ue("missing").textContent=l+" todavía no tiene un render aprobado. Puedes consultar los otros espacios.",Ue("picture-title").textContent=a.length?"Diseño · "+l:"Galería del proyecto",o(0),e.showModal()},t.onchange=()=>o(r.indexOf(t.value)),Ue("earlier").onclick=()=>o(s-1),Ue("later").onclick=()=>o(s+1),e.addEventListener("keydown",a=>{a.target!==t&&(a.key==="ArrowLeft"&&o(s-1),a.key==="ArrowRight"&&o(s+1))}),e.onclose=()=>Ue("picture").removeAttribute("src")}function Mv({camera:i,canvas:e,options:t,doors:n,layers:r,navigation:s,invalidate:o}){let a=!0,l=Yc(!0,t.bath),c="street",d=null,u=0,h=0,f=70,_=!1,v=!0;const m=()=>l[c],p=()=>Ue("reduce").checked;Ue("reduce").checked=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const g=q=>{Ue("announcement").textContent=q};function x(q){const[J,ce,k]=q.pos,[W,ne,ve]=q.look;return[Math.atan2(W-J,ve-k),Math.atan2(ne-ce,Math.hypot(W-J,ve-k))]}function M(){h=Rs(h,-1.42,1.42),i.rotation.set(h,-u,0,"YXZ"),i.near=.02,i.far=245,i.fov=f,i.updateProjectionMatrix(),i.updateMatrixWorld(),o()}function b(q){d&&(d.zoomed=!0),_=!0,f=Va(f+q),M()}function S(q){return gv(q,i.aspect,a)}function T([q,J,ce]){i.position.set(q,J,-ce)}function C(){const q=m();[u,h]=x(q),_=!1,f=S(c),M()}function E(q){d=null,c=q,T(m().pos),C(),ee(),g("Estás en "+m().name)}function y(q){if(!v||d)return;const J=m().edges[q];if(!J)return;const ce=J.door&&!n.isOpen(J.door)?.4:0;if(J.door&&n.set(J.door,!0),J.to==="bathEntry"&&n.set("P-11",!0),p())return n.tick(1,!0),E(J.to);_=!1;const k=l[J.to],W=[m().pos,...J.via,k.pos],ne=W.slice(1).reduce((De,de,Ee)=>De+Math.hypot(...de.map((Me,$e)=>Me-W[Ee][$e])),0),[ve,fe]=x(k),Ve=Math.atan2(k.pos[0]-m().pos[0],k.pos[2]-m().pos[2]),nt=(De,de)=>Math.atan2(Math.sin(De-de),Math.cos(De-de)),U=q==="s"?0:nt(Ve,u);d={points:W,to:J.to,elapsed:-ce,duration:Rs(ne/1.75,.83,2.85),yaw:u,pitch:h,turn:U,dy:nt(ve,u+U),dp:fe-h,manual:!1,fov:f},Ue("travel").querySelector("span").textContent=k.name,Ue("travel").querySelector("progress").value=0,ee(),g("Hacia "+k.name)}function A(q){if(!d)return;const J=d;J.elapsed+=q;const ce=Rs(J.elapsed/J.duration,0,1),k=ce*ce*(3-2*ce);T(vv(J.points,k)),J.manual||(u=J.yaw+J.turn*Dr.smoothstep(ce,0,.42)+J.dy*Dr.smoothstep(ce,.43,1),h=J.pitch+J.dp*k),J.zoomed||(f=Dr.lerp(J.fov,S(J.to),k)),Ue("travel").querySelector("progress").value=ce,M(),ce>=1&&(c=J.to,d=null,ee(),g("Estás en "+m().name))}function P(q,J){d&&(d.manual=!0),u+=q,h+=J,M()}const L=()=>window.dispatchEvent(new Event("layers")),N=q=>a&&q==="P-04"?"oficina":_v[q];function z(q){n.set(q,!n.isOpen(q)),g("Puerta de "+N(q)+(n.isOpen(q)?" abierta":" cerrada")),G()}function F(){const q={day:[t,"atardecer","Atardecer","Volver al día"],task:[t,"tareas","Encender luz","Apagar luz"],appliances:[r.electrodomesticos,"visible","Ver equipos","Ocultar equipos"],tv:[t,"tv","Encender TV","Apagar TV"],shade:[t,"shade","Bajar persiana","Subir persiana"],grill:[t,"grill","Encender parrillera","Apagar parrillera"],tree:[r.anclajes,"visible","Mostrar guías","Ocultar guías"]},J=m().feature;return!a&&J!=="day"?q.day:q[J]}function X(){return Object.values(m().edges).map(q=>q.door).filter(Boolean)}function G(){const q=Ue("actions"),J=q.contains(document.activeElement)?document.activeElement.dataset.control:null;q.replaceChildren();const ce=(W,ne,ve)=>{const fe=document.createElement("button");fe.dataset.control=W,fe.textContent=ne,fe.onclick=ve,q.append(fe),J===W&&fe.focus({preventScroll:!0})};if(r.aberturas.visible)for(const W of X())ce(W,(n.isOpen(W)?"Cerrar · ":"Abrir · ")+N(W),()=>z(W));const k=F();if(k){const[W,ne,ve,fe]=k;ce(ne,W[ne]?fe:ve,()=>{W[ne]=!W[ne],L(),G(),g(W[ne]?ve:fe)})}}function ee(){const q=m();Ue("location").textContent=q.name,Ue("places").setAttribute("aria-label","Elegir destino. Ahora en "+q.name),Ue("travel").hidden=!d,Ue("directions").hidden=Ue("actions").hidden=!!d,Ue("center").disabled=!!d;for(const ce of Vo("[data-step]")){const k=ce.dataset.step,W=q.edges[k];if(ce.hidden=!W,!W)continue;const ne=l[W.to].name;ce.querySelector("span").textContent=ne,ce.setAttribute("aria-label",qc[k]+" · "+ne)}const J=q.images[0];Ue("thumb").hidden=!J,J&&(Ue("thumb").src=ih(J)),Ue("render").querySelector("span").textContent=J?"Ver render":"Galería",G()}for(const q of Vo("[data-step]"))q.onclick=()=>y(q.dataset.step);for(const q of Vo("[data-close]"))q.onclick=()=>q.closest("dialog").close();Ue("skip").onclick=()=>{d&&(n.tick(1,!0),E(d.to))},Ue("places").onclick=()=>{const q=Ue("destinations");q.replaceChildren();for(const J of Object.values(l)){const ce=document.createElement("button");if(ce.textContent=J.name,J.shortcut){const k=document.createElement("kbd");k.textContent=J.shortcut.replace("Shift+","⇧ "),k.setAttribute("aria-hidden","true"),ce.setAttribute("aria-keyshortcuts",J.shortcut),ce.append(k)}J===m()&&ce.setAttribute("aria-current","location"),ce.onclick=()=>{Ue("map").close(),E(J.id)},q.append(ce)}Ue("map").showModal()},Ue("help").onclick=()=>{Ue("annex").checked=t.bath,Ue("evening").checked=t.atardecer,Ue("suite-control").hidden=!a,Ue("guide").showModal()},Ue("annex").onchange=()=>{t.bath=Ue("annex").checked,L()},Ue("evening").onchange=()=>{t.atardecer=Ue("evening").checked,L(),G()},Ue("reduce").onchange=()=>{d&&p()&&E(d.to)},Ue("center").onclick=()=>{d||C()},Ue("zoom-in").onclick=()=>b(-7),Ue("zoom-out").onclick=()=>b(7),Ue("switch").onclick=()=>{v=!v,document.body.classList.toggle("overview",!v),Ue("switch").querySelector("span").textContent=v?"Maqueta":"Recorrido",v?(s.stop(),E(c)):(d=null,s.start())},xv(m);const te=new Map;let ae=0;const Ie=()=>{const[q,J]=te.values();return Math.hypot(q.x-J.x,q.y-J.y)};e.addEventListener("pointerdown",q=>{!v||q.button!==0||(e.setPointerCapture(q.pointerId),te.set(q.pointerId,{x:q.clientX,y:q.clientY}),ae=te.size>1?100:0)}),e.addEventListener("pointermove",q=>{const J=te.get(q.pointerId);if(!J||!v)return;const ce=te.size===2?Ie():0,k=q.clientX-J.x,W=q.clientY-J.y;ae+=Math.hypot(k,W),J.x=q.clientX,J.y=q.clientY,ce?b((ce-Ie())*.16):te.size===1&&P(-k*f*61e-6,W*f*61e-6)}),e.addEventListener("pointerup",q=>{var W,ne;if(!te.delete(q.pointerId)||d||!v||ae>7)return;const J=new Of;J.setFromCamera(new le(2*q.clientX/innerWidth-1,1-2*q.clientY/innerHeight),i);const ce=[];for(const ve of Object.values(r))ve.traverseVisible(fe=>{fe.isMesh&&ce.push(fe)});const k=(W=J.intersectObjects(ce,!1)[0])==null?void 0:W.object;if(k!=null&&k.userData.door&&X().includes(k.userData.door))z(k.userData.door);else if(["Televisor","V-06","Equipos","Brasas"].includes(k==null?void 0:k.name)){const ve={Televisor:"tv","V-06":"shade",Equipos:"visible",Brasas:"grill"}[k.name];(ne=Ue("actions").querySelector('[data-control="'+ve+'"]'))==null||ne.click()}});for(const q of["pointercancel","lostpointercapture"])e.addEventListener(q,J=>te.delete(J.pointerId));return e.addEventListener("wheel",q=>{v&&(q.preventDefault(),b(Rs(q.deltaY*.045,-9,9)))},{passive:!1}),window.addEventListener("keydown",q=>{var k,W;if(!v||q.defaultPrevented||q.isComposing||q.ctrlKey||q.altKey||q.metaKey||document.querySelector("dialog[open]:not(#map)")||q.target.isContentEditable||(W=(k=q.target).matches)!=null&&W.call(k,"select,input,textarea"))return;const J=mv(q);if(J){if(q.repeat)return;const ne=Object.values(l).find(ve=>ve.shortcut===J);if(!ne)return;q.preventDefault(),Ue("map").open&&Ue("map").close(),E(ne.id);return}if(Ue("map").open)return;const ce=q.key.toLowerCase();if(Object.hasOwn(qc,ce))q.repeat||y(ce);else if(ce==="arrowleft")P(-.1,0);else if(ce==="arrowright")P(.1,0);else if(ce==="arrowup")P(0,.09);else if(ce==="arrowdown")P(0,-.09);else if(ce==="+"||ce==="=")b(-5);else if(ce==="-")b(5);else if(ce==="r"&&!d)C();else if(ce==="home")E("street");else return;q.preventDefault()}),E(c),{active:()=>v,tick:A,reduced:p,resize(){!d&&!_&&(f=S(c)),M()},changeMode(q,J){const ce=a!==q;a=q;const k=Yc(a,J);for(;!k[c];)c=l[c].edges.s.to;l=k,v&&(d||m().pos.some((W,ne)=>Math.abs(W-[i.position.x,i.position.y,-i.position.z][ne])>.001)?E(c):(ce&&!_&&(f=S(c),M()),ee()))}}}const sn=new Eu,Ai=new Ht(55,1,.025,250),Hn=new yg({canvas:document.querySelector("canvas"),antialias:!0}),Ri=dr.terreno_y_exterior,yv=O1(dr.materiales,Ri.terreno,Math.min(4,Hn.capabilities.getMaxAnisotropy())),nn={},rh=new Gn,Qn=s1(fl),bv=T1(sn,Hn),Ev=w1(sn,Qn),Yt={atardecer:!1,ambiental:!0,tareas:!0,piso:"120 × 120",bath:!0,tv:!1,shade:!0},yl=B1(),$c=new Set;let bl="moderno",Ha,sr=!0,bn;function sh(i,e,t){if(!nn[i]){const r=new qt;r.name=i,r.visible=i!=="anclajes",sn.add(r),nn[i]=r}const n=new Map;for(const{id:r,mat:s,xyz:o,leaf:a,normals:l}of e){if(t==="actual"&&i==="muros"&&r==="REJ-C")continue;const c=s==="MAT-017"&&(o[5]-o[2])*(o[6]-o[0])-(o[3]-o[0])*(o[8]-o[2])<0,d=[r,s,c,a].join("/");n.has(d)||n.set(d,{id:r,mat:s,reverse:c,leaf:a,positions:[],smooth:[]});const u=n.get(d);l&&u.smooth.push([u.positions.length,l]),u.positions.push(...o)}for(const{id:r,mat:s,reverse:o,leaf:a,positions:l,smooth:c}of n.values()){const d=new At;d.setAttribute("position",new Ze(l,3)),d.computeVertexNormals(),N1(d);for(const[_,v]of c)d.attributes.normal.array.set(v,_);const u=i==="terreno"&&s in Ri.terreno.pesos_actual,h=Qn[s]??yv(s,t==="actual",u,o);i==="vegetacion"&&t==="actual"&&(h.side=Ut);const f=new ct(d,h);f.castShadow=i!=="terreno"&&!h.transparent&&!h.transmission,f.receiveShadow=!0,f.name=r,f.userData={mat:s,mode:t==="actual"?"actual":"moderno",variant:t},a&&yl.register(f,a),nn[i].add(f)}}function oh(i){if($c.has(i))return;let e;if(i==="actual"){const t=C1(dr);e=$u(t),e.aberturas=U1(t.niveles[0],t.materiales),e.cielos_rasos=P1(t),e.vegetacion=I1(Ri),e.instalaciones=[];for(const n of Ri.instalaciones){const r=Ge(e.instalaciones,n.id);for(let s=1;s<n.recorrido_xyz.length;s++)r.rod(n.material,n.recorrido_xyz[s-1],n.recorrido_xyz[s],n.diametro)}}else e=E1(dr,fl,i==="suite");for(const[t,n]of Object.entries(e))sh(t,n,i);$c.add(i)}oh("suite");sh("instalaciones",[],"actual");for(const i of["pisos","muros","cubiertas"])rh.expandByObject(nn[i]);const Zc=new Gn().setFromObject(sn),Sv=z1(sn,Hn,Zc.getCenter(new D),Zc.getSize(new D).length()),Kc=k1(sn),ah=th({...Ri,vegetacion:nu(Ri.vegetacion)},!0);let Tr;sn.add(ah);const lh=Qn.negro.clone();lh.emissive.setHex(5414337);function Av(){const i=bl==="moderno",e=i?Yt.bath?"suite":"paso":"actual",t=Ha!==e;Ha=e,oh(e);for(const n of Object.values(nn))for(const r of n.children)r.visible=r.userData.variant===e,r.visible&&(r.name==="Televisor"&&(r.material=Yt.tv?lh:Qn.negro),r.name==="V-06"&&r.userData.mat==="visillo"&&(r.visible=Yt.shade));!i&&!Tr&&(Tr=th(Ri),sn.add(Tr)),ah.visible=i&&nn.vegetacion.visible,Tr&&(Tr.visible=!i&&nn.vegetacion.visible),Kc.group.visible=nn.terreno.visible,Kc.update(Yt.atardecer),Qn.porcelana.map.repeat.y=1/(Yt.piso==="120 × 240"?2.4:1.2),Qn.carbon.emissive.setHex(Yt.grill?16731656:0),Qn.luz.emissiveIntensity=Yt.ambiental?1.2:0,Qn.tarea.emissiveIntensity=Yt.tareas?1.1:0,Sv(i,Yt),bv(i,Yt,nn),t&&(bn==null||bn.changeMode(i,Yt.bath)),sr=!0}function ch(i){bl=i,document.body.dataset.scene=i;for(const e of document.querySelectorAll("[data-mode]"))e.tagName==="BUTTON"&&e.setAttribute("aria-pressed",String(e.dataset.mode===i));window.dispatchEvent(new Event("layers"))}for(const i of document.querySelectorAll("button[data-mode]"))i.onclick=()=>ch(i.dataset.mode);window.addEventListener("layers",Av);ch(bl);function uh(){Hn.setPixelRatio(Math.min(devicePixelRatio,2)),Hn.setSize(innerWidth,innerHeight,!1),Ai.aspect=innerWidth/innerHeight,Ai.updateProjectionMatrix(),sr=!0}uh();const Tv={actual:Bc(dr),moderno:Bc(eh(dr,fl))},Zs=pv(Ai,Hn.domElement,nn,Tv,rh,Yt),hh=()=>{sr=!0};bn=Mv({camera:Ai,canvas:Hn.domElement,options:Yt,doors:yl,layers:nn,navigation:Zs,invalidate:hh});window.addEventListener("resize",()=>{uh(),bn.active()?bn.resize():Zs.resize()});Zs.orbit.addEventListener("change",hh);let Jc=0;Hn.setAnimationLoop(i=>{const e=Math.min(.08,Math.max(0,(i-Jc)/1e3));Jc=i,yl.tick(e,bn.reduced())&&(sr=!0),bn.active()?bn.tick(e):Zs.orbit.update(),sr&&(sn.fog.near=bn.active()?24:Math.max(24,Ai.position.length()+12),sn.fog.far=sn.fog.near+116,Ev(Ai,Ha==="suite"&&nn.mobiliario.visible),Hn.render(sn,Ai),sr=!1)});
