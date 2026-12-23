(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Sc=-1.55,wn=Sc-1,ji=[5.2,15.52],yr=[2.46,14.39],ki=[7.56,14.62],Hn=.32,Vn=7.169+8*.548,Ec=[1.18,3.51,5.73,8.38,11.2,14.54],Ac=[-1.65,3.33,6.31,8.94,11.56,13.56],Tc=[7.68,9.36,11.04,12.72];function wc(i){return i.filter(e=>e.id!=="VEG-007").map(e=>e.id==="VEG-001"?{...e,anclaje_xz:[...ji]}:e)}function ku(i){const{terreno:e,cerramientos:t}=i;i.vegetacion=wc(i.vegetacion);const n=t.find(o=>o.id==="CER-002"),r=wn-n.espesor/2,s=r-n.espesor/2;n.desde[0]=n.hasta[0]=r;for(const o of t)["CER-003","CER-008"].includes(o.id)&&(o.desde[0]=r),["CER-001","CER-002","CER-003","CER-006","CER-008"].includes(o.id)&&(o.material_interior=o.material_exterior="arena"),["CER-004","CER-005","CER-007"].includes(o.id)&&(o.material_interior="travertino");for(const o of["franja_frontal","franja_lateral_izquierda","retorno_izquierdo","patio_posterior"]){const a=e[o];a[0][0]=a[3][0]=s}}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xa="180",Vi={ROTATE:0,DOLLY:1,PAN:2},zi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Vu=0,el=1,Hu=2,Cc=1,Rc=2,En=3,$n=0,Dt=1,It=2,Yn=0,Hi=1,yo=2,tl=3,nl=4,Gu=5,li=100,Wu=101,Xu=102,ju=103,Yu=104,qu=200,$u=201,Zu=202,Ku=203,bo=204,So=205,Ju=206,Qu=207,eh=208,th=209,nh=210,ih=211,rh=212,sh=213,oh=214,Eo=0,Ao=1,To=2,Yi=3,wo=4,Co=5,Ro=6,Po=7,Ma=0,ah=1,lh=2,qn=0,ch=1,uh=2,hh=3,dh=4,fh=5,ph=6,mh=7,Pc=300,qi=301,$i=302,Io=303,Do=304,Ss=306,br=1e3,ui=1001,Lo=1002,Xt=1003,_h=1004,zr=1005,Wt=1006,Ls=1007,Cn=1008,ln=1009,Ic=1010,Dc=1011,Sr=1012,ya=1013,fi=1014,dn=1015,er=1016,ba=1017,Sa=1018,Er=1020,Lc=35902,Uc=35899,Nc=1021,Fc=1022,on=1023,Ar=1026,Tr=1027,Es=1028,Ea=1029,Oc=1030,Aa=1031,Ta=1033,ds=33776,fs=33777,ps=33778,ms=33779,Uo=35840,No=35841,Fo=35842,Oo=35843,zo=36196,Bo=37492,ko=37496,Vo=37808,Ho=37809,Go=37810,Wo=37811,Xo=37812,jo=37813,Yo=37814,qo=37815,$o=37816,Zo=37817,Ko=37818,Jo=37819,Qo=37820,ea=37821,ta=36492,na=36494,ia=36495,ra=36283,sa=36284,oa=36285,aa=36286,gh=3200,vh=3201,wa=0,xh=1,Gn="",Nt="srgb",Zi="srgb-linear",vs="linear",rt="srgb",yi=7680,il=519,Mh=512,yh=513,bh=514,zc=515,Sh=516,Eh=517,Ah=518,Th=519,rl=35044,sl="300 es",fn=2e3,xs=2001;class gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ol=1234567;const mr=Math.PI/180,wr=180/Math.PI;function vi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[n&255]+Et[n>>8&255]+Et[n>>16&255]+Et[n>>24&255]).toLowerCase()}function He(i,e,t){return Math.max(e,Math.min(t,i))}function Ca(i,e){return(i%e+e)%e}function wh(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Ch(i,e,t){return i!==e?(t-i)/(e-i):0}function _r(i,e,t){return(1-t)*i+t*e}function Rh(i,e,t,n){return _r(i,e,1-Math.exp(-t*n))}function Ph(i,e=1){return e-Math.abs(Ca(i,e*2)-e)}function Ih(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Dh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Lh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Uh(i,e){return i+Math.random()*(e-i)}function Nh(i){return i*(.5-Math.random())}function Fh(i){i!==void 0&&(ol=i);let e=ol+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Oh(i){return i*mr}function zh(i){return i*wr}function Bh(i){return(i&i-1)===0&&i!==0}function kh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Hh(i,e,t,n,r){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),_=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Oi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const gr={DEG2RAD:mr,RAD2DEG:wr,generateUUID:vi,clamp:He,euclideanModulo:Ca,mapLinear:wh,inverseLerp:Ch,lerp:_r,damp:Rh,pingpong:Ph,smoothstep:Ih,smootherstep:Dh,randInt:Lh,randFloat:Uh,randFloatSpread:Nh,seededRandom:Fh,degToRad:Oh,radToDeg:zh,isPowerOfTwo:Bh,ceilPowerOfTwo:kh,floorPowerOfTwo:Vh,setQuaternionFromProperEuler:Hh,normalize:Ct,denormalize:Oi};class ce{constructor(e=0,t=0){ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Pn{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3];const f=s[o+0],d=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=_,e[t+3]=g;return}if(h!==g||l!==f||c!==d||u!==_){let m=1-a;const p=l*f+c*d+u*_+h*g,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const b=Math.sqrt(M),E=Math.atan2(b,p*x);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}const v=a*x;if(l=l*m+f*v,c=c*m+d*v,u=u*m+_*v,h=h*m+g*v,m===1-a){const b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],d=s[o+2],_=s[o+3];return e[t]=a*_+u*h+l*d-c*f,e[t+1]=l*_+u*f+c*h-a*d,e[t+2]=c*_+u*d+a*f-l*h,e[t+3]=u*_-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),d=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"YXZ":this._x=f*u*h+c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"ZXY":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h-f*d*_;break;case"ZYX":this._x=f*u*h-c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h+f*d*_;break;case"YZX":this._x=f*u*h+c*d*_,this._y=c*d*h+f*u*_,this._z=c*u*_-f*d*h,this._w=c*u*h-f*d*_;break;case"XZY":this._x=f*u*h-c*d*_,this._y=c*d*h-f*u*_,this._z=c*u*_+f*d*h,this._w=c*u*h+f*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(He(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(al.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(al.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Us.copy(this).projectOnVector(e),this.sub(Us)}reflect(e){return this.sub(Us.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(He(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Us=new D,al=new Pn;class We{constructor(e,t,n,r,s,o,a,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],_=n[8],g=r[0],m=r[3],p=r[6],x=r[1],M=r[4],v=r[7],b=r[2],E=r[5],A=r[8];return s[0]=o*g+a*x+l*b,s[3]=o*m+a*M+l*E,s[6]=o*p+a*v+l*A,s[1]=c*g+u*x+h*b,s[4]=c*m+u*M+h*E,s[7]=c*p+u*v+h*A,s[2]=f*g+d*x+_*b,s[5]=f*m+d*M+_*E,s[8]=f*p+d*v+_*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,_=t*h+n*f+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(r*c-u*n)*g,e[2]=(a*n-r*o)*g,e[3]=f*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=d*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ns.makeScale(e,t)),this}rotate(e){return this.premultiply(Ns.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ns.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ns=new We;function Bc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gh(){const i=Ms("canvas");return i.style.display="block",i}const ll={};function Cr(i){i in ll||(ll[i]=!0,console.warn(i))}function Wh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}const cl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ul=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xh(){const i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===rt&&(r.r=Rn(r.r),r.g=Rn(r.g),r.b=Rn(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rt&&(r.r=Gi(r.r),r.g=Gi(r.g),r.b=Gi(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gn?vs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:e,whitePoint:n,transfer:vs,toXYZ:cl,fromXYZ:ul,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:n,transfer:rt,toXYZ:cl,fromXYZ:ul,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),i}const Ze=Xh();function Rn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let bi;class jh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bi===void 0&&(bi=Ms("canvas")),bi.width=e.width,bi.height=e.height;const r=bi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=bi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ms("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Rn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rn(t[n]/255)*255):t[n]=Rn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yh=0;class Ra{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=vi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Fs(r[o].image)):s.push(Fs(r[o]))}else s=Fs(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Fs(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qh=0;const Os=new D;class Tt extends gi{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,n=ui,r=ui,s=Wt,o=Cn,a=on,l=ln,c=Tt.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qh++}),this.uuid=vi(),this.name="",this.source=new Ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Os).x}get height(){return this.source.getSize(Os).y}get depth(){return this.source.getSize(Os).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case br:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case br:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Pc;Tt.DEFAULT_ANISOTROPY=1;class et{constructor(e=0,t=0,n=0,r=1){et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,v=(d+1)/2,b=(p+1)/2,E=(u+f)/4,A=(h+g)/4,R=(_+m)/4;return M>v&&M>b?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=E/n,s=A/n):v>b?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=E/r,s=R/r):b<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),n=A/s,r=R/s),this.set(n,r,s,t),this}let x=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(h-g)/x,this.z=(f-u)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=He(this.x,e.x,t.x),this.y=He(this.y,e.y,t.y),this.z=He(this.z,e.z,t.z),this.w=He(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=He(this.x,e,t),this.y=He(this.y,e,t),this.z=He(this.z,e,t),this.w=He(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(He(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $h extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);const r={width:e,height:t,depth:n.depth},s=new Tt(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){const t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ra(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zn extends $h{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class kc extends Tt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zh extends Tt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qt):Qt.fromBufferAttribute(s,o),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Br.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Br.copy(n.boundingBox)),Br.applyMatrix4(e.matrixWorld),this.union(Br)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rr),kr.subVectors(this.max,rr),Si.subVectors(e.a,rr),Ei.subVectors(e.b,rr),Ai.subVectors(e.c,rr),Ln.subVectors(Ei,Si),Un.subVectors(Ai,Ei),ti.subVectors(Si,Ai);let t=[0,-Ln.z,Ln.y,0,-Un.z,Un.y,0,-ti.z,ti.y,Ln.z,0,-Ln.x,Un.z,0,-Un.x,ti.z,0,-ti.x,-Ln.y,Ln.x,0,-Un.y,Un.x,0,-ti.y,ti.x,0];return!zs(t,Si,Ei,Ai,kr)||(t=[1,0,0,0,1,0,0,0,1],!zs(t,Si,Ei,Ai,kr))?!1:(Vr.crossVectors(Ln,Un),t=[Vr.x,Vr.y,Vr.z],zs(t,Si,Ei,Ai,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const xn=[new D,new D,new D,new D,new D,new D,new D,new D],Qt=new D,Br=new Dn,Si=new D,Ei=new D,Ai=new D,Ln=new D,Un=new D,ti=new D,rr=new D,kr=new D,Vr=new D,ni=new D;function zs(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ni.fromArray(i,s);const a=r.x*Math.abs(ni.x)+r.y*Math.abs(ni.y)+r.z*Math.abs(ni.z),l=e.dot(ni),c=t.dot(ni),u=n.dot(ni);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Kh=new Dn,sr=new D,Bs=new D;class Ur{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Kh.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sr.subVectors(e,this.center);const t=sr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(sr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bs.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sr.copy(e.center).add(Bs)),this.expandByPoint(sr.copy(e.center).sub(Bs))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Mn=new D,ks=new D,Hr=new D,Nn=new D,Vs=new D,Gr=new D,Hs=new D;class Pa{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ks.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Nn.copy(this.origin).sub(ks);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Hr),a=Nn.dot(this.direction),l=-Nn.dot(Hr),c=Nn.lengthSq(),u=Math.abs(1-o*o);let h,f,d,_;if(u>0)if(h=o*l-a,f=o*a-l,_=s*u,h>=0)if(f>=-_)if(f<=_){const g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ks).addScaledVector(Hr,f),d}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);const n=Mn.dot(this.direction),r=Mn.dot(Mn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,r,s){Vs.subVectors(t,e),Gr.subVectors(n,e),Hs.crossVectors(Vs,Gr);let o=this.direction.dot(Hs),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,e);const l=a*this.direction.dot(Gr.crossVectors(Nn,Gr));if(l<0)return null;const c=a*this.direction.dot(Vs.cross(Nn));if(c<0||l+c>o)return null;const u=-a*Nn.dot(Hs);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tt{constructor(e,t,n,r,s,o,a,l,c,u,h,f,d,_,g,m){tt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,d,_,g,m)}set(e,t,n,r,s,o,a,l,c,u,h,f,d,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Ti.setFromMatrixColumn(e,0).length(),s=1/Ti.setFromMatrixColumn(e,1).length(),o=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,d=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+_*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=_+d*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,d=l*h,_=c*u,g=c*h;t[0]=f+g*a,t[4]=_*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-_,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,d=l*h,_=c*u,g=c*h;t[0]=f-g*a,t[4]=-o*h,t[8]=_+d*a,t[1]=d+_*a,t[5]=o*u,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,d=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=_*c-d,t[8]=f*c+g,t[1]=l*h,t[5]=g*c+f,t[9]=d*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,d=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-f*h,t[8]=_*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+_,t[10]=f-g*h}else if(e.order==="XZY"){const f=o*l,d=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+g,t[5]=o*u,t[9]=d*h-_,t[2]=_*h-d,t[6]=a*u,t[10]=g*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Jh,e,Qh)}lookAt(e,t,n){const r=this.elements;return Bt.subVectors(e,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),Fn.crossVectors(n,Bt),Fn.lengthSq()===0&&(Math.abs(n.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),Fn.crossVectors(n,Bt)),Fn.normalize(),Wr.crossVectors(Bt,Fn),r[0]=Fn.x,r[4]=Wr.x,r[8]=Bt.x,r[1]=Fn.y,r[5]=Wr.y,r[9]=Bt.y,r[2]=Fn.z,r[6]=Wr.z,r[10]=Bt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],_=n[2],g=n[6],m=n[10],p=n[14],x=n[3],M=n[7],v=n[11],b=n[15],E=r[0],A=r[4],R=r[8],y=r[12],S=r[1],C=r[5],I=r[9],U=r[13],z=r[2],F=r[6],O=r[10],j=r[14],G=r[3],Q=r[7],te=r[11],ae=r[15];return s[0]=o*E+a*S+l*z+c*G,s[4]=o*A+a*C+l*F+c*Q,s[8]=o*R+a*I+l*O+c*te,s[12]=o*y+a*U+l*j+c*ae,s[1]=u*E+h*S+f*z+d*G,s[5]=u*A+h*C+f*F+d*Q,s[9]=u*R+h*I+f*O+d*te,s[13]=u*y+h*U+f*j+d*ae,s[2]=_*E+g*S+m*z+p*G,s[6]=_*A+g*C+m*F+p*Q,s[10]=_*R+g*I+m*O+p*te,s[14]=_*y+g*U+m*j+p*ae,s[3]=x*E+M*S+v*z+b*G,s[7]=x*A+M*C+v*F+b*Q,s[11]=x*R+M*I+v*O+b*te,s[15]=x*y+M*U+v*j+b*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*d-n*l*d)+g*(+t*l*d-t*c*f+s*o*f-r*o*d+r*c*u-s*l*u)+m*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+p*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],_=e[12],g=e[13],m=e[14],p=e[15],x=h*m*c-g*f*c+g*l*d-a*m*d-h*l*p+a*f*p,M=_*f*c-u*m*c-_*l*d+o*m*d+u*l*p-o*f*p,v=u*g*c-_*h*c+_*a*d-o*g*d-u*a*p+o*h*p,b=_*h*l-u*g*l-_*a*f+o*g*f+u*a*m-o*h*m,E=t*x+n*M+r*v+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=x*A,e[1]=(g*f*s-h*m*s-g*r*d+n*m*d+h*r*p-n*f*p)*A,e[2]=(a*m*s-g*l*s+g*r*c-n*m*c-a*r*p+n*l*p)*A,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*d-n*l*d)*A,e[4]=M*A,e[5]=(u*m*s-_*f*s+_*r*d-t*m*d-u*r*p+t*f*p)*A,e[6]=(_*l*s-o*m*s-_*r*c+t*m*c+o*r*p-t*l*p)*A,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*d+t*l*d)*A,e[8]=v*A,e[9]=(_*h*s-u*g*s-_*n*d+t*g*d+u*n*p-t*h*p)*A,e[10]=(o*g*s-_*a*s+_*n*c-t*g*c-o*n*p+t*a*p)*A,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*A,e[12]=b*A,e[13]=(u*g*r-_*h*r+_*n*f-t*g*f-u*n*m+t*h*m)*A,e[14]=(_*a*r-o*g*r-_*n*l+t*g*l+o*n*m-t*a*m)*A,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*A,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,_=s*h,g=o*u,m=o*h,p=a*h,x=l*c,M=l*u,v=l*h,b=n.x,E=n.y,A=n.z;return r[0]=(1-(g+p))*b,r[1]=(d+v)*b,r[2]=(_-M)*b,r[3]=0,r[4]=(d-v)*E,r[5]=(1-(f+p))*E,r[6]=(m+x)*E,r[7]=0,r[8]=(_+M)*A,r[9]=(m-x)*A,r[10]=(1-(f+g))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=Ti.set(r[0],r[1],r[2]).length();const o=Ti.set(r[4],r[5],r[6]).length(),a=Ti.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],en.copy(this);const c=1/s,u=1/o,h=1/a;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=u,en.elements[5]*=u,en.elements[6]*=u,en.elements[8]*=h,en.elements[9]*=h,en.elements[10]*=h,t.setFromRotationMatrix(en),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=fn,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r);let _,g;if(l)_=s/(o-s),g=o*s/(o-s);else if(a===fn)_=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===xs)_=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=fn,l=!1){const c=this.elements,u=2/(t-e),h=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r);let _,g;if(l)_=1/(o-s),g=o/(o-s);else if(a===fn)_=-2/(o-s),g=-(o+s)/(o-s);else if(a===xs)_=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ti=new D,en=new tt,Jh=new D(0,0,0),Qh=new D(1,1,1),Fn=new D,Wr=new D,Bt=new D,hl=new tt,dl=new Pn;class cn{constructor(e=0,t=0,n=0,r=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-He(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(He(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dl.setFromEuler(this),this.setFromQuaternion(dl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class Ia{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ed=0;const fl=new D,wi=new Pn,yn=new tt,Xr=new D,or=new D,td=new D,nd=new Pn,pl=new D(1,0,0),ml=new D(0,1,0),_l=new D(0,0,1),gl={type:"added"},id={type:"removed"},Ci={type:"childadded",child:null},Gs={type:"childremoved",child:null};class vt extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=vt.DEFAULT_UP.clone();const e=new D,t=new cn,n=new Pn,r=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new We}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ia,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.multiply(wi),this}rotateOnWorldAxis(e,t){return wi.setFromAxisAngle(e,t),this.quaternion.premultiply(wi),this}rotateX(e){return this.rotateOnAxis(pl,e)}rotateY(e){return this.rotateOnAxis(ml,e)}rotateZ(e){return this.rotateOnAxis(_l,e)}translateOnAxis(e,t){return fl.copy(e).applyQuaternion(this.quaternion),this.position.add(fl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pl,e)}translateY(e){return this.translateOnAxis(ml,e)}translateZ(e){return this.translateOnAxis(_l,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Xr.copy(e):Xr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(or,Xr,this.up):yn.lookAt(Xr,or,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),wi.setFromRotationMatrix(yn),this.quaternion.premultiply(wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(id),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gl),Ci.child=e,this.dispatchEvent(Ci),Ci.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,td),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}vt.DEFAULT_UP=new D(0,1,0);vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const tn=new D,bn=new D,Ws=new D,Sn=new D,Ri=new D,Pi=new D,vl=new D,Xs=new D,js=new D,Ys=new D,qs=new et,$s=new et,Zs=new et;class rn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),tn.subVectors(e,t),r.cross(tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){tn.subVectors(r,t),bn.subVectors(n,t),Ws.subVectors(e,t);const o=tn.dot(tn),a=tn.dot(bn),l=tn.dot(Ws),c=bn.dot(bn),u=bn.dot(Ws),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-a*u)*f,_=(o*u-a*l)*f;return s.set(1-d-_,_,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Sn.x),l.addScaledVector(o,Sn.y),l.addScaledVector(a,Sn.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return qs.setScalar(0),$s.setScalar(0),Zs.setScalar(0),qs.fromBufferAttribute(e,t),$s.fromBufferAttribute(e,n),Zs.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(qs,s.x),o.addScaledVector($s,s.y),o.addScaledVector(Zs,s.z),o}static isFrontFacing(e,t,n,r){return tn.subVectors(n,t),bn.subVectors(e,t),tn.cross(bn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),tn.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return rn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,a;Ri.subVectors(r,n),Pi.subVectors(s,n),Xs.subVectors(e,n);const l=Ri.dot(Xs),c=Pi.dot(Xs);if(l<=0&&c<=0)return t.copy(n);js.subVectors(e,r);const u=Ri.dot(js),h=Pi.dot(js);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ri,o);Ys.subVectors(e,s);const d=Ri.dot(Ys),_=Pi.dot(Ys);if(_>=0&&d<=_)return t.copy(s);const g=d*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(Pi,a);const m=u*_-d*h;if(m<=0&&h-u>=0&&d-_>=0)return vl.subVectors(s,r),a=(h-u)/(h-u+(d-_)),t.copy(r).addScaledVector(vl,a);const p=1/(m+g+f);return o=g*p,a=f*p,t.copy(n).addScaledVector(Ri,o).addScaledVector(Pi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},jr={h:0,s:0,l:0};function Ks(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Ze.workingColorSpace){if(e=Ca(e,1),t=He(t,0,1),n=He(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ks(o,s,e+1/3),this.g=Ks(o,s,e),this.b=Ks(o,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=Nt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){const n=Vc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return Ze.workingToColorSpace(At.copy(this),e),Math.round(He(At.r*255,0,255))*65536+Math.round(He(At.g*255,0,255))*256+Math.round(He(At.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(At.copy(this),t);const n=At.r,r=At.g,s=At.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Nt){Ze.workingToColorSpace(At.copy(this),e);const t=At.r,n=At.g,r=At.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(jr);const n=_r(On.h,jr.h,t),r=_r(On.s,jr.s,t),s=_r(On.l,jr.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new Be;Be.NAMES=Vc;let rd=0;class tr extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=Hi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=So,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class As extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mt=new D,Yr=new ce;let sd=0;class an{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rl,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix3(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyMatrix4(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.applyNormalMatrix(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mt.fromBufferAttribute(this,t),mt.transformDirection(e),this.setXYZ(t,mt.x,mt.y,mt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rl&&(e.usage=this.usage),e}}class Hc extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Gc extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class qe extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}}let od=0;const qt=new tt,Js=new vt,Ii=new D,kt=new Dn,ar=new Dn,yt=new D;class St extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bc(e)?Gc:Hc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new We().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qt.makeRotationFromQuaternion(e),this.applyMatrix4(qt),this}rotateX(e){return qt.makeRotationX(e),this.applyMatrix4(qt),this}rotateY(e){return qt.makeRotationY(e),this.applyMatrix4(qt),this}rotateZ(e){return qt.makeRotationZ(e),this.applyMatrix4(qt),this}translate(e,t,n){return qt.makeTranslation(e,t,n),this.applyMatrix4(qt),this}scale(e,t,n){return qt.makeScale(e,t,n),this.applyMatrix4(qt),this}lookAt(e){return Js.lookAt(e),Js.updateMatrix(),this.applyMatrix4(Js.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qe(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];kt.setFromBufferAttribute(s),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(kt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(kt.min,ar.min),kt.expandByPoint(yt),yt.addVectors(kt.max,ar.max),kt.expandByPoint(yt)):(kt.expandByPoint(ar.min),kt.expandByPoint(ar.max))}kt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(yt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yt.fromBufferAttribute(a,c),l&&(Ii.fromBufferAttribute(e,c),yt.add(Ii)),r=Math.max(r,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new D,l[R]=new D;const c=new D,u=new D,h=new D,f=new ce,d=new ce,_=new ce,g=new D,m=new D;function p(R,y,S){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,S),f.fromBufferAttribute(s,R),d.fromBufferAttribute(s,y),_.fromBufferAttribute(s,S),u.sub(c),h.sub(c),d.sub(f),_.sub(f);const C=1/(d.x*_.y-_.x*d.y);isFinite(C)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(C),a[R].add(g),a[y].add(g),a[S].add(g),l[R].add(m),l[y].add(m),l[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,y=x.length;R<y;++R){const S=x[R],C=S.start,I=S.count;for(let U=C,z=C+I;U<z;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const M=new D,v=new D,b=new D,E=new D;function A(R){b.fromBufferAttribute(r,R),E.copy(b);const y=a[R];M.copy(y),M.sub(b.multiplyScalar(b.dot(y))).normalize(),v.crossVectors(E,y);const C=v.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,C)}for(let R=0,y=x.length;R<y;++R){const S=x[R],C=S.start,I=S.count;for(let U=C,z=C+I;U<z;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){const _=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let d=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let p=0;p<u;p++)f[_++]=c[d++]}return new an(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,n=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xl=new tt,ii=new Pa,qr=new Ur,Ml=new D,$r=new D,Zr=new D,Kr=new D,Qs=new D,Jr=new D,yl=new D,Qr=new D;class ct extends vt{constructor(e=new St,t=new As){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Jr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Qs.fromBufferAttribute(h,e),o?Jr.addScaledVector(Qs,u):Jr.addScaledVector(Qs.sub(t),u))}t.add(Jr)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(s),ii.copy(e.ray).recast(e.near),!(qr.containsPoint(ii.origin)===!1&&(ii.intersectSphere(qr,Ml)===null||ii.origin.distanceToSquared(Ml)>(e.far-e.near)**2))&&(xl.copy(s).invert(),ii.copy(e.ray).applyMatrix4(xl),!(n.boundingBox!==null&&ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ii)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const m=f[_],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,b=M;v<b;v+=3){const E=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);r=es(this,p,e,n,c,u,h,E,A,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);r=es(this,o,e,n,c,u,h,x,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const m=f[_],p=o[m.materialIndex],x=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,b=M;v<b;v+=3){const E=v,A=v+1,R=v+2;r=es(this,p,e,n,c,u,h,E,A,R),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const _=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){const x=m,M=m+1,v=m+2;r=es(this,o,e,n,c,u,h,x,M,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function ad(i,e,t,n,r,s,o,a){let l;if(e.side===Dt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===$n,a),l===null)return null;Qr.copy(a),Qr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Qr);return c<t.near||c>t.far?null:{distance:c,point:Qr.clone(),object:i}}function es(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,$r),i.getVertexPosition(l,Zr),i.getVertexPosition(c,Kr);const u=ad(i,e,t,n,$r,Zr,Kr,yl);if(u){const h=new D;rn.getBarycoord(yl,$r,Zr,Kr,h),r&&(u.uv=rn.getInterpolatedAttribute(r,a,l,c,h,new ce)),s&&(u.uv1=rn.getInterpolatedAttribute(s,a,l,c,h,new ce)),o&&(u.normal=rn.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};rn.getNormal($r,Zr,Kr,f.normal),u.face=f,u.barycoord=h}return u}class Kn extends St{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,d=0;_("z","y","x",-1,-1,n,t,e,o,s,0),_("z","y","x",1,-1,n,t,-e,o,s,1),_("x","z","y",1,1,e,n,t,r,o,2),_("x","z","y",1,-1,e,n,-t,r,o,3),_("x","y","z",1,-1,e,t,n,r,s,4),_("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new qe(c,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(h,2));function _(g,m,p,x,M,v,b,E,A,R,y){const S=v/A,C=b/R,I=v/2,U=b/2,z=E/2,F=A+1,O=R+1;let j=0,G=0;const Q=new D;for(let te=0;te<O;te++){const ae=te*C-U;for(let W=0;W<F;W++){const K=W*S-I;Q[g]=K*x,Q[m]=ae*M,Q[p]=z,c.push(Q.x,Q.y,Q.z),Q[g]=0,Q[m]=0,Q[p]=E>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(W/A),h.push(1-te/R),j+=1}}for(let te=0;te<R;te++)for(let ae=0;ae<A;ae++){const W=f+ae+F*te,K=f+ae+F*(te+1),re=f+(ae+1)+F*(te+1),de=f+(ae+1)+F*te;l.push(W,K,de),l.push(K,re,de),G+=6}a.addGroup(d,G,y),d+=G,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ki(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Rt(i){const e={};for(let t=0;t<i.length;t++){const n=Ki(i[t]);for(const r in n)e[r]=n[r]}return e}function ld(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Xc={clone:Ki,merge:Rt};var cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ud=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _n extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cd,this.fragmentShader=ud,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=ld(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class jc extends vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zn=new D,bl=new ce,Sl=new ce;class Ft extends jc{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zn.x,zn.y).multiplyScalar(-e/zn.z),zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zn.x,zn.y).multiplyScalar(-e/zn.z)}getViewSize(e,t){return this.getViewBounds(e,bl,Sl),t.subVectors(Sl,bl)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(mr*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Di=-90,Li=1;class hd extends vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ft(Di,Li,e,t);r.layers=this.layers,this.add(r);const s=new Ft(Di,Li,e,t);s.layers=this.layers,this.add(s);const o=new Ft(Di,Li,e,t);o.layers=this.layers,this.add(o);const a=new Ft(Di,Li,e,t);a.layers=this.layers,this.add(a);const l=new Ft(Di,Li,e,t);l.layers=this.layers,this.add(l);const c=new Ft(Di,Li,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Yc extends Tt{constructor(e=[],t=qi,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class dd extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Yc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kn(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dt,blending:Yn});s.uniforms.tEquirect.value=t;const o=new ct(r,s),a=t.minFilter;return t.minFilter===Cn&&(t.minFilter=Wt),new hd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Ht extends vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fd={type:"move"};class eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ht,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ht,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ht,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fd)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ht;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Da{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new Da(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class qc extends vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ts extends Tt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Xt,u=Xt,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class El extends an{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ui=new tt,Al=new tt,ts=[],Tl=new Dn,pd=new tt,lr=new ct,cr=new Ur;class $c extends ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new El(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,pd)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),Tl.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(Tl)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ur),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),cr.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){const n=this.matrixWorld,r=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ui),Al.multiplyMatrices(n,Ui),lr.matrixWorld=Al,lr.raycast(e,ts);for(let o=0,a=ts.length;o<a;o++){const l=ts[o];l.instanceId=s,l.object=this,t.push(l)}ts.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new El(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(r*this.count),r,this.count,Es,dn));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const to=new D,md=new D,_d=new We;class An{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=to.subVectors(n,t).cross(md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(to),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_d.getNormalMatrix(e),r=this.coplanarPoint(to).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ri=new Ur,gd=new ce(.5,.5),ns=new D;class La{constructor(e=new An,t=new An,n=new An,r=new An,s=new An,o=new An){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],_=s[8],g=s[9],m=s[10],p=s[11],x=s[12],M=s[13],v=s[14],b=s[15];if(r[0].setComponents(c-o,d-u,p-_,b-x).normalize(),r[1].setComponents(c+o,d+u,p+_,b+x).normalize(),r[2].setComponents(c+a,d+h,p+g,b+M).normalize(),r[3].setComponents(c-a,d-h,p-g,b-M).normalize(),n)r[4].setComponents(l,f,m,v).normalize(),r[5].setComponents(c-l,d-f,p-m,b-v).normalize();else if(r[4].setComponents(c-l,d-f,p-m,b-v).normalize(),t===fn)r[5].setComponents(c+l,d+f,p+m,b+v).normalize();else if(t===xs)r[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(e){ri.center.set(0,0,0);const t=gd.distanceTo(e.center);return ri.radius=.7071067811865476+t,ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ns.x=r.normal.x>0?e.max.x:e.min.x,ns.y=r.normal.y>0?e.max.y:e.min.y,ns.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ns)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vd extends Tt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zc extends Tt{constructor(e,t,n=fi,r,s,o,a=Xt,l=Xt,c,u=Ar,h=1){if(u!==Ar&&u!==Tr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Kc extends Tt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xi extends St{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],d=[];let _=0;const g=[],m=n/2;let p=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function x(){const v=new D,b=new D;let E=0;const A=(t-e)/n;for(let R=0;R<=s;R++){const y=[],S=R/s,C=S*(t-e)+e;for(let I=0;I<=r;I++){const U=I/r,z=U*l+a,F=Math.sin(z),O=Math.cos(z);b.x=C*F,b.y=-S*n+m,b.z=C*O,h.push(b.x,b.y,b.z),v.set(F,A,O).normalize(),f.push(v.x,v.y,v.z),d.push(U,1-S),y.push(_++)}g.push(y)}for(let R=0;R<r;R++)for(let y=0;y<s;y++){const S=g[y][R],C=g[y+1][R],I=g[y+1][R+1],U=g[y][R+1];(e>0||y!==0)&&(u.push(S,C,U),E+=3),(t>0||y!==s-1)&&(u.push(C,I,U),E+=3)}c.addGroup(p,E,0),p+=E}function M(v){const b=_,E=new ce,A=new D;let R=0;const y=v===!0?e:t,S=v===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),_++;const C=_;for(let I=0;I<=r;I++){const z=I/r*l+a,F=Math.cos(z),O=Math.sin(z);A.x=y*O,A.y=m*S,A.z=y*F,h.push(A.x,A.y,A.z),f.push(0,S,0),E.x=F*.5+.5,E.y=O*.5*S+.5,d.push(E.x,E.y),_++}for(let I=0;I<r;I++){const U=b+I,z=C+I;v===!0?u.push(z,z+1,U):u.push(z+1,z,U),R+=3}c.addGroup(p,R,v===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ua extends St{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new qe(s,3)),this.setAttribute("normal",new qe(s.slice(),3)),this.setAttribute("uv",new qe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new D,v=new D,b=new D;for(let E=0;E<t.length;E+=3)d(t[E+0],M),d(t[E+1],v),d(t[E+2],b),l(M,v,b,x)}function l(x,M,v,b){const E=b+1,A=[];for(let R=0;R<=E;R++){A[R]=[];const y=x.clone().lerp(v,R/E),S=M.clone().lerp(v,R/E),C=E-R;for(let I=0;I<=C;I++)I===0&&R===E?A[R][I]=y:A[R][I]=y.clone().lerp(S,I/C)}for(let R=0;R<E;R++)for(let y=0;y<2*(E-R)-1;y++){const S=Math.floor(y/2);y%2===0?(f(A[R][S+1]),f(A[R+1][S]),f(A[R][S])):(f(A[R][S+1]),f(A[R+1][S+1]),f(A[R+1][S]))}}function c(x){const M=new D;for(let v=0;v<s.length;v+=3)M.x=s[v+0],M.y=s[v+1],M.z=s[v+2],M.normalize().multiplyScalar(x),s[v+0]=M.x,s[v+1]=M.y,s[v+2]=M.z}function u(){const x=new D;for(let M=0;M<s.length;M+=3){x.x=s[M+0],x.y=s[M+1],x.z=s[M+2];const v=m(x)/2/Math.PI+.5,b=p(x)/Math.PI+.5;o.push(v,1-b)}_(),h()}function h(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],b=o[x+4],E=Math.max(M,v,b),A=Math.min(M,v,b);E>.9&&A<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function d(x,M){const v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function _(){const x=new D,M=new D,v=new D,b=new D,E=new ce,A=new ce,R=new ce;for(let y=0,S=0;y<s.length;y+=9,S+=6){x.set(s[y+0],s[y+1],s[y+2]),M.set(s[y+3],s[y+4],s[y+5]),v.set(s[y+6],s[y+7],s[y+8]),E.set(o[S+0],o[S+1]),A.set(o[S+2],o[S+3]),R.set(o[S+4],o[S+5]),b.copy(x).add(M).add(v).divideScalar(3);const C=m(b);g(E,S+0,x,C),g(A,S+2,M,C),g(R,S+4,v,C)}}function g(x,M,v,b){b<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=b/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.vertices,e.indices,e.radius,e.details)}}class gn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let r=0;const s=n.length;let o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);const u=n[r],f=n[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ce:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,r=[],s=[],o=[],a=new D,l=new tt;for(let d=0;d<=e;d++){const _=d/e;r[d]=this.getTangentAt(_,new D)}s[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(He(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,_))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(He(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],d*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Na extends gn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ce){const n=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xd extends Na{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Fa(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){const o=s*s,a=o*s;return i+e*s+t*o+n*a}}}const is=new D,no=new Fa,io=new Fa,ro=new Fa;class Jc extends gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new D){const n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(is.subVectors(r[0],r[1]).add(r[0]),c=is);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(is.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=is),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),no.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,_,g,m),io.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,_,g,m),ro.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,_,g,m)}else this.curveType==="catmullrom"&&(no.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),io.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ro.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(no.calc(l),io.calc(l),ro.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new D().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function wl(i,e,t,n,r){const s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function Md(i,e){const t=1-i;return t*t*e}function yd(i,e){return 2*(1-i)*i*e}function bd(i,e){return i*i*e}function vr(i,e,t,n){return Md(i,e)+yd(i,t)+bd(i,n)}function Sd(i,e){const t=1-i;return t*t*t*e}function Ed(i,e){const t=1-i;return 3*t*t*i*e}function Ad(i,e){return 3*(1-i)*i*i*e}function Td(i,e){return i*i*i*e}function xr(i,e,t,n,r){return Sd(i,e)+Ed(i,t)+Ad(i,n)+Td(i,r)}class Qc extends gn{constructor(e=new ce,t=new ce,n=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ce){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(xr(e,r.x,s.x,o.x,a.x),xr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class wd extends gn{constructor(e=new D,t=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(xr(e,r.x,s.x,o.x,a.x),xr(e,r.y,s.y,o.y,a.y),xr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class eu extends gn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cd extends gn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tu extends gn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(vr(e,r.x,s.x,o.x),vr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nu extends gn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(vr(e,r.x,s.x,o.x),vr(e,r.y,s.y,o.y),vr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iu extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){const n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(wl(a,l.x,c.x,u.x,h.x),wl(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const r=e.points[t];this.points.push(new ce().fromArray(r))}return this}}var la=Object.freeze({__proto__:null,ArcCurve:xd,CatmullRomCurve3:Jc,CubicBezierCurve:Qc,CubicBezierCurve3:wd,EllipseCurve:Na,LineCurve:eu,LineCurve3:Cd,QuadraticBezierCurve:tu,QuadraticBezierCurve3:nu,SplineCurve:iu});class Rd extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=n){const o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const r=e.curves[t];this.curves.push(new la[r.type]().fromJSON(r))}return this}}class Cl extends Rd{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new eu(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){const s=new tu(this.currentPoint.clone(),new ce(e,t),new ce(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){const a=new Qc(this.currentPoint.clone(),new ce(e,t),new ce(n,r),new ce(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new iu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){const c=new Na(e,t,n,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ru extends Cl{constructor(e){super(e),this.uuid=vi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const r=e.holes[t];this.holes.push(new Cl().fromJSON(r))}return this}}function Pd(i,e,t=2){const n=e&&e.length,r=n?e[0]*t:i.length;let s=su(i,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Nd(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){const d=i[f],_=i[f+1];d<a&&(a=d),_<l&&(l=_),d>u&&(u=d),_>h&&(h=_)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Rr(s,o,t,a,l,c,0),o}function su(i,e,t,n,r){let s;if(r===jd(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Rl(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Rl(o/n|0,i[o],i[o+1],s);return s&&Ji(s,s.next)&&(Ir(s),s=s.next),s}function pi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ji(t,t.next)||ft(t.prev,t,t.next)===0)){if(Ir(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Rr(i,e,t,n,r,s,o){if(!i)return;!o&&s&&kd(i,n,r,s);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Dd(i,n,r,s):Id(i)){e.push(l.i,i.i,c.i),Ir(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ld(pi(i),e),Rr(i,e,t,n,r,s,2)):o===2&&Ud(i,e,t,n,r,s):Rr(pi(i),e,t,n,r,s,1);break}}}function Id(i){const e=i.prev,t=i,n=i.next;if(ft(e,t,n)>=0)return!1;const r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c);let _=n.next;for(;_!==e;){if(_.x>=u&&_.x<=f&&_.y>=h&&_.y<=d&&fr(r,a,s,l,o,c,_.x,_.y)&&ft(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Dd(i,e,t,n){const r=i.prev,s=i,o=i.next;if(ft(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),_=Math.min(u,h,f),g=Math.max(a,l,c),m=Math.max(u,h,f),p=ca(d,_,e,t,n),x=ca(g,m,e,t,n);let M=i.prevZ,v=i.nextZ;for(;M&&M.z>=p&&v&&v.z<=x;){if(M.x>=d&&M.x<=g&&M.y>=_&&M.y<=m&&M!==r&&M!==o&&fr(a,u,l,h,c,f,M.x,M.y)&&ft(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=g&&v.y>=_&&v.y<=m&&v!==r&&v!==o&&fr(a,u,l,h,c,f,v.x,v.y)&&ft(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=p;){if(M.x>=d&&M.x<=g&&M.y>=_&&M.y<=m&&M!==r&&M!==o&&fr(a,u,l,h,c,f,M.x,M.y)&&ft(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=g&&v.y>=_&&v.y<=m&&v!==r&&v!==o&&fr(a,u,l,h,c,f,v.x,v.y)&&ft(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ld(i,e){let t=i;do{const n=t.prev,r=t.next.next;!Ji(n,r)&&au(n,t,t.next,r)&&Pr(n,r)&&Pr(r,n)&&(e.push(n.i,t.i,r.i),Ir(t),Ir(t.next),t=i=r),t=t.next}while(t!==i);return pi(t)}function Ud(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gd(o,a)){let l=lu(o,a);o=pi(o,o.next),l=pi(l,l.next),Rr(o,e,t,n,r,s,0),Rr(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Nd(i,e,t,n){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=su(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(Hd(c))}r.sort(Fd);for(let s=0;s<r.length;s++)t=Od(r[s],t);return t}function Fd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Od(i,e){const t=zd(i,e);if(!t)return e;const n=lu(t,i);return pi(n,n.next),pi(t,t.next)}function zd(i,e){let t=e;const n=i.x,r=i.y;let s=-1/0,o;if(Ji(i,t))return t;do{if(Ji(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ou(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){const h=Math.abs(r-t.y)/(n-t.x);Pr(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Bd(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Bd(i,e){return ft(i.prev,i,e.prev)<0&&ft(e.next,i,i.next)<0}function kd(i,e,t,n){let r=i;do r.z===0&&(r.z=ca(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Vd(r)}function Vd(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function ca(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hd(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ou(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function fr(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&ou(i,e,t,n,r,s,o,a)}function Gd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Wd(i,e)&&(Pr(i,e)&&Pr(e,i)&&Xd(i,e)&&(ft(i.prev,i,e.prev)||ft(i,e.prev,e))||Ji(i,e)&&ft(i.prev,i,i.next)>0&&ft(e.prev,e,e.next)>0)}function ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ji(i,e){return i.x===e.x&&i.y===e.y}function au(i,e,t,n){const r=ss(ft(i,e,t)),s=ss(ft(i,e,n)),o=ss(ft(t,n,i)),a=ss(ft(t,n,e));return!!(r!==s&&o!==a||r===0&&rs(i,t,e)||s===0&&rs(i,n,e)||o===0&&rs(t,i,n)||a===0&&rs(t,e,n))}function rs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ss(i){return i>0?1:i<0?-1:0}function Wd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&au(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Pr(i,e){return ft(i.prev,i,i.next)<0?ft(i,e,i.next)>=0&&ft(i,i.prev,e)>=0:ft(i,e,i.prev)<0||ft(i,i.next,e)<0}function Xd(i,e){let t=i,n=!1;const r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function lu(i,e){const t=ua(i.i,i.x,i.y),n=ua(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Rl(i,e,t,n){const r=ua(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ir(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ua(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jd(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}class Yd{static triangulate(e,t,n=2){return Pd(e,t,n)}}class Mr{static area(e){const t=e.length;let n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return Mr.area(e)<0}static triangulateShape(e,t){const n=[],r=[],s=[];Pl(e),Il(n,e);let o=e.length;t.forEach(Pl);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Il(n,t[l]);const a=Yd.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Pl(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Il(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ys extends Ua{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ys(e.radius,e.detail)}}class Oa extends St{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=He(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new D,f=new ce,d=new D,_=new D,g=new D;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),l.push(d.x,d.y,d.z),g.copy(_)}for(let x=0;x<=t;x++){const M=n+x*u*r,v=Math.sin(M),b=Math.cos(M);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*v,h.y=e[E].y,h.z=e[E].x*b,o.push(h.x,h.y,h.z),f.x=x/t,f.y=E/(e.length-1),a.push(f.x,f.y);const A=l[3*E+0]*v,R=l[3*E+1],y=l[3*E+0]*b;c.push(A,R,y)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const v=M+x*e.length,b=v,E=v+e.length,A=v+e.length+1,R=v+1;s.push(b,E,R),s.push(A,R,E)}this.setIndex(s),this.setAttribute("position",new qe(o,3)),this.setAttribute("uv",new qe(a,2)),this.setAttribute("normal",new qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.points,e.segments,e.phiStart,e.phiLength)}}class Nr extends St{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const x=p*f-o;for(let M=0;M<c;M++){const v=M*h-s;_.push(v,-x,0),g.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const M=x+c*p,v=x+c*(p+1),b=x+1+c*(p+1),E=x+1+c*p;d.push(M,v,E),d.push(v,b,E)}this.setIndex(d),this.setAttribute("position",new qe(_,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.width,e.height,e.widthSegments,e.heightSegments)}}class za extends St{constructor(e=new ru([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new qe(r,3)),this.setAttribute("normal",new qe(s,3)),this.setAttribute("uv",new qe(o,2));function c(u){const h=r.length/3,f=u.extractPoints(t);let d=f.shape;const _=f.holes;Mr.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=_.length;m<p;m++){const x=_[m];Mr.isClockWise(x)===!0&&(_[m]=x.reverse())}const g=Mr.triangulateShape(d,_);for(let m=0,p=_.length;m<p;m++){const x=_[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){const x=d[m];r.push(x.x,x.y,0),s.push(0,0,1),o.push(x.x,x.y)}for(let m=0,p=g.length;m<p;m++){const x=g[m],M=x[0]+h,v=x[1]+h,b=x[2]+h;n.push(M,v,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return qd(t,e)}static fromJSON(e,t){const n=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];n.push(o)}return new za(n,e.curveSegments)}}function qd(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}class Ba extends St{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new D,f=new D,d=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){const E=b/t;h.x=-e*Math.cos(r+E*s)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(r+E*s)*Math.sin(o+M*a),_.push(h.x,h.y,h.z),f.copy(h).normalize(),g.push(f.x,f.y,f.z),m.push(E+v,1-M),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const M=u[p][x+1],v=u[p][x],b=u[p+1][x],E=u[p+1][x+1];(p!==0||o>0)&&d.push(M,v,E),(p!==n-1||l<Math.PI)&&d.push(v,b,E)}this.setIndex(d),this.setAttribute("position",new qe(_,3)),this.setAttribute("normal",new qe(g,3)),this.setAttribute("uv",new qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ka extends St{constructor(e=new nu(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new D,l=new D,c=new ce;let u=new D;const h=[],f=[],d=[],_=[];g(),this.setIndex(_),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(f,3)),this.setAttribute("uv",new qe(d,2));function g(){for(let M=0;M<t;M++)m(M);m(s===!1?t:0),x(),p()}function m(M){u=e.getPointAt(M/t,u);const v=o.normals[M],b=o.binormals[M];for(let E=0;E<=r;E++){const A=E/r*Math.PI*2,R=Math.sin(A),y=-Math.cos(A);l.x=y*v.x+R*b.x,l.y=y*v.y+R*b.y,l.z=y*v.z+R*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let v=1;v<=r;v++){const b=(r+1)*(M-1)+(v-1),E=(r+1)*M+(v-1),A=(r+1)*M+v,R=(r+1)*(M-1)+v;_.push(b,E,R),_.push(E,A,R)}}function x(){for(let M=0;M<=t;M++)for(let v=0;v<=r;v++)c.x=M/t,c.y=v/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ka(new la[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class mi extends tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $d extends mi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return He(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Be(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Be(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Be(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Zd extends tr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=Ma,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Kd extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Jd extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Va extends vt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Qd extends Va{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const so=new tt,Dl=new D,Ll=new D;class cu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=ln,this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new La,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Dl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dl),Ll.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ll),t.updateMatrixWorld(),so.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(so,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(so)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ul=new tt,ur=new D,oo=new D;class ef extends cu{constructor(){super(new Ft(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ur.setFromMatrixPosition(e.matrixWorld),n.position.copy(ur),oo.copy(n.position),oo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(oo),n.updateMatrixWorld(),r.makeTranslation(-ur.x,-ur.y,-ur.z),Ul.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul,n.coordinateSystem,n.reversedDepth)}}class uu extends Va{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ef}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class hu extends jc{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class tf extends cu{constructor(){super(new hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class nf extends Va{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vt.DEFAULT_UP),this.updateMatrix(),this.target=new vt,this.shadow=new tf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class rf extends Ft{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const Nl=new tt;class sf{constructor(e,t,n=0,r=1/0){this.ray=new Pa(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Ia,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Nl.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Nl),this}intersectObject(e,t=!0,n=[]){return ha(e,this,n,t),n.sort(Fl),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)ha(e[r],this,n,t);return n.sort(Fl),n}}function Fl(i,e){return i.distance-e.distance}function ha(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,a=s.length;o<a;o++)ha(s[o],e,t,!0)}}class Ol{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=He(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(He(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class of extends gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function zl(i,e,t,n){const r=af(n);switch(t){case Nc:return i*e;case Es:return i*e/r.components*r.byteLength;case Ea:return i*e/r.components*r.byteLength;case Oc:return i*e*2/r.components*r.byteLength;case Aa:return i*e*2/r.components*r.byteLength;case Fc:return i*e*3/r.components*r.byteLength;case on:return i*e*4/r.components*r.byteLength;case Ta:return i*e*4/r.components*r.byteLength;case ds:case fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ps:case ms:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case No:case Oo:return Math.max(i,16)*Math.max(e,8)/4;case Uo:case Fo:return Math.max(i,8)*Math.max(e,8)/2;case zo:case Bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Go:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Wo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ea:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ta:case na:case ia:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ra:case sa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oa:case aa:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function af(i){switch(i){case ln:case Ic:return{byteLength:1,components:1};case Sr:case Dc:case er:return{byteLength:2,components:1};case ba:case Sa:return{byteLength:2,components:4};case fi:case ya:case dn:return{byteLength:4,components:1};case Lc:case Uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function du(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function lf(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<h.length;d++){const _=h[f],g=h[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){const g=h[d];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uf=`#ifdef USE_ALPHAHASH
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
#endif`,hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ff=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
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
#endif`,vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,Sf=`#ifdef USE_BUMPMAP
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Df=`#define PI 3.141592653589793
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
} // validated`,Lf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Nf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Of=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bf="gl_FragColor = linearToOutputTexel( gl_FragColor );",kf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zf=`#ifdef USE_GRADIENTMAP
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
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,op=`PhysicalMaterial material;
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
#endif`,ap=`struct PhysicalMaterial {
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
}`,lp=`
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vp=`#if defined( USE_POINTS_UV )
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
#endif`,xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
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
#endif`,Ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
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
#endif`,Dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`#include <common>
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
}`,m0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`uniform float scale;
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
}`,y0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,E0=`#define LAMBERT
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
}`,A0=`#define LAMBERT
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
}`,T0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,C0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,P0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,D0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,U0=`#define TOON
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
}`,N0=`#define TOON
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
}`,F0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,B0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,V0=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:cf,alphahash_pars_fragment:uf,alphamap_fragment:hf,alphamap_pars_fragment:df,alphatest_fragment:ff,alphatest_pars_fragment:pf,aomap_fragment:mf,aomap_pars_fragment:_f,batching_pars_vertex:gf,batching_vertex:vf,begin_vertex:xf,beginnormal_vertex:Mf,bsdfs:yf,iridescence_fragment:bf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:Ef,clipping_planes_pars_fragment:Af,clipping_planes_pars_vertex:Tf,clipping_planes_vertex:wf,color_fragment:Cf,color_pars_fragment:Rf,color_pars_vertex:Pf,color_vertex:If,common:Df,cube_uv_reflection_fragment:Lf,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Nf,displacementmap_vertex:Ff,emissivemap_fragment:Of,emissivemap_pars_fragment:zf,colorspace_fragment:Bf,colorspace_pars_fragment:kf,envmap_fragment:Vf,envmap_common_pars_fragment:Hf,envmap_pars_fragment:Gf,envmap_pars_vertex:Wf,envmap_physical_pars_fragment:tp,envmap_vertex:Xf,fog_vertex:jf,fog_pars_vertex:Yf,fog_fragment:qf,fog_pars_fragment:$f,gradientmap_pars_fragment:Zf,lightmap_pars_fragment:Kf,lights_lambert_fragment:Jf,lights_lambert_pars_fragment:Qf,lights_pars_begin:ep,lights_toon_fragment:np,lights_toon_pars_fragment:ip,lights_phong_fragment:rp,lights_phong_pars_fragment:sp,lights_physical_fragment:op,lights_physical_pars_fragment:ap,lights_fragment_begin:lp,lights_fragment_maps:cp,lights_fragment_end:up,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:dp,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:pp,map_fragment:mp,map_pars_fragment:_p,map_particle_fragment:gp,map_particle_pars_fragment:vp,metalnessmap_fragment:xp,metalnessmap_pars_fragment:Mp,morphinstance_vertex:yp,morphcolor_vertex:bp,morphnormal_vertex:Sp,morphtarget_pars_vertex:Ep,morphtarget_vertex:Ap,normal_fragment_begin:Tp,normal_fragment_maps:wp,normal_pars_fragment:Cp,normal_pars_vertex:Rp,normal_vertex:Pp,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Dp,clearcoat_normal_fragment_maps:Lp,clearcoat_pars_fragment:Up,iridescence_pars_fragment:Np,opaque_fragment:Fp,packing:Op,premultiplied_alpha_fragment:zp,project_vertex:Bp,dithering_fragment:kp,dithering_pars_fragment:Vp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Wp,shadowmap_pars_vertex:Xp,shadowmap_vertex:jp,shadowmask_pars_fragment:Yp,skinbase_vertex:qp,skinning_pars_vertex:$p,skinning_vertex:Zp,skinnormal_vertex:Kp,specularmap_fragment:Jp,specularmap_pars_fragment:Qp,tonemapping_fragment:e0,tonemapping_pars_fragment:t0,transmission_fragment:n0,transmission_pars_fragment:i0,uv_pars_fragment:r0,uv_pars_vertex:s0,uv_vertex:o0,worldpos_vertex:a0,background_vert:l0,background_frag:c0,backgroundCube_vert:u0,backgroundCube_frag:h0,cube_vert:d0,cube_frag:f0,depth_vert:p0,depth_frag:m0,distanceRGBA_vert:_0,distanceRGBA_frag:g0,equirect_vert:v0,equirect_frag:x0,linedashed_vert:M0,linedashed_frag:y0,meshbasic_vert:b0,meshbasic_frag:S0,meshlambert_vert:E0,meshlambert_frag:A0,meshmatcap_vert:T0,meshmatcap_frag:w0,meshnormal_vert:C0,meshnormal_frag:R0,meshphong_vert:P0,meshphong_frag:I0,meshphysical_vert:D0,meshphysical_frag:L0,meshtoon_vert:U0,meshtoon_frag:N0,points_vert:F0,points_frag:O0,shadow_vert:z0,shadow_frag:B0,sprite_vert:k0,sprite_frag:V0},fe={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},hn={basic:{uniforms:Rt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Rt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Rt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Rt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Rt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Be(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Rt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Rt([fe.points,fe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Rt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Rt([fe.common,fe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Rt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Rt([fe.sprite,fe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Rt([fe.common,fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Rt([fe.lights,fe.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};hn.physical={uniforms:Rt([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const os={r:0,b:0,g:0},si=new cn,H0=new tt;function G0(i,e,t,n,r,s,o){const a=new Be(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function g(M){let v=!1;const b=_(M);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){const b=_(v);b&&(b.isCubeTexture||b.mapping===Ss)?(u===void 0&&(u=new ct(new Kn(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ki(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),si.copy(v.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(H0.makeRotationFromEuler(si)),u.material.toneMapped=Ze.getTransfer(b.colorSpace)!==rt,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new ct(new Nr(2,2),new _n({name:"BackgroundMaterial",uniforms:Ki(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(b.colorSpace)!==rt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(os,Wc(i)),n.buffers.color.setClear(os.r,os.g,os.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:g,addToRenderList:m,dispose:x}}function W0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function a(S,C,I,U,z){let F=!1;const O=h(U,I,C);s!==O&&(s=O,c(s.object)),F=d(S,U,I,z),F&&_(S,U,I,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(S,C,I,U),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,C,I){const U=I.wireframe===!0;let z=n[S.id];z===void 0&&(z={},n[S.id]=z);let F=z[C.id];F===void 0&&(F={},z[C.id]=F);let O=F[U];return O===void 0&&(O=f(l()),F[U]=O),O}function f(S){const C=[],I=[],U=[];for(let z=0;z<t;z++)C[z]=0,I[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:S,attributes:{},index:null}}function d(S,C,I,U){const z=s.attributes,F=C.attributes;let O=0;const j=I.getAttributes();for(const G in j)if(j[G].location>=0){const te=z[G];let ae=F[G];if(ae===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ae=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ae=S.instanceColor)),te===void 0||te.attribute!==ae||ae&&te.data!==ae.data)return!0;O++}return s.attributesNum!==O||s.index!==U}function _(S,C,I,U){const z={},F=C.attributes;let O=0;const j=I.getAttributes();for(const G in j)if(j[G].location>=0){let te=F[G];te===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(te=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(te=S.instanceColor));const ae={};ae.attribute=te,te&&te.data&&(ae.data=te.data),z[G]=ae,O++}s.attributes=z,s.attributesNum=O,s.index=U}function g(){const S=s.newAttributes;for(let C=0,I=S.length;C<I;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const I=s.newAttributes,U=s.enabledAttributes,z=s.attributeDivisors;I[S]=1,U[S]===0&&(i.enableVertexAttribArray(S),U[S]=1),z[S]!==C&&(i.vertexAttribDivisor(S,C),z[S]=C)}function x(){const S=s.newAttributes,C=s.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==S[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function M(S,C,I,U,z,F,O){O===!0?i.vertexAttribIPointer(S,C,I,z,F):i.vertexAttribPointer(S,C,I,U,z,F)}function v(S,C,I,U){g();const z=U.attributes,F=I.getAttributes(),O=C.defaultAttributeValues;for(const j in F){const G=F[j];if(G.location>=0){let Q=z[j];if(Q===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){const te=Q.normalized,ae=Q.itemSize,W=e.get(Q);if(W===void 0)continue;const K=W.buffer,re=W.type,de=W.bytesPerElement,H=re===i.INT||re===i.UNSIGNED_INT||Q.gpuType===ya;if(Q.isInterleavedBufferAttribute){const q=Q.data,le=q.stride,xe=Q.offset;if(q.isInstancedInterleavedBuffer){for(let Se=0;Se<G.locationSize;Se++)p(G.location+Se,q.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Se=0;Se<G.locationSize;Se++)m(G.location+Se);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Se=0;Se<G.locationSize;Se++)M(G.location+Se,ae/G.locationSize,re,te,le*de,(xe+ae/G.locationSize*Se)*de,H)}else{if(Q.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)p(G.location+q,Q.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let q=0;q<G.locationSize;q++)m(G.location+q);i.bindBuffer(i.ARRAY_BUFFER,K);for(let q=0;q<G.locationSize;q++)M(G.location+q,ae/G.locationSize,re,te,ae*de,ae/G.locationSize*q*de,H)}}else if(O!==void 0){const te=O[j];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(G.location,te);break;case 3:i.vertexAttrib3fv(G.location,te);break;case 4:i.vertexAttrib4fv(G.location,te);break;default:i.vertexAttrib1fv(G.location,te)}}}}x()}function b(){R();for(const S in n){const C=n[S];for(const I in C){const U=C[I];for(const z in U)u(U[z].object),delete U[z];delete C[I]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;const C=n[S.id];for(const I in C){const U=C[I];for(const z in U)u(U[z].object),delete U[z];delete C[I]}delete n[S.id]}function A(S){for(const C in n){const I=n[C];if(I[S.id]===void 0)continue;const U=I[S.id];for(const z in U)u(U[z].object),delete U[z];delete I[S.id]}}function R(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function X0(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let _=0;_<h;_++)d+=u[_];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<c.length;_++)o(c[_],u[_],f[_]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*f[g];t.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function j0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==on&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==dn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=_>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:b,maxSamples:E}}function Y0(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new An,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||r;return r=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){const _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||_===null||_.length===0||s&&!m)s?u(null):c();else{const x=s?0:n,M=x*4;let v=p.clippingState||null;l.value=v,v=u(_,f,M,d);for(let b=0;b!==M;++b)v[b]=t[b];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,_){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=d+g*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=d;M!==g;++M,v+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function q0(i){let e=new WeakMap;function t(o,a){return a===Io?o.mapping=qi:a===Do&&(o.mapping=$i),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Io||a===Do)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new dd(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Bi=4,Bl=[.125,.215,.35,.446,.526,.582],ci=20,ao=new hu,kl=new Be;let lo=null,co=0,uo=0,ho=!1;const ai=(1+Math.sqrt(5))/2,Ni=1/ai,Vl=[new D(-ai,Ni,0),new D(ai,Ni,0),new D(-Ni,0,ai),new D(Ni,0,ai),new D(0,ai,-Ni),new D(0,ai,Ni),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],$0=new D;class da{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:a=$0}=s;lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lo,co,uo),this._renderer.xr.enabled=ho,e.scissorTest=!1,as(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===$i?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:er,format:on,colorSpace:Zi,depthBuffer:!1},r=Hl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hl(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z0(s)),this._blurMaterial=K0(s,e,t)}return r}_compileMaterial(e){const t=new ct(this._lodPlanes[0],e);this._renderer.compile(t,ao)}_sceneToCubeUV(e,t,n,r,s){const l=new Ft(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(kl),h.toneMapping=qn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const g=new As({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),m=new ct(new Kn,g);let p=!1;const x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,p=!0):(g.color.copy(kl),p=!0);for(let M=0;M<6;M++){const v=M%3;v===0?(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[M],s.y,s.z)):v===1?(l.up.set(0,0,c[M]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[M],s.z)):(l.up.set(0,c[M],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[M]));const b=this._cubeSize;as(r,v*b,M>2?b:0,b,b),h.setRenderTarget(r),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=x}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===qi||e.mapping===$i;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gl());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new ct(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;as(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ao)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Vl[(r-s-1)%Vl.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ct(this._lodPlanes[r],c),f=c.uniforms,d=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ci-1),g=s/_,m=isFinite(s)?1+Math.floor(u*g):ci;m>ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);const p=[];let x=0;for(let A=0;A<ci;++A){const R=A/g,y=Math.exp(-R*R/2);p.push(y),A===0?x+=y:A<m&&(x+=2*y)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=_,f.mipInt.value=M-n;const v=this._sizeLods[r],b=3*v*(r>M-Bi?r-M+Bi:0),E=4*(this._cubeSize-v);as(t,b,E,3*v,2*v),l.setRenderTarget(t),l.render(h,ao)}}function Z0(i){const e=[],t=[],n=[];let r=i;const s=i-Bi+1+Bl.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Bi?l=Bl[o-i+Bi-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,_=6,g=3,m=2,p=1,x=new Float32Array(g*_*d),M=new Float32Array(m*_*d),v=new Float32Array(p*_*d);for(let E=0;E<d;E++){const A=E%3*2/3-1,R=E>2?0:-1,y=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(y,g*_*E),M.set(f,m*_*E);const S=[E,E,E,E,E,E];v.set(S,p*_*E)}const b=new St;b.setAttribute("position",new an(x,g)),b.setAttribute("uv",new an(M,m)),b.setAttribute("faceIndex",new an(v,p)),e.push(b),r>Bi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Hl(i,e,t){const n=new Zn(i,e,t);return n.texture.mapping=Ss,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function as(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function K0(i,e,t){const n=new Float32Array(ci),r=new D(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Gl(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ha(),fragmentShader:`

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
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Wl(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ha(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yn,depthTest:!1,depthWrite:!1})}function Ha(){return`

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
	`}function J0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Io||l===Do,u=l===qi||l===$i;if(c||u){let h=e.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new da(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new da(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Q0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function em(i,e,t,n){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete r[f.id];const d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,_=h.attributes.position;let g=0;if(d!==null){const x=d.array;g=d.version;for(let M=0,v=x.length;M<v;M+=3){const b=x[M+0],E=x[M+1],A=x[M+2];f.push(b,E,E,A,A,b)}}else if(_!==void 0){const x=_.array;g=_.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const b=M+0,E=M+1,A=M+2;f.push(b,E,E,A,A,b)}}else return;const m=new(Bc(f)?Gc:Hc)(f,1);m.version=g;const p=s.get(h);p&&e.remove(p),s.set(h,m)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function tm(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function c(f,d,_){_!==0&&(i.drawElementsInstanced(n,d,s,f*o,_),t.update(d,n,_))}function u(f,d,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];t.update(m,n,1)}function h(f,d,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,g,0,_);let p=0;for(let x=0;x<_;x++)p+=d[x]*g[x];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function nm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function im(i,e,t){const n=new WeakMap,r=new et;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let v=0;_===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let b=a.attributes.position.count*v,E=1;b>e.maxTextureSize&&(E=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const A=new Float32Array(b*E*4*h),R=new kc(A,b,E,h);R.type=dn,R.needsUpdate=!0;const y=v*4;for(let C=0;C<h;C++){const I=p[C],U=x[C],z=M[C],F=b*E*4*C;for(let O=0;O<I.count;O++){const j=O*y;_===!0&&(r.fromBufferAttribute(I,O),A[F+j+0]=r.x,A[F+j+1]=r.y,A[F+j+2]=r.z,A[F+j+3]=0),g===!0&&(r.fromBufferAttribute(U,O),A[F+j+4]=r.x,A[F+j+5]=r.y,A[F+j+6]=r.z,A[F+j+7]=0),m===!0&&(r.fromBufferAttribute(z,O),A[F+j+8]=r.x,A[F+j+9]=r.y,A[F+j+10]=r.z,A[F+j+11]=z.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new ce(b,E)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let m=0;m<c.length;m++)_+=c[m];const g=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function rm(i,e,t,n){let r=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const fu=new Tt,Xl=new Zc(1,1),pu=new kc,mu=new Zh,_u=new Yc,jl=[],Yl=[],ql=new Float32Array(16),$l=new Float32Array(9),Zl=new Float32Array(4);function nr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=jl[r];if(s===void 0&&(s=new Float32Array(r),jl[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ws(i,e){let t=Yl[e];t===void 0&&(t=new Int32Array(e),Yl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function om(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function lm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function cm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;Zl.set(n),i.uniformMatrix2fv(this.addr,!1,Zl),Mt(t,n)}}function um(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;$l.set(n),i.uniformMatrix3fv(this.addr,!1,$l),Mt(t,n)}}function hm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(xt(t,n))return;ql.set(n),i.uniformMatrix4fv(this.addr,!1,ql),Mt(t,n)}}function dm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function _m(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function vm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function Mm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Xl.compareFunction=zc,s=Xl):s=fu,t.setTexture2D(e||s,r)}function ym(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||mu,r)}function bm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||_u,r)}function Sm(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||pu,r)}function Em(i){switch(i){case 5126:return sm;case 35664:return om;case 35665:return am;case 35666:return lm;case 35674:return cm;case 35675:return um;case 35676:return hm;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return _m;case 36294:return gm;case 36295:return vm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return Sm}}function Am(i,e){i.uniform1fv(this.addr,e)}function Tm(i,e){const t=nr(e,this.size,2);i.uniform2fv(this.addr,t)}function wm(i,e){const t=nr(e,this.size,3);i.uniform3fv(this.addr,t)}function Cm(i,e){const t=nr(e,this.size,4);i.uniform4fv(this.addr,t)}function Rm(i,e){const t=nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Pm(i,e){const t=nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Im(i,e){const t=nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Dm(i,e){i.uniform1iv(this.addr,e)}function Lm(i,e){i.uniform2iv(this.addr,e)}function Um(i,e){i.uniform3iv(this.addr,e)}function Nm(i,e){i.uniform4iv(this.addr,e)}function Fm(i,e){i.uniform1uiv(this.addr,e)}function Om(i,e){i.uniform2uiv(this.addr,e)}function zm(i,e){i.uniform3uiv(this.addr,e)}function Bm(i,e){i.uniform4uiv(this.addr,e)}function km(i,e,t){const n=this.cache,r=e.length,s=ws(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||fu,s[o])}function Vm(i,e,t){const n=this.cache,r=e.length,s=ws(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||mu,s[o])}function Hm(i,e,t){const n=this.cache,r=e.length,s=ws(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||_u,s[o])}function Gm(i,e,t){const n=this.cache,r=e.length,s=ws(t,r);xt(n,s)||(i.uniform1iv(this.addr,s),Mt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||pu,s[o])}function Wm(i){switch(i){case 5126:return Am;case 35664:return Tm;case 35665:return wm;case 35666:return Cm;case 35674:return Rm;case 35675:return Pm;case 35676:return Im;case 5124:case 35670:return Dm;case 35667:case 35671:return Lm;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Om;case 36295:return zm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Gm}}class Xm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Em(t.type)}}class jm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wm(t.type)}}class Ym{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],n)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function Kl(i,e){i.seq.push(e),i.map[e.id]=e}function qm(i,e,t){const n=i.name,r=n.length;for(fo.lastIndex=0;;){const s=fo.exec(n),o=fo.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Kl(t,c===void 0?new Xm(a,i,e):new jm(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Ym(a),Kl(t,h)),t=h}}}class _s{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);qm(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Jl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const $m=37297;let Zm=0;function Km(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Ql=new We;function Jm(i){Ze._getMatrix(Ql,Ze.workingColorSpace,i);const e=`mat3( ${Ql.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case vs:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ec(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Km(i.getShaderSource(e),a)}else return s}function Qm(i,e){const t=Jm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function e_(i,e){let t;switch(e){case ch:t="Linear";break;case uh:t="Reinhard";break;case hh:t="Cineon";break;case dh:t="ACESFilmic";break;case ph:t="AgX";break;case mh:t="Neutral";break;case fh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ls=new D;function t_(){Ze.getLuminanceCoefficients(ls);const i=ls.x.toFixed(4),e=ls.y.toFixed(4),t=ls.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function i_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function r_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function pr(i){return i!==""}function tc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const s_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fa(i){return i.replace(s_,a_)}const o_=new Map;function a_(i,e){let t=Xe[e];if(t===void 0){const n=o_.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fa(t)}const l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ic(i){return i.replace(l_,c_)}function c_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function u_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Rc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===En&&(e="SHADOWMAP_TYPE_VSM"),e}function h_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case $i:e="ENVMAP_TYPE_CUBE";break;case Ss:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $i:e="ENVMAP_MODE_REFRACTION";break}return e}function f_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ma:e="ENVMAP_BLENDING_MULTIPLY";break;case ah:e="ENVMAP_BLENDING_MIX";break;case lh:e="ENVMAP_BLENDING_ADD";break}return e}function p_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function m_(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=u_(t),c=h_(t),u=d_(t),h=f_(t),f=p_(t),d=n_(t),_=i_(s),g=r.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(m=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[rc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==qn?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Qm("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(pr).join(`
`)),o=fa(o),o=tc(o,t),o=nc(o,t),a=fa(a),a=tc(a,t),a=nc(a,t),o=ic(o),a=ic(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+m+o,v=x+p+a,b=Jl(r,r.VERTEX_SHADER,M),E=Jl(r,r.FRAGMENT_SHADER,v);r.attachShader(g,b),r.attachShader(g,E),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(C){if(i.debug.checkShaderErrors){const I=r.getProgramInfoLog(g)||"",U=r.getShaderInfoLog(b)||"",z=r.getShaderInfoLog(E)||"",F=I.trim(),O=U.trim(),j=z.trim();let G=!0,Q=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,b,E);else{const te=ec(r,b,"vertex"),ae=ec(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+te+`
`+ae)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||j==="")&&(Q=!1);Q&&(C.diagnostics={runnable:G,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:j,prefix:p}})}r.deleteShader(b),r.deleteShader(E),R=new _s(r,g),y=r_(r,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let y;this.getAttributes=function(){return y===void 0&&A(this),y};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(g,$m)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Zm++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=E,this}let __=0;class g_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new v_(e),t.set(e,n)),n}}class v_{constructor(e){this.id=__++,this.code=e,this.usedTimes=0}}function x_(i,e,t,n,r,s,o){const a=new Ia,l=new g_,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let d=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,S,C,I,U){const z=I.fog,F=U.geometry,O=y.isMeshStandardMaterial?I.environment:null,j=(y.isMeshStandardMaterial?t:e).get(y.envMap||O),G=j&&j.mapping===Ss?j.image.height:null,Q=_[y.type];y.precision!==null&&(d=r.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ae=te!==void 0?te.length:0;let W=0;F.morphAttributes.position!==void 0&&(W=1),F.morphAttributes.normal!==void 0&&(W=2),F.morphAttributes.color!==void 0&&(W=3);let K,re,de,H;if(Q){const Qe=hn[Q];K=Qe.vertexShader,re=Qe.fragmentShader}else K=y.vertexShader,re=y.fragmentShader,l.update(y),de=l.getVertexShaderID(y),H=l.getFragmentShaderID(y);const q=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),xe=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,ke=!!y.map,nt=!!y.matcap,L=!!j,De=!!y.aoMap,pe=!!y.lightMap,Ee=!!y.bumpMap,Me=!!y.normalMap,Je=!!y.displacementMap,ve=!!y.emissiveMap,ye=!!y.metalnessMap,je=!!y.roughnessMap,ut=y.anisotropy>0,P=y.clearcoat>0,T=y.dispersion>0,k=y.iridescence>0,Z=y.sheen>0,ee=y.transmission>0,$=ut&&!!y.anisotropyMap,Re=P&&!!y.clearcoatMap,ue=P&&!!y.clearcoatNormalMap,Ce=P&&!!y.clearcoatRoughnessMap,Pe=k&&!!y.iridescenceMap,se=k&&!!y.iridescenceThicknessMap,ge=Z&&!!y.sheenColorMap,Oe=Z&&!!y.sheenRoughnessMap,Ie=!!y.specularMap,me=!!y.specularColorMap,Ge=!!y.specularIntensityMap,N=ee&&!!y.transmissionMap,oe=ee&&!!y.thicknessMap,he=!!y.gradientMap,Ae=!!y.alphaMap,ne=y.alphaTest>0,J=!!y.alphaHash,we=!!y.extensions;let Ve=qn;y.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const at={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:K,fragmentShader:re,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:H,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:xe,instancingColor:xe&&U.instanceColor!==null,instancingMorph:xe&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Zi,alphaToCoverage:!!y.alphaToCoverage,map:ke,matcap:nt,envMap:L,envMapMode:L&&j.mapping,envMapCubeUVHeight:G,aoMap:De,lightMap:pe,bumpMap:Ee,normalMap:Me,displacementMap:f&&Je,emissiveMap:ve,normalMapObjectSpace:Me&&y.normalMapType===xh,normalMapTangentSpace:Me&&y.normalMapType===wa,metalnessMap:ye,roughnessMap:je,anisotropy:ut,anisotropyMap:$,clearcoat:P,clearcoatMap:Re,clearcoatNormalMap:ue,clearcoatRoughnessMap:Ce,dispersion:T,iridescence:k,iridescenceMap:Pe,iridescenceThicknessMap:se,sheen:Z,sheenColorMap:ge,sheenRoughnessMap:Oe,specularMap:Ie,specularColorMap:me,specularIntensityMap:Ge,transmission:ee,transmissionMap:N,thicknessMap:oe,gradientMap:he,opaque:y.transparent===!1&&y.blending===Hi&&y.alphaToCoverage===!1,alphaMap:Ae,alphaTest:ne,alphaHash:J,combine:y.combine,mapUv:ke&&g(y.map.channel),aoMapUv:De&&g(y.aoMap.channel),lightMapUv:pe&&g(y.lightMap.channel),bumpMapUv:Ee&&g(y.bumpMap.channel),normalMapUv:Me&&g(y.normalMap.channel),displacementMapUv:Je&&g(y.displacementMap.channel),emissiveMapUv:ve&&g(y.emissiveMap.channel),metalnessMapUv:ye&&g(y.metalnessMap.channel),roughnessMapUv:je&&g(y.roughnessMap.channel),anisotropyMapUv:$&&g(y.anisotropyMap.channel),clearcoatMapUv:Re&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:ue&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:se&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&g(y.sheenRoughnessMap.channel),specularMapUv:Ie&&g(y.specularMap.channel),specularColorMapUv:me&&g(y.specularColorMap.channel),specularIntensityMapUv:Ge&&g(y.specularIntensityMap.channel),transmissionMapUv:N&&g(y.transmissionMap.channel),thicknessMapUv:oe&&g(y.thicknessMap.channel),alphaMapUv:Ae&&g(y.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Me||ut),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(ke||Ae),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:le,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:W,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:ke&&y.map.isVideoTexture===!0&&Ze.getTransfer(y.map.colorSpace)===rt,decodeVideoTextureEmissive:ve&&y.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(y.emissiveMap.colorSpace)===rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===It,flipSided:y.side===Dt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:we&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&y.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function p(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)S.push(C),S.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(x(S,y),M(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function x(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapCubeUVHeight),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.morphAttributeCount),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function M(y,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){const S=_[y.type];let C;if(S){const I=hn[S];C=Xc.clone(I.uniforms)}else C=y.uniforms;return C}function b(y,S){let C;for(let I=0,U=u.length;I<U;I++){const z=u[I];if(z.cacheKey===S){C=z,++C.usedTimes;break}}return C===void 0&&(C=new m_(i,S,y,s),u.push(C)),C}function E(y){if(--y.usedTimes===0){const S=u.indexOf(y);u[S]=u[u.length-1],u.pop(),y.destroy()}}function A(y){l.remove(y)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:R}}function M_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function y_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function oc(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,d,_,g,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,f,d,_,g,m){const p=o(h,f,d,_,g,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function l(h,f,d,_,g,m){const p=o(h,f,d,_,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||y_),n.length>1&&n.sort(f||sc),r.length>1&&r.sort(f||sc)}function u(){for(let h=e,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function b_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new oc,i.set(n,[o])):r>=s.length?(o=new oc,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function S_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Be};break;case"SpotLight":t={position:new D,direction:new D,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function E_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let A_=0;function T_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function w_(i){const e=new S_,t=E_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const r=new D,s=new tt,o=new tt;function a(c){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,_=0,g=0,m=0,p=0,x=0,M=0,v=0,b=0,E=0,A=0;c.sort(T_);for(let y=0,S=c.length;y<S;y++){const C=c[y],I=C.color,U=C.intensity,z=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=I.r*U,h+=I.g*U,f+=I.b*U;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],U);A++}else if(C.isDirectionalLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const j=C.shadow,G=t.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=O,d++}else if(C.isSpotLight){const O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(I).multiplyScalar(U),O.distance=z,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[g]=O;const j=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,j.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[g]=j.matrix,C.castShadow){const G=t.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.spotShadow[g]=G,n.spotShadowMap[g]=F,v++}g++}else if(C.isRectAreaLight){const O=e.get(C);O.color.copy(I).multiplyScalar(U),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const j=C.shadow,G=t.get(C);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,n.pointShadow[_]=G,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=C.shadow.matrix,M++}n.point[_]=O,_++}else if(C.isHemisphereLight){const O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(U),O.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==M||R.numSpotShadows!==v||R.numSpotMaps!==b||R.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=d,R.pointLength=_,R.spotLength=g,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=M,R.numSpotShadows=v,R.numSpotMaps=b,R.numLightProbes=A,n.version=A_++)}function l(c,u){let h=0,f=0,d=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(M.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(M.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(M.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function ac(i){const e=new w_(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function C_(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new ac(i),e.set(r,[a])):s>=o.length?(a=new ac(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P_=`uniform sampler2D shadow_pass;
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
}`;function I_(i,e,t){let n=new La;const r=new ce,s=new ce,o=new et,a=new Kd({depthPacking:vh}),l=new Jd,c={},u=t.maxTextureSize,h={[$n]:Dt,[Dt]:$n,[It]:It},f=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:R_,fragmentShader:P_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const _=new St;_.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ct(_,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let p=this.type;this.render=function(E,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const y=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Yn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=p!==En&&this.type===En,z=p===En&&this.type!==En;for(let F=0,O=E.length;F<O;F++){const j=E[F],G=j.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const Q=G.getFrameExtents();if(r.multiply(Q),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,G.mapSize.y=s.y)),G.map===null||U===!0||z===!0){const ae=this.type!==En?{minFilter:Xt,magFilter:Xt}:{};G.map!==null&&G.map.dispose(),G.map=new Zn(r.x,r.y,ae),G.map.texture.name=j.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const te=G.getViewportCount();for(let ae=0;ae<te;ae++){const W=G.getViewport(ae);o.set(s.x*W.x,s.y*W.y,s.x*W.z,s.y*W.w),I.viewport(o),G.updateMatrices(j,ae),n=G.getFrustum(),v(A,R,G.camera,j,this.type)}G.isPointLightShadow!==!0&&this.type===En&&x(G,R),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(y,S,C)};function x(E,A){const R=e.update(g);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Zn(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,g,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,R,d,g,null)}function M(E,A,R,y){let S=null;const C=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)S=C;else if(S=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const I=S.uuid,U=A.uuid;let z=c[I];z===void 0&&(z={},c[I]=z);let F=z[U];F===void 0&&(F=S.clone(),z[U]=F,A.addEventListener("dispose",b)),S=F}if(S.visible=A.visible,S.wireframe=A.wireframe,y===En?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const I=i.properties.get(S);I.light=R}return S}function v(E,A,R,y,S){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===En)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);const U=e.update(E),z=E.material;if(Array.isArray(z)){const F=U.groups;for(let O=0,j=F.length;O<j;O++){const G=F[O],Q=z[G.materialIndex];if(Q&&Q.visible){const te=M(E,Q,y,S);E.onBeforeShadow(i,E,A,R,U,te,G),i.renderBufferDirect(R,null,U,te,E,G),E.onAfterShadow(i,E,A,R,U,te,G)}}}else if(z.visible){const F=M(E,z,y,S);E.onBeforeShadow(i,E,A,R,U,F,null),i.renderBufferDirect(R,null,U,F,E,null),E.onAfterShadow(i,E,A,R,U,F,null)}}const I=E.children;for(let U=0,z=I.length;U<z;U++)v(I[U],A,R,y,S)}function b(E){E.target.removeEventListener("dispose",b);for(const R in c){const y=c[R],S=E.target.uuid;S in y&&(y[S].dispose(),delete y[S])}}}const D_={[Eo]:Ao,[To]:Ro,[wo]:Po,[Yi]:Co,[Ao]:Eo,[Ro]:To,[Po]:wo,[Co]:Yi};function L_(i,e){function t(){let N=!1;const oe=new et;let he=null;const Ae=new et(0,0,0,0);return{setMask:function(ne){he!==ne&&!N&&(i.colorMask(ne,ne,ne,ne),he=ne)},setLocked:function(ne){N=ne},setClear:function(ne,J,we,Ve,at){at===!0&&(ne*=Ve,J*=Ve,we*=Ve),oe.set(ne,J,we,Ve),Ae.equals(oe)===!1&&(i.clearColor(ne,J,we,Ve),Ae.copy(oe))},reset:function(){N=!1,he=null,Ae.set(-1,0,0,0)}}}function n(){let N=!1,oe=!1,he=null,Ae=null,ne=null;return{setReversed:function(J){if(oe!==J){const we=e.get("EXT_clip_control");J?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),oe=J;const Ve=ne;ne=null,this.setClear(Ve)}},getReversed:function(){return oe},setTest:function(J){J?q(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(J){he!==J&&!N&&(i.depthMask(J),he=J)},setFunc:function(J){if(oe&&(J=D_[J]),Ae!==J){switch(J){case Eo:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case To:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case Co:i.depthFunc(i.GEQUAL);break;case Ro:i.depthFunc(i.GREATER);break;case Po:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=J}},setLocked:function(J){N=J},setClear:function(J){ne!==J&&(oe&&(J=1-J),i.clearDepth(J),ne=J)},reset:function(){N=!1,he=null,Ae=null,ne=null,oe=!1}}}function r(){let N=!1,oe=null,he=null,Ae=null,ne=null,J=null,we=null,Ve=null,at=null;return{setTest:function(Qe){N||(Qe?q(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(Qe){oe!==Qe&&!N&&(i.stencilMask(Qe),oe=Qe)},setFunc:function(Qe,vn,un){(he!==Qe||Ae!==vn||ne!==un)&&(i.stencilFunc(Qe,vn,un),he=Qe,Ae=vn,ne=un)},setOp:function(Qe,vn,un){(J!==Qe||we!==vn||Ve!==un)&&(i.stencilOp(Qe,vn,un),J=Qe,we=vn,Ve=un)},setLocked:function(Qe){N=Qe},setClear:function(Qe){at!==Qe&&(i.clearStencil(Qe),at=Qe)},reset:function(){N=!1,oe=null,he=null,Ae=null,ne=null,J=null,we=null,Ve=null,at=null}}}const s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],_=null,g=!1,m=null,p=null,x=null,M=null,v=null,b=null,E=null,A=new Be(0,0,0),R=0,y=!1,S=null,C=null,I=null,U=null,z=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,j=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=j>=1):G.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=j>=2);let Q=null,te={};const ae=i.getParameter(i.SCISSOR_BOX),W=i.getParameter(i.VIEWPORT),K=new et().fromArray(ae),re=new et().fromArray(W);function de(N,oe,he,Ae){const ne=new Uint8Array(4),J=i.createTexture();i.bindTexture(N,J),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<he;we++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(oe+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return J}const H={};H[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(i.DEPTH_TEST),o.setFunc(Yi),Ee(!1),Me(el),q(i.CULL_FACE),De(Yn);function q(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function le(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function xe(N,oe){return h[N]!==oe?(i.bindFramebuffer(N,oe),h[N]=oe,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=oe),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Se(N,oe){let he=d,Ae=!1;if(N){he=f.get(oe),he===void 0&&(he=[],f.set(oe,he));const ne=N.textures;if(he.length!==ne.length||he[0]!==i.COLOR_ATTACHMENT0){for(let J=0,we=ne.length;J<we;J++)he[J]=i.COLOR_ATTACHMENT0+J;he.length=ne.length,Ae=!0}}else he[0]!==i.BACK&&(he[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(he)}function ke(N){return _!==N?(i.useProgram(N),_=N,!0):!1}const nt={[li]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};nt[ju]=i.MIN,nt[Yu]=i.MAX;const L={[qu]:i.ZERO,[$u]:i.ONE,[Zu]:i.SRC_COLOR,[bo]:i.SRC_ALPHA,[nh]:i.SRC_ALPHA_SATURATE,[eh]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[th]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[ih]:i.CONSTANT_COLOR,[rh]:i.ONE_MINUS_CONSTANT_COLOR,[sh]:i.CONSTANT_ALPHA,[oh]:i.ONE_MINUS_CONSTANT_ALPHA};function De(N,oe,he,Ae,ne,J,we,Ve,at,Qe){if(N===Yn){g===!0&&(le(i.BLEND),g=!1);return}if(g===!1&&(q(i.BLEND),g=!0),N!==Gu){if(N!==m||Qe!==y){if((p!==li||v!==li)&&(i.blendEquation(i.FUNC_ADD),p=li,v=li),Qe)switch(N){case Hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFunc(i.ONE,i.ONE);break;case tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}x=null,M=null,b=null,E=null,A.set(0,0,0),R=0,m=N,y=Qe}return}ne=ne||oe,J=J||he,we=we||Ae,(oe!==p||ne!==v)&&(i.blendEquationSeparate(nt[oe],nt[ne]),p=oe,v=ne),(he!==x||Ae!==M||J!==b||we!==E)&&(i.blendFuncSeparate(L[he],L[Ae],L[J],L[we]),x=he,M=Ae,b=J,E=we),(Ve.equals(A)===!1||at!==R)&&(i.blendColor(Ve.r,Ve.g,Ve.b,at),A.copy(Ve),R=at),m=N,y=!1}function pe(N,oe){N.side===It?le(i.CULL_FACE):q(i.CULL_FACE);let he=N.side===Dt;oe&&(he=!he),Ee(he),N.blending===Hi&&N.transparent===!1?De(Yn):De(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const Ae=N.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ve(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(N){S!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),S=N)}function Me(N){N!==Vu?(q(i.CULL_FACE),N!==C&&(N===el?i.cullFace(i.BACK):N===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),C=N}function Je(N){N!==I&&(O&&i.lineWidth(N),I=N)}function ve(N,oe,he){N?(q(i.POLYGON_OFFSET_FILL),(U!==oe||z!==he)&&(i.polygonOffset(oe,he),U=oe,z=he)):le(i.POLYGON_OFFSET_FILL)}function ye(N){N?q(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function je(N){N===void 0&&(N=i.TEXTURE0+F-1),Q!==N&&(i.activeTexture(N),Q=N)}function ut(N,oe,he){he===void 0&&(Q===null?he=i.TEXTURE0+F-1:he=Q);let Ae=te[he];Ae===void 0&&(Ae={type:void 0,texture:void 0},te[he]=Ae),(Ae.type!==N||Ae.texture!==oe)&&(Q!==he&&(i.activeTexture(he),Q=he),i.bindTexture(N,oe||H[N]),Ae.type=N,Ae.texture=oe)}function P(){const N=te[Q];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ee(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Re(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ue(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pe(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function se(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ge(N){K.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function Oe(N){re.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),re.copy(N))}function Ie(N,oe){let he=c.get(oe);he===void 0&&(he=new WeakMap,c.set(oe,he));let Ae=he.get(N);Ae===void 0&&(Ae=i.getUniformBlockIndex(oe,N.name),he.set(N,Ae))}function me(N,oe){const Ae=c.get(oe).get(N);l.get(oe)!==Ae&&(i.uniformBlockBinding(oe,Ae,N.__bindingPointIndex),l.set(oe,Ae))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,te={},h={},f=new WeakMap,d=[],_=null,g=!1,m=null,p=null,x=null,M=null,v=null,b=null,E=null,A=new Be(0,0,0),R=0,y=!1,S=null,C=null,I=null,U=null,z=null,K.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:le,bindFramebuffer:xe,drawBuffers:Se,useProgram:ke,setBlending:De,setMaterial:pe,setFlipSided:Ee,setCullFace:Me,setLineWidth:Je,setPolygonOffset:ve,setScissorTest:ye,activeTexture:je,bindTexture:ut,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:k,texImage2D:Pe,texImage3D:se,updateUBOMapping:Ie,uniformBlockBinding:me,texStorage2D:ue,texStorage3D:Ce,texSubImage2D:Z,texSubImage3D:ee,compressedTexSubImage2D:$,compressedTexSubImage3D:Re,scissor:ge,viewport:Oe,reset:Ge}}function U_(i,e,t,n,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return d?new OffscreenCanvas(P,T):Ms("canvas")}function g(P,T,k){let Z=1;const ee=ut(P);if((ee.width>k||ee.height>k)&&(Z=k/Math.max(ee.width,ee.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const $=Math.floor(Z*ee.width),Re=Math.floor(Z*ee.height);h===void 0&&(h=_($,Re));const ue=T?_($,Re):h;return ue.width=$,ue.height=Re,ue.getContext("2d").drawImage(P,0,0,$,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+$+"x"+Re+")."),ue}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,T,k,Z,ee=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=T;if(T===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),T===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),T===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),T===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),T===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),T===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),T===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),T===i.RGBA){const Re=ee?vs:Ze.getTransfer(Z);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=Re===rt?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(P,T){let k;return P?T===null||T===fi||T===Er?k=i.DEPTH24_STENCIL8:T===dn?k=i.DEPTH32F_STENCIL8:T===Sr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===fi||T===Er?k=i.DEPTH_COMPONENT24:T===dn?k=i.DEPTH_COMPONENT32F:T===Sr&&(k=i.DEPTH_COMPONENT16),k}function b(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Xt&&P.minFilter!==Wt?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function E(P){const T=P.target;T.removeEventListener("dispose",E),R(T),T.isVideoTexture&&u.delete(T)}function A(P){const T=P.target;T.removeEventListener("dispose",A),S(T)}function R(P){const T=n.get(P);if(T.__webglInit===void 0)return;const k=P.source,Z=f.get(k);if(Z){const ee=Z[T.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&y(P),Object.keys(Z).length===0&&f.delete(k)}n.remove(P)}function y(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const k=P.source,Z=f.get(k);delete Z[T.__cacheKey],o.memory.textures--}function S(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(T.__webglFramebuffer[Z]))for(let ee=0;ee<T.__webglFramebuffer[Z].length;ee++)i.deleteFramebuffer(T.__webglFramebuffer[Z][ee]);else i.deleteFramebuffer(T.__webglFramebuffer[Z]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Z])}else{if(Array.isArray(T.__webglFramebuffer))for(let Z=0;Z<T.__webglFramebuffer.length;Z++)i.deleteFramebuffer(T.__webglFramebuffer[Z]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Z=0;Z<T.__webglColorRenderbuffer.length;Z++)T.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Z]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const k=P.textures;for(let Z=0,ee=k.length;Z<ee;Z++){const $=n.get(k[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(k[Z])}n.remove(P)}let C=0;function I(){C=0}function U(){const P=C;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),C+=1,P}function z(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function F(P,T){const k=n.get(P);if(P.isVideoTexture&&ye(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&k.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(k,P,T);return}}else P.isExternalTexture&&(k.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+T)}function O(P,T){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){H(k,P,T);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+T)}function j(P,T){const k=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&k.__version!==P.version){H(k,P,T);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+T)}function G(P,T){const k=n.get(P);if(P.version>0&&k.__version!==P.version){q(k,P,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+T)}const Q={[br]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},te={[Xt]:i.NEAREST,[_h]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Ls]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},ae={[Mh]:i.NEVER,[Th]:i.ALWAYS,[yh]:i.LESS,[zc]:i.LEQUAL,[bh]:i.EQUAL,[Ah]:i.GEQUAL,[Sh]:i.GREATER,[Eh]:i.NOTEQUAL};function W(P,T){if(T.type===dn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Wt||T.magFilter===Ls||T.magFilter===zr||T.magFilter===Cn||T.minFilter===Wt||T.minFilter===Ls||T.minFilter===zr||T.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Q[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Q[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Q[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,te[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ae[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Xt||T.minFilter!==zr&&T.minFilter!==Cn||T.type===dn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function K(P,T){let k=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",E));const Z=T.source;let ee=f.get(Z);ee===void 0&&(ee={},f.set(Z,ee));const $=z(T);if($!==P.__cacheKey){ee[$]===void 0&&(ee[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ee[$].usedTimes++;const Re=ee[P.__cacheKey];Re!==void 0&&(ee[P.__cacheKey].usedTimes--,Re.usedTimes===0&&y(T)),P.__cacheKey=$,P.__webglTexture=ee[$].texture}return k}function re(P,T,k){return Math.floor(Math.floor(P/k)/T)}function de(P,T,k,Z){const $=P.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,k,Z,T.data);else{$.sort((se,ge)=>se.start-ge.start);let Re=0;for(let se=1;se<$.length;se++){const ge=$[Re],Oe=$[se],Ie=ge.start+ge.count,me=re(Oe.start,T.width,4),Ge=re(ge.start,T.width,4);Oe.start<=Ie+1&&me===Ge&&re(Oe.start+Oe.count-1,T.width,4)===me?ge.count=Math.max(ge.count,Oe.start+Oe.count-ge.start):(++Re,$[Re]=Oe)}$.length=Re+1;const ue=i.getParameter(i.UNPACK_ROW_LENGTH),Ce=i.getParameter(i.UNPACK_SKIP_PIXELS),Pe=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let se=0,ge=$.length;se<ge;se++){const Oe=$[se],Ie=Math.floor(Oe.start/4),me=Math.ceil(Oe.count/4),Ge=Ie%T.width,N=Math.floor(Ie/T.width),oe=me,he=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),t.texSubImage2D(i.TEXTURE_2D,0,Ge,N,oe,he,k,Z,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function H(P,T,k){let Z=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Z=i.TEXTURE_3D);const ee=K(P,T),$=T.source;t.bindTexture(Z,P.__webglTexture,i.TEXTURE0+k);const Re=n.get($);if($.version!==Re.__version||ee===!0){t.activeTexture(i.TEXTURE0+k);const ue=Ze.getPrimaries(Ze.workingColorSpace),Ce=T.colorSpace===Gn?null:Ze.getPrimaries(T.colorSpace),Pe=T.colorSpace===Gn||ue===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let se=g(T.image,!1,r.maxTextureSize);se=je(T,se);const ge=s.convert(T.format,T.colorSpace),Oe=s.convert(T.type);let Ie=M(T.internalFormat,ge,Oe,T.colorSpace,T.isVideoTexture);W(Z,T);let me;const Ge=T.mipmaps,N=T.isVideoTexture!==!0,oe=Re.__version===void 0||ee===!0,he=$.dataReady,Ae=b(T,se);if(T.isDepthTexture)Ie=v(T.format===Tr,T.type),oe&&(N?t.texStorage2D(i.TEXTURE_2D,1,Ie,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,Ie,se.width,se.height,0,ge,Oe,null));else if(T.isDataTexture)if(Ge.length>0){N&&oe&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,Ge[0].width,Ge[0].height);for(let ne=0,J=Ge.length;ne<J;ne++)me=Ge[ne],N?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,ge,Oe,me.data):t.texImage2D(i.TEXTURE_2D,ne,Ie,me.width,me.height,0,ge,Oe,me.data);T.generateMipmaps=!1}else N?(oe&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,se.width,se.height),he&&de(T,se,ge,Oe)):t.texImage2D(i.TEXTURE_2D,0,Ie,se.width,se.height,0,ge,Oe,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){N&&oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ie,Ge[0].width,Ge[0].height,se.depth);for(let ne=0,J=Ge.length;ne<J;ne++)if(me=Ge[ne],T.format!==on)if(ge!==null)if(N){if(he)if(T.layerUpdates.size>0){const we=zl(me.width,me.height,T.format,T.type);for(const Ve of T.layerUpdates){const at=me.data.subarray(Ve*we/me.data.BYTES_PER_ELEMENT,(Ve+1)*we/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ve,me.width,me.height,1,ge,at)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,se.depth,ge,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,Ie,me.width,me.height,se.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?he&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,me.width,me.height,se.depth,ge,Oe,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,Ie,me.width,me.height,se.depth,0,ge,Oe,me.data)}else{N&&oe&&t.texStorage2D(i.TEXTURE_2D,Ae,Ie,Ge[0].width,Ge[0].height);for(let ne=0,J=Ge.length;ne<J;ne++)me=Ge[ne],T.format!==on?ge!==null?N?he&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,ge,me.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,Ie,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,me.width,me.height,ge,Oe,me.data):t.texImage2D(i.TEXTURE_2D,ne,Ie,me.width,me.height,0,ge,Oe,me.data)}else if(T.isDataArrayTexture)if(N){if(oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,Ie,se.width,se.height,se.depth),he)if(T.layerUpdates.size>0){const ne=zl(se.width,se.height,T.format,T.type);for(const J of T.layerUpdates){const we=se.data.subarray(J*ne/se.data.BYTES_PER_ELEMENT,(J+1)*ne/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,se.width,se.height,1,ge,Oe,we)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ge,Oe,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ie,se.width,se.height,se.depth,0,ge,Oe,se.data);else if(T.isData3DTexture)N?(oe&&t.texStorage3D(i.TEXTURE_3D,Ae,Ie,se.width,se.height,se.depth),he&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ge,Oe,se.data)):t.texImage3D(i.TEXTURE_3D,0,Ie,se.width,se.height,se.depth,0,ge,Oe,se.data);else if(T.isFramebufferTexture){if(oe)if(N)t.texStorage2D(i.TEXTURE_2D,Ae,Ie,se.width,se.height);else{let ne=se.width,J=se.height;for(let we=0;we<Ae;we++)t.texImage2D(i.TEXTURE_2D,we,Ie,ne,J,0,ge,Oe,null),ne>>=1,J>>=1}}else if(Ge.length>0){if(N&&oe){const ne=ut(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Ae,Ie,ne.width,ne.height)}for(let ne=0,J=Ge.length;ne<J;ne++)me=Ge[ne],N?he&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,ge,Oe,me):t.texImage2D(i.TEXTURE_2D,ne,Ie,ge,Oe,me);T.generateMipmaps=!1}else if(N){if(oe){const ne=ut(se);t.texStorage2D(i.TEXTURE_2D,Ae,Ie,ne.width,ne.height)}he&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge,Oe,se)}else t.texImage2D(i.TEXTURE_2D,0,Ie,ge,Oe,se);m(T)&&p(Z),Re.__version=$.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function q(P,T,k){if(T.image.length!==6)return;const Z=K(P,T),ee=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+k);const $=n.get(ee);if(ee.version!==$.__version||Z===!0){t.activeTexture(i.TEXTURE0+k);const Re=Ze.getPrimaries(Ze.workingColorSpace),ue=T.colorSpace===Gn?null:Ze.getPrimaries(T.colorSpace),Ce=T.colorSpace===Gn||Re===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);const Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,se=T.image[0]&&T.image[0].isDataTexture,ge=[];for(let J=0;J<6;J++)!Pe&&!se?ge[J]=g(T.image[J],!0,r.maxCubemapSize):ge[J]=se?T.image[J].image:T.image[J],ge[J]=je(T,ge[J]);const Oe=ge[0],Ie=s.convert(T.format,T.colorSpace),me=s.convert(T.type),Ge=M(T.internalFormat,Ie,me,T.colorSpace),N=T.isVideoTexture!==!0,oe=$.__version===void 0||Z===!0,he=ee.dataReady;let Ae=b(T,Oe);W(i.TEXTURE_CUBE_MAP,T);let ne;if(Pe){N&&oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Ge,Oe.width,Oe.height);for(let J=0;J<6;J++){ne=ge[J].mipmaps;for(let we=0;we<ne.length;we++){const Ve=ne[we];T.format!==on?Ie!==null?N?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,0,0,Ve.width,Ve.height,Ie,Ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,Ge,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,0,0,Ve.width,Ve.height,Ie,me,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we,Ge,Ve.width,Ve.height,0,Ie,me,Ve.data)}}}else{if(ne=T.mipmaps,N&&oe){ne.length>0&&Ae++;const J=ut(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,Ge,J.width,J.height)}for(let J=0;J<6;J++)if(se){N?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ge[J].width,ge[J].height,Ie,me,ge[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ge,ge[J].width,ge[J].height,0,Ie,me,ge[J].data);for(let we=0;we<ne.length;we++){const at=ne[we].image[J].image;N?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,0,0,at.width,at.height,Ie,me,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,Ge,at.width,at.height,0,Ie,me,at.data)}}else{N?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ie,me,ge[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Ge,Ie,me,ge[J]);for(let we=0;we<ne.length;we++){const Ve=ne[we];N?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,0,0,Ie,me,Ve.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,we+1,Ge,Ie,me,Ve.image[J])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),$.__version=ee.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function le(P,T,k,Z,ee,$){const Re=s.convert(k.format,k.colorSpace),ue=s.convert(k.type),Ce=M(k.internalFormat,Re,ue,k.colorSpace),Pe=n.get(T),se=n.get(k);if(se.__renderTarget=T,!Pe.__hasExternalTextures){const ge=Math.max(1,T.width>>$),Oe=Math.max(1,T.height>>$);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,$,Ce,ge,Oe,T.depth,0,Re,ue,null):t.texImage2D(ee,$,Ce,ge,Oe,0,Re,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ve(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,ee,se.__webglTexture,0,Je(T)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,ee,se.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(P,T,k){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const Z=T.depthTexture,ee=Z&&Z.isDepthTexture?Z.type:null,$=v(T.stencilBuffer,ee),Re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Je(T);ve(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,$,T.width,T.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,$,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,$,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,P)}else{const Z=T.textures;for(let ee=0;ee<Z.length;ee++){const $=Z[ee],Re=s.convert($.format,$.colorSpace),ue=s.convert($.type),Ce=M($.internalFormat,Re,ue,$.colorSpace),Pe=Je(T);k&&ve(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,Ce,T.width,T.height):ve(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pe,Ce,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(T.depthTexture);Z.__renderTarget=T,(!Z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const ee=Z.__webglTexture,$=Je(T);if(T.depthTexture.format===Ar)ve(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(T.depthTexture.format===Tr)ve(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function ke(P){const T=n.get(P),k=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Z){const ee=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Z.removeEventListener("dispose",ee)};Z.addEventListener("dispose",ee),T.__depthDisposeCallback=ee}T.__boundDepthTexture=Z}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const Z=P.texture.mipmaps;Z&&Z.length>0?Se(T.__webglFramebuffer[0],P):Se(T.__webglFramebuffer,P)}else if(k){T.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Z]),T.__webglDepthbuffer[Z]===void 0)T.__webglDepthbuffer[Z]=i.createRenderbuffer(),xe(T.__webglDepthbuffer[Z],P,!1);else{const ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,$)}}else{const Z=P.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),xe(T.__webglDepthbuffer,P,!1);else{const ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(P,T,k){const Z=n.get(P);T!==void 0&&le(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ke(P)}function L(P){const T=P.texture,k=n.get(P),Z=n.get(T);P.addEventListener("dispose",A);const ee=P.textures,$=P.isWebGLCubeRenderTarget===!0,Re=ee.length>1;if(Re||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=T.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let Ce=0;Ce<T.mipmaps.length;Ce++)k.__webglFramebuffer[ue][Ce]=i.createFramebuffer()}else k.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<T.mipmaps.length;ue++)k.__webglFramebuffer[ue]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Re)for(let ue=0,Ce=ee.length;ue<Ce;ue++){const Pe=n.get(ee[ue]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&ve(P)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<ee.length;ue++){const Ce=ee[ue];k.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);const Pe=s.convert(Ce.format,Ce.colorSpace),se=s.convert(Ce.type),ge=M(Ce.internalFormat,Pe,se,Ce.colorSpace,P.isXRRenderTarget===!0),Oe=Je(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,ge,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(k.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),W(i.TEXTURE_CUBE_MAP,T);for(let ue=0;ue<6;ue++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)le(k.__webglFramebuffer[ue][Ce],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce);else le(k.__webglFramebuffer[ue],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(T)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ue=0,Ce=ee.length;ue<Ce;ue++){const Pe=ee[ue],se=n.get(Pe);let ge=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,se.__webglTexture),W(ge,Pe),le(k.__webglFramebuffer,P,Pe,i.COLOR_ATTACHMENT0+ue,ge,0),m(Pe)&&p(ge)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,Z.__webglTexture),W(ue,T),T.mipmaps&&T.mipmaps.length>0)for(let Ce=0;Ce<T.mipmaps.length;Ce++)le(k.__webglFramebuffer[Ce],P,T,i.COLOR_ATTACHMENT0,ue,Ce);else le(k.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,ue,0);m(T)&&p(ue),t.unbindTexture()}P.depthBuffer&&ke(P)}function De(P){const T=P.textures;for(let k=0,Z=T.length;k<Z;k++){const ee=T[k];if(m(ee)){const $=x(P),Re=n.get(ee).__webglTexture;t.bindTexture($,Re),p($),t.unbindTexture()}}}const pe=[],Ee=[];function Me(P){if(P.samples>0){if(ve(P)===!1){const T=P.textures,k=P.width,Z=P.height;let ee=i.COLOR_BUFFER_BIT;const $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(P),ue=T.length>1;if(ue)for(let Pe=0;Pe<T.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Ce=P.texture.mipmaps;Ce&&Ce.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const se=n.get(T[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,ee,i.NEAREST),l===!0&&(pe.length=0,Ee.length=0,pe.push(i.COLOR_ATTACHMENT0+Pe),P.depthBuffer&&P.resolveDepthBuffer===!1&&(pe.push($),Ee.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Pe=0;Pe<T.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Pe]);const se=n.get(T[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,se,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Je(P){return Math.min(r.maxSamples,P.samples)}function ve(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ye(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function je(P,T){const k=P.colorSpace,Z=P.format,ee=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||k!==Zi&&k!==Gn&&(Ze.getTransfer(k)===rt?(Z!==on||ee!==ln)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),T}function ut(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=G,this.rebindTextures=nt,this.setupRenderTarget=L,this.updateRenderTargetMipmap=De,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=le,this.useMultisampledRTT=ve}function N_(i,e){function t(n,r=Gn){let s;const o=Ze.getTransfer(r);if(n===ln)return i.UNSIGNED_BYTE;if(n===ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return i.BYTE;if(n===Dc)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===ya)return i.INT;if(n===fi)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===er)return i.HALF_FLOAT;if(n===Nc)return i.ALPHA;if(n===Fc)return i.RGB;if(n===on)return i.RGBA;if(n===Ar)return i.DEPTH_COMPONENT;if(n===Tr)return i.DEPTH_STENCIL;if(n===Es)return i.RED;if(n===Ea)return i.RED_INTEGER;if(n===Oc)return i.RG;if(n===Aa)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===ds||n===fs||n===ps||n===ms)if(o===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ds)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ms)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ds)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ps)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ms)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Uo||n===No||n===Fo||n===Oo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Uo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===No)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Oo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zo||n===Bo||n===ko)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===zo||n===Bo)return o===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ko)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===jo||n===Yo||n===qo||n===$o||n===Zo||n===Ko||n===Jo||n===Qo||n===ea)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Vo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ho)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Go)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qo)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ea)return o===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===na||n===ia)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ta)return o===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===na)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ia)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ra||n===sa||n===oa||n===aa)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ra)return s.COMPRESSED_RED_RGTC1_EXT;if(n===sa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===aa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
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

}`;class z_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Kc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new _n({vertexShader:F_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ct(new Nr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class B_ extends gi{constructor(e,t){super();const n=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,_=null;const g=typeof XRWebGLBinding<"u",m=new z_,p={},x=t.getContextAttributes();let M=null,v=null;const b=[],E=[],A=new ce;let R=null;const y=new Ft;y.viewport=new et;const S=new Ft;S.viewport=new et;const C=[y,S],I=new rf;let U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let q=b[H];return q===void 0&&(q=new eo,b[H]=q),q.getTargetRaySpace()},this.getControllerGrip=function(H){let q=b[H];return q===void 0&&(q=new eo,b[H]=q),q.getGripSpace()},this.getHand=function(H){let q=b[H];return q===void 0&&(q=new eo,b[H]=q),q.getHandSpace()};function F(H){const q=E.indexOf(H.inputSource);if(q===-1)return;const le=b[q];le!==void 0&&(le.update(H.inputSource,H.frame,c||o),le.dispatchEvent({type:H.type,data:H.inputSource}))}function O(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",j);for(let H=0;H<b.length;H++){const q=E[H];q!==null&&(E[H]=null,b[H].disconnect(q))}U=null,z=null,m.reset();for(const H in p)delete p[H];e.setRenderTarget(M),d=null,f=null,h=null,r=null,v=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(M=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",O),r.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(A),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,xe=null,Se=null;x.depth&&(Se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=x.stencil?Tr:Ar,xe=x.stencil?Er:fi);const ke={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(ke),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Zn(f.textureWidth,f.textureHeight,{format:on,type:ln,depthTexture:new Zc(f.textureWidth,f.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,le),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Zn(d.framebufferWidth,d.framebufferHeight,{format:on,type:ln,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),de.setContext(r),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(H){for(let q=0;q<H.removed.length;q++){const le=H.removed[q],xe=E.indexOf(le);xe>=0&&(E[xe]=null,b[xe].disconnect(le))}for(let q=0;q<H.added.length;q++){const le=H.added[q];let xe=E.indexOf(le);if(xe===-1){for(let ke=0;ke<b.length;ke++)if(ke>=E.length){E.push(le),xe=ke;break}else if(E[ke]===null){E[ke]=le,xe=ke;break}if(xe===-1)break}const Se=b[xe];Se&&Se.connect(le)}}const G=new D,Q=new D;function te(H,q,le){G.setFromMatrixPosition(q.matrixWorld),Q.setFromMatrixPosition(le.matrixWorld);const xe=G.distanceTo(Q),Se=q.projectionMatrix.elements,ke=le.projectionMatrix.elements,nt=Se[14]/(Se[10]-1),L=Se[14]/(Se[10]+1),De=(Se[9]+1)/Se[5],pe=(Se[9]-1)/Se[5],Ee=(Se[8]-1)/Se[0],Me=(ke[8]+1)/ke[0],Je=nt*Ee,ve=nt*Me,ye=xe/(-Ee+Me),je=ye*-Ee;if(q.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(je),H.translateZ(ye),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Se[10]===-1)H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const ut=nt+ye,P=L+ye,T=Je-je,k=ve+(xe-je),Z=De*L/P*ut,ee=pe*L/P*ut;H.projectionMatrix.makePerspective(T,k,Z,ee,ut,P),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function ae(H,q){q===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(q.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let q=H.near,le=H.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(le=m.depthFar)),I.near=S.near=y.near=q,I.far=S.far=y.far=le,(U!==I.near||z!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,z=I.far),I.layers.mask=H.layers.mask|6,y.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;const xe=H.parent,Se=I.cameras;ae(I,xe);for(let ke=0;ke<Se.length;ke++)ae(Se[ke],xe);Se.length===2?te(I,y,S):I.projectionMatrix.copy(y.projectionMatrix),W(H,I,xe)};function W(H,q,le){le===null?H.matrix.copy(q.matrixWorld):(H.matrix.copy(le.matrixWorld),H.matrix.invert(),H.matrix.multiply(q.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(q.projectionMatrix),H.projectionMatrixInverse.copy(q.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=wr*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(H){return p[H]};let K=null;function re(H,q){if(u=q.getViewerPose(c||o),_=q,u!==null){const le=u.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let xe=!1;le.length!==I.cameras.length&&(I.cameras.length=0,xe=!0);for(let L=0;L<le.length;L++){const De=le[L];let pe=null;if(d!==null)pe=d.getViewport(De);else{const Me=h.getViewSubImage(f,De);pe=Me.viewport,L===0&&(e.setRenderTargetTextures(v,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(v))}let Ee=C[L];Ee===void 0&&(Ee=new Ft,Ee.layers.enable(L),Ee.viewport=new et,C[L]=Ee),Ee.matrix.fromArray(De.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(De.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(pe.x,pe.y,pe.width,pe.height),L===0&&(I.matrix.copy(Ee.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),xe===!0&&I.cameras.push(Ee)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const L=h.getDepthInformation(le[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(Se&&Se.includes("camera-access")&&g){e.state.unbindTexture(),h=n.getBinding();for(let L=0;L<le.length;L++){const De=le[L].camera;if(De){let pe=p[De];pe||(pe=new Kc,p[De]=pe);const Ee=h.getCameraImage(De);pe.sourceTexture=Ee}}}}for(let le=0;le<b.length;le++){const xe=E[le],Se=b[le];xe!==null&&Se!==void 0&&Se.update(xe,q,c||o)}K&&K(H,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),_=null}const de=new du;de.setAnimationLoop(re),this.setAnimationLoop=function(H){K=H},this.dispose=function(){}}}const oi=new cn,k_=new tt;function V_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Dt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Dt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,oi.copy(v),oi.x*=-1,oi.y*=-1,oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(k_.makeRotationFromEuler(oi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function H_(i,e,t,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=r[x.id];v===void 0&&(_(x),v=u(x),r[x.id]=v,x.addEventListener("dispose",m));const b=M.program;n.updateUBOMapping(x,b);const E=e.render.frame;s[x.id]!==E&&(f(x),s[x.id]=E)}function u(x){const M=h();x.__bindingPointIndex=M;const v=i.createBuffer(),b=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const M=r[x.id],v=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,A=v.length;E<A;E++){const R=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,S=R.length;y<S;y++){const C=R[y];if(d(C,E,y,b)===!0){const I=C.__offset,U=Array.isArray(C.value)?C.value:[C.value];let z=0;for(let F=0;F<U.length;F++){const O=U[F],j=g(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,I+z,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,M,v,b){const E=x.value,A=M+"_"+v;if(b[A]===void 0)return typeof E=="number"||typeof E=="boolean"?b[A]=E:b[A]=E.clone(),!0;{const R=b[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return b[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function _(x){const M=x.uniforms;let v=0;const b=16;for(let A=0,R=M.length;A<R;A++){const y=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,C=y.length;S<C;S++){const I=y[S],U=Array.isArray(I.value)?I.value:[I.value];for(let z=0,F=U.length;z<F;z++){const O=U[z],j=g(O),G=v%b,Q=G%j.boundary,te=G+Q;v+=Q,te!==0&&b-te<j.storage&&(v+=b-te),I.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=j.storage}}}const E=v%b;return E>0&&(v+=b-E),x.__size=v,x.__cache={},this}function g(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function p(){for(const x in r)i.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class G_{constructor(e={}){const{canvas:t=Gh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let b=!1;this._outputColorSpace=Nt;let E=0,A=0,R=null,y=-1,S=null;const C=new et,I=new et;let U=null;const z=new Be(0);let F=0,O=t.width,j=t.height,G=1,Q=null,te=null;const ae=new et(0,0,O,j),W=new et(0,0,O,j);let K=!1;const re=new La;let de=!1,H=!1;const q=new tt,le=new D,xe=new et,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ke=!1;function nt(){return R===null?G:1}let L=n;function De(w,B){return t.getContext(w,B)}try{const w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xa}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",ne,!1),L===null){const B="webgl2";if(L=De(B,w),L===null)throw De(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let pe,Ee,Me,Je,ve,ye,je,ut,P,T,k,Z,ee,$,Re,ue,Ce,Pe,se,ge,Oe,Ie,me,Ge;function N(){pe=new Q0(L),pe.init(),Ie=new N_(L,pe),Ee=new j0(L,pe,e,Ie),Me=new L_(L,pe),Ee.reversedDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),Je=new nm(L),ve=new M_,ye=new U_(L,pe,Me,ve,Ee,Ie,Je),je=new q0(v),ut=new J0(v),P=new lf(L),me=new W0(L,P),T=new em(L,P,Je,me),k=new rm(L,T,P,Je),se=new im(L,Ee,ye),ue=new Y0(ve),Z=new x_(v,je,ut,pe,Ee,me,ue),ee=new V_(v,ve),$=new b_,Re=new C_(pe),Pe=new G0(v,je,ut,Me,k,d,l),Ce=new I_(v,k,Ee),Ge=new H_(L,Je,Ee,Me),ge=new X0(L,pe,Je),Oe=new tm(L,pe,Je),Je.programs=Z.programs,v.capabilities=Ee,v.extensions=pe,v.properties=ve,v.renderLists=$,v.shadowMap=Ce,v.state=Me,v.info=Je}N();const oe=new B_(v,L);this.xr=oe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const w=pe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=pe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(w){w!==void 0&&(G=w,this.setSize(O,j,!1))},this.getSize=function(w){return w.set(O,j)},this.setSize=function(w,B,X=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,j=B,t.width=Math.floor(w*G),t.height=Math.floor(B*G),X===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(O*G,j*G).floor()},this.setDrawingBufferSize=function(w,B,X){O=w,j=B,G=X,t.width=Math.floor(w*X),t.height=Math.floor(B*X),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(C)},this.getViewport=function(w){return w.copy(ae)},this.setViewport=function(w,B,X,Y){w.isVector4?ae.set(w.x,w.y,w.z,w.w):ae.set(w,B,X,Y),Me.viewport(C.copy(ae).multiplyScalar(G).round())},this.getScissor=function(w){return w.copy(W)},this.setScissor=function(w,B,X,Y){w.isVector4?W.set(w.x,w.y,w.z,w.w):W.set(w,B,X,Y),Me.scissor(I.copy(W).multiplyScalar(G).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(w){Me.setScissorTest(K=w)},this.setOpaqueSort=function(w){Q=w},this.setTransparentSort=function(w){te=w},this.getClearColor=function(w){return w.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,X=!0){let Y=0;if(w){let V=!1;if(R!==null){const ie=R.texture.format;V=ie===Ta||ie===Aa||ie===Ea}if(V){const ie=R.texture.type,_e=ie===ln||ie===fi||ie===Sr||ie===Er||ie===ba||ie===Sa,Te=Pe.getClearColor(),be=Pe.getClearAlpha(),Fe=Te.r,ze=Te.g,Le=Te.b;_e?(_[0]=Fe,_[1]=ze,_[2]=Le,_[3]=be,L.clearBufferuiv(L.COLOR,0,_)):(g[0]=Fe,g[1]=ze,g[2]=Le,g[3]=be,L.clearBufferiv(L.COLOR,0,g))}else Y|=L.COLOR_BUFFER_BIT}B&&(Y|=L.DEPTH_BUFFER_BIT),X&&(Y|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",ne,!1),Pe.dispose(),$.dispose(),Re.dispose(),ve.dispose(),je.dispose(),ut.dispose(),k.dispose(),me.dispose(),Ge.dispose(),Z.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",un),oe.removeEventListener("sessionend",qa),Qn.stop()};function he(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=Je.autoReset,B=Ce.enabled,X=Ce.autoUpdate,Y=Ce.needsUpdate,V=Ce.type;N(),Je.autoReset=w,Ce.enabled=B,Ce.autoUpdate=X,Ce.needsUpdate=Y,Ce.type=V}function ne(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function J(w){const B=w.target;B.removeEventListener("dispose",J),we(B)}function we(w){Ve(w),ve.remove(w)}function Ve(w){const B=ve.get(w).programs;B!==void 0&&(B.forEach(function(X){Z.releaseProgram(X)}),w.isShaderMaterial&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,X,Y,V,ie){B===null&&(B=Se);const _e=V.isMesh&&V.matrixWorld.determinant()<0,Te=Uu(w,B,X,Y,V);Me.setMaterial(Y,_e);let be=X.index,Fe=1;if(Y.wireframe===!0){if(be=T.getWireframeAttribute(X),be===void 0)return;Fe=2}const ze=X.drawRange,Le=X.attributes.position;let Ye=ze.start*Fe,it=(ze.start+ze.count)*Fe;ie!==null&&(Ye=Math.max(Ye,ie.start*Fe),it=Math.min(it,(ie.start+ie.count)*Fe)),be!==null?(Ye=Math.max(Ye,0),it=Math.min(it,be.count)):Le!=null&&(Ye=Math.max(Ye,0),it=Math.min(it,Le.count));const pt=it-Ye;if(pt<0||pt===1/0)return;me.setup(V,Y,Te,X,be);let lt,ot=ge;if(be!==null&&(lt=P.get(be),ot=Oe,ot.setIndex(lt)),V.isMesh)Y.wireframe===!0?(Me.setLineWidth(Y.wireframeLinewidth*nt()),ot.setMode(L.LINES)):ot.setMode(L.TRIANGLES);else if(V.isLine){let Ne=Y.linewidth;Ne===void 0&&(Ne=1),Me.setLineWidth(Ne*nt()),V.isLineSegments?ot.setMode(L.LINES):V.isLineLoop?ot.setMode(L.LINE_LOOP):ot.setMode(L.LINE_STRIP)}else V.isPoints?ot.setMode(L.POINTS):V.isSprite&&ot.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Ne=V._multiDrawStarts,ht=V._multiDrawCounts,$e=V._multiDrawCount,Ot=be?P.get(be).bytesPerElement:1,Mi=ve.get(Y).currentProgram.getUniforms();for(let zt=0;zt<$e;zt++)Mi.setValue(L,"_gl_DrawID",zt),ot.render(Ne[zt]/Ot,ht[zt])}else if(V.isInstancedMesh)ot.renderInstances(Ye,pt,V.count);else if(X.isInstancedBufferGeometry){const Ne=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,ht=Math.min(X.instanceCount,Ne);ot.renderInstances(Ye,pt,ht)}else ot.render(Ye,pt)};function at(w,B,X){w.transparent===!0&&w.side===It&&w.forceSinglePass===!1?(w.side=Dt,w.needsUpdate=!0,Or(w,B,X),w.side=$n,w.needsUpdate=!0,Or(w,B,X),w.side=It):Or(w,B,X)}this.compile=function(w,B,X=null){X===null&&(X=w),p=Re.get(X),p.init(B),M.push(p),X.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const Y=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ie=V.material;if(ie)if(Array.isArray(ie))for(let _e=0;_e<ie.length;_e++){const Te=ie[_e];at(Te,X,V),Y.add(Te)}else at(ie,X,V),Y.add(ie)}),p=M.pop(),Y},this.compileAsync=function(w,B,X=null){const Y=this.compile(w,B,X);return new Promise(V=>{function ie(){if(Y.forEach(function(_e){ve.get(_e).currentProgram.isReady()&&Y.delete(_e)}),Y.size===0){V(w);return}setTimeout(ie,10)}pe.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Qe=null;function vn(w){Qe&&Qe(w)}function un(){Qn.stop()}function qa(){Qn.start()}const Qn=new du;Qn.setAnimationLoop(vn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(w){Qe=w,oe.setAnimationLoop(w),w===null?Qn.stop():Qn.start()},oe.addEventListener("sessionstart",un),oe.addEventListener("sessionend",qa),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(B),B=oe.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,B,R),p=Re.get(w,M.length),p.init(B),M.push(p),q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),re.setFromProjectionMatrix(q,fn,B.reversedDepth),H=this.localClippingEnabled,de=ue.init(this.clippingPlanes,H),m=$.get(w,x.length),m.init(),x.push(m),oe.enabled===!0&&oe.isPresenting===!0){const ie=v.xr.getDepthSensingMesh();ie!==null&&Is(ie,B,-1/0,v.sortObjects)}Is(w,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,te),ke=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ke&&Pe.addToRenderList(m,w),this.info.render.frame++,de===!0&&ue.beginShadows();const X=p.state.shadowsArray;Ce.render(X,w,B),de===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=m.opaque,V=m.transmissive;if(p.setupLights(),B.isArrayCamera){const ie=B.cameras;if(V.length>0)for(let _e=0,Te=ie.length;_e<Te;_e++){const be=ie[_e];Za(Y,V,w,be)}ke&&Pe.render(w);for(let _e=0,Te=ie.length;_e<Te;_e++){const be=ie[_e];$a(m,w,be,be.viewport)}}else V.length>0&&Za(Y,V,w,B),ke&&Pe.render(w),$a(m,w,B);R!==null&&A===0&&(ye.updateMultisampleRenderTarget(R),ye.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,B),me.resetDefaultState(),y=-1,S=null,M.pop(),M.length>0?(p=M[M.length-1],de===!0&&ue.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Is(w,B,X,Y){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||re.intersectsSprite(w)){Y&&xe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(q);const _e=k.update(w),Te=w.material;Te.visible&&m.push(w,_e,Te,X,xe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||re.intersectsObject(w))){const _e=k.update(w),Te=w.material;if(Y&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),xe.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),xe.copy(_e.boundingSphere.center)),xe.applyMatrix4(w.matrixWorld).applyMatrix4(q)),Array.isArray(Te)){const be=_e.groups;for(let Fe=0,ze=be.length;Fe<ze;Fe++){const Le=be[Fe],Ye=Te[Le.materialIndex];Ye&&Ye.visible&&m.push(w,_e,Ye,X,xe.z,Le)}}else Te.visible&&m.push(w,_e,Te,X,xe.z,null)}}const ie=w.children;for(let _e=0,Te=ie.length;_e<Te;_e++)Is(ie[_e],B,X,Y)}function $a(w,B,X,Y){const V=w.opaque,ie=w.transmissive,_e=w.transparent;p.setupLightsView(X),de===!0&&ue.setGlobalState(v.clippingPlanes,X),Y&&Me.viewport(C.copy(Y)),V.length>0&&Fr(V,B,X),ie.length>0&&Fr(ie,B,X),_e.length>0&&Fr(_e,B,X),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Za(w,B,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Zn(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?er:ln,minFilter:Cn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const ie=p.state.transmissionRenderTarget[Y.id],_e=Y.viewport||C;ie.setSize(_e.z*v.transmissionResolutionScale,_e.w*v.transmissionResolutionScale);const Te=v.getRenderTarget(),be=v.getActiveCubeFace(),Fe=v.getActiveMipmapLevel();v.setRenderTarget(ie),v.getClearColor(z),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),ke&&Pe.render(X);const ze=v.toneMapping;v.toneMapping=qn;const Le=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),de===!0&&ue.setGlobalState(v.clippingPlanes,Y),Fr(w,X,Y),ye.updateMultisampleRenderTarget(ie),ye.updateRenderTargetMipmap(ie),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let it=0,pt=B.length;it<pt;it++){const lt=B[it],ot=lt.object,Ne=lt.geometry,ht=lt.material,$e=lt.group;if(ht.side===It&&ot.layers.test(Y.layers)){const Ot=ht.side;ht.side=Dt,ht.needsUpdate=!0,Ka(ot,X,Y,Ne,ht,$e),ht.side=Ot,ht.needsUpdate=!0,Ye=!0}}Ye===!0&&(ye.updateMultisampleRenderTarget(ie),ye.updateRenderTargetMipmap(ie))}v.setRenderTarget(Te,be,Fe),v.setClearColor(z,F),Le!==void 0&&(Y.viewport=Le),v.toneMapping=ze}function Fr(w,B,X){const Y=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ie=w.length;V<ie;V++){const _e=w[V],Te=_e.object,be=_e.geometry,Fe=_e.group;let ze=_e.material;ze.allowOverride===!0&&Y!==null&&(ze=Y),Te.layers.test(X.layers)&&Ka(Te,B,X,be,ze,Fe)}}function Ka(w,B,X,Y,V,ie){w.onBeforeRender(v,B,X,Y,V,ie),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(v,B,X,Y,w,ie),V.transparent===!0&&V.side===It&&V.forceSinglePass===!1?(V.side=Dt,V.needsUpdate=!0,v.renderBufferDirect(X,B,Y,V,w,ie),V.side=$n,V.needsUpdate=!0,v.renderBufferDirect(X,B,Y,V,w,ie),V.side=It):v.renderBufferDirect(X,B,Y,V,w,ie),w.onAfterRender(v,B,X,Y,V,ie)}function Or(w,B,X){B.isScene!==!0&&(B=Se);const Y=ve.get(w),V=p.state.lights,ie=p.state.shadowsArray,_e=V.state.version,Te=Z.getParameters(w,V.state,ie,B,X),be=Z.getProgramCacheKey(Te);let Fe=Y.programs;Y.environment=w.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(w.isMeshStandardMaterial?ut:je).get(w.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Fe===void 0&&(w.addEventListener("dispose",J),Fe=new Map,Y.programs=Fe);let ze=Fe.get(be);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===_e)return Qa(w,Te),ze}else Te.uniforms=Z.getUniforms(w),w.onBeforeCompile(Te,v),ze=Z.acquireProgram(Te,be),Fe.set(be,ze),Y.uniforms=Te.uniforms;const Le=Y.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Le.clippingPlanes=ue.uniform),Qa(w,Te),Y.needsLights=Fu(w),Y.lightsStateVersion=_e,Y.needsLights&&(Le.ambientLightColor.value=V.state.ambient,Le.lightProbe.value=V.state.probe,Le.directionalLights.value=V.state.directional,Le.directionalLightShadows.value=V.state.directionalShadow,Le.spotLights.value=V.state.spot,Le.spotLightShadows.value=V.state.spotShadow,Le.rectAreaLights.value=V.state.rectArea,Le.ltc_1.value=V.state.rectAreaLTC1,Le.ltc_2.value=V.state.rectAreaLTC2,Le.pointLights.value=V.state.point,Le.pointLightShadows.value=V.state.pointShadow,Le.hemisphereLights.value=V.state.hemi,Le.directionalShadowMap.value=V.state.directionalShadowMap,Le.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Le.spotShadowMap.value=V.state.spotShadowMap,Le.spotLightMatrix.value=V.state.spotLightMatrix,Le.spotLightMap.value=V.state.spotLightMap,Le.pointShadowMap.value=V.state.pointShadowMap,Le.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=ze,Y.uniformsList=null,ze}function Ja(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=_s.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Qa(w,B){const X=ve.get(w);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function Uu(w,B,X,Y,V){B.isScene!==!0&&(B=Se),ye.resetTextureUnits();const ie=B.fog,_e=Y.isMeshStandardMaterial?B.environment:null,Te=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zi,be=(Y.isMeshStandardMaterial?ut:je).get(Y.envMap||_e),Fe=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ze=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Le=!!X.morphAttributes.position,Ye=!!X.morphAttributes.normal,it=!!X.morphAttributes.color;let pt=qn;Y.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pt=v.toneMapping);const lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ot=lt!==void 0?lt.length:0,Ne=ve.get(Y),ht=p.state.lights;if(de===!0&&(H===!0||w!==S)){const wt=w===S&&Y.id===y;ue.setState(Y,w,wt)}let $e=!1;Y.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==ht.state.version||Ne.outputColorSpace!==Te||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==be||Y.fog===!0&&Ne.fog!==ie||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==ue.numPlanes||Ne.numIntersection!==ue.numIntersection)||Ne.vertexAlphas!==Fe||Ne.vertexTangents!==ze||Ne.morphTargets!==Le||Ne.morphNormals!==Ye||Ne.morphColors!==it||Ne.toneMapping!==pt||Ne.morphTargetsCount!==ot)&&($e=!0):($e=!0,Ne.__version=Y.version);let Ot=Ne.currentProgram;$e===!0&&(Ot=Or(Y,B,V));let Mi=!1,zt=!1,ir=!1;const dt=Ot.getUniforms(),jt=Ne.uniforms;if(Me.useProgram(Ot.program)&&(Mi=!0,zt=!0,ir=!0),Y.id!==y&&(y=Y.id,zt=!0),Mi||S!==w){Me.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),dt.setValue(L,"projectionMatrix",w.projectionMatrix),dt.setValue(L,"viewMatrix",w.matrixWorldInverse);const Lt=dt.map.cameraPosition;Lt!==void 0&&Lt.setValue(L,le.setFromMatrixPosition(w.matrixWorld)),Ee.logarithmicDepthBuffer&&dt.setValue(L,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&dt.setValue(L,"isOrthographic",w.isOrthographicCamera===!0),S!==w&&(S=w,zt=!0,ir=!0)}if(V.isSkinnedMesh){dt.setOptional(L,V,"bindMatrix"),dt.setOptional(L,V,"bindMatrixInverse");const wt=V.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),dt.setValue(L,"boneTexture",wt.boneTexture,ye))}V.isBatchedMesh&&(dt.setOptional(L,V,"batchingTexture"),dt.setValue(L,"batchingTexture",V._matricesTexture,ye),dt.setOptional(L,V,"batchingIdTexture"),dt.setValue(L,"batchingIdTexture",V._indirectTexture,ye),dt.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&dt.setValue(L,"batchingColorTexture",V._colorsTexture,ye));const Yt=X.morphAttributes;if((Yt.position!==void 0||Yt.normal!==void 0||Yt.color!==void 0)&&se.update(V,X,Ot),(zt||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,dt.setValue(L,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(jt.envMap.value=be,jt.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(jt.envMapIntensity.value=B.environmentIntensity),zt&&(dt.setValue(L,"toneMappingExposure",v.toneMappingExposure),Ne.needsLights&&Nu(jt,ir),ie&&Y.fog===!0&&ee.refreshFogUniforms(jt,ie),ee.refreshMaterialUniforms(jt,Y,G,j,p.state.transmissionRenderTarget[w.id]),_s.upload(L,Ja(Ne),jt,ye)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(_s.upload(L,Ja(Ne),jt,ye),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&dt.setValue(L,"center",V.center),dt.setValue(L,"modelViewMatrix",V.modelViewMatrix),dt.setValue(L,"normalMatrix",V.normalMatrix),dt.setValue(L,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const wt=Y.uniformsGroups;for(let Lt=0,Ds=wt.length;Lt<Ds;Lt++){const ei=wt[Lt];Ge.update(ei,Ot),Ge.bind(ei,Ot)}}return Ot}function Nu(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Fu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,B,X){const Y=ve.get(w);Y.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ve.get(w.texture).__webglTexture=B,ve.get(w.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:X,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){const X=ve.get(w);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0};const Ou=L.createFramebuffer();this.setRenderTarget=function(w,B=0,X=0){R=w,E=B,A=X;let Y=!0,V=null,ie=!1,_e=!1;if(w){const be=ve.get(w);if(be.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(L.FRAMEBUFFER,null),Y=!1;else if(be.__webglFramebuffer===void 0)ye.setupRenderTarget(w);else if(be.__hasExternalTextures)ye.rebindTextures(w,ve.get(w.texture).__webglTexture,ve.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Le=w.depthTexture;if(be.__boundDepthTexture!==Le){if(Le!==null&&ve.has(Le)&&(w.width!==Le.image.width||w.height!==Le.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(w)}}const Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(_e=!0);const ze=ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?V=ze[B][X]:V=ze[B],ie=!0):w.samples>0&&ye.useMultisampledRTT(w)===!1?V=ve.get(w).__webglMultisampledFramebuffer:Array.isArray(ze)?V=ze[X]:V=ze,C.copy(w.viewport),I.copy(w.scissor),U=w.scissorTest}else C.copy(ae).multiplyScalar(G).floor(),I.copy(W).multiplyScalar(G).floor(),U=K;if(X!==0&&(V=Ou),Me.bindFramebuffer(L.FRAMEBUFFER,V)&&Y&&Me.drawBuffers(w,V),Me.viewport(C),Me.scissor(I),Me.setScissorTest(U),ie){const be=ve.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,X)}else if(_e){const be=B;for(let Fe=0;Fe<w.textures.length;Fe++){const ze=ve.get(w.textures[Fe]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Fe,ze.__webglTexture,X,be)}}else if(w!==null&&X!==0){const be=ve.get(w.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(w,B,X,Y,V,ie,_e,Te=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be){Me.bindFramebuffer(L.FRAMEBUFFER,be);try{const Fe=w.textures[Te],ze=Fe.format,Le=Fe.type;if(!Ee.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Y&&X>=0&&X<=w.height-V&&(w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),L.readPixels(B,X,Y,V,Ie.convert(ze),Ie.convert(Le),ie))}finally{const Fe=R!==null?ve.get(R).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(w,B,X,Y,V,ie,_e,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(be=be[_e]),be)if(B>=0&&B<=w.width-Y&&X>=0&&X<=w.height-V){Me.bindFramebuffer(L.FRAMEBUFFER,be);const Fe=w.textures[Te],ze=Fe.format,Le=Fe.type;if(!Ee.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.bufferData(L.PIXEL_PACK_BUFFER,ie.byteLength,L.STREAM_READ),w.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Te),L.readPixels(B,X,Y,V,Ie.convert(ze),Ie.convert(Le),0);const it=R!==null?ve.get(R).__webglFramebuffer:null;Me.bindFramebuffer(L.FRAMEBUFFER,it);const pt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Wh(L,pt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ye),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ie),L.deleteBuffer(Ye),L.deleteSync(pt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,X=0){const Y=Math.pow(2,-X),V=Math.floor(w.image.width*Y),ie=Math.floor(w.image.height*Y),_e=B!==null?B.x:0,Te=B!==null?B.y:0;ye.setTexture2D(w,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,_e,Te,V,ie),Me.unbindTexture()};const zu=L.createFramebuffer(),Bu=L.createFramebuffer();this.copyTextureToTexture=function(w,B,X=null,Y=null,V=0,ie=null){ie===null&&(V!==0?(Cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=V,V=0):ie=0);let _e,Te,be,Fe,ze,Le,Ye,it,pt;const lt=w.isCompressedTexture?w.mipmaps[ie]:w.image;if(X!==null)_e=X.max.x-X.min.x,Te=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,Fe=X.min.x,ze=X.min.y,Le=X.isBox3?X.min.z:0;else{const Yt=Math.pow(2,-V);_e=Math.floor(lt.width*Yt),Te=Math.floor(lt.height*Yt),w.isDataArrayTexture?be=lt.depth:w.isData3DTexture?be=Math.floor(lt.depth*Yt):be=1,Fe=0,ze=0,Le=0}Y!==null?(Ye=Y.x,it=Y.y,pt=Y.z):(Ye=0,it=0,pt=0);const ot=Ie.convert(B.format),Ne=Ie.convert(B.type);let ht;B.isData3DTexture?(ye.setTexture3D(B,0),ht=L.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ye.setTexture2DArray(B,0),ht=L.TEXTURE_2D_ARRAY):(ye.setTexture2D(B,0),ht=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,B.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,B.unpackAlignment);const $e=L.getParameter(L.UNPACK_ROW_LENGTH),Ot=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Mi=L.getParameter(L.UNPACK_SKIP_PIXELS),zt=L.getParameter(L.UNPACK_SKIP_ROWS),ir=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,lt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,lt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Fe),L.pixelStorei(L.UNPACK_SKIP_ROWS,ze),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Le);const dt=w.isDataArrayTexture||w.isData3DTexture,jt=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const Yt=ve.get(w),wt=ve.get(B),Lt=ve.get(Yt.__renderTarget),Ds=ve.get(wt.__renderTarget);Me.bindFramebuffer(L.READ_FRAMEBUFFER,Lt.__webglFramebuffer),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Ds.__webglFramebuffer);for(let ei=0;ei<be;ei++)dt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(w).__webglTexture,V,Le+ei),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ve.get(B).__webglTexture,ie,pt+ei)),L.blitFramebuffer(Fe,ze,_e,Te,Ye,it,_e,Te,L.DEPTH_BUFFER_BIT,L.NEAREST);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||ve.has(w)){const Yt=ve.get(w),wt=ve.get(B);Me.bindFramebuffer(L.READ_FRAMEBUFFER,zu),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,Bu);for(let Lt=0;Lt<be;Lt++)dt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Yt.__webglTexture,V,Le+Lt):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Yt.__webglTexture,V),jt?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,wt.__webglTexture,ie,pt+Lt):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,wt.__webglTexture,ie),V!==0?L.blitFramebuffer(Fe,ze,_e,Te,Ye,it,_e,Te,L.COLOR_BUFFER_BIT,L.NEAREST):jt?L.copyTexSubImage3D(ht,ie,Ye,it,pt+Lt,Fe,ze,_e,Te):L.copyTexSubImage2D(ht,ie,Ye,it,Fe,ze,_e,Te);Me.bindFramebuffer(L.READ_FRAMEBUFFER,null),Me.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else jt?w.isDataTexture||w.isData3DTexture?L.texSubImage3D(ht,ie,Ye,it,pt,_e,Te,be,ot,Ne,lt.data):B.isCompressedArrayTexture?L.compressedTexSubImage3D(ht,ie,Ye,it,pt,_e,Te,be,ot,lt.data):L.texSubImage3D(ht,ie,Ye,it,pt,_e,Te,be,ot,Ne,lt):w.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ie,Ye,it,_e,Te,ot,Ne,lt.data):w.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ie,Ye,it,lt.width,lt.height,ot,lt.data):L.texSubImage2D(L.TEXTURE_2D,ie,Ye,it,_e,Te,ot,Ne,lt);L.pixelStorei(L.UNPACK_ROW_LENGTH,$e),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ot),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Mi),L.pixelStorei(L.UNPACK_SKIP_ROWS,zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,ir),ie===0&&B.generateMipmaps&&L.generateMipmap(ht),Me.unbindTexture()},this.initRenderTarget=function(w){ve.get(w).__webglFramebuffer===void 0&&ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ye.setTextureCube(w,0):w.isData3DTexture?ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ye.setTexture2DArray(w,0):ye.setTexture2D(w,0),Me.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,Me.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const W_={version:"4.0.0",fecha:"2026-12-22",uso:"Maqueta visual del levantamiento conversacional. Sin verificación en sitio.",unidad:"m",niveles:1,origen:[0,0,0],referencia:"Esquina frontal izquierda del terreno a ras del suelo. Vista desde la calle.",ejes:{X:"derecha, calle ascendente",Y:"arriba",Z:"fondo"},marco:{estimado:!0,nombre:"local de la casa",origen:"Esquina frontal izquierda del porche principal al nivel de piso terminado",traslacion_a_global:[1.9,1.15,2],regla:"Sumar la traslación una sola vez a cada posición local. En XZ sumar [1.90,2.00]. No trasladar tamaños, alturas relativas ni vectores. Toda la geometría, terreno y cámaras se expresan en local salvo indicación global. Para escena dextrógira con Y arriba invertir Z global y ajustar el orden de caras."},dimensiones_totales:{estimado:!0,frente_referencia_confirmado:12.35,cuerpo_con_porche_sin_extension_xz:[12.35,9.6],envolvente_con_extension_xz:[13.9,9.6],altura_sobre_porche:3.6,terreno_visual_xz:[17.75,19],area_nominal_sin_extension_m2:100.62,area_extension_m2:10.695,terreno_real_xz:null,area_con_extension_m2:111.315},plano:{archivo:"image.webp",frente:12.35,tramos:[3.7,8.6],profundidades:[6.9,2.7],cota_en_revision:8.1},ajustes:{estimado:!0,cierre:"3.70 + 8.60 = 12.30. Se asignan 0.05 al segundo tramo para cerrar en 12.35. Fondo provisional 6.90 + 2.70 = 9.60. Retiro 9.60 − 8.10 = 1.50.",ambiguedad:"La cota de frente incluye rejas y parte del muro blanco. El croquis no ubica la extensión respecto a sus extremos. Se preservan los ejes aprobados y se añade el corredor hacia X negativo. El tramo visible de referencia de 12.35 va de X local −1.55 a 10.80. El ancho físico total del lote queda desconocido. La envolvente visual incluye franjas laterales estimadas."},convenciones:["estimado se hereda por todos los valores descendientes salvo hechos explícitos confirmados. Todas las cotas de modelado son hipótesis salvo medidas documentadas. Precisión de escritura 0.001 m.","Límites nominales XZ. Muros interiores centrados y exteriores desde cara exterior hacia el vector interior XZ. Unir esquinas, recortar cruces y sustraer vanos una vez. Pisos bajo muros, sin caras internas coincidentes.","Cajas por dos esquinas XYZ mínimas y máximas. Alturas Y absolutas locales salvo antepechos y alturas relativas. Cubiertas por vértices XYZ de la cara inferior. Interpolar linealmente.","Fotografías identificadas en orden de recepción, las tres primeras separadas. No se incrustan archivos. HEX sRGB y parámetros PBR normalizados.","En iluminación, lista vacía significa ausencia de luminaria documentada. No equivale a ausencia de luz natural. Valores null indican información pendiente."],confirmado:["Una planta. Porche y sala al mismo nivel. Se sube un escalón hacia el pasillo. Desde cocina el principal queda a la izquierda.","Porche extendido hasta patio. Circulación exterior por ambos lados. Ventanas principales hacia patio frontal.","Pisos lisos de cemento, pintados rojos en porche y sala. Gris sin pintar en cuartos, cocina y pasillo. Misma pintura verde dentro y fuera. Paneles de anime.","Zinc verde y zinc gris de cocina. Composición de láminas antiguas claras desconocida. Mesón reforzado con cabillas. Conducto de campana antigua.","Puertas interiores de madera. Puerta posterior metálica desmontada. Mamón y cactus. Garaje y construcciones independientes excluidos."],fuentes:{"F01-A":"Fachada central","F01-B":"Frente derecho","F01-C":"Frente izquierdo","IMG-01":"Porche hacia patio frontal","IMG-02":"Portón interior","IMG-03":"Extensión","IMG-04":"Corredor a patio","IMG-05":"Sala hacia acceso","IMG-06":"Sala lateral","IMG-07":"Espacio sin uso","IMG-08":"Calle en subida","IMG-09":"Fachada posterior","IMG-10":"Árbol y patio","IMG-11":"Terraza y garaje excluido","IMG-12":"Salida cocina oblicua","IMG-13":"Salida cocina frontal","IMG-14":"Patio frontal hacia porche","IMG-15":"Lateral cocina","IMG-16":"Escalera superior","IMG-17":"Principal desde puerta","IMG-18":"Principal lateral","IMG-19":"Cocina hacia pasillo","IMG-20":"Cocina izquierda","IMG-21":"Cocina derecha","IMG-22":"Puertas enfrentadas","IMG-23":"Lavaplatos","IMG-24":"Cocina hacia patio","IMG-25":"Cocina desde patio","IMG-26":"Acceso baño","IMG-27":"Vano hacia sala","IMG-28":"Secundario","IMG-29":"Tabique residual","IMG-30":"Puerta desmontada y terraza"},criterio_terreno:"La envolvente 17.75 × 19.00 es una ventana de modelado estimada que incluye la terraza y el paso lateral. No sustituye la referencia de frente de 12.35 m."},X_={inicial:"actual",opciones:{estimado:!0,mostrar_electrodomesticos:!0,mostrar_mobiliario:!1,mostrar_objetos_temporales:!1,mostrar_vegetacion:!0,mostrar_cubiertas:!0,mostrar_cielos_rasos:!0,mostrar_cerramientos:!0,mostrar_instalaciones:!0},excluir:["garaje","construcciones independientes"],regla:"Las variantes se aplican antes de los controles de visibilidad. Mantener mesón, lavaplatos y grifería al ocultar electrodomésticos. P-07 tiene una única hoja maciza con dos posiciones alternativas.",actual:{desgaste:!0,tabique_closet:!0,hoja_P07:"apoyada en terraza",paneles:"usar huecos y desplazamientos",suelo_exterior:"mezcla irregular",tuberias:!0},restaurado:{desgaste:!1,tabique_closet:!1,remate:"Continuar cemento, pared y cielo raso en huella de ARQ-001",hoja_P07:{estimado:!0,posicion:"reinstalada cerrada",apertura:"hacia cocina"},paneles:"reponer y alinear",suelo_exterior:"MAT-059",tuberias:!0,conservar:["verde y rojo originales","mamón","cactus","rejas","pendientes","mesón abierto"],reparar:["pintura","óxido","escaleras","pañete","cubiertas","cableado superficial"],objetos_temporales:!1}},j_={estimado:!0,fotos:["F01-A","F01-B","F01-C","IMG-03","IMG-04","IMG-08","IMG-09","IMG-10","IMG-11","IMG-12","IMG-13","IMG-14","IMG-15","IMG-16","IMG-30"],dominio_visual:[[-1.9,-2],[15.85,-2],[15.85,17],[-1.9,17]],nota:"La terraza alta queda dentro del ámbito visual. Límites legales desconocidos. Los cierres no medidos se pueden ocultar.",calle:{estimado:!0,limites:[[-4,-7],[17,-7],[17,-2],[-4,-2]],perfil_xy:[[-4,-1.25],[-1.9,-1.15],[2.2,-.95],[7.05,-.65],[13.95,-.15],[17,.08]],material:"MAT-055"},terreno:{estimado:!0,instruccion:"Interpolación lineal por paño. Recortar huella de casa, escalones y pisos. Conectar borde de calle con frente. Interrumpir en desniveles. No desplazar encuentros rígidos. Recortar caja de la escalera superior en el desnivel, cerrar cantos. No cubrir tubo, paso de cocina ni el umbral del porche.",patio_frontal:[[7.05,0],[12.35,0],[12.35,1.5],[7.05,1.5]],lateral_derecho:[[12.35,0],[15.85,0],[15.85,9.6],[12.35,9.6]],patio_posterior:[[-1.9,9.6],[14.21,9.6],[14.21,17],[-1.9,17]],retorno_izquierdo:[[-1.9,6.9],[3.7,6.9],[3.7,9.6],[-1.9,9.6]],y_patio:0,terraza_alta:[[14.21,9.6],[15.85,9.6],[15.85,17],[14.21,17]],y_terraza:.85,relieve_max:.06,pesos_actual:{"MAT-042":.4,"MAT-045":.25,"MAT-047":.15,"MAT-044":.1,"MAT-056":.07,"MAT-046":.03},restaurado:"MAT-059",excepciones:"Mantener raíces, árboles, cactus, escaleras, cerramientos, tubos y pavimentos.",franja_lateral_izquierda:[[-1.9,0],[-1.55,0],[-1.55,6.9],[-1.9,6.9]],franja_frontal:[[-1.9,-2],[15.85,-2],[15.85,0],[-1.9,0]],borde_desnivel_terraza:[[14.21,9.6],[15.85,9.6]]},cerramientos:[{estimado:!0,id:"CER-001",desde:[7.05,0],hasta:[15.85,0],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:"MAT-002",base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-002",desde:[-1.85,0],hasta:[-1.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-003",desde:[-1.85,17],hasta:[15.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-004",desde:[14.21,9.6],hasta:[14.21,12.3],alto:.85,espesor:.2,material_interior:"MAT-054",material_exterior:null,base:"Y=0",tipo:"contención",modulo:2.5},{estimado:!0,id:"CER-005",desde:[14.21,13.5],hasta:[14.21,17],alto:.85,espesor:.2,material_interior:"MAT-054",material_exterior:null,base:"Y=0",tipo:"contención",modulo:2.5},{estimado:!0,id:"CER-006",desde:[15.85,0],hasta:[15.85,17],alto:2,espesor:.15,material_interior:"MAT-013",material_exterior:null,base:"terreno local por tramos",tipo:"cerramiento con coronación escalonada",modulo:2.5},{estimado:!0,id:"CER-007",desde:[14.21,9.6],hasta:[15.85,9.6],espesor:.2,alto:.85,base:"Y=0",tipo:"retorno provisional de contención",material_interior:"MAT-054"},{estimado:!0,id:"CER-008",desde:[-1.85,0],hasta:[-1.55,0],espesor:.15,alto:2,base:"terreno local",tipo:"cierre frontal lateral",material_interior:"MAT-013"}],escaleras:[{estimado:!0,id:"ESC-EXT-001",origen_centro_primer_frente_xyz:[2.2,-.8,-1.5],direccion_xz:[0,1],contrahuellas:5,altura:.16,huella:.3,ancho:3.9,y_llegada:0,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-IZQ",origen_centro_primer_frente_xyz:[-.65,-1.04,-1.5],direccion_xz:[0,1],contrahuellas:2,altura:.16,huella:.3,ancho:1.8,y_llegada:-.72,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-DER",origen_centro_primer_frente_xyz:[5.6,-.64,-1.2],direccion_xz:[0,1],contrahuellas:2,altura:.16,huella:.3,ancho:2.9,y_llegada:-.32,materiales:["MAT-005","MAT-006","MAT-008"],fotos:["F01-A","F01-B","F01-C"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."},{estimado:!0,id:"ESC-EXT-002",origen_centro_primer_frente_xyz:[13.05,0,12.9],direccion_xz:[1,0],contrahuellas:5,altura:.17,huella:.29,ancho:1.2,y_llegada:.85,materiales:["MAT-009"],fotos:["IMG-11","IMG-16","IMG-30"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."}],plataformas:{estimado:!0,material:"MAT-005",cajas:[[[-1.55,-.87,-.9],[.25,-.72,0]],[[4.15,-.47,-.6],[7.05,-.32,0]],[[.25,-.95,-2],[4.15,-.8,-1.5]],[[.25,-.15,-.3],[4.15,0,0]]],basamento_izquierdo:{estimado:!0,material:"MAT-007",caja:[[-1.55,-.72,-.1],[.25,0,0]]},nota:"Frente central unido al descanso del porche. Laterales bajos junto al basamento. Ajustar terreno en los encuentros con calle."},vegetacion:[{estimado:!0,id:"VEG-001",nombre:"Mamón (Melicoccus bijugatus)",anclaje_xz:[5.2,13.5],base:"terreno",altura:9,diametro:8,materiales:["MAT-048","MAT-049","MAT-050","MAT-051"],detalle:"Tronco irregular de 0.55, ramificar desde 2.20 m, copa asimétrica densa",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-002",nombre:"Cactus, especie sin identificar",anclaje_xz:[4.9,10.18],base:"terreno",altura:2.4,diametro:.65,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-003",nombre:"Arbusto frontal",anclaje_xz:[7.85,-.36],base:"terreno",altura:.8,diametro:.85,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-004",nombre:"Vegetación sobre contención",anclaje_xz:[14.35,11.4],base:"terreno",altura:.45,diametro:1,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-005",nombre:"Maleza frontal",anclaje_xz:[9.4,.75],base:"terreno",altura:.25,diametro:1.5,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual"]},{estimado:!0,id:"VEG-006",nombre:"Vegetación lateral",anclaje_xz:[13.66,5.4],base:"terreno",altura:.5,diametro:.9,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-007",nombre:"Tocón",anclaje_xz:[8.15,14.7],base:"terreno",altura:.6,diametro:.52,materiales:["MAT-048"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]}],instalaciones:[{estimado:!0,id:"HID-001",nombre:"Tubo posterior",diametro:.05,recorrido_xyz:[[4,.04,9.96],[12.68,.04,9.96]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-002",nombre:"Tubo lateral",diametro:.05,recorrido_xyz:[[12.68,.04,9.96],[12.68,.04,1.8]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-003",nombre:"Manguera",diametro:.02,recorrido_xyz:[[5,.03,10.1],[9.7,.03,10.16],[12.73,.03,10.05],[12.8,.03,4]],material:"MAT-057",funcion:null},{estimado:!0,id:"HID-004",nombre:"Codo",diametro:.05,recorrido_xyz:[[12.63,.04,9.96],[12.68,.04,9.96],[12.68,.04,9.91]],material:"MAT-038",funcion:null},{estimado:!0,id:"HID-005",nombre:"Salida de muro",diametro:.02,recorrido_xyz:[[12.35,.44,6.3],[12.49,.44,6.3]],material:"MAT-038",funcion:null}],contexto_opcional:{estimado:!0,tendido_aereo:"Hilos paralelos a la calle, sin reproducción de edificios vecinos",temporales:["andamio","carretilla","cubetas","herramientas","colchón","perfiles y residuos"]}},Y_=JSON.parse('[{"id":"N-01","muros":[{"estimado":true,"id":"MEX-01","desde":[0,1.5],"hasta":[0,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[1,0],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-02","desde":[0,6.9],"hasta":[3.7,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.3],"espesor":0.15,"material":"MAT-002","normal_interior":[0,-1],"material_interior":"MAT-001"},{"estimado":true,"id":"MEX-03","desde":[3.7,6.9],"hasta":[3.7,9.6],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.15,"material":"MAT-053","normal_interior":[1,0],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-04","desde":[3.7,9.6],"hasta":[6,9.6],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.15,"material":"MAT-053","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-05","desde":[6,9.6],"hasta":[9.3,9.6],"y_base":0,"y_coronacion_extremos":[3,3],"espesor":0.15,"material":"MAT-053","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-06","desde":[9.3,9.6],"hasta":[12.35,9.6],"y_base":0,"y_coronacion_extremos":[3,2.5],"espesor":0.15,"material":"MAT-027","normal_interior":[0,-1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-07","desde":[12.35,9.6],"hasta":[12.35,1.5],"y_base":0,"y_coronacion_extremos":[2.5,2.5],"espesor":0.15,"material":"MAT-027","normal_interior":[-1,0],"material_interior":"MAT-018","tramos_acabado_exterior_z":[[1.5,4.85,"MAT-013"],[4.85,9.6,"MAT-027"]]},{"estimado":true,"id":"MEX-08","desde":[12.35,1.5],"hasta":[9.3,1.5],"y_base":0,"y_coronacion_extremos":[2.5,3],"espesor":0.15,"material":"MAT-027","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-09","desde":[9.3,1.5],"hasta":[6,1.5],"y_base":0,"y_coronacion_extremos":[3,3.3],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-10","desde":[6,1.5],"hasta":[3.7,1.5],"y_base":0,"y_coronacion_extremos":[3.3,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MEX-11","desde":[3.7,1.5],"hasta":[0,1.5],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.15,"material":"MAT-002","normal_interior":[0,1],"material_interior":"MAT-018"},{"estimado":true,"id":"MIN-01","desde":[3.7,1.5],"hasta":[3.7,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.6],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-02","desde":[6,1.5],"hasta":[6,5.78],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-03","desde":[3.7,6.9],"hasta":[6,6.9],"y_base":0,"y_coronacion_extremos":[3.6,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-04","desde":[6,6.9],"hasta":[6,9.6],"y_base":0,"y_coronacion_extremos":[3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-05","desde":[6,5.78],"hasta":[9.3,5.78],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"MIN-06","desde":[6,6.9],"hasta":[9.3,6.9],"y_base":0,"y_coronacion_extremos":[3.3,3],"espesor":0.12,"material":"MAT-018","normal_interior":null,"nota":"Cerrar la diferencia de altura sobre el lado del baño con un remate junto a la cubierta verde, desde X=6."},{"estimado":true,"id":"MIN-07","desde":[9.3,1.5],"hasta":[9.3,9.6],"y_base":0,"y_coronacion_extremos":[2.9,2.9],"espesor":0.12,"material":"MAT-018","normal_interior":null,"nota":"Abertura superior de luz estimada entre dintel longitudinal y zinc, IMG-20."},{"estimado":true,"id":"MIN-08","desde":[6,5.78],"hasta":[6,6.9],"y_base":0,"y_coronacion_extremos":[3.3,3.3],"espesor":0.12,"material":"MAT-018","normal_interior":null},{"estimado":true,"id":"POR-D","desde":[7.05,0],"hasta":[7.05,1.5],"y_base":0,"y_coronacion_extremos":[2.5,2.5],"espesor":0.1,"material":"MAT-002","normal_interior":null},{"estimado":true,"id":"REJ-C","desde":[0.25,0],"hasta":[4.15,0],"y_base":0,"y_coronacion_extremos":[2.15,2.15],"espesor":0.04,"material":"MAT-003","normal_interior":null,"tipo":"reja fija con portón","patrones":["ORN-001","ORN-002"]}],"aberturas":[{"estimado":true,"id":"P-01","muro":"MEX-11","desde_inicio":1.2,"segmento_xz":[[2.5,1.5],[1.6,1.5]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"abatible hacia sala","material":"MAT-024","fotos":["IMG-05","IMG-01"],"diagonales":true,"zonas":["HAB-01","HAB-02"]},{"estimado":true,"id":"P-02","muro":"MIN-01","desde_inicio":4.4,"segmento_xz":[[3.7,5.9],[3.7,6.8]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"marco sin hoja","material":"MAT-018","fotos":["IMG-27"],"zonas":["HAB-02","HAB-03"]},{"estimado":true,"id":"P-03","muro":"MIN-03","desde_inicio":0.6,"segmento_xz":[[4.3,6.9],[5,6.9]],"ancho":0.7,"alto":2.05,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible, umbral sobre espacio sin uso","material":"MAT-023","fotos":["IMG-26"],"pomo":"MAT-025","zonas":["HAB-03","HAB-05"]},{"estimado":true,"id":"P-04","muro":"MIN-05","desde_inicio":0.35,"segmento_xz":[[6.35,5.78],[7.15,5.78]],"ancho":0.8,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible hacia cuarto","material":"MAT-029","fotos":["IMG-22","IMG-17"],"marco":"MAT-028","pomo":"MAT-025","zonas":["HAB-04","HAB-07"]},{"estimado":true,"id":"P-05","muro":"MIN-06","desde_inicio":0.35,"segmento_xz":[[6.35,6.9],[7.15,6.9]],"ancho":0.8,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"abatible hacia cuarto","material":"MAT-029","fotos":["IMG-22","IMG-29"],"marco":"MAT-028","pomo":"MAT-025","zonas":["HAB-06","HAB-07"]},{"estimado":true,"id":"P-06","muro":"MIN-07","desde_inicio":4.365,"segmento_xz":[[9.3,5.865],[9.3,6.815]],"ancho":0.95,"alto":2.15,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"vano libre","material":"MAT-018","fotos":["IMG-19","IMG-21"],"zonas":["HAB-07","HAB-08"]},{"estimado":true,"id":"P-07","muro":"MEX-06","desde_inicio":0.35,"segmento_xz":[[9.65,9.6],[10.55,9.6]],"ancho":0.9,"alto":2.1,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"reja exterior abatible y hoja metálica independiente","material":"MAT-041","fotos":["IMG-09","IMG-12","IMG-24","IMG-30"],"reja":"MAT-003","hoja":"MAT-058","actual":{"estimado":true,"centro_xyz":[14,1.04,11.6],"normal_xz":[-1,0],"inclinacion_grados":10},"restaurado":{"estimado":true,"reinstalada":true,"material":"MAT-024"},"zonas":["HAB-08"]},{"estimado":true,"id":"P-08","muro":"MIN-08","desde_inicio":0.06,"segmento_xz":[[6,5.84],[6,6.84]],"ancho":1,"alto":2.15,"y_piso_referencia":0.15,"antepecho":0,"y_inferior":0.15,"tipo":"vano sobre escalón ESC-01","material":"MAT-018","fotos":["IMG-22","IMG-27"],"zonas":["HAB-03","HAB-07"]},{"estimado":true,"id":"P-09","muro":"POR-D","desde_inicio":0.38,"segmento_xz":[[7.05,0.38],[7.05,1.23]],"ancho":0.85,"alto":2.1,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"paso al patio frontal","material":"MAT-002","fotos":["IMG-01","IMG-14"],"zonas":["HAB-01"]},{"estimado":true,"id":"P-10","muro":"REJ-C","desde_inicio":1.425,"segmento_xz":[[1.675,0],[2.725,0]],"ancho":1.05,"alto":2.15,"y_piso_referencia":0,"antepecho":0,"y_inferior":0,"tipo":"portón hacia dentro","material":"MAT-003","fotos":["F01-A","F01-B","F01-C","IMG-02"],"angulo_max_grados":90,"zonas":["HAB-01"]},{"estimado":true,"id":"V-01","muro":"MEX-01","desde_inicio":1.95,"segmento_xz":[[0,3.45],[0,4.95]],"ancho":1.5,"alto":1,"y_piso_referencia":0,"antepecho":0.9,"y_inferior":0.9,"tipo":"solo reja","material":"MAT-003","fotos":["IMG-05","IMG-06"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-02"]},{"estimado":true,"id":"V-02","muro":"MEX-10","desde_inicio":0.75,"segmento_xz":[[5.25,1.5],[4.45,1.5]],"ancho":0.8,"alto":1,"y_piso_referencia":0,"antepecho":1,"y_inferior":1,"tipo":"solo reja","material":"MAT-003","fotos":["IMG-01","IMG-07"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-01","HAB-03"]},{"estimado":true,"id":"V-03","muro":"MEX-09","desde_inicio":0.5,"segmento_xz":[[8.8,1.5],[8.4,1.5]],"ancho":0.4,"alto":0.4,"y_piso_referencia":0.15,"antepecho":1.6,"y_inferior":1.75,"tipo":"solo protector","material":"MAT-003","fotos":["IMG-17"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-04"]},{"estimado":true,"id":"V-04","muro":"MEX-09","desde_inicio":1.3,"segmento_xz":[[8,1.5],[7.1,1.5]],"ancho":0.9,"alto":1,"y_piso_referencia":0.15,"antepecho":1,"y_inferior":1.15,"tipo":"solo protector","material":"MAT-003","fotos":["IMG-17"],"vidrio":false,"protector":true,"detalle":{},"zonas":["HAB-04"]},{"estimado":true,"id":"V-05","muro":"MEX-04","desde_inicio":0.9,"segmento_xz":[[4.6,9.6],[5.1,9.6]],"ancho":0.5,"alto":0.4,"y_piso_referencia":0.15,"antepecho":1.7,"y_inferior":1.85,"tipo":"ventana alta probable","material":"MAT-003","fotos":["IMG-09"],"vidrio":null,"protector":true,"detalle":{},"zonas":["HAB-05"]},{"estimado":true,"id":"V-06","muro":"MEX-05","desde_inicio":1.15,"segmento_xz":[[7.15,9.6],[8.15,9.6]],"ancho":1,"alto":1,"y_piso_referencia":0.15,"antepecho":0.95,"y_inferior":1.1,"tipo":"panorámica y protector","material":"MAT-003","fotos":["IMG-09","IMG-28","IMG-29"],"vidrio":true,"protector":true,"detalle":{"patron":"ORN-004","vidrio":"MAT-030","marco_estimado":"MAT-031","mecanismo":null},"zonas":["HAB-06"]},{"estimado":true,"id":"V-07","muro":"MEX-07","desde_inicio":5.7,"segmento_xz":[[12.35,3.9],[12.35,3.3]],"ancho":0.6,"alto":0.55,"y_piso_referencia":0.15,"antepecho":1.15,"y_inferior":1.3,"tipo":"hoja hacia afuera","material":"MAT-003","fotos":["IMG-15","IMG-23"],"vidrio":null,"protector":true,"detalle":{"conjunto":"cocina","marco":"MAT-031"},"zonas":["HAB-08"]},{"estimado":true,"id":"V-08","muro":"MEX-07","desde_inicio":6.3,"segmento_xz":[[12.35,3.3],[12.35,2.7]],"ancho":0.6,"alto":0.55,"y_piso_referencia":0.15,"antepecho":1.15,"y_inferior":1.3,"tipo":"hoja hacia afuera","material":"MAT-003","fotos":["IMG-15","IMG-23"],"vidrio":null,"protector":true,"detalle":{"conjunto":"cocina","marco":"MAT-031"},"zonas":["HAB-08"]}],"pisos":[{"estimado":true,"id":"PIS-01","limites":[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],"y":0,"espesor":0.1,"material":"MAT-004"},{"estimado":true,"id":"PIS-02","limites":[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],"y":0,"espesor":0.1,"material":"MAT-004"},{"estimado":true,"id":"PIS-03","limites":[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],"y":0,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-04","limites":[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-05","limites":[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-06","limites":[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-07","limites":[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-08","limites":[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],"y":0.15,"espesor":0.1,"material":"MAT-022"},{"estimado":true,"id":"PIS-09","nombre":"Extensión cubierta hasta patio","limites":[[-1.55,0],[0,0],[0,6.9],[-1.55,6.9]],"y":0,"espesor":0.12,"material":"MAT-004"}],"techos":[{"estimado":true,"id":"CUB-001","vertices":[[0,2.67,-0.2],[7.1,2.67,-0.2],[7.1,2.67,1.5],[0,2.67,1.5]],"material":"MAT-002","zonas":["HAB-01"],"fotos":["F01-A","F01-B","F01-C"],"espesor":0.12,"nota":"Volumen de referencia, sistema superior desconocido"},{"estimado":true,"id":"CUB-002","vertices":[[-1.69,2.27,-0.15],[0,2.57,-0.15],[0,2.57,7.05],[-1.69,2.27,7.05]],"material":"MAT-011","zonas":["PIS-09"],"fotos":["IMG-03","IMG-04"],"paso":0.15,"onda_pico_valle":0.035,"espesor":0.006},{"estimado":true,"id":"CUB-003","vertices":[[3.7,3.6,1.5],[6,3.3,1.5],[6,3.3,6.9],[3.7,3.6,6.9]],"material":"MAT-017","zonas":["HAB-03"],"fotos":["IMG-07","IMG-26","IMG-27"],"paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-004","vertices":[[9.3,3,1.35],[12.5,2.475,1.35],[12.5,2.475,9.75],[9.3,3,9.75]],"material":"MAT-032","zonas":["HAB-08"],"fotos":["IMG-20","IMG-21","IMG-23","IMG-24","IMG-25"],"entrada_luz":"Separación provisional de 0.10 sobre MIN-07, cerramiento desconocido","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-005","vertices":[[0,3.6,1.5],[3.7,3.6,1.5],[3.7,3.6,7],[0,3.6,7]],"material":"MAT-017","zonas":["HAB-02"],"fotos":["IMG-05","IMG-06"],"nota":"Cubierta oculta, plano auxiliar","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-006","vertices":[[6,3.3,1.35],[9.3,3,1.35],[9.3,3,9.75],[6,3.3,9.75]],"material":"MAT-017","zonas":["HAB-04","HAB-07","HAB-06"],"fotos":["IMG-17","IMG-22","IMG-28"],"nota":"Continuidad sobre secundario estimada","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005},{"estimado":true,"id":"CUB-007","vertices":[[3.7,3.3,6.9],[6,3,6.9],[6,3,9.75],[3.7,3.3,9.75]],"material":"MAT-017","zonas":["HAB-05"],"fotos":["IMG-09"],"nota":"Forma y material de baño estimados","paso":0.076,"onda_pico_valle":0.018,"espesor":0.0005}],"cielos_rasos":[{"estimado":true,"id":"CR-01","zona":"HAB-01","y":2.5,"material":"MAT-010","modulo_xz":[0.25,1.5],"espesor":0.015,"perfil":null,"ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[],"inclinado_actual":null},{"estimado":true,"id":"CR-02","zona":"HAB-02","y":2.6,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[[0,0],[1,0],[0,1]],"inclinado_actual":null},{"estimado":true,"id":"CR-04","zona":"HAB-04","y":2.75,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[[0,1],[4,0],[4,1],[5,1]],"inclinado_actual":[4,2]},{"estimado":true,"id":"CR-06","zona":"HAB-06","y":2.75,"material":"MAT-020","modulo_xz":[0.6,1.2],"espesor":0.015,"perfil":"MAT-021","ancho_perfil":0.024,"indice":"Desde mínimos X,Z comenzando en cero. Recortar módulos de borde a caras interiores.","huecos_actuales":[],"inclinado_actual":null}],"elementos_estructurales":[{"estimado":true,"id":"COL-001","eje_xyz":[[0.125,0,0.125],[0.125,2.5,0.125]],"seccion":[0.25,0.25],"material":"MAT-001"},{"estimado":true,"id":"COL-002","eje_xyz":[[4.3,0,0.125],[4.3,2.5,0.125]],"seccion":[0.3,0.25],"material":"MAT-001"},{"estimado":true,"id":"COL-003","eje_xyz":[[6.925,0,0.125],[6.925,2.5,0.125]],"seccion":[0.25,0.25],"material":"MAT-001"},{"estimado":true,"id":"VIG-001","eje_xyz":[[0,2.36,0.125],[7.05,2.36,0.125]],"seccion":[0.25,0.28],"material":"MAT-001"},{"estimado":true,"id":"VIG-002","eje_xyz":[[0.125,2.375,0.25],[0.125,2.375,1.5]],"seccion":[0.2,0.25],"material":"MAT-001"},{"estimado":true,"id":"VIG-003","eje_xyz":[[4.3,2.375,0.25],[4.3,2.375,1.5]],"seccion":[0.2,0.25],"material":"MAT-001"},{"estimado":true,"id":"POSTE-1","eje_xyz":[[-1.5,0,0.05],[-1.5,2.3,0.05]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-2","eje_xyz":[[-1.5,0,2.3],[-1.5,2.3,2.3]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-3","eje_xyz":[[-1.5,0,4.6],[-1.5,2.3,4.6]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"POSTE-4","eje_xyz":[[-1.5,0,6.85],[-1.5,2.3,6.85]],"seccion":[0.065,0.065],"material":"MAT-012"},{"estimado":true,"id":"PERFIL-1","eje_xyz":[[9.55,2.919,1.5],[9.55,2.919,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"PERFIL-2","eje_xyz":[[10.85,2.706,1.5],[10.85,2.706,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"PERFIL-3","eje_xyz":[[12.15,2.492,1.5],[12.15,2.492,9.6]],"seccion":[0.05,0.08],"material":"MAT-033"},{"estimado":true,"id":"ARQ-001","eje_xyz":[[6.06,0.15,8.12],[6.61,0.15,8.12]],"seccion":[0.12,2.6],"material":"MAT-018","nota":"Tabique residual de clóset. Eje de base, extruir hacia arriba, sin puertas ni estantes.","solo":"actual","fotos":["IMG-29"]},{"estimado":true,"id":"ESC-01","frente_xz":[[6,5.84],[6,6.84]],"desde_y":0,"hasta_y":0.15,"sentido":"+X","material":"MAT-022","regla":"Remate de piso elevado en P-08. Sin peldaño adicional."},{"estimado":true,"id":"REM-01","eje_xyz":[[6,3,6.96],[6,3,9.6]],"seccion":[0.12,0.3],"material":"MAT-018","nota":"Eje inferior. Cerrar hasta CUB-006 en el encuentro de faldones."},{"estimado":true,"id":"REM-02","vertices":[[3.7,3.3,6.9],[6,3,6.9],[6,3.3,6.9],[3.7,3.6,6.9]],"material":"MAT-018","nota":"Pañete sobre el desnivel de cubiertas. Parte de MIN-03, no duplicar caras."}],"herreria":{"estimado":true,"material":"MAT-003","marco":0.04,"barrote":0.018,"separacion_ejes":0.15,"diametro_ornamento":0.01,"patrones":[{"estimado":true,"id":"ORN-001","forma":"Volutas inferiores enfrentadas","paso":0.3,"centro_y_rel":0.35,"alto":0.18},{"estimado":true,"id":"ORN-002","forma":"Rombo con extremos enrollados","paso":1.2,"ancho":0.3,"alto":0.65,"centro_y_rel":1.1},{"estimado":true,"id":"ORN-003","forma":"Remate trapezoidal bajo cubierta lateral, barrotes ajustados a pendiente"},{"estimado":true,"id":"ORN-004","forma":"Cuatro cuadrantes con radios diagonales convergentes en cada centro","reticula":[2,2],"diametro":0.01}],"paños":[{"estimado":true,"id":"frontal derecho","desde":[4.45,0],"hasta":[6.8,0],"alturas":[2.15,2.15],"ornamentos":[1,2]},{"estimado":true,"id":"extensión","desde":[-1.55,0],"hasta":[0,0],"alturas":[2.22,2.48],"ornamentos":[1,3]},{"estimado":true,"id":"lateral","desde":[-1.55,0],"hasta":[-1.55,2.3],"alturas":[2.22,2.22],"ornamentos":[]}],"nota":"Frontal central en REJ-C. Marco compartido en V-07 y V-08."},"cocina":{"estimado":true,"fotos":["IMG-15","IMG-20","IMG-21","IMG-23","IMG-24","IMG-25"],"meson":{"estimado":true,"id":"MOB-001","material":"MAT-034","armado":"Cabillas interiores ocultas, cuantía desconocida","encimera_union":[[[11.6,0.985,1.65],[12.2,1.05,5.05]],[[9.9,0.985,1.65],[11.6,1.05,2.25]]],"divisiones_z":[2.25,3.25,4.35,5.01],"divisiones_x":[9.94,10.75,11.56],"espesor":0.08,"alto":0.835,"base_y":0.15,"gabinetes":"abiertos","salpicadero":{"estimado":true,"material":"MAT-035","alto":0.65,"espesor":0.015,"criterio":"Seguir ambos muros, recortar ventanas"},"hueco_libre_xz":[[11.68,4.45],[12.12,4.45],[12.12,4.92],[11.68,4.92]]},"lavaplatos":{"estimado":true,"id":"SAN-001","centro":[11.9,1.05,3.6],"tamano_xz":[0.5,1],"cubeta_xyz":[0.4,0.18,0.45],"material":"MAT-036","recortar_encimera":true,"grifo":{"estimado":true,"material":"MAT-037","altura":0.32},"sifon":"MAT-038"},"conducto":{"estimado":true,"id":"INS-001","funcion":"Antigua campana extractora","material":"MAT-039","diametro":0.15,"recorrido":[[12.2,2.33,4.85],[11.98,2.33,4.85],[11.98,2.14,4.85]],"codo_grados":90},"nevera":{"estimado":true,"id":"MOB-002","grupo":"electrodomesticos","caja":[[9.38,0.15,2.32],[10.06,1.8,2.97]],"material":"MAT-040","puertas":2,"frente":"+X"}},"luces":[{"estimado":true,"id":"LUZ-001","posicion":[2.2,2.48,0.79],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-002","posicion":[5.58,2.48,0.79],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-003","posicion":[0.125,2,-0.03],"tipo":"aplique","material":"MAT-016","normal":[0,0,-1],"diametro":0.18,"flujo_lm":400,"kelvin":4000,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-004","posicion":[4.3,2,-0.03],"tipo":"aplique","material":"MAT-016","normal":[0,0,-1],"diametro":0.18,"flujo_lm":400,"kelvin":4000,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-005","posicion":[1.85,2.58,4.2],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":1000,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-006","posicion":[7.65,2.73,3.64],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":1000,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-007","posicion":[7.65,2.73,8.25],"tipo":"plafón","material":"MAT-016","normal":[0,-1,0],"diametro":0.18,"flujo_lm":900,"kelvin":6000,"encendida_inicial":false,"identificacion_dudosa":false},{"estimado":true,"id":"LUZ-008","posicion":[12.17,2.13,7.8],"tipo":"aplique","material":"MAT-016","normal":[-1,0,0],"diametro":0.18,"flujo_lm":null,"kelvin":null,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-009","posicion":[12.17,2.13,3.99],"tipo":"aplique","material":"MAT-016","normal":[-1,0,0],"diametro":0.18,"flujo_lm":null,"kelvin":null,"encendida_inicial":false,"identificacion_dudosa":true},{"estimado":true,"id":"LUZ-010","posicion":[12.39,2.26,6.25],"tipo":"reflector exterior","material":"MAT-016","normal":[1,0,0],"diametro":null,"flujo_lm":1200,"kelvin":6000,"encendida_inicial":true,"identificacion_dudosa":false}],"electricidad":[{"estimado":true,"id":"ELE-001","detalle":"Cable de sala","posicion":[0.17,1.2,6.3]},{"estimado":true,"id":"ELE-002","detalle":"Punto cerca del acceso","posicion":[3.62,1.3,2]},{"estimado":true,"id":"ELE-003","detalle":"Cable sobre cielo raso","posicion":[1.4,2.7,1.8]},{"estimado":true,"id":"ELE-004","detalle":"Cable suspendido","posicion":[4.1,3,4]},{"estimado":true,"id":"ELE-005","detalle":"Cable junto a baño","posicion":[5.92,1.3,6.3]},{"estimado":true,"id":"ELE-006","detalle":"Interruptor principal","posicion":[6.27,1.35,5.71]},{"estimado":true,"id":"ELE-007","detalle":"Toma principal","posicion":[9.23,0.6,3.5]},{"estimado":true,"id":"ELE-008","detalle":"Toma cerca de ventana","posicion":[8.9,0.6,1.66]},{"estimado":true,"id":"ELE-009","detalle":"Cable superficial","posicion":[9.22,0.3,4]},{"estimado":true,"id":"ELE-010","detalle":"Punto alto secundario","posicion":[6.07,2.67,7.2]},{"estimado":true,"id":"ELE-011","detalle":"Interruptor de cocina","posicion":[9.37,1.37,5.6]},{"estimado":true,"id":"ELE-012","detalle":"Toma salpicadero","posicion":[10.8,1.43,1.67]},{"estimado":true,"id":"ELE-013","detalle":"Toma lavaplatos","posicion":[12.17,1.41,2.65]},{"estimado":true,"id":"ELE-014","detalle":"Punto nevera","posicion":[9.38,1.45,2.5]},{"estimado":true,"id":"ELE-015","detalle":"Interruptor salida","posicion":[10.8,1.32,9.44]},{"estimado":true,"id":"ELE-016","detalle":"Punto superior","posicion":[12.17,2.14,5.9]}],"material_cable":"MAT-026","luz_natural":{"estimado":true,"norte":null,"solar":"Iluminación diurna configurable, sombras de rejas, copa y aleros. Sin orientación solar medida."},"reglas_acabado":{"estimado":true,"actual":"Desgaste fotográfico por manchas localizadas, mortero y oxidación. Preservar sombras de barrotes. Sin vidrio en V-01 a V-04.","restaurado":"Resanar y repintar sin cambiar tonos. Retirar ARQ-001. Mantener rejas y tuberías. Reponer anime solo donde existe cielo raso.","ventana_desconocida":"Omitir superficies de vidrio cuando falte confirmación. No borrar los marcos ni la protección."}}]'),q_=[{estimado:!0,id:"HAB-01",nombre:"Porche",limites:[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],piso:"PIS-01",y:0,camara:"CAM-016",iluminacion:["LUZ-001","LUZ-002","LUZ-003","LUZ-004"],acabados:{piso:"MAT-004",pared:"MAT-002",cielo_raso:"MAT-010"},fotos:["F01-A","F01-B","F01-C","IMG-01","IMG-02"],aberturas:["P-01","P-09","P-10","V-02"],otras_camaras:[],area_nominal_m2:10.575,muros:["MEX-09","MEX-10","MEX-11","POR-D","REJ-C"],luz_natural:"rejas y patio"},{estimado:!0,id:"HAB-02",nombre:"Sala",limites:[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],piso:"PIS-02",y:0,camara:"CAM-001",iluminacion:["LUZ-005"],acabados:{piso:"MAT-004",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-05","IMG-06","IMG-27"],otras_camaras:["CAM-002","CAM-003"],aberturas:["P-01","P-02","V-01"],area_nominal_m2:19.98,muros:["MEX-01","MEX-02","MEX-11","MIN-01"],luz_natural:"V-01 y P-01"},{estimado:!0,id:"HAB-03",nombre:"Espacio sin uso",limites:[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],piso:"PIS-03",y:0,camara:"CAM-004",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-07","IMG-26","IMG-27"],otras_camaras:["CAM-005"],aberturas:["P-02","P-03","P-08","V-02"],area_nominal_m2:12.42,muros:["MEX-10","MIN-01","MIN-02","MIN-03","MIN-08"],luz_natural:"V-02 y vanos"},{estimado:!0,id:"HAB-04",nombre:"Cuarto principal",limites:[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],piso:"PIS-04",y:.15,camara:"CAM-006",iluminacion:["LUZ-006"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-17","IMG-18"],otras_camaras:["CAM-007"],aberturas:["P-04","V-03","V-04"],area_nominal_m2:14.124,muros:["MEX-09","MIN-02","MIN-05","MIN-07"],luz_natural:"V-03 y V-04"},{estimado:!0,id:"HAB-05",nombre:"Baño",limites:[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],piso:"PIS-05",y:.15,camara:"CAM-017",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-09","IMG-26"],interior_documentado:!1,criterio:"Solo envolvente provisional. Sin asignar sanitarios, luminarias, revestimientos ni cielo raso.",aberturas:["P-03","V-05"],otras_camaras:[],area_nominal_m2:6.21,muros:["MEX-03","MEX-04","MIN-03","MIN-04"],luz_natural:"V-05 provisional"},{estimado:!0,id:"HAB-06",nombre:"Cuarto secundario",limites:[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],piso:"PIS-06",y:.15,camara:"CAM-008",iluminacion:["LUZ-007"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:"MAT-020"},fotos:["IMG-09","IMG-28","IMG-29"],otras_camaras:["CAM-009"],aberturas:["P-05","V-06"],area_nominal_m2:8.91,muros:["MEX-05","MIN-04","MIN-06","MIN-07"],luz_natural:"V-06"},{estimado:!0,id:"HAB-07",nombre:"Pasillo",limites:[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],piso:"PIS-07",y:.15,camara:"CAM-010",iluminacion:[],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-19","IMG-22","IMG-27"],otras_camaras:["CAM-011"],aberturas:["P-04","P-05","P-06","P-08"],area_nominal_m2:3.696,muros:["MIN-05","MIN-06","MIN-07","MIN-08"],luz_natural:"luz indirecta por vanos"},{estimado:!0,id:"HAB-08",nombre:"Cocina",limites:[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],piso:"PIS-08",y:.15,camara:"CAM-012",iluminacion:["LUZ-008","LUZ-009"],acabados:{piso:"MAT-022",pared:"MAT-018",cielo_raso:null},fotos:["IMG-15","IMG-20","IMG-21","IMG-23","IMG-24","IMG-25","IMG-30"],otras_camaras:["CAM-013","CAM-014","CAM-015"],aberturas:["P-06","P-07","V-07","V-08"],area_nominal_m2:24.705,muros:["MEX-06","MEX-07","MEX-08","MIN-07"],luz_natural:"V-07, V-08, P-07 y franja alta"}],$_={"MAT-001":{estimado:!0,nombre:"Pintura verde",color_hex:"#B5BD54",rugosidad:.82,metalicidad:0,textura_procedural:"Pañete mate, grano 1.5 mm, tono ±4 %"},"MAT-002":{estimado:!0,nombre:"Pañete blanco exterior",color_hex:"#E9E9E3",rugosidad:.88,metalicidad:0,textura_procedural:"Grano fino, manchas bajas"},"MAT-003":{estimado:!0,nombre:"Hierro pintado blanco",color_hex:"#EAECE9",rugosidad:.45,metalicidad:0,textura_procedural:"Esmalte, desgaste revela acero y óxido"},"MAT-004":{estimado:!0,nombre:"Cemento pintado rojo",color_hex:"#804E46",rugosidad:.62,metalicidad:0,textura_procedural:"Máscara de desgaste sobre MAT-022, manchas de 0.8 m, fisuras de 1 a 3 mm"},"MAT-005":{estimado:!0,nombre:"Baldosa roja",color_hex:"#A34B3B",rugosidad:.68,metalicidad:0,textura_procedural:"Piezas de 0.30 m, junta de 8 mm y bisel de 2 mm"},"MAT-006":{estimado:!0,nombre:"Contrahuella roja",color_hex:"#812F26",rugosidad:.65,metalicidad:0,textura_procedural:"Juntas alineadas a huellas"},"MAT-007":{estimado:!0,nombre:"Revestimiento ladrillo",color_hex:"#94452F",rugosidad:.89,metalicidad:0,textura_procedural:"Hiladas alternas, mortero gris"},"MAT-008":{estimado:!0,nombre:"Mortero",color_hex:"#9A9184",rugosidad:.96,metalicidad:0,textura_procedural:"Árido fino y juntas hundidas"},"MAT-009":{estimado:!0,nombre:"Concreto exterior",color_hex:"#A49F94",rugosidad:.94,metalicidad:0,textura_procedural:"Poros y árido descubierto"},"MAT-010":{estimado:!0,nombre:"Cielo raso lineal",color_hex:"#E3E1D8",rugosidad:.71,metalicidad:0,textura_procedural:"Estrías y juntas paralelas"},"MAT-011":{estimado:!0,nombre:"Lámina antigua clara",color_hex:"#C2BBAE",rugosidad:.87,metalicidad:0,textura_procedural:"Ondas físicas y pátina, composición desconocida"},"MAT-012":{estimado:!0,nombre:"Perfil gris",color_hex:"#90918B",rugosidad:.53,metalicidad:.75,textura_procedural:"Metal satinado irregular"},"MAT-013":{estimado:!0,nombre:"Bloque gris",color_hex:"#777976",rugosidad:.96,metalicidad:0,textura_procedural:"Hiladas trabadas de 0.40 × 0.20 m, juntas de 0.01 m"},"MAT-014":{estimado:!0,nombre:"Óxido",color_hex:"#81432C",rugosidad:.94,metalicidad:0,textura_procedural:"Picaduras en bordes y uniones"},"MAT-015":{estimado:!0,nombre:"Acero",color_hex:"#777A7C",rugosidad:.42,metalicidad:1,textura_procedural:"Rayas finas"},"MAT-016":{estimado:!0,nombre:"Difusor",color_hex:"#F4F5EF",rugosidad:.35,metalicidad:0,textura_procedural:"Opalino, emisión según luz"},"MAT-017":{estimado:!0,nombre:"Zinc verde",color_hex:"#176649",rugosidad:.48,metalicidad:0,textura_procedural:"Ondulado opaco, reverso #155541, pintura sobre metal"},"MAT-018":{estimado:!0,nombre:"Pañete interior",color_hex:"#E5E3DA",rugosidad:.86,metalicidad:0,textura_procedural:"Ondulación leve y mate"},"MAT-019":{estimado:!0,nombre:"Verde interior",color_hex:"#B5BD54",rugosidad:.82,metalicidad:0,textura_procedural:"Referencia única a MAT-001",alias_de:"MAT-001"},"MAT-020":{estimado:!0,nombre:"Anime EPS",color_hex:"#E8E5DB",rugosidad:.94,metalicidad:0,textura_procedural:"Rombos y cuadrados concéntricos con ondas de 2 mm y microgránulos"},"MAT-021":{estimado:!0,nombre:"Retícula",color_hex:"#A8A69D",rugosidad:.48,metalicidad:.7,textura_procedural:"Metal gris satinado"},"MAT-022":{estimado:!0,nombre:"Cemento liso",color_hex:"#918E85",rugosidad:.88,metalicidad:0,textura_procedural:"Nubes de 0.65 m, grano fino y marcas de alisado"},"MAT-023":{estimado:!0,nombre:"Madera barnizada",color_hex:"#A56537",rugosidad:.38,metalicidad:0,textura_procedural:"Veta vertical miel y marrón"},"MAT-024":{estimado:!0,nombre:"Puerta blanca",color_hex:"#E1E1D9",rugosidad:.51,metalicidad:0,textura_procedural:"Esmalte y diagonales en relieve"},"MAT-025":{estimado:!0,nombre:"Pomo",color_hex:"#AAA497",rugosidad:.3,metalicidad:.95,textura_procedural:"Metal pulido con microrrayas"},"MAT-026":{estimado:!0,nombre:"Aislante negro",color_hex:"#252525",rugosidad:.65,metalicidad:0,textura_procedural:"Caucho liso"},"MAT-027":{estimado:!0,nombre:"Mortero visto",color_hex:"#807C73",rugosidad:.95,metalicidad:0,textura_procedural:"Paños irregulares y porosos"},"MAT-028":{estimado:!0,nombre:"Marco madera",color_hex:"#A75F35",rugosidad:.45,metalicidad:0,textura_procedural:"Veta longitudinal por jamba y dintel"},"MAT-029":{estimado:!0,nombre:"Puerta interior",color_hex:"#98552F",rugosidad:.42,metalicidad:0,textura_procedural:"Veta vertical satinada"},"MAT-030":{estimado:!0,nombre:"Vidrio",color_hex:"#F2FAF8",rugosidad:.05,metalicidad:0,textura_procedural:"Transparente con leve tinte",transmision:.98,ior:1.52,espesor:.004},"MAT-031":{estimado:!0,nombre:"Marco panorámico",color_hex:"#B7B9B8",rugosidad:.3,metalicidad:.9,textura_procedural:"Aluminio satinado supuesto"},"MAT-032":{estimado:!0,nombre:"Zinc gris",color_hex:"#A6A69D",rugosidad:.67,metalicidad:.85,textura_procedural:"Ondas físicas opacas con envejecimiento"},"MAT-033":{estimado:!0,nombre:"Perfil blanco",color_hex:"#DEDCD2",rugosidad:.52,metalicidad:0,textura_procedural:"Pintura semimate y uniones"},"MAT-034":{estimado:!0,nombre:"Mesón armado",color_hex:"#85847C",rugosidad:.79,metalicidad:0,textura_procedural:"Cemento alisado y cantos porosos"},"MAT-035":{estimado:!0,nombre:"Salpicadero",color_hex:"#72736E",rugosidad:.9,metalicidad:0,textura_procedural:"Gris irregular de llana"},"MAT-036":{estimado:!0,nombre:"Lavaplatos",color_hex:"#BABFBD",rugosidad:.28,metalicidad:1,textura_procedural:"Acero cepillado lineal"},"MAT-037":{estimado:!0,nombre:"Grifería",color_hex:"#CBD0CE",rugosidad:.16,metalicidad:1,textura_procedural:"Cromo pulido"},"MAT-038":{estimado:!0,nombre:"Tubería blanca",color_hex:"#DBDCD5",rugosidad:.48,metalicidad:0,textura_procedural:"Superficie lisa, uniones anulares"},"MAT-039":{estimado:!0,nombre:"Conducto",color_hex:"#747675",rugosidad:.55,metalicidad:.85,textura_procedural:"Anillos corrugados"},"MAT-040":{estimado:!0,nombre:"Nevera",color_hex:"#E1E2DC",rugosidad:.29,metalicidad:0,textura_procedural:"Esmalte brillante"},"MAT-041":{estimado:!0,nombre:"Marco posterior",color_hex:"#214C3F",rugosidad:.57,metalicidad:0,textura_procedural:"Pintura verde oscura"},"MAT-042":{estimado:!0,nombre:"Tierra compactada",color_hex:"#81634B",rugosidad:.98,metalicidad:0,textura_procedural:"Grano y manchas secas"},"MAT-043":{estimado:!0,nombre:"Tierra rojiza",color_hex:"#955A3D",rugosidad:.97,metalicidad:0,textura_procedural:"Taludes terrosos"},"MAT-044":{estimado:!0,nombre:"Tierra oscura",color_hex:"#504337",rugosidad:.91,metalicidad:0,textura_procedural:"Parches bajo copa"},"MAT-045":{estimado:!0,nombre:"Pasto irregular",color_hex:"#627D37",rugosidad:.92,metalicidad:0,textura_procedural:"Mechones dispersos"},"MAT-046":{estimado:!0,nombre:"Hierba seca",color_hex:"#AC915E",rugosidad:.94,metalicidad:0,textura_procedural:"Fibras ocres"},"MAT-047":{estimado:!0,nombre:"Hojarasca",color_hex:"#69513A",rugosidad:.96,metalicidad:0,textura_procedural:"Hojas de 4 a 20 cm"},"MAT-048":{estimado:!0,nombre:"Corteza",color_hex:"#625342",rugosidad:.96,metalicidad:0,textura_procedural:"Surcos verticales"},"MAT-049":{estimado:!0,nombre:"Follaje oscuro",color_hex:"#254625",rugosidad:.82,metalicidad:0,textura_procedural:"Hojas interiores nervadas"},"MAT-050":{estimado:!0,nombre:"Follaje medio",color_hex:"#487331",rugosidad:.79,metalicidad:0,textura_procedural:"Hojas asimétricas"},"MAT-051":{estimado:!0,nombre:"Follaje claro",color_hex:"#779642",rugosidad:.76,metalicidad:0,textura_procedural:"Brotes y bordes iluminados"},"MAT-052":{estimado:!0,nombre:"Mampostería antigua",color_hex:"#887561",rugosidad:.96,metalicidad:0,textura_procedural:"Manchas ocres por hilada"},"MAT-053":{estimado:!0,nombre:"Pañete posterior",color_hex:"#B1A28B",rugosidad:.94,metalicidad:0,textura_procedural:"Relieve rugoso beige"},"MAT-054":{estimado:!0,nombre:"Concreto envejecido",color_hex:"#756A56",rugosidad:.93,metalicidad:0,textura_procedural:"Manchas inferiores difusas"},"MAT-055":{estimado:!0,nombre:"Calle",color_hex:"#77746B",rugosidad:.95,metalicidad:0,textura_procedural:"Pavimento con agregado visto"},"MAT-056":{estimado:!0,nombre:"Grava",color_hex:"#998B77",rugosidad:.96,metalicidad:0,textura_procedural:"Cantos angulosos de 1 a 12 cm"},"MAT-057":{estimado:!0,nombre:"Manguera",color_hex:"#376458",rugosidad:.6,metalicidad:0,textura_procedural:"Verde flexible liso"},"MAT-058":{estimado:!0,nombre:"Puerta metálica",color_hex:"#B99B8D",rugosidad:.81,metalicidad:0,textura_procedural:"Pintura gastada sobre metal con diagonales"},"MAT-059":{estimado:!0,nombre:"Césped uniforme",color_hex:"#52843B",rugosidad:.89,metalicidad:0,textura_procedural:"Altura 0.05 m, variación tonal ±8 %"}},Z_=[{estimado:!0,id:"CAM-001",posicion:[2.8,1.6,6.2],objetivo:[1.7,1.3,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-002",posicion:[3.2,1.6,4.2],objetivo:[0,1.4,4.2],fov_vertical_grados:62},{estimado:!0,id:"CAM-003",posicion:[.55,1.6,2.05],objetivo:[3.1,1.35,6.2],fov_vertical_grados:62},{estimado:!0,id:"CAM-004",posicion:[4.85,1.6,6.3],objetivo:[4.85,1.4,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-005",posicion:[4.85,1.6,2.1],objetivo:[4.85,1.2,6.9],fov_vertical_grados:62},{estimado:!0,id:"CAM-006",posicion:[6.75,1.75,5.4],objetivo:[7.65,1.4,1.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-007",posicion:[8.8,1.75,2],objetivo:[6.75,1.4,5.78],fov_vertical_grados:62},{estimado:!0,id:"CAM-008",posicion:[6.75,1.75,7.2],objetivo:[7.65,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-009",posicion:[8.85,1.75,9.1],objetivo:[6.35,1.4,7.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-010",posicion:[9,1.75,6.34],objetivo:[3.7,1.45,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-011",posicion:[6.2,1.75,6.34],objetivo:[10.8,1.45,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-012",posicion:[10.2,1.75,9.2],objetivo:[10.9,1.4,2],fov_vertical_grados:62},{estimado:!0,id:"CAM-013",posicion:[10.6,1.75,2.8],objetivo:[10.1,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-014",posicion:[10.1,1.75,3.5],objetivo:[12.1,1.2,3.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-015",posicion:[11.8,1.75,6.34],objetivo:[5,1.4,6.34],fov_vertical_grados:62},{estimado:!0,id:"CAM-016",posicion:[.45,1.6,.72],objetivo:[6,.95,.7],fov_vertical_grados:62},{estimado:!0,id:"CAM-017",posicion:[4.85,1.75,7.32],objetivo:[4.85,1.4,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-018",posicion:[3.3,.75,-5],objetivo:[3.3,1.1,.5],fov_vertical_grados:62},{estimado:!0,id:"CAM-019",posicion:[8,1.65,15],objetivo:[8,1.3,9.6],fov_vertical_grados:62},{estimado:!0,id:"CAM-020",posicion:[11.7,1.7,.75],objetivo:[7,1.35,.8],fov_vertical_grados:62},{estimado:!0,id:"CAM-021",posicion:[-1,1.6,.55],objetivo:[-1,1.2,7],fov_vertical_grados:62},{estimado:!0,id:"CAM-022",posicion:[10.1,1.75,10],objetivo:[6,1.5,14],fov_vertical_grados:62}],K_=["Verificar ancho total, extensión y ubicación de linderos antes de usar como levantamiento métrico.","Revisar cota 8.10, espesores, alturas, caídas, escalones y geometría de cubierta oculta.","Baño sin fotos interiores. Ventana alta probable. Sin datos de instalaciones sanitarias.","Sistema de apertura de V-06 y vidrio de V-07 y V-08 desconocidos. No asumir hoja de vidrio donde vidrio sea null.","Calibrar colores, intensidad de luz y posiciones con mediciones. Láminas claras antiguas sin identificar.","Posiciones de objetos desmontados, vegetación, huecos del cielo raso y puntos eléctricos aproximadas.","Reinstalar la puerta maciza en restaurado es propuesta. Dirección de giro sin confirmar. Luz superior de cocina y continuidad de techos inferidas."],J_={alcance:"Comprobación numérica de la especificación, sin ensayo de montaje 3D.",comprobaciones:["JSON leído de vuelta, sin números no finitos","Identificadores de objetos únicos y materiales resueltos","Perímetro exterior cerrado, polígonos de piso sin superposición de área","Segmentos de aberturas dentro del muro y de los recintos asociados, sin cruce de vanos en un mismo muro","Cámaras interiores dentro de límites nominales XZ","Desniveles de escaleras coherentes con número de contrahuellas","33 referencias de imagen utilizadas"]},Xn={metadata:W_,configuracion:X_,terreno_y_exterior:j_,niveles:Y_,habitaciones:q_,materiales:$_,camaras:Z_,pendientes:K_,control:J_},Q_=[{id:"HAB-01",nombre:"Porche",limites:[[0,0],[7.05,0],[7.05,1.5],[0,1.5]],aberturas:["P-01","P-09","P-10","V-02"]},{id:"HAB-02",nombre:"Sala",limites:[[0,1.5],[3.7,1.5],[3.7,6.9],[0,6.9]],aberturas:["P-01","P-02","V-01"]},{id:"HAB-03",nombre:"Espacio sin uso",limites:[[3.7,1.5],[6,1.5],[6,6.9],[3.7,6.9]],aberturas:["P-02","P-03","P-08","V-02"]},{id:"HAB-04",nombre:"Cuarto principal",limites:[[6,1.5],[9.3,1.5],[9.3,5.78],[6,5.78]],aberturas:["P-04","V-03","V-04"]},{id:"HAB-05",nombre:"Baño",limites:[[3.7,6.9],[6,6.9],[6,9.6],[3.7,9.6]],aberturas:["P-03","V-05"]},{id:"HAB-06",nombre:"Cuarto secundario",limites:[[6,6.9],[9.3,6.9],[9.3,9.6],[6,9.6]],aberturas:["P-05","V-06"]},{id:"HAB-07",nombre:"Pasillo",limites:[[6,5.78],[9.3,5.78],[9.3,6.9],[6,6.9]],aberturas:["P-04","P-05","P-06","P-08"]},{id:"HAB-08",nombre:"Cocina",limites:[[9.3,1.5],[12.35,1.5],[12.35,9.6],[9.3,9.6]],aberturas:["P-06","P-07","V-07","V-08"]}],eg=[{id:"P-01",muro:"MEX-11",segmento_xz:[[2.5,1.5],[1.6,1.5]]},{id:"P-02",muro:"MIN-01",segmento_xz:[[3.7,5.9],[3.7,6.8]]},{id:"P-03",muro:"MIN-03",segmento_xz:[[4.3,6.9],[5,6.9]]},{id:"P-04",muro:"MIN-05",segmento_xz:[[6.35,5.78],[7.15,5.78]]},{id:"P-05",muro:"MIN-06",segmento_xz:[[6.35,6.9],[7.15,6.9]]},{id:"P-06",muro:"MIN-07",segmento_xz:[[9.3,5.865],[9.3,6.815]]},{id:"P-07",muro:"MEX-06",segmento_xz:[[9.65,9.6],[10.55,9.6]]},{id:"P-08",muro:"MIN-08",segmento_xz:[[6,5.84],[6,6.84]]},{id:"P-09",muro:"POR-D",segmento_xz:[[7.05,.38],[7.05,1.23]]},{id:"P-10",muro:"REJ-C",segmento_xz:[[1.675,0],[2.725,0]]},{id:"V-01",muro:"MEX-01",segmento_xz:[[0,3.45],[0,4.95]]},{id:"V-02",muro:"MEX-10",segmento_xz:[[5.25,1.5],[4.45,1.5]]},{id:"V-03",muro:"MEX-09",segmento_xz:[[8.8,1.5],[8.4,1.5]]},{id:"V-04",muro:"MEX-09",segmento_xz:[[8,1.5],[7.1,1.5]]},{id:"V-05",muro:"MEX-04",segmento_xz:[[4.6,9.6],[5.1,9.6]]},{id:"V-06",muro:"MEX-05",segmento_xz:[[7.15,9.6],[8.15,9.6]]},{id:"V-07",muro:"MEX-07",segmento_xz:[[12.35,3.9],[12.35,3.3]]},{id:"V-08",muro:"MEX-07",segmento_xz:[[12.35,3.3],[12.35,2.7]]}],tg={blanco:"#F5F1E8",arena:"#C9AE8E",madera:"#B17A48",oliva:"#74794E"},ng=[{zona:"frente",estado:"diseño A aprobado",cierre_en_z:0,vanos:["puerta amplia","ventana panorámica privada"],lado_izquierdo:"ciego desde calle",rampa:"desde derecha, cotas pendientes",revisar:["P-10","REJ-C","P-09"]},{zona:"HAB-01",estado:"aprobado con interferencia pendiente en P-09",mantener:["profundidad","P-01","V-02"]},{zona:"lateral izquierdo",cubierta:"independiente",hamacas:2,ancho_base:1.55,ancho_final:1.55,jardin_continuo_estimado_m:1},{zona:"HAB-04",cama_m:[1.5,2],armario_estimado_ancho_fondo_alto:[1.95,.6,2.6],tv:!0,climatizacion:["ventana actual","split futuro por resolver"],ventanas_afectadas:["V-03","V-04"]},{zona:"suite nueva",estado:"programa aprobado, implantación tentativa",ejecutar_automaticamente:!1,rectangulo_xz_hipotesis:[[7.05,0],[10.65,1.5]],acceso_solo:"HAB-04",revisar:["MEX-09","MEX-08","P-09","POR-D","ventilación","altura de piso","paso útil","instalaciones"],piezas:["ducha","sanitario","lavamanos","gabinetes compartidos"]},{zona:"HAB-06",cama_m:[1.35,1.9],armario_estimado_m:[1.2,.5],retirar:["ARQ-001"],conservar:["V-06"]},{zona:"HAB-08",meson:"L con península",puestos_barra:2,puestos_comedor:4,mesa_estimada_m:[1.25,.78],mantener:["P-06","P-07","orientación V-07 y V-08"],electrodomesticos_conmutables:!0},{zona:"HAB-07",conservar:["P-04","P-05","P-06","P-08","escalón ascendente desde HAB-03"]},{zona:"cubierta",propuesta:"platabanda",excluir:["corredor lateral"],estructura_calculada:!1}],ig={estado:"propuesta según referencia patio-jardin.png, con medidas estimadas",usar_render_rechazado:!1,fuentes:["evidencia/IMG-09.webp","evidencia/IMG-10.webp","evidencia/IMG-11.webp","evidencia/IMG-12.webp","evidencia/IMG-13.webp","evidencia/IMG-14.webp","evidencia/IMG-15.webp","evidencia/IMG-16.webp","evidencia/IMG-30.webp"],anclajes_estimados_base:[{estimado:!0,id:"VEG-001",nombre:"Mamón (Melicoccus bijugatus)",anclaje_xz:[5.2,13.5],base:"terreno",altura:9,diametro:8,materiales:["MAT-048","MAT-049","MAT-050","MAT-051"],detalle:"Tronco irregular de 0.55, ramificar desde 2.20 m, copa asimétrica densa",estados:["actual","restaurado"]},{estimado:!0,id:"VEG-002",nombre:"Cactus, especie sin identificar",anclaje_xz:[4.9,10.18],base:"terreno",altura:2.4,diametro:.65,materiales:["MAT-050","MAT-051"],detalle:"Conservar contorno aproximado",estados:["actual","restaurado"]},{estimado:!0,id:"ESC-EXT-002",origen_centro_primer_frente_xyz:[13.05,0,12.9],direccion_xz:[1,0],contrahuellas:5,altura:.17,huella:.29,ancho:1.2,y_llegada:.85,materiales:["MAT-009"],fotos:["IMG-11","IMG-16","IMG-30"],regla:"Primera contrahuella en origen. Última a (n−1) huellas, seguida por descanso."}],programa:["grama","caminería","corredor","muro iluminado","parrillera","comedor exterior"]},gu={zonas_base:Q_,vanos_base:eg,paleta_srgb_sugerida:tg,cambios:ng,patio:ig};function rg(i,e){const t=i.niveles[0],n=i.terreno_y_exterior,[[r,s],[o,a]]=e.cambios.find(h=>h.zona==="suite nueva").rectangulo_xz_hipotesis,l=["P-09","V-03","V-04"];t.aberturas=t.aberturas.filter(h=>!l.includes(h.id));for(const h of i.habitaciones)h.aberturas=h.aberturas.filter(f=>!l.includes(f));t.aberturas.push({id:"P-11",tipo:"Corredera empotrada",muro:"MEX-09",segmento_xz:[[8.87,a],[8.01,a]],ancho:.86,alto:2.14,y_inferior:.15,zonas:["HAB-04","SUITE"]}),i.habitaciones.find(h=>h.id==="HAB-04").aberturas.push("P-11");const c=[[r,s],[o,s],[o,a],[r,a]];i.habitaciones.push({id:"SUITE",nombre:"Baño privado",limites:c,aberturas:["P-11"],piso:"PIS-S",y:.15,otras_camaras:[]}),t.pisos.push({id:"PIS-S",limites:c,espesor:.15,y:.15,material:"travertino"});const u=(h,f,d,_)=>({id:h,desde:f,hasta:d,normal_interior:_,espesor:.12,y_base:0,y_coronacion_extremos:[3.05,3.05],material:"cal",material_interior:"travertino"});t.muros.push(u("SUITE-F",[r,s],[o,s],[0,1]),u("SUITE-D",[o,s],[o,a],[-1,0])),t.muros.find(h=>h.id==="POR-D").material="travertino",n.cerramientos.find(h=>h.id==="CER-001").desde=[o,s],n.terreno.patio_frontal[0][0]=o,n.terreno.patio_frontal[3][0]=o}const Kt=(i,e,t)=>[i,e,-t],sn=(i,e,t)=>i+(e-i)*t,Wi=i=>[...new Set(i.map(e=>+e.toFixed(8)))].sort((e,t)=>e-t),Ga=i=>[Math.min(...i),Math.max(...i)];function bt(i){return[0,1].map(e=>Ga(i.map(t=>t[e])))}const Cs=(i,e)=>i.every(([t,n],r)=>e[r]>=t&&e[r]<=n);function _t(i,e,t,n,r){const s=n.map(u=>Kt(...u)),[o,a,l]=Kt(...r),c=s[0];for(let u=2;u<s.length;u++){const h=s[u-1],f=s[u],[d,_,g]=h.map((v,b)=>v-c[b]),[m,p,x]=f.map((v,b)=>v-c[b]),M=o*(_*x-g*p)+a*(g*m-d*x)+l*(d*p-_*m);Math.abs(M)<1e-12||i.push({id:e,mat:t,xyz:M>0?[...c,...h,...f]:[...c,...f,...h]})}}function Qi(i,e,t,n,r,s=t,o=[!0,!0,!0,!0]){const a=n.map(([c,,u],h)=>[c,Array.isArray(r)?r[h]:r,u]);_t(i,e,t,n,[0,1,0]),_t(i,e,t,a,[0,-1,0]),[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]].forEach((c,u)=>{const h=(u+1)%4;o[u]&&_t(i,e,Array.isArray(s)?s[u]:s,[n[u],n[h],a[h],a[u]],c)})}function Gt(i,e,t,[[n,r,s],[o,a,l]],c,u){Qi(i,e,t,[[n,a,s],[o,a,s],[o,a,l],[n,a,l]],r,c,u)}function po(i,e,t,[n,r],[s,o],a){_t(i,e,t,[[n,s],[r,s],[r,o],[n,o]].map(([c,u])=>[c,a(c,u),u]),[0,1,0])}function Tn(i){const[e,,t]=i.origen_centro_primer_frente_xyz;return[e,t].map((n,r)=>i.direccion_xz[r]?[n,n+i.huella*i.contrahuellas]:[n-i.ancho/2,n+i.ancho/2])}function sg(i){const e=[],{calle:t,terreno:n,escaleras:r,plataformas:s}=i,o=Object.entries(n.pesos_actual).sort((y,S)=>S[1]-y[1])[0][0],a=t.perfil_xy,l=y=>{const S=a.findIndex(([F],O)=>O>0&&F>=y),[C,I]=a[S-1],[U,z]=a[S];return sn(I,z,(y-C)/(U-C))};for(let y=1;y<a.length;y++)po(e,"Calle",t.material,[a[y-1][0],a[y][0]],bt(t.limites)[1],l);const c=r.filter(y=>y.direccion_xz[1]),[[u,h],[f,d]]=bt(n.franja_frontal),_=Wi([u,h,...a.map(y=>y[0]),...c.flatMap(y=>Tn(y)[0])]).filter(y=>y>=u&&y<=h);for(let y=1;y<_.length;y++){const S=_[y-1],C=_[y],I=c.find(O=>{const[[j,G]]=Tn(O);return(S+C)/2>j&&(S+C)/2<G}),U=s.cajas.find(([[O,,j],[G]])=>j===f&&S>=O&&C<=G),[,,z]=(I==null?void 0:I.origen_centro_primer_frente_xyz)??[0,0,d],F=(I==null?void 0:I.origen_centro_primer_frente_xyz[1])??n.y_patio;if(U){const O=U[1][1];_t(e,"Franja frontal",s.material,[[S,l(S),f],[C,l(C),f],[C,O,f],[S,O,f]],[0,0,-1])}else po(e,"Franja frontal",o,[S,C],[f,z],(O,j)=>j===f?l(O):F)}for(const y of Wi(c.flatMap(S=>Tn(S)[0]))){const S=[1,0].map(I=>{const U=c.find(te=>Math.abs(Tn(te)[0][I]-y)<1e-6),z=U==null?void 0:U.origen_centro_primer_frente_xyz[0],F=U&&s.cajas.find(([[te,,ae],[W]])=>ae===f&&z>=te&&z<=W),[,O,j]=(U==null?void 0:U.origen_centro_primer_frente_xyz)??[y,n.y_patio,d],G=U?Tn(U)[1][1]:d,Q=U&&s.cajas.find(([[te,,ae],[W]])=>Math.abs(ae-G)<1e-6&&z>=te&&z<=W);return{z:j,end:G,base:te=>F?F[1][1]:sn(l(y),O,(te-f)/(j-f)),middle:O,last:(Q==null?void 0:Q[0][1])??O}}),C=Wi([f,d,...S.flatMap(I=>[I.z,I.end])]);for(let I=1;I<C.length;I++){const U=C[I-1],z=C[I],F=(U+z)/2,[O,j]=S.map(ae=>F<ae.z?ae.base:()=>F<ae.end?ae.middle:ae.last),G=O(U)-j(U),Q=O(z)-j(z),te=G*Q<0?[U,sn(U,z,G/(G-Q)),z]:[U,z];for(let ae=1;ae<te.length;ae++){const W=te[ae-1],K=te[ae],re=(W+K)/2;_t(e,"Franja frontal",o,[[y,O(W),W],[y,O(K),K],[y,j(K),K],[y,j(W),W]],[O(re)>j(re)?1:-1,0,0])}}}const g=r.find(y=>y.direccion_xz[0]),[[m,p],[x,M]]=Tn(g);for(const[y,S]of Object.entries(n)){if(!Array.isArray(S)||S.length!==4||y==="franja_frontal")continue;const[[C,I],[U,z]]=bt(S),F=y==="terraza_alta",O=F?n.y_terraza:n.y_patio,j=I<=m||C>=p||z<=x||U>=M?[[[C,I],[U,z]]]:[[[C,I],[U,x]],[[C,I],[M,z]],[F?[p,I]:[C,m],[x,M]]];for(const[G,Q]of j)po(e,y,o,G,Q,()=>O)}const[[v,b],[E,A]]=bt(n.terraza_alta),R=([y,S],[C,I],U)=>_t(e,"Terraza",o,[[y,n.y_patio,S],[C,n.y_patio,I],[C,n.y_terraza,I],[y,n.y_terraza,S]],U);return R([v,E],[b,E],[0,0,-1]),R([v,E],[v,x],[-1,0,0]),R([v,M],[v,A],[-1,0,0]),R([b,E],[b,A],[1,0,0]),R([v,A],[b,A],[0,0,1]),e}function og(i,e){const t=[],{plataformas:n}=i;for(const o of i.escaleras){const a=Tn(o),l=o.direccion_xz[0]?0:1,[c,u=c]=o.materiales,h=o.origen_centro_primer_frente_xyz[1];for(let f=0;f<o.contrahuellas;f++){const d=a[l][0]+f*o.huella,_=d+o.huella,g=h+o.altura*(f+1),[[m,p],[x,M]]=a.map((R,y)=>y===l?[d,_]:R);if(n.cajas.some(([[R,,y],[S,C,I]])=>Math.abs(R-m)+Math.abs(S-p)+Math.abs(y-x)+Math.abs(I-M)+Math.abs(C-g)<1e-7))continue;const b=l===0?[!0,!1,!0,!1]:[!1,!0,!1,!0];Gt(t,o.id,c,[[m,h,x],[p,g,M]],u,b);const E=l===0?m:p,A=l===0?M:x;_t(t,o.id,u,[[m,g,x],[E,g,A],[E,g-o.altura,A],[m,g-o.altura,x]],l===0?[-1,0,0]:[0,0,-1])}}const r=bt(i.calle.limites)[1][1];for(const o of n.cajas){const a=o[0][2];if(a===r)Gt(t,"Plataformas",n.material,o,n.material,[!1,!1,!0,!1]);else if(i.escaleras.some(l=>Math.abs(Tn(l)[1][1]-a)<1e-7))Gt(t,"Plataformas",n.material,o);else{const[[l,,c],[u,h,f]]=o,d=i.escaleras.find(_=>Math.abs(Tn(_)[0][0]-l)<1e-7);Gt(t,"Plataformas",n.material,o,n.material,[!1,!0,!0,!0]),_t(t,d.id,d.materiales[1],[[l,h,c],[u,h,c],[u,h-d.altura,c],[l,h-d.altura,c]],[0,0,-1])}}const s=n.basamento_izquierdo;Gt(t,"Basamento",s.material,s.caja);for(const[[o],[a,l,c]]of n.cajas){const u=e.find(f=>bt(f.limites)[1][0]===c&&bt(f.limites)[0][0]<=o&&bt(f.limites)[0][1]>=a);if(!u||o===s.caja[0][0])continue;const h=u.y-u.espesor;l<h&&_t(t,"Basamento",n.material,[[o,l,c],[a,l,c],[a,h,c],[o,h,c]],[0,0,-1])}return t}function ag(i){const e=[],t=i.terreno,[[n],[r]]=bt(t.terraza_alta);for(const s of i.cerramientos){const{desde:o,hasta:a,espesor:l,material_interior:c,material_exterior:u}=s,h=o[0]===a[0]?1:0,f=o[h],d=a[h],_=o[1-h],g=[f,d,h?r:n];if(s.modulo)for(let p=f+s.modulo;p<d;p+=s.modulo)g.push(p);const m=Wi(g).filter(p=>p>=f&&p<=d);for(let p=1;p<m.length;p++){const x=m[p-1],M=m[p],[v,b]=h?[_,x]:[x,_],A=v>=n&&b>=r&&s.base!=="Y=0"?t.y_terraza:t.y_patio,R=l/2,y=h?[_-R,A,x]:[x,A,_-R],S=h?[_+R,A+s.alto,M]:[M,A+s.alto,_+R];Gt(e,s.id,c,[y,S],[u??c,c,c,c])}}return e}function lg(i,e){const{desde:t,hasta:n,espesor:r,normal_interior:s,y_coronacion_extremos:[o,a]}=i,l=t[0]===n[0]?1:0,c=1-l,u=bt([t,n]);u[c]=s?Ga([t[c],t[c]+s[c]*r]):[t[c]-r/2,t[c]+r/2];const h=e.aberturas.filter(f=>f.muro===i.id).map(f=>({span:bt(f.segmento_xz)[l],low:f.y_inferior,high:f.y_inferior+f.alto}));return{w:i,axis:l,rect:u,holes:h,top:f=>sn(o,a,(f[l]-t[l])/(n[l]-t[l]))}}const cg=([i,e],[t,n])=>[[i,t],[e,t],[e,n],[i,n]],Pt=([i,e],t)=>[i,t,e],vu=[[0,0,-1],[1,0,0],[0,0,1],[-1,0,0]];function ug(i){const e=[],t=new Map,n=i.muros.map(o=>lg(o,i)),[r,s]=[0,1].map(o=>Wi(n.flatMap(({rect:a,axis:l,holes:c,w:u})=>[...a[o],...o===l?c.flatMap(h=>h.span):[],...(o===1?u.tramos_acabado_exterior_z??[]:[]).flatMap(([h,f])=>[h,f])])));for(let o=1;o<r.length;o++)for(let a=1;a<s.length;a++){const l=cg(r.slice(o-1,o+1),s.slice(a-1,a+1)),c=l[0].map((x,M)=>(l[2][M]+x)/2),u=n.filter(x=>Cs(x.rect,c));if(!u.length)continue;const h=x=>x.holes.find(({span:[M,v]})=>M<c[x.axis]&&c[x.axis]<v),f=u.find(h)??u[0],{w:d,top:_}=f,g=h(f),m=()=>d.y_base;let p=g?[[m,()=>g.low],[()=>g.high,_]]:[[m,_]];if(d.patrones){const x=i.herreria.marco;p=g?[]:[[m,()=>m()+x],[M=>_(M)-x,_]]}p=p.filter(([x,M])=>M(c)>x(c)+1e-8),t.set([o,a].join(),{i:o,j:a,points:l,mid:c,w:d,bands:p})}for(const{i:o,j:a,points:l,mid:c,w:u,bands:h}of t.values())for(const[f,d]of h)_t(e,u.id,u.material,l.map(_=>Pt(_,d(_))),[0,1,0]),_t(e,u.id,u.material,l.map(_=>Pt(_,f(_))),[0,-1,0]),vu.forEach(([_,g,m],p)=>{var C;const x=t.get([o+_,a+m].join()),M=l[p],v=l[(p+1)%4],b=u.normal_interior,E=b&&b[0]*_+b[1]*m>0,A=(C=u.tramos_acabado_exterior_z)==null?void 0:C.find(([I,U])=>I<=c[1]&&c[1]<U),R=(E?u.material_interior:A==null?void 0:A[2])??u.material;let y=f;function S(I){const U=F=>y(F),z=F=>Math.max(U(F),Math.min(d(F),I(F)));_t(e,u.id,R,[Pt(M,U(M)),Pt(v,U(v)),Pt(v,z(v)),Pt(M,z(M))],[_,g,m])}for(const[I,U]of(x==null?void 0:x.bands)??[]){S(I);const z=y;y=F=>Math.max(z(F),U(F))}S(d)});return e}function hg(i){const e=[];for(const t of i.pisos){const n=t.limites.map(r=>Pt(r,t.y));Qi(e,t.id,t.material,n,t.y-t.espesor,t.material,[]),vu.forEach((r,s)=>{const o=t.limites[s],a=t.limites[(s+1)%4],l=s%2,c=1-l,[u,h]=Ga([o[l],a[l]]),f=i.pisos.filter(_=>_!==t&&_.y===t.y&&bt(_.limites)[c].includes(o[c])),d=Wi([u,h,...f.flatMap(_=>bt(_.limites)[l])]).filter(_=>_>=u&&_<=h);for(let _=1;_<d.length;_++){const g=b=>l?[o[0],b]:[b,o[1]],m=g(d[_-1]),p=g(d[_]),x=f.find(b=>Cs(bt(b.limites),g((d[_-1]+d[_])/2))),M=t.y-t.espesor,v=t.y-((x==null?void 0:x.espesor)??0);v>M&&_t(e,t.id,t.material,[Pt(m,M),Pt(p,M),Pt(p,v),Pt(m,v)],r)}})}return e}function dg(i){const e=[];for(const t of i.elementos_estructurales){const{id:n,material:r}=t;if(t.vertices)continue;if(t.frente_xz){const[p,x]=t.frente_xz,M=i.pisos.find(b=>b.y===t.hasta_y&&Cs(bt(b.limites),p)),v=t.hasta_y-M.espesor;_t(e,n,r,[Pt(p,t.desde_y),Pt(x,t.desde_y),Pt(x,v),Pt(p,v)],[-1,0,0]);continue}const[[s,o,a],[l,c,u]]=t.eje_xyz,[h,f]=t.seccion,d=o!==c,_=s===l?h/2:0,g=a===u?(d?f:h)/2:0,m=d||n.startsWith("ARQ")||n.startsWith("REM")?o:o-f/2;Gt(e,n,r,[[s-_,m,a-g],[l+_,d?c:m+f,u+g]])}return e}function fg(i){const e=[];for(const n of i){let g=function(m,p,x){const M=m.map((v,b)=>sn(v,p[b],x));return h&&(M[1]+=f/2*(1-Math.cos(2*Math.PI*d*x/h))),M};var t=g;const{id:r,vertices:[s,o,a,l],espesor:c,material:u,paso:h,onda_pico_valle:f}=n,d=l[2]-s[2],_=h?Math.ceil(d/h*12):1;for(let m=0;m<_;m++){const p=m/_,x=(m+1)/_,M=[g(s,l,p),g(o,a,p),g(o,a,x),g(s,l,x)];Qi(e,r,u,M.map(([v,b,E])=>[v,b+c,E]),M.map(v=>v[1]),u,[m===0,!0,m===_-1,!0])}}return e}function xu(i){function e(r,s){if(!r)throw new Error("Especificación inválida en "+s)}const t=i.niveles[0];e(i.metadata.unidad==="m","unidad");const n=new Set;for(const r of[...t.muros,...t.aberturas,...t.pisos,...t.techos,...t.elementos_estructurales,...i.camaras,...i.terreno_y_exterior.escaleras,...i.terreno_y_exterior.cerramientos])e(r.id&&!n.has(r.id),r.id),n.add(r.id),r.material&&e(i.materiales[r.material],r.id);for(const r of t.muros)e(r.desde.filter((s,o)=>s!==r.hasta[o]).length===1&&r.espesor>0&&r.y_coronacion_extremos.every(s=>s>r.y_base),r.id);for(const r of t.aberturas){const s=t.muros.find(l=>l.id===r.muro),[o,a]=r.segmento_xz;e(s&&r.segmento_xz.every(l=>Cs(bt([s.desde,s.hasta]),l))&&Math.abs(Math.hypot(o[0]-a[0],o[1]-a[1])-r.ancho)<1e-6&&r.y_inferior>=s.y_base&&r.alto>0,r.id)}for(const r of i.camaras)e([r.posicion,r.objetivo].every(s=>s.length===3&&s.every(Number.isFinite))&&r.fov_vertical_grados>0&&r.fov_vertical_grados<180,r.id);for(const r of i.terreno_y_exterior.escaleras)e(Math.abs(r.origen_centro_primer_frente_xyz[1]+r.contrahuellas*r.altura-r.y_llegada)<1e-6,r.id)}function Mu(i){xu(i);const e=i.niveles[0],t=i.terreno_y_exterior,n={terreno:sg(t),escaleras:og(t,e.pisos),cerramientos:ag(t),pisos:hg(e),muros:ug(e),estructura:dg(e),cubiertas:fg(e.techos)};for(const r of Object.values(n))for(const{id:s,xyz:o,mat:a}of r)if(!o.every(Number.isFinite)||!i.materiales[a])throw Error("Geometría inválida en "+s);return n}function pg(i){const e=["Fachada","Patio posterior","Patio frontal","Corredor lateral","Terraza posterior"];return i.camaras.map(t=>{const n=i.habitaciones.find(r=>[r.camara,...r.otras_camaras].includes(t.id));return{id:t.id,name:(n==null?void 0:n.nombre)??e[Number(t.id.slice(4))-18]??"Exterior",eye:Kt(...t.posicion),target:Kt(...t.objetivo),fov:t.fov_vertical_grados}})}function Jn(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}const nn=i=>Math.max(0,Math.min(1,i)),lc=i=>i*i*(3-2*i),gs=(i,e,t)=>i+(e-i)*t,pa=i=>i.slice(1).match(/../g).map(e=>parseInt(e,16)),mo=new Map;function jn(i,e){const t=i+"/"+e;if(mo.has(t))return mo.get(t);const n=Jn(e+728),r=e,s=Float32Array.from({length:r*r},()=>n()*2-1),o=new Float32Array(i*i);for(let a=0;a<i;a++){const l=a*r/i,c=Math.floor(l),u=c*r,h=(c+1)%r*r,f=lc(l-c);for(let d=0;d<i;d++){const _=d*r/i,g=Math.floor(_),m=(g+1)%r,p=lc(_-g);o[a*i+d]=gs(gs(s[u+g],s[u+m],p),gs(s[h+g],s[h+m],p),f)}}return mo.set(t,o),o}function mg(i,e,t){const n=t.slice().sort();let r=0;return Object.entries(i).map(([s,o])=>(r+=o,{id:s,color:pa(e[s].color_hex),limit:n[Math.min(n.length-1,Math.floor(r*n.length))]}))}function _g(i,e,t,n,r=!1){var de;const s=e[i],o=s.textura_procedural,a=Number(i.slice(4)),l=!!n,c=/Hiladas trabadas/.test(o),u=/Hiladas alternas|por hilada/.test(o),h=/Piezas|Juntas alineadas/.test(o),f=/Veta|Surcos/.test(o),d=/Pañete|Grano fino|Ondulación leve|Relieve rugoso|Manchas inferiores|Referencia única/.test(o),_=/Ondas físicas|Ondulado/.test(o),g=/Nubes|Paños irregulares|Cemento|llana|árido/i.test(o),m=a===59||a===45||a===46,p=l||a===4||c||m?1024:512,x=l?9.6:h||a===20?1.2:u?1.6:c?4:a===10?1:f?1.6:m?3.2:4.8,M=pa(r?((de=o.match(/#[0-9A-Fa-f]{6}/))==null?void 0:de[0])??s.color_hex:s.color_hex),v=H=>pa(e[H].color_hex),b=v("MAT-008"),E=v("MAT-022"),A=v("MAT-014"),R=jn(p,3),y=jn(p,7),S=jn(p,29),C=jn(p,113),I=Jn(173+a),U=new Uint8ClampedArray(p*p*4),z=new Uint8Array(p*p),F=l?R.map((H,q)=>H*.48+y[q]*.43+S[q]*.27+C[q]*.16):null,O=(n==null?void 0:n["MAT-056"])??0,j=(n==null?void 0:n["MAT-047"])??0,G=(n==null?void 0:n["MAT-046"])??0,Q=v("MAT-056"),te=v("MAT-047"),ae=v("MAT-046"),W=l?Object.fromEntries(Object.entries(n).filter(([H])=>!["MAT-056","MAT-047","MAT-046"].includes(H)).map(([H,q])=>[H,q/(1-O-j-G)])):null,K=l?mg(W,e,F):null,re=Math.PI*2;for(let H=0;H<p;H++){const q=(H+.5)*x/p;for(let le=0;le<p;le++){const xe=H*p+le,Se=(le+.5)*x/p,ke=R[xe],nt=y[xe],L=S[xe],De=C[xe],pe=I()*2-1,Ee=.45*ke+.32*nt+.17*L+.06*De;let Me=M,Je=M,ve=0,ye=1+.046*Ee+.025*pe,je=.5+.09*pe+.065*L;if(l){let P=0;for(;P<K.length-1&&F[xe]>K[P].limit;)P++;Me=K[P].color;const T=K[P].id;ye=1+.28*pe+.23*L+.15*De+.12*nt,je=.5+.24*De+.19*pe+.11*L;const k=(pe+1)/2;k<O?(Me=Q,je+=.2,ye=1+.26*De):k<O+j?(Me=te,ye=1+.3*De+.29*L,je+=.12):k<O+j+G&&(Me=ae,ye=.93+.12*L),T==="MAT-045"&&(ye+=.14*Math.sin(le*2+De*3))}else if(m){const P=Math.sin(le*2.53+De*4+H*.32);ye=1+.08*(.55*nt+.45*ke)+.19*pe+.13*P+.08*L,je=.5+.27*P+.2*pe}else if(h||c||u){const P=h?.3:c?.4:.2,T=h?.3:c?.2:.08,k=Se+(h?0:Math.floor(q/T)%2*P/2),Z=Math.min(k%P,P-k%P,a===6?T:Math.min(q%T,T-q%T)),$=nn((Z-(h?.004:.005))/.002);ye=1+Math.sin(Math.floor(k/P)*37+Math.floor(q/T)*53)*(h?.045:.12)+.09*nt+.06*De+pe*(h?.045:.14),t&&(ye-=.19*nn((Ee+.15)*2)),Je=b,ve=(1-$)*(h?.62:.92),je=.19+.49*$+.06*pe+.04*De,ye*=.74+.26*$}else if(a===4||g||a===55){const P=a===55,T=Math.sin(q*40+L*2+ke*5);ye=1+.19*Ee+.055*De+.06*L+.024*T+pe*(P?.26:.085),je=.5+.16*pe+.09*De+.06*nt,P&&(ye=1+.09*Ee+.1*De+.26*pe),(P||a===9)&&(pe>.78&&(ye+=.23),pe<-.83&&(ye-=.23),je+=.16*pe),t&&(ye-=.24*nn((nt+.38*L+.18*De)*1.8),a===4&&(Je=E,ve=nn((.25*ke+.55*nt+.24*L+.22*De+.12*pe-.21)*3),pe>.976&&L>.05&&(ve=1),je-=ve*.13))}else if(d){if(ye=1+(a===1||a===19?.04:.075)*Ee+.035*pe+.02*De,je=.5+.14*pe+.06*De+.08*L,t){const T=nn(1-q/(.49+.24*nt+.12*L+.06*De)),k=nn((Ee+.07*De-.19)*2);Je=E,ve=.42*T+.23*k+.11*nn((L+De-1)*3),ye-=.17*T+.055*k}}else if(a===20){const P=Math.abs(Se%.3-.15),T=Math.abs(q%.3-.15),k=Math.cos(2*re*Math.max(P,T)/.15)+Math.cos(re*(P+T)/.075);je=.48+.18*k+.08*pe,ye=1+.047*k+.025*pe}else if(a===10||a===39){const P=a===10?Se/.25:q/.04,T=P%1<.029;ye=T?.68:1+.034*Math.cos(P*re*5)+.026*pe,je=T?.13:.57+.12*Math.cos(P*re*5)}else if(f){const P=Math.sin(88*re*Se/x+6*Ee+1.8*L+De);ye=1+.2*Ee+.115*P+.05*pe,je=.5+.17*P+.05*pe}else if(a===24||a===58){const P=(Se+q)%.24;je=P<.018?.25:.64,ye=P<.018?.83:1+.04*Ee,t&&(Je=A,ve=nn((Ee+.18*De-.39)*3))}else _||/Metal|Esmalte|Acero|Pintura|Rayas|Aluminio|Picaduras/.test(o)?(ye=1+.065*Ee+.03*pe+.02*Math.sin(H*3),je=.5+.065*pe+.04*De,t&&(Je=A,ve=nn((.32*ke+.44*nt+.26*De+.17*pe-(_?.36:.48))*3),ye-=.17*nn((Ee+.35)*1.4),je+=.12*ve)):a>=42&&a<=56&&(ye=1+.19*Ee+.21*pe+.14*De,je=.5+.19*De+.19*pe);const ut=xe*4;for(let P=0;P<3;P++)U[ut+P]=gs(Me[P],Je[P],ve)*ye;U[ut+3]=255,z[xe]=255*nn(je)}}return{size:p,meters:x,data:U,height:z}}function yu(i){const e=i.paleta_srgb_sugerida;return{cal:e.blanco,arena:e.arena,roble:e.madera,oliva:e.oliva,nogal:"#815334",yute:"#C6A574",terracota:"#B56643",ceramica:"#FFF9EE",tierra:"#493629",salvia:"#708746",ocre:"#F5A133",arcilla:"#CE5720",pergamino:"#E9D4AF",espiga:"#A8AE65",lino:"#EDE1C9",algodon:"#FFF9EE",tapiz:"#DBBA92",cuarzo:"#F1E7D9",travertino:"#E4CEAF",gres:"#D6B894",porcelana:"#DAC2A4",bronce:"#443327",carbon:"#332b29",negro:"#242425",acero:"#9DABA9",espejo:"#a2b7b3",cristal:"#739594",visillo:"#BDA98B",luz:"#FFDF9E",tarea:"#FFF8E5",hoja:"#546D37",palma:"#829443",barro:"#BF7044",estudio:"#E35A2D",eje:"#278EBA"}}function gg(i){const t=new Uint8ClampedArray(1048576),n=Jn(157),r=i==="roble"||i==="nogal",s=i==="porcelana"||i==="gres",o=jn(512,3),a=jn(512,7),l=jn(512,113),c=jn(512,29);for(let h=0;h<512;h++)for(let f=0;f<512;f++){const d=h*512+f,_=f*2*Math.PI/512,g=h*2*Math.PI/512,m=o[d]*.48+a[d]*.29+c[d]*.16+l[d]*.07,p=n()-.5;let x=247+m*12+p*8,M=0;if(r){const v=21*_+.56*Math.sin(3*g+2*_)+1.28*Math.sin(6*_)+m*3.4;x=233+Math.sin(v)*8+Math.sin(v*3+m)*6+p*14+19*m-16*Math.pow(Math.abs(Math.sin(v*.5)),14),M=5+4*m}else if(i==="cloth"||i==="visillo"){const v=Math.cos(86*_+.5*Math.sin(62*g))*Math.sin(74*g)+.52*Math.sin(5*_+7*g);x=i==="visillo"?h%6===0?169:240:234+v*19+p*26+m*14}else if(i!=="plaster"){const v=i==="travertino"?7*g+m*2:3*_+2*g+m*6,b=Math.pow(Math.max(0,Math.cos(v)),14);x=242+m*19+l[d]*6-b*8+p*11-10*Math.exp(-Math.abs(a[d]*8+3*c[d]+l[d])),i==="travertino"&&l[d]>.69&&(x-=32),s&&(f<2||h<2)&&(x=192),M=b*3}t[4*d]=x+M,t[4*d+1]=x,t[4*d+2]=x-M,t[4*d+3]=255}const u=new Ts(new Uint8Array(t.buffer),512,512);return u.wrapS=u.wrapT=br,u.colorSpace=Nt,u.magFilter=Wt,u.minFilter=Cn,u.generateMipmaps=!0,u.anisotropy=4,u.repeat.set(r?1.4:1/1.2,r?.42:1/1.2),i==="cloth"&&u.repeat.set(2.3,2.3),i==="plaster"&&u.repeat.set(.43,.43),u.needsUpdate=!0,u}function vg(i){const e={},t=new Map;for(const[n,r]of Object.entries(yu(i))){const s=["bronce","acero"].includes(n),o=n==="cristal",a=n==="estudio"||n==="eje",l=new mi({name:n,color:r,roughness:o?.15:s?.32:.74,metalness:s?.52:0,transparent:o||a,opacity:o?.32:a?.68:1,depthWrite:!(o||a)});["visillo","lino","tapiz","algodon","oliva","terracota","hoja","salvia","palma","ocre","arcilla","cristal","yute","roble"].includes(n)&&(l.side=It);const c=["algodon","tapiz","oliva","lino","terracota","yute"].includes(n)?"cloth":["cal","arena"].includes(n)?"plaster":n;["cloth","plaster","roble","nogal","porcelana","gres","cuarzo","travertino","visillo"].includes(c)&&(t.has(c)||t.set(c,gg(c)),l.map=l.bumpMap=t.get(c),l.bumpScale=c==="cloth"?.011:c==="plaster"?.006:.007,["cuarzo","porcelana"].includes(c)&&(l.roughness=.47)),n==="cristal"&&(l.metalness=.24,l.envMapIntensity=.77),n==="ceramica"&&(l.roughness=.235),n==="negro"&&(l.roughness=.188),n==="espejo"&&(l.roughness=.14,l.metalness=.24),(["luz","tarea"].includes(n)||a)&&l.emissive.set(r),e[n]=l}return e}const hr=new D;function $t(i,e,t,n,r,s){const o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;hr.copy(e),hr[n]=0,hr.normalize();const c=.5*o/(o+a),u=1-hr.angleTo(i)/l;return Math.sign(hr[t])===1?u*c:a/(o+a)+c+c*(1-u)}class Wa extends Kn{constructor(e=1,t=1,n=1,r=2,s=.1){const o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new D,c=new D,u=new D(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,_=h.length/6,g=new D,m=.5/o;for(let p=0,x=0;p<h.length;p+=3,x+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*s,h[p+1]=u.y*Math.sign(l.y)+c.y*s,h[p+2]=u.z*Math.sign(l.z)+c.z*s,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/_)){case 0:g.set(1,0,0),d[x+0]=$t(g,c,"z","y",s,n),d[x+1]=1-$t(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),d[x+0]=1-$t(g,c,"z","y",s,n),d[x+1]=1-$t(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),d[x+0]=1-$t(g,c,"x","z",s,e),d[x+1]=$t(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),d[x+0]=1-$t(g,c,"x","z",s,e),d[x+1]=1-$t(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),d[x+0]=1-$t(g,c,"x","y",s,e),d[x+1]=1-$t(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),d[x+0]=$t(g,c,"x","y",s,e),d[x+1]=1-$t(g,c,"y","x",s,t);break}}static fromJSON(e){return new Wa(e.width,e.height,e.depth,e.segments,e.radius)}}const cc=new xi(.5,.5,1,24),xg=new xi(.5,.5,1,8),Mg=new xi(.5,.31,1,10),yg=new D(0,1,0),_o=new Map,go=Math.PI;function Ke(i,e){function t(h,f,d=0,_=0,g=0,m=1,p=1,x=1,M){var y,S;const{position:v,normal:b}=h.attributes,E=new D,A=new D(m,p,x),R=((y=h.index)==null?void 0:y.count)??v.count;for(let C=0;C<R;C+=3){const I=[],U=[];for(let z=C;z<C+3;z++){const F=((S=h.index)==null?void 0:S.getX(z))??z;E.fromBufferAttribute(v,F).multiply(A),M&&E.applyQuaternion(M),I.push(E.x+d,E.y+_,E.z-g),E.fromBufferAttribute(b,F).divide(A).normalize(),M&&E.applyQuaternion(M),U.push(E.x,E.y,E.z)}i.push({id:e,mat:f,xyz:I,normals:U})}}function n(h,f,d,_,g,m,p,x=.46*Math.min(g,m,p),M){const v=Math.min(x,.49*Math.min(g,m,p)),b=[g,m,p,v].join("/");_o.has(b)||_o.set(b,new Wa(g,m,p,v>.018?2:1,v)),t(_o.get(b),h,f,d,_,1,1,1,M)}function r(h,f,d,_,g,m,p){Math.min(g,m,p)>.031&&Math.max(g,m,p)<2.7&&!["luz","tarea","cristal"].includes(h)?n(h,f,d+m/2,_,g,m,p,.008):Gt(i,e,h,[[f-g/2,d,_-p/2],[f+g/2,d+m,_+p/2]])}const s=(h,f,d,_,g,m,p)=>t(cc,h,f,d,_,g,m,p);function o(h,f,d,_,g=!1){const m=new D(...Kt(...d)).sub(new D(...Kt(...f))),p=m.length();t(g?Mg:h.startsWith("MAT-")?cc:xg,h,...f.map((x,M)=>(x+d[M])/2),_,p,_,new Pn().setFromUnitVectors(yg,m.normalize()))}function a(h,f,d,_=!1,g=f.length){const m=new Jc(f.map(p=>new D(...Kt(...p))),_);t(new ka(m,g,d/2,6,_),h)}function l(h,f,d,_,g,m,p,x,M=24){const v=new Oa(x.map(([b,E])=>new ce(b,E)),M);t(v,h,f,d,_,g,m,p)}function c(h,f,d,_){const g=[],m=[];for(let x=0;x<=d;x++)for(let M=0;M<=f;M++){g.push(...Kt(..._(M/f,x/d)));const v=x*(f+1)+M,b=v+f+1;M<f&&x<d&&m.push(v,v+1,b,b,v+1,b+1)}const p=new St;p.setAttribute("position",new qe(g,3)),p.setIndex(m),p.computeVertexNormals(),t(p,h)}function u(h,f,d,_,g="pot"){const m=g==="bed",p=f+(m?0:.26*_);m||(l(g==="pot"?"ceramica":"barro",h,f,d,_,.27*_,_,[[.1,0],[.143,.14],[.174,.5],[.165,.83],[.14,1],[.122,.98],[.12,.9]],16),s("tierra",h,p-.01*_,d,.26*_,.018*_,.26*_));const x=h*31+d*17;for(let M=0;M<14;M++){const v=M*2.4+x,b=Math.cos(v),E=Math.sin(v),A=M%7/6,R=_*(.42-.29*A),y=_*((m?.36:.24)+.48*A);c(["palma","hoja","salvia"][M%3],2,6,(S,C)=>{const I=(S-.5)*_*.155*(.045+Math.sin(go*C)**.76),U=R*(.045+C**1.38);return[h+b*U-E*I,p+y*C+_*(1-A)*.21*Math.sin(go*C)-Math.abs(I)*.36,d+E*U+b*I]})}if(g==="flower"||m&&_>1){o("hoja",[h,p,d],[h,p+.71*_,d],.015*_);for(let M=0;M<5;M++){const v=x+M*2.4;c(M%2?"ocre":"arcilla",2,4,(b,E)=>{const A=(b-.5)*.06*_*(.08+Math.sin(go*E)),R=_*E*(.18-.027*M);return[h+Math.cos(v)*R-Math.sin(v)*A,p+_*(.61+.024*M+E*(.11+.027*M)),d+Math.sin(v)*R+Math.cos(v)*A]})}}}return{block:r,soft:n,round:s,rod:o,plant:u,patch:c,vessel:l,tube:a}}function bg(i){const{block:e,round:t,rod:n,plant:r,soft:s}=Ke(i.mobiliario,"Comedor exterior"),[o,a]=yr;for(let l=-3;l<=3;l++)e("roble",o,.746,a+.13*l,2.02,.078,.125);for(const l of[-1,1]){for(const c of[-1,1])e("bronce",o+l*.78,0,a+c*.34,.066,.75,.066);for(let c=-1;c<=1;c++){const u=o+c*.67,h=a+l*.766;for(const f of[-.17,.17])for(const d of[-.17,.17])n("nogal",[u+f*1.149,.036,h+d*1.14],[u+f,.45,h+d],.04,!0);s("oliva",u,.466,h,.466,.084,.455);for(const f of[-.192,.192])n("roble",[u+f,.448,h+.18*l],[u+f,.876,h+.24*l],.035);for(let f=0;f<3;f++)s("roble",u,.674+f*.084,h+(.21+f*.012)*l,.445,.069,.036,.014);t("yute",u,.828,a+l*.259,.313,.008,.313),t("ceramica",u,.843,a+l*.259,.238,.019,.238)}}r(o,.824,a,.454,"flower");for(const l of[-.37,.37])t("bronce",o+l,.843,a,.124,.038,.124),t("luz",o+l,.922,a,.071,.121,.071),t("cristal",o+l,.936,a,.113,.162,.113)}function Sg(i){const[e,t]=ki,n=Ke(i.mobiliario,"Sillón colgante"),{tube:r,rod:s,soft:o,patch:a}=n,l=(f,d,_)=>[e+f,d,t+_],c=(f,d)=>Array.from({length:36},(_,g)=>l(f*Math.cos(g*Math.PI/18),d,f*Math.sin(g*Math.PI/18)));Ke(i.pisos,"Base circular").vessel("travertino",e,0,t,2.72,.047,2.72,[[.5,0],[.5,.82],[.494,1],[.001,1]],64),r("bronce",c(1.025,.087),.073,!0);for(const f of[-1,1]){const d=.321*f;r("bronce",[l(d,.08,.965),l(d,1.26,1.005),l(d,2.08,.737),l(d,2.441,.327),l(d,2.491,.05)],.057,!1,24);for(let _=0;_<6;_++){const g=Array.from({length:10},(m,p)=>{const x=p*Math.PI/5,M=.023*Math.cos(x);return l(d+(_%2?M:0),2.464-_*.061+.047*Math.sin(x),.05+(_%2?0:M))});r("bronce",g,.009,!0)}s("bronce",l(d,2.121,.051),l(d,2.005,.065),.022)}const u=(f,d)=>l(1.142*Math.cos(d)*Math.sin(f),1.239+.87*Math.sin(d),.063+.831*Math.cos(d)*Math.cos(f)),h=2.063;for(let f=0;f<=24;f++){const d=h*(f/12-1);r(f%4?"nogal":"bronce",Array.from({length:22},(_,g)=>u(d,-1.46+2.92*g/21)),f%4?.014:.026)}for(let f=0;f<16;f++){const d=-1.465+2.93*f/15;r(f%3?"nogal":"bronce",Array.from({length:26},(_,g)=>u(h*(g/12.5-1),d)),.016)}for(const f of[-1.46,1.46])s("bronce",u(-2.063,f),u(h,f),.029);for(const f of[.458,.495,.532])r("nogal",Array.from({length:32},(d,_)=>l(.895*Math.cos(_*Math.PI/16),f,.521*Math.sin(_*Math.PI/16))),.026,!0);o("lino",e,.588,t-.025,1.79,.246,1.037,.115),o("tapiz",e,1.06,t+.468,1.52,.834,.271,.118);for(const f of[-1,1]){o("algodon",e+f*.758,.814,t+.025,.276,.418,.741,.121),o("lino",e+f*.351,1.122,t+.255,.722,.781,.292,.143);for(const d of[-1,1])a("oliva",10,10,(_,g)=>{const m=2*_-1,p=2*g-1;return l(f*.53+.21*m*(1-.105*p*p),.932+.214*p*(1-.094*m*m)-.041*f*m,-.024+.053*p+d*.105*((1-p*p)*(1-m*m))**.42)})}}function Eg(i){const r=Ke(i.mobiliario,"Parrillera"),{block:s,rod:o,plant:a,round:l,tube:c}=r;for(const d of[-1,1]){for(const _ of[.676,1.694])s("travertino",.235+d*_,.038,16.39,.127,.853,.886);s("travertino",.235+d*.676,.89,16.39,.127,.824,.886),s("travertino",.235+d*1.188,.837,16.39,1.024,.078,.9)}s("travertino",.235,.037,16.39,1.46,.092,.883),s("travertino",.235,.754,16.39,1.46,.148,.906),s("tierra",.235,.125,16.792,1.234,1.597,.071);for(let d=0;d<4;d++)for(let _=0;_<7-d;_++){const g=.235+(_-(6-d)/2)*.164,m=.209+d*.142,p=16.046+.035*Math.cos(_*24+d);o("nogal",[g,m,p],[g,m,16.718],.157),o("roble",[g,m,p-.006],[g,m,p],.127)}for(let d=0;d<8;d++)for(let _=0;_<4;_++)s((_+d)%3?"tierra":"nogal",.235+(_-1.5)*.307,.912+d*.096,16.742,.302,.092,.035);s("bronce",.235,.909,16.39,1.207,.113,.678),Ke(i.mobiliario,"Brasas").block("carbon",.235,1.023,16.39,1.161,.025,.637);for(let d=-9;d<=9;d++)o("acero",[.235+d*.063,1.071,15.938+.069],[.235+d*.063,1.071,16.712],.013);for(const d of[-1,1])o("bronce",[.235+d*.586,.899,16.055],[.235+d*.586,1.402,16.055],.03);s("travertino",.235,1.692,16.39,1.547,.127,.947);const u=(d,_,g)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([m,p])=>[.235+m*d,g,16.39+p*_]),h=u(.284,.243,2.486),f=u(.749,.461,1.819);for(const[d,_]of[[0,[0,0,-1]],[1,[1,0,0]],[2,[0,0,1]],[3,[-1,0,0]]]){const g=(d+1)%4;_t(i.mobiliario,"Parrillera","travertino",[f[d],f[g],h[g],h[d]],_)}s("travertino",.235,2.482,16.39,.568,.694,.486);for(const d of[-.227,.227])s("travertino",.235+d,3.172,16.39,.104,.143,.481);s("travertino",.235,3.313,16.39,.728,.069,.624),a(.235-.961,.916,16.39,.43),a(.235+.936,.916,16.39+.126,.442),s("acero",.235+1.387,.914,16.39,.493,.023,.357),s("bronce",.235+1.387,.936,16.39,.434,.006,.302),c("bronce",[[.235+1.387,.908,16.39+.247],[.235+1.387,1.223,16.39+.247],[.235+1.387,1.26,16.39+.062],[.235+1.387,1.181,16.39+.032]],.021),l("barro",.235-1.434,1.013,16.39,.209,.193,.209)}function Ag(i){const e=Ke(i.pisos,"Camino exterior");for(let r=0;r<8;r++)for(let s=0;s<5;s++)e.block("travertino",-1.219+.718*r,.002,13.318+.773*s,.712,.034,.767);for(let r=0;r<11;r++)e.block("travertino",Hn,.002,7.169+r*.548,1.044,.024,.431);for(let r=0;r<4;r++)e.block("travertino",10.1,.002,Vn-r*.542,1.026,.024,.443);for(let r=0;r<11;r++)e.block("travertino",Hn+.941+r*.79,.002,Vn,.67,.024,.477);for(let r=0;r<8;r++)e.block("gres",-.943,.002,7.277+r*.754,1.192,.025,.748);const t=Ke(i.muros,"Zócalo del jardín");t.block("travertino",3.682,0,8.25,.041,.191,2.701);for(const[r,s]of[[3.698,9.648],[10.552,12.35]])t.block("travertino",(r+s)/2,0,9.619,s-r,.191,.042);const n=Ke(i.cerramientos,"Balizas");for(const r of Tc)n.round("bronce",Hn-.692,.144,r,.089,.288,.089),n.round("luz",Hn-.692,.277,r,.091,.082,.091),n.round("bronce",Hn-.692,.332,r,.106,.028,.106)}function Tg(i){const e=Ke(i.cerramientos,"Muro del jardín");for(const t of Ec){e.round("bronce",wn+.068,1.49,t,.133,.254,.133);for(const n of[1.359,1.621])e.round("luz",wn+.068,n,t,.117,.014,.117)}for(const t of Ac){e.round("bronce",t,1.506,16.857,.135,.257,.135);for(const n of[1.373,1.638])e.round("luz",t,n,16.857,.12,.015,.12)}for(let t=0;t<8;t++){const n=.003+.25*t;for(const r of[2.32,4.58,7.023,9.72,12.89,15.91])e.block("travertino",wn+.015,n,r,.03,.245,.438);for(const r of[-.94,2.415,4.688,7.61,10.341,12.548])e.block("travertino",r,n,16.909,.441,.245,.03)}}function wg(i){const e=Jn(821),t=Ke(i.vegetacion,"Jardín lateral");Ke(i.pisos,"Borde del corredor").block("travertino",Sc-.029,0,3.525,.058,.112,6.75),t.block("tierra",wn+.207,.001,8.49,.412,.011,16.68);for(let s=0;s<37;s++){const o=.55+s*.441,a=s%3===1?1.13+e()*.381:.57+e()*.398;t.plant(wn+.298+.147*e(),.012,o,a,"bed"),s%2===0&&t.plant(wn+.548+.083*e(),.008,o+.127,.26+.224*e(),"bed")}for(let s=0;s<13;s++){const o=wn+.428,a=.798+s*1.265;for(let l=0;l<6;l++){const c=l*2.4+.54*s,u=Math.cos(c),h=Math.sin(c),f=d=>[o+.37*u*d,.023+.146*d+.157*Math.sin(d*2.94),a+.37*h*d];for(let d=0;d<7;d++){const _=d/7,g=f(_);if(t.rod("salvia",g,f(_+1/7),.006),d>0)for(const m of[-1,1]){const p=m*(.089-.03*_);t.patch(d%2?"palma":"salvia",1,3,(x,M)=>{const v=(x-.5)*(.002+.048*Math.sin(Math.PI*M));return[g[0]+M*(u*.055+h*p)+u*v,g[1]+.033*Math.sin(Math.PI*M)-.043*M,g[2]+M*(h*.055-u*p)+h*v]})}}}}const r=Ke(i.vegetacion,"Jardín del fondo");for(let s=4.49;s<14.04;s+=.392)r.plant(s,0,16.48-.174*e(),.63+.773*e(),"bed"),r.plant(s-.151,0,16.029-.154*e(),.34+.18*e(),"bed");for(let s=0;s<7;s++)r.plant(13.695,0,13.889+s*.32,.7+.599*e(),"bed")}function Cg(i){Ag(i),Tg(i),wg(i),bg(i),Sg(i),Eg(i)}function Dr(i,e,t,n,r){for(let s=0;s<2;s++){const o=a=>[e+.027*Math.sin(7*a+s),t-r*a*(1-.34*s),n+.061*s+.018*Math.cos(11*a)];for(let a=0;a<8;a++){const l=o(a/8);i.rod("hoja",l,o((a+1)/8),.004),i.patch(a%3?"salvia":"hoja",2,4,(c,u)=>{const h=.058*(c-.5)*(.037+Math.sin(u*Math.PI));return[l[0]-.042*u+h,l[1]-.071*u-.009*Math.sin(u*Math.PI),l[2]+(a%2?1:-1)*(.056*u+h)]})}}}function hi({block:i,rod:e,patch:t},n,r,s,o,a,l="rama",c=!1){const u=(_,g,m)=>c?[n+_*o,r+g*a,s-m]:[n-m,r+g*a,s+_*o],h=(_,g,m,p,x)=>i(_,...u(0,-m/2,p),c?g*o:x,m*a,c?x:g*o);h("nogal",1,1,.017,.034),h("algodon",.925,.95,.035,.004),h("pergamino",.74,.81,.039,.004);const f=l==="ave",d=l==="monstera";e("hoja",u(-.065,-.35,.044),u(.05,.29,.044),.008);for(let _=0;_<10;_++){const g=_%2?1:-1,m=_/10,p=d?-.15+.43*m:-.32+.53*m,x=(d?.27:.22)*(.72+.34*Math.sin(m*4)),M=(d?.014:-.054)+.095*m,v=d?-.16+.24*m:f?.29-.12*m:.16,b=(E,A)=>{const R=(E-.5)*(d?.17:.09)*(.03+Math.sin(Math.PI*A)**.65);return u(M+g*(x*A-R*.43),p+A*v+R+.036*Math.sin(Math.PI*A),.046+_*7e-4)};t(["hoja","salvia","palma"][_%3],2,7,b),e("espiga",b(.5,0),b(.5,.82),.002)}if(f)for(let _=0;_<5;_++)t(_%2?"arcilla":"ocre",2,6,(g,m)=>u(.025+(_-2)*.086*m+(_===2?(g-.5)*(.004+.045*Math.sin(Math.PI*m)):0),.18+m*(.17-.045*Math.abs(_))+(g-.5)*(.004+.053*Math.sin(Math.PI*m)),.056+_*6e-4))}function ma({patch:i},e,t,n,r,s,o,a,l=0){for(const c of[-1,1])i(e,10,12,(u,h)=>{const f=(u-.5)*2,d=(h-.5)*2,_=Math.pow(Math.max(0,(1-f*f)*(1-d*d)),.4);return[t+l*f+c*s*.5*_*(1+.045*Math.cos(13*d)*f*f),n+o*.5*f*(1-.08*d*d),r+a*.5*d*(1-.09*f*f)]})}function uc(i,e,t){const n=Ke(i.mobiliario,e.zona),{block:r,soft:s,rod:o,plant:a,vessel:l,patch:c}=n,[u,h]=e.cama_m,[f,d,_=2.45]=e.armario_estimado_ancho_fondo_alto??e.armario_estimado_m,g=t?3.33:8.25,m=9.12-h/2,p=t?"tapiz":"terracota";t&&r("yute",m-.23,.151,g,h+.62,.014,u+.71);for(const v of[-1,1])for(const b of[-1,1])r("nogal",m+b*(h/2-.09),.165,g+v*(u/2-.09),.086,.14,.086);r("roble",m,.29,g,h,.13,u+.035),s("algodon",m,.55,g,h,.29,u);function x(v,b,E=!1){const A=2*b-1,R=Math.max(0,Math.abs(A)-.77)/.23,y=E?0:Math.max(0,.14-v)/.14,S=E?.3+v*.51:(v-.14)*(h-.38)/.86,C=.007*Math.cos(49*S+4*A)+.01*Math.sin(16*A+3*S)+.006*Math.cos(37*A-2*S);return[9.12-h+Math.max(0,S)-.084*Math.sin(y*1.5)+R*C,.756+C-(.374*R**1.7+.33*y**1.7)/(1+y*R)+(E?.022:0),g+Math.sign(A)*(Math.min(.77,Math.abs(A))*u/1.54+.077*Math.sin(R*1.6)+R*C+(E?.017*R:0))]}c("algodon",36,32,(v,b)=>x(v,b)),c(p,18,36,(v,b)=>x(v,b,!0));for(const v of[0,1])for(let b=0;b<28;b++){const E=x((b+.5)/28,v,!0);o(p,E,[E[0]+.006*Math.sin(b),E[1]-.084-.013*Math.cos(b*4),E[2]+(v-.5)*.014],.009)}if(s("lino",8.58,.757,g,.28,.079,u+.085),t){r("nogal",9.194,.16,g,.076,1.31,u+1.04);for(let v=-21;v<=21;v++)r("roble",9.14,.19,g+v*.059,.038,1.279,.051);r("luz",9.166,1.476,g,.039,.015,u+1);for(const v of[-1,1])hi(n,9.237,1.98,g+v*.35,.56,.74,v<0?"rama":"monstera")}else hi(n,9.237,1.99,g,.69,.81,"monstera");s("tapiz",9.046,.89,g,.144,1.046,u+.09,.067);for(const v of[-1,1]){ma(n,"algodon",8.852,.965,g+v*u*.24,.27,.57,u*.474,.102),ma(n,"oliva",8.581,.916,g+v*.201,.233,.425,.425,.079);const b=g+v*(u/2+.262);r("roble",8.904,.477,b,.422,.197,.436),r("roble",8.681,.493,b,.026,.164,.41),a(8.87,.675,b,.322),(v===1||!t)&&(o("hoja",[8.87,.764,b],[8.659,.729,b],.006),Dr(n,8.659,.729,b,.284)),o("bronce",[9.176,1.28,b],[8.927,1.28,b],.023),o("bronce",[9.106,1.28,b],[9.238,1.28,b],.13),o("bronce",[8.928,1.28,b],[8.928,1.21,b],.022),l("bronce",8.928,1.078,b,.202,.164,.202,[[.5,0],[.461,.45],[.334,.83],[.19,.98],[.053,1]]),n.round("luz",8.928,1.079,b,.197,.011,.197)}const M=t?3:2;for(let v=0;v<M;v++){const b=(v+.5)*f/M,E=v===0?"arena":"roble";t?(r(E,7.23+b,.15,5.71-d/2,f/M-.008,_,d),r("bronce",7.23+b-.24,1,5.7-d,.017,.23,.022)):(r(E,6.07+d/2,.15,7.53+b,d,_,f/M-.008),r("bronce",6.08+d,1,7.53+b-.21,.022,.23,.017))}for(const v of[.15,.15+_-.052])t?r("nogal",8.205,v,5.405,f+.031,.052,d+.028):r("nogal",6.323,v,8.13,d+.025,.052,f+.023);t?(s("bronce",6.105,1.501,g,.076,.818,1.418,.019),Ke(i.mobiliario,"Televisor").block("negro",6.149,1.109,g,.014,.784,1.38),a(6.502,.15,2.12,1.15,"clay"),s("ceramica",7.17,2.462,1.773,.9,.278,.224,.04),r("acero",7.17,2.363,1.888,.803,.02,.011)):(r("travertino",7.652,1.067,9.412,1.113,.033,.187),a(7.28,1.1,9.369,.258),Dr(n,7.305,1.182,9.297,.343))}const bu=(3.9+4.64)/2;function Rg({block:i,round:e,rod:t,soft:n,patch:r,tube:s}){const a=bu;n("negro",11.885,1.068,a,.495,.026,.61,.008);for(const c of[-.114,.114])for(const u of[-.144,.144]){const h=11.885+c,f=a+u;e("acero",h,1.087,f,.124,.013,.124),e("negro",h,1.098,f,.101,.012,.101);for(const d of[-1,1])t("bronce",[h+d*.096,1.081,f],[h+d*.063,1.122,f],.012),t("bronce",[h,1.081,f+d*.096],[h,1.122,f+d*.063],.012)}i("negro",11.555,.316,a,.038,.548,.594),i("bronce",11.555,.866,a,.038,.105,.594);for(const c of[-.218,-.136,.136,.218])t("acero",[11.536,.918,a+c],[11.5,.918,a+c],.043);for(const c of[-1,1])t("acero",[11.536,.797,a+c*.223],[11.48,.797,a+c*.223],.023);t("acero",[11.48,.797,a-.245],[11.48,.797,a+.245],.024),n("acero",12.043,2.445,a,.308,.99,.308,.038),n("acero",11.913,1.918,a,.558,.084,.353,.022);const l=(c,u)=>[11.592+.605*c,1.961-.083*(2*u-1)**2,a+.698*(u-.5)];r("cristal",2,24,l),s("acero",Array.from({length:25},(c,u)=>l(0,u/24)),.009);for(const c of[-1,1])e("tarea",11.71,1.875,a+c*.103,.055,.009,.055)}function Pg(i,e){const t=Ke(i.mobiliario,"HAB-08"),{block:n,round:r,rod:s,soft:o,plant:a,vessel:l}=t;n("nogal",11.89,.15,3.46,.55,.662,2.36);for(const[p,x]of[[2.58,.6],[4.08,1.12]])n("nogal",11.89,.812,p,.55,.178,x);n("nogal",11.28,.15,1.951,1.76,.84,.582),n("cuarzo",11.28,.99,1.975,1.83,.065,.65);for(let p=0;p<3;p++)n("roble",10.692,.235+p*.251,2.261,.6,.244,.038);for(const p of[11.14,11.431])n("roble",p,.235,2.261,.284,.75,.038);for(let p=0;p<4;p++)n("cal",10.581+p*.46,1.79,1.86,.452,1.144,.396);n("cuarzo",11.27,1.055,1.661,1.84,.734,.02),n("tarea",11.27,1.77,2.03,1.808,.019,.038);for(const p of[2.574,3.125,3.676])n("roble",11.594,.235,p,.038,.75,.544);n("roble",11.594,.235,bu,.038,.75,.63);for(const[p,x]of[[2.59,.58],[4.08,1.12]])n("cuarzo",11.885,.99,p,.622,.065,x);for(const p of[11.625,12.145])n("cuarzo",p,.99,3.2,.102,.065,.64);n("acero",11.885,.816,3.2,.418,.021,.64);for(const p of[-1,1])n("acero",11.885+.202*p,.831,3.2,.015,.227,.64),n("acero",11.885,.831,3.2+.313*p,.414,.227,.015);s("bronce",[12.132,1.055,3.21],[12.132,1.351,3.21],.032);const c=p=>[12.012+.12*Math.cos(Math.PI*p),1.351+.12*Math.sin(Math.PI*p),3.21];for(let p=0;p<12;p++)s("bronce",c(p/12),c((p+1)/12),.032);s("bronce",c(1),[11.892,1.282,3.21],.039),s("bronce",[12.132,1.122,3.21],[12.132,1.122,3.291],.027),s("bronce",[12.132,1.122,3.291],[12.098,1.248,3.291],.014),n("roble",11.36,.15,4.99,1.51,.92,.64);for(let p=0;p<29;p++)n("nogal",10.65+p*.051,.19,5.324,.023,.86,.028);n("cuarzo",11.34,1.07,5.063,1.69,.068,.84),n("luz",11.35,1.045,5.35,1.49,.021,.02),n("roble",12,1.138,4.84,.355,1.697,.044),n("roble",12.154,1.138,5.039,.035,1.697,.38),n("roble",11.846,1.138,4.855,.035,1.697,.061);for(let p=0;p<4;p++){const x=1.138+p*.415;n("roble",12,x,5.056,.301,.031,.38),n("luz",12,x+.39,4.91,.286,.014,.014),p%2?a(12,x+.031,5.077,.317):l("ceramica",12,x+.031,5.077,.179,.227,.179,[[.26,0],[.47,.25],[.41,.56],[.22,.76],[.21,1],[.17,1]])}for(let p=0;p<2;p++){const x=10.592+p*.179;r("ceramica",x,1.157,1.836,.117,.204,.117),r("roble",x,1.263,1.836,.121,.019,.121)}o("roble",11.176,1.301,1.736,.234,.49,.042,.02),a(11.842,1.055,1.985,.52),a(11.656,1.138,5.047,.403,"flower"),r("bronce",11.884,.839,3.175,.074,.007,.074);const u=Ke(i.electrodomesticos,"Equipos"),{block:h}=u;h("acero",9.89,.15,2.04,.82,1.97,.73),h("negro",9.89,.86,2.411,.816,.019,.015),h("bronce",10.246,1.02,2.43,.031,.8,.04),Rg(u),Dr(t,11.804,2.568,5.223,.429),s("hoja",[12,2.51,5.041],[11.804,2.568,5.223],.007);const f=Ke(i.cielos_rasos,"Barra");f.block("roble",11.31,2.835,5.05,1.73,.103,.76);for(let p=0;p<e.puestos_barra;p++){const x=10.84+p*.623;for(const M of[-.15,.15]){for(const v of[-.14,.14])s("roble",[x+M*1.22,.15,5.71+v*1.22],[x+M,.846,5.71+v],.046,!0);s("roble",[x+M*1.12,.42,5.55],[x+M*1.12,.42,5.87],.028)}s("roble",[x-.17,.42,5.55],[x+.17,.42,5.55],.033),o("tapiz",x,.875,5.71,.435,.107,.412),o("tapiz",x,1.019,5.885,.424,.307,.085),f.round("bronce",x,2.625,5.04,.013,.42,.013),f.round("bronce",x,2.819,5.04,.108,.031,.108),f.round("luz",x,2.268,5.04,.118,.167,.118);for(let M=0;M<24;M++){const v=Math.PI*M/12,b=(E,A)=>[x+E*Math.cos(v),A,5.04+E*Math.sin(v)];f.rod("yute",b(.187,2.147),b(.133,2.327),.012),f.rod("yute",b(.133,2.327),b(.022,2.438),.012)}for(let M=0;M<10;M++){const v=.187-.008*M-.015*Math.max(0,M-6);f.vessel("roble",x,2.149+M*.03,5.04,v,.009,v,[[1,0],[1,1]],24)}}const[d,_]=e.mesa_estimada_m,g=11.24,m=7.83;l("roble",g,.15,m,.43,.7,.47,[[.49,0],[.48,.06],[.34,.83],[.46,1]]),l("roble",g,.842,m,_,.078,d,[[.005,0],[.474,0],[.5,.4],[.5,.87],[.482,1],[.005,1]],48),a(g,.92,m,.353,"flower"),a(11.816,.15,9.093,1.106,"clay"),u.plant(9.878,2.122,2.045,.453);for(const p of[7.42,8.22])hi(t,12.198,1.816,p,.621,.868,"ave");for(let p=0;p<e.puestos_comedor;p++){const x=p%2?1:-1,M=g+x*.59,v=m+(p<2?-.294:.294);for(const E of[-.15,.15])for(const A of[-.145,.145])s("nogal",[M+E*1.15,.15,v+A*1.15],[M+E,.58,v+A],.046,!0);o("oliva",M,.61,v,.43,.11,.455),t.patch("oliva",20,8,(E,A)=>{const R=E*2*Math.PI,y=Math.cos(R);return[M+x*(.161+.067*A-.089*y*y+.056*Math.sin(R)),.577+A*(.504-.047*y**4),v+y*(.233-.022*A)]}),o("oliva",M+x*.184,1.039,v,.11,.084,.405);const b=g+x*.205;r("yute",b,.924,v,.305,.008,.305),l("ceramica",b,.928,v,.242,.026,.242,[[.31,0],[.5,.89],[.497,1],[.454,1],[.33,.27],[.004,.26]]),s("acero",[b-.086,.959,v],[b+.086,.959,v],.012),r("cristal",g+x*.086,.999,v+(p<2?.111:-.111),.071,.155,.071)}}function Ig(i,e){const{block:t,round:n}=Ke(i.muros,"Fachada");t("roble",2.76,2.76,-.133,8.58,.129,.26),t("cal",2.76,2.89,-.155,8.62,.21,.307);for(const a of[-1.37,6.91])t("roble",a,0,-.077,.24,2.76,.15);for(const a of[.67,6.795,8.5,11.4]){const l=a<1||e&&a===8.5?-.064:a<7?-.208:-.139;t("bronce",a,1.45,l,.155,.28,.129);for(const c of[1.44,1.74])t("luz",a,c,l,.119,.02,.109)}for(let a=0;a<6;a++)n("luz",-.96+a*1.465,2.749,-.14,.095,.018,.095);const r=Ke(i.vegetacion,"Jardineras");r.block("travertino",-.25,-1.08,-.46,2.28,1.22,.87),r.block("tierra",-.25,.14,-.465,2.172,.019,.756);for(let a=0;a<10;a++)r.plant(-1.19+a*.21,.157,-.473+.19*Math.cos(3*a),a%2?.459:.694+.235*Math.cos(a)+.234,"bed");for(let a=0;a<11;a++){const l=11.951+.288*a,c=-.462-.394*Math.abs(Math.sin(a)),u=(.65-.5*(l-7.05)/6.9)*c*.5;r.plant(l,u-.038,c,.643+.412*Math.cos(a*2.35),"bed")}for(const a of[11.03,12.652]){const l=Ke(i.vegetacion,"Enredadera");l.block("barro",a,1.594,.178,.388,.26,.203),l.plant(a,1.854,.174,.333,"bed");for(const c of[a,a+.124])l.rod("hoja",[a,1.998,.174],[c,2.011,-.16],.013);Dr(l,a,2.011,-.153,.682),Dr(l,a+.124,2.011,-.149,.404)}const s=Ke(i.mobiliario,"Hamacas"),o=[2.3,4.6,6.85];for(const a of o)s.block("roble",-1.484,0,a,.146,2.285,.143),s.block("bronce",-1.484,0,a,.153,.067,.15),s.rod("bronce",[-1.48,1.558,a],[-1.35,1.558,a],.052);s.block("roble",-1.479,2.185,4.56,.137,.106,4.79);for(let a=0;a<2;a++){const l=o[a],c=o[a+1]-l,u=(h,f)=>{const d=.125+.75*f,_=Math.sin(Math.PI*d),g=2*h-1;return[-1.35+(.205+.276*g)*_,1.555-(.986-.151*g*g)*_+.017*Math.sin(26*h+4*f)*_,l+c*d]};s.patch("lino",16,32,u);for(const h of[0,1])for(let f=0;f<=10;f++)s.rod("lino",[-1.35,1.555,l+c*h],u(f/10,h),.011);for(let h=0;h<32;h++){const f=u(1,h/32),d=u(1,(h+1)/32),_=[f[0]+.018,f[1]-.104,(f[2]+d[2])/2];s.rod("yute",f,d,.019);for(const g of[f,d])s.rod("lino",g,_,.009);s.rod("lino",_,[_[0],_[1]-.108-.023*Math.sin(h),_[2]],.016,!0)}}}function Dg(i,e){const t=Ke(i.mobiliario,"Sala"),{block:n,soft:r,round:s,plant:o,patch:a}=t;n("yute",1.319,.003,4.4,2.102,.018,2.83);for(const u of[.366,.903])for(const h of[3.358,5.396])n("nogal",u,.021,h,.076,.119,.076);r("lino",.633,.231,4.38,.859,.245,2.334,.082),r("lino",.348,.587,4.38,.26,.717,2.336,.093);for(const u of[3.301,5.459])r("lino",.676,.439,u,.87,.557,.186,.08);for(let u=0;u<3;u++){const h=3.726+u*.655;r("algodon",.758,.425,h,.653,.198,.648,.068),r("lino",.497,.696,h,.278,.637,.638,.106),u!==1&&ma(t,u?"oliva":"tapiz",.746,.701,h,.211,.435,.414,-.104)}s("nogal",1.639,.206,4.399,.382,.369,.452),r("travertino",1.639,.412,4.399,.661,.095,1.113,.044),n("oliva",1.636,.461,4.125,.293,.034,.221),n("pergamino",1.649,.495,4.115,.284,.026,.215),o(1.608,.461,4.65,.317);for(const u of[1.15,2.205])hi(t,u,1.624,6.745,.833,1.072,u<2?"ave":"monstera",!0);o(.568,0,6.164,1.388,"clay"),n("roble",3.453,.383,4.437,.352,.279,1.929);for(const u of[3.842,4.437,5.032])n("roble",3.262,.401,u,.026,.239,.581);hi(t,3.639,1.529,4.44,.827,.92),o(3.431,.664,5.021,.362);for(const u of[3.321,5.073])a("lino",28,6,(h,f)=>[.208+.047*Math.sin(h*32),.053+2.496*f,u+(h-.5)*.371]);n("roble",.228,2.547,4.193,.105,.09,2.17);const l=Ke(i.mobiliario,"Distribuidor");l.plant(4.219,0,2.182,.999,"clay"),hi(l,5.936,1.562,3.145,.676,.91,"rama");const c=Ke(i.mobiliario,"Porche");hi(c,3.463,1.578,1.499,.799,.963,"ave",!0),e?c.plant(6.684,0,1.079,1.187,"clay"):c.plant(5.914,0,1.25,.689,"clay");for(const[u,h,f,d,_=0]of[[.013,.16,1.248,.16],[3.157,.16,6.991,.16],[.013,1.489,1.598,1.489],[2.505,1.489,7,1.489],[.16,1.66,.16,6.741],[.16,6.741,3.633,6.741],[3.63,1.66,3.63,5.891],[3.77,1.66,3.77,5.891],[5.93,1.66,5.93,5.77],[3.77,1.66,5.93,1.66],[6.07,1.66,6.07,5.71,.15],[6.07,1.66,8.004,1.66,.15],[8.88,1.66,9.23,1.66,.15],[7.16,5.85,9.226,5.85,.15],[7.16,6.83,9.226,6.83,.15],[6.072,9.44,9.227,9.44,.15],[9.37,1.67,9.37,5.85,.15],[9.37,6.82,9.37,9.44,.15],[10.56,9.44,12.19,9.44,.15],[12.19,5.48,12.19,9.44,.15],[-.01,1.5,-.01,6.898]])c.block("arena",(u+f)/2,_,(h+d)/2,f-u||.019,.082,d-h||.019)}function Lg(i,e,t){for(const u of["mobiliario","electrodomesticos","vegetacion","anclajes"])i[u]=[];const n=u=>e.cambios.find(h=>h.zona===u);Pg(i,n("HAB-08")),uc(i,n("HAB-04"),!0),uc(i,n("HAB-06"),!1),Ig(i,t),Dg(i,t),t&&Ug(i),Cg(i);const r=Ke(i.cielos_rasos,"Iluminación");for(const[u,h]of[[1.11,3.2],[2.776,3.2],[1.11,5.53],[2.776,5.53],[4.85,2.853],[4.85,5.513],[4.85,8.18],[6.757,2.79],[8.682,2.79],[6.757,4.556],[8.682,4.556],[7.014,8.18],[8.697,8.18],[10.303,8.608],[11.7,8.608],[10.301,6.421],[11.756,6.421],[10.6,3.25],[11.2,7.86],[1,.74],[3.5,.74],[6,.74],[7.69,6.35]])r.round("luz",u,2.929,h,.14,.02,.14);for(const u of[.264,1.386])r.block("roble",3.5,2.832,u,6.95,.108,.112);for(const u of[.193,1.454])r.block("luz",3.5,2.851,u,6.75,.03,.044);const[s,o,a]=e.patio.anclajes_estimados_base,l={...s,anclaje_xz:ji};for(const u of[l,o]){const[h,f]=u.anclaje_xz;Ke(i.anclajes,u.id).round("estudio",h,.95,f,.28,1.9,.28)}const c=Ke(i.anclajes,"Ejes P-07");for(const[u,h]of[l.anclaje_xz,[10.1,16.5],a.origen_centro_primer_frente_xyz.filter((f,d)=>d!==1)])c.rod("eje",[10.1,.2,9.6],[u,.2,h],.047)}function Ug(i){const{block:e,soft:t,round:n,rod:r,plant:s,vessel:o,patch:a}=Ke(i.mobiliario,"SUITE");e("travertino",10.01,.151,.81,1.02,.042,1.35),e("cristal",9.49,.19,.47,.017,2.14,.69),e("bronce",9.49,.19,.806,.026,2.15,.024),e("bronce",9.49,2.31,.81,.034,.033,1.36),r("bronce",[10.46,2.33,.78],[10.025,2.33,.78],.034),r("bronce",[10.46,2.33,.78],[10.46,1.11,.78],.032),n("bronce",10.025,2.3,.78,.27,.035,.27),r("bronce",[10.52,1.089,.78],[10.406,1.089,.78],.126),r("bronce",[10.404,1.089,.78],[10.404,1.229,.78],.022),r("bronce",[10.45,1.361,1.031],[10.45,1.954,1.031],.026),r("bronce",[10.45,1.627,1.031],[10.382,1.889,1.031],.046);const l=u=>[10.407-.068*Math.sin(u*Math.PI),1.086+.55*u-.671*Math.sin(u*Math.PI),.78+.25*u];for(let u=0;u<20;u++)r("bronce",l(u/20),l((u+1)/20),.014);for(const u of[1.024,1.344])r("bronce",[9.49,u,.726],[9.435,u,.726],.017);r("bronce",[9.435,1.024,.726],[9.435,1.344,.726],.021),e("acero",10,.193,.332,.704,.004,.055),e("negro",10,.197,.332,.655,.003,.012),e("arena",9.99,1.122,.13,.62,.41,.018),e("tarea",9.99,1.52,.182,.62,.014,.104);for(let u=0;u<3;u++)n("bronce",9.86+u*.13,1.366,.19,.034,.05,.034);e("travertino",9.99,1.06,.2,.62,.063,.155);for(let u=0;u<3;u++)n(u===1?"nogal":"lino",9.86+u*.13,1.22,.19,.084,.25,.084);for(const u of[8.47,9.15])for(const h of[.47,.72])e("roble",u,h,.366,.672,.24,.46);e("cuarzo",8.81,.965,.36,1.39,.056,.48),o("ceramica",8.81,1.019,.406,.609,.081,.317,[[.39,0],[.492,.79],[.5,.95],[.486,1],[.451,.982],[.398,.34],[.293,.114],[.006,.108]],40),n("acero",8.81,1.031,.406,.043,.009,.043),n("ceramica",9.277,1.114,.369,.084,.183,.084),n("bronce",9.277,1.223,.369,.027,.043,.027),r("bronce",[9.277,1.244,.369],[9.208,1.244,.369],.013),r("bronce",[8.81,1.28,.37],[8.81,1.236,.37],.026),r("bronce",[8.048,1.709,.125],[8.048,1.709,.231],.048),a("oliva",16,9,(u,h)=>[8.048+(u-.5)*(.058+.193*h),1.712-h*(.46+.04*Math.sin(8*u)),.221+.022*Math.sin(18*u+h)]),r("bronce",[8.81,1.01,.21],[8.81,1.28,.21],.028),r("bronce",[8.81,1.28,.21],[8.81,1.28,.37],.028),e("luz",8.81,.455,.36,1.22,.02,.34),s(8.3,1.022,.38,.36),t("ceramica",7.62,.618,.244,.414,.911,.226,.047),n("acero",7.62,1.077,.235,.069,.012,.069),o("ceramica",7.62,.15,.552,.427,.437,.601,[[.34,0],[.35,.21],[.422,.58],[.495,.868],[.5,1],[.005,1]],32),o("ceramica",7.62,.594,.552,.43,.044,.603,[[.472,0],[.499,.44],[.487,.9],[.39,1],[.005,1]],32);for(const u of[7.431,7.808])e("roble",u,1.49,.27,.371,.91,.29);e("travertino",7.996,.15,.142,.033,1.075,.044),e("travertino",7.614,1.202,.162,.793,.033,.078);const c=Ke(i.cielos_rasos,"Luz de baño");for(const u of[7.65,8.81,9.94])c.round("tarea",u,2.925,.8,.132,.024,.132)}function Ng(i,e,t=!0){const n=structuredClone(i),r=n.niveles[0];for(const[u,h]of[[n.habitaciones,e.zonas_base],[r.aberturas,e.vanos_base]])for(const f of h){const d=u.find(_=>_.id===f.id);if(!d||Object.keys(f).some(_=>JSON.stringify(f[_])!==JSON.stringify(d[_])))throw Error("Revisar referencia de Moderno "+f.id)}for(const[u,h]of Object.entries(yu(e)))n.materiales[u]={color_hex:h};const o=e.cambios.find(u=>u.zona==="frente").cierre_en_z,a=r.muros.find(u=>u.id==="REJ-C");delete a.patrones,Object.assign(a,{desde:[-1.55,o],hasta:[7.05,o],espesor:.15,normal_interior:[0,1]});for(const u of r.muros)u.y_coronacion_extremos=[3.05,3.05],u.material=u.material_interior="cal",delete u.tramos_acabado_exterior_z;const l=r.aberturas.find(u=>u.id==="P-10");Object.assign(l,{segmento_xz:[[1.25,o],[3.15,o]],ancho:1.9,alto:2.35}),r.aberturas.push({id:"V-M",muro:a.id,segmento_xz:[[3.53,o],[6.61,o]],ancho:3.08,alto:1.44,y_inferior:.78,zonas:["HAB-01"]}),n.habitaciones.find(u=>u.id==="HAB-01").aberturas.push("V-M"),r.herreria.paños=[],r.elementos_estructurales=r.elementos_estructurales.filter(u=>u.id==="ESC-01"||u.id.startsWith("POSTE-")&&+u.id.slice(-1)>2);for(const u of r.elementos_estructurales)u.material="roble";for(const u of r.pisos)u.id!=="PIS-05"&&(u.material=["PIS-01","PIS-09"].includes(u.id)?"gres":"porcelana");t&&rg(n,e);const c=r.techos.find(u=>u.id==="CUB-002");c.material="arena";for(const u of c.vertices.slice(0,2))u[2]=.15;for(const u of[c.vertices[0],c.vertices[3]])u[0]=-1.55;return r.techos=[c,...r.pisos.filter(u=>u.id!=="PIS-09").map(u=>({id:"LOSA-"+u.id,material:"cal",espesor:.19,vertices:u.limites.map(([h,f])=>[h,3.05,f])}))],ku(n.terreno_y_exterior),xu(n),n}function Fg(i,e){for(const{id:n,segmento_xz:[[r,s],[o,a]],alto:l,y_inferior:c,ancho:u}of i.aberturas){let m=function(M,v,b,E,A,R,y){const S=(C,I,U)=>r===o?[d+g+U,c+I,_+C]:[d+C,c+I,_+g+U];Gt(e,n,M,[S(v,b,E),S(A,R,y)])};var t=m;if(["P-02","P-06","P-08","P-09"].includes(n))continue;const h=n.startsWith("V"),f=n==="P-10",d=Math.min(r,o),_=Math.min(s,a),g=["P-03","P-04","P-05"].includes(n)?0:["V-05","V-06","V-07","V-08","P-07"].includes(n)?-.075:.075,p=Ke(e,n),x=h?"bronce":"nogal";for(const M of[0,u-.045])m(x,M,0,-.049,M+.045,l,.049);if(m(x,.045,l-.045,-.049,u-.045,l,.049),h){m(x,.045,0,-.049,u-.045,.045,.049);const M=n==="V-M"?3:u>1?2:1;for(let v=1;v<M;v++)m(x,v*u/M-.018,.045,-.04,v*u/M+.018,l-.045,.04);if(m("cristal",.045,.045,-.006,u-.045,l-.045,.006),(n==="V-M"||n==="V-05"||n==="V-06")&&m("visillo",.045,n==="V-06"?l*.68:.045,n==="V-M"?.052:-.06,u-.045,l-.045,n==="V-M"?.06:-.052),n==="V-06"||n==="V-M"){const v=_+g+(n==="V-M"?.063:-.063),b=c+(n==="V-06"?l*.68:.045),E=n==="V-06"?4:13;for(let A=0;A<E;A++){const R=(c+l-.045-b)/E;p.patch("visillo",5,5,(y,S)=>[d+.044+(u-.088)*y,b+(A+S)*R-.008*Math.sin(Math.PI*y),v+(n==="V-M"?1:-1)*(.008+.02*Math.sin(S*Math.PI))])}}}else{const M=f?2:1;for(let v=0;v<M;v++){const b=.045+(u-.09)*v/M,E=b+(u-.09)/M,A=e.length;m("roble",b+.003,.008,-.032,E-.003,l-.045,.032);for(const R of[-1,1]){const y=(C,I,U)=>[d+C,c+I,_+g+R*U];if(n==="P-07")for(let C=-.6;C<1.97;C+=.295){const I=Math.max(b+.016,b+.016-C),U=Math.min(E-.016,b+l-.061-C);U>I&&p.rod("nogal",y(I,C+I-b,.032),y(U,C+U-b,.032),.008)}else if(f)for(let C=b+.129;C<E-.022;C+=.129)p.rod("nogal",y(C,.015,.032),y(C,l-.049,.032),.008);const S=v||n==="P-05"?b+.09:E-.09;if(f){for(const C of[.933,1.664])p.rod("bronce",y(S,C,.032),y(S,C,.102),.027);p.rod("bronce",y(S,.846,.102),y(S,1.76,.102),.038)}else n==="P-11"?p.block("bronce",...y(S,.854,.033),.037,.181,.008):(p.rod("bronce",y(S,.98,.031),y(S,.98,.049),.073),p.rod("bronce",y(S,.98,.043),y(S,.98,.098),.028),p.rod("bronce",y(S,.98,.095),y(S+(n==="P-05"?.117:-.117),.98,.095),.024))}for(let R=A;R<e.length;R++)e[R].leaf=v?n+"/right":n}}}}function Og(i,e){const t=e.escaleras,n=i.calle.perfil_xy,r=4.8,s=r+6.8*2/3,o=d=>{const _=n.findIndex(([M])=>M>=d),[g,m]=n[_-1],[p,x]=n[_];return sn(m,x,(d-g)/(p-g))},a=d=>o(s)*(d-r)/(s-r),l=(d,_,g,m,p,x,M,v="gres")=>Qi(t,d,v,[[_,x,m],[g,M,m],[g,M,p],[_,x,p]],-1.28);l("Descanso",.94,3.36,-.65,0,0,0),l("Giro",3.36,r,-2,0,0,0);for(let d=0;d<5;d++){const _=-2+d*.27,g=o(2.2)*(4-d)/5;l("ESC-EXT-001",.94,3.36,_,_+.27,g,g),Gt(t,"Peldaños","luz",[[1,g-.038,_-.009],[3.3,g-.023,_]])}const c=s-1.35;l("Rampa",r,c,-2,0,0,a(c)),l("Rampa",c,s,-1.45,0,a(c),a(s)),Qi(t,"Rampa","gres",[[c,o(c),-2],[s,o(s),-2],[s,a(s),-1.45],[c,a(c),-1.45]],-1.28),_t(t,"Rampa","gres",[[c,o(c),-2],[c,a(c),-2],[c,a(c),-1.45]],[1,0,0]),_t(e.terreno,"Jardín","MAT-059",[[s,o(s),-2],[s,o(s),0],[s,0,0]],[-1,0,0]),_t(t,"Zócalo de fachada","arena",[[r,0,0],[s,a(s),0],[s,0,0]],[0,0,-1]);const u=Ke(t,"Pasamanos");for(const d of[-1.935,-.105]){const _=d<-1?3.523:3.54,g=d<-1?c:s-.104,m=x=>a(Math.max(r,x)),p=(x,M)=>[x,m(x)+M,d];u.rod("bronce",p(_,.871),p(r,.871),.045),u.rod("bronce",p(r,.871),p(g,.871),.045);for(const x of[_,r,(r+g)/2,g])u.rod("bronce",p(x,0),p(x,.877),.036),u.round("bronce",...p(x,.016),.105,.028,.105)}const[[h],[f]]=i.terreno.franja_frontal;for(const[d,_]of[[h,.94],[s,13.95],[13.95,f]])_t(e.terreno,"Jardín","MAT-059",[[d,o(d),-2],[_,o(_),-2],[_,0,0],[d,0,0]],[0,1,0])}function zg(i,e,t=!0){const n=Ng(i,e,t),r=n.niveles[0],s=Mu(n);s.aberturas=[],Fg(r,s.aberturas),s.escaleras=s.escaleras.filter(o=>o.id==="ESC-EXT-002"),s.terreno=s.terreno.filter(o=>o.id!=="Franja frontal"),Og(n.terreno_y_exterior,s),s.cielos_rasos=[];for(const o of r.pisos.filter(a=>a.id!=="PIS-09")){const[[a,l],,[c,u]]=o.limites;Gt(s.cielos_rasos,"Cielo "+o.id,"cal",[[a,2.94,l],[c,3.045,u]])}return Lg(s,e,t),s}class Bg extends qc{constructor(){super();const e=new Kn;e.deleteAttribute("uv");const t=new mi({side:Dt}),n=new mi,r=new uu(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);const s=new ct(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new $c(e,n,6),a=new vt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);const l=new ct(e,Fi(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const c=new ct(e,Fi(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);const u=new ct(e,Fi(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);const h=new ct(e,Fi(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);const f=new ct(e,Fi(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new ct(e,Fi(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function Fi(i){return new Zd({color:0,emissive:16777215,emissiveIntensity:i})}function kg(i){const t=new Uint8Array(36864);for(let r=0;r<96;r++)for(let s=0;s<96;s++){const o=Math.abs(2*(s+.5)/96-1),a=Math.abs(2*(r+.5)/96-1),l=i==="aplique"?(1-a)**2*Math.exp(-6*(o/(.22+a))**2):i==="linea"?(1-o**12)*(1-a)**2:Math.max(0,1-o**3-a**3)**2;t.set([255,255,255,Math.round(255*l)],4*(r*96+s))}const n=new Ts(t,96,96);return n.magFilter=n.minFilter=Wt,n.needsUpdate=!0,n}function Vg(i,e){const t=new Ht,n=new Ht,r=new Ht,s=new Ht,o=new Ht,a=new Ht;r.add(s,o,a,t,n),i.add(r);const l=new Nr;function c(g,m,p){const x=new As({map:kg(g),color:m,transparent:!0,depthWrite:!1,opacity:p,side:It});return g!=="apoyo"&&(x.blending=yo),x}const u=c("apoyo",3218704,.37),h=c("aplique",16758865,.54),f=c("linea",16757847,.48);function d(g,m,p,x,M,v,b,E="floor"){const A=new ct(l,m);A.name="Iluminación indirecta",A.position.set(p,x,-M),E==="floor"&&(A.rotation.x=-Math.PI/2),E==="side"&&(A.rotation.y=Math.PI/2),A.scale.set(v,b,1),g.add(A)}for(const[g,m,p,x,M]of[[8.1,.167,3.33,2.62,2.134],[8.19,.152,8.25,2.42,1.967],[11.25,.153,7.83,1.914,1.697],[11.23,.152,5.564,1.766,1.138],[.777,.023,4.408,1.158,2.702],[1.634,.024,4.39,.953,1.344],[6.428,.153,2.02,.71,.694],[11.818,.152,9.076,.69,.68],[yr[0],.038,yr[1],3.125,2.671],[ki[0],.049,ki[1],2.451,1.95]])d(s,u,g,m,p,x,M);for(const[g,m]of[[.67,-.003],[6.795,-.155],[11.4,-.078]])d(o,h,g,1.601,m,.852,2.285,"wall");for(const g of Ec)d(t,h,wn+.006,1.49,g,.972,1.936,"side");for(const g of Ac)d(t,h,g,1.504,16.918,.995,1.968,"wall");for(const g of Tc)d(t,h,Hn-.685,.03,g,1.14,1.228);d(n,u,ji[0],.006,ji[1],2.85,2.425);for(const g of[.238,1.403])d(o,f,3.5,2.937,g,6.978,.394);d(o,f,9.235,1.497,3.33,2.71,.806,"side");for(const g of[2.318,4.342])d(o,h,9.118,1.09,g,.687,1.224,"side");d(o,f,11.346,1.044,5.343,1.604,.829,"wall"),d(a,f,8.807,.154,.431,1.538,.975),d(a,h,8.5,1.601,-.003,.852,2.285,"wall");let _=null;if(e.isWebGLRenderer){const g=new da(e),m=new Bg;_=g.fromScene(m,.04).texture,m.dispose(),g.dispose()}return(g,m,p)=>{i.environment=g?_:null,i.environmentIntensity=m.atardecer?.08:.19,r.visible=g,n.visible=p.vegetacion.visible&&p.terreno.visible,t.visible=m.ambiental&&p.cerramientos.visible,s.visible=p.mobiliario.visible&&p.pisos.visible,o.visible=m.ambiental&&p.muros.visible&&p.mobiliario.visible,a.visible=o.visible&&m.bath}}class Rs extends ct{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ft;const n=this,r=t.color!==void 0?new Be(t.color):new Be(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||Rs.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new An,h=new D,f=new D,d=new D,_=new tt,g=new D(0,0,-1),m=new et,p=new D,x=new D,M=new et,v=new tt,b=this.camera,E=new Zn(s,o,{samples:c,type:er}),A=new _n({name:l.name!==void 0?l.name:"unspecified",uniforms:Xc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});A.uniforms.tDiffuse.value=E.texture,A.uniforms.color.value=r,A.uniforms.textureMatrix.value=v,this.material=A,this.onBeforeRender=function(R,y,S){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(S.matrixWorld),_.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(_),p.subVectors(f,d),p.dot(h)>0===!0&&this.forceUpdate===!1)return;p.reflect(h).negate(),p.add(f),_.extractRotation(S.matrixWorld),g.set(0,0,-1),g.applyMatrix4(_),g.add(d),x.subVectors(f,g),x.reflect(h).negate(),x.add(f),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(_),b.up.reflect(h),b.lookAt(x),b.far=S.far,b.updateMatrixWorld(),b.projectionMatrix.copy(S.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(b.projectionMatrix),v.multiply(b.matrixWorldInverse),v.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const I=b.projectionMatrix;M.x=(Math.sign(m.x)+I.elements[8])/I.elements[0],M.y=(Math.sign(m.y)+I.elements[9])/I.elements[5],M.z=-1,M.w=(1+I.elements[10])/I.elements[14],m.multiplyScalar(2/m.dot(M)),I.elements[2]=m.x,I.elements[6]=m.y,I.elements[10]=m.z+1-a,I.elements[14]=m.w,n.visible=!1;const U=R.getRenderTarget(),z=R.xr.enabled,F=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(E),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(y,b),R.xr.enabled=z,R.shadowMap.autoUpdate=F,R.setRenderTarget(U);const O=S.viewport;O!==void 0&&R.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}}Rs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function hc(i,e,t){const n=i/2,r=e/2,s=new ru;return s.moveTo(-n+t,-r),s.lineTo(n-t,-r),s.quadraticCurveTo(n,-r,n,-r+t),s.lineTo(n,r-t),s.quadraticCurveTo(n,r,n-t,r),s.lineTo(-n+t,r),s.quadraticCurveTo(-n,r,-n,r-t),s.lineTo(-n,-r+t),s.quadraticCurveTo(-n,-r,-n+t,-r),new za(s)}function Hg(i,e){const t=new ct(hc(1.306,.983,.145),e.tarea),n=hc(1.26,.938,.122),r=new ct(n,e.espejo),s=new Rs(n,{textureWidth:640,textureHeight:480,multisample:0,color:12368567});s.getRenderTarget().texture.type=ln;for(const[o,a]of[t,r,s].entries())a.position.set(8.8,1.8,-.159-.004*o),a.rotation.y=Math.PI,a.name="Espejo del baño",i.add(a);return(o,a)=>{const{x:l,y:c,z:u}=o.position,h=l>6.05&&l<10.65&&u<-.167&&u>-5.72&&c<3;t.visible=a,s.visible=a&&h,r.visible=a&&!h}}function Gg(i,e){const t=i.habitaciones.find(s=>s.id===e.zona),n=bt(t.limites),r=n.map(s=>s.slice());for(const s of i.niveles[0].muros){if(s.patrones)continue;const o=s.desde[0]===s.hasta[0]?0:1,a=n[o].indexOf(s.desde[o]),[l,c]=bt([s.desde,s.hasta])[1-o];if(a<0||c<=n[1-o][0]||l>=n[1-o][1])continue;const u=a?-1:1;s.normal_interior&&s.normal_interior[o]!==u||(r[o][a]=n[o][a]+u*s.espesor*(s.normal_interior?1:.5))}return r}function Wg(i){const e=[];for(const t of i.niveles[0].cielos_rasos){const[[n,r],[s,o]]=Gg(i,t),[a,l]=t.modulo_xz,{y:c,espesor:u,ancho_perfil:h,perfil:f,id:d}=t,_=f?h/2:0,g=(m,p,x)=>(m==null?void 0:m[0])===p&&m[1]===x;for(let m=0;n+m*a<r-1e-6;m++){const p=n+m*a,x=Math.min(p+a,r);f&&Gt(e,d,f,[[p-_,c-u,s],[p+_,c+u,o]]);for(let M=0;s+M*l<o-1e-6;M++){const v=s+M*l,b=Math.min(v+l,o);if(x-p<=2*_||b-v<=2*_||(f&&Gt(e,d,f,[[p+_,c-u,v-_],[x-_,c+u,v+_]]),t.huecos_actuales.some(R=>g(R,m,M))))continue;const E=g(t.inclinado_actual,m,M)?h:0,A=[[p+_,c+u,v+_],[x-_,c+u,v+_],[x-_,c+u-E,b-_],[p+_,c+u-E,b-_]];Qi(e,d,t.material,A,A.map(R=>R[1]-u))}}}return e}function Xg(i){const e=i.vegetacion.find(a=>a.id==="VEG-005"),[t,n]=e.anclaje_xz,r=i.terreno.y_patio,s=Jn(5),o=[];for(let a=0;a<320;a++){const l=2*Math.PI*s(),c=Math.sqrt(s())*e.diametro/2,u=t+c*Math.cos(l),h=n+c*Math.sin(l);for(let f=0;f<4;f++){const d=e.altura*(.35+.65*s()),_=l+f*1.57,g=Math.cos(_)*d*.08,m=Math.sin(_)*d*.08,p=[...Kt(u-g,r,h-m),...Kt(u+g,r,h+m),...Kt(u-5*m,r+d,h+5*g)];o.push({id:e.id,mat:e.materiales[a%e.materiales.length],xyz:p})}}return o}const jg=new Kn().toNonIndexed(),Yg=new D(0,1,0),Bn=(i,e,t)=>new D(...Kt(i,e,t));function kn(i,e,t,n,r,s,o=s){const a=r.clone().sub(n),l=new D(s,a.length(),o),c=new Pn().setFromUnitVectors(Yg,a.normalize()),u=new tt().compose(n.clone().lerp(r,.5),c,l),h=jg.attributes.position;for(let f=0;f<h.count;f+=3){const d=[];for(let _=f;_<f+3;_++)d.push(...new D().fromBufferAttribute(h,_).applyMatrix4(u).toArray());i.push({id:e,mat:t,xyz:d})}}function qg(i,e){var u;const t=[],n=i.herreria,r=n.marco;function s(h,f,d,_,g,m=[],p=!1){const[[x,M],[v,b]]=f,E=Math.hypot(v-x,b-M),A=(C,I)=>Bn(sn(x,v,C/E),d+I,sn(M,b,C/E)),R=C=>sn(..._,C/E),y=(C,I,U,z,F)=>kn(t,h,g,A(C,I),A(U,z),F);y(0,r/2,E,r/2,r),y(0,_[0]-r/2,E,_[1]-r/2,r);for(const C of[r/2,E-r/2])y(C,r,C,R(C)-r,r);if(m.includes(4)){const[C,I]=n.patrones.find(F=>F.id==="ORN-004").reticula,U=E/C,z=_[0]/I;for(let F=0;F<C;F++)for(let O=0;O<I;O++)F&&y(F*U,O*z,F*U,(O+1)*z,n.barrote),O&&y(F*U,O*z,(F+1)*U,O*z,n.barrote),y(F*U,O*z,(F+1)*U,(O+1)*z,n.diametro_ornamento),y(F*U,(O+1)*z,(F+1)*U,O*z,n.diametro_ornamento);return}const S=Math.round(E/n.separacion_ejes);for(let C=1;C<S;C++){const I=C*E/S;y(I,r,I,R(I)-r,n.barrote)}if(!p)for(const C of m){const I=n.patrones.find(z=>z.id==="ORN-00"+C);if(!(I!=null&&I.paso))continue;const U=Math.max(1,Math.floor(E/I.paso));for(let z=0;z<U;z++){const F=E/2+(z-(U-1)/2)*I.paso,O=I.centro_y_rel;for(const j of[-1,1]){if(C===2){const ae=F+j*I.ancho/2;y(F,O-I.alto/2,ae,O,n.diametro_ornamento),y(ae,O,F,O+I.alto/2,n.diametro_ornamento)}const G=C===1?I.alto/2:n.marco,Q=C===1?O:O+j*I.alto/2;let te=[F,Q];for(let ae=1;ae<=16;ae++){const W=ae/16,K=G*(1-.82*W),re=[F+j*(G-K*Math.cos(8*W)),Q+j*K*Math.sin(8*W)];y(...te,...re,n.diametro_ornamento),te=re}}}}}for(const h of n.paños)s(h.id,[h.desde,h.hasta],0,h.alturas,n.material,h.ornamentos);const o=(h,f)=>{const d=t.length;f();for(let _=d;_<t.length;_++)t[_].leaf=h},a=i.aberturas.find(h=>h.id==="P-10"),l=i.muros.find(h=>h.id===a.muro),c=[l.desde,...a.segmento_xz,l.hasta];for(let h=0;h<3;h++){const f=()=>s(h===1?a.id:l.id,[c[h],c[h+1]],l.y_base,l.y_coronacion_extremos,l.material,[1,2]);h===1?o(a.id,f):f()}for(const h of i.aberturas){const{id:f,segmento_xz:d,ancho:_,alto:g,y_inferior:m}=h,[[p,x],[M,v]]=d,b=(p+M)/2,E=(x+v)/2,A=i.muros.find(C=>C.id===h.muro),[R,y]=A.normal_interior??[0,0],S=(C,I=0)=>Bn(b+R*I,C,E+y*I);if(h.protector&&(s(f,d,m,[g,g],h.material,((u=h.detalle)==null?void 0:u.patron)==="ORN-004"?[4]:[],!0),h.vidrio===!0)){const C=A.espesor/2,I=h.detalle.vidrio,U=e[I].espesor;kn(t,f,I,S(m+r,C),S(m+g-r,C),p===M?U:_-2*r,p===M?_-2*r:U)}if(f==="P-07"){o(f,()=>s(f,d,m,[g,g],h.reja));for(const j of[p+r/2,M-r/2])kn(t,f,h.material,Bn(j,m,x+y*A.espesor/2),Bn(j,m+g,x+y*A.espesor/2),r);kn(t,f,h.material,S(m+g-r,A.espesor/2),S(m+g,A.espesor/2),_-2*r,r);const{centro_xyz:C,normal_xz:I,inclinacion_grados:U}=h.actual,z=Bn(...C),F=U*Math.PI/180,O=Bn(-I[0]*Math.sin(F),Math.cos(F),-I[1]*Math.sin(F));kn(t,f,h.hoja,z.clone().addScaledVector(O,-g/2),z.clone().addScaledVector(O,g/2),r,_)}if(["P-01","P-03","P-04","P-05"].includes(f)){const C=A.espesor/2,I=h.material,U=h.marco??h.material;for(const[z,F]of d){const O=sn(z,b,r/_)+R*C,j=sn(F,E,r/_)+y*C;kn(t,f,U,Bn(O,m,j),Bn(O,m+g,j),r)}kn(t,f,U,S(m+g-r,C),S(m+g,C),_-2*r,r),o(f,()=>kn(t,f,I,S(m,C),S(m+g-r,C),_-2*r,r))}}return t}function $g(i){const{position:e,normal:t}=i.attributes,n=new Float32Array(e.count*2);for(let r=0;r<e.count;r++){const s=Math.abs(t.getY(r))>.707,o=!s&&Math.abs(t.getX(r))>Math.abs(t.getZ(r));n[2*r]=o?-e.getZ(r):e.getX(r),n[2*r+1]=s?-e.getZ(r):e.getY(r)}i.setAttribute("uv",new qe(n,2))}function Zg(i,e,t){const n=Jn(411);i.strokeStyle="rgba(35,25,20,.48)",i.lineWidth=.002*e/t;for(let r=0;r<7;r++){let s=n()*e,o=n()*e,a=n()*2*Math.PI;i.beginPath(),i.moveTo(s,o);for(let l=0;l<34;l++)a+=(n()-.5)*1.5,s+=Math.cos(a)*6,o+=Math.sin(a)*6,i.lineTo(s,o);i.stroke()}}function Kg(i,e,t=4){const n=new Map;return(r,s,o=!1,a=!1)=>{o&&!s&&(r="MAT-059");const l=i[r],c=s&&!/MAT-(010|020|021|030|045|049|050|051|055|059)$/.test(r),u=[r,c,o,a].join("/");if(n.has(u))return n.get(u);const h={name:r,roughness:l.rugosidad,metalness:l.metalicidad};if(l.transmision){const E=new $d({...h,color:l.color_hex,transmission:l.transmision,ior:l.ior,thickness:l.espesor});return n.set(u,E),E}const{size:f,meters:d,data:_,height:g}=_g(r,i,c,o&&c?e.pesos_actual:null,a),m=document.createElement("canvas");m.width=m.height=f;const p=m.getContext("2d");p.putImageData(new ImageData(_,f,f),0,0),c&&r==="MAT-004"&&Zg(p,f,d);const x=new vd(m);x.flipY=!1,x.colorSpace=Nt;const M=new Ts(g,f,f,Es);for(const E of[x,M])E.wrapS=E.wrapT=br,E.repeat.set(1/d,1/d),E.generateMipmaps=!0,E.magFilter=Wt,E.minFilter=Cn,E.anisotropy=t,E.needsUpdate=!0;const v=o?.04:/MAT-(005|006|007|013|055)/.test(r)?.026:.009,b=new mi({...h,map:x,bumpMap:M,bumpScale:v});return n.set(u,b),b}}function Jg(i,e,t,n){e.shadowMap.enabled=!0,e.shadowMap.type=Rc;const r=new nf(16774110,2.15);r.target.position.copy(t),r.position.copy(t).addScaledVector({x:-.65,y:1.2,z:.8},n),r.castShadow=!0,r.shadow.mapSize.set(2048,2048);const s=n*.75;Object.assign(r.shadow.camera,{left:-s,right:s,bottom:-s,top:s,near:.1,far:n*3}),r.shadow.camera.updateProjectionMatrix(),r.shadow.normalBias=.012,r.shadow.bias=-12e-5;const o=new Qd(15988991,16772052,1.75);i.add(r,r.target,o);const a=[[2.22,2.64,-.51,16761211],[5.26,2.62,-.49,16761211],[10.9,2.35,3.1,16774103],[11.26,2.36,7.84,16764816],[7.55,2.58,3.7,16766884],[7.63,2.54,8.14,16766884],[8.77,2.33,.85,16770493],[2.4,2.17,15.66,16760435],[-1.923,1.95,3.29,16765602],[7.35,2.26,15.994,16763265],[1.4,2.39,4.21,16772053],[4.92,2.56,.83,16768943]].map(([l,c,u,h])=>{const f=new uu(h,0,3.5,2);return f.position.set(l,c,-u),i.add(f),f});return function(c,u){const h=u.atardecer;r.intensity=h?.38:2.15,r.color.setHex(h?16758138:16774110),o.intensity=c?h?.51:1.29:h?.68:1.75,a.forEach((f,d)=>{const _=c&&(d!==6||u.bath)&&(d===2||d===6?u.tareas:u.ambiental);f.visible=_,f.intensity=_?h?3.28:1.755:0})}}function Qg(){const i=[],e=new Set;function t(s,o){const[a,l]=o.split("/"),c=s.geometry;c.computeBoundingBox();const u=s.userData.mode==="moderno",[h,f,d]={"P-10":u?l==="right"?[3.105,.075,1]:[1.295,.075,-1]:[1.675,0,-1],"P-01":[1.64,1.575,1],"P-03":[4.34,6.9,1],"P-04":[6.39,5.78,-1],"P-05":[7.11,6.9,-1],"P-07":[9.69,u?9.525:9.6,1],"P-11":[8,1.575,0]}[a],_=new D(h,0,-f);c.translate(-h,0,f),s.position.copy(_),s.userData.door=a,i.push({mesh:s,pivot:_,turn:d,id:a,t:0})}function n(s,o){o?e.add(s):e.delete(s)}function r(s,o){let a=!1;for(const l of i){const c=Number(e.has(l.id));if(l.t===c)continue;l.t+=Math.sign(c-l.t)*Math.min(Math.abs(c-l.t),o?1:s/.38);const u=l.t*l.t*(3-2*l.t);l.turn?l.mesh.rotation.y=l.turn*u*Math.PI/2:l.mesh.position.x=l.pivot.x-.88*u,a=!0}return a}return{register:t,set:n,tick:r,isOpen:s=>e.has(s)}}function dc(i,e,t,n,r=!1){const s=new St;s.setAttribute("position",new qe(t,3)),s.setAttribute("color",new qe(n,3)),s.computeVertexNormals();const o=r?mi:As,a=new ct(s,new o({vertexColors:!0,side:It}));a.name=e,a.receiveShadow=r,i.add(a)}function e1(i){const e=new Ht;i.add(e);const t=new ct(new Ba(1,48,24),new _n({side:It,depthWrite:!1,uniforms:{dusk:{value:0}},vertexShader:`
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
      }`}));t.frustumCulled=!1,t.renderOrder=-10,t.name="Cielo",i.add(t),i.fog=new Da(14873852,24,140);const n=Jn(52);for(const a of[0,1]){const l=[],c=[],h=[];for(let f=0;f<240;f++){const d=f*2*Math.PI/240,_=d+a*1.71,g=12+7*a+4.5*Math.sin(4*_)+3.2*Math.cos(7*_)+1.8*Math.sin(12*_)+.77*Math.sin(29*_)+n()*1.15,m=[];for(let p=0;p<=6;p++){const x=p/6,M=32+x*29+a*32+n()*2.6;m.push([6+M*Math.cos(d),-2+(g+2)*x+(1-x)*n()*2,-5+M*Math.sin(d)])}h.push(m)}for(let f=0;f<240;f++)for(let d=0;d<6;d++){const _=h[f],g=h[(f+1)%240],m=new Be(a?"#568097":"#477c6b").multiplyScalar(.84+.18*n()+.13*Math.cos(f*.46));for(const p of[_[d],_[d+1],g[d+1],g[d+1],g[d],_[d]])l.push(...p),c.push(...m.clone().lerp(new Be("#98aea3"),Math.max(0,p[1]/55)).toArray())}dc(e,"Sierra "+a,l,c)}const r=[],s=[];function o(a,l,c,u,h,f,d){const _=new Be(d);for(const[g,m,p]of[[a,c,h],[l,c,h],[l,u,f],[a,c,h],[l,u,f],[a,u,f]])r.push(g,p,-m),s.push(..._.toArray())}o(-74,84,-67,75,-1.44,-1.44,"#94ad70"),o(-53,-4,-7,-2,-1.25,-1.25,"#686e71"),o(17,60,-7,-2,.08,.08,"#686e71"),o(-9,-4,-2,52,-1.25,-1.25,"#616972");for(const a of[-9.37,-4])o(a,a+.37,-2,52,-1.219,-1.219,"#c1baab");for(let a=0;a<50;a+=4)o(-6.54,-6.46,a,a+1.85,-1.238,-1.238,"#ffe5a1");return o(-3.63,-1.9,-2,17,-1.15,.005,"#86a15b"),o(-1.9,15.85,17.01,42,-.01,-1.32,"#8fae68"),o(15.86,45,-1,32,-.1,-1.37,"#88a662"),dc(e,"Carretera lateral",r,s,!0),{group:e,update(a){t.material.uniforms.dusk.value=Number(a),i.fog.color.set(a?16104339:14873852)}}}function t1(){const i=new xi(1,1,1,48,20,!0),e=i.attributes.position,t=[];for(let n=0;n<e.count;n++){const r=e.getY(n)+.5,s=Math.atan2(e.getZ(n),e.getX(n)),o=s+.12*Math.sin(5*r+s),a=.076*Math.sin(8*o)+.037*Math.cos(16*o),l=.82+.88*Math.exp(-12*r)+.13*Math.pow(r,6)+a;e.setXYZ(n,Math.cos(s)*l+.196*Math.sin(5*r),r-.5,Math.sin(s)*l+.117*Math.sin(8*r));const c=.74+a*2+.11*Math.sin(21*o);t.push(c,c,c)}return i.setAttribute("color",new qe(t,3)),i.computeVertexNormals(),i}function Su(i,e=!1){const t=new Ht,n=Jn(124),r=new Map,s=new xi(.74,1,1,10),o=s.attributes.position;for(let v=0;v<o.count;v++){const b=1+.066*Math.sin(7*o.getX(v)+3*o.getZ(v));o.setXYZ(v,o.getX(v)*b,o.getY(v),o.getZ(v)*b)}s.computeVertexNormals();const a=new St;if(e){const v=[],b=[];for(let E=0;E<=3;E++){const A=E/3,R=.01+.847*Math.sin(Math.PI*A)**.76;if(v.push(-R,2*A-1,-.39*A*A,0,2*A-1,.186*R-.39*A*A,R,2*A-1,-.39*A*A),E<3)for(let y=3*E;y<3*E+2;y++)b.push(y,y+1,y+3,y+3,y+1,y+4)}a.setAttribute("position",new qe(v,3)),a.setIndex(b)}else a.setAttribute("position",new qe([0,-1,0,-1,.12,0,0,.11,.32,1,.12,0,0,1,-.24],3)),a.setIndex([0,2,1,0,3,2,1,2,4,2,3,4]);a.computeVertexNormals();const l=new ys(1,1),c=new ys(1,0),u=new vt,h=new D(0,1,0);function f(v,b,E,A,R,y){u.position.set(A[0],A[1],-A[2]),u.scale.set(...R),y?u.quaternion.setFromUnitVectors(h,y):u.rotation.set(n()*.8,n()*Math.PI,n()*.7),u.updateMatrix(),r.has(v)||r.set(v,[]),r.get(v).push({name:b,matrix:u.matrix.clone(),color:new Be(E).multiplyScalar(.74+n()*.38)})}function d(v,b,E,A="#76543b"){const R=new D(b[0]-v[0],b[1]-v[1],v[2]-b[2]);f(s,"Ramas",A,v.map((y,S)=>(y+b[S])/2),[E,R.length(),E],R.normalize())}const _=v=>i.vegetacion.find(b=>b.id===v).anclaje_xz,[g,m]=_("VEG-001"),p=[g-.14,2.23,m+.06];e?f(t1(),"Tronco","#836345",[g-.072,1.122,m+.028],[.399,2.335,.383],new D(-.064,1,-.026).normalize()):d([g,0,m],p,.31);for(let v=0;v<10;v++){const b=v*2.4,E=Math.cos(b),A=Math.sin(b);if(e){const y=.694+.314*n();d([g,.237,m],[g+y*E,-.156,m+y*A],.145,"#675039")}else d([g,.19,m],[g+.8*E,.02,m+.8*A],.092);const R=[g+E*.92,2.82+n(),m+A*.92];e?d([g-.138,1.536+n()*.633,m+.052],R,.132+.045*n(),"#664930"):d(p,R,.146);for(let y=0;y<4;y++){const S=b+(n()-.5)*1.24,C=.91+n()*2.185,I=[g+Math.cos(S)*C,6.53-C*.936+n()*.83,m+Math.sin(S)*C],U=R.map((z,F)=>(z+I[F])*.5+(n()-.5)*.44);d(R,U,.08),d(U,I,.059);for(let z=0;z<7;z++){const F=S+z*2.3999,O=[I[0]+Math.cos(F)*.645,I[1]+n()*.91-.26,I[2]+Math.sin(F)*.645];d(I,O,.024);for(let j=0;j<5;j++){const G=F+j*2.4,Q=[O[0]+Math.cos(G)*.414,O[1]+n()*.644-.194,O[2]+Math.sin(G)*.414];d(O,Q,.0095);for(let te=0;te<8;te++){const ae=G+te*2.4,W=n()-.34,K=Math.sqrt(1-W*W),re=new D(K*Math.cos(ae),W,K*Math.sin(ae)),de=[Q[0]+.118*re.x,Q[1]+.118*W,Q[2]-.118*re.z];f(a,"Follaje",W>.42?"#87a443":te%2?"#43672a":"#648434",de,e?[.081,.157+.063*n(),.081]:[.086,.187,.082],re)}}}}}const[x,M]=_("VEG-002");for(let v=0;v<6;v++){const b=x+Math.cos(v*2.4)*.21,E=M+Math.sin(v*2.4)*.21,A=v===0?2.4:.55+n()*1.55;d([x,0,M],[b,.47,E],.079,"#527039"),d([b,.43,E],[b,A,E],.083,"#63884b"),f(l,"Cactus","#83a452",[b,A,E],[.063,.084,.063])}for(const v of["VEG-004","VEG-006"]){const[b,E]=_(v);for(let A=0;A<32;A++)f(c,"Arbustos","#669147",[b+n()-.5,(v==="VEG-004"?.85:0)+n()*.35,E+n()-.5],[.19,.16,.16])}if(i.vegetacion.some(v=>v.id==="VEG-007")){const[v,b]=_("VEG-007");d([v,0,b],[v-.13,.59,b],.26)}for(const[v,b]of r){const E=new $c(v,new mi({roughness:.9,side:It,vertexColors:!!v.attributes.color}),b.length);E.name=v===s?"Troncos y cactus":v.attributes.color?"Mamón":"Follaje",b.forEach(({matrix:A,color:R},y)=>{E.setMatrixAt(y,A),E.setColorAt(y,R)}),E.castShadow=E.receiveShadow=!0,t.add(E)}return t}const fc={type:"change"},Xa={type:"start"},Eu={type:"end"},cs=new Pa,pc=new An,n1=Math.cos(70*gr.DEG2RAD),gt=new D,Ut=2*Math.PI,st={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},vo=1e-6;class i1 extends of{constructor(e,t=null){super(e,t),this.state=st.NONE,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:zi.ROTATE,TWO:zi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Pn,this._lastTargetPosition=new D,this._quat=new Pn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ol,this._sphericalDelta=new Ol,this._scale=1,this._panOffset=new D,this._rotateStart=new ce,this._rotateEnd=new ce,this._rotateDelta=new ce,this._panStart=new ce,this._panEnd=new ce,this._panDelta=new ce,this._dollyStart=new ce,this._dollyEnd=new ce,this._dollyDelta=new ce,this._dollyDirection=new D,this._mouse=new ce,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=s1.bind(this),this._onPointerDown=r1.bind(this),this._onPointerUp=o1.bind(this),this._onContextMenu=f1.bind(this),this._onMouseWheel=c1.bind(this),this._onKeyDown=u1.bind(this),this._onTouchStart=h1.bind(this),this._onTouchMove=d1.bind(this),this._onMouseDown=a1.bind(this),this._onMouseMove=l1.bind(this),this._interceptControlDown=p1.bind(this),this._interceptControlUp=m1.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(fc),this.update(),this.state=st.NONE}update(e=null){const t=this.object.position;gt.copy(t).sub(this.target),gt.applyQuaternion(this._quat),this._spherical.setFromVector3(gt),this.autoRotate&&this.state===st.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Ut:n>Math.PI&&(n-=Ut),r<-Math.PI?r+=Ut:r>Math.PI&&(r-=Ut),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(gt.setFromSpherical(this._spherical),gt.applyQuaternion(this._quatInverse),t.copy(this.target).add(gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=gt.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(cs.origin.copy(this.object.position),cs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cs.direction))<n1?this.object.lookAt(this.target):(pc.setFromNormalAndCoplanarPoint(this.object.up,this.target),cs.intersectPlane(pc,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>vo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>vo||this._lastTargetPosition.distanceToSquared(this.target)>vo?(this.dispatchEvent(fc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ut/60*this.autoRotateSpeed*e:Ut/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){gt.setFromMatrixColumn(t,0),gt.multiplyScalar(-e),this._panOffset.add(gt)}_panUp(e,t){this.screenSpacePanning===!0?gt.setFromMatrixColumn(t,1):(gt.setFromMatrixColumn(t,0),gt.crossVectors(this.object.up,gt)),gt.multiplyScalar(e),this._panOffset.add(gt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;gt.copy(r).sub(this.target);let s=gt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,o=n.width,a=n.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ut*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ut*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ut*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ut*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ut*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ut*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(Ut*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ut*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ce,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function r1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function s1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function o1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Eu),this.state=st.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function a1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Vi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=st.DOLLY;break;case Vi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}break;case Vi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=st.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=st.PAN}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Xa)}function l1(i){switch(this.state){case st.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case st.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case st.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function c1(i){this.enabled===!1||this.enableZoom===!1||this.state!==st.NONE||(i.preventDefault(),this.dispatchEvent(Xa),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Eu))}function u1(i){this.enabled!==!1&&this._handleKeyDown(i)}function h1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case zi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=st.TOUCH_ROTATE;break;case zi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=st.TOUCH_PAN;break;default:this.state=st.NONE}break;case 2:switch(this.touches.TWO){case zi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=st.TOUCH_DOLLY_PAN;break;case zi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=st.TOUCH_DOLLY_ROTATE;break;default:this.state=st.NONE}break;default:this.state=st.NONE}this.state!==st.NONE&&this.dispatchEvent(Xa)}function d1(i){switch(this._trackPointer(i),this.state){case st.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case st.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case st.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case st.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=st.NONE}}function f1(i){this.enabled!==!1&&i.preventDefault()}function p1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function m1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}/**
 * lil-gui
 * https://lil-gui.georgealways.com
 * @version 0.20.0
 * @author George Michael Brower
 * @license MIT
 */class mn{constructor(e,t,n,r,s="div"){this.parent=e,this.object=t,this.property=n,this._disabled=!1,this._hidden=!1,this.initialValue=this.getValue(),this.domElement=document.createElement(s),this.domElement.classList.add("controller"),this.domElement.classList.add(r),this.$name=document.createElement("div"),this.$name.classList.add("name"),mn.nextNameID=mn.nextNameID||0,this.$name.id=`lil-gui-name-${++mn.nextNameID}`,this.$widget=document.createElement("div"),this.$widget.classList.add("widget"),this.$disable=this.$widget,this.domElement.appendChild(this.$name),this.domElement.appendChild(this.$widget),this.domElement.addEventListener("keydown",o=>o.stopPropagation()),this.domElement.addEventListener("keyup",o=>o.stopPropagation()),this.parent.children.push(this),this.parent.controllers.push(this),this.parent.$children.appendChild(this.domElement),this._listenCallback=this._listenCallback.bind(this),this.name(n)}name(e){return this._name=e,this.$name.textContent=e,this}onChange(e){return this._onChange=e,this}_callOnChange(){this.parent._callOnChange(this),this._onChange!==void 0&&this._onChange.call(this,this.getValue()),this._changed=!0}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(){this._changed&&(this.parent._callOnFinishChange(this),this._onFinishChange!==void 0&&this._onFinishChange.call(this,this.getValue())),this._changed=!1}reset(){return this.setValue(this.initialValue),this._callOnFinishChange(),this}enable(e=!0){return this.disable(!e)}disable(e=!0){return e===this._disabled?this:(this._disabled=e,this.domElement.classList.toggle("disabled",e),this.$disable.toggleAttribute("disabled",e),this)}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}options(e){const t=this.parent.add(this.object,this.property,e);return t.name(this._name),this.destroy(),t}min(e){return this}max(e){return this}step(e){return this}decimals(e){return this}listen(e=!0){return this._listening=e,this._listenCallbackID!==void 0&&(cancelAnimationFrame(this._listenCallbackID),this._listenCallbackID=void 0),this._listening&&this._listenCallback(),this}_listenCallback(){this._listenCallbackID=requestAnimationFrame(this._listenCallback);const e=this.save();e!==this._listenPrevValue&&this.updateDisplay(),this._listenPrevValue=e}getValue(){return this.object[this.property]}setValue(e){return this.getValue()!==e&&(this.object[this.property]=e,this._callOnChange(),this.updateDisplay()),this}updateDisplay(){return this}load(e){return this.setValue(e),this._callOnFinishChange(),this}save(){return this.getValue()}destroy(){this.listen(!1),this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.controllers.splice(this.parent.controllers.indexOf(this),1),this.parent.$children.removeChild(this.domElement)}}class _1 extends mn{constructor(e,t,n){super(e,t,n,"boolean","label"),this.$input=document.createElement("input"),this.$input.setAttribute("type","checkbox"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$widget.appendChild(this.$input),this.$input.addEventListener("change",()=>{this.setValue(this.$input.checked),this._callOnFinishChange()}),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.checked=this.getValue(),this}}function _a(i){let e,t;return(e=i.match(/(#|0x)?([a-f0-9]{6})/i))?t=e[2]:(e=i.match(/rgb\(\s*(\d*)\s*,\s*(\d*)\s*,\s*(\d*)\s*\)/))?t=parseInt(e[1]).toString(16).padStart(2,0)+parseInt(e[2]).toString(16).padStart(2,0)+parseInt(e[3]).toString(16).padStart(2,0):(e=i.match(/^#?([a-f0-9])([a-f0-9])([a-f0-9])$/i))&&(t=e[1]+e[1]+e[2]+e[2]+e[3]+e[3]),t?"#"+t:!1}const g1={isPrimitive:!0,match:i=>typeof i=="string",fromHexString:_a,toHexString:_a},Lr={isPrimitive:!0,match:i=>typeof i=="number",fromHexString:i=>parseInt(i.substring(1),16),toHexString:i=>"#"+i.toString(16).padStart(6,0)},v1={isPrimitive:!1,match:i=>Array.isArray(i),fromHexString(i,e,t=1){const n=Lr.fromHexString(i);e[0]=(n>>16&255)/255*t,e[1]=(n>>8&255)/255*t,e[2]=(n&255)/255*t},toHexString([i,e,t],n=1){n=255/n;const r=i*n<<16^e*n<<8^t*n<<0;return Lr.toHexString(r)}},x1={isPrimitive:!1,match:i=>Object(i)===i,fromHexString(i,e,t=1){const n=Lr.fromHexString(i);e.r=(n>>16&255)/255*t,e.g=(n>>8&255)/255*t,e.b=(n&255)/255*t},toHexString({r:i,g:e,b:t},n=1){n=255/n;const r=i*n<<16^e*n<<8^t*n<<0;return Lr.toHexString(r)}},M1=[g1,Lr,v1,x1];function y1(i){return M1.find(e=>e.match(i))}class b1 extends mn{constructor(e,t,n,r){super(e,t,n,"color"),this.$input=document.createElement("input"),this.$input.setAttribute("type","color"),this.$input.setAttribute("tabindex",-1),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$text=document.createElement("input"),this.$text.setAttribute("type","text"),this.$text.setAttribute("spellcheck","false"),this.$text.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$display.appendChild(this.$input),this.$widget.appendChild(this.$display),this.$widget.appendChild(this.$text),this._format=y1(this.initialValue),this._rgbScale=r,this._initialValueHexString=this.save(),this._textFocused=!1,this.$input.addEventListener("input",()=>{this._setValueFromHexString(this.$input.value)}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$text.addEventListener("input",()=>{const s=_a(this.$text.value);s&&this._setValueFromHexString(s)}),this.$text.addEventListener("focus",()=>{this._textFocused=!0,this.$text.select()}),this.$text.addEventListener("blur",()=>{this._textFocused=!1,this.updateDisplay(),this._callOnFinishChange()}),this.$disable=this.$text,this.updateDisplay()}reset(){return this._setValueFromHexString(this._initialValueHexString),this}_setValueFromHexString(e){if(this._format.isPrimitive){const t=this._format.fromHexString(e);this.setValue(t)}else this._format.fromHexString(e,this.getValue(),this._rgbScale),this._callOnChange(),this.updateDisplay()}save(){return this._format.toHexString(this.getValue(),this._rgbScale)}load(e){return this._setValueFromHexString(e),this._callOnFinishChange(),this}updateDisplay(){return this.$input.value=this._format.toHexString(this.getValue(),this._rgbScale),this._textFocused||(this.$text.value=this.$input.value.substring(1)),this.$display.style.backgroundColor=this.$input.value,this}}class xo extends mn{constructor(e,t,n){super(e,t,n,"function"),this.$button=document.createElement("button"),this.$button.appendChild(this.$name),this.$widget.appendChild(this.$button),this.$button.addEventListener("click",r=>{r.preventDefault(),this.getValue().call(this.object),this._callOnChange()}),this.$button.addEventListener("touchstart",()=>{},{passive:!0}),this.$disable=this.$button}}class S1 extends mn{constructor(e,t,n,r,s,o){super(e,t,n,"number"),this._initInput(),this.min(r),this.max(s);const a=o!==void 0;this.step(a?o:this._getImplicitStep(),a),this.updateDisplay()}decimals(e){return this._decimals=e,this.updateDisplay(),this}min(e){return this._min=e,this._onUpdateMinMax(),this}max(e){return this._max=e,this._onUpdateMinMax(),this}step(e,t=!0){return this._step=e,this._stepExplicit=t,this}updateDisplay(){const e=this.getValue();if(this._hasSlider){let t=(e-this._min)/(this._max-this._min);t=Math.max(0,Math.min(t,1)),this.$fill.style.width=t*100+"%"}return this._inputFocused||(this.$input.value=this._decimals===void 0?e:e.toFixed(this._decimals)),this}_initInput(){this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("aria-labelledby",this.$name.id),window.matchMedia("(pointer: coarse)").matches&&(this.$input.setAttribute("type","number"),this.$input.setAttribute("step","any")),this.$widget.appendChild(this.$input),this.$disable=this.$input;const t=()=>{let x=parseFloat(this.$input.value);isNaN(x)||(this._stepExplicit&&(x=this._snap(x)),this.setValue(this._clamp(x)))},n=x=>{const M=parseFloat(this.$input.value);isNaN(M)||(this._snapClampSetValue(M+x),this.$input.value=this.getValue())},r=x=>{x.key==="Enter"&&this.$input.blur(),x.code==="ArrowUp"&&(x.preventDefault(),n(this._step*this._arrowKeyMultiplier(x))),x.code==="ArrowDown"&&(x.preventDefault(),n(this._step*this._arrowKeyMultiplier(x)*-1))},s=x=>{this._inputFocused&&(x.preventDefault(),n(this._step*this._normalizeMouseWheel(x)))};let o=!1,a,l,c,u,h;const f=5,d=x=>{a=x.clientX,l=c=x.clientY,o=!0,u=this.getValue(),h=0,window.addEventListener("mousemove",_),window.addEventListener("mouseup",g)},_=x=>{if(o){const M=x.clientX-a,v=x.clientY-l;Math.abs(v)>f?(x.preventDefault(),this.$input.blur(),o=!1,this._setDraggingStyle(!0,"vertical")):Math.abs(M)>f&&g()}if(!o){const M=x.clientY-c;h-=M*this._step*this._arrowKeyMultiplier(x),u+h>this._max?h=this._max-u:u+h<this._min&&(h=this._min-u),this._snapClampSetValue(u+h)}c=x.clientY},g=()=>{this._setDraggingStyle(!1,"vertical"),this._callOnFinishChange(),window.removeEventListener("mousemove",_),window.removeEventListener("mouseup",g)},m=()=>{this._inputFocused=!0},p=()=>{this._inputFocused=!1,this.updateDisplay(),this._callOnFinishChange()};this.$input.addEventListener("input",t),this.$input.addEventListener("keydown",r),this.$input.addEventListener("wheel",s,{passive:!1}),this.$input.addEventListener("mousedown",d),this.$input.addEventListener("focus",m),this.$input.addEventListener("blur",p)}_initSlider(){this._hasSlider=!0,this.$slider=document.createElement("div"),this.$slider.classList.add("slider"),this.$fill=document.createElement("div"),this.$fill.classList.add("fill"),this.$slider.appendChild(this.$fill),this.$widget.insertBefore(this.$slider,this.$input),this.domElement.classList.add("hasSlider");const e=(p,x,M,v,b)=>(p-x)/(M-x)*(b-v)+v,t=p=>{const x=this.$slider.getBoundingClientRect();let M=e(p,x.left,x.right,this._min,this._max);this._snapClampSetValue(M)},n=p=>{this._setDraggingStyle(!0),t(p.clientX),window.addEventListener("mousemove",r),window.addEventListener("mouseup",s)},r=p=>{t(p.clientX)},s=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("mousemove",r),window.removeEventListener("mouseup",s)};let o=!1,a,l;const c=p=>{p.preventDefault(),this._setDraggingStyle(!0),t(p.touches[0].clientX),o=!1},u=p=>{p.touches.length>1||(this._hasScrollBar?(a=p.touches[0].clientX,l=p.touches[0].clientY,o=!0):c(p),window.addEventListener("touchmove",h,{passive:!1}),window.addEventListener("touchend",f))},h=p=>{if(o){const x=p.touches[0].clientX-a,M=p.touches[0].clientY-l;Math.abs(x)>Math.abs(M)?c(p):(window.removeEventListener("touchmove",h),window.removeEventListener("touchend",f))}else p.preventDefault(),t(p.touches[0].clientX)},f=()=>{this._callOnFinishChange(),this._setDraggingStyle(!1),window.removeEventListener("touchmove",h),window.removeEventListener("touchend",f)},d=this._callOnFinishChange.bind(this),_=400;let g;const m=p=>{if(Math.abs(p.deltaX)<Math.abs(p.deltaY)&&this._hasScrollBar)return;p.preventDefault();const M=this._normalizeMouseWheel(p)*this._step;this._snapClampSetValue(this.getValue()+M),this.$input.value=this.getValue(),clearTimeout(g),g=setTimeout(d,_)};this.$slider.addEventListener("mousedown",n),this.$slider.addEventListener("touchstart",u,{passive:!1}),this.$slider.addEventListener("wheel",m,{passive:!1})}_setDraggingStyle(e,t="horizontal"){this.$slider&&this.$slider.classList.toggle("active",e),document.body.classList.toggle("lil-gui-dragging",e),document.body.classList.toggle(`lil-gui-${t}`,e)}_getImplicitStep(){return this._hasMin&&this._hasMax?(this._max-this._min)/1e3:.1}_onUpdateMinMax(){!this._hasSlider&&this._hasMin&&this._hasMax&&(this._stepExplicit||this.step(this._getImplicitStep(),!1),this._initSlider(),this.updateDisplay())}_normalizeMouseWheel(e){let{deltaX:t,deltaY:n}=e;return Math.floor(e.deltaY)!==e.deltaY&&e.wheelDelta&&(t=0,n=-e.wheelDelta/120,n*=this._stepExplicit?1:10),t+-n}_arrowKeyMultiplier(e){let t=this._stepExplicit?1:10;return e.shiftKey?t*=10:e.altKey&&(t/=10),t}_snap(e){let t=0;return this._hasMin?t=this._min:this._hasMax&&(t=this._max),e-=t,e=Math.round(e/this._step)*this._step,e+=t,e=parseFloat(e.toPrecision(15)),e}_clamp(e){return e<this._min&&(e=this._min),e>this._max&&(e=this._max),e}_snapClampSetValue(e){this.setValue(this._clamp(this._snap(e)))}get _hasScrollBar(){const e=this.parent.root.$children;return e.scrollHeight>e.clientHeight}get _hasMin(){return this._min!==void 0}get _hasMax(){return this._max!==void 0}}class E1 extends mn{constructor(e,t,n,r){super(e,t,n,"option"),this.$select=document.createElement("select"),this.$select.setAttribute("aria-labelledby",this.$name.id),this.$display=document.createElement("div"),this.$display.classList.add("display"),this.$select.addEventListener("change",()=>{this.setValue(this._values[this.$select.selectedIndex]),this._callOnFinishChange()}),this.$select.addEventListener("focus",()=>{this.$display.classList.add("focus")}),this.$select.addEventListener("blur",()=>{this.$display.classList.remove("focus")}),this.$widget.appendChild(this.$select),this.$widget.appendChild(this.$display),this.$disable=this.$select,this.options(r)}options(e){return this._values=Array.isArray(e)?e:Object.values(e),this._names=Array.isArray(e)?e:Object.keys(e),this.$select.replaceChildren(),this._names.forEach(t=>{const n=document.createElement("option");n.textContent=t,this.$select.appendChild(n)}),this.updateDisplay(),this}updateDisplay(){const e=this.getValue(),t=this._values.indexOf(e);return this.$select.selectedIndex=t,this.$display.textContent=t===-1?e:this._names[t],this}}class A1 extends mn{constructor(e,t,n){super(e,t,n,"string"),this.$input=document.createElement("input"),this.$input.setAttribute("type","text"),this.$input.setAttribute("spellcheck","false"),this.$input.setAttribute("aria-labelledby",this.$name.id),this.$input.addEventListener("input",()=>{this.setValue(this.$input.value)}),this.$input.addEventListener("keydown",r=>{r.code==="Enter"&&this.$input.blur()}),this.$input.addEventListener("blur",()=>{this._callOnFinishChange()}),this.$widget.appendChild(this.$input),this.$disable=this.$input,this.updateDisplay()}updateDisplay(){return this.$input.value=this.getValue(),this}}var T1=`.lil-gui {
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
}`;function w1(i){const e=document.createElement("style");e.innerHTML=i;const t=document.querySelector("head link[rel=stylesheet], head style");t?document.head.insertBefore(e,t):document.head.appendChild(e)}let mc=!1;class bs{constructor({parent:e,autoPlace:t=e===void 0,container:n,width:r,title:s="Controls",closeFolders:o=!1,injectStyles:a=!0,touchStyles:l=!0}={}){if(this.parent=e,this.root=e?e.root:this,this.children=[],this.controllers=[],this.folders=[],this._closed=!1,this._hidden=!1,this.domElement=document.createElement("div"),this.domElement.classList.add("lil-gui"),this.$title=document.createElement("button"),this.$title.classList.add("title"),this.$title.setAttribute("aria-expanded",!0),this.$title.addEventListener("click",()=>this.openAnimated(this._closed)),this.$title.addEventListener("touchstart",()=>{},{passive:!0}),this.$children=document.createElement("div"),this.$children.classList.add("children"),this.domElement.appendChild(this.$title),this.domElement.appendChild(this.$children),this.title(s),this.parent){this.parent.children.push(this),this.parent.folders.push(this),this.parent.$children.appendChild(this.domElement);return}this.domElement.classList.add("root"),l&&this.domElement.classList.add("allow-touch-styles"),!mc&&a&&(w1(T1),mc=!0),n?n.appendChild(this.domElement):t&&(this.domElement.classList.add("autoPlace"),document.body.appendChild(this.domElement)),r&&this.domElement.style.setProperty("--width",r+"px"),this._closeFolders=o}add(e,t,n,r,s){if(Object(n)===n)return new E1(this,e,t,n);const o=e[t];switch(typeof o){case"number":return new S1(this,e,t,n,r,s);case"boolean":return new _1(this,e,t);case"string":return new A1(this,e,t);case"function":return new xo(this,e,t)}console.error(`gui.add failed
	property:`,t,`
	object:`,e,`
	value:`,o)}addColor(e,t,n=1){return new b1(this,e,t,n)}addFolder(e){const t=new bs({parent:this,title:e});return this.root._closeFolders&&t.close(),t}load(e,t=!0){return e.controllers&&this.controllers.forEach(n=>{n instanceof xo||n._name in e.controllers&&n.load(e.controllers[n._name])}),t&&e.folders&&this.folders.forEach(n=>{n._title in e.folders&&n.load(e.folders[n._title])}),this}save(e=!0){const t={controllers:{},folders:{}};return this.controllers.forEach(n=>{if(!(n instanceof xo)){if(n._name in t.controllers)throw new Error(`Cannot save GUI with duplicate property "${n._name}"`);t.controllers[n._name]=n.save()}}),e&&this.folders.forEach(n=>{if(n._title in t.folders)throw new Error(`Cannot save GUI with duplicate folder "${n._title}"`);t.folders[n._title]=n.save()}),t}open(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),this.domElement.classList.toggle("closed",this._closed),this}close(){return this.open(!1)}_setClosed(e){this._closed!==e&&(this._closed=e,this._callOnOpenClose(this))}show(e=!0){return this._hidden=!e,this.domElement.style.display=this._hidden?"none":"",this}hide(){return this.show(!1)}openAnimated(e=!0){return this._setClosed(!e),this.$title.setAttribute("aria-expanded",!this._closed),requestAnimationFrame(()=>{const t=this.$children.clientHeight;this.$children.style.height=t+"px",this.domElement.classList.add("transition");const n=s=>{s.target===this.$children&&(this.$children.style.height="",this.domElement.classList.remove("transition"),this.$children.removeEventListener("transitionend",n))};this.$children.addEventListener("transitionend",n);const r=e?this.$children.scrollHeight:0;this.domElement.classList.toggle("closed",!e),requestAnimationFrame(()=>{this.$children.style.height=r+"px"})}),this}title(e){return this._title=e,this.$title.textContent=e,this}reset(e=!0){return(e?this.controllersRecursive():this.controllers).forEach(n=>n.reset()),this}onChange(e){return this._onChange=e,this}_callOnChange(e){this.parent&&this.parent._callOnChange(e),this._onChange!==void 0&&this._onChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onFinishChange(e){return this._onFinishChange=e,this}_callOnFinishChange(e){this.parent&&this.parent._callOnFinishChange(e),this._onFinishChange!==void 0&&this._onFinishChange.call(this,{object:e.object,property:e.property,value:e.getValue(),controller:e})}onOpenClose(e){return this._onOpenClose=e,this}_callOnOpenClose(e){this.parent&&this.parent._callOnOpenClose(e),this._onOpenClose!==void 0&&this._onOpenClose.call(this,e)}destroy(){this.parent&&(this.parent.children.splice(this.parent.children.indexOf(this),1),this.parent.folders.splice(this.parent.folders.indexOf(this),1)),this.domElement.parentElement&&this.domElement.parentElement.removeChild(this.domElement),Array.from(this.children).forEach(e=>e.destroy())}controllersRecursive(){let e=Array.from(this.controllers);return this.folders.forEach(t=>{e=e.concat(t.controllersRecursive())}),e}foldersRecursive(){let e=Array.from(this.folders);return this.folders.forEach(t=>{e=e.concat(t.foldersRecursive())}),e}}function C1(i,e,t,n,r,s){const o=new i1(i,e);o.enableDamping=!0,o.dampingFactor=.1,o.minDistance=.12,o.maxDistance=120,o.maxPolarAngle=Math.PI-.01;const a=A=>document.getElementById(A),l={view:"general"},c=new bs({title:"Capas",width:205}),u={cubiertas:"Cubiertas",cielos_rasos:"Cielos rasos",aberturas:"Puertas y rejas",vegetacion:"Vegetación",muros:"Muros",estructura:"Estructura",pisos:"Pisos",escaleras:"Escaleras",cerramientos:"Cerramientos",terreno:"Terreno y calle"},h=()=>window.dispatchEvent(new Event("layers"));let f,d;for(const[A,R]of Object.entries(u)){const y=c.add(t[A],"visible").name(R).onChange(h);A==="cubiertas"&&(f=y),A==="cielos_rasos"&&(d=y)}const _=c.add(t.instalaciones,"visible").name("Instalaciones").onChange(h),g=c.addFolder("Moderno");for(const[A,R]of Object.entries({mobiliario:"Mobiliario",electrodomesticos:"Electrodomésticos",anclajes:"Guías del patio"}))g.add(t[A],"visible").name(R).listen().onChange(h);g.add(s,"bath").name("Baño privado").listen().onChange(h),g.add(s,"piso",["120 × 120","120 × 240"]).name("Piso · cm").onChange(h);for(const[A,R]of[["ambiental","Luz ambiental"],["tareas","Luz de trabajo"],["atardecer","Atardecer"]])g.add(s,A).name(R).listen().onChange(h);g.add({frontal(){t.anclajes.visible=!0,g.controllers.forEach(A=>A.updateDisplay()),b("frontal")}},"frontal").name("Vista desde P-07");const m=()=>{_.show(document.body.dataset.scene==="actual"),g.show(document.body.dataset.scene==="moderno")};window.addEventListener("layers",m),m(),c.close();const p=new bs({container:a("views"),title:"Cámaras"}),x={"Vista general":"general",Planta:"planta","Acceso desde la calle":"acceso","P-07 · Hacia el patio":"frontal"};for(const A of n)x[A.id+" · "+A.name]=A.id;const M=p.add(l,"view",x).name("Cámara").onChange(b);M.domElement.querySelector("select").setAttribute("aria-label","Cámara");let v=null;function b(A){l.view=A,M.updateDisplay();const R=A==="planta";R&&v===null&&(v=[t.cubiertas.visible,t.cielos_rasos.visible]),R?(f.setValue(!1),d.setValue(!1)):v!==null&&(f.setValue(v[0]),d.setValue(v[1]),v=null),a("home").classList.toggle("active",A==="general"),a("plan").classList.toggle("active",R),o.enableDamping=!1,o.update();const y=A==="acceso"?{eye:[4.8,1.35,Math.max(8.6,14/i.aspect)],target:[4.8,1.18,0],fov:55}:A==="frontal"?{eye:[10.1,1.75,-9.61],target:[10.1,1.45,-14],fov:62}:n.find(S=>S.id===A);if(y)i.near=.025,i.far=200,i.fov=document.body.dataset.scene==="moderno"?Math.min(86,y.fov+10):y.fov,i.position.fromArray(y.eye),o.target.fromArray(y.target);else{const S=r.getSize(new D);r.getCenter(o.target),i.fov=R?12:42;const C=Math.max(S.x/i.aspect,S.z)/2/Math.tan(i.fov*Math.PI/360),I=R?new D(0,1,1e-4):new D(-.52,.86,1);i.position.copy(o.target).addScaledVector(I.normalize(),C*(R?1.34:1.55)),o.maxDistance=Math.max(120,C*2),i.near=R?.2:.05,i.far=o.maxDistance+S.length()*2}i.updateProjectionMatrix(),o.update(),o.enableDamping=!0,h()}function E(A){const R=n.findIndex(S=>S.id===l.view),y=R===-1&&A<0?0:R;b(n[(y+A+n.length)%n.length].id)}return a("home").onclick=()=>b("general"),a("plan").onclick=()=>b("planta"),a("reset").onclick=()=>b(l.view),a("prev").onclick=()=>E(-1),a("next").onclick=()=>E(1),window.addEventListener("keydown",A=>{!o.enabled||document.querySelector("dialog[open]")||A.target.matches("select,input")||A.metaKey||A.ctrlKey||A.altKey||(A.key==="ArrowRight"&&E(1),A.key==="ArrowLeft"&&E(-1),A.key==="Home"&&b("general"),A.key.toLowerCase()==="r"&&b(l.view))}),o.enabled=!1,{orbit:o,start(){o.enabled=!0,b(l.view)},stop(){v!==null&&(f.setValue(v[0]),d.setValue(v[1]),v=null),o.enabled=!1,c.close()},resize(){l.view.startsWith("CAM-")||b(l.view)}}}function _c(i,e=!0){const t={};function n(f,d,_,g,m=[],p){t[f]={id:f,name:d,pos:_,look:g,images:m,feature:p,edges:{}}}function r(f,d,_,g,...m){t[f].edges[d]={to:_,door:g,via:m},t[_].edges.s={to:f,door:g,via:[...m].reverse()}}const s=["fachada-A"],o=["porche-interior"],a=["corredor"],l=["principal-suite","principal-armario"],c=["cocina-trabajo","cocina-comedor"];n("street","Fachada",[2.2,.69,-6.6],[3.9,1.24,0],s,"day"),n("steps","Entrada",i?[2.2,1.012,-1.734]:[2.2,1.19,-1.37],[2.2,1.24,.4],s),n("porch","Porche",i?[.604,1.57,.79]:[2.05,1.57,.79],i?[6.57,1.37,.927]:[2.05,1.48,2.6],o,"day");const u=i?["patio-jardin"]:[];return n("gallery","Corredor",i?[-.378,1.47,1.115]:[-.51,1.57,1.16],i?[-.881,1.172,5.895]:[-.7,1.36,5.67],a,"day"),n("hammocks","Lateral izquierdo",[-.5,1.57,4.42],[-1.08,1.14,6.6],a),n("garden","Jardín lateral",i?[.985,1.503,8.062]:[-.48,1.57,8.05],i?[2.805,1.202,14.439]:[4.85,1.3,13.5],u,"tree"),n("porchEnd","Fondo del porche",[6.23,1.57,.76],i&&e?[1,1.37,.75]:[9.1,1.37,.75],o),n("living","Sala",[2.05,1.58,3.19],i?[1.254,1.088,5.043]:[1.3,1.28,6.4],[],"day"),n("livingEnd","Fondo de la sala",[2.63,1.58,6.34],[4.82,1.38,6.34]),n("hall","Distribuidor",[4.66,1.58,6.34],[7.7,1.48,6.34]),n("spare","Espacio sin uso",[4.84,1.58,3.87],[4.65,1.24,1.5]),n("common","Baño común",[4.66,1.73,7.94],[5.1,1.46,9.6]),n("passage","Pasillo",[6.75,1.73,6.34],[10,1.53,6.34]),n("guest","Huéspedes",i?[6.806,1.605,7.776]:[6.83,1.73,7.29],i?[7.966,1.221,8.521]:[8.36,1.12,8.53],["huespedes"],"day"),n("guestWindow","Ventana de huéspedes",[6.89,1.73,8.94],[7.65,1.59,9.63],["huespedes"],"shade"),n("master","Dormitorio principal",[6.75,1.73,4.74],i?[7.905,1.241,3.034]:[8.22,1.07,3.32],l,"tv"),n("closet","Armario",[6.76,1.73,2.14],i?[7.892,1.27,5.38]:[7.98,1.39,5.38],[...l].reverse(),"day"),n("kitchen","Cocina",[9.98,1.73,6.33],i?[11.316,1.406,3.22]:[11.44,1.25,4.12],c,"appliances"),n("counter","Zona de trabajo",[9.98,1.73,4.12],i?[11.82,1.45,3.36]:[11.49,1.33,2.42],c,"task"),n("dining","Comedor",i?[9.901,1.607,6.758]:[10.01,1.73,7.29],i?[10.985,1.253,8.367]:[11.27,1,7.91],[...c].reverse(),"day"),n("backDoor","Salida de cocina",[10.1,1.73,8.66],[10.1,1.42,11],[...c].reverse()),n("patio","Patio posterior",[10.1,1.58,10.55],i?[5.618,1.407,14.34]:[7.4,1.79,15],u,"tree"),n("tree","Mamón",i?[5.92,1.58,Vn]:[6.89,1.58,11.77],i?[ji[0],2.08,ji[1]]:[5.2,2.69,13.5],u,"tree"),n("terrace","Escalera exterior",[11.94,1.58,12.9],[14.25,1.12,12.9]),n("upper","Terraza alta",[14.98,2.43,12.9],[7.8,1.52,10],[],"day"),n("road","Calle lateral",[-5.2,.36,-4.38],[-6.45,.78,6],s,"day"),r("street","a","road",null,[-2,.46,-5.3]),r("street","w","steps",null,[2.2,.66,-2.03]),r("steps","w","porch","P-10",[2.2,1.58,-.38],[2.2,1.58,.36]),r("porch","a","gallery",null,[-.51,1.57,.79]),r("gallery","w","hammocks"),r("hammocks","w","garden",null,...i?[[-.434,1.54,7.137]]:[]),r("porch","d","porchEnd"),r("porch","w","living","P-01",...i?[[2.05,1.57,.79]]:[]),r("living","w","livingEnd"),r("livingEnd","w","hall"),r("hall","a","common","P-03",[4.66,1.58,6.73],[4.66,1.73,7.08]),r("hall","d","spare"),r("hall","w","passage",null,[5.81,1.58,6.34],[6.14,1.73,6.34]),r("passage","a","guest","P-05"),r("guest","w","guestWindow"),r("passage","d","master","P-04"),r("master","w","closet"),r("passage","w","kitchen"),r("kitchen","d","counter"),r("kitchen","w","dining"),r("dining","w","backDoor"),r("backDoor","w","patio","P-07",[10.1,1.73,9.43],[10.1,1.58,9.82]),r("patio","a","tree",null,...i?[[10.1,1.58,Vn]]:[]),r("patio","d","terrace"),r("terrace","w","upper",null,[12.99,1.58,12.9],[14.35,2.43,12.9]),i&&(n("outdoor","Comedor exterior",[3.742,1.562,12.212],[yr[0]-.319,1.121,yr[1]],u,"day"),n("grill","Parrillera",[.36,1.529,13.519],[.36,1.475,16.451],u,"grill"),n("basket","Sillón colgante",[7.555,1.491,12.261],[ki[0],1.17,ki[1]],u,"day"),n("stones","Sendero del jardín",[Hn,1.528,Vn],[2.783,1.224,14.883],u,"day"),n("porchGarden","Jardín del porche",[-.462,1.487,.86],[-2.342,.834,1.548],a,"day"),r("gallery","a","porchGarden"),r("garden","w","stones",null,[Hn,1.539,9.386]),r("stones","w","grill"),r("patio","w","basket",null,[10.1,1.58,Vn],[ki[0],1.58,Vn]),r("tree","a","outdoor",null,[3.742,1.58,Vn]),n("cookout","Cocina exterior",[1.118,1.56,14.717],[.541,1.266,16.381],u,"grill"),r("outdoor","a","cookout",null,[1.118,1.58,12.585])),i&&e?(n("bathEntry","Acceso al baño",[8.43,1.618,2.311],[8.57,1.372,.23],["bano-privado"]),n("suite","Baño privado",[8.43,1.55,1.417],[8.715,1.316,.21],["bano-privado"],"task"),r("closet","d","bathEntry"),r("bathEntry","w","suite","P-11")):(n("frontYard","Patio frontal",[9.82,1.57,.83],[7.05,1.28,.74],o),r("porchEnd","w","frontYard")),[["steps","street"],["porch","gallery"],["living","garden"],["passage","common"],["master",t.suite?"suite":"closet"],["guest","guestWindow"],["kitchen","counter"],["dining",t.outdoor?"outdoor":"backDoor"],["patio",t.grill?"grill":"upper"]].forEach(([f,d],_)=>{t[f].shortcut=String(_+1),t[d].shortcut="Shift+"+(_+1)}),t}function R1({key:i,code:e,shiftKey:t}){var r;const n=((r=/^Digit([1-9])$/.exec(e))==null?void 0:r[1])??i;return/^[1-9]$/.test(n)?t?"Shift+"+n:n:null}const us={"patio-jardin":"Patio y jardín · referencia","fachada-A":"Fachada con rampa","porche-interior":"Interior del porche",corredor:"Corredor y hamacas","principal-suite":"Dormitorio principal","principal-armario":"Armario del dormitorio","bano-privado":"Baño privado",huespedes:"Dormitorio de huéspedes","cocina-trabajo":"Cocina · zona de trabajo","cocina-comedor":"Cocina · comedor de cuatro plazas"},gc={"P-01":"sala","P-03":"baño común","P-04":"principal","P-05":"huéspedes","P-07":"patio","P-10":"entrada","P-11":"baño privado"};function P1(i,e,t=!0){if(!t)return e<1?82:i==="street"?60:70;if(["garden","gallery","stones"].includes(i))return ga(72+Math.max(0,1.6-e)*20);const n=["suite","guest","master","dining","steps","bathEntry"].includes(i);return ga((i==="street"?69:n?82:77)+Math.max(0,1.5-e)*13)}function ga(i){return Math.min(86,Math.max(32,i))}function I1(i,e){const t=i.slice(1).map((r,s)=>Math.hypot(...r.map((o,a)=>o-i[s][a])));let n=e*t.reduce((r,s)=>r+s,0);for(let r=0;r<t.length;r++){if(n<=t[r])return i[r].map((s,o)=>s+(i[r+1][o]-s)*n/t[r]);n-=t[r]}return i.at(-1)}const Ue=i=>document.getElementById(i),Mo=i=>[...document.querySelectorAll(i)],hs=gr.clamp,Au=i=>"./renders/"+i+".png",vc={a:"Izquierda",s:"Volver",w:"Avanzar",d:"Derecha"};function D1(i){const e=Ue("gallery"),t=Ue("picture-list"),n=Object.keys(us);for(const a of n)t.add(new Option(us[a],a));let r=[],s=0;function o(a){s=(a+r.length)%r.length;const l=r[s];t.value=l,Ue("picture").src=Au(l),Ue("picture").alt=us[l],Ue("caption").textContent=us[l]+" · "+(s+1)+" / "+r.length}Ue("render").onclick=()=>{const{images:a,name:l}=i();r=[...a,...n.filter(c=>!a.includes(c))],Ue("missing").hidden=a.length>0,Ue("missing").textContent=l+" todavía no tiene un render aprobado. Puedes consultar los otros espacios.",Ue("picture-title").textContent=a.length?"Diseño · "+l:"Galería del proyecto",o(0),e.showModal()},t.onchange=()=>o(r.indexOf(t.value)),Ue("earlier").onclick=()=>o(s-1),Ue("later").onclick=()=>o(s+1),e.addEventListener("keydown",a=>{a.target!==t&&(a.key==="ArrowLeft"&&o(s-1),a.key==="ArrowRight"&&o(s+1))}),e.onclose=()=>Ue("picture").removeAttribute("src")}function L1({camera:i,canvas:e,options:t,doors:n,layers:r,navigation:s,invalidate:o}){let a=!0,l=_c(!0,t.bath),c="street",u=null,h=0,f=0,d=70,_=!1,g=!0;const m=()=>l[c],p=()=>Ue("reduce").checked;Ue("reduce").checked=window.matchMedia("(prefers-reduced-motion: reduce)").matches;const x=W=>{Ue("announcement").textContent=W};function M(W){const[K,re,de]=W.pos,[H,q,le]=W.look;return[Math.atan2(H-K,le-de),Math.atan2(q-re,Math.hypot(H-K,le-de))]}function v(){f=hs(f,-1.42,1.42),i.rotation.set(f,-h,0,"YXZ"),i.near=.02,i.far=245,i.fov=d,i.updateProjectionMatrix(),i.updateMatrixWorld(),o()}function b(W){u&&(u.zoomed=!0),_=!0,d=ga(d+W),v()}function E(W){return P1(W,i.aspect,a)}function A([W,K,re]){i.position.set(W,K,-re)}function R(){const W=m();[h,f]=M(W),_=!1,d=E(c),v()}function y(W){u=null,c=W,A(m().pos),R(),G(),x("Estás en "+m().name)}function S(W){if(!g||u)return;const K=m().edges[W];if(!K)return;const re=K.door&&!n.isOpen(K.door)?.4:0;if(K.door&&n.set(K.door,!0),K.to==="bathEntry"&&n.set("P-11",!0),p())return n.tick(1,!0),y(K.to);_=!1;const de=l[K.to],H=[m().pos,...K.via,de.pos],q=H.slice(1).reduce((L,De,pe)=>L+Math.hypot(...De.map((Ee,Me)=>Ee-H[pe][Me])),0),[le,xe]=M(de),Se=Math.atan2(de.pos[0]-m().pos[0],de.pos[2]-m().pos[2]),ke=(L,De)=>Math.atan2(Math.sin(L-De),Math.cos(L-De)),nt=W==="s"?0:ke(Se,h);u={points:H,to:K.to,elapsed:-re,duration:hs(q/1.75,.83,2.85),yaw:h,pitch:f,turn:nt,dy:ke(le,h+nt),dp:xe-f,manual:!1,fov:d},Ue("travel").querySelector("span").textContent=de.name,Ue("travel").querySelector("progress").value=0,G(),x("Hacia "+de.name)}function C(W){if(!u)return;const K=u;K.elapsed+=W;const re=hs(K.elapsed/K.duration,0,1),de=re*re*(3-2*re);A(I1(K.points,de)),K.manual||(h=K.yaw+K.turn*gr.smoothstep(re,0,.42)+K.dy*gr.smoothstep(re,.43,1),f=K.pitch+K.dp*de),K.zoomed||(d=gr.lerp(K.fov,E(K.to),de)),Ue("travel").querySelector("progress").value=re,v(),re>=1&&(c=K.to,u=null,G(),x("Estás en "+m().name))}function I(W,K){u&&(u.manual=!0),h+=W,f+=K,v()}const U=()=>window.dispatchEvent(new Event("layers"));function z(W){n.set(W,!n.isOpen(W)),x("Puerta de "+gc[W]+(n.isOpen(W)?" abierta":" cerrada")),j()}function F(){const W={day:[t,"atardecer","Atardecer","Volver al día"],task:[t,"tareas","Encender luz","Apagar luz"],appliances:[r.electrodomesticos,"visible","Ver equipos","Ocultar equipos"],tv:[t,"tv","Encender TV","Apagar TV"],shade:[t,"shade","Bajar persiana","Subir persiana"],grill:[t,"grill","Encender parrillera","Apagar parrillera"],tree:[r.anclajes,"visible","Mostrar guías","Ocultar guías"]},K=m().feature;return!a&&K!=="day"?W.day:W[K]}function O(){return Object.values(m().edges).map(W=>W.door).filter(Boolean)}function j(){const W=Ue("actions"),K=W.contains(document.activeElement)?document.activeElement.dataset.control:null;W.replaceChildren();const re=(H,q,le)=>{const xe=document.createElement("button");xe.dataset.control=H,xe.textContent=q,xe.onclick=le,W.append(xe),K===H&&xe.focus({preventScroll:!0})};if(r.aberturas.visible)for(const H of O())re(H,(n.isOpen(H)?"Cerrar · ":"Abrir · ")+gc[H],()=>z(H));const de=F();if(de){const[H,q,le,xe]=de;re(q,H[q]?xe:le,()=>{H[q]=!H[q],U(),j(),x(H[q]?le:xe)})}}function G(){const W=m();Ue("location").textContent=W.name,Ue("places").setAttribute("aria-label","Elegir destino. Ahora en "+W.name),Ue("travel").hidden=!u,Ue("directions").hidden=Ue("actions").hidden=!!u,Ue("center").disabled=!!u;for(const re of Mo("[data-step]")){const de=re.dataset.step,H=W.edges[de];if(re.hidden=!H,!H)continue;const q=l[H.to].name;re.querySelector("span").textContent=q,re.setAttribute("aria-label",vc[de]+" · "+q)}const K=W.images[0];Ue("thumb").hidden=!K,K&&(Ue("thumb").src=Au(K)),Ue("render").querySelector("span").textContent=K?"Ver render":"Galería",j()}for(const W of Mo("[data-step]"))W.onclick=()=>S(W.dataset.step);for(const W of Mo("[data-close]"))W.onclick=()=>W.closest("dialog").close();Ue("skip").onclick=()=>{u&&(n.tick(1,!0),y(u.to))},Ue("places").onclick=()=>{const W=Ue("destinations");W.replaceChildren();for(const K of Object.values(l)){const re=document.createElement("button");if(re.textContent=K.name,K.shortcut){const de=document.createElement("kbd");de.textContent=K.shortcut.replace("Shift+","⇧ "),de.setAttribute("aria-hidden","true"),re.setAttribute("aria-keyshortcuts",K.shortcut),re.append(de)}K===m()&&re.setAttribute("aria-current","location"),re.onclick=()=>{Ue("map").close(),y(K.id)},W.append(re)}Ue("map").showModal()},Ue("help").onclick=()=>{Ue("annex").checked=t.bath,Ue("evening").checked=t.atardecer,Ue("suite-control").hidden=!a,Ue("guide").showModal()},Ue("annex").onchange=()=>{t.bath=Ue("annex").checked,U()},Ue("evening").onchange=()=>{t.atardecer=Ue("evening").checked,U(),j()},Ue("reduce").onchange=()=>{u&&p()&&y(u.to)},Ue("center").onclick=()=>{u||R()},Ue("zoom-in").onclick=()=>b(-7),Ue("zoom-out").onclick=()=>b(7),Ue("switch").onclick=()=>{g=!g,document.body.classList.toggle("overview",!g),Ue("switch").querySelector("span").textContent=g?"Maqueta":"Recorrido",g?(s.stop(),y(c)):(u=null,s.start())},D1(m);const Q=new Map;let te=0;const ae=()=>{const[W,K]=Q.values();return Math.hypot(W.x-K.x,W.y-K.y)};e.addEventListener("pointerdown",W=>{!g||W.button!==0||(e.setPointerCapture(W.pointerId),Q.set(W.pointerId,{x:W.clientX,y:W.clientY}),te=Q.size>1?100:0)}),e.addEventListener("pointermove",W=>{const K=Q.get(W.pointerId);if(!K||!g)return;const re=Q.size===2?ae():0,de=W.clientX-K.x,H=W.clientY-K.y;te+=Math.hypot(de,H),K.x=W.clientX,K.y=W.clientY,re?b((re-ae())*.16):Q.size===1&&I(-de*d*61e-6,H*d*61e-6)}),e.addEventListener("pointerup",W=>{var H,q;if(!Q.delete(W.pointerId)||u||!g||te>7)return;const K=new sf;K.setFromCamera(new ce(2*W.clientX/innerWidth-1,1-2*W.clientY/innerHeight),i);const re=[];for(const le of Object.values(r))le.traverseVisible(xe=>{xe.isMesh&&re.push(xe)});const de=(H=K.intersectObjects(re,!1)[0])==null?void 0:H.object;if(de!=null&&de.userData.door&&O().includes(de.userData.door))z(de.userData.door);else if(["Televisor","V-06","Equipos","Brasas"].includes(de==null?void 0:de.name)){const le={Televisor:"tv","V-06":"shade",Equipos:"visible",Brasas:"grill"}[de.name];(q=Ue("actions").querySelector('[data-control="'+le+'"]'))==null||q.click()}});for(const W of["pointercancel","lostpointercapture"])e.addEventListener(W,K=>Q.delete(K.pointerId));return e.addEventListener("wheel",W=>{g&&(W.preventDefault(),b(hs(W.deltaY*.045,-9,9)))},{passive:!1}),window.addEventListener("keydown",W=>{var de,H;if(!g||W.defaultPrevented||W.isComposing||W.ctrlKey||W.altKey||W.metaKey||document.querySelector("dialog[open]:not(#map)")||W.target.isContentEditable||(H=(de=W.target).matches)!=null&&H.call(de,"select,input,textarea"))return;const K=R1(W);if(K){if(W.repeat)return;const q=Object.values(l).find(le=>le.shortcut===K);if(!q)return;W.preventDefault(),Ue("map").open&&Ue("map").close(),y(q.id);return}if(Ue("map").open)return;const re=W.key.toLowerCase();if(Object.hasOwn(vc,re))W.repeat||S(re);else if(re==="arrowleft")I(-.1,0);else if(re==="arrowright")I(.1,0);else if(re==="arrowup")I(0,.09);else if(re==="arrowdown")I(0,-.09);else if(re==="+"||re==="=")b(-5);else if(re==="-")b(5);else if(re==="r"&&!u)R();else if(re==="home")y("street");else return;W.preventDefault()}),y(c),{active:()=>g,tick:C,reduced:p,resize(){!u&&!_&&(d=E(c)),v()},changeMode(W,K){const re=a!==W;a=W;const de=_c(a,K);for(;!de[c];)c=l[c].edges.s.to;l=de,g&&(u||m().pos.some((H,q)=>Math.abs(H-[i.position.x,i.position.y,-i.position.z][q])>.001)?y(c):(re&&!_&&(d=E(c),v()),G()))}}}const Jt=new qc,di=new Ft(55,1,.025,250),In=new G_({canvas:document.querySelector("canvas"),antialias:!0}),_i=Xn.terreno_y_exterior,U1=Xn.niveles[0],N1=Kg(Xn.materiales,_i.terreno,Math.min(4,In.capabilities.getMaxAnisotropy())),Zt={},Tu=new Dn,Wn=vg(gu),F1=Vg(Jt,In),O1=Hg(Jt,Wn),Vt={atardecer:!1,ambiental:!0,tareas:!0,piso:"120 × 120",bath:!0,tv:!1,shade:!0},ja=Qg(),xc=new Set;let Ya="moderno",va,Xi=!0,pn;function wu(i,e,t){if(!Zt[i]){const r=new Ht;r.name=i,r.visible=i!=="anclajes",Jt.add(r),Zt[i]=r}const n=new Map;for(const{id:r,mat:s,xyz:o,leaf:a,normals:l}of e){if(t==="actual"&&i==="muros"&&r==="REJ-C")continue;const c=s==="MAT-017"&&(o[5]-o[2])*(o[6]-o[0])-(o[3]-o[0])*(o[8]-o[2])<0,u=[r,s,c,a].join("/");n.has(u)||n.set(u,{id:r,mat:s,reverse:c,leaf:a,positions:[],smooth:[]});const h=n.get(u);l&&h.smooth.push([h.positions.length,l]),h.positions.push(...o)}for(const{id:r,mat:s,reverse:o,leaf:a,positions:l,smooth:c}of n.values()){const u=new St;u.setAttribute("position",new qe(l,3)),u.computeVertexNormals(),$g(u);for(const[_,g]of c)u.attributes.normal.array.set(g,_);const h=i==="terreno"&&s in _i.terreno.pesos_actual,f=Wn[s]??N1(s,t==="actual",h,o);i==="vegetacion"&&t==="actual"&&(f.side=It);const d=new ct(u,f);d.castShadow=i!=="terreno"&&!f.transparent&&!f.transmission,d.receiveShadow=!0,d.name=r,d.userData={mat:s,mode:t==="actual"?"actual":"moderno",variant:t},a&&ja.register(d,a),Zt[i].add(d)}}function Cu(i){if(xc.has(i))return;const e=i==="actual"?{...Mu(Xn),aberturas:qg(U1,Xn.materiales),cielos_rasos:Wg(Xn),vegetacion:Xg(_i)}:zg(Xn,gu,i==="suite");if(i==="actual"){e.instalaciones=[];for(const t of _i.instalaciones){const n=Ke(e.instalaciones,t.id);for(let r=1;r<t.recorrido_xyz.length;r++)n.rod(t.material,t.recorrido_xyz[r-1],t.recorrido_xyz[r],t.diametro)}}for(const[t,n]of Object.entries(e))wu(t,n,i);xc.add(i)}Cu("suite");wu("instalaciones",[],"actual");for(const i of["pisos","muros","cubiertas"])Tu.expandByObject(Zt[i]);const Mc=new Dn().setFromObject(Jt),z1=Jg(Jt,In,Mc.getCenter(new D),Mc.getSize(new D).length()),yc=e1(Jt),Ru=Su({..._i,vegetacion:wc(_i.vegetacion)},!0);let dr;Jt.add(Ru);const Pu=Wn.negro.clone();Pu.emissive.setHex(5414337);function B1(){const i=Ya==="moderno",e=i?Vt.bath?"suite":"paso":"actual",t=va!==e;va=e,Cu(e);for(const n of Object.values(Zt))for(const r of n.children)r.visible=r.userData.variant===e,r.visible&&(r.name==="Televisor"&&(r.material=Vt.tv?Pu:Wn.negro),r.name==="V-06"&&r.userData.mat==="visillo"&&(r.visible=Vt.shade));!i&&!dr&&(dr=Su(_i),Jt.add(dr)),Ru.visible=i&&Zt.vegetacion.visible,dr&&(dr.visible=!i&&Zt.vegetacion.visible),yc.group.visible=Zt.terreno.visible,yc.update(Vt.atardecer),Wn.porcelana.map.repeat.y=1/(Vt.piso==="120 × 240"?2.4:1.2),Wn.carbon.emissive.setHex(Vt.grill?16731656:0),Wn.luz.emissiveIntensity=Vt.ambiental?1.2:0,Wn.tarea.emissiveIntensity=Vt.tareas?1.1:0,z1(i,Vt),F1(i,Vt,Zt),t&&(pn==null||pn.changeMode(i,Vt.bath)),Xi=!0}function Iu(i){Ya=i,document.body.dataset.scene=i;for(const e of document.querySelectorAll("[data-mode]"))e.tagName==="BUTTON"&&e.setAttribute("aria-pressed",String(e.dataset.mode===i));window.dispatchEvent(new Event("layers"))}for(const i of document.querySelectorAll("button[data-mode]"))i.onclick=()=>Iu(i.dataset.mode);window.addEventListener("layers",B1);Iu(Ya);function Du(){In.setPixelRatio(Math.min(devicePixelRatio,2)),In.setSize(innerWidth,innerHeight,!1),di.aspect=innerWidth/innerHeight,di.updateProjectionMatrix(),Xi=!0}Du();const Ps=C1(di,In.domElement,Zt,pg(Xn),Tu,Vt),Lu=()=>{Xi=!0};pn=L1({camera:di,canvas:In.domElement,options:Vt,doors:ja,layers:Zt,navigation:Ps,invalidate:Lu});window.addEventListener("resize",()=>{Du(),pn.active()?pn.resize():Ps.resize()});Ps.orbit.addEventListener("change",Lu);let bc=0;In.setAnimationLoop(i=>{const e=Math.min(.08,Math.max(0,(i-bc)/1e3));bc=i,ja.tick(e,pn.reduced())&&(Xi=!0),pn.active()?pn.tick(e):Ps.orbit.update(),Xi&&(Jt.fog.near=pn.active()?24:Math.max(24,di.position.length()+12),Jt.fog.far=Jt.fog.near+116,O1(di,va==="suite"&&Zt.mobiliario.visible),In.render(Jt,di),Xi=!1)});
