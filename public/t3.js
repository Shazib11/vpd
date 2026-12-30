(()=>{var zd=0,Mh=1,Vd=2;var js=1,Gd=2,Wr=3,Fs=0,bn=1,bi=2,Zi=0,Os=1,Ba=2,bh=3,wh=4,Hd=5;var Qs=100,Wd=101,$d=102,Xd=103,qd=104,Yd=200,Zd=201,Jd=202,Kd=203,Sh=204,Th=205,jd=206,Qd=207,tf=208,ef=209,nf=210,sf=211,rf=212,af=213,of=214,qo=0,Yo=1,Zo=2,Pr=3,Jo=4,Ko=5,jo=6,Qo=7,Ah=0,lf=1,cf=2,Ji=0,Eh=1,Ch=2,Rh=3,Ih=4,Ph=5,Lh=6,za=7;var Dh=300,xs=301,ks=302,tr=303,Va=304,Lr=1e3,Vi=1001,tl=1002,He=1003,bl=1004;var Nh=1005;var hn=1006,hf=1007;var er=1008;var Qn=1009,Uh=1010,Fh=1011,$r=1012,wl=1013,hi=1014,$n=1015,Xn=1016,Sl=1017,Tl=1018,nr=1020,Oh=35902,kh=35899,Bh=1021,zh=1022,Di=1023,Hi=1026,Ki=1027,Al=1028,El=1029,Bs=1030,Cl=1031;var Rl=1033,Ga=33776,Ha=33777,Wa=33778,$a=33779,Il=35840,Pl=35841,Ll=35842,Dl=35843,Nl=36196,Ul=37492,Fl=37496,Ol=37488,kl=37489,Xa=37490,Bl=37491,zl=37808,Vl=37809,Gl=37810,Hl=37811,Wl=37812,$l=37813,Xl=37814,ql=37815,Yl=37816,Zl=37817,Jl=37818,Kl=37819,jl=37820,Ql=37821,tc=36492,ec=36494,nc=36495,ic=36283,sc=36284,qa=36285,rc=36286;var _a=2300,el=2301,Wo=2302,fh=2303,ph=2400,mh=2401,gh=2402;var uf=3200;var ac=0,df=1,_s="",nn="srgb",va="srgb-linear",ya="linear",Oe="srgb";var $o=7680;var ff=519,pf=512,mf=513,gf=514,Vh=515,xf=516,_f=517,Gh=518,Hh=519,vf=35044;var Wh="300 es",_i=2e3,Dr=2001;function gm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var xm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xm.Float16Array=Float16Array);function _m(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yf(){let i=Nr("canvas");return i.style.display="block",i}var cd={},Ur=null;function $h(...i){let t="THREE."+i.shift();Ur?Ur("log",t,...i):console.log(t,...i)}function Mf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function he(...i){i=Mf(i);let t="THREE."+i.shift();if(Ur)Ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=Mf(i);let t="THREE."+i.shift();if(Ur)Ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Gi(...i){let t=i.join(" ");t in cd||(cd[t]=!0,he(...i))}function bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wf={[qo]:qo,[Zo]:jo,[Jo]:Jo,[Pr]:Ko,[Yo]:Yo,[jo]:Zo,[Qo]:Qo,[Ko]:Pr},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,nl=180/Math.PI;function Ya(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function vm(i,t){return(i%t+t)%t}function Wc(i,t,e){return(1-e)*i+e*t}function oc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ym(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Mm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Xh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var de=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],_=r[a+2],p=r[a+3];if(d!==p||l!==u||h!==f||c!==_){let m=l*u+h*f+c*_+d*p;m<0&&(u=-u,f=-f,_=-_,p=-p,m=-m);let g=1-o;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);g=Math.sin(g*M)/E,o=Math.sin(o*M)/E,l=l*g+u*o,h=h*g+f*o,c=c*g+_*o,d=d*g+p*o}else{l=l*g+u*o,h=h*g+f*o,c=c*g+_*o,d=d*g+p*o;let M=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=M,h*=M,c*=M,d*=M}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[a],u=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+c*d+l*f-h*u,t[e+1]=l*_+c*u+h*d-o*f,t[e+2]=h*_+c*f+o*u-l*d,t[e+3]=c*_-o*d-l*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=u*c*d+h*f*_,this._y=h*f*d-u*c*_,this._z=h*c*_+u*f*d,this._w=h*c*d-u*f*_;break;case"YXZ":this._x=u*c*d+h*f*_,this._y=h*f*d-u*c*_,this._z=h*c*_-u*f*d,this._w=h*c*d+u*f*_;break;case"ZXY":this._x=u*c*d-h*f*_,this._y=h*f*d+u*c*_,this._z=h*c*_+u*f*d,this._w=h*c*d-u*f*_;break;case"ZYX":this._x=u*c*d-h*f*_,this._y=h*f*d+u*c*_,this._z=h*c*_-u*f*d,this._w=h*c*d+u*f*_;break;case"YZX":this._x=u*c*d+h*f*_,this._y=h*f*d+u*c*_,this._z=h*c*_-u*f*d,this._w=h*c*d-u*f*_;break;case"XZY":this._x=u*c*d-h*f*_,this._y=h*f*d-u*c*_,this._z=h*c*_+u*f*d,this._w=h*c*d+u*f*_;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},st=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*h+a*d-o*c,this.y=n+l*c+o*h-r*d,this.z=s+l*d+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $c.copy(this).projectOnVector(t),this.sub($c)}reflect(t){return this.sub($c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$c=new st,hd=new vi,me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],f=n[5],_=n[8],p=s[0],m=s[3],g=s[6],M=s[1],E=s[4],T=s[7],A=s[2],v=s[5],x=s[8];return r[0]=a*p+o*M+l*A,r[3]=a*m+o*E+l*v,r[6]=a*g+o*T+l*x,r[1]=h*p+c*M+d*A,r[4]=h*m+c*E+d*v,r[7]=h*g+c*T+d*x,r[2]=u*p+f*M+_*A,r[5]=u*m+f*E+_*v,r[8]=u*g+f*T+_*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=c*a-o*h,u=o*l-c*r,f=h*r-a*l,_=e*d+n*u+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/_;return t[0]=d*p,t[1]=(s*h-c*n)*p,t[2]=(o*n-s*a)*p,t[3]=u*p,t[4]=(c*e-s*l)*p,t[5]=(s*r-o*e)*p,t[6]=f*p,t[7]=(n*l-h*e)*p,t[8]=(a*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xc=new me,ud=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bm(){let i={enabled:!0,workingColorSpace:va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(s.r=Ir(s.r),s.g=Ir(s.g),s.b=Ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[va]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:Oe,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var Ae=bm();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mr===void 0&&(mr=Nr("canvas")),mr.width=t.width,mr.height=t.height;let s=mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wm=0,Fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Ya(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qc(s[a].image)):r.push(qc(s[a]))}else r=qc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?il.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var Sm=0,Yc=new st,On=class i extends Wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vi,s=Vi,r=hn,a=er,o=Di,l=Qn,h=i.DEFAULT_ANISOTROPY,c=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Ya(),this.name="",this.source=new Fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Dh;On.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],_=l[9],p=l[2],m=l[6],g=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-p)<.01&&Math.abs(_-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+p)<.1&&Math.abs(_+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(h+1)/2,T=(f+1)/2,A=(g+1)/2,v=(c+u)/4,x=(d+p)/4,y=(_+m)/4;return E>T&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=v/n,r=x/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=v/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=y/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-_)*(m-_)+(d-p)*(d-p)+(u-c)*(u-c));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(d-p)/M,this.z=(u-c)/M,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sl=class extends Wi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ma=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rl=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,h,c,d,u,f,_,p,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,d,u,f,_,p,m)}set(t,e,n,s,r,a,o,l,h,c,d,u,f,_,p,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=d,g[14]=u,g[3]=f,g[7]=_,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/gr.setFromMatrixColumn(t,0).length(),r=1/gr.setFromMatrixColumn(t,1).length(),a=1/gr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*c,f=a*d,_=o*c,p=o*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+_*h,e[5]=u-p*h,e[9]=-o*l,e[2]=p-u*h,e[6]=_+f*h,e[10]=a*l}else if(t.order==="YXZ"){let u=l*c,f=l*d,_=h*c,p=h*d;e[0]=u+p*o,e[4]=_*o-f,e[8]=a*h,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=f*o-_,e[6]=p+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*c,f=l*d,_=h*c,p=h*d;e[0]=u-p*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*c,e[9]=p-u*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*c,f=a*d,_=o*c,p=o*d;e[0]=l*c,e[4]=_*h-f,e[8]=u*h+p,e[1]=l*d,e[5]=p*h+u,e[9]=f*h-_,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*h,_=o*l,p=o*h;e[0]=l*c,e[4]=p-u*d,e[8]=_*d+f,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*d+_,e[10]=u-p*d}else if(t.order==="XZY"){let u=a*l,f=a*h,_=o*l,p=o*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=u*d+p,e[5]=a*c,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*c,e[10]=p*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tm,t,Am)}lookAt(t,e,n){let s=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),As.crossVectors(n,ri),As.lengthSq()===0&&(Math.abs(n.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),As.crossVectors(n,ri)),As.normalize(),_o.crossVectors(ri,As),s[0]=As.x,s[4]=_o.x,s[8]=ri.x,s[1]=As.y,s[5]=_o.y,s[9]=ri.y,s[2]=As.z,s[6]=_o.z,s[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],f=n[13],_=n[2],p=n[6],m=n[10],g=n[14],M=n[3],E=n[7],T=n[11],A=n[15],v=s[0],x=s[4],y=s[8],I=s[12],P=s[1],U=s[5],V=s[9],k=s[13],W=s[2],X=s[6],G=s[10],N=s[14],O=s[3],B=s[7],Z=s[11],mt=s[15];return r[0]=a*v+o*P+l*W+h*O,r[4]=a*x+o*U+l*X+h*B,r[8]=a*y+o*V+l*G+h*Z,r[12]=a*I+o*k+l*N+h*mt,r[1]=c*v+d*P+u*W+f*O,r[5]=c*x+d*U+u*X+f*B,r[9]=c*y+d*V+u*G+f*Z,r[13]=c*I+d*k+u*N+f*mt,r[2]=_*v+p*P+m*W+g*O,r[6]=_*x+p*U+m*X+g*B,r[10]=_*y+p*V+m*G+g*Z,r[14]=_*I+p*k+m*N+g*mt,r[3]=M*v+E*P+T*W+A*O,r[7]=M*x+E*U+T*X+A*B,r[11]=M*y+E*V+T*G+A*Z,r[15]=M*I+E*k+T*N+A*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],_=t[3],p=t[7],m=t[11],g=t[15],M=l*f-h*u,E=o*f-h*d,T=o*u-l*d,A=a*f-h*c,v=a*u-l*c,x=a*d-o*c;return e*(p*M-m*E+g*T)-n*(_*M-m*A+g*v)+s*(_*E-p*A+g*x)-r*(_*T-p*v+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],_=t[12],p=t[13],m=t[14],g=t[15],M=e*o-n*a,E=e*l-s*a,T=e*h-r*a,A=n*l-s*o,v=n*h-r*o,x=s*h-r*l,y=c*p-d*_,I=c*m-u*_,P=c*g-f*_,U=d*m-u*p,V=d*g-f*p,k=u*g-f*m,W=M*k-E*V+T*U+A*P-v*I+x*y;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/W;return t[0]=(o*k-l*V+h*U)*X,t[1]=(s*V-n*k-r*U)*X,t[2]=(p*x-m*v+g*A)*X,t[3]=(u*v-d*x-f*A)*X,t[4]=(l*P-a*k-h*I)*X,t[5]=(e*k-s*P+r*I)*X,t[6]=(m*T-_*x-g*E)*X,t[7]=(c*x-u*T+f*E)*X,t[8]=(a*V-o*P+h*y)*X,t[9]=(n*P-e*V-r*y)*X,t[10]=(_*v-p*T+g*M)*X,t[11]=(d*T-c*v-f*M)*X,t[12]=(o*I-a*U-l*y)*X,t[13]=(e*U-n*I+s*y)*X,t[14]=(p*E-_*A-m*M)*X,t[15]=(c*A-d*E+u*M)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,d=o+o,u=r*h,f=r*c,_=r*d,p=a*c,m=a*d,g=o*d,M=l*h,E=l*c,T=l*d,A=n.x,v=n.y,x=n.z;return s[0]=(1-(p+g))*A,s[1]=(f+T)*A,s[2]=(_-E)*A,s[3]=0,s[4]=(f-T)*v,s[5]=(1-(u+g))*v,s[6]=(m+M)*v,s[7]=0,s[8]=(_+E)*x,s[9]=(m-M)*x,s[10]=(1-(u+p))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=gr.set(s[0],s[1],s[2]).length(),o=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ei.copy(this);let h=1/a,c=1/o,d=1/l;return Ei.elements[0]*=h,Ei.elements[1]*=h,Ei.elements[2]*=h,Ei.elements[4]*=c,Ei.elements[5]*=c,Ei.elements[6]*=c,Ei.elements[8]*=d,Ei.elements[9]*=d,Ei.elements[10]*=d,e.setFromRotationMatrix(Ei),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=_i,l=!1){let h=this.elements,c=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),_,p;if(l)_=r/(a-r),p=a*r/(a-r);else if(o===_i)_=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Dr)_=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=p,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_i,l=!1){let h=this.elements,c=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),_,p;if(l)_=1/(a-r),p=a/(a-r);else if(o===_i)_=-2/(a-r),p=-(a+r)/(a-r);else if(o===Dr)_=-1/(a-r),p=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=_,h[14]=p,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},gr=new st,Ei=new be,Tm=new st(0,0,0),Am=new st(1,1,1),As=new st,_o=new st,ri=new st,fd=new be,pd=new vi,gs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pd.setFromEuler(this),this.setFromQuaternion(pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Em=0,md=new st,xr=new vi,hs=new be,vo=new st,da=new st,Cm=new st,Rm=new vi,gd=new st(1,0,0),xd=new st(0,1,0),_d=new st(0,0,1),vd={type:"added"},Im={type:"removed"},_r={type:"childadded",child:null},Zc={type:"childremoved",child:null},Jc=!0,Kc=!0,Kn=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new gs,n=new vi,s=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new me}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=Jc,this.matrixWorldAutoUpdate=Kc,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.multiply(xr),this}rotateOnWorldAxis(t,e){return xr.setFromAxisAngle(t,e),this.quaternion.premultiply(xr),this}rotateX(t){return this.rotateOnAxis(gd,t)}rotateY(t){return this.rotateOnAxis(xd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return md.copy(t).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gd,t)}translateY(t){return this.translateOnAxis(xd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vo.copy(t):vo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(da,vo,this.up):hs.lookAt(vo,da,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),xr.setFromRotationMatrix(hs),this.quaternion.premultiply(xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vd),_r.child=t,this.dispatchEvent(_r),_r.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Im),Zc.child=t,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vd),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,t,Cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,Rm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kc=t}};Kn.DEFAULT_UP=new st(0,1,0);var Mn=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pm={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let p of t.hand.values()){let m=e.getJointPose(p,n),g=this._getHandJoint(h,p);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,_=.005;h.inputState.pinching&&u>f+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},$s={h:0,s:0,l:0};function jc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=vm(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jc(a,r,t+1/3),this.g=jc(a,r,t),this.b=jc(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=Sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Ir(t.r),this.g=Ir(t.g),this.b=Ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return Ae.workingToColorSpace(Fn.copy(this),t),Math.round(Ee(Fn.r*255,0,255))*65536+Math.round(Ee(Fn.g*255,0,255))*256+Math.round(Ee(Fn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=nn){Ae.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,s=Fn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ci),this.setHSL(Ci.h+t,Ci.s+e,Ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ci),t.getHSL($s),Ci.s===0&&(Ci.h=$s.h),$s.s===0&&($s.h=Ci.h);let n=Wc(Ci.h,$s.h,e),s=Wc(Ci.s,$s.s,e),r=Wc(Ci.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new ee;ee.NAMES=Sf;var ba=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Js=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ri=new st,us=new st,Qc=new st,ds=new st,vr=new st,yr=new st,yd=new st,th=new st,eh=new st,nh=new st,ih=new qe,sh=new qe,rh=new qe,wa=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ri.subVectors(t,e),s.cross(Ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ri.subVectors(s,e),us.subVectors(n,e),Qc.subVectors(t,e);let a=Ri.dot(Ri),o=Ri.dot(us),l=Ri.dot(Qc),h=us.dot(us),c=us.dot(Qc),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-o*c)*u,_=(a*c-o*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(a,ds.y),l.addScaledVector(o,ds.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return ih.setScalar(0),sh.setScalar(0),rh.setScalar(0),ih.fromBufferAttribute(t,e),sh.fromBufferAttribute(t,n),rh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ih,r.x),a.addScaledVector(sh,r.y),a.addScaledVector(rh,r.z),a}static isFrontFacing(t,e,n,s){return Ri.subVectors(n,e),us.subVectors(t,e),Ri.cross(us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ri.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Ri.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;vr.subVectors(s,n),yr.subVectors(r,n),th.subVectors(t,n);let l=vr.dot(th),h=yr.dot(th);if(l<=0&&h<=0)return e.copy(n);eh.subVectors(t,s);let c=vr.dot(eh),d=yr.dot(eh);if(c>=0&&d<=c)return e.copy(s);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(vr,a);nh.subVectors(t,r);let f=vr.dot(nh),_=yr.dot(nh);if(_>=0&&f<=_)return e.copy(r);let p=f*h-l*_;if(p<=0&&h>=0&&_<=0)return o=h/(h-_),e.copy(n).addScaledVector(yr,o);let m=c*_-f*d;if(m<=0&&d-c>=0&&f-_>=0)return yd.subVectors(r,s),o=(d-c)/(d-c+(f-_)),e.copy(s).addScaledVector(yd,o);let g=1/(m+p+u);return a=p*g,o=u*g,e.copy(n).addScaledVector(vr,a).addScaledVector(yr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$i=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ii):Ii.fromBufferAttribute(r,a),Ii.applyMatrix4(t.matrixWorld),this.expandByPoint(Ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)),yo.applyMatrix4(t.matrixWorld),this.union(yo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ii),Ii.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fa),Mo.subVectors(this.max,fa),Mr.subVectors(t.a,fa),br.subVectors(t.b,fa),wr.subVectors(t.c,fa),!ah(Lm,Mr,br,wr,Mo)))return!1;Es.subVectors(br,Mr),Cs.subVectors(wr,br),Xs.subVectors(Mr,wr);let e=[0,-Es.z,Es.y,0,-Cs.z,Cs.y,0,-Xs.z,Xs.y,Es.z,0,-Es.x,Cs.z,0,-Cs.x,Xs.z,0,-Xs.x,-Es.y,Es.x,0,-Cs.y,Cs.x,0,-Xs.y,Xs.x,0];return ah(e,Mr,br,wr,Mo)?(bo.crossVectors(Es,Cs),e=[bo.x,bo.y,bo.z],ah(e,Mr,br,wr,Mo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fs=[new st,new st,new st,new st,new st,new st,new st,new st],Ii=new st,yo=new $i,Mr=new st,br=new st,wr=new st,Es=new st,Cs=new st,Xs=new st,fa=new st,Mo=new st,bo=new st,qs=new st,Lm=[1,0,0,0,1,0,0,0,1];function ah(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){qs.fromArray(i,r);let o=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=t.dot(qs),h=e.dot(qs),c=n.dot(qs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var cn=new st,wo=new de,Dm=0,oi=class extends Wi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vf,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=t!==void 0?Xh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wo.fromBufferAttribute(this,e),wo.applyMatrix3(t),this.setXY(e,wo.x,wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ym(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Mm(t,this.array)}};var Sa=class extends oi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ta=class extends oi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var sn=class extends oi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Nm=new $i,pa=new st,oh=new st,Is=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Nm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let e=pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(oh)),this.expandByPoint(pa.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Um=0,xi=new be,lh=new Kn,Sr=new st,ai=new $i,ma=new $i,Bi=new st,So=new st,To=new st,yi=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gm(t)?Ta:Sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,n){return xi.makeTranslation(t,e,n),this.applyMatrix4(xi),this}scale(t,e,n){return xi.makeScale(t,e,n),this.applyMatrix4(xi),this}lookAt(t){return lh.lookAt(t),lh.updateMatrix(),this.applyMatrix4(lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(So.addVectors(this.boundingBox.min,ai.min),To.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(So),this.boundingBox.expandByPoint(To)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ma.setFromBufferAttribute(o),this.morphTargetsRelative?(So.addVectors(ai.min,ma.min),To.addVectors(ai.max,ma.max),ai.expandByPoint(So),ai.expandByPoint(To)):(ai.expandByPoint(ma.min),ai.expandByPoint(ma.max))}ai.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Bi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Bi.fromBufferAttribute(o,h),l&&(Sr.fromBufferAttribute(t,h),Bi.add(Sr)),s=Math.max(s,n.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new oi(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new st,l[I]=new st;let c=new st,d=new st,u=new st,f=new de,_=new de,p=new de,m=new st,g=new st;function M(I,P,U){h[I]=h[P]=h[U]=1,c.fromBufferAttribute(n,I),d.fromBufferAttribute(n,P),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,I),_.fromBufferAttribute(r,P),p.fromBufferAttribute(r,U),d.sub(c),u.sub(c),_.sub(f),p.sub(f);let V=1/(_.x*p.y-p.x*_.y);isFinite(V)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(u,-_.y).multiplyScalar(V),g.copy(u).multiplyScalar(_.x).addScaledVector(d,-p.x).multiplyScalar(V),o[I].add(m),o[P].add(m),o[U].add(m),l[I].add(g),l[P].add(g),l[U].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,P=E.length;I<P;++I){let U=E[I],V=U.start,k=U.count;for(let W=V,X=Math.min(t.count,V+k);W<X;W+=3)M(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let T=new st,A=new st,v=new st,x=new st;function y(I){v.fromBufferAttribute(s,I),x.copy(v);let P=o[I];T.copy(P),T.sub(v.multiplyScalar(v.dot(P))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),A.crossVectors(x,P);let V=A.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,V)}for(let I=0,P=n.count;I<P;++I)h[I]&&y(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new st,r=new st,a=new st,o=new st,l=new st,h=new st,c=new st,d=new st;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),a.fromBufferAttribute(e,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,u=new h.constructor(l.length*c),f=0,_=0;for(let p=0,m=l.length;p<m;p++){o.isInterleavedBufferAttribute?f=l[p]*o.data.stride+o.offset:f=l[p]*c;for(let g=0;g<c;g++)u[_++]=h[f++]}return new oi(u,c,d)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ch=new st,Fm=new st,Om=new me,Pi=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ch.subVectors(n,e).cross(Fm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Om.getNormalMatrix(t),s=this.coplanarPoint(ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},km=0,Ps=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Ya(),this.name="",this.type="Material",this.blending=Os,this.side=Fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=Th,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ps=new st,hh=new st,Ao=new st,Eo=new st,Aa=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hh.copy(t).add(e).multiplyScalar(.5),Ao.copy(e).sub(t).normalize(),Eo.copy(this.origin).sub(hh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ao),o=Eo.dot(this.direction),l=-Eo.dot(Ao),h=Eo.lengthSq(),c=Math.abs(1-a*a),d,u,f,_;if(c>0)if(d=a*l-o,u=a*o-l,_=r*c,d>=0)if(u>=-_)if(u<=_){let p=1/c;d*=p,u*=p,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;else u<=-_?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hh).addScaledVector(Ao,u),f}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,a=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,a=(t.min.y-u.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,_=e.x-a.x,p=e.y-a.y,m=e.z-a.z,g=n.x-a.x,M=n.y-a.y,E=n.z-a.z,T=Math.abs(l),A=Math.abs(h),v=Math.abs(c),x,y,I,P,U,V,k,W,X,G,N,O;if(T>=A&&T>=v?(I=l,V=d,X=_,O=g,l>=0?(x=h,y=c,P=u,U=f,k=p,W=m,G=M,N=E):(x=c,y=h,P=f,U=u,k=m,W=p,G=E,N=M)):A>=v?(I=h,V=u,X=p,O=M,h>=0?(x=c,y=l,P=f,U=d,k=m,W=_,G=E,N=g):(x=l,y=c,P=d,U=f,k=_,W=m,G=g,N=E)):(I=c,V=f,X=m,O=E,c>=0?(x=l,y=h,P=d,U=u,k=_,W=p,G=g,N=M):(x=h,y=l,P=u,U=d,k=p,W=_,G=M,N=g)),I===0)return null;let B=x/I,Z=y/I,mt=1/I,Rt=P-B*V,vt=U-Z*V,ct=k-B*X,Mt=W-Z*X,Ct=G-B*O,At=N-Z*O,_t=Ct*Mt-At*ct,Ft=Rt*At-vt*Ct,ie=ct*vt-Mt*Rt;if(s){if(_t<0||Ft<0||ie<0)return null}else if((_t<0||Ft<0||ie<0)&&(_t>0||Ft>0||ie>0))return null;let zt=_t+Ft+ie;if(zt===0)return null;let Kt=mt*(_t*V+Ft*X+ie*O);return(zt>0?Kt<0:Kt>0)?null:this.at(Kt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xi=class extends Ps{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Md=new be,Ys=new Aa,Co=new Is,bd=new st,Ro=new st,Io=new st,Po=new st,wd=new st,Sd=new st,Td=new st,Lo=new de,Do=new de,No=new de,uh=new qe,Uo=new qe,Ad=new st,Fo=new st,We=class extends Kn{constructor(t=new yi,e=new Xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Uo.setScalar(0);for(let h=0,c=a.length;h<c;h++){let d=l[h];d!==0&&(uh.fromBufferAttribute(a[h],e),o?Uo.addScaledVector(uh,d):Uo.addScaledVector(uh.sub(n),d))}n.add(Uo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(r),Ys.copy(t.ray).recast(t.near),!(Co.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Co,bd)===null||Ys.origin.distanceToSquared(bd)>(t.far-t.near)**2))&&(Md.copy(r).invert(),Ys.copy(t.ray).applyMatrix4(Md),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ys)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,p=u.length;_<p;_++){let m=u[_],g=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,A=E;T<A;T+=3){let v=o.getX(T),x=o.getX(T+1),y=o.getX(T+2);s=Oo(this,g,t,n,h,c,d,v,x,y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),p=Math.min(o.count,f.start+f.count);for(let m=_,g=p;m<g;m+=3){let M=o.getX(m),E=o.getX(m+1),T=o.getX(m+2);s=Oo(this,a,t,n,h,c,d,M,E,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,p=u.length;_<p;_++){let m=u[_],g=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,A=E;T<A;T+=3){let v=T,x=T+1,y=T+2;s=Oo(this,g,t,n,h,c,d,v,x,y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let m=_,g=p;m<g;m+=3){let M=m,E=m+1,T=m+2;s=Oo(this,a,t,n,h,c,d,M,E,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bm(i,t,e,n,s,r,a,o){let l;if(t.side===bn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Fs,o),l===null)return null;Fo.copy(o),Fo.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Fo);return h<e.near||h>e.far?null:{distance:h,point:Fo.clone(),object:i}}function Oo(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,Ro),i.getVertexAttribute("position",l,Io),i.getVertexAttribute("position",h,Po);let c=Bm(i,t,e,n,Ro,Io,Po,Ad);if(c){let d=new st;wa.getBarycoord(Ad,Ro,Io,Po,d),s&&(i.getVertexAttribute("uv",o,Lo),i.getVertexAttribute("uv",l,Do),i.getVertexAttribute("uv",h,No),c.uv=new de().addScaledVector(Lo,d.x).addScaledVector(Do,d.y).addScaledVector(No,d.z)),r&&(i.getVertexAttribute("uv1",o,Lo),i.getVertexAttribute("uv1",l,Do),i.getVertexAttribute("uv1",h,No),c.uv1=new de().addScaledVector(Lo,d.x).addScaledVector(Do,d.y).addScaledVector(No,d.z)),a&&(i.getVertexAttribute("normal",o,wd),i.getVertexAttribute("normal",l,Sd),i.getVertexAttribute("normal",h,Td),c.normal=new st().addScaledVector(wd,d.x).addScaledVector(Sd,d.y).addScaledVector(Td,d.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new st,materialIndex:0};wa.getNormal(Ro,Io,Po,u.normal),c.face=u,c.barycoord=d}return c}var Ea=class extends On{constructor(t=null,e=1,n=1,s,r,a,o,l,h=He,c=He,d,u){super(null,a,o,l,h,c,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ca=class extends oi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Tr=new be,Ed=new be,ko=[],Cd=new $i,zm=new be,ga=new We,xa=new Is,Ra=class extends We{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),Cd.copy(t.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Cd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Tr),xa.copy(t.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(xa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xa.copy(this.boundingSphere),xa.applyMatrix4(n),t.ray.intersectsSphere(xa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Ed.multiplyMatrices(n,Tr),ga.matrixWorld=Ed,ga.raycast(t,ko);for(let a=0,o=ko.length;a<o;a++){let l=ko[a];l.instanceId=r,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(s*this.count),s,this.count,Al,$n));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zs=new Is,Vm=new de(.5,.5),Bo=new st,Ls=class{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_i,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],d=r[5],u=r[6],f=r[7],_=r[8],p=r[9],m=r[10],g=r[11],M=r[12],E=r[13],T=r[14],A=r[15];if(s[0].setComponents(h-a,f-c,g-_,A-M).normalize(),s[1].setComponents(h+a,f+c,g+_,A+M).normalize(),s[2].setComponents(h+o,f+d,g+p,A+E).normalize(),s[3].setComponents(h-o,f-d,g-p,A-E).normalize(),n)s[4].setComponents(l,u,m,T).normalize(),s[5].setComponents(h-l,f-u,g-m,A-T).normalize();else if(s[4].setComponents(h-l,f-u,g-m,A-T).normalize(),e===_i)s[5].setComponents(h+l,f+u,g+m,A+T).normalize();else if(e===Dr)s[5].setComponents(l,u,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){Zs.center.set(0,0,0);let e=Vm.distanceTo(t.center);return Zs.radius=.7071067811865476+e,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Bo.x=s.normal.x>0?t.max.x:t.min.x,Bo.y=s.normal.y>0?t.max.y:t.min.y,Bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rd=new be,al=class i{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ls),n[s].setFromProjectionMatrix(Rd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ls),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ia=class extends On{constructor(t=[],e=xs,n,s,r,a,o,l,h,c){super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qi=class extends On{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends On{constructor(t,e,n=hi,s,r,a,o=He,l=He,h,c=Hi,d=1){if(c!==Hi&&c!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pa=class extends Li{constructor(t,e=hi,n=xs,s,r,a=He,o=He,l,h=Hi){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},La=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Yi=class i extends yi{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new sn(h,3)),this.setAttribute("normal",new sn(c,3)),this.setAttribute("uv",new sn(d,2));function _(p,m,g,M,E,T,A,v,x,y,I){let P=T/x,U=A/y,V=T/2,k=A/2,W=v/2,X=x+1,G=y+1,N=0,O=0,B=new st;for(let Z=0;Z<G;Z++){let mt=Z*U-k;for(let Rt=0;Rt<X;Rt++){let vt=Rt*P-V;B[p]=vt*M,B[m]=mt*E,B[g]=W,h.push(B.x,B.y,B.z),B[p]=0,B[m]=0,B[g]=v>0?1:-1,c.push(B.x,B.y,B.z),d.push(Rt/x),d.push(1-Z/y),N+=1}}for(let Z=0;Z<y;Z++)for(let mt=0;mt<x;mt++){let Rt=u+mt+X*Z,vt=u+mt+X*(Z+1),ct=u+(mt+1)+X*(Z+1),Mt=u+(mt+1)+X*Z;l.push(Rt,vt,Mt),l.push(vt,ct,Mt),O+=6}o.addGroup(f,O,I),f+=O,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Da=class i extends yi{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new st,c=new de;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[u]/t+1)/2,c.y=(a[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new sn(a,3)),this.setAttribute("normal",new sn(o,3)),this.setAttribute("uv",new sn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var li=class i extends yi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,d=t/o,u=e/l,f=[],_=[],p=[],m=[];for(let g=0;g<c;g++){let M=g*u-a;for(let E=0;E<h;E++){let T=E*d-r;_.push(T,-M,0),p.push(0,0,1),m.push(E/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){let E=M+h*g,T=M+h*(g+1),A=M+1+h*(g+1),v=M+1+h*g;f.push(E,T,v),f.push(T,A,v)}this.setIndex(f),this.setAttribute("position",new sn(_,3)),this.setAttribute("normal",new sn(p,3)),this.setAttribute("uv",new sn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Br=class i extends yi{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],d=new st,u=new st,f=[],_=[],p=[],m=[];for(let g=0;g<=n;g++){let M=[],E=g/n,T=a+E*o,A=t*Math.cos(T),v=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let y=0;y<=e;y++){let I=y/e,P=s+I*r;d.x=-v*Math.cos(P),d.y=A,d.z=v*Math.sin(P),_.push(d.x,d.y,d.z),u.copy(d).normalize(),p.push(u.x,u.y,u.z),m.push(I+x,1-E),M.push(h++)}c.push(M)}for(let g=0;g<n;g++)for(let M=0;M<e;M++){let E=c[g][M+1],T=c[g][M],A=c[g+1][M],v=c[g+1][M+1];(g!==0||a>0)&&f.push(E,T,v),(g!==n-1||l<Math.PI)&&f.push(T,A,v)}this.setIndex(f),this.setAttribute("position",new sn(_,3)),this.setAttribute("normal",new sn(p,3)),this.setAttribute("uv",new sn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ir(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Id(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Id(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function kn(i){let t={};for(let e=0;e<i.length;e++){let n=ir(i[e]);for(let s in n)t[s]=n[s]}return t}function Id(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var Tf={clone:ir,merge:kn},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends Ps{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=Gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new st().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mi=class extends Ps{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ac,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ll=class extends Ps{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends Ps{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ar(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function zo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=t,o=2*e-n;break;case gh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:a=t,l=2*n-e;break;case gh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),p=_*_,m=p*_,g=-u*m+2*u*p-u*_,M=(1+u)*m+(-1.5-2*u)*p+(-.5+u)*_+1,E=(-1-f)*m+(1.5+f)*p+.5*_,T=f*m-f*p;for(let A=0;A!==o;++A)r[A]=g*a[c+A]+M*a[h+A]+E*a[l+A]+T*a[d+A];return r}},ul=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),d=1-c;for(let u=0;u!==o;++u)r[u]=a[h+u]*d+a[l+u]*c;return r}},dl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends Ds{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let _=(n-e)/(s-e),p=1-_;for(let m=0;m!==o;++m)r[m]=a[h+m]*p+a[l+m]*_;return r}let u=o*2,f=t-1;for(let _=0;_!==o;++_){let p=a[h+_],m=a[l+_],g=f*u+_*2,M=d[g],E=d[g+1],T=t*u+_*2,A=c[T],v=c[T+1],x=Xm(n,e,M,A,s);r[_]=Af(x,p,E,v,m)}return r}};function Af(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function $m(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Xm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Af(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$m(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),zo(t.settings)&&(n.settings={inTangents:Ar(t.settings.inTangents,Array),outTangents:Ar(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case el:e=this.InterpolantFactoryMethodLinear;break;case Wo:e=this.InterpolantFactoryMethodSmooth;break;case fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return he("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return Wo;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;zo(this.settings)&&(Pd(this.settings.inTangents,t),Pd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;zo(this.settings)&&(Ld(this.settings.inTangents,t),Ld(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){le("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_m(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){le("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let p=e[d+_];if(p!==e[u+_]||p!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,zo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ld(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=el;var Ns=class extends ci{constructor(t,e,n){super(t,e,n)}};Ns.prototype.ValueTypeName="bool";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=_a;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="color";var ml=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="number";var gl=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)vi.slerpFlat(r,0,a,h-o,a,h,l);return r}},Na=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Na.prototype.ValueTypeName="quaternion";Na.prototype.InterpolantFactoryMethodSmooth=void 0;var Us=class extends ci{constructor(t,e,n){super(t,e,n)}};Us.prototype.ValueTypeName="string";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=_a;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};xl.prototype.ValueTypeName="vector";var Xo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Dd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Dd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Dd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var _l=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],_=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ef=new _l,zr=class{constructor(t){this.manager=t!==void 0?t:Ef,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new WeakMap,vl=class extends zr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Xo.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Er.get(a);d===void 0&&(d=[],Er.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Nr("img");function l(){c(),e&&e(this);let d=Er.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Er.delete(this),r.manager.itemEnd(t)}function h(d){c(),s&&s(d),Xo.remove(`image:${t}`);let u=Er.get(this)||[];for(let f=0;f<u.length;f++){let _=u[f];_.onError&&_.onError(d)}Er.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xo.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ua=class extends zr{constructor(t){super(t)}load(t,e,n,s){let r=new On,a=new vl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Fa=class extends Kn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Oa=class extends Fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dh=new be,Nd=new st,Ud=new st,yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nd),Ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ud),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){dh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Dr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(dh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vo=new st,Go=new vi,zi=new st,ka=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vo,Go,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Go,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Vo,Go,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vo,Go,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new st,Fd=new de,Od=new de,Wn=class extends ka{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=nl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rs.x,Rs.y).multiplyScalar(-t/Rs.z)}getViewSize(t,e){return this.getViewBounds(t,Fd,Od),e.subVectors(Od,Fd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ks=class extends ka{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xh=class extends yl{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kn.DEFAULT_UP),this.updateMatrix(),this.target=new Kn,this.shadow=new xh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cr=-90,Rr=1,Gr=class extends Kn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(Cr,Rr,t,e);s.layers=this.layers,this.add(s);let r=new Wn(Cr,Rr,t,e);r.layers=this.layers,this.add(r);let a=new Wn(Cr,Rr,t,e);a.layers=this.layers,this.add(a);let o=new Wn(Cr,Rr,t,e);o.layers=this.layers,this.add(o);let l=new Wn(Cr,Rr,t,e);l.layers=this.layers,this.add(l);let h=new Wn(Cr,Rr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=p,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ml=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yh="\\[\\]\\.:\\/",qm=new RegExp("["+Yh+"]","g"),Zh="[^"+Yh+"]",Ym="[^"+Yh.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",Zh),Jm=/(WCOD+)?/.source.replace("WCOD",Ym),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Qm=new RegExp("^"+Zm+Jm+Km+jm+"$"),tg=["material","materials","bones","map"],Ho=["__proto__","constructor","prototype"],_h=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(t){let e=Qm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ho.includes(n)||Ho.includes(e.objectIndex)||Ho.includes(s)||Ho.includes(r)){le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;le("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=_h;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wy=new Float32Array(1);var kd=new be,Hr=class{constructor(t,e,n=0,s=1/0){this.ray=new Aa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):le("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return kd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kd),this}intersectObject(t,e=!0,n=[]){return vh(t,this,n,e),n.sort(Bd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)vh(t[s],this,n,e);return n.sort(Bd),n}};function Bd(i,t){return i.distance-t.distance}function vh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)vh(r[a],t,e,!0)}}var yh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Jh(i,t,e,n){let s=eg(n);switch(e){case Bh:return i*t;case Al:return i*t/s.components*s.byteLength;case El:return i*t/s.components*s.byteLength;case Bs:return i*t*2/s.components*s.byteLength;case Cl:return i*t*2/s.components*s.byteLength;case zh:return i*t*3/s.components*s.byteLength;case Di:return i*t*4/s.components*s.byteLength;case Rl:return i*t*4/s.components*s.byteLength;case Ga:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case $a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:case Dl:return Math.max(i,16)*Math.max(t,8)/4;case Il:case Ll:return Math.max(i,8)*Math.max(t,8)/2;case Nl:case Ul:case Ol:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fl:case Xa:case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ql:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tc:case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qa:case rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eg(i){switch(i){case Qn:case Uh:return{byteLength:1,components:1};case $r:case Fh:case Xn:return{byteLength:2,components:1};case Sl:case Tl:return{byteLength:2,components:4};case hi:case wl:case $n:return{byteLength:4,components:1};case Oh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ig(i){let t=new WeakMap;function e(l,h){let c=l.array,d=l.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,c,d),l.onUploadCallback();let _;if(c instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=i.HALF_FLOAT;else if(c instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=i.SHORT;else if(c instanceof Uint32Array)_=i.UNSIGNED_INT;else if(c instanceof Int32Array)_=i.INT;else if(c instanceof Int8Array)_=i.BYTE;else if(c instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,c){let d=h.array,u=h.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,d);else{u.sort(s);let f=0;for(let _=1;_<u.length;_++){let p=u[f],m=u[_];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++f,u[f]=m)}u.length=f+1;for(let _=0,p=u.length;_<p;_++){let m=u[_];i.bufferSubData(c,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var sg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rg=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dg=`#ifdef USE_BATCHING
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
#endif`,fg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xg=`#ifdef USE_IRIDESCENCE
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
#endif`,_g=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,Cg=`vec3 transformedNormal = objectNormal;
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
#endif`,Rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Zg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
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
#endif`,e0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,n0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,d0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,p0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x0=`#if defined( USE_MORPHCOLORS )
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
#endif`,_0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,w0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,I0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G0=`float getShadowMask() {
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,J0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#ifdef USE_TRANSMISSION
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ax=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,ux=`#define DISTANCE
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
}`,dx=`#define DISTANCE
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#define LAMBERT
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
}`,yx=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,Ax=`#define PHONG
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
}`,Ex=`#define STANDARD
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
}`,Cx=`#define STANDARD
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
}`,Rx=`#define TOON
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
}`,Ix=`#define TOON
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
}`,Px=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:sg,alphahash_pars_fragment:rg,alphamap_fragment:ag,alphamap_pars_fragment:og,alphatest_fragment:lg,alphatest_pars_fragment:cg,aomap_fragment:hg,aomap_pars_fragment:ug,batching_pars_vertex:dg,batching_vertex:fg,begin_vertex:pg,beginnormal_vertex:mg,bsdfs:gg,iridescence_fragment:xg,bumpmap_pars_fragment:_g,clipping_planes_fragment:vg,clipping_planes_pars_fragment:yg,clipping_planes_pars_vertex:Mg,clipping_planes_vertex:bg,color_fragment:wg,color_pars_fragment:Sg,color_pars_vertex:Tg,color_vertex:Ag,common:Eg,defaultnormal_vertex:Cg,displacementmap_pars_vertex:Rg,displacementmap_vertex:Ig,emissivemap_fragment:Pg,emissivemap_pars_fragment:Lg,colorspace_fragment:Dg,colorspace_pars_fragment:Ng,envmap_fragment:Ug,envmap_common_pars_fragment:Fg,envmap_pars_fragment:Og,envmap_pars_vertex:kg,envmap_physical_pars_fragment:Zg,envmap_vertex:Bg,fog_vertex:zg,fog_pars_vertex:Vg,fog_fragment:Gg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Wg,lightmap_pars_fragment:$g,lights_lambert_fragment:Xg,lights_lambert_pars_fragment:qg,lights_pars_begin:Yg,lights_toon_fragment:Jg,lights_toon_pars_fragment:Kg,lights_phong_fragment:jg,lights_phong_pars_fragment:Qg,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,lightprobes_pars_fragment:r0,logdepthbuf_fragment:a0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:l0,logdepthbuf_vertex:c0,map_fragment:h0,map_pars_fragment:u0,map_particle_fragment:d0,map_particle_pars_fragment:f0,metalnessmap_fragment:p0,metalnessmap_pars_fragment:m0,morphinstance_vertex:g0,morphcolor_vertex:x0,morphnormal_vertex:_0,morphtarget_pars_vertex:v0,morphtarget_vertex:y0,normal_fragment_begin:M0,normal_fragment_maps:b0,normal_pars_fragment:w0,normal_pars_vertex:S0,normal_vertex:T0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:I0,opaque_fragment:P0,packing:L0,premultiplied_alpha_fragment:D0,project_vertex:N0,dithering_fragment:U0,dithering_pars_fragment:F0,roughnessmap_fragment:O0,roughnessmap_pars_fragment:k0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:z0,shadowmap_vertex:V0,shadowmask_pars_fragment:G0,skinbase_vertex:H0,skinning_pars_vertex:W0,skinning_vertex:$0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:J0,transmission_fragment:K0,transmission_pars_fragment:j0,uv_pars_fragment:Q0,uv_pars_vertex:tx,uv_vertex:ex,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:rx,backgroundCube_frag:ax,cube_vert:ox,cube_frag:lx,depth_vert:cx,depth_frag:hx,distance_vert:ux,distance_frag:dx,equirect_vert:fx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:xx,meshbasic_frag:_x,meshlambert_vert:vx,meshlambert_frag:yx,meshmatcap_vert:Mx,meshmatcap_frag:bx,meshnormal_vert:wx,meshnormal_frag:Sx,meshphong_vert:Tx,meshphong_frag:Ax,meshphysical_vert:Ex,meshphysical_frag:Cx,meshtoon_vert:Rx,meshtoon_frag:Ix,points_vert:Px,points_frag:Lx,shadow_vert:Dx,shadow_frag:Nx,sprite_vert:Ux,sprite_frag:Fx},Ka=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ia(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yi(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Zi});r.uniforms.tEquirect.value=e;let a=new We(s,r),o=e.minFilter;return e.minFilter===er&&(e.minFilter=hn),new Gr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},hc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Gr(1,10,null),this._boxMesh=new We(new Yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===xs||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uc(i,t,e){return new Ka(i,{minFilter:er,generateMipmaps:t,type:Xn,colorSpace:va,depthBuffer:e})}function Yr(i,t,e){return new jn({name:i,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:bn,blending:Zi,depthTest:!1,depthWrite:!1})}function Cf(i){return Yr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rf(i){return Yr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ox=256,If=256,kx=512,Qh=class{constructor(t){this._cubeMapGenerator=new hc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(oc(6/r),16),Ox),o=Math.min(2*a,If),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=uc(a,!1,!1),n.texture.minFilter=hn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Bx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===xs||t.mapping===ks?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(oc(s),If),kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Bx(){return Yr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Gt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},Qi={basic:{uniforms:kn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:kn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:kn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:kn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:kn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:kn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:kn([Gt.points,Gt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:kn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:kn([Gt.common,Gt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:kn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:kn([Gt.sprite,Gt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:kn([Gt.common,Gt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:kn([Gt.lights,Gt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Qi.physical={uniforms:kn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var lc={r:0,b:0,g:0},zx=new be,Jf=new me;Jf.set(-1,0,0,0,1,0,0,0,1);function Vx(i,t,e,n,s,r){let a=new ee(0),o=s===!0?0:1,l,h,c=null,d=0,u=null,f=new WeakMap,_=null;function p(A){let v=A.isScene===!0?A.background:null;if(v&&v.isTexture){let x=v.mapping;(x===xs||x===ks||x===tr||x===Va)&&A.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(A):v=t.get(v)}return v}function m(A){let v=A.background,x=f.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(A,x));let y=A.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==y){let I=v.image;if(!(I&&(v.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new Qh(i)),x.renderTarget=_.fromTexture(v,y,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(A){let v=!1,x=p(A);x===null?E(a,o):x&&x.isColor&&(E(x,1),v=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?e.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(A,v){let x=p(v);x&&x.isCubeTexture?(h===void 0&&(h=new We(new Yi(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:ir(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Jf),h.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Oe,(c!==x||d!==x.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,c=x,d=x.version,u=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new We(new li(2,2),new jn({name:"BackgroundMaterial",uniforms:ir(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,v){A.getRGB(lc,qh(i)),e.buffers.color.setClear(lc.r,lc.g,lc.b,v,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,v=1){a.set(A),o=v,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:g,addToRenderList:M,dispose:T}}function Gx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,V,k,W,X){let G=!1,N=d(U,W,k,V);r!==N&&(r=N,h(r.object)),G=f(U,W,k,X),G&&_(U,W,k,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,T(U,V,k,W),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function h(U){return i.bindVertexArray(U)}function c(U){return i.deleteVertexArray(U)}function d(U,V,k,W){let X=W.wireframe===!0,G=n[V.id];G===void 0&&(G={},n[V.id]=G);let N=U.isInstancedMesh===!0?U.id:0,O=G[N];O===void 0&&(O={},G[N]=O);let B=O[k.id];B===void 0&&(B={},O[k.id]=B);let Z=B[X];return Z===void 0&&(Z=u(l()),B[X]=Z),Z}function u(U){let V=[],k=[],W=[];for(let X=0;X<e;X++)V[X]=0,k[X]=0,W[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:k,attributeDivisors:W,object:U,attributes:{},index:null}}function f(U,V,k,W){let X=r.attributes,G=V.attributes,N=0,O=k.getAttributes();for(let B in O)if(O[B].location>=0){let mt=X[B],Rt=G[B];if(Rt===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(Rt=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(Rt=U.instanceColor)),mt===void 0||mt.attribute!==Rt||Rt&&mt.data!==Rt.data)return!0;N++}return r.attributesNum!==N||r.index!==W}function _(U,V,k,W){let X={},G=V.attributes,N=0,O=k.getAttributes();for(let B in O)if(O[B].location>=0){let mt=G[B];mt===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(mt=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(mt=U.instanceColor));let Rt={};Rt.attribute=mt,mt&&mt.data&&(Rt.data=mt.data),X[B]=Rt,N++}r.attributes=X,r.attributesNum=N,r.index=W}function p(){let U=r.newAttributes;for(let V=0,k=U.length;V<k;V++)U[V]=0}function m(U){g(U,0)}function g(U,V){let k=r.newAttributes,W=r.enabledAttributes,X=r.attributeDivisors;k[U]=1,W[U]===0&&(i.enableVertexAttribArray(U),W[U]=1),X[U]!==V&&(i.vertexAttribDivisor(U,V),X[U]=V)}function M(){let U=r.newAttributes,V=r.enabledAttributes;for(let k=0,W=V.length;k<W;k++)V[k]!==U[k]&&(i.disableVertexAttribArray(k),V[k]=0)}function E(U,V,k,W,X,G,N){N===!0?i.vertexAttribIPointer(U,V,k,X,G):i.vertexAttribPointer(U,V,k,W,X,G)}function T(U,V,k,W){p();let X=W.attributes,G=k.getAttributes(),N=V.defaultAttributeValues;for(let O in G){let B=G[O];if(B.location>=0){let Z=X[O];if(Z===void 0&&(O==="instanceMatrix"&&U.instanceMatrix&&(Z=U.instanceMatrix),O==="instanceColor"&&U.instanceColor&&(Z=U.instanceColor)),Z!==void 0){let mt=Z.normalized,Rt=Z.itemSize,vt=t.get(Z);if(vt===void 0)continue;let ct=vt.buffer,Mt=vt.type,Ct=vt.bytesPerElement,At=Mt===i.INT||Mt===i.UNSIGNED_INT||Z.gpuType===wl;if(Z.isInterleavedBufferAttribute){let _t=Z.data,Ft=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,ie=Z.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let zt=0;zt<B.locationSize;zt++)g(B.location+zt,_t.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let zt=0;zt<B.locationSize;zt++)m(B.location+zt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let zt=0;zt<B.locationSize;zt++)E(B.location+zt,Rt/B.locationSize,Mt,mt,Ft*Ct,(ie+Rt/B.locationSize*zt)*Ct,At)}else{if(Z.isInstancedBufferAttribute){for(let _t=0;_t<B.locationSize;_t++)g(B.location+_t,Z.meshPerAttribute);U.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let _t=0;_t<B.locationSize;_t++)m(B.location+_t);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let _t=0;_t<B.locationSize;_t++)E(B.location+_t,Rt/B.locationSize,Mt,mt,Rt*Ct,Rt/B.locationSize*_t*Ct,At)}}else if(N!==void 0){let mt=N[O];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(B.location,mt);break;case 3:i.vertexAttrib3fv(B.location,mt);break;case 4:i.vertexAttrib4fv(B.location,mt);break;default:i.vertexAttrib1fv(B.location,mt)}}}}M()}function A(){I();for(let U in n){let V=n[U];for(let k in V){let W=V[k];for(let X in W){let G=W[X];for(let N in G)c(G[N].object),delete G[N];delete W[X]}}delete n[U]}}function v(U){if(n[U.id]===void 0)return;let V=n[U.id];for(let k in V){let W=V[k];for(let X in W){let G=W[X];for(let N in G)c(G[N].object),delete G[N];delete W[X]}}delete n[U.id]}function x(U){for(let V in n){let k=n[V];for(let W in k){let X=k[W];if(X[U.id]===void 0)continue;let G=X[U.id];for(let N in G)c(G[N].object),delete G[N];delete X[U.id]}}}function y(U){for(let V in n){let k=n[V],W=U.isInstancedMesh===!0?U.id:0,X=k[W];if(X!==void 0){for(let G in X){let N=X[G];for(let O in N)c(N[O].object),delete N[O];delete X[G]}delete k[W],Object.keys(k).length===0&&delete n[V]}}}function I(){P(),a=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:v,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:p,enableAttribute:m,disableUnusedAttributes:M}}function Hx(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let f=0;f<c;f++)u+=h[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Di&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let y=x===Xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Qn&&x!==$n&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(he("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:p,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:T,maxSamples:A,samples:v}}function $x(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Pi,o=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,p=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||_===null||_.length===0||r&&!m)r?c(null):h();else{let M=r?0:n,E=M*4,T=g.clippingState||null;l.value=T,T=c(_,u,E,f);for(let A=0;A!==E;++A)T[A]=e[A];g.clippingState=T,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,u,f,_){let p=d!==null?d.length:0,m=null;if(p!==0){if(m=l.value,_!==!0||m===null){let g=f+p*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let E=0,T=f;E!==p;++E,T+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}var Pf=256,Xx=3,qx=20,Kf=256,jf=16,Yx=3,Zx=new st,Jx=new ee,qr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zx}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(Jx));let m=new Gr(n,s,c);return m.position.copy(o),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=p,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pf,oc(t))}_fromTexture(t,e){t.mapping===xs||t.mapping===ks?this._setSize(t.image.length===0?Pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uc(t,!1,!1),n=Math.log2(t)-Xx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Kx(),this._integrationMaterial=jx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Yx)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Kx(){return Yr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function jx(){return Yr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jf}},`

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
	`)}function Qx(){return Yr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qx}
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
	`)}function t_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===tr||f===Va)if(t.has(u)){let _=t.get(u).texture;return o(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let p=new Ka(_.height);return p.fromEquirectangularTexture(i,u),t.set(u,p),u.addEventListener("dispose",h),o(p.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===tr||f===Va,p=f===xs||f===ks;if(_||p){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new qr(i)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return _&&M&&M.height>0||p&&M&&l(M)?(n===null&&(n=new qr(i)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",c),m.texture):null}}}return u}function o(u,f){return f===tr?u.mapping=xs:f===Va&&(u.mapping=ks),u}function l(u){let f=0,_=6;for(let p=0;p<_;p++)u[p]!==void 0&&f++;return f===_}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function e_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Gi("WebGLRenderer: "+n+" extension not supported."),s}}}function n_(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let p=r.get(_);p&&(t.remove(p),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(_,p){return s[p.id]!==void 0||(p.addEventListener("dispose",o),s[p.id]=new WeakRef(p),a.register(p,p.id,p),e.memory.geometries++),p}function c(_){let p=_.attributes;for(let m in p)t.update(p[m],i.ARRAY_BUFFER)}function d(_){let p=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let M=p!==null?p.count:m.count-1,E=m.count>=65535?Ta:Sa,T=new E(Math.ceil(M/3)*6,1),A=T.array;if(p!==null){let x=p.array;g=p.version;for(let y=0,I=0;y<M;y+=3){let P=x[y+0],U=x[y+1],V=x[y+2];A[I++]=P,A[I++]=U,A[I++]=U,A[I++]=V,A[I++]=V,A[I++]=P}}else{g=m.version;for(let x=0,y=0;x<M;x+=3){let I=x+0,P=x+1,U=x+2;A[y++]=I,A[y++]=P,A[y++]=P,A[y++]=U,A[y++]=U,A[y++]=I}}T.version=g;let v=r.get(_);v&&t.remove(v),r.set(_,T)}function u(_){let p=r.get(_);if(p){let m=_.index;m!==null&&p.version<m.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let p=s[_].deref();p!==void 0&&l(p)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function i_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function h(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function c(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let p=0;for(let m=0;m<f;m++)p+=u[m];e.update(p,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function s_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r_(i,t,e){let n=new WeakMap,s=new qe;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==d){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),_===!0&&(E=2),p===!0&&(E=3);let T=o.attributes.position.count*E,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let v=new Float32Array(T*A*4*d),x=new Ma(v,T,A,d);x.type=$n,x.needsUpdate=!0;let y=E*4;for(let P=0;P<d;P++){let U=m[P],V=g[P],k=M[P],W=T*A*4*P;for(let X=0;X<U.count;X++){let G=X*y;f===!0&&(s.fromBufferAttribute(U,X),v[W+G+0]=s.x,v[W+G+1]=s.y,v[W+G+2]=s.z,v[W+G+3]=0),_===!0&&(s.fromBufferAttribute(V,X),v[W+G+4]=s.x,v[W+G+5]=s.y,v[W+G+6]=s.z,v[W+G+7]=0),p===!0&&(s.fromBufferAttribute(k,X),v[W+G+8]=s.x,v[W+G+9]=s.y,v[W+G+10]=s.z,v[W+G+11]=k.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new de(T,A)},n.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let p=0;p<h.length;p++)f+=h[p];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function a_(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,d=h.geometry,u=t.get(h,d);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var o_={[Eh]:"LINEAR_TONE_MAPPING",[Ch]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[Ih]:"ACES_FILMIC_TONE_MAPPING",[Lh]:"AGX_TONE_MAPPING",[za]:"NEUTRAL_TONE_MAPPING",[Ph]:"CUSTOM_TONE_MAPPING"};function l_(i,t,e,n,s,r){let a=new xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new yi;c.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new sn([0,2,0,0,2,0],2));let d=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new We(c,d),f=new Ks(-1,1,1,-1,0,1),_=null,p=null,m=!1,g,M=null,E=[],T=!1,A=performance.now();this.setSize=function(v,x){a.setSize(v,x),o!==null&&o.setSize(v,x),l!==null&&l.setSize(v,x);for(let y=0;y<E.length;y++){let I=E[y];I.setSize&&I.setSize(v,x)}},this.setEffects=function(v){E=v,T=E.length>0&&E[0].isRenderPass===!0;let x=a.width,y=a.height;E.length>0&&o===null&&(o=new xn(x,y,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new xn(x,y,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new Li(x,y),r===!0&&(h.format=Ki,h.type=nr)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<E.length;P++){let U=E[P];U.setSize&&U.setSize(x,y),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(h)}},this.begin=function(v,x){if(m||v.toneMapping===Ji&&E.length===0)return!1;if(M=x,x!==null){let y=x.width,I=x.height;(a.width!==y||a.height!==I)&&this.setSize(y,I)}return T===!1&&v.setRenderTarget(a),g=v.toneMapping,v.toneMapping=Ji,!0},this.hasRenderPass=function(){return T},this.end=function(v){v.toneMapping=g,m=!0;let x=performance.now(),y=(x-A)/1e3;A=x;let I=a,P=o;for(let U=0;U<E.length;U++){let V=E[U];V.enabled!==!1&&(V.render(v,P,I,y),V.needsSwap!==!1&&(I=P,P=P===o?l:o))}if(_!==v.outputColorSpace||p!==v.toneMapping){_=v.outputColorSpace,p=v.toneMapping,d.defines={},Ae.getTransfer(_)===Oe&&(d.defines.SRGB_TRANSFER="");let U=o_[p];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,v.setRenderTarget(M),v.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var Qf=new On,tp=new Li(1,1),ep=new Pa(1),np=new Ma,ip=new rl,sp=new Ia,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function Zr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fc(i,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function f_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;Ff.set(n),i.uniformMatrix2fv(this.addr,!1,Ff),vn(e,n)}}function p_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;Uf.set(n),i.uniformMatrix3fv(this.addr,!1,Uf),vn(e,n)}}function m_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;Nf.set(n),i.uniformMatrix4fv(this.addr,!1,Nf),vn(e,n)}}function g_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function y_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function w_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function pc(i){return i.version===0&&(i.compareFunction=Hh,i.needsUpdate=!0),i}function S_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pc(tp):r=Qf,e.setTexture2D(t||r,s)}function T_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ip,s)}function A_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pc(ep):r=sp,e.setTextureCube(t||r,s)}function E_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||np,s)}function C_(i){switch(i){case 5126:return c_;case 35664:return h_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return x_;case 35668:case 35672:return __;case 35669:case 35673:return v_;case 5125:return y_;case 36294:return M_;case 36295:return b_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return S_;case 35679:case 36299:case 36307:return T_;case 35680:case 36300:case 36308:case 36293:return A_;case 36289:case 36303:case 36311:case 36292:return E_}}function R_(i,t){i.uniform1fv(this.addr,t)}function I_(i,t){let e=Zr(t,this.size,2);i.uniform2fv(this.addr,e)}function P_(i,t){let e=Zr(t,this.size,3);i.uniform3fv(this.addr,e)}function L_(i,t){let e=Zr(t,this.size,4);i.uniform4fv(this.addr,e)}function D_(i,t){let e=Zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N_(i,t){let e=Zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U_(i,t){let e=Zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F_(i,t){i.uniform1iv(this.addr,t)}function O_(i,t){i.uniform2iv(this.addr,t)}function k_(i,t){i.uniform3iv(this.addr,t)}function B_(i,t){i.uniform4iv(this.addr,t)}function z_(i,t){i.uniform1uiv(this.addr,t)}function V_(i,t){i.uniform2uiv(this.addr,t)}function G_(i,t){i.uniform3uiv(this.addr,t)}function H_(i,t){i.uniform4uiv(this.addr,t)}function W_(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pc(tp):a=Qf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function $_(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ip,r[a])}function X_(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pc(ep):a=sp;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function q_(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||np,r[a])}function Y_(i){switch(i){case 5126:return R_;case 35664:return I_;case 35665:return P_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return U_;case 5124:case 35670:return F_;case 35667:case 35671:return O_;case 35668:case 35672:return k_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return V_;case 36295:return G_;case 36296:return H_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}var tu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C_(e.type)}},eu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y_(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Kh=/(\w+)(\])?(\[|\.)?/g;function Of(i,t){i.seq.push(t),i.map[t.id]=t}function Z_(i,t,e){let n=i.name,s=n.length;for(Kh.lastIndex=0;;){let r=Kh.exec(n),a=Kh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Of(e,h===void 0?new tu(o,i,t):new eu(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new nu(o),Of(e,d)),e=d}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Z_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function kf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var J_=37297,K_=0;function j_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Bf=new me;function Q_(i){Ae._getMatrix(Bf,Ae.workingColorSpace,i);let t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+j_(i.getShaderSource(t),o)}else return r}function tv(i,t){let e=Q_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ev={[Eh]:"Linear",[Ch]:"Reinhard",[Rh]:"Cineon",[Ih]:"ACESFilmic",[Lh]:"AgX",[za]:"Neutral",[Ph]:"Custom"};function nv(i,t){let e=ev[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cc=new st;function iv(){Ae.getLuminanceCoefficients(cc);let i=cc.x.toFixed(4),t=cc.y.toFixed(4),e=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function av(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ja(i){return i!==""}function Vf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Gf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(ov,lv)}function lv(i,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return iu(e)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hf(i){return i.replace(cv,hv)}function hv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var uv={[js]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function dv(i){return uv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fv={[ks]:"ENVMAP_MODE_REFRACTION"};function pv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mv={[Ah]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[cf]:"ENVMAP_BLENDING_ADD"};function gv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mv[i.combine]||"ENVMAP_BLENDING_NONE"}function xv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=dv(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=pv(e),d=gv(e),u=sv(e),f=rv(r),_=s.createProgram(),p,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ja).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(p=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?we.tonemapping_pars_fragment:"",e.toneMapping!==Ji?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,tv("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ja).join(`
`)),a=iu(a),a=Vf(a,e),a=Gf(a,e),o=iu(o),o=Vf(o,e),o=Gf(o,e),a=Hf(a),o=Hf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=g+p+a,E=g+m+o,T=kf(s,s.VERTEX_SHADER,M),A=kf(s,s.FRAGMENT_SHADER,E);s.attachShader(_,T),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function v(P){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(A)||"",W=U.trim(),X=V.trim(),G=k.trim(),N=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,T,A);else{let B=zf(s,T,"vertex"),Z=zf(s,A,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+B+`
`+Z)}else W!==""?he("WebGLProgram: Program Info Log:",W):(X===""||G==="")&&(O=!1);O&&(P.diagnostics={runnable:N,programLog:W,vertexShader:{log:X,prefix:p},fragmentShader:{log:G,prefix:m}})}s.deleteShader(T),s.deleteShader(A),x=new Xr(s,_),y=av(s,_)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let y;this.getAttributes=function(){return y===void 0&&v(this),y};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,J_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}var _v=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ru(t),e.set(t,n)),n}},ru=class{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}};function vv(i){return i===Bs||i===Xa||i===qa}function yv(i,t,e,n,s,r){let a=new Or,o=new su,l=new Set,h=[],c=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,y,I,P,U,V){let k=P.fog,W=U.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||X,G),O=u[x.type],B=n.precision;x.precision!==null&&(B=n.getMaxPrecision(x.precision),B!==x.precision&&he("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead."));let Z=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,mt=Z!==void 0?Z.length:0,Rt=0;W.morphAttributes.position!==void 0&&(Rt=1),W.morphAttributes.normal!==void 0&&(Rt=2),W.morphAttributes.color!==void 0&&(Rt=3);let vt,ct,Mt,Ct;if(O){let Ot=Qi[O];vt=Ot.vertexShader,ct=Ot.fragmentShader}else{vt=x.vertexShader,ct=x.fragmentShader;let Ot=o.getVertexShaderStage(x),xe=o.getFragmentShaderStage(x);o.update(x,Ot,xe),Mt=Ot.id,Ct=xe.id}let At=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Ft=U.isInstancedMesh===!0,ie=U.isBatchedMesh===!0,zt=!!x.map,Kt=!!x.matcap,se=!!N,Zt=se&&N.isPMREMTexture===!0,Re=!!x.aoMap,ve=!!x.lightMap,Le=!!x.bumpMap&&x.wireframe===!1,jt=!!x.normalMap,De=!!x.displacementMap,Ue=!!x.emissiveMap,Je=!!x.metalnessMap,Fe=!!x.roughnessMap,tn=x.anisotropy>0,b=x.clearcoat>0,H=x.diffuseRoughness>0,tt=x.dispersion>0,j=x.retroreflectivity>0,z=x.iridescence>0,dt=x.sheen>0,lt=x.transmission>0,ht=tn&&!!x.anisotropyMap,S=b&&!!x.clearcoatMap,w=b&&!!x.clearcoatNormalMap,D=b&&!!x.clearcoatRoughnessMap,Q=H&&!!x.diffuseRoughnessMap,K=z&&!!x.iridescenceMap,ot=z&&!!x.iridescenceThicknessMap,ut=dt&&!!x.sheenColorMap,it=dt&&!!x.sheenRoughnessMap,et=!!x.specularMap,gt=!!x.specularColorMap,Et=!!x.specularIntensityMap,F=lt&&!!x.transmissionMap,rt=lt&&!!x.thicknessMap,pt=!!x.gradientMap,St=!!x.alphaMap,Pt=x.alphaTest>0,Dt=!!x.alphaHash,ne=!!x.extensions,xt=Ji;x.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(xt=i.toneMapping);let fe=Zt?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,$t={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:vt,fragmentShader:ct,defines:x.defines,customVertexShaderID:Mt,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:ie,batchingColor:ie&&U._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&U.instanceColor!==null,instancingMorph:Ft&&U.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:zt,matcap:Kt,envMap:se,envMapMode:se&&N.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?fe.length-1:null,envMapSize:Zt?fe[0].width:null,aoMap:Re,lightMap:ve,bumpMap:Le,normalMap:jt,displacementMap:De,emissiveMap:Ue,normalMapObjectSpace:jt&&x.normalMapType===df,normalMapTangentSpace:jt&&x.normalMapType===ac,packedNormalMap:jt&&x.normalMapType===ac&&vv(x.normalMap.format),metalnessMap:Je,roughnessMap:Fe,anisotropy:tn,anisotropyMap:ht,clearcoat:b,clearcoatMap:S,clearcoatNormalMap:w,clearcoatRoughnessMap:D,diffuseRoughness:H,diffuseRoughnessMap:Q,dispersion:tt,retroreflection:j,iridescence:z,iridescenceMap:K,iridescenceThicknessMap:ot,sheen:dt,sheenColorMap:ut,sheenRoughnessMap:it,specularMap:et,specularColorMap:gt,specularIntensityMap:Et,transmission:lt,transmissionMap:F,thicknessMap:rt,gradientMap:pt,opaque:x.transparent===!1&&x.blending===Os&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:Pt,alphaHash:Dt,combine:x.combine,mapUv:zt&&f(x.map.channel),aoMapUv:Re&&f(x.aoMap.channel),lightMapUv:ve&&f(x.lightMap.channel),bumpMapUv:Le&&f(x.bumpMap.channel),normalMapUv:jt&&f(x.normalMap.channel),displacementMapUv:De&&f(x.displacementMap.channel),emissiveMapUv:Ue&&f(x.emissiveMap.channel),metalnessMapUv:Je&&f(x.metalnessMap.channel),roughnessMapUv:Fe&&f(x.roughnessMap.channel),anisotropyMapUv:ht&&f(x.anisotropyMap.channel),clearcoatMapUv:S&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(x.sheenRoughnessMap.channel),specularMapUv:et&&f(x.specularMap.channel),specularColorMapUv:gt&&f(x.specularColorMap.channel),specularIntensityMapUv:Et&&f(x.specularIntensityMap.channel),transmissionMapUv:F&&f(x.transmissionMap.channel),thicknessMapUv:rt&&f(x.thicknessMap.channel),alphaMapUv:St&&f(x.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(jt||tn),vertexNormals:!!W.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(zt||St),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||W.attributes.normal===void 0&&jt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_t,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Rt,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:zt&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===Oe,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===Oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===bi,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ne&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&x.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function p(x){let y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)y.push(I),y.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(y,x),g(y,x)),y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let y=u[x.type],I;if(y){let P=Qi[y];I=Tf.clone(P.uniforms)}else I=x.uniforms;return I}function E(x,y){let I=c.get(y);return I!==void 0?++I.usedTimes:(I=new xv(i,y,x,s),h.push(I),c.set(y,I)),I}function T(x){if(--x.usedTimes===0){let y=h.indexOf(x);h[y]=h[h.length-1],h.pop(),c.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function v(){o.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:v}}function Mv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function bv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function $f(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,_,p,m,g){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:_,materialVariant:a(u),groupOrder:p,renderOrder:u.renderOrder,z:m,group:g},i[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=_,M.materialVariant=a(u),M.groupOrder=p,M.renderOrder=u.renderOrder,M.z=m,M.group=g),t++,M}function l(u,f,_,p,m,g,M){M.reversedDepth===!0&&(m=-m);let E=o(u,f,_,p,m,g);_.transmission>0?n.push(E):_.transparent===!0?s.push(E):e.push(E)}function h(u,f,_,p,m,g){let M=o(u,f,_,p,m,g);_.transmission>0?n.unshift(M):_.transparent===!0?s.unshift(M):e.unshift(M)}function c(u,f){e.length>1&&e.sort(u||bv),n.length>1&&n.sort(f||$f),s.length>1&&s.sort(f||$f)}function d(){for(let u=t,f=i.length;u<f;u++){let _=i[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:d,sort:c}}function wv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Xf,i.set(n,[a])):s>=r.length?(a=new Xf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Sv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new ee};break;case"SpotLight":e={position:new st,direction:new st,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function Tv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Av=0;function Ev(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cv(i){let t=new Sv,e=Tv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new st,r=new be,a=new be;function o(h){let c=0,d=0,u=0,f=0,_=0,p=0,m=0,g=0,M=0,E=0,T=0,A=0,v=0,x=0,y=0,I=0;h.sort(Ev);for(let U=0,V=h.length;U<V;U++){let k=h[U],W=k.color,X=k.intensity,G=k.distance,N=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Bs?N=k.shadow.map.texture:N=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)c+=W.r*X,d+=W.g*X,u+=W.b*X;else if(k.isSunLight){let O=t.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,Z=e.get(k);Z.shadowIntensity=B.intensity,Z.shadowBias=B.bias,Z.shadowNormalBias=B.normalBias,Z.shadowRadius=B.radius,Z.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),n.sunShadow[_]=Z,n.sunShadowMap[_]=N;let mt=B.getViewportCount();for(let Rt=0;Rt<mt;Rt++)n.sunShadowMatrix[p+Rt]=B.getMatrix(Rt),n.sunShadowCascade[p+Rt]=B._cascadeData[Rt];p+=mt,_++}n.sun[f]=O,f++}else if(k.isDirectionalLight){let O=t.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,Z=e.get(k);Z.shadowIntensity=B.intensity,Z.shadowBias=B.bias,Z.shadowNormalBias=B.normalBias,Z.shadowRadius=B.radius,Z.shadowMapSize=B.mapSize,n.directionalShadow[m]=Z,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=k.shadow.matrix,A++}n.directional[m]=O,m++}else if(k.isSpotLight){let O=t.get(k);O.position.setFromMatrixPosition(k.matrixWorld),O.color.copy(W).multiplyScalar(X),O.distance=G,O.coneCos=Math.cos(k.angle),O.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),O.decay=k.decay,n.spot[M]=O;let B=k.shadow;if(k.map&&(n.spotLightMap[y]=k.map,y++,B.updateMatrices(k),k.castShadow&&I++),n.spotLightMatrix[M]=B.matrix,k.castShadow){let Z=e.get(k);Z.shadowIntensity=B.intensity,Z.shadowBias=B.bias,Z.shadowNormalBias=B.normalBias,Z.shadowRadius=B.radius,Z.shadowMapSize=B.mapSize,n.spotShadow[M]=Z,n.spotShadowMap[M]=N,x++}M++}else if(k.isRectAreaLight){let O=t.get(k);O.color.copy(W).multiplyScalar(X),O.halfWidth.set(k.width*.5,0,0),O.halfHeight.set(0,k.height*.5,0),n.rectArea[E]=O,E++}else if(k.isPointLight){let O=t.get(k);if(O.color.copy(k.color).multiplyScalar(k.intensity),O.distance=k.distance,O.decay=k.decay,k.castShadow){let B=k.shadow,Z=e.get(k);Z.shadowIntensity=B.intensity,Z.shadowBias=B.bias,Z.shadowNormalBias=B.normalBias,Z.shadowRadius=B.radius,Z.shadowMapSize=B.mapSize,Z.shadowCameraNear=B.camera.near,Z.shadowCameraFar=B.camera.far,n.pointShadow[g]=Z,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=k.shadow.matrix,v++}n.point[g]=O,g++}else if(k.isHemisphereLight){let O=t.get(k);O.skyColor.copy(k.color).multiplyScalar(X),O.groundColor.copy(k.groundColor).multiplyScalar(X),n.hemi[T]=O,T++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==M||P.rectAreaLength!==E||P.hemiLength!==T||P.numSunShadows!==_||P.numDirectionalShadows!==A||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==y)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=g,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-I,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=I,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=M,P.rectAreaLength=E,P.hemiLength=T,P.numSunShadows=_,P.numDirectionalShadows=A,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=y,n.version=Av++)}function l(h,c){let d=0,u=0,f=0,_=0,p=0,m=0,g=c.matrixWorldInverse;for(let M=0,E=h.length;M<E;M++){let T=h[M];if(T.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),d++}else if(T.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(T.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),_++}else if(T.isRectAreaLight){let A=n.rectArea[p];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),p++}else if(T.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function qf(i){let t=new Cv(i),e=[],n=[],s=[];function r(d){c.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Rv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qf(i),t.set(s,[o])):r>=a.length?(o=new qf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Lv=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],Dv=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],Yf=new be,Za=new st,jh=new st;function Nv(i,t,e){let n=new Ls,s=new de,r=new de,a=new qe,o=new ll,l=new cl,h={},c=e.maxTextureSize,d={[Fs]:bn,[bn]:Fs,[bi]:bi},u=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Iv,fragmentShader:Pv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new yi;_.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new We(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=js;let g=this.type;this.render=function(v,x,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Gd&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=js);let I=i.getRenderTarget(),P=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Zi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(X=>X.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,X=v.length;W<X;W++){let G=v[W],N=G.shadow;if(N===void 0){he("WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();s.multiply(O),r.copy(N.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/O.y),s.y=r.y*O.y,N.mapSize.y=r.y));let B=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=B,N.map===null||k===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Wr){if(G.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new xn(s.x,s.y,{format:Bs,type:Xn,minFilter:hn,magFilter:hn,generateMipmaps:!1}),N.map.texture.name=G.name+".shadowMap",N.map.depthTexture=new Li(s.x,s.y,$n),N.map.depthTexture.name=G.name+".shadowMapDepth",N.map.depthTexture.format=Hi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=He,N.map.depthTexture.magFilter=He}else G.isPointLight?(N.map=new Ka(s.x),N.map.depthTexture=new Pa(s.x,hi)):(N.map=new xn(s.x,s.y),N.map.depthTexture=new Li(s.x,s.y,hi)),N.map.depthTexture.name=G.name+".shadowMap",N.map.depthTexture.format=Hi,this.type===js?(N.map.depthTexture.compareFunction=B?Gh:Vh,N.map.depthTexture.minFilter=hn,N.map.depthTexture.magFilter=hn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=He,N.map.depthTexture.magFilter=He);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let Z=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();G.isPointLight!==!0&&N.updateMatrices(G,y);let mt=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:y.layers;for(let Rt=0;Rt<Z;Rt++){let vt=N.getCamera(Rt);if(G.isPointLight){let ct=N.camera,Mt=N.matrix,Ct=G.distance||ct.far;Ct!==ct.far&&(ct.far=Ct,ct.updateProjectionMatrix()),Za.setFromMatrixPosition(G.matrixWorld),ct.position.copy(Za),jh.copy(ct.position),jh.add(Lv[Rt]),ct.up.copy(Dv[Rt]),ct.lookAt(jh),ct.updateMatrixWorld(),Mt.makeTranslation(-Za.x,-Za.y,-Za.z),Yf.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Yf,ct.coordinateSystem,ct.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,Rt),i.clear();else{Rt===0&&(i.setRenderTarget(N.map),i.clear());let ct=N.getViewport(Rt);a.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),V.viewport(a)}n=N.getFrustum(Rt),T(x,y,vt,G,mt,this.type)}N.isPointLightShadow!==!0&&this.type===Wr&&M(N,y),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,P,U)};function M(v,x){let y=t.update(p);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new xn(s.x,s.y,{format:Bs,type:Xn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),u.uniforms.shadow_pass.value=v.map.depthTexture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(x,null,y,u,p,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(x,null,y,f,p,null)}function E(v,x,y,I){let P=null,U=y.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(U!==void 0)P=U;else if(P=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=P.uuid,k=x.uuid,W=h[V];W===void 0&&(W={},h[V]=W);let X=W[k];X===void 0&&(X=P.clone(),W[k]=X,x.addEventListener("dispose",A)),P=X}if(P.visible=x.visible,P.wireframe=x.wireframe,I===Wr?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:d[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,y.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=i.properties.get(P);V.light=y}return P}function T(v,x,y,I,P,U){if(v.visible===!1)return;if(v.layers.test(P)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&U===Wr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld);let W=t.update(v),X=v.material;if(Array.isArray(X)){let G=W.groups;for(let N=0,O=G.length;N<O;N++){let B=G[N],Z=X[B.materialIndex];if(Z&&Z.visible){let mt=E(v,Z,I,U);v.onBeforeShadow(i,v,x,y,W,mt,B),i.renderBufferDirect(y,null,W,mt,v,B),v.onAfterShadow(i,v,x,y,W,mt,B)}}}else if(X.visible){let G=E(v,X,I,U);v.onBeforeShadow(i,v,x,y,W,G,null),i.renderBufferDirect(y,null,W,G,v,null),v.onAfterShadow(i,v,x,y,W,G,null)}}let k=v.children;for(let W=0,X=k.length;W<X;W++)T(k[W],x,y,I,P,U)}function A(v){v.target.removeEventListener("dispose",A);for(let y in h){let I=h[y],P=v.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function Uv(i,t){function e(){let F=!1,rt=new qe,pt=null,St=new qe(0,0,0,0);return{setMask:function(Pt){pt!==Pt&&!F&&(i.colorMask(Pt,Pt,Pt,Pt),pt=Pt)},setLocked:function(Pt){F=Pt},setClear:function(Pt,Dt,ne,xt,fe){fe===!0&&(Pt*=xt,Dt*=xt,ne*=xt),rt.set(Pt,Dt,ne,xt),St.equals(rt)===!1&&(i.clearColor(Pt,Dt,ne,xt),St.copy(rt))},reset:function(){F=!1,pt=null,St.set(-1,0,0,0)}}}function n(){let F=!1,rt=!1,pt=null,St=null,Pt=null;return{setReversed:function(Dt){if(rt!==Dt){let ne=t.get("EXT_clip_control");Dt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),rt=Dt;let xt=Pt;Pt=null,this.setClear(xt)}},getReversed:function(){return rt},setTest:function(Dt){Dt?_t(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(Dt){pt!==Dt&&!F&&(i.depthMask(Dt),pt=Dt)},setFunc:function(Dt){if(rt&&(Dt=wf[Dt]),St!==Dt){switch(Dt){case qo:i.depthFunc(i.NEVER);break;case Yo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case Jo:i.depthFunc(i.EQUAL);break;case Ko:i.depthFunc(i.GEQUAL);break;case jo:i.depthFunc(i.GREATER);break;case Qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Dt}},setLocked:function(Dt){F=Dt},setClear:function(Dt){Pt!==Dt&&(Pt=Dt,rt&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){F=!1,pt=null,St=null,Pt=null,rt=!1}}}function s(){let F=!1,rt=null,pt=null,St=null,Pt=null,Dt=null,ne=null,xt=null,fe=null;return{setTest:function($t){F||($t?_t(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function($t){rt!==$t&&!F&&(i.stencilMask($t),rt=$t)},setFunc:function($t,Ot,xe){(pt!==$t||St!==Ot||Pt!==xe)&&(i.stencilFunc($t,Ot,xe),pt=$t,St=Ot,Pt=xe)},setOp:function($t,Ot,xe){(Dt!==$t||ne!==Ot||xt!==xe)&&(i.stencilOp($t,Ot,xe),Dt=$t,ne=Ot,xt=xe)},setLocked:function($t){F=$t},setClear:function($t){fe!==$t&&(i.clearStencil($t),fe=$t)},reset:function(){F=!1,rt=null,pt=null,St=null,Pt=null,Dt=null,ne=null,xt=null,fe=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,c={},d={},u={},f=new WeakMap,_=[],p=null,m=!1,g=null,M=null,E=null,T=null,A=null,v=null,x=null,y=new ee(0,0,0),I=0,P=!1,U=null,V=null,k=null,W=null,X=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=O>=2);let Z=null,mt={},Rt=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),ct=new qe().fromArray(Rt),Mt=new qe().fromArray(vt);function Ct(F,rt,pt,St){let Pt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(F,Dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<pt;ne++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(rt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Dt}let At={};At[i.TEXTURE_2D]=Ct(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=Ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=Ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=Ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(i.DEPTH_TEST),a.setFunc(Pr),jt(!1),De(Mh),_t(i.CULL_FACE),ve(Zi);function _t(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function Ft(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function ie(F,rt){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===rt&&u[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),u[i.DRAW_FRAMEBUFFER]=rt,u[i.READ_FRAMEBUFFER]=rt,!0):u[F]===rt?!1:(i.bindFramebuffer(F,rt),u[F]=rt,!0)}function zt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function Kt(F,rt){let pt=_,St=!1;if(F){pt=f.get(rt),pt===void 0&&(pt=[],f.set(rt,pt));let Pt=F.textures;if(pt.length!==Pt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,ne=Pt.length;Dt<ne;Dt++)pt[Dt]=i.COLOR_ATTACHMENT0+Dt;pt.length=Pt.length,St=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,St=!0);St&&i.drawBuffers(pt)}function se(F){return p!==F?(i.useProgram(F),p=F,!0):!1}let Zt={[Qs]:i.FUNC_ADD,[Wd]:i.FUNC_SUBTRACT,[$d]:i.FUNC_REVERSE_SUBTRACT};Zt[Xd]=i.MIN,Zt[qd]=i.MAX;let Re={[Yd]:i.ZERO,[Zd]:i.ONE,[Jd]:i.SRC_COLOR,[Sh]:i.SRC_ALPHA,[nf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[jd]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[Th]:i.ONE_MINUS_SRC_ALPHA,[ef]:i.ONE_MINUS_DST_COLOR,[Qd]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[rf]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(F,rt,pt,St,Pt,Dt,ne,xt,fe,$t){if(F===Zi){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(_t(i.BLEND),m=!0),F!==Hd){if(F!==g||$t!==P){if((M!==Qs||A!==Qs)&&(i.blendEquation(i.FUNC_ADD),M=Qs,A=Qs),$t)switch(F){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFunc(i.ONE,i.ONE);break;case bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",F);break}else switch(F){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ba:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bh:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wh:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",F);break}E=null,T=null,v=null,x=null,y.set(0,0,0),I=0,g=F,P=$t}return}Pt=Pt||rt,Dt=Dt||pt,ne=ne||St,(rt!==M||Pt!==A)&&(i.blendEquationSeparate(Zt[rt],Zt[Pt]),M=rt,A=Pt),(pt!==E||St!==T||Dt!==v||ne!==x)&&(i.blendFuncSeparate(Re[pt],Re[St],Re[Dt],Re[ne]),E=pt,T=St,v=Dt,x=ne),(xt.equals(y)===!1||fe!==I)&&(i.blendColor(xt.r,xt.g,xt.b,fe),y.copy(xt),I=fe),g=F,P=!1}function Le(F,rt){F.side===bi?Ft(i.CULL_FACE):_t(i.CULL_FACE);let pt=F.side===bn;rt&&(pt=!pt),jt(pt),F.blending===Os&&F.transparent===!1?ve(Zi):ve(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let St=F.stencilWrite;o.setTest(St),St&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Je(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(F){U!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),U=F)}function De(F){F!==zd?(_t(i.CULL_FACE),F!==V&&(F===Mh?i.cullFace(i.BACK):F===Vd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),V=F}function Ue(F){F!==k&&(N&&i.lineWidth(F),k=F)}function Je(F,rt,pt){F?(_t(i.POLYGON_OFFSET_FILL),(W!==rt||X!==pt)&&(W=rt,X=pt,a.getReversed()&&(rt=-rt,pt=-pt),i.polygonOffset(rt,pt))):Ft(i.POLYGON_OFFSET_FILL)}function Fe(F){F?_t(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function tn(F){F===void 0&&(F=i.TEXTURE0+G-1),Z!==F&&(i.activeTexture(F),Z=F)}function b(F,rt,pt){pt===void 0&&(Z===null?pt=i.TEXTURE0+G-1:pt=Z);let St=mt[pt];St===void 0&&(St={type:void 0,texture:void 0},mt[pt]=St),(St.type!==F||St.texture!==rt)&&(Z!==pt&&(i.activeTexture(pt),Z=pt),i.bindTexture(F,rt||At[F]),St.type=F,St.texture=rt)}function H(){let F=mt[Z];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function tt(){try{i.compressedTexImage2D(...arguments)}catch(F){le("WebGLState:",F)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(F){le("WebGLState:",F)}}function z(){try{i.texSubImage2D(...arguments)}catch(F){le("WebGLState:",F)}}function dt(){try{i.texSubImage3D(...arguments)}catch(F){le("WebGLState:",F)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(F){le("WebGLState:",F)}}function ht(){try{i.compressedTexSubImage3D(...arguments)}catch(F){le("WebGLState:",F)}}function S(){try{i.texStorage2D(...arguments)}catch(F){le("WebGLState:",F)}}function w(){try{i.texStorage3D(...arguments)}catch(F){le("WebGLState:",F)}}function D(){try{i.texImage2D(...arguments)}catch(F){le("WebGLState:",F)}}function Q(){try{i.texImage3D(...arguments)}catch(F){le("WebGLState:",F)}}function K(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function ot(F,rt){d[F]!==rt&&(i.pixelStorei(F,rt),d[F]=rt)}function ut(F){ct.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),ct.copy(F))}function it(F){Mt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Mt.copy(F))}function et(F,rt){let pt=h.get(rt);pt===void 0&&(pt=new WeakMap,h.set(rt,pt));let St=pt.get(F);St===void 0&&(St=i.getUniformBlockIndex(rt,F.name),i.uniformBlockBinding(rt,St,St),pt.set(F,St))}function gt(F,rt,pt){let Pt=h.get(rt).get(F);l[Pt]!==pt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,pt),l[Pt]=pt)}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},d={},Z=null,mt={},u={},l={},f=new WeakMap,_=[],p=null,m=!1,g=null,M=null,E=null,T=null,A=null,v=null,x=null,y=new ee(0,0,0),I=0,P=!1,U=null,V=null,k=null,W=null,X=null,ct.set(0,0,i.canvas.width,i.canvas.height),Mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Ft,bindFramebuffer:ie,getBoundFramebuffer:zt,drawBuffers:Kt,useProgram:se,setBlending:ve,setMaterial:Le,setFlipSided:jt,setCullFace:De,setLineWidth:Ue,setPolygonOffset:Je,setScissorTest:Fe,activeTexture:tn,bindTexture:b,unbindTexture:H,compressedTexImage2D:tt,compressedTexImage3D:j,texImage2D:D,texImage3D:Q,pixelStorei:ot,getParameter:K,updateUBOMapping:et,uniformBlockBinding:gt,texStorage2D:S,texStorage3D:w,texSubImage2D:z,texSubImage3D:dt,compressedTexSubImage2D:lt,compressedTexSubImage3D:ht,scissor:ut,viewport:it,reset:Et}}function Fv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new de,c=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,p=new FinalizationRegistry(S=>_.delete(S)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,w){return m?new OffscreenCanvas(S,w):Nr("canvas")}function M(S,w,D){let Q=1,K=ht(S);if((K.width>D||K.height>D)&&(Q=D/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let ot=Math.floor(Q*K.width),ut=Math.floor(Q*K.height);u===void 0&&(u=g(ot,ut));let it=w?g(ot,ut):u;return it.width=ot,it.height=ut,it.getContext("2d").drawImage(S,0,0,ot,ut),he("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ot+"x"+ut+")."),it}else return"data"in S&&he("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function E(S){return S.type===$n&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function T(S){i.generateMipmap(S)}function A(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(S,w,D,Q,K,ot=!1){if(S!==null){if(i[S]!==void 0)return i[S];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let ut;Q&&(ut=t.get("EXT_texture_norm16"),ut||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=w;if(w===i.RED&&(D===i.FLOAT&&(it=i.R32F),D===i.HALF_FLOAT&&(it=i.R16F),D===i.UNSIGNED_BYTE&&(it=i.R8),D===i.UNSIGNED_SHORT&&ut&&(it=ut.R16_EXT),D===i.SHORT&&ut&&(it=ut.R16_SNORM_EXT)),w===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(it=i.R8UI),D===i.UNSIGNED_SHORT&&(it=i.R16UI),D===i.UNSIGNED_INT&&(it=i.R32UI),D===i.BYTE&&(it=i.R8I),D===i.SHORT&&(it=i.R16I),D===i.INT&&(it=i.R32I)),w===i.RG&&(D===i.FLOAT&&(it=i.RG32F),D===i.HALF_FLOAT&&(it=i.RG16F),D===i.UNSIGNED_BYTE&&(it=i.RG8),D===i.UNSIGNED_SHORT&&ut&&(it=ut.RG16_EXT),D===i.SHORT&&ut&&(it=ut.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(it=i.RG8UI),D===i.UNSIGNED_SHORT&&(it=i.RG16UI),D===i.UNSIGNED_INT&&(it=i.RG32UI),D===i.BYTE&&(it=i.RG8I),D===i.SHORT&&(it=i.RG16I),D===i.INT&&(it=i.RG32I)),w===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(it=i.RGB8UI),D===i.UNSIGNED_SHORT&&(it=i.RGB16UI),D===i.UNSIGNED_INT&&(it=i.RGB32UI),D===i.BYTE&&(it=i.RGB8I),D===i.SHORT&&(it=i.RGB16I),D===i.INT&&(it=i.RGB32I)),w===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),D===i.UNSIGNED_INT&&(it=i.RGBA32UI),D===i.BYTE&&(it=i.RGBA8I),D===i.SHORT&&(it=i.RGBA16I),D===i.INT&&(it=i.RGBA32I)),w===i.RGB&&(D===i.UNSIGNED_SHORT&&ut&&(it=ut.RGB16_EXT),D===i.SHORT&&ut&&(it=ut.RGB16_SNORM_EXT),D===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),D===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),w===i.RGBA){let et=ot?ya:Ae.getTransfer(K);D===i.FLOAT&&(it=i.RGBA32F),D===i.HALF_FLOAT&&(it=i.RGBA16F),D===i.UNSIGNED_BYTE&&(it=et===Oe?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT&&ut&&(it=ut.RGBA16_EXT),D===i.SHORT&&ut&&(it=ut.RGBA16_SNORM_EXT),D===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(S,w){let D;return S?w===null||w===hi||w===nr?D=i.DEPTH24_STENCIL8:w===$n?D=i.DEPTH32F_STENCIL8:w===$r&&(D=i.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===hi||w===nr?D=i.DEPTH_COMPONENT24:w===$n?D=i.DEPTH_COMPONENT32F:w===$r&&(D=i.DEPTH_COMPONENT16),D}function y(S,w){return E(S)===!0||S.isFramebufferTexture&&S.minFilter!==He&&S.minFilter!==hn?Math.log2(Math.max(w.width,w.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?w.mipmaps.length:1}function I(S){let w=new WeakRef(S);n.get(S).__ref=w,_.add(w),p.register(S,w,w)}function P(S){let w=n.get(S).__ref;w!==void 0&&(_.delete(w),p.unregister(w))}function U(S){k(S.target)}function V(S){W(S.target)}function k(S){S.removeEventListener("dispose",U),P(S),G(S),S.isVideoTexture&&c.delete(S),S.isHTMLTexture&&d.delete(S)}function W(S){S.removeEventListener("dispose",V),P(S),O(S)}function X(){for(let S of _){let w=S.deref();w!==void 0&&(w.isRenderTarget===!0?W(w):k(w))}_.clear(),d.clear()}function G(S){let w=n.get(S);if(w.__webglInit===void 0)return;let D=S.source,Q=f.get(D);if(Q){let K=Q[w.__cacheKey];K.usedTimes--,K.usedTimes===0&&N(S),Object.keys(Q).length===0&&f.delete(D)}n.remove(S)}function N(S){let w=n.get(S);i.deleteTexture(w.__webglTexture);let D=S.source,Q=f.get(D);delete Q[w.__cacheKey],a.memory.textures--}function O(S){let w=n.get(S);w.__depthDisposeCallback&&w.__depthDisposeCallback();let D=S.depthTexture;if(D&&D.renderTarget===S&&k(D),S.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let ot=0;ot<w.__webglFramebuffer[K].length;ot++)i.deleteFramebuffer(w.__webglFramebuffer[K][ot]);else i.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)i.deleteFramebuffer(w.__webglFramebuffer[K]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Q=S.textures;for(let K=0,ot=Q.length;K<ot;K++){let ut=n.get(Q[K]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(Q[K])}n.remove(S)}let B=0;function Z(){B=0}function mt(){return B}function Rt(S){B=S}function vt(){let S=B;return S>=s.maxTextures&&he("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,S}function ct(S){let w=[];return w.push(S.wrapS),w.push(S.wrapT),w.push(S.wrapR||0),w.push(S.magFilter),w.push(S.minFilter),w.push(S.anisotropy),w.push(S.internalFormat),w.push(S.format),w.push(S.type),w.push(S.generateMipmaps),w.push(S.mipmapsAutoUpdate),w.push(S.premultiplyAlpha),w.push(S.flipY),w.push(S.unpackAlignment),w.push(S.colorSpace),w.join()}function Mt(S,w){let D=n.get(S);if(S.isVideoTexture&&dt(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&D.__version!==S.version){let Q=S.image;if(Q===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(D,S,w);return}}else S.isExternalTexture&&(D.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+w)}function Ct(S,w){let D=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){ve(D,S,w);return}else S.isExternalTexture&&(D.__webglTexture=S.sourceTexture?S.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+w)}function At(S,w){let D=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){ve(D,S,w);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+w)}function _t(S,w){let D=n.get(S);if(S.version>0&&D.__version!==S.version){Le(D,S,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+w)}let Ft={[Lr]:i.REPEAT,[Vi]:i.CLAMP_TO_EDGE,[tl]:i.MIRRORED_REPEAT},ie={[He]:i.NEAREST,[bl]:i.NEAREST_MIPMAP_NEAREST,[Nh]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[hf]:i.LINEAR_MIPMAP_NEAREST,[er]:i.LINEAR_MIPMAP_LINEAR},zt={[pf]:i.NEVER,[Hh]:i.ALWAYS,[mf]:i.LESS,[Vh]:i.LEQUAL,[gf]:i.EQUAL,[Gh]:i.GEQUAL,[xf]:i.GREATER,[_f]:i.NOTEQUAL};function Kt(S,w){let D=w.magFilter,Q=w.minFilter;if(w.type===$n&&w.format!==Hi&&w.format!==Ki&&t.has("OES_texture_float_linear")===!1&&((D!==He||Q!==He&&Q!==bl)&&Gi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=He,Q=Q!==He&&Q!==hn&&w.mipmaps.length>0?bl:He),i.texParameteri(S,i.TEXTURE_WRAP_S,Ft[w.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Ft[w.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Ft[w.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ie[D]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ie[Q]),w.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,zt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===He||w.minFilter!==Nh&&w.minFilter!==er||w.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function se(S,w){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,w.addEventListener("dispose",U),I(w));let Q=w.source,K=f.get(Q);K===void 0&&(K={},f.set(Q,K));let ot=ct(w);if(ot!==S.__cacheKey){K[ot]===void 0&&(K[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,D=!0),K[ot].usedTimes++;let ut=K[S.__cacheKey];ut!==void 0&&(K[S.__cacheKey].usedTimes--,ut.usedTimes===0&&N(w)),S.__cacheKey=ot,S.__webglTexture=K[ot].texture}return D}function Zt(S,w,D){return Math.floor(Math.floor(S/D)/w)}function Re(S,w,D,Q){let ot=S.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,D,Q,w.data);else{ot.sort((Et,F)=>Et.start-F.start);let ut=0;for(let Et=1;Et<ot.length;Et++){let F=ot[ut],rt=ot[Et],pt=F.start+F.count,St=Zt(rt.start,w.width,4),Pt=Zt(F.start,w.width,4);rt.start<=pt+1&&St===Pt&&Zt(rt.start+rt.count-1,w.width,4)===St?F.count=Math.max(F.count,rt.start+rt.count-F.start):(++ut,ot[ut]=rt)}ot.length=ut+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Et=0,F=ot.length;Et<F;Et++){let rt=ot[Et],pt=Math.floor(rt.start/4),St=Math.ceil(rt.count/4),Pt=pt%w.width,Dt=Math.floor(pt/w.width),ne=St,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Dt,ne,xt,D,Q,w.data)}S.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function ve(S,w,D){let Q=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=i.TEXTURE_3D);let K=se(S,w),ot=w.source;e.bindTexture(Q,S.__webglTexture,i.TEXTURE0+D);let ut=n.get(ot);if(ot.version!==ut.__version||K===!0){if(e.activeTexture(i.TEXTURE0+D),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let xt=Ae.getPrimaries(Ae.workingColorSpace),fe=w.colorSpace===_s?null:Ae.getPrimaries(w.colorSpace),$t=w.colorSpace===_s||xt===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let et=M(w.image,!1,s.maxTextureSize);et=lt(w,et);let gt=r.convert(w.format,w.colorSpace),Et=r.convert(w.type),F=v(w.internalFormat,gt,Et,w.normalized,w.colorSpace,w.isVideoTexture);Kt(Q,w);let rt,pt=w.mipmaps,St=w.isVideoTexture!==!0,Pt=ut.__version===void 0||K===!0,Dt=ot.dataReady,ne=y(w,et);if(w.isDepthTexture)F=x(w.format===Ki,w.type),Pt&&(St?e.texStorage2D(i.TEXTURE_2D,1,F,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,gt,Et,null));else if(w.isDataTexture)if(pt.length>0){St&&Pt&&e.texStorage2D(i.TEXTURE_2D,ne,F,pt[0].width,pt[0].height);for(let xt=0,fe=pt.length;xt<fe;xt++)rt=pt[xt],St?Dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,gt,Et,rt.data):e.texImage2D(i.TEXTURE_2D,xt,F,rt.width,rt.height,0,gt,Et,rt.data);w.generateMipmaps=!1}else St?(Pt&&e.texStorage2D(i.TEXTURE_2D,ne,F,et.width,et.height),Dt&&Re(w,et,gt,Et)):e.texImage2D(i.TEXTURE_2D,0,F,et.width,et.height,0,gt,Et,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){St&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,F,pt[0].width,pt[0].height,et.depth);for(let xt=0,fe=pt.length;xt<fe;xt++)if(rt=pt[xt],w.format!==Di)if(gt!==null)if(St){if(Dt)if(w.layerUpdates.size>0){let $t=Jh(rt.width,rt.height,w.format,w.type);for(let Ot of w.layerUpdates){let xe=rt.data.subarray(Ot*$t/rt.data.BYTES_PER_ELEMENT,(Ot+1)*$t/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Ot,rt.width,rt.height,1,gt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,et.depth,gt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,F,rt.width,rt.height,et.depth,0,rt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,rt.width,rt.height,et.depth,gt,Et,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,F,rt.width,rt.height,et.depth,0,gt,Et,rt.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{St&&Pt&&e.texStorage2D(i.TEXTURE_2D,ne,F,pt[0].width,pt[0].height);for(let xt=0,fe=pt.length;xt<fe;xt++)rt=pt[xt],w.format!==Di?gt!==null?St?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,gt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,F,rt.width,rt.height,0,rt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,rt.width,rt.height,gt,Et,rt.data):e.texImage2D(i.TEXTURE_2D,xt,F,rt.width,rt.height,0,gt,Et,rt.data)}else if(w.isDataArrayTexture)if(St){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,F,et.width,et.height,et.depth),Dt)if(w.layerUpdates.size>0){let xt=Jh(et.width,et.height,w.format,w.type);for(let fe of w.layerUpdates){let $t=et.data.subarray(fe*xt/et.data.BYTES_PER_ELEMENT,(fe+1)*xt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,et.width,et.height,1,gt,Et,$t)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,gt,Et,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,et.width,et.height,et.depth,0,gt,Et,et.data);else if(w.isData3DTexture)St?(Pt&&e.texStorage3D(i.TEXTURE_3D,ne,F,et.width,et.height,et.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,gt,Et,et.data)):e.texImage3D(i.TEXTURE_3D,0,F,et.width,et.height,et.depth,0,gt,Et,et.data);else if(w.isFramebufferTexture){if(Pt)if(St)e.texStorage2D(i.TEXTURE_2D,ne,F,et.width,et.height);else{let xt=et.width,fe=et.height;for(let $t=0;$t<ne;$t++)e.texImage2D(i.TEXTURE_2D,$t,F,xt,fe,0,gt,Et,null),xt>>=1,fe>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xt=i.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==xt){xt.appendChild(et),d.add(w),xt.onpaint=xe=>{let Ie=xe.changedElements;for(let ke of d)Ie.includes(ke.image)&&(ke.needsUpdate=!0)},xt.requestPaint();return}let fe;try{fe=xt.getElementImageDefaultSize(et)}catch(xe){if(xe.name!=="InvalidStateError")throw xe;xt.requestPaint();return}let $t=Math.ceil(fe.width),Ot=Math.ceil(fe.height);if($t===0||Ot===0)return;(Pt||S.__width!==$t||S.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=$t,S.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:$t,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pt.length>0){if(St&&Pt){let xt=ht(pt[0]);e.texStorage2D(i.TEXTURE_2D,ne,F,xt.width,xt.height)}for(let xt=0,fe=pt.length;xt<fe;xt++)rt=pt[xt],St?Dt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,gt,Et,rt):e.texImage2D(i.TEXTURE_2D,xt,F,gt,Et,rt);w.generateMipmaps=!1}else if(St){if(Pt){let xt=ht(et);e.texStorage2D(i.TEXTURE_2D,ne,F,xt.width,xt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Et,et)}else e.texImage2D(i.TEXTURE_2D,0,F,gt,Et,et);E(w)&&w.mipmapsAutoUpdate===!0&&T(Q),ut.__version=ot.version,w.onUpdate&&w.onUpdate(w)}S.__version=w.version}function Le(S,w,D){if(w.image.length!==6)return;let Q=se(S,w),K=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+D);let ot=n.get(K);if(K.version!==ot.__version||Q===!0){e.activeTexture(i.TEXTURE0+D);let ut=Ae.getPrimaries(Ae.workingColorSpace),it=w.colorSpace===_s?null:Ae.getPrimaries(w.colorSpace),et=w.colorSpace===_s||ut===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let gt=w.isCompressedTexture||w.image[0].isCompressedTexture,Et=w.image[0]&&w.image[0].isDataTexture,F=[];for(let Ot=0;Ot<6;Ot++)!gt&&!Et?F[Ot]=M(w.image[Ot],!0,s.maxCubemapSize):F[Ot]=Et?w.image[Ot].image:w.image[Ot],F[Ot]=lt(w,F[Ot]);let rt=F[0],pt=r.convert(w.format,w.colorSpace),St=r.convert(w.type),Pt=v(w.internalFormat,pt,St,w.normalized,w.colorSpace),Dt=w.isVideoTexture!==!0,ne=ot.__version===void 0||Q===!0,xt=K.dataReady,fe=y(w,rt);Kt(i.TEXTURE_CUBE_MAP,w);let $t;if(w.isDepthTexture){if(Pt=x(w.format===Ki,w.type),ne)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,rt.width,rt.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Pt,rt.width,rt.height,0,pt,St,null)}else if(gt){Dt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Pt,rt.width,rt.height);for(let Ot=0;Ot<6;Ot++){$t=F[Ot].mipmaps;for(let xe=0;xe<$t.length;xe++){let Ie=$t[xe];w.format!==Di?pt!==null?Dt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,xe,0,0,Ie.width,Ie.height,pt,Ie.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,xe,Pt,Ie.width,Ie.height,0,Ie.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,xe,0,0,Ie.width,Ie.height,pt,St,Ie.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,xe,Pt,Ie.width,Ie.height,0,pt,St,Ie.data)}}}else{if($t=w.mipmaps,Dt&&ne){$t.length>0&&fe++;let Ot=ht(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Pt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Et){Dt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,F[Ot].width,F[Ot].height,pt,St,F[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Pt,F[Ot].width,F[Ot].height,0,pt,St,F[Ot].data);for(let xe=0;xe<$t.length;xe++){let ke=$t[xe].image[Ot].image;Dt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,xe+1,0,0,ke.width,ke.height,pt,St,ke.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,xe+1,Pt,ke.width,ke.height,0,pt,St,ke.data)}}else{Dt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,pt,St,F[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Pt,pt,St,F[Ot]);for(let xe=0;xe<$t.length;xe++){let Ie=$t[xe];Dt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,xe+1,0,0,pt,St,Ie.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,xe+1,Pt,pt,St,Ie.image[Ot])}}}E(w)&&w.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ot.__version=K.version,w.onUpdate&&w.onUpdate(w)}S.__version=w.version}function jt(S,w,D,Q,K,ot){let ut=r.convert(D.format,D.colorSpace),it=r.convert(D.type),et=v(D.internalFormat,ut,it,D.normalized,D.colorSpace),gt=n.get(w),Et=n.get(D);if(Et.__renderTarget=w,!gt.__hasExternalTextures){let F=Math.max(1,w.width>>ot),rt=Math.max(1,w.height>>ot);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,ot,et,F,rt,w.depth,0,ut,it,null):e.texImage2D(K,ot,et,F,rt,0,ut,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),z(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,K,Et.__webglTexture,0,j(w)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,K,Et.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(S,w,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),w.depthBuffer){let Q=w.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,ot=x(w.stencilBuffer,K),ut=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;z(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(w),ot,w.width,w.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(w),ot,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ot,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,S)}else{let Q=w.textures;for(let K=0;K<Q.length;K++){let ot=Q[K],ut=r.convert(ot.format,ot.colorSpace),it=r.convert(ot.type),et=v(ot.internalFormat,ut,it,ot.normalized,ot.colorSpace);z(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(w),et,w.width,w.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(w),et,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,et,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(S,w,D){let Q=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(w.depthTexture);K.__renderTarget=w;let ot=Q?w.depthTexture.image[0]:w.depthTexture.image;(!K.__webglTexture||ot.width!==w.width||ot.height!==w.height)&&(ot.width=w.width,ot.height=w.height,w.depthTexture.needsUpdate=!0),Q?_t(w.depthTexture,0):Mt(w.depthTexture,0);let ut=K.__webglTexture,it=j(w),et=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+D:i.TEXTURE_2D,gt=w.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Hi)z(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,ut,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,ut,0);else if(w.depthTexture.format===Ki)z(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,et,ut,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,et,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(S){let w=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==S.depthTexture){let Q=S.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){let K=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),w.__depthDisposeCallback=K}w.__boundDepthTexture=Q}if(S.depthTexture&&!w.__autoAllocateDepthBuffer)if(D)for(let Q=0;Q<6;Q++)Ue(w.__webglFramebuffer[Q],S,Q);else S.texture.mipmaps.length>0?Ue(w.__webglFramebuffer[0],S,0):Ue(w.__webglFramebuffer,S,0);else if(D){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=i.createRenderbuffer(),De(w.__webglDepthbuffer[Q],S,!1);else{let K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}}else if(S.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),De(w.__webglDepthbuffer,S,!1);else{let K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(S,w,D){let Q=n.get(S);w!==void 0&&jt(Q.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Je(S)}function tn(S){let w=S.texture,D=n.get(S),Q=n.get(w);S.addEventListener("dispose",V),I(S);let K=S.textures,ot=S.isWebGLCubeRenderTarget===!0,ut=K.length>1;if(ut||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=w.version,a.memory.textures++),ot){D.__webglFramebuffer=[];for(let it=0;it<6;it++)if(w.mipmaps.length>0){D.__webglFramebuffer[it]=[];for(let et=0;et<w.mipmaps.length;et++)D.__webglFramebuffer[it][et]=i.createFramebuffer()}else D.__webglFramebuffer[it]=i.createFramebuffer()}else{if(w.mipmaps.length>0){D.__webglFramebuffer=[];for(let it=0;it<w.mipmaps.length;it++)D.__webglFramebuffer[it]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(ut)for(let it=0,et=K.length;it<et;it++){let gt=n.get(K[it]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(S.samples>0&&z(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){let et=K[it];D.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[it]);let gt=r.convert(et.format,et.colorSpace),Et=r.convert(et.type),F=v(et.internalFormat,gt,Et,et.normalized,et.colorSpace,S.isXRRenderTarget===!0),rt=j(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,F,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,D.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),De(D.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,w);for(let it=0;it<6;it++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)jt(D.__webglFramebuffer[it][et],S,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,et);else jt(D.__webglFramebuffer[it],S,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(w)?T(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ut){for(let it=0,et=K.length;it<et;it++){let gt=K[it],Et=n.get(gt),F=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(F=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Et.__webglTexture),Kt(F,gt),jt(D.__webglFramebuffer,S,gt,i.COLOR_ATTACHMENT0+it,F,0),E(gt)&&T(F)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(it=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,Q.__webglTexture),Kt(it,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)jt(D.__webglFramebuffer[et],S,w,i.COLOR_ATTACHMENT0,it,et);else jt(D.__webglFramebuffer,S,w,i.COLOR_ATTACHMENT0,it,0);E(w)?T(it):w.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}S.depthBuffer&&Je(S)}function b(S){let w=S.textures;for(let D=0,Q=w.length;D<Q;D++){let K=w[D];if(E(K)&&K.mipmapsAutoUpdate===!0){let ot=A(S),ut=n.get(K).__webglTexture;e.bindTexture(ot,ut),T(ot),e.unbindTexture()}}}let H=[];function tt(S){if(S.samples>0){if(z(S)===!1){let w=S.textures,D=S.width,Q=S.height,K=i.COLOR_BUFFER_BIT,ot=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=n.get(S),it=w.length>1;if(it)for(let gt=0;gt<w.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let gt=0;gt<w.length;gt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);let Et=n.get(w[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,D,Q,0,0,D,Q,K,i.NEAREST),l===!0&&(H.length=0,H.push(i.COLOR_ATTACHMENT0+gt),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&H.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,H))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let gt=0;gt<w.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ut.__webglColorRenderbuffer[gt]);let Et=n.get(w[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&l){let w=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function j(S){return Math.min(s.maxSamples,S.samples)}function z(S){let w=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function dt(S){let w=a.render.frame;c.get(S)!==w&&(c.set(S,w),S.update())}function lt(S,w){let D=S.colorSpace,Q=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==va&&D!==_s&&(Ae.getTransfer(D)===Oe?(Q!==Di||K!==Qn)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",D)),w}function ht(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=vt,this.resetTextureUnits=Z,this.getTextureUnits=mt,this.setTextureUnits=Rt,this.setTexture2D=Mt,this.setTexture2DArray=Ct,this.setTexture3D=At,this.setTextureCube=_t,this.rebindTextures=Fe,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=b,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=z,this.dispose=X}function Ov(i,t){function e(n,s=_s){let r,a=Ae.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===hi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Xn)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===zh)return i.RGB;if(n===Di)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===El)return i.RED_INTEGER;if(n===Bs)return i.RG;if(n===Cl)return i.RG_INTEGER;if(n===Rl)return i.RGBA_INTEGER;if(n===Ga||n===Ha||n===Wa||n===$a)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Il)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Ul||n===Fl||n===Ol||n===kl||n===Xa||n===Bl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nl||n===Ul)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ol)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xa)return r.COMPRESSED_RG11_EAC;if(n===Bl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zl||n===Vl||n===Gl||n===Hl||n===Wl||n===$l||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===Kl||n===jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ql)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jl)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ql)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tc)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===sc||n===qa||n===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ic)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bv=`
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

}`,au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:kv,fragmentShader:Bv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ou=class extends Wi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,_=null,p=typeof XRWebGLBinding<"u",m=new au,g={},M=e.getContextAttributes(),E=null,T=null,A=[],v=[],x=new de,y=null,I=null,P=new Wn;P.viewport=new qe;let U=new Wn;U.viewport=new qe;let V=[P,U],k=new Ml,W=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Mt=A[ct];return Mt===void 0&&(Mt=new kr,A[ct]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(ct){let Mt=A[ct];return Mt===void 0&&(Mt=new kr,A[ct]=Mt),Mt.getGripSpace()},this.getHand=function(ct){let Mt=A[ct];return Mt===void 0&&(Mt=new kr,A[ct]=Mt),Mt.getHandSpace()};function G(ct){let Mt=v.indexOf(ct.inputSource);if(Mt===-1)return;let Ct=A[Mt];Ct!==void 0&&(Ct.update(ct.inputSource,ct.frame,h||a),Ct.dispatchEvent({type:ct.type,data:ct.inputSource}))}function N(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let ct=0;ct<A.length;ct++){let Mt=v[ct];Mt!==null&&(v[ct]=null,A[ct].disconnect(Mt))}W=null,X=null,m.reset();for(let ct in g)delete g[ct];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,T=null,vt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(x.width,x.height,!1),I!==null){let ct=I.camera;ct.fov=I.fov,ct.zoom=I.zoom,ct.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){r=ct,n.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){o=ct,n.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ct){h=ct},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&p&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(ct){if(s=ct,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),M.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(x),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,At=null,_t=null;M.depth&&(_t=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=M.stencil?Ki:Hi,At=M.stencil?nr:hi);let Ft={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new xn(u.textureWidth,u.textureHeight,{format:Di,type:Qn,depthTexture:new Li(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new xn(f.framebufferWidth,f.framebufferHeight,{format:Di,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),vt.setContext(s),vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(ct){for(let Mt=0;Mt<ct.removed.length;Mt++){let Ct=ct.removed[Mt],At=v.indexOf(Ct);At>=0&&(v[At]=null,A[At].disconnect(Ct))}for(let Mt=0;Mt<ct.added.length;Mt++){let Ct=ct.added[Mt],At=v.indexOf(Ct);if(At===-1){for(let Ft=0;Ft<A.length;Ft++)if(Ft>=v.length){v.push(Ct),At=Ft;break}else if(v[Ft]===null){v[Ft]=Ct,At=Ft;break}if(At===-1)break}let _t=A[At];_t&&_t.connect(Ct)}}function B(ct,Mt){Mt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Mt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(s===null)return;let Mt=ct.near,Ct=ct.far;m.texture!==null&&(m.depthNear>0&&(Mt=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),k.near=U.near=P.near=Mt,k.far=U.far=P.far=Ct,(W!==k.near||X!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),W=k.near,X=k.far),k.layers.mask=ct.layers.mask|6,P.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let At=ct.parent,_t=k.cameras;B(k,At);for(let Ft=0;Ft<_t.length;Ft++)B(_t[Ft],At);k.projectionMatrix.copy(P.projectionMatrix),k.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&ct.isPerspectiveCamera&&(I={camera:ct,fov:ct.fov,zoom:ct.zoom}),Z(ct,k,At)};function Z(ct,Mt,Ct){Ct===null?ct.matrix.copy(Mt.matrixWorld):(ct.matrix.copy(Ct.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Mt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Mt.projectionMatrix),ct.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=nl*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ct){l=ct,u!==null&&(u.fixedFoveation=ct),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ct)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(ct){return g[ct]};let mt=null;function Rt(ct,Mt){if(c=Mt.getViewerPose(h||a),_=Mt,c!==null){let Ct=c.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let At=!1;Ct.length!==k.cameras.length&&(k.cameras.length=0,At=!0);for(let zt=0;zt<Ct.length;zt++){let Kt=Ct[zt],se=null;if(f!==null)se=f.getViewport(Kt);else{let Re=d.getViewSubImage(u,Kt);se=Re.viewport,zt===0&&(t.setRenderTargetTextures(T,Re.colorTexture,Re.depthStencilTexture),t.setRenderTarget(T))}let Zt=V[zt];Zt===void 0&&(Zt=new Wn,Zt.layers.enable(zt),Zt.viewport=new qe,V[zt]=Zt),Zt.matrix.fromArray(Kt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Kt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(se.x,se.y,se.width,se.height),zt===0&&(k.matrix.copy(Zt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),At===!0&&k.cameras.push(Zt)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){d=n.getBinding();let zt=d.getDepthInformation(Ct[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(_t&&_t.includes("camera-access")&&p){t.state.unbindTexture(),d=n.getBinding();for(let zt=0;zt<Ct.length;zt++){let Kt=Ct[zt].camera;if(Kt){let se=g[Kt];se||(se=new La,g[Kt]=se);let Zt=d.getCameraImage(Kt);se.sourceTexture=Zt}}}}for(let Ct=0;Ct<A.length;Ct++){let At=v[Ct],_t=A[Ct];At!==null&&_t!==void 0&&_t.update(At,Mt,h||a)}mt&&mt(ct,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),_=null}let vt=new Zf;vt.setAnimationLoop(Rt),this.setAnimationLoop=function(ct){mt=ct},this.dispose=function(){}}},zv=new be,rp=new me;rp.set(-1,0,0,0,1,0,0,0,1);function Vv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,qh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,E,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),p(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,E):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===bn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===bn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let M=t.get(g),E=M.envMap,T=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(zv.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,E){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=E*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function p(m,g){let M=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gv(i,t,e,n){let s={},r={};function a(M,E){let T=E.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,E){let T=s[M.id];T===void 0&&(_(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(M,A);let v=t.render.frame;r[M.id]!==v&&(h(M),r[M.id]=v)}function l(M){let E=i.createBuffer(),T=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function h(M){let E=s[M.id],T=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let v=0,x=T.length;v<x;v++){let y=T[v];if(Array.isArray(y))for(let I=0,P=y.length;I<P;I++)c(y[I],v,I,A);else c(y,v,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(M,E,T,A){if(u(M,E,T,A)===!0){let v=M.__offset,x=M.value;if(Array.isArray(x)){let y=0;for(let I=0;I<x.length;I++){let P=x[I],U=p(P,!0);d(P,M.__data,y),y+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,M.__data)}}function d(M,E,T){typeof M=="number"||typeof M=="boolean"?E[T]=M:M.isMatrix3?(E[T]=M.elements[0],E[T+1]=M.elements[1],E[T+2]=M.elements[2],E[T+3]=0,E[T+4]=M.elements[3],E[T+5]=M.elements[4],E[T+6]=M.elements[5],E[T+7]=0,E[T+8]=M.elements[6],E[T+9]=M.elements[7],E[T+10]=M.elements[8],E[T+11]=0):ArrayBuffer.isView(M)?E.set(M.subarray(0,E.length-T),T):M.toArray(E,T)}function u(M,E,T,A){let v=M.value,x=E+"_"+T;if(Array.isArray(v)){A[x]===void 0&&(A[x]=[]);let y=A[x],I=!1;for(let P=0;P<v.length;P++)f(v[P],y,P)===!0&&(I=!0);return I}return f(v,A,x)}function f(M,E,T){if(E[T]===void 0)return typeof M=="number"||typeof M=="boolean"?E[T]=M:ArrayBuffer.isView(M)?E[T]=M.slice():E[T]=M.clone(),!0;{let A=E[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function _(M){let E=M.uniforms,T=0,A=16;for(let x=0,y=E.length;x<y;x++){let I=Array.isArray(E[x])?E[x]:[E[x]];for(let P=0,U=I.length;P<U;P++){let V=I[P],k=Array.isArray(V.value)?V.value:[V.value],W=Array.isArray(E[x])||Array.isArray(V.value),X=T;for(let N=0,O=k.length;N<O;N++){let B=k[N],Z=p(B,W),mt=T%A,Rt=mt%Z.boundary,vt=mt+Rt;T+=Rt,vt!==0&&A-vt<Z.storage&&(T+=A-vt),N===0&&(X=T),T+=Z.storage}let G=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new G((T-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}let v=T%A;return v>0&&(T+=A-v),M.__size=T,M.__cache={},this}function p(M,E){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):he("WebGLRenderer: Unsupported uniform value type.",M),E===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(M){let E=M.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}var Hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function Wv(){return ji===null&&(ji=new Ea(Hv,16,16,Bs,Xn),ji.name="DFG_LUT",ji.minFilter=hn,ji.magFilter=hn,ji.wrapS=Vi,ji.wrapT=Vi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var dc=class{constructor(t={}){let{canvas:e=yf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Qn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let p=f,m=new Set([Rl,Cl,El]),g=new Set([Qn,hi,$r,nr,Sl,Tl]),M=new Uint32Array(4),E=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,v=null,x=[],y=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,U=!1,V=null,k=null,W=null,X=null;this._outputColorSpace=nn;let G=0,N=0,O=null,B=-1,Z=null,mt=new qe,Rt=new qe,vt=null,ct=new ee(0),Mt=0,Ct=e.width,At=e.height,_t=1,Ft=null,ie=null,zt=new qe(0,0,Ct,At),Kt=new qe(0,0,Ct,At),se=!1,Zt=new Ls,Re=new al,ve=!1,Le=!1,jt=new be,De=new st,Ue=new qe,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function tn(){return O===null?_t:1}let b=n;function H(R,q){return e.getContext(R,q)}let tt,j,z,dt,lt,ht,S,w,D,Q,K,ot,ut,it,et,gt,Et,F,rt,pt,St,Pt,Dt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),b===null){let q="webgl2";if(b=H(q,R),b===null)throw H(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(R){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),le("WebGLRenderer: "+R.message),R}function ne(){tt=new e_(b),tt.init(),St=new Ov(b,tt),j=new Wx(b,tt,t,St),z=new Uv(b,tt),j.reversedDepthBuffer&&u&&z.buffers.depth.setReversed(!0),k=b.createFramebuffer(),W=b.createFramebuffer(),X=b.createFramebuffer(),dt=new s_(b),lt=new Mv,ht=new Fv(b,tt,z,lt,j,St,dt),S=new t_(P),w=new ig(b),Pt=new Gx(b,w),D=new n_(b,w,dt,Pt),Q=new a_(b,D,w,Pt,dt),F=new r_(b,j,ht),et=new $x(lt),K=new yv(P,S,tt,j,Pt,et),ot=new Vv(P,lt),ut=new wv,it=new Rv(tt),Et=new Vx(P,S,z,Q,_,l),gt=new Nv(P,Q,j),Dt=new Gv(b,dt,j,z),rt=new Hx(b,tt,dt),pt=new i_(b,tt,dt),dt.programs=K.programs,P.capabilities=j,P.extensions=tt,P.properties=lt,P.renderLists=ut,P.shadowMap=gt,P.state=z,P.info=dt}p!==Qn&&(I=new l_(p,e.width,e.height,o,s,r));let xt=new ou(P,b);this.xr=xt,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let R=tt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=tt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(R){R===void 0||R===_t||(_t=R,this.setSize(Ct,At,!1))},this.getSize=function(R){return R.set(Ct,At)},this.setSize=function(R,q,at=!0){if(xt.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=R,At=q,e.width=Math.floor(R*_t),e.height=Math.floor(q*_t),at===!0&&(e.style.width=R+"px",e.style.height=q+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(Ct*_t,At*_t).floor()},this.setDrawingBufferSize=function(R,q,at){Ct=R,At=q,_t=at,e.width=Math.floor(R*at),e.height=Math.floor(q*at),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,R,q)},this.setEffects=function(R){if(p===Qn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let q=0;q<R.length;q++)if(R[q].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(mt)},this.getViewport=function(R){return R.copy(zt)},this.setViewport=function(R,q,at,Y){R.isVector4?zt.set(R.x,R.y,R.z,R.w):zt.set(R,q,at,Y),z.viewport(mt.copy(zt).multiplyScalar(tn()).round())},this.getScissor=function(R){return R.copy(Kt)},this.setScissor=function(R,q,at,Y){R.isVector4?Kt.set(R.x,R.y,R.z,R.w):Kt.set(R,q,at,Y),z.scissor(Rt.copy(Kt).multiplyScalar(tn()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(R){z.setScissorTest(se=R)},this.setOpaqueSort=function(R){Ft=R},this.setTransparentSort=function(R){ie=R},this.getClearColor=function(R){return R.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,at=!0){let Y=0;if(R){let nt=!1;if(O!==null){let Tt=O.texture.format;nt=m.has(Tt)}if(nt){let Tt=O.texture.type,Bt=g.has(Tt),Nt=Et.getClearColor(),Lt=Et.getClearAlpha(),Qt=Nt.r,ae=Nt.g,ye=Nt.b;Bt?(M[0]=Qt,M[1]=ae,M[2]=ye,M[3]=Lt,b.clearBufferuiv(b.COLOR,0,M)):(E[0]=Qt,E[1]=ae,E[2]=ye,E[3]=Lt,b.clearBufferiv(b.COLOR,0,E))}else Y|=b.COLOR_BUFFER_BIT}q&&(Y|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(Y|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&b.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),V=R},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),I!==null&&I.dispose(),Et.dispose(),ut.dispose(),it.dispose(),ht.dispose(),lt.dispose(),S.dispose(),Q.dispose(),D.dispose(),Pt.dispose(),Dt.dispose(),K.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",ei),xt.removeEventListener("sessionend",fr),Yn.stop()};function fe(R){R.preventDefault(),$h("WebGLRenderer: Context Lost."),U=!0}function $t(){$h("WebGLRenderer: Context Restored."),U=!1;let R=dt.autoReset,q=gt.enabled,at=gt.autoUpdate,Y=gt.needsUpdate,nt=gt.type;ne(),dt.autoReset=R,gt.enabled=q,gt.autoUpdate=at,gt.needsUpdate=Y,gt.type=nt}function Ot(R){le("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function xe(R){let q=R.target;q.removeEventListener("dispose",xe),Ie(q)}function Ie(R){ke(R),lt.remove(R)}function ke(R){let q=lt.get(R).programs;q!==void 0&&(q.forEach(function(at){K.releaseProgram(at)}),(R.isShaderMaterial||R.isNodeMaterial)&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,at,Y,nt,Tt){q===null&&(q=Je);let Bt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Nt=Nn(R,q,at,Y,nt);z.setMaterial(Y,Bt);let Lt=at.index,Qt=1;if(Y.wireframe===!0){if(Lt=D.getWireframeAttribute(at),Lt===void 0)return;Qt=2}let ae=at.drawRange,ye=at.attributes.position,Xt=ae.start*Qt,pe=(ae.start+ae.count)*Qt;Tt!==null&&(Xt=Math.max(Xt,Tt.start*Qt),pe=Math.min(pe,(Tt.start+Tt.count)*Qt)),Lt!==null?(Xt=Math.max(Xt,0),pe=Math.min(pe,Lt.count)):ye!=null&&(Xt=Math.max(Xt,0),pe=Math.min(pe,ye.count));let ce=pe-Xt;if(ce<0||ce===1/0)return;Pt.setup(nt,Y,Nt,at,Lt);let ge,Me=rt;if(Lt!==null&&(ge=w.get(Lt),Me=pt,Me.setIndex(ge)),nt.isMesh)Y.wireframe===!0?(z.setLineWidth(Y.wireframeLinewidth*tn()),Me.setMode(b.LINES)):Me.setMode(b.TRIANGLES);else if(nt.isLine){let fn=Y.linewidth;fn===void 0&&(fn=1),z.setLineWidth(fn*tn()),nt.isLineSegments?Me.setMode(b.LINES):nt.isLineLoop?Me.setMode(b.LINE_LOOP):Me.setMode(b.LINE_STRIP)}else nt.isPoints?Me.setMode(b.POINTS):nt.isSprite&&Me.setMode(b.TRIANGLES);if(nt.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Me.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let fn=nt._multiDrawStarts,qt=nt._multiDrawCounts,Ke=nt._multiDrawCount,oe=Lt?w.get(Lt).bytesPerElement:1,pn=lt.get(Y).currentProgram.getUniforms();for(let je=0;je<Ke;je++)pn.setValue(b,"_gl_DrawID",je),Me.render(fn[je]/oe,qt[je])}else if(nt.isInstancedMesh)Me.renderInstances(Xt,ce,nt.count);else if(at.isInstancedBufferGeometry){let fn=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,qt=Math.min(at.instanceCount,fn);Me.renderInstances(Xt,ce,qt)}else Me.render(Xt,ce)};function Ni(R,q,at,Y){V!==null&&R.isNodeMaterial&&V.setObject(Y,R),ve===!0&&et.setState(R,at,!1),R.transparent===!0&&R.side===bi&&R.forceSinglePass===!1?(R.side=bn,R.needsUpdate=!0,zn(R,q,Y),R.side=Fs,R.needsUpdate=!0,zn(R,q,Y),R.side=bi):zn(R,q,Y)}this.compile=function(R,q,at=null){at===null&&(at=R),V!==null&&V.renderStart(R,q,at),v=it.get(at),v.init(q),y.push(v),at.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(v.pushLight(nt),nt.castShadow&&v.pushShadow(nt))}),R!==at&&R.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(v.pushLight(nt),nt.castShadow&&v.pushShadow(nt))}),v.setupLights(),V!==null&&V.updateLights(v.state.lightsArray),Le=this.localClippingEnabled,ve=et.init(this.clippingPlanes,Le),ve===!0&&et.setGlobalState(this.clippingPlanes,q),V!==null&&gt.render(v.state.shadowsArray,at,q);let Y=new Set;return R.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Tt=nt.material;if(Tt)if(Array.isArray(Tt))for(let Bt=0;Bt<Tt.length;Bt++){let Nt=Tt[Bt];Ni(Nt,at,q,nt),Y.add(Nt)}else Ni(Tt,at,q,nt),Y.add(Tt)}),v=y.pop(),V!==null&&V.renderEnd(),Y},this.compileAsync=function(R,q,at=null){let Y=this.compile(R,q,at);return new Promise(nt=>{function Tt(){if(Y.forEach(function(Bt){let Lt=lt.get(Bt).currentProgram;(Lt===void 0||Lt.isReady())&&Y.delete(Bt)}),Y.size===0){nt(R);return}setTimeout(Tt,10)}tt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Rn=null;function In(R){Rn&&Rn(R)}function ei(){Yn.stop()}function fr(){Yn.start()}let Yn=new Zf;Yn.setAnimationLoop(In),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(R){Rn=R,xt.setAnimationLoop(R),R===null?Yn.stop():Yn.start()},xt.addEventListener("sessionstart",ei),xt.addEventListener("sessionend",fr),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;V!==null&&V.renderStart(R,q);let at=xt.enabled===!0&&xt.isPresenting===!0,Y=I!==null&&(O===null||at)&&I.begin(P,O);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(q),q=xt.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,q,O),v=it.get(R,y.length),v.init(q),v.state.textureUnits=ht.getTextureUnits(),y.push(v),jt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Re.setFromArrayCamera(q):Zt.setFromProjectionMatrix(jt,_i,q.reversedDepth),Le=this.localClippingEnabled,ve=et.init(this.clippingPlanes,Le),A=ut.get(R,x.length),A.init(),x.push(A),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Bt=P.xr.getDepthSensingMesh();Bt!==null&&Ai(Bt,q,-1/0,P.sortObjects)}Ai(R,q,0,P.sortObjects),A.finish(),V!==null&&V.updateLights(v.state.lightsArray),P.sortObjects===!0&&A.sort(Ft,ie),Fe=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Fe&&Et.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),ve===!0&&et.beginShadows();let nt=v.state.shadowsArray;if(gt.render(nt,R,q),ve===!0&&et.endShadows(),(Y&&I.hasRenderPass())===!1){let Bt=A.opaque,Nt=A.transmissive;if(v.setupLights(),q.isArrayCamera){let Lt=q.cameras;if(Nt.length>0)for(let Qt=0,ae=Lt.length;Qt<ae;Qt++){let ye=Lt[Qt];Zn(Bt,Nt,R,ye)}Fe&&Et.render(R);for(let Qt=0,ae=Lt.length;Qt<ae;Qt++){let ye=Lt[Qt];re(A,R,ye,ye.viewport)}}else Nt.length>0&&Zn(Bt,Nt,R,q),Fe&&Et.render(R),re(A,R,q)}O!==null&&N===0&&(ht.updateMultisampleRenderTarget(O),ht.updateRenderTargetMipmap(O)),Y&&I.end(P),R.isScene===!0&&R.onAfterRender(P,R,q),Pt.resetDefaultState(),B=-1,Z=null,y.pop(),y.length>0?(v=y[y.length-1],ht.setTextureUnits(v.state.textureUnits),ve===!0&&et.setGlobalState(P.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,V!==null&&V.renderEnd()};function Ai(R,q,at,Y){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){let Bt=q.isArrayCamera?Re:Zt;if(!R.frustumCulled||R.intersectsFrustum(Bt)){Y&&Ue.setFromMatrixPosition(R.matrixWorld).applyMatrix4(jt);let Nt=Q.update(R),Lt=R.material;Lt.visible&&A.push(R,Nt,Lt,at,Ue.z,null,q)}}else if(R.isMesh||R.isLine||R.isPoints){let Bt=q.isArrayCamera?Re:Zt;if(!R.frustumCulled||R.intersectsFrustum(Bt)){let Nt=Q.update(R),Lt=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ue.copy(R.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Ue.copy(Nt.boundingSphere.center)),Ue.applyMatrix4(R.matrixWorld).applyMatrix4(jt)),Array.isArray(Lt)){let Qt=Nt.groups;for(let ae=0,ye=Qt.length;ae<ye;ae++){let Xt=Qt[ae],pe=Lt[Xt.materialIndex];pe&&pe.visible&&A.push(R,Nt,pe,at,Ue.z,Xt,q)}}else Lt.visible&&A.push(R,Nt,Lt,at,Ue.z,null,q)}}}let Tt=R.children;for(let Bt=0,Nt=Tt.length;Bt<Nt;Bt++)Ai(Tt[Bt],q,at,Y)}function re(R,q,at,Y){let{opaque:nt,transmissive:Tt,transparent:Bt}=R;v.setupLightsView(at),ve===!0&&et.setGlobalState(P.clippingPlanes,at),Y&&z.viewport(mt.copy(Y)),nt.length>0&&Pn(nt,q,at),Tt.length>0&&Pn(Tt,q,at),Bt.length>0&&Pn(Bt,q,at),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Zn(R,q,at,Y){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[Y.id]===void 0){let Xt=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[Y.id]=new xn(1,1,{generateMipmaps:!0,type:Xt?Xn:Qn,minFilter:er,samples:Math.max(4,j.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Tt=v.state.transmissionRenderTarget[Y.id],Bt=Y.viewport||mt;Tt.setSize(Bt.z*P.transmissionResolutionScale,Bt.w*P.transmissionResolutionScale);let Nt=P.getRenderTarget(),Lt=P.getActiveCubeFace(),Qt=P.getActiveMipmapLevel();P.setRenderTarget(Tt),P.getClearColor(ct),Mt=P.getClearAlpha(),Mt<1&&P.setClearColor(16777215,.5),P.clear(),Fe&&Et.render(at);let ae=P.toneMapping;P.toneMapping=Ji;let ye=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),v.setupLightsView(Y),ve===!0&&et.setGlobalState(P.clippingPlanes,Y),Pn(R,at,Y),ht.updateMultisampleRenderTarget(Tt),ht.updateRenderTargetMipmap(Tt),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let pe=0,ce=q.length;pe<ce;pe++){let ge=q[pe],{object:Me,geometry:fn,material:qt,group:Ke}=ge;if(qt.side===bi&&Me.layers.test(Y.layers)){let oe=qt.side;qt.side=bn,qt.needsUpdate=!0,Bn(Me,at,Y,fn,qt,Ke),qt.side=oe,qt.needsUpdate=!0,Xt=!0}}Xt===!0&&(ht.updateMultisampleRenderTarget(Tt),ht.updateRenderTargetMipmap(Tt))}P.setRenderTarget(Nt,Lt,Qt),P.setClearColor(ct,Mt),ye!==void 0&&(Y.viewport=ye),P.toneMapping=ae}function Pn(R,q,at){let Y=q.isScene===!0?q.overrideMaterial:null;for(let nt=0,Tt=R.length;nt<Tt;nt++){let Bt=R[nt],{object:Nt,geometry:Lt,group:Qt}=Bt,ae=Bt.material;ae.allowOverride===!0&&Y!==null&&(ae=Y),Nt.layers.test(at.layers)&&Bn(Nt,q,at,Lt,ae,Qt)}}function Bn(R,q,at,Y,nt,Tt){V!==null&&nt.isNodeMaterial&&V.setObject(R,nt),R.onBeforeRender(P,q,at,Y,nt,Tt),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),nt.onBeforeRender(P,q,at,Y,R,Tt),nt.transparent===!0&&nt.side===bi&&nt.forceSinglePass===!1?(nt.side=bn,nt.needsUpdate=!0,P.renderBufferDirect(at,q,Y,nt,R,Tt),nt.side=Fs,nt.needsUpdate=!0,P.renderBufferDirect(at,q,Y,nt,R,Tt),nt.side=bi):P.renderBufferDirect(at,q,Y,nt,R,Tt),R.onAfterRender(P,q,at,Y,nt,Tt)}function ni(R){let q=0;for(let at of R)at.texture!==null&&q++;return q}function zn(R,q,at){q.isScene!==!0&&(q=Je);let Y=lt.get(R),nt=v.state.lights,Tt=v.state.shadowsArray,Bt=nt.state.version,Nt=K.getParameters(R,nt.state,Tt,q,at,v.state.lightProbeGridArray),Lt=K.getProgramCacheKey(Nt),Qt=Y.programs;Y.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?q.environment:null,Y.fog=q.fog;let ae=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Y.envMap=S.get(R.envMap||Y.environment,ae),Y.envMapRotation=Y.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,Qt===void 0&&(R.addEventListener("dispose",xe),Qt=new Map,Y.programs=Qt,Y.programVariants=new Map);let ye=Qt.get(Lt);if(ye!==void 0){if(Y.currentProgram===ye&&Y.lightsStateVersion===Bt)return Vn(R,Nt),ye}else Nt.uniforms=K.getUniforms(R),V!==null&&R.isNodeMaterial&&V.build(R,at,Nt),R.onBeforeCompile(Nt,P),ye=K.acquireProgram(Nt,Lt),Qt.set(Lt,ye),Y.uniforms=Nt.uniforms;let Xt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Xt.clippingPlanes=et.uniform),Vn(R,Nt),Y.needsLights=ii(R),Y.lightsStateVersion=Bt,Y.needsLights&&(Xt.ambientLightColor.value=nt.state.ambient,Xt.sunLights.value=nt.state.sun,Xt.sunLightShadows.value=nt.state.sunShadow,Xt.directionalLights.value=nt.state.directional,Xt.directionalLightShadows.value=nt.state.directionalShadow,Xt.spotLights.value=nt.state.spot,Xt.spotLightShadows.value=nt.state.spotShadow,Xt.rectAreaLights.value=nt.state.rectArea,Xt.ltc_1.value=nt.state.rectAreaLTC1,Xt.ltc_2.value=nt.state.rectAreaLTC2,Xt.pointLights.value=nt.state.point,Xt.pointLightShadows.value=nt.state.pointShadow,Xt.hemisphereLights.value=nt.state.hemi,Xt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Xt.sunShadowCascade.value=nt.state.sunShadowCascade,Xt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Xt.spotLightMatrix.value=nt.state.spotLightMatrix,Xt.spotLightMap.value=nt.state.spotLightMap,Xt.pointShadowMatrix.value=nt.state.pointShadowMatrix),Y.numLightProbeGrids=ni(v.state.lightProbeGridArray),Y.currentProgram=ye,Y.uniformsList=null,ye}function pi(R,q,at,Y,nt){let Tt=lt.get(R),Bt=Tt.currentProgram.id+","+Y+","+nt,Nt=Tt.programVariants.get(Bt);return Nt===void 0?(Nt=zn(R,q,at),Tt.programVariants.set(Bt,Nt)):(Tt.currentProgram=Nt,Tt.uniformsList=null,Tt.outputColorSpace=Y,Tt.toneMapping=nt),Nt}function $e(R){if(R.uniformsList===null){let q=R.currentProgram.getUniforms();R.uniformsList=Xr.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Vn(R,q){let at=lt.get(R);at.outputColorSpace=q.outputColorSpace,at.batching=q.batching,at.batchingColor=q.batchingColor,at.instancing=q.instancing,at.instancingColor=q.instancingColor,at.instancingMorph=q.instancingMorph,at.skinning=q.skinning,at.morphTargets=q.morphTargets,at.morphNormals=q.morphNormals,at.morphColors=q.morphColors,at.morphTargetsCount=q.morphTargetsCount,at.numClippingPlanes=q.numClippingPlanes,at.numIntersection=q.numClipIntersection,at.vertexAlphas=q.vertexAlphas,at.vertexTangents=q.vertexTangents,at.toneMapping=q.toneMapping}function Nn(R,q,at,Y,nt){q.isScene!==!0&&(q=Je),ht.resetTextureUnits();let Tt=q.fog,Bt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?q.environment:null,Nt=O===null?P.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ae.workingColorSpace,Lt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Qt=S.get(Y.envMap||Bt,Lt),ae=Y.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ye=!!at.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Xt=!!at.morphAttributes.position,pe=!!at.morphAttributes.normal,ce=!!at.morphAttributes.color,ge=Ji;Y.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ge=P.toneMapping);let Me=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,fn=Me!==void 0?Me.length:0,qt=lt.get(Y),Ke=v.state.lights;if(ve===!0&&(Le===!0||R!==Z)){let ze=R===Z&&Y.id===B;et.setState(Y,R,ze)}let oe=!1,pn=!1;Y.version===qt.__version?qt.needsLights&&qt.lightsStateVersion!==Ke.state.version||nt.isBatchedMesh&&qt.batching===!1||!nt.isBatchedMesh&&qt.batching===!0||nt.isBatchedMesh&&qt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&qt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&qt.instancing===!1||!nt.isInstancedMesh&&qt.instancing===!0||nt.isSkinnedMesh&&qt.skinning===!1||!nt.isSkinnedMesh&&qt.skinning===!0||nt.isInstancedMesh&&qt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&qt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&qt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&qt.instancingMorph===!1&&nt.morphTexture!==null||qt.envMap!==Qt||Y.fog===!0&&qt.fog!==Tt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==et.numPlanes||qt.numIntersection!==et.numIntersection)||qt.vertexAlphas!==ae||qt.vertexTangents!==ye||qt.morphTargets!==Xt||qt.morphNormals!==pe||qt.morphColors!==ce||qt.morphTargetsCount!==fn||qt.numLightProbeGrids!==ni(v.state.lightProbeGridArray)?oe=!0:(qt.outputColorSpace!==Nt||qt.toneMapping!==ge)&&(pn=!0):(oe=!0,qt.__version=Y.version);let je=qt.currentProgram;(oe===!0||pn===!0)&&(je=pn===!0?pi(Y,q,nt,Nt,ge):zn(Y,q,nt),V&&Y.isNodeMaterial&&V.onUpdateProgram(Y,je,qt));let cs=!1,mi=!1,Ui=!1,Te=je.getUniforms(),on=qt.uniforms;if(z.useProgram(je.program)&&(cs=!0,mi=!0,Ui=!0),Y.id!==B&&(B=Y.id,mi=!0),cs||Z!==R){z.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Te.setValue(b,"projectionMatrix",R.projectionMatrix),Te.setValue(b,"viewMatrix",R.matrixWorldInverse);let en=Te.map.cameraPosition;en!==void 0&&en.setValue(b,De.setFromMatrixPosition(R.matrixWorld)),j.logarithmicDepthBuffer&&Te.setValue(b,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Te.setValue(b,"isOrthographic",R.isOrthographicCamera===!0),Z!==R&&(Z=R,mi=!0,Ui=!0)}if(qt.needsLights&&(Ke.state.sunShadowMap.length>0&&Te.setValue(b,"sunShadowMap",Ke.state.sunShadowMap,ht),Ke.state.directionalShadowMap.length>0&&Te.setValue(b,"directionalShadowMap",Ke.state.directionalShadowMap,ht),Ke.state.spotShadowMap.length>0&&Te.setValue(b,"spotShadowMap",Ke.state.spotShadowMap,ht),Ke.state.pointShadowMap.length>0&&Te.setValue(b,"pointShadowMap",Ke.state.pointShadowMap,ht)),nt.isSkinnedMesh){Te.setOptional(b,nt,"bindMatrix"),Te.setOptional(b,nt,"bindMatrixInverse");let ze=nt.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),Te.setValue(b,"boneTexture",ze.boneTexture,ht))}nt.isBatchedMesh&&(Te.setOptional(b,nt,"batchingTexture"),Te.setValue(b,"batchingTexture",nt._matricesTexture,ht),Te.setOptional(b,nt,"batchingIdTexture"),Te.setValue(b,"batchingIdTexture",nt._indirectTexture,ht),Te.setOptional(b,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Te.setValue(b,"batchingColorTexture",nt._colorsTexture,ht));let Be=at.morphAttributes;if((Be.position!==void 0||Be.normal!==void 0||Be.color!==void 0)&&F.update(nt,at,je),(mi||qt.receiveShadow!==nt.receiveShadow)&&(qt.receiveShadow=nt.receiveShadow,Te.setValue(b,"receiveShadow",nt.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&q.environment!==null&&(on.envMapIntensity.value=q.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Wv()),mi){if(Te.setValue(b,"toneMappingExposure",P.toneMappingExposure),qt.needsLights&&Gn(on,Ui),Tt&&Y.fog===!0&&ot.refreshFogUniforms(on,Tt),ot.refreshMaterialUniforms(on,Y,_t,At,v.state.transmissionRenderTarget[R.id]),qt.needsLights&&qt.numLightProbeGrids>0){let ze=T,en=0;for(let Hn of v.state.lightProbeGridArray)Hn.texture!==null&&(ze.textures[en]=Hn.texture,ze.min[en]=Hn.boundingBox.min,ze.max[en]=Hn.boundingBox.max,ze.resolution[en]=Hn.resolution,ze.intensity[en]=Hn.intensity,en++);for(let Hn in ze)ze[Hn].length=en;on.probesSH.value=ze.textures,on.probesMin.value=ze.min,on.probesMax.value=ze.max,on.probesResolution.value=ze.resolution,on.probesIntensity.value=ze.intensity}Xr.upload(b,$e(qt),on,ht)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Xr.upload(b,$e(qt),on,ht),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Te.setValue(b,"center",nt.center),Te.setValue(b,"modelViewMatrix",nt.modelViewMatrix),Te.setValue(b,"normalMatrix",nt.normalMatrix),Te.setValue(b,"modelMatrix",nt.matrixWorld),Y.uniformsGroups!==void 0){let ze=Y.uniformsGroups;for(let en=0,Hn=ze.length;en<Hn;en++){let aa=ze[en];Dt.update(aa,je),Dt.bind(aa,je)}}return je}function Gn(R,q){R.ambientLightColor.needsUpdate=q,R.sunLights.needsUpdate=q,R.sunLightShadows.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function ii(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(R,q,at){let Y=lt.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),lt.get(R.texture).__webglTexture=q,lt.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:at,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){let at=lt.get(R);at.__webglFramebuffer=q,at.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(R,q=0,at=0){O=R,G=q,N=at;let Y=null,nt=!1,Tt=!1;if(R){let Nt=lt.get(R);if(Nt.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(b.FRAMEBUFFER,Nt.__webglFramebuffer),mt.copy(R.viewport),Rt.copy(R.scissor),vt=R.scissorTest,z.viewport(mt),z.scissor(Rt),z.setScissorTest(vt),B=-1;return}else if(Nt.__webglFramebuffer===void 0)ht.setupRenderTarget(R);else if(Nt.__hasExternalTextures)ht.rebindTextures(R,lt.get(R.texture).__webglTexture,lt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ae=R.depthTexture;if(Nt.__boundDepthTexture!==ae){if(ae!==null&&lt.has(ae)&&(R.width!==ae.image.width||R.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ht.setupDepthRenderbuffer(R)}}let Lt=R.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(Tt=!0);let Qt=lt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qt[q])?Y=Qt[q][at]:Y=Qt[q],nt=!0):R.samples>0&&ht.useMultisampledRTT(R)===!1?Y=lt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qt)?Y=Qt[at]:Y=Qt,mt.copy(R.viewport),Rt.copy(R.scissor),vt=R.scissorTest}else mt.copy(zt).multiplyScalar(_t).round(),Rt.copy(Kt).multiplyScalar(_t).round(),vt=se;if(at!==0&&(Y=k),z.bindFramebuffer(b.FRAMEBUFFER,Y)&&z.drawBuffers(R,Y),z.viewport(mt),z.scissor(Rt),z.setScissorTest(vt),nt){let Nt=lt.get(R.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+q,Nt.__webglTexture,at)}else if(Tt){let Nt=q;for(let Lt=0;Lt<R.textures.length;Lt++){let Qt=lt.get(R.textures[Lt]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+Lt,Qt.__webglTexture,at,Nt)}}else if(R!==null&&at!==0){let Nt=lt.get(R.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Nt.__webglTexture,at)}B=-1};function ls(R){let q=lt.get(R);return(q.__readFormat!==R.format||q.__readType!==R.type)&&(q.__readFormat=R.format,q.__readType=R.type,q.__formatReadable=j.textureFormatReadable(R.format),q.__typeReadable=j.textureTypeReadable(R.type)),q}this.readRenderTargetPixels=function(R,q,at,Y,nt,Tt,Bt,Nt=0){if(!(R&&R.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Lt=Lt[Bt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt){let Qt=z.getBoundFramebuffer(b.READ_FRAMEBUFFER);z.bindFramebuffer(b.READ_FRAMEBUFFER,Lt);try{let ae=R.textures[Nt],ye=ae.format,Xt=ae.type;R.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Nt);let pe=ls(ae);if(pe.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pe.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-Y&&at>=0&&at<=R.height-nt&&b.readPixels(q,at,Y,nt,St.convert(ye),St.convert(Xt),Tt)}finally{z.bindFramebuffer(b.READ_FRAMEBUFFER,Qt)}}},this.readRenderTargetPixelsAsync=async function(R,q,at,Y,nt,Tt,Bt,Nt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=lt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Lt=Lt[Bt]),Array.isArray(Lt)&&(Lt=Lt[0]),Lt)if(q>=0&&q<=R.width-Y&&at>=0&&at<=R.height-nt){let Qt=z.getBoundFramebuffer(b.READ_FRAMEBUFFER);z.bindFramebuffer(b.READ_FRAMEBUFFER,Lt);let ae=R.textures[Nt],ye=ae.format,Xt=ae.type;R.textures.length>1&&b.readBuffer(b.COLOR_ATTACHMENT0+Nt);let pe=ls(ae);if(pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,ce),b.bufferData(b.PIXEL_PACK_BUFFER,Tt.byteLength,b.STREAM_READ),b.readPixels(q,at,Y,nt,St.convert(ye),St.convert(Xt),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(b.READ_FRAMEBUFFER,Qt);let ge=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await bf(b,ge,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,ce),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,Tt),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(ce),b.deleteSync(ge),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,at=0){let Y=Math.pow(2,-at),nt=Math.floor(R.image.width*Y),Tt=Math.floor(R.image.height*Y),Bt=q!==null?q.x:0,Nt=q!==null?q.y:0;ht.setTexture2D(R,0),z.activeTexture(b.TEXTURE0),b.copyTexSubImage2D(b.TEXTURE_2D,at,0,0,Bt,Nt,nt,Tt),z.unbindTexture()},this.copyTextureToTexture=function(R,q,at=null,Y=null,nt=0,Tt=0){let Bt,Nt,Lt,Qt,ae,ye,Xt,pe,ce,ge=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if(at!==null)Bt=at.max.x-at.min.x,Nt=at.max.y-at.min.y,Lt=at.isBox3?at.max.z-at.min.z:1,Qt=at.min.x,ae=at.min.y,ye=at.isBox3?at.min.z:0;else{let Te=Math.pow(2,-nt);Bt=Math.floor(R.width*Te),Nt=Math.floor(R.height*Te),R.isDataArrayTexture?Lt=ge.depth:R.isData3DTexture?Lt=Math.floor(ge.depth*Te):Lt=1,Qt=0,ae=0,ye=0}Y!==null?(Xt=Y.x,pe=Y.y,ce=Y.z):(Xt=0,pe=0,ce=0);let Me=St.convert(q.format),fn=St.convert(q.type),qt;q.isData3DTexture?(ht.setTexture3D(q,0),qt=b.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ht.setTexture2DArray(q,0),qt=b.TEXTURE_2D_ARRAY):(ht.setTexture2D(q,0),qt=b.TEXTURE_2D),z.activeTexture(b.TEXTURE0),z.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(b.UNPACK_ALIGNMENT,q.unpackAlignment);let Ke=z.getParameter(b.UNPACK_ROW_LENGTH),oe=z.getParameter(b.UNPACK_IMAGE_HEIGHT),pn=z.getParameter(b.UNPACK_SKIP_PIXELS),je=z.getParameter(b.UNPACK_SKIP_ROWS),cs=z.getParameter(b.UNPACK_SKIP_IMAGES);z.pixelStorei(b.UNPACK_ROW_LENGTH,ge.width),z.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ge.height),z.pixelStorei(b.UNPACK_SKIP_PIXELS,Qt),z.pixelStorei(b.UNPACK_SKIP_ROWS,ae),z.pixelStorei(b.UNPACK_SKIP_IMAGES,ye);let mi=R.isDataArrayTexture||R.isData3DTexture,Ui=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){let Te=lt.get(R),on=lt.get(q),Be=lt.get(Te.__renderTarget),ze=lt.get(on.__renderTarget);z.bindFramebuffer(b.READ_FRAMEBUFFER,Be.__webglFramebuffer),z.bindFramebuffer(b.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let en=0;en<Lt;en++)mi&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,lt.get(R).__webglTexture,nt,ye+en),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,lt.get(q).__webglTexture,Tt,ce+en)),b.blitFramebuffer(Qt,ae,Qt+Bt,ae+Nt,Xt,pe,Xt+Bt,pe+Nt,b.DEPTH_BUFFER_BIT,b.NEAREST);z.bindFramebuffer(b.READ_FRAMEBUFFER,null),z.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(nt!==0||R.isRenderTargetTexture||lt.has(R)){let Te=lt.get(R),on=lt.get(q);z.bindFramebuffer(b.READ_FRAMEBUFFER,W),z.bindFramebuffer(b.DRAW_FRAMEBUFFER,X);for(let Be=0;Be<Lt;Be++)mi?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Te.__webglTexture,nt,ye+Be):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Te.__webglTexture,nt),Ui?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,on.__webglTexture,Tt,ce+Be):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,on.__webglTexture,Tt),nt!==0?b.blitFramebuffer(Qt,ae,Qt+Bt,ae+Nt,Xt,pe,Xt+Bt,pe+Nt,b.COLOR_BUFFER_BIT,b.NEAREST):Ui?b.copyTexSubImage3D(qt,Tt,Xt,pe,ce+Be,Qt,ae,Bt,Nt):b.copyTexSubImage2D(qt,Tt,Xt,pe,Qt,ae,Bt,Nt);z.bindFramebuffer(b.READ_FRAMEBUFFER,null),z.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else Ui?R.isDataTexture||R.isData3DTexture?b.texSubImage3D(qt,Tt,Xt,pe,ce,Bt,Nt,Lt,Me,fn,ge.data):q.isCompressedArrayTexture?b.compressedTexSubImage3D(qt,Tt,Xt,pe,ce,ge.width,ge.height,Lt,Me,ge.data):b.texSubImage3D(qt,Tt,Xt,pe,ce,Bt,Nt,Lt,Me,fn,ge):R.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,Tt,Xt,pe,Bt,Nt,Me,fn,ge.data):R.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,Tt,Xt,pe,ge.width,ge.height,Me,ge.data):b.texSubImage2D(b.TEXTURE_2D,Tt,Xt,pe,Bt,Nt,Me,fn,ge);z.pixelStorei(b.UNPACK_ROW_LENGTH,Ke),z.pixelStorei(b.UNPACK_IMAGE_HEIGHT,oe),z.pixelStorei(b.UNPACK_SKIP_PIXELS,pn),z.pixelStorei(b.UNPACK_SKIP_ROWS,je),z.pixelStorei(b.UNPACK_SKIP_IMAGES,cs),Tt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&b.generateMipmap(qt),z.unbindTexture()},this.initRenderTarget=function(R){lt.get(R).__webglFramebuffer===void 0&&ht.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ht.setTextureCube(R,0):R.isData3DTexture?ht.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ht.setTexture2DArray(R,0):ht.setTexture2D(R,0),z.unbindTexture()},this.resetState=function(){G=0,N=0,O=null,z.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var ap=[["vatara","\u09AD\u09BE\u099F\u09BE\u09B0\u09BE","Vatara",["\u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7, \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u0993 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u09B0 \u0997\u09BE \u0998\u09C7\u0981\u09B7\u09C7 \u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u0964 \u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09AE\u09CB\u09A1\u09BC \u09A5\u09C7\u0995\u09C7 \u0997\u09C1\u09B2\u09B6\u09BE\u09A8, \u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09A4\u09BF\u09A8 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09B8\u09B9\u099C\u0964","\u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AA\u09BE\u09A1\u09BC\u09BE \u0986\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u09A6\u09C1\u099F\u09CB\u0987 \u0986\u099B\u09C7\u0964 \u09AC\u09BE\u099C\u09BE\u09B0, \u09B8\u09CD\u0995\u09C1\u09B2 \u0993 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u09B9\u09BE\u0981\u099F\u09BE\u09B0 \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC \u09AC\u09B2\u09C7 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A8\u09C7\u0995\u09C7 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u09A8\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C7\u0995 \u0997\u09B2\u09BF \u09B8\u09B0\u09C1\u0964 \u09AA\u09CD\u09B2\u099F \u09A6\u09C7\u0996\u09A4\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0986\u09B8\u09B2 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A5 \u09AE\u09BE\u09AA\u09C1\u09A8 \u098F\u09AC\u0982 \u09AC\u09B0\u09CD\u09B7\u09BE\u09AF\u09BC \u09AA\u09BE\u09A8\u09BF \u099C\u09AE\u09C7 \u0995\u09BF \u09A8\u09BE, \u09AC\u09BE\u09B8\u09BF\u09A8\u09CD\u09A6\u09BE\u09A6\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Vatara sits beside Pragati Sarani, right next to Baridhara and Bashundhara. From Notun Bazar it is easy to reach Gulshan, Kuril and Badda.","It has both old neighbourhoods and new buildings. Markets, schools and hospitals are within walking distance, which many families like.","Many inner lanes are narrow. When you visit a plot, measure the real road width and ask residents whether water collects in the rainy season."]],["badda","\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE","Badda",["\u0997\u09C1\u09B2\u09B6\u09BE\u09A8\u09C7\u09B0 \u09A0\u09BF\u0995 \u09AA\u09C1\u09AC\u09C7, \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09A6\u09C1\u0987 \u09AA\u09BE\u09B6 \u099C\u09C1\u09A1\u09BC\u09C7 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u0964 \u0989\u09A4\u09CD\u09A4\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09AE\u09A7\u09CD\u09AF \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE \u0993 \u09AE\u09C7\u09B0\u09C1\u09B2, \u09A4\u09BF\u09A8 \u0985\u0982\u09B6\u09C7\u09B0 \u099A\u09B0\u09BF\u09A4\u09CD\u09B0 \u09A4\u09BF\u09A8 \u09B0\u0995\u09AE\u0964","\u0997\u09C1\u09B2\u09B6\u09BE\u09A8 \u09B2\u09BF\u0982\u0995 \u09B0\u09CB\u09A1 \u0993 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2 \u0995\u09BE\u099B\u09C7 \u09B9\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u0985\u09AB\u09BF\u09B8\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4\u09C7\u09B0 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE \u09AC\u09C7\u09B6\u09BF\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u09B2\u09BE\u0995\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7 \u09AF\u09C7\u09A4\u09C7 \u09B9\u09AF\u09BC \u09A8\u09BE\u0964","\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u0998\u09A8\u09AC\u09B8\u09A4\u09BF \u09AC\u09B2\u09C7 \u099C\u09AE\u09BF \u099B\u09CB\u099F \u099B\u09CB\u099F \u09AD\u09BE\u0997\u09C7 \u09A5\u09BE\u0995\u09C7, \u09AE\u09BE\u09B2\u09BF\u0995\u0993 \u0985\u09A8\u09C7\u0995 \u09B8\u09AE\u09AF\u09BC \u098F\u0995\u09BE\u09A7\u09BF\u0995\u0964 \u0993\u09AF\u09BC\u09BE\u09B0\u09BF\u09B6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u0995\u09BE\u0997\u099C \u09AC\u09BE\u09A1\u09BC\u09A4\u09BF \u09AF\u09A4\u09CD\u09A8 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"],["Badda lies just east of Gulshan, on both sides of Pragati Sarani. North Badda, Middle Badda and Merul each have their own character.","The Gulshan link road and Hatirjheel are close, so getting to work is convenient. You rarely need to leave the area for daily shopping.","Because it is old and dense, land is held in small pieces, often by several owners. Take extra care with inheritance and partition papers."]],["rampura","\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE","Rampura",["\u09AE\u09BE\u09B2\u09BF\u09AC\u09BE\u0997 \u0986\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE, \u09AA\u09BE\u09B6\u09C7\u0987 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2\u0964 \u09A1\u09BF\u0986\u0987\u099F\u09BF \u09B0\u09CB\u09A1 \u09A7\u09B0\u09C7 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09A6\u09C1\u0987 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","\u09AC\u09B9\u09C1 \u09AC\u099B\u09B0\u09C7\u09B0 \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B2\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09AC\u09BE\u099C\u09BE\u09B0, \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE \u0993 \u0997\u09A3\u09AA\u09B0\u09BF\u09AC\u09B9\u09A8 \u09B8\u09AC\u0987 \u0997\u09CB\u099B\u09BE\u09A8\u09CB\u0964 \u09AE\u09A7\u09CD\u09AF\u09AC\u09BF\u09A4\u09CD\u09A4 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u098F\u099F\u09BF \u09AA\u09B0\u09BF\u099A\u09BF\u09A4 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE\u0964","\u0996\u09BE\u09B2\u09BF \u099C\u09AE\u09BF \u0995\u09AE, \u09A4\u09BE\u0987 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u09BF \u09AD\u09C7\u0999\u09C7 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0995\u09B0\u09BE\u09B0 \u09B8\u09C1\u09AF\u09CB\u0997\u0987 \u09AC\u09C7\u09B6\u09BF \u0986\u09B8\u09C7\u0964 \u09AD\u09BE\u09A1\u09BC\u09BE\u099F\u09BF\u09AF\u09BC\u09BE, \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u098B\u09A3 \u0993 \u09B8\u09AC \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AE\u09A4\u09BF \u0986\u0997\u09C7 \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u0995\u09B0\u09C1\u09A8\u0964"],["Rampura is between Malibagh and Badda, beside Hatirjheel. DIT Road connects it to both sides of the city.","As a long-established residential area it has settled schools, markets, healthcare and public transport. It is a familiar address for middle-income families.","Empty land is rare, so most chances come from replacing an old house. Settle the tenants, old loans and the consent of every owner first."]],["banasree","\u09AC\u09A8\u09B6\u09CD\u09B0\u09C0","Banasree",["\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE\u09B0 \u09AA\u09C1\u09AC\u09C7, \u0996\u09BE\u09B2\u09C7\u09B0 \u09AA\u09BE\u09A1\u09BC \u09A7\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09A8\u09B6\u09CD\u09B0\u09C0\u0964 \u0993\u09AA\u09BE\u09B0\u09C7\u0987 \u0986\u09AB\u09A4\u09BE\u09AC\u09A8\u0997\u09B0\u0964","\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0986\u09B0 \u09AA\u09CD\u09B2\u099F \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0995\u09B0\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09B2\u09C7 \u09AC\u09BE\u09A1\u09BC\u09BF \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u0993 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AC\u09CD\u09B2\u0995\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE \u0986\u099B\u09C7\u0964","\u0986\u09AC\u09BE\u09B8\u09A8 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F \u09B9\u09B2\u09C7 \u09AE\u09C2\u09B2 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6\u09C7\u09B0 \u0995\u09BE\u0997\u099C, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AC\u0995\u09C7\u09AF\u09BC\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8\u0964 \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7, \u09A4\u09BE\u0987 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09BE\u09A8\u0964"],["Banasree is a residential area east of Rampura, laid out in blocks along the canal. Aftabnagar is on the other side.","Planned roads and plots make houses easy to find and reach. Each block has schools, shops and healthcare.","For a plot in a housing project, check the original allotment, transfer permission and any project dues. The land may be filled, so have the soil tested."]],["syed-nagar","\u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0","Syed Nagar",["\u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7, \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u09AF\u09BC\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0\u0964 \u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09BE\u099B\u09C7, \u0986\u09AC\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B6\u09BE\u09A8\u09CD\u09A4 \u09AA\u09BE\u09A1\u09BC\u09BE\u0964","\u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0989\u09A0\u099B\u09C7, \u09A4\u09BE\u0987 \u09AA\u099B\u09A8\u09CD\u09A6\u09AE\u09A4\u09CB \u09AE\u09BE\u09AA\u09C7\u09B0 \u099C\u09AE\u09BF \u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE \u09A4\u09C1\u09B2\u09A8\u09BE\u09AE\u09C2\u09B2\u0995 \u09AC\u09C7\u09B6\u09BF\u0964 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE \u0993 \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u09A6\u09C1\u099F\u09CB\u0987 \u0995\u09BE\u099B\u09C7\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09CB\u09A5\u09BE\u0993 \u0995\u09CB\u09A5\u09BE\u0993 \u098F\u0996\u09A8\u09CB \u09B8\u09B0\u09C1 \u09AC\u09BE \u0985\u09B8\u09AE\u09BE\u09AA\u09CD\u09A4\u0964 \u09AA\u09BE\u09A8\u09BF \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5, \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8 \u0986\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u0995\u09B0\u09BE\u09B0 \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Syed Nagar is inside Vatara, near Madani Avenue. The main road is close, yet the inner lanes stay quiet.","New buildings are going up, so the chance of finding a plot of the right size is better. Both Bashundhara and Baridhara are near.","Some inner roads are still narrow or unfinished. Find out about drainage, gas lines and any plan to widen the road."]],["satarkul","\u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2","Satarkul",["\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2, \u09AF\u09C7\u0996\u09BE\u09A8\u09C7 \u09B6\u09B9\u09B0 \u098F\u0996\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u09AD\u09BF\u09A1\u09BC \u0995\u09AE, \u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u09B6\u09BF\u0964","\u09AF\u09BE\u0981\u09B0\u09BE \u098F\u0995\u099F\u09C1 \u09B8\u09AE\u09AF\u09BC \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AC\u09BE\u09A8\u09BE\u09A4\u09C7 \u099A\u09BE\u09A8, \u09A4\u09BE\u0981\u09A6\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0996\u09BE\u09A8\u09C7 \u099C\u09AE\u09BF \u0996\u09CB\u0981\u099C\u09BE \u09B8\u09B9\u099C \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AE\u09C2\u09B2 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09B8\u0999\u09CD\u0997\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0986\u099B\u09C7\u0964","\u09A8\u09BF\u099A\u09C1 \u09AC\u09BE \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE, \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE\u09B0 \u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u099C\u09B2\u09BE\u09A7\u09BE\u09B0 \u09AC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099A\u09BF\u09B9\u09CD\u09A8, \u0986\u09B0 \u09AC\u09B0\u09CD\u09B7\u09BE\u0995\u09BE\u09B2\u09C7\u09B0 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE \u09A8\u09BE \u09A6\u09C7\u0996\u09C7 \u09B8\u09BF\u09A6\u09CD\u09A7\u09BE\u09A8\u09CD\u09A4 \u09A8\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE\u0964"],["Satarkul is east of Badda, where the city is still growing. It is less crowded and has more open space.","For those who can take their time to build, land may be easier to find here. Madani Avenue connects it to the main city.","Some land may be low or filled. Do not decide before a soil test, a look at the planning map for water bodies or roads, and a visit in the rainy season."]],["100-feet","\u09E7\u09E6\u09E6 \u09AB\u09BF\u099F","100 Feet",["\u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u099A\u09B2\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u0995\u09C7\u0987 \u09B8\u09AC\u09BE\u0987 \u09E7\u09E6\u09E6 \u09AB\u09BF\u099F \u09A8\u09BE\u09AE\u09C7 \u099A\u09C7\u09A8\u09C7\u09A8\u0964","\u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0995\u09BE\u09B0\u09A3\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u09B0\u09C7\u09B8\u09CD\u09A4\u09CB\u09B0\u09BE\u0981\u0993 \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u099A\u0993\u09A1\u09BC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09AA\u09BE\u09B6\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F\u09C7 \u09AD\u09AC\u09A8\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE\u0993 \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u09A4 \u09AD\u09BE\u09B2\u09CB\u0964","\u09AE\u09C2\u09B2 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B2\u09BE\u0997\u09CB\u09AF\u09BC\u09BE \u099C\u09AE\u09BF\u09B0 \u09A6\u09B0 \u09AC\u09C7\u09B6\u09BF\u0964 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A7\u09BF\u0997\u09CD\u09B0\u09B9\u09A3 \u09AC\u09BE \u099B\u09BE\u09A1\u09BC\u09C7\u09B0 \u09AC\u09BF\u09B7\u09AF\u09BC \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8, \u0986\u09B0 \u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u09B6\u09AC\u09CD\u09A6 \u09AE\u09BE\u09A5\u09BE\u09AF\u09BC \u09B0\u09C7\u0996\u09C7 \u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0 \u09AA\u09C7\u099B\u09A8\u09C7 \u09B0\u09BE\u0996\u09BE\u09B0 \u0995\u09A5\u09BE \u09AD\u09BE\u09AC\u09C1\u09A8\u0964"],["100 Feet is what everyone calls Madani Avenue, the wide road running east from Notun Bazar.","The wide road makes travel easy, and shops and restaurants keep opening. Plots beside a wide road usually have better building potential.","Land on the main road costs more. Check for any acquisition or road setback, and consider placing bedrooms at the back because of traffic noise."]],["bashundhara","\u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE","Bashundhara",["\u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7 \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09A1\u09BC \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u0964 \u0995\u09BE\u099B\u09C7\u0987 \u09AF\u09AE\u09C1\u09A8\u09BE \u09AB\u09BF\u0989\u099A\u09BE\u09B0 \u09AA\u09BE\u09B0\u09CD\u0995\u0964","\u09A8\u09B0\u09CD\u09A5 \u09B8\u09BE\u0989\u09A5 \u0993 \u0987\u09A8\u09CD\u09A1\u09BF\u09AA\u09C7\u09A8\u09A1\u09C7\u09A8\u09CD\u099F \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC, \u098F\u09AD\u09BE\u09B0\u0995\u09C7\u09AF\u09BC\u09BE\u09B0 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u0986\u09B0 \u0997\u09CB\u099B\u09BE\u09A8\u09CB \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u09A5\u09BE\u0995\u09BE\u09AF\u09BC \u099A\u09BE\u09B9\u09BF\u09A6\u09BE \u09B8\u09BE\u09B0\u09BE \u09AC\u099B\u09B0 \u09A5\u09BE\u0995\u09C7\u0964","\u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09A8\u09BF\u099C\u09B8\u09CD\u09AC \u09A8\u09BF\u09AF\u09BC\u09AE \u0986\u099B\u09C7\u0964 \u09AA\u09CD\u09B2\u099F\u09C7\u09B0 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u09B6\u09B0\u09CD\u09A4 \u0986\u0997\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964 \u09A6\u09C2\u09B0\u09C7\u09B0 \u09AC\u09CD\u09B2\u0995\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0993 \u09B8\u09C7\u09AC\u09BE \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09C7 \u0986\u09B8\u09C1\u09A8\u0964"],["Bashundhara is a large residential area divided into blocks, beside Kuril and Pragati Sarani. Jamuna Future Park is close by.","North South and Independent universities, Evercare Hospital and orderly roads keep demand steady all year.","The project has its own rules. Learn about allotment, transfer permission and building conditions first. For the farther blocks, see for yourself whether roads and services have reached them."]]];var Jr={s:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","South"],n:["\u0989\u09A4\u09CD\u09A4\u09B0","North"],e:["\u09AA\u09C2\u09B0\u09CD\u09AC","East"],w:["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","West"],se:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","South-east"],sw:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","South-west"]};var $v={katha:5,kprice:60,reg:10,floors:8,units:2,size:1200,extra:0,rate:2600,design:5,lift:35,util:15,other:0,cont:5,fee:0,owner:0,step:0},tS=Object.keys($v);var ts={garden:["\u099B\u09BE\u09A6\u09AC\u09BE\u0997\u09BE\u09A8","Rooftop garden",2],pool:["\u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u09AA\u09C1\u09B2","Swimming pool",2],hall:["\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF \u09B0\u09C1\u09AE","Community room",2],seat:["\u09AC\u09B8\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Seating area",1],bbq:["\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989","Barbecue",1],gym:["\u099C\u09BF\u09AE","Gym",1.2],play:["\u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09A6\u09C7\u09B0 \u0996\u09C7\u09B2\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Children\u2019s play area",1.2],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space",1],wash:["\u0995\u09BE\u09AA\u09A1\u09BC \u09B6\u09C1\u0995\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Drying area",1],solar:["\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2","Solar panels",1]},op=i=>[...new Set(String(i||"").split(","))].filter(t=>Object.hasOwn(ts,t));var sr={col:{white:["\u09B8\u09BE\u09A6\u09BE","#e9e4d8","#c9c2b2"],brick:["\u0987\u099F\u09C7\u09B0 \u09B2\u09BE\u09B2","#a65a40","#83422d"],wood:["\u0995\u09BE\u09A0\u09C7\u09B0 \u09AC\u09BE\u09A6\u09BE\u09AE\u09BF","#9a6b42","#76502f"],grey:["\u09A7\u09C2\u09B8\u09B0","#8d979b","#6c7579"],green:["\u09B8\u09AC\u09C1\u099C\u09BE\u09AD","#7f9a83","#617a66"]},ground:{park:"\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE",shop:"\u09A6\u09CB\u0995\u09BE\u09A8"}};var qn=.3048,cu=.092903,lu=720,Xv="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",lp=i=>String(i??"").replace(/[০-৯]/g,t=>Xv.indexOf(t)),wn=i=>{let t=parseFloat(lp(i).replace(/,/g,""));return isFinite(t)&&t>0?t:0},Kr={living:["\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0","Living"],dining:["\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0","Dining"],kitchen:["\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0","Kitchen"],bed:["\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedroom"],master:["\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u09AC\u09C7\u09A1","Master bed"],bath:["\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bath"],foyer:["\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"],corr:["\u0995\u09B0\u09BF\u09A1\u09B0","Passage"],store:["\u09B8\u09CD\u099F\u09CB\u09B0","Store"],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space"]},cp={glass:["\u0995\u09BE\u099A\u09C7\u09B0","Glass"],steel:["\u09B2\u09CB\u09B9\u09BE\u09B0","Steel"],wall:["\u09A6\u09C7\u09AF\u09BC\u09BE\u09B2","Solid"]},hp={land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF (\u09AE\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09A1\u09CD\u09B0\u09CB\u09A8)",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF \u09AC\u09BE \u09A8\u0995\u09B6\u09BE",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE",draw:"\u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0\u09B0 \u0986\u0981\u0995\u09BE \u09AA\u09BE\u09A4\u09BE",other:"\u0985\u09A8\u09CD\u09AF"},qv={w:6,l:6,road:6,roadB:6,roadL:6,roadR:6,corner:1,face:2,beds:2,baths:2,balc:2,base:1,rail:5,rooms:700,map:60,pf:1,hid:1};function up(i){let t=" "+lp(i).replace(/(\d),(?=\d)/g,"$1").replace(/[×✕]|(?<=\d)\s*[*]\s*(?=\d)/g,"x").replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC")+" ",e={c:{},b:{},d3:{},sched:{}},n=(...y)=>{for(let I of y){let P=t.match(I);if(P){let U=wn(P[1]);if(U)return U}}return 0},s=y=>y.test(t),r="(?!\\s*(?:\u09A8\u09BE|\u09A8\u09C7\u0987|\u09A8\u09BE\u0987|\u09B9\u09AC\u09C7 \u09A8\u09BE|\u09A5\u09BE\u0995\u09AC\u09C7 \u09A8\u09BE|lagbe na|nai|hobe na|thakbe na))",a=y=>new RegExp("(?:"+y+")(?:\u0993|\u099F\u09BE|\u099F\u09BF)?"+r,"i").test(t),o="(?:\u09AB\u09C1\u099F|\u09AB\u09BF\u099F|feet|foot|fit|fut|ft|')",l="(?:\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE|tola|tala|storey|storied|stories|story|floors?)",h="(\\d+(?:\\.\\d+)?)",c=t.match(/(?:প্রজেক্ট(?:ের|র)?\s*নাম|প্রকল্পের\s*নাম|ভবনের\s*নাম|project(?:\s*er)?\s*na(?:me|m)|name|নাম|naam|nam)\s*(?:হলো|হবে|holo|hobe|is)?\s*[:=\-–]?\s*["“']?([^\n"”।,;]{2,60})/i);c&&(e.name=c[1].split(/[.।]\s/)[0].trim().replace(/\s+(?:হবে|hobe)$/i,""));for(let y of[...ap].sort((I,P)=>P[1].length-I[1].length))if(t.includes(y[1].replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))||t.includes(y[1])||t.toLowerCase().includes(y[2].toLowerCase())){e.areaBn=y[1],e.areaEn=y[2];break}let d="(?:\u0995\u09BE\u09A0\u09BE|\u0995\u09BE\u09A0\u09BE\u09B0|katha|kattha|kata|kahta)",u="(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)?";c=t.match(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti)?\\s*"+d+"(?:\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|\u098F\u09B0|r|er))?\\s*(?:\u09A6\u09BE\u09AE|dam|price)?\\s*[:=]?\\s*"+h+"\\s*(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)","i")),c&&(e.c.kprice=wn(c[1])*(/কোটি|crore|koti/i.test(c[2])?100:1)),e.c.katha=n(new RegExp(h+"\\s*"+d,"i"),new RegExp("(?:\u099C\u09AE\u09BF|land|jomi)\\s*[:=]?\\s*"+h+"\\s*"+d,"i"));let f=[["master","\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0\\s*(?:\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0)?|master\\s*(?:bed(?:room)?)?"],["bed","\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0|bed(?:room|rum)?"],["living","\u09A1\u09CD\u09B0\u09AF\u09BC\u09BF\u0982|\u09B2\u09BF\u09AD\u09BF\u0982|\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0|drawing|living|droing"],["dining","\u09A1\u09BE\u0987\u09A8\u09BF\u0982|\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0|dining"],["kitchen","\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0|\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE \u0998\u09B0|\u0995\u09BF\u099A\u09C7\u09A8|kitchen|kichen"],["bath","\u09AC\u09BE\u09A5(?:\u09B0\u09C1\u09AE)?|\u099F\u09AF\u09BC\u09B2\u09C7\u099F|bath(?:room)?|toilet|washroom"],["store","\u09B8\u09CD\u099F\u09CB\u09B0|store"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C(?:\u09C7\u09B0)?\\s*(?:\u0998\u09B0|\u099C\u09BE\u09AF\u09BC\u0997\u09BE)?|prayer|namaz"]],_=h+"\\s*"+o+"?\\s*(?:x|by|\u09AC\u09BE\u0987|bai)\\s*"+h,p=t,m=[];for(let y of t.matchAll(new RegExp("("+f.map(I=>I[1]).join("|")+")(?:\\s*(?:room|\u09B0\u09C1\u09AE|\u0998\u09B0))?\\s*(?:-?\\s*\\d\\s*(?=[:=(\u2013-]))?\\s*[:=\\-\u2013(]?\\s*"+_,"gi"))){let I=f.find(V=>new RegExp("^(?:"+V[1]+")$","i").test(y[1].trim()))?.[0],P=wn(y[2]),U=wn(y[3]);I&&P>=3&&U>=3&&P<=60&&U<=60&&(m.push(`${I} ${P}x${U}`),p=p.replace(y[0]," "))}m.length>1&&(e.d3.rooms=m.join(`
`));for(let y of p.matchAll(new RegExp(_,"gi"))){let I=wn(y[1]),P=wn(y[2]);if(I>=18&&P>=18&&I<=400&&P<=400){e.d3.w=I,e.d3.l=P;break}}c=p.match(new RegExp("(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B8\u09CD\u09A5|\u09B8\u09BE\u09AE\u09A8\u09C7|chowra|width|front)\\s*[:=]?\\s*"+h+"\\s*"+o+"(?!\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE\\s*|wide\\s*)?(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta))","i")),c&&!e.d3.w&&wn(c[1])>=18&&(e.d3.w=wn(c[1])),c=p.match(new RegExp("(?:\u09B2\u09AE\u09CD\u09AC\u09BE|\u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF|\u0997\u09AD\u09C0\u09B0|lomba|length|depth)\\s*[:=]?\\s*"+h+"\\s*"+o,"i")),c&&!e.d3.l&&wn(c[1])>=18&&(e.d3.l=wn(c[1]));for(let[y,I]of[["roadB","\u09AA\u09BF\u099B\u09A8\u09C7|\u09AA\u09C7\u099B\u09A8\u09C7|\u09AA\u09BF\u099B\u09A8\u09C7\u09B0|\u09AA\u09C7\u099B\u09A8\u09C7\u09B0|pisone|pichone|pechone|back(?:side)?|rear"],["roadR","\u09A1\u09BE\u09A8\u09C7|\u09A1\u09BE\u09A8\\s*(?:\u09AA\u09BE\u09B6\u09C7|\u09A6\u09BF\u0995\u09C7)|dane|dan\\s*(?:pashe|dike)|right(?:\\s*side)?"],["roadL","\u09AC\u09BE\u09AE\u09C7|\u09AC\u09BE\u09AE\\s*(?:\u09AA\u09BE\u09B6\u09C7|\u09A6\u09BF\u0995\u09C7)|\u09AC\u09BE\u0981\u09AF\u09BC\u09C7|bame|bam\\s*(?:pashe|dike)|left(?:\\s*side)?"]]){let P=p.match(new RegExp("(?:"+I+")(?:\u0993|o)?\\s*[:=]?\\s*"+h+"\\s*"+o+"?(?:\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|wide|er|\u098F\u09B0))?(?:\\s*(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta))?","i"));P&&wn(P[1])>=4&&wn(P[1])<=200&&(e.d3[y]=wn(P[1]),p=p.replace(P[0]," "))}{let y=p.match(new RegExp("(?:\u09B8\u09BE\u09AE\u09A8\u09C7|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0|samne|front)\\s*[:=]?\\s*"+h+"\\s*"+o+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|wide)?\\s*(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta)","i"));y&&(e.d3.road=wn(y[1]))}let g=t;t=p;let M="(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta|rastar)";e.d3.road||=n(new RegExp(h+"\\s*"+o+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B6\u09B8\u09CD\u09A4|wide|chowra|er)?\\s*(?:\u09AE\u09C7\u0987\u09A8|main|\u09AA\u09BE\u0995\u09BE|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0)?\\s*"+M,"i"),new RegExp(M+"\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|width)?\\s*[:=]?\\s*"+h+"\\s*"+o,"i")),e.d3.road>200&&(e.d3.road=0),t=g,a("\u0995\u09B0\u09CD\u09A8\u09BE\u09B0|\u0995\u09B0\u09CD\u09A3\u09BE\u09B0|corner|korner")&&!e.d3.roadL&&!e.d3.roadR&&(e.d3.roadR=e.d3.road?Math.round(e.d3.road*.8):16);for(let[y,I]of[["se","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09C2\u09B0\u09CD\u09AC|south[\\s-]*east"],["sw","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|south[\\s-]*west"],["s","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3|south|dokkhin|dokhin"],["n","\u0989\u09A4\u09CD\u09A4\u09B0|north|uttor"],["e","\u09AA\u09C2\u09B0\u09CD\u09AC|east|purbo"],["w","\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|west|poschim"]])if(new RegExp("(?:"+I+")\\s*(?:\u09AE\u09C1\u0996\u09C0|\u09AE\u09C1\u0996\u09BF|\u09AE\u09C1\u0996\u09CB|\u09AE\u09C1\u0996|\u09A6\u09BF\u0995|facing|face|mukhi|muki)","i").test(t)){e.d3.face=y;break}let E=n(/(?:g|জি)\s*\+\s*(\d+)/i,new RegExp("\u09A8\u09BF\u099A\\s*\u09A4\u09B2\u09BE\\s*(?:\\+|\u0993|\u098F\u09AC\u0982|\u09AC\u09BE\u09A6\u09C7)\\s*(\\d+)","i")),T=n(new RegExp("(\\d+)\\s*(?:\u099F\u09BF\\s*)?"+l+"(?!\\s*(?:\u0989\u09AA\u09B0\u09C7|\u0993\\s*\\d))","i"));E?e.c.floors=E:T>1&&(e.c.floors=T-1),e.c.units=n(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE\u09AF\u09BC|\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE\u09AF\u09BC|floor(?:\\s*e)?|tolay?|tola\\s*(?:te|y)?)\\s*(?:\u098F|e)?\\s*(\\d+)","i"),/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:ইউনিট|unit)s?/i,new RegExp("(\\d+)\\s*(?:\u099F\u09BF|\u099F\u09BE|ta|ti)?\\s*(?:\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F|flat)s?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE|floor|tola)","i")),e.c.units>12&&(e.c.units=0),e.c.size=n(/(\d{3,5})\s*(?:-\s*\d+\s*)?(?:বর্গ\s*ফুট|বর্গফিট|স্কয়ার\s*(?:ফুট|ফিট)|স্কয়ার\s*(?:ফুট|ফিট)|sq\.?\s*f(?:ee)?t|sqft|sft|square\s*f(?:ee|oo)?t|skf|borgo\s*fut)/i),e.c.size>9e3&&(e.c.size=0),e.d3.beds=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বেড|শোবার ঘর|bed)/i),e.d3.baths=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বাথ|টয়লেট|bath|toilet)/i),e.d3.balc=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বারান্দা|ব্যালকনি|balcon|baranda|verandah?)/i),e.b.lifts=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:লিফট|lift|elevator)/i)||(a("\u09B2\u09BF\u09AB\u099F|lift")?1:0),a("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F|\u09AC\u09C7\u09B8\u09AE\u09C7\u09A8\u09CD\u099F|basement")&&(e.d3.base="1"),a("\u09A6\u09CB\u0995\u09BE\u09A8|\u09B6\u09AA|shops?\\b|dokan|\u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F")?e.b.ground="shop":a("\u09AA\u09BE\u09B0\u09CD\u0995\u09BF\u0982|\u0997\u09CD\u09AF\u09BE\u09B0\u09C7\u099C|\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0|parking|garage")&&(e.b.ground="park");let A=[["garden","(?:\u099B\u09BE\u09A6|\u099B\u09BE\u09A6\u09C7)\\s*\u09AC\u09BE\u0997\u09BE\u09A8|\u09AC\u09BE\u0997\u09BE\u09A8|garden|bagan"],["pool","\u09B8\u09C1\u0987\u09AE\u09BF\u0982|swimming|swiming|\\bpool"],["hall","\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF|community|\u09B9\u09B2\\s*\u09B0\u09C1\u09AE"],["seat","\u09AC\u09B8\u09BE\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|seating|sitting"],["bbq","\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989|bbq|barbe[cq]ue"],["gym","\u099C\u09BF\u09AE|\\bgym"],["play","\u0996\u09C7\u09B2\u09BE\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|play\\s*(?:area|zone|ground)|khelar"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|prayer\\s*(?:space|area)|namaz"],["wash","\u0995\u09BE\u09AA\u09A1\u09BC\\s*\u09B6\u09C1\u0995\u09BE|drying"],["solar","\u09B8\u09CB\u09B2\u09BE\u09B0|solar"]].filter(([,y])=>a(y.replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))).map(y=>y[0]);A.length&&(e.b.roof=A.join(",")),s(/লাল\s*ইট|ইটের|brick|lal\s*it/i)?e.b.col="brick":s(/কাঠের|বাদামি|wood|badami|brown/i)?e.b.col="wood":s(/ধূসর|ছাই|gr[ae]y/i)?e.b.col="grey":s(/সবুজ(?:াভ)?\s*(?:রং|রঙ)|green\s*colou?r/i)?e.b.col="green":s(/সাদা|white|shada|sada/i)&&(e.b.col="white"),s(/(?:কাচ|কাঁচ|গ্লাস|glass|kach)(?:ের|er)?\s*(?:বারান্দা|রেলিং|ব্যালকনি|railing|balcon|baranda)/i)&&(e.d3.rail="glass");let v=(y,I=1)=>{let P=t.match(new RegExp(y+"\\s*(?:\u09AE\u09BE\u09A8\u09BF|money|\u09AE\u09C2\u09B2\u09CD\u09AF)?\\s*[:=]?\\s*"+h+"\\s*"+u,"i"));return P?wn(P[1])*(/কোটি|crore|koti/i.test(P[2]||"")?100:1)/I:0};e.sched.book=v("(?:\u09AC\u09C1\u0995\u09BF\u0982|booking)"),e.sched.book>500&&(e.sched.book/=1e5),e.c.fee=v("(?:\u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8(?:\\s*\u099A\u09BE\u09B0\u09CD\u099C)?|\u09B8\u09C7\u09AC\u09BE|service(?:\\s*charge)?)"),e.c.fee>500&&(e.c.fee/=1e5),e.c.rate=n(new RegExp("(?:\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3|\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3 \u0996\u09B0\u099A|construction(?:\\s*cost)?|nirman)\\s*(?:\u0996\u09B0\u099A|khoroch|cost)?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF\\s*(?:\u09AC\u09B0\u09CD\u0997\\s*\u09AB\u09C1\u099F|\u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0\\s*\u09AB\u09BF\u099F)|per\\s*(?:sqft|sft))?\\s*[:=]?\\s*(\\d{4,5})","i")),e.sched.down=n(/(?:ডাউন\s*পেমেন্ট|down\s*payment|প্রথম\s*কিস্তি)\s*[:=]?\s*(\d+)\s*(?:%|শতাংশ|ভাগ|percent)/i),e.sched.months=n(/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:মাস(?:ে|ের)?|mas(?:er|e)?|months?|মাসিক)\s*(?:কিস্তি|kisti|instal)?/i,/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:কিস্তি|kisti|instal)/i),e.sched.months>120&&(e.sched.months=0);let x=[];for(let[y,I,P]of[["\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0|generator","\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0","Generator"],["\u09B8\u09BF\u09B8\u09BF\\s*(?:\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE|\u099F\u09BF\u09AD\u09BF)|cc\\s*(?:tv|camera)","\u09B8\u09BF\u09B8\u09BF \u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","CCTV"],["\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE|intercom","\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE","Intercom"],["\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8|\u0997\u09BE\u09B0\u09CD\u09A1|guard|security","\u09B8\u09BE\u09B0\u09CD\u09AC\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A4\u09CD\u09A4\u09BE","Security guard"],["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0|\u0985\u0997\u09CD\u09A8\u09BF|fire","\u0986\u0997\u09C1\u09A8 \u09A8\u09C7\u09AD\u09BE\u09A8\u09CB\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE","Fire safety"]])a(y.replace(/য়/g,"\u09AF\u09BC"))&&x.push([I,P]);x.length&&(e.featBn=x.map(y=>y[0]).join(`
`),e.featEn=x.map(y=>y[1]).join(`
`));for(let y of["c","b","d3","sched"])for(let I in e[y])e[y][I]?e[y][I]=String(e[y][I]):delete e[y][I];return e}var Sn=(i,t,e)=>Math.min(e,Math.max(t,i)),hu=i=>i<620?[1,1,1]:i<900?[2,2,1]:i<1150?[3,2,2]:i<1750?[3,3,2]:i<2500?[4,4,3]:[5,5,3];function Yv(i,t,e){let n=String(i.rooms||"").split(`
`).map(O=>O.trim().match(/^(\w+)\s+([\d.]+)x([\d.]+)$/)).filter(O=>O&&Kr[O[1]]).map(O=>({t:O[1],a:+O[2],b:+O[3]})),s=+i.size||1200,r=hu(s),a=Sn(+i.beds||n.filter(O=>/bed|master/.test(O.t)).length||r[0],1,6),o=Sn(+i.baths||n.filter(O=>O.t==="bath").length||r[1],1,6),l={living:1.3,master:1.3,bed:1,dining:1.25,kitchen:.5,bath:.3,foyer:0,store:.2,pray:.3},h={living:3,master:3,bed:2.65,dining:2.6,kitchen:1.95,bath:1.35,foyer:1.2,store:1.2,pray:1.4},c=O=>{let B=n.findIndex(mt=>mt.t===O);B<0&&O==="master"&&(B=n.findIndex(mt=>mt.t==="bed"));let Z=B<0?{}:n.splice(B,1)[0];return{a:Z.a,b:Z.b,t:O,s:Z.a&&l[O]?Sn(Z.a*Z.b/120,.2,3):l[O]}},d=O=>{let B=O.reduce((vt,ct)=>vt+h[ct.t],0),Z=t-B,mt=O.reduce((vt,ct)=>vt+ct.s,0)||1,Rt=0;for(let vt of O)vt.w=Z>=0?h[vt.t]+Z*vt.s/mt:h[vt.t]*t/B,vt.x=Rt,Rt+=vt.w;return Z},u=[c("living")],f=a-1,_=a>=4&&t>=8.7?1:0;for(let O=0;O<_;O++)u.push(c("bed"));u.push(c("master")),d(u);let p=u[u.length-1],m=t-(p.x+1.05),g=o,M=Sn(e*.25,2.2,3.4),E=0,T=c("kitchen"),A=[T,c("foyer")];for(let O=0;O<f-_;O++)A.push(c("bed"));o>1&&(E=1,g--);let v=(e-M)*.51,x=0;for(g&&v>=3.3&&(x=1,g--),g&&m>=2.75&&(E++,g--);g-- >0;)A.splice(Math.max(2,A.length-1),0,c("bath"));d(A);let y=["store","pray"].filter(O=>n.some(B=>B.t===O)).map(c),I=Math.min(1.8,m/Math.max(1,E)),P=t-E*I-y.reduce((O,B)=>O+h[B.t],0),U=A.some(O=>O.t!=="foyer"&&Math.min(O.x+O.w,P)-O.x<1),V=(E||y.length)&&(U||E>1||y.length)?1.1:0;V&&(M=Math.max(M,2.5)),v=(e-M)*.51;let k=e-M-v,W=[],X=(O,B,Z,mt,Rt,vt)=>W.push({t:O.t,dim:O.a?[O.a,O.b]:null,x:B,y:Z,w:mt,h:Rt,r:vt});for(let O of u)X(O,O.x,0,O.w,k,0);X(c("dining"),0,k,P,M,1);let G=P;for(let O of y)X(O,G,k,h[O.t],M-V,1),G+=h[O.t];for(let O=0;O<E;O++)X(c("bath"),G,k,I,M-V,1),G+=I;V&&X({t:"corr"},P,k+M-V,t-P,V,1);let N=k+M;for(let O of A)if(O===T&&x){let B=v-Sn(v*.4,1.35,1.7);X(O,O.x,N,O.w,B,2),X(c("bath"),O.x,N+B,O.w,v-B,2)}else X(O,O.x,N,O.w,v,2);return W}function jr(i){let t=k=>wn(i[k]),e=Sn(Math.round(t("floors"))||8,1,20),n=Sn(Math.round(t("units"))||2,1,8),s=t("size")||1200,r=t("w"),a=t("l"),o=t("katha"),l=(o||(r&&a?r*a/lu:5))*lu;r&&!a?a=l/r:a&&!r?r=l/a:r||(r=Math.round(Math.sqrt(l*.68)),a=l/r);let h=r*qn,c=a*qn,d=Sn(t("road")||20,8,100)*qn,u=s*.85*cu,f=2.7,_=Math.min(1,h*.07),p=h-2*_,m=c-2.9,g=null;for(let[k,W]of n===1?[[1,1]]:n===2?[[2,1],[1,2]]:[[Math.ceil(n/2),2]]){let X=Sn(k*Math.sqrt(u*.95),Math.min(p,5),p),G=k*W*u/X+f;G>m&&(X=Math.min(p,k*W*u/Math.max(3,m-f)),G=k*W*u/X+f);let N=G>m+.25||X>p+.1,O=X/k,B=(G-f)/W,Z=Math.abs(Math.log(O/B))+(N?5:0);(!g||Z<g.q)&&(g={c:k,r:W,W:X,D:Math.min(G,m),over:N,q:Z,need:G*X})}let{c:M,r:E,W:T,D:A,over:v}=g,x=T/M,y=(A-f)/E,I=[];for(let k=0;k<n;k++){let W=E===2&&k>=M,X=W?k-M:k,G=W&&n%2&&M>1;I.push({i:k,u:String.fromCharCode(65+k),x:-T/2+X*x+(G?x/2*(M-(n-M)):0),z:W?-A/2:A/2,back:W,w:x,d:y,L:!G&&X===0,R:!G&&X===M-1})}let P=E===1?-A/2+f/2:0,U=t("roadR")||(i.corner==="1"&&!t("roadL")?d/qn*.8:0);return{rd:{f:d,b:Sn(t("roadB"),0,100)*qn,l:Sn(t("roadL"),0,100)*qn,r:Sn(U,0,100)*qn},w:r,l:a,katha:o||Math.round(r*a/lu*10)/10,pw:h,pl:c,road:d,floors:e,units:n,size:s,c:M,r:E,W:T,D:A,fw:x,fd:y,st:f,cz:P,F:I,over:v,cover:Math.round(T*A/(h*c)*100),bz:(1.7-1.2)/-2,fh:3.05,gh:3.6,nb:i.balc===void 0||i.balc===""?2:Sn(+i.balc||0,0,4),rooms:Yv(i,x,y)}}var Zv=i=>i.rooms.some(t=>/bed|master|living/.test(t.t)&&Math.min(t.w,t.h)<2.35);function dp(i){let t=(o,l=i.units)=>jr({...i,size:o,units:l}),e=o=>{let l=0,h=0;for(let c=300;c<=6e3;c+=10){let d=t(c,o);if(d.over){if(c-l>200)break;continue}l=c,d.cover<=62&&(h=c)}return{max:l,good:h}},n=Sn(Math.round(wn(i.units))||2,1,8),s=wn(i.size),r=e(n),a=s?t(s):null;return{...r,u:n,size:s,ok:!a||!a.over,cover:a?.cover||0,tight:a?Zv(a):!1,less:s&&a.over&&[...Array(n-1)].map((o,l)=>n-1-l).find(o=>!t(s,o).over)||0}}function rr(i,t){let e=op(t).map(c=>({k:c,w:ts[c][2]})).sort((c,d)=>d.w-c.w),n=.45,s=i.D/2-n,r=i.W/2-n,a=[{z0:i.cz+i.st/2+n,z1:s,L:[]}],o=[],l=[];i.r===2&&a.push({z0:-s,z1:i.cz-i.st/2-n,L:[]});for(let c of e)(c.k==="solar"||c.k==="wash"?a.at(-1):a.reduce((u,f)=>f.L.reduce((_,p)=>_+p.w,0)<u.L.reduce((_,p)=>_+p.w,0)?f:u)).L.push(c);let h=(c,d,u,f,_)=>{if(!c.length)return;if(c.length===1){let E={k:c[0].k,x:(d+u)/2,z:(f+_)/2,w:u-d-.3,d:_-f-.3};return void(Math.min(E.w,E.d)<1.9?l:o).push(E)}let p=c.reduce((E,T)=>E+T.w,0),m=0,g=0;for(;g<c.length-1&&(g===0||m+c[g].w<=p/2+.01);)m+=c[g++].w;let M=m/p;if(u-d>=_-f){let E=d+(u-d)*M;h(c.slice(0,g),d,E,f,_),h(c.slice(g),E,u,f,_)}else{let E=_-(_-f)*M;h(c.slice(0,g),d,u,E,_),h(c.slice(g),d,u,f,E)}};for(let c of a)h(c.L,-r,r,c.z0,c.z1);return{cells:o,small:l.map(c=>c.k)}}var es=i=>i.rooms.filter(t=>t.r===0).sort((t,e)=>(e.t==="living")-(t.t==="living")||(e.t==="master")-(t.t==="master")).slice(0,i.nb);function ar(i){let t=es(i),e=i.rooms.filter(s=>s.r===0).map(s=>{let r=t.includes(s),a=s.w*(r?.62:.5),o=s.x+s.w/2;return{a:o-a/2,b:o+a/2,lo:r?.06:.85,hi:r?2.35:2.3,k:"win",bal:r,r:s}}),n=s=>i.rooms.filter(r=>s?r.x+r.w>i.fw-.05:r.x<.05).map(r=>{let a=r.t==="bath"?.55:r.t==="kitchen"?1:r.t==="corr"?.6:Math.min(1.6,r.h*.46),o=r.y+r.h/2;return{a:o-a/2,b:o+a/2,lo:r.t==="bath"?1.55:r.t==="kitchen"?1.1:.85,hi:2.3,k:"win",r}});return{front:e,L:n(0),R:n(1)}}function zs(i,t){let e=i.rooms,n=.02,s=e.find(p=>p.t==="dining"),r=ar(i),a=[],o=(p,m)=>{let g=Math.min(p.x+p.w,m.x+m.w)-Math.max(p.x,m.x),M=Math.min(p.y+p.h,m.y+m.h)-Math.max(p.y,m.y);if(g>.92&&(Math.abs(p.y+p.h-m.y)<n||Math.abs(m.y+m.h-p.y)<n))return{ax:"u",at:Math.abs(p.y+p.h-m.y)<n?m.y:p.y,a:Math.max(p.x,m.x),b:Math.max(p.x,m.x)+g};if(M>.92&&(Math.abs(p.x+p.w-m.x)<n||Math.abs(m.x+m.w-p.x)<n))return{ax:"v",at:Math.abs(p.x+p.w-m.x)<n?m.x:p.x,a:Math.max(p.y,m.y),b:Math.max(p.y,m.y)+M}},l=(...p)=>e.filter(m=>p.includes(m.t)),h=e.find(p=>p.t==="master"),c=e.filter(p=>p.t==="bath").length,d=0;for(let p of e){if(p===s)continue;let m=p.t==="bath"&&c>1&&p.r===1&&!d&&h&&p.x+p.w>i.fw-.1,g=m?(d=1,[h]):p.t==="bath"?[...l("corr","foyer","dining"),...l("bed"),...e]:[s,...l("corr","foyer","living"),...e.filter(M=>M.t!=="bath"),...e];for(let M of g){if(!M||M===p)continue;let E=o(p,M);if(E){let T=E.b-E.a,A=p.t==="corr"?T:p.t==="living"?Sn(T-2.8,1.1,2.4):p.t==="foyer"?T-.12:0,v=Math.min(T-.1,A||(p.t==="bath"?.76:.9)),x=p.t==="living"?E.b-.2-v/2:A||p.t==="bath"?(E.a+E.b)/2:E.a+.22+v/2;a.push({ax:E.ax,at:E.at,a:x-v/2,b:x+v/2,k:A?"open":"door",r:p,q:M,full:p.t==="corr"});break}}}let u=e.find(p=>p.t==="foyer")||e.filter(p=>p.r===2)[0]||s;a.push({ax:"u",at:i.fd,a:u.x+u.w/2-.5,b:u.x+u.w/2+.5,k:"main",r:u});let f=[],_=(p,m,g,M,E)=>{let T=f.find(A=>A.ax===p&&Math.abs(A.at-m)<n&&Math.min(A.b,M)-Math.max(A.a,g)>-.01);T?(T.a=Math.min(T.a,g),T.b=Math.max(T.b,M)):f.push({ax:p,at:m,a:g,b:M,out:E})};_("u",0,0,i.fw,1),_("u",i.fd,0,i.fw,1),_("v",0,0,i.fd,1),_("v",i.fw,0,i.fd,1);for(let p of e)p.y>n&&_("u",p.y,p.x,p.x+p.w),p.x>n&&_("v",p.x,p.y,p.y+p.h);for(let p of f)p.holes=a.filter(m=>m.ax===p.ax&&Math.abs(m.at-p.at)<n&&m.a>=p.a-n&&m.b<=p.b+n).map(m=>({a:m.a,b:m.b,lo:0,hi:m.full?2.87:m.k==="open"?2.35:2.13,k:"gap",d:m})),p.out&&p.holes.push(...p.ax==="u"?p.at===0?r.front:[]:p.at===0?t.L?r.L:[]:t.R?r.R:[]);return{lines:f,doors:a}}function Qr(i){let t=[],e=i.W/2-.2,n=i.D/2-.2,s=(h,c)=>Math.min(c,Math.max(-c,h)),r=(h,c)=>{h=s(h,e),c=s(c,n),t.some(d=>Math.abs(d.x-h)<1.7&&Math.abs(d.z-c)<1.7)||t.push({x:+h.toFixed(2),z:+c.toFixed(2)})},a=i.rooms.find(h=>h.t==="dining").y,o=i.rooms.find(h=>h.r===2).y;for(let h of[-e,e])for(let c of[-n,n,i.cz+i.st/2,i.cz-i.st/2])r(h,c);for(let h of i.F){let c=f=>h.back?h.z+f:h.z-f,d=f=>[...new Set([0,...i.rooms.filter(_=>_.r===f).map(_=>+(_.x+_.w).toFixed(3))])].sort((_,p)=>_-p),u=f=>d(f).filter((_,p,m)=>!p||p===m.length-1||_>2.3&&i.fw-_>2.3);for(let f of u(0))r(h.x+f,c(0)),r(h.x+f,c(a));for(let f of u(2))r(h.x+f,c(i.fd)),i.fd>8.5&&r(h.x+f,c(o))}let l=h=>[...new Set(t.map(c=>c[h]))].sort((c,d)=>c-d);return{P:t,X:l("x"),Z:l("z")}}var ta=i=>2*Math.max(1,Math.round((i.W-2.6)/6.8));function mc(i,t){let e=Qr(i).P,n=i.W/2,s=i.D/2,r=[],a=t.ground==="shop",o=(l,h)=>!e.some(c=>Math.abs(c.x-l)<1.16&&Math.abs(c.z-h)<2.4)&&!r.some(c=>Math.abs(c.x-l)<2.35&&Math.abs(c.z-h)<4.7)&&!(Math.abs(l)<2.5&&h>i.cz)&&Math.abs(h-i.cz)>i.st/2+2.25;for(let l of[s-2.5,s-7.4,-s+2.5,-s+7.4])if(!(a&&l>s-7.3))for(let h=-n+1.15;h<=n-1.1;h+=.15)Math.abs(l)<s-2&&o(h,l)&&r.push({x:+h.toFixed(2),z:l,back:l<0});return r}var fp=i=>350+24*i+235;function uu(i,t){let e=350+24*t,n=(a,o)=>Sn((i-a)/(o-a),0,1),s=[[0,"\u099C\u09AE\u09BF \u09A6\u09C7\u0996\u09BE \u0993 \u0995\u09BE\u0997\u099C \u09AF\u09BE\u099A\u09BE\u0987","Seeing the land, checking papers"],[35,"\u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09A6\u09C7\u09B0 \u099A\u09C1\u0995\u09CD\u09A4\u09BF","Agreement between share owners"],[90,"\u099C\u09AE\u09BF \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF, \u09B8\u09AC\u09BE\u09B0 \u09A8\u09BE\u09AE\u09C7","Land registered in every owner\u2019s name"],[105,"\u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0993 \u09A8\u0995\u09B6\u09BE","Soil test and design"],[150,"\u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","Waiting for RAJUK approval"],[240,"\u09A0\u09BF\u0995\u09BE\u09A6\u09BE\u09B0 \u0993 \u09B8\u09BE\u0987\u099F \u09A4\u09C8\u09B0\u09BF","Contractor and site set-up"],[260,"\u09AA\u09BE\u0987\u09B2\u09BF\u0982","Piling"],[310,"\u09AD\u09BF\u09A4 \u0993 \u0997\u09CD\u09B0\u09C7\u09A1 \u09AC\u09BF\u09AE","Foundation and grade beams"],[350,"\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC \u099B\u09BE\u09A6 \u09A2\u09BE\u09B2\u09BE\u0987","Casting floor by floor"],[e,"\u0987\u099F\u09C7\u09B0 \u0997\u09BE\u0981\u09A5\u09C1\u09A8\u09BF \u09B6\u09C7\u09B7 \u0995\u09B0\u09BE","Finishing the brickwork"],[e+20,"\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE, \u09AA\u09BE\u09A8\u09BF \u0993 \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8, \u09AA\u09CD\u09B2\u09BE\u09B8\u09CD\u099F\u09BE\u09B0","Wiring, plumbing and plaster"],[e+80,"\u099F\u09BE\u0987\u09B2\u09B8, \u09A6\u09B0\u099C\u09BE, \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Tiles, doors and windows"],[e+130,"\u09B0\u0982, \u09AB\u09BF\u099F\u09BF\u0982\u09B8 \u0993 \u09B2\u09BF\u09AB\u099F","Paint, fittings and lift"],[e+185,"\u09AC\u09B8\u09AC\u09BE\u09B8 \u09B8\u09A8\u09A6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u09A6\u09B2\u09BF\u09B2","Occupancy certificate and flat deeds"],[e+235,"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C1\u099D\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0993\u09AF\u09BC\u09BE","Handover"]],r=0;for(;r<s.length-1&&i>=s[r+1][0];)r++;return{t:s[r].slice(1),pile:n(255,310),base:n(305,345),frame:i<335?0:Sn((i-326)/24,0,t+1),skin:Sn((i-430)/Math.max(24,e+20-430),0,1)*(t+1),win:n(e+85,e+125),paint:n(e+130,e+172),roof:n(e+150,e+200)}}function pp(i,t){let e={};for(let n in qv)i.d3?.[n]&&(e[n]=i.d3[n]);for(let n of["katha","floors","units","size"])e[n]=i.c?.[n]||i.b?.[n]||"";for(let n of["col","ground","roof","lifts"])e[n]=i.b?.[n]||"";return e.imgs=i.d3?.imgs||[],e.walls=i.d3?.walls||"",e.crop=i.d3?.crop||"",e.start=i.sched?.start||"",Object.assign(e,t)}var Ge=256,gc=i=>()=>(i=i*16807%2147483647)/2147483647,ja=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},ln=(i,t)=>(i%t+t)%t;function du(i,t,e){let n=new Float32Array(Ge*Ge),s=1,r=0;for(let a=0;a<t;a++){let o=i<<a,l=gc(e+a*77),h=new Float32Array(o*o);for(let d=0;d<h.length;d++)h[d]=l();let c=Ge/o;for(let d=0;d<Ge;d++){let u=d/c,f=u|0,_=u-f,p=_*_*(3-2*_),m=f%o*o,g=(f+1)%o*o;for(let M=0;M<Ge;M++){let E=M/c,T=E|0,A=E-T,v=A*A*(3-2*A),x=T%o,y=(T+1)%o;n[d*Ge+M]+=s*((h[m+x]*(1-v)+h[m+y]*v)*(1-p)+(h[g+x]*(1-v)+h[g+y]*v)*p)}}r+=s,s*=.55}for(let a=0;a<n.length;a++)n[a]/=r;return n}var Jv=null,mp=()=>Jv||={a:du(4,5,11),b:du(32,3,23),c:du(8,4,37),w:gc(5)};function Ln(i){let t=ja(Ge),e=t.getContext("2d"),n=e.createImageData(Ge,Ge),s=n.data,{a:r,b:a,c:o}=mp(),l=(h,c)=>{let d=Math.sin(h*127.1+c*311.7)*43758.5;return d-Math.floor(d)};for(let h=0;h<Ge;h++)for(let c=0;c<Ge;c++){let d=h*Ge+c,u=i(c/Ge,h/Ge,r[d],a[d],o[d],l,r,d),f=d*4;typeof u=="number"?s[f]=s[f+1]=s[f+2]=u:(s[f]=u[0],s[f+1]=u[1],s[f+2]=u[2]),s[f+3]=255}return e.putImageData(n,0,0),t}var Kv={plaster:()=>Ln((i,t,e,n,s)=>216+e*34+(n-.5)*22),clean:()=>Ln((i,t,e,n,s)=>232+e*14+(n-.5)*12),stain:()=>Ln((i,t,e,n,s)=>{let r=Math.max(0,e-.5)*2;return 218+s*30-r*42+(n-.5)*16}),conc:()=>Ln((i,t,e,n,s)=>{let r=Math.abs(ln(t*2,1)-.5)>.492?34:0;return 182+e*62+(n-.5)*34-r}),clad:()=>Ln((i,t,e,n,s,r)=>{let o=Math.floor(t*8),l=o%2*.25,h=2,c=Math.floor((i+l)*h),d=ln((i+l)*h,1);return ln(t*8,1)<.07||d<.012?96:186+r(c%h,o)*52+(n-.5)*40+(s-.5)*24}),asphalt:()=>Ln((i,t,e,n,s,r)=>{let a=r(Math.floor(i*256),Math.floor(t*256));return 178+e*40+(n-.5)*46+(a>.93?38:a<.08?-40:0)}),paver:()=>Ln((i,t,e,n,s,r)=>{let o=Math.floor(t*8),l=4,h=o%2*.125,c=Math.floor((i+h)*l),d=ln((i+h)*l,1);return ln(t*8,1)<.09||d<.045?128:192+r(c%l,o)*48+(n-.5)*34}),grass:()=>Ln((i,t,e,n,s,r)=>{let a=r(Math.floor(i*256),Math.floor(t*256)),o=.62+e*.4+(n-.5)*.7+(a-.5)*.34;return[230*o+e*16,236*o,205*o]}),soil:()=>Ln((i,t,e,n,s,r)=>{let a=r(Math.floor(i*200),Math.floor(t*200)),o=150+e*70+(n-.5)*60+(a>.96?40:a<.05?-44:0);return[o,o*.97,o*.92]}),marble:()=>Ln((i,t,e,n,s,r,a,o)=>{let h=ln(i*2,1),c=ln(t*2,1),d=h<.012||c<.012,u=Math.abs(Math.sin((e*5+s*2+r(Math.floor(i*2),Math.floor(t*2))*3)*3.14));return d?186:236+(s-.5)*16-Math.pow(1-u,9)*34}),tiles:()=>Ln((i,t,e,n,s,r)=>{let o=ln(i*4,1),l=ln(t*4,1);return o<.03||l<.03?176:232+r(Math.floor(i*4),Math.floor(t*4))*16+(n-.5)*8}),planks:()=>Ln((i,t,e,n,s,r,a,o)=>{let h=Math.floor(t*8),c=r(h,3),d=2,u=Math.floor(ln(i+c,1)*d),f=ln((i+c)*d,1),_=ln(t*8,1),p=a[Math.floor(ln(t*5+h*.13,1)*Ge)*Ge+Math.floor(ln(i*.7+h*.3,1)*Ge)];return _<.035||f<.006?120:186+r(u,h)*42+(p-.5)*64+(n-.5)*14}),wood:()=>Ln((i,t,e,n,s,r,a)=>{let o=a[Math.floor(ln(t*6,1)*Ge)*Ge+Math.floor(i*Ge)],l=.5+.5*Math.sin((t*22+e*5)*6.283);return 178+o*52+l*18+(n-.5)*12}),cloth:()=>Ln((i,t,e,n)=>220+Math.sin(i*32*6.283)*Math.sin(t*32*6.283)*16+(e-.5)*26+(n-.5)*14),water:()=>Ln((i,t,e,n,s)=>{let r=Math.pow(1-Math.abs(s-.5)*2,7);return[196+r*59,214+r*41,222+r*33]}),cell:()=>Ln((i,t,e,n,s)=>{let r=ln(i*6,1),a=ln(t*6,1);return r<.05||a<.05?255:120+s*26}),rug:()=>Ln((i,t,e,n,s,r)=>{let a=Math.abs(ln(i*4,1)-.5)+Math.abs(ln(t*4,1)-.5);return(a<.2?252:a<.3?150:205)+(n-.5)*34})};function jv(){let i=ja(256),t=i.getContext("2d"),e=gc(91);for(let n=0;n<120;n++){let s=e()*6.283,r=Math.sqrt(e())*100,a=128+Math.cos(s)*r,o=128+Math.sin(s)*r,l=13+e()*13,h=120+e()*110+n/120*25;t.save(),t.translate(a,o),t.rotate(e()*6.283),t.fillStyle=`rgb(${h*.95|0},${Math.min(255,h*1.03)|0},${h*.82|0})`,t.beginPath(),t.moveTo(-l,0),t.quadraticCurveTo(0,-l*.62,l,0),t.quadraticCurveTo(0,l*.62,-l,0),t.fill(),t.strokeStyle="rgba(255,255,220,.25)",t.lineWidth=1,t.beginPath(),t.moveTo(-l,0),t.lineTo(l,0),t.stroke(),t.restore()}return i}var Qv={};function gp(i,t,e=t){let n=new qi(Qv[i]||=i==="leaf"?jv():Kv[i]());return n.colorSpace=nn,n.wrapS=n.wrapT=Lr,n.repeat.set(1/t,1/e),n.anisotropy=8,n}function xp(i,t,e,n){let a=ja(1024,512),o=a.getContext("2d"),l=o.createLinearGradient(0,0,0,512/2);l.addColorStop(0,i),l.addColorStop(.55,t[0]),l.addColorStop(1,t[1]),o.fillStyle=l,o.fillRect(0,0,1024,512/2),n||o.drawImage(_p(),0,0,1024,512/2),o.fillStyle=e,o.fillRect(0,512/2,1024,512/2);let h=gc(8);for(let d=0;d<1024;){let u=16+h()*34,f=8+h()*46,_=n?26+h()*14:126+h()*60;if(o.fillStyle=`rgb(${_|0},${_*1.01|0},${_*1.02|0})`,o.fillRect(d,512/2-f,u,f+3),n)for(let p=0;p<7;p++)h()<.6&&(o.fillStyle="#ffcf87",o.fillRect(d+h()*u,512/2-h()*f,2,3));d+=u+h()*5}let c=new qi(a);return c.colorSpace=nn,c.mapping=tr,c}var fu=null;function _p(){if(fu)return fu;let{a:i,c:t}=mp(),e=1024,n=256,s=ja(e,n),r=s.getContext("2d"),a=r.createImageData(e,n),o=(l,h,c)=>{let d=ln(h,1)*Ge,u=ln(c,1)*Ge,f=d|0,_=u|0,p=d-f,m=u-_,g=(f+1)%Ge,M=(_+1)%Ge;return(l[_*Ge+f]*(1-p)+l[_*Ge+g]*p)*(1-m)+(l[M*Ge+f]*(1-p)+l[M*Ge+g]*p)*m};for(let l=0;l<n;l++){let h=1-l/n,c=1/Math.max(.12,h);for(let d=0;d<e;d++){let u=d/e,f=o(i,u*2,l/n*1.6*Math.min(3,c)*.6)*.68+o(t,u*4,l/n*3)*.32,_=Math.min(1,Math.max(0,(f-.49)*5))*Math.min(1,h*9)*Math.min(1,(1-h)*5),p=(l*e+d)*4;a.data[p]=a.data[p+1]=a.data[p+2]=255-Math.max(0,f-.62)*160,a.data[p+3]=_*215}}return r.putImageData(a,0,0),fu=s}var vp=()=>{let i=ja(128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,222,170,.8)"),e.addColorStop(.4,"rgba(255,205,145,.24)"),e.addColorStop(1,"rgba(255,180,100,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new qi(i);return n.colorSpace=nn,n},yp=()=>{let i=new qi(_p());return i.colorSpace=nn,i};var t1={wood:1,wood2:1,trunk:1},e1={sofa:1,bed:1,quilt:1,cloth:1},n1={leaf:1,leaf2:1},ns=(()=>{let i=4242;return()=>(i=i*16807%2147483647)/2147483647})(),i1=[[0,1,0,[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[0,-1,0,[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[0,0,1,[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[0,0,-1,[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],[1,0,0,[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[-1,0,0,[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]]],Tn=class{constructor(t){this.M=t,this.q={}}k(t){return this.q[t]||={p:[],n:[],t:[],i:[]}}box(t,e,n,s,r,a,o,l=0){if(r<.004||a<.004||o<.004)return this;if(n1[t])return this.puff(t,e,n+a/2,s,r*.62,a*.6,o*.62,Math.round(Mp(r*a*60,10,40)),Math.min(r,a)*.55);if(e1[t]&&Math.min(r,a,o)>.055)return this.rbox(t,e,n,s,r,a,o,Math.min(.09,Math.min(r,a,o)*.42),l);let h=this.k(t),c=Math.cos(l),d=Math.sin(l),u=e*c-s*d,f=e*d+s*c,_=t1[t];for(let[p,m,g,M]of i1){let E=h.p.length/3,T=_&&(m?o>r:a>(p?o:r));for(let[A,v,x]of M){let y=(A-.5)*r,I=(x-.5)*o,P=p?f+I:u+y,U=m?f+I:n+v*a;h.p.push(e+y*c+I*d,n+v*a,s-y*d+I*c),h.n.push(p*c+g*d,m,-p*d+g*c),T?h.t.push(U,P):h.t.push(P,U)}h.i.push(E,E+1,E+2,E,E+2,E+3)}return this}rbox(t,e,n,s,r,a,o,l,h=0){let c=this.k(t),d=Math.cos(h),u=Math.sin(h),f=[r/2,a/2,o/2],_=n+a/2;for(let p=0;p<3;p++)for(let m of[-1,1]){let g=(p+1)%3,M=(p+2)%3,E=c.p.length/3,T=[-f[g],-f[g]+l,f[g]-l,f[g]],A=[-f[M],-f[M]+l,f[M]-l,f[M]];for(let v=0;v<4;v++)for(let x=0;x<4;x++){let y=[0,0,0];y[p]=m*f[p],y[g]=T[x],y[M]=A[v];let I=y.map((G,N)=>Mp(G,-f[N]+l,f[N]-l)),P=y.map((G,N)=>G-I[N]),U=Math.hypot(...P)||1,V=P.map(G=>G/U),k=I[0]+V[0]*l,W=I[1]+V[1]*l,X=I[2]+V[2]*l;c.p.push(e+k*d+X*u,_+W,s-k*u+X*d),c.n.push(V[0]*d+V[2]*u,V[1],-V[0]*u+V[2]*d),c.t.push(y[g],y[M])}for(let v=0;v<3;v++)for(let x=0;x<3;x++){let y=E+v*4+x;m>0?c.i.push(y,y+1,y+5,y,y+5,y+4):c.i.push(y,y+5,y+1,y,y+4,y+5)}}return this}puff(t,e,n,s,r,a,o,l,h){let c=this.k(t);for(let d=0;d<l;d++){let u=ns()*6.283,f=Math.acos(1-2*ns()),_=.45+.55*Math.sqrt(ns()),p=Math.sin(f)*Math.cos(u),m=Math.cos(f),g=Math.sin(f)*Math.sin(u),M=e+p*r*_,E=n+m*a*_,T=s+g*o*_,A=ns()-.5,v=ns()-.5,x=ns()-.5,y=Math.hypot(A,v,x)||1;A/=y,v/=y,x/=y;let I=p+(ns()-.5)*1.3,P=m+(ns()-.5)*1.3,U=g+(ns()-.5)*1.3,V=v*U-x*P,k=x*I-A*U,W=A*P-v*I;y=Math.hypot(V,k,W)||1,V/=y,k/=y,W/=y;let X=h*(.75+ns()*.5),G=p,N=m*.8+.45,O=g;y=Math.hypot(G,N,O)||1;let B=c.p.length/3;for(let[Z,mt]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.p.push(M+(A*Z+V*mt)*X,E+(v*Z+k*mt)*X,T+(x*Z+W*mt)*X),c.n.push(G/y,N/y,O/y),c.t.push((Z+1)/2,(mt+1)/2);c.i.push(B,B+1,B+2,B,B+2,B+3,B,B+2,B+1,B,B+3,B+2)}return this}loft(t,e,n,s,r,a=0){let o=this.k(t),l=Math.cos(a),h=Math.sin(a),c=o.p.length/3,d=[],u=12,f=([v,x,y,I,P=.86])=>{let U=I-y,V=Math.min(.16,U*.3),k=x*P;return[[-x+V,y],[x-V,y],[x,y+V],[x,y+U*.5],[k+.02,I-V],[k-V,I],[V-k,I],[-k-.02,I-V],[-x,y+U*.5],[-x,y+V]].map(W=>[...W,v])},_=[[e[0][0],e[0][1]*.02,(e[0][2]+e[0][3])/2,(e[0][2]+e[0][3])/2+.01],...e,[e[e.length-1][0],.01,(e[e.length-1][2]+e[e.length-1][3])/2,(e[e.length-1][2]+e[e.length-1][3])/2+.01]].map(f),p=10,m=_.flat(),g=m.map(()=>[0,0,0]),M=[];for(let v=0;v+1<_.length;v++)for(let x=0;x<p;x++){let y=v*p+x,I=v*p+(x+1)%p,P=y+p,U=I+p;M.push([y,P,I],[I,P,U])}let E=(v,x,y)=>{let I=x.map((U,V)=>U-v[V]),P=y.map((U,V)=>U-v[V]);return[I[1]*P[2]-I[2]*P[1],I[2]*P[0]-I[0]*P[2],I[0]*P[1]-I[1]*P[0]]};for(let v of M){let x=E(m[v[0]],m[v[1]],m[v[2]]);for(let y of v)for(let I=0;I<3;I++)g[y][I]+=x[I]}let T=g[p+3],A=T[0]>=0?1:-1;m.forEach((v,x)=>{let y=g[x],I=(Math.hypot(...y)||1)*A;o.p.push(n+v[0]*l+v[2]*h,s+v[1],r-v[0]*h+v[2]*l),o.n.push((y[0]*l+y[2]*h)/I,y[1]/I,(-y[0]*h+y[2]*l)/I),o.t.push(v[2],v[0])});for(let v of M)A>0?o.i.push(c+v[0],c+v[1],c+v[2]):o.i.push(c+v[0],c+v[2],c+v[1]);return this}cable(t,e,n,s,r=.02){let o=this.k(t),l=null;for(let h=0;h<=9;h++){let c=h/9,d=[e[0]+(n[0]-e[0])*c,e[1]+(n[1]-e[1])*c-s*4*c*(1-c),e[2]+(n[2]-e[2])*c],u=o.p.length/3;for(let[f,_]of[[0,r],[r,-r*.6],[-r,-r*.6]])o.p.push(d[0],d[1]+_,d[2]+f),o.n.push(0,Math.sign(_),f?Math.sign(f):0),o.t.push(0,0);if(l!==null)for(let f=0;f<3;f++){let _=(f+1)%3;o.i.push(l+f,u+f,l+_,l+_,u+f,u+_,l+f,l+_,u+f,l+_,u+_,u+f)}l=u}return this}wheel(t,e,n,s,r,a=0){let o=Math.cos(a),l=Math.sin(a);for(let[h,c,d]of[["black",s,r],["silver",s*.58,r+.02]]){let u=this.k(h),f=u.p.length/3,_=16,p=(m,g,M,E,T,A)=>{u.p.push(t+m*o+M*l,e+g,n-m*l+M*o),u.n.push(E*o+A*l,T,-E*l+A*o),u.t.push(g,M)};for(let m=0;m<=_;m++){let g=m/_*6.28319,M=Math.cos(g),E=Math.sin(g);if(p(-d/2,M*c,E*c,0,M,E),p(d/2,M*c,E*c,0,M,E),p(-d/2,M*c,E*c,-1,0,0),p(d/2,M*c,E*c,1,0,0),m){let T=f+m*4;u.i.push(T-4,T-3,T,T,T-3,T+1),m<_&&u.i.push(f+2,T+2-4,T+2,f+3,T+3,T+3-4)}}}return this}span(t,e,n,s,r,a,o){return this.box(t,(e+n)/2,Math.min(s,r),(a+o)/2,Math.abs(n-e),Math.abs(r-s),Math.abs(o-a))}cyl(t,e,n,s,r,a,o=r,l=12){let h=this.k(t),c=h.p.length/3;for(let u=0;u<=l;u++){let f=u/l*6.28319,_=Math.cos(f),p=Math.sin(f);if(h.p.push(e+_*r,n,s+p*r,e+_*o,n+a,s+p*o),h.n.push(_,0,p,_,0,p),h.t.push(n,f*r,n+a,f*r),u){let m=c+u*2;h.i.push(m-2,m-1,m,m,m-1,m+1)}}let d=h.p.length/3;h.p.push(e,n+a,s),h.n.push(0,1,0),h.t.push(e,s);for(let u=0;u<=l;u++){let f=u/l*6.28319;h.p.push(e+Math.cos(f)*o,n+a,s+Math.sin(f)*o),h.n.push(0,1,0),h.t.push(e+Math.cos(f)*o,s+Math.sin(f)*o),u&&h.i.push(d,d+u+1,d+u)}return this}tree(t,e,n=1,s=0){this.cyl("trunk",t,s,e,.15*n,2.5*n,.09*n,9);for(let a=0;a<4;a++){let o=a*1.7+t,l=Math.cos(o)*.55*n,h=Math.sin(o)*.55*n;for(let c=0;c<3;c++)this.box("trunk",t+l*(c+.5)/3,s+(2.1+c*.32)*n,e+h*(c+.5)/3,.07*n,.36*n,.07*n)}let r=n<.7?.6:1;for(let[a,o,l,h,c]of[[0,3.7,0,1.35,"leaf"],[.95,3.1,.45,.95,"leaf2"],[-.9,3.2,-.5,1,"leaf"],[.2,3,-1,.85,"leaf"],[-.35,3.05,1,.85,"leaf2"],[.1,4.5,.1,.8,"leaf2"]])this.puff(c,t+a*n,s+o*n,e+l*n,h*n,h*.82*n,h*n,Math.round((26+h*14)*r),.52*n);return this}bush(t,e,n=1,s=0){return this.puff("leaf2",t,s+.3*n,e,.36*n,.3*n,.36*n,22,.2*n)}car(t,e,n,s=0,r=0){let a=Math.cos(s),o=Math.sin(s),l=(h,c,d,u,f,_,p)=>this.box(h,t+c*a+u*o,r+d,e-c*o+u*a,f,_,p,s);this.loft(n,[[-2.16,.74,.4,.8],[-2.02,.84,.27,.93],[-1.3,.88,.2,.95],[0,.89,.2,.93],[.95,.88,.2,.9],[1.75,.84,.25,.78],[2.13,.72,.33,.62]],t,r,e,s),this.loft("cglass",[[-1.72,.7,.84,.95,.9],[-1.05,.74,.84,1.4,.8],[.12,.74,.84,1.43,.8],[1.02,.74,.82,.92,.9]],t,r,e,s),this.loft(n,[[-1.12,.58,1.375,1.425,.92],[-.5,.61,1.41,1.46,.92],[.14,.59,1.4,1.45,.92]],t,r,e,s);for(let h of[-1,1]){for(let c of[-1.38,1.32])this.wheel(t+h*.8*a+c*o,r+.32,e-h*.8*o+c*a,.32,.22,s);l("lamp",h*.55,.56,2.02,.3,.11,.1),l("red",h*.62,.72,-2.08,.26,.12,.08),l(n,h*.72,.9,-.42,.05,.46,.07),l("black",h*.93,.86,.72,.14,.1,.1)}return l("frame",0,.36,2.08,.9,.12,.08),l("white",0,.5,-2.15,.42,.12,.03),this}cng(t,e,n=0,s=0){let r=Math.cos(n),a=Math.sin(n),o=(l,h,c,d,u,f,_)=>this.box(l,t+h*r+d*a,s+c,e-h*a+d*r,u,f,_,n);this.loft("cng",[[-1.25,.56,.35,.95],[-1.1,.64,.28,1.02],[.1,.64,.28,.8],[.75,.5,.3,.9],[1.25,.3,.34,.86]],t,s,e,n),this.loft("cng",[[-1.24,.56,1.5,1.62,.9],[-.6,.64,1.6,1.74,.88],[.5,.6,1.58,1.7,.88],[.72,.5,1.52,1.6,.9]],t,s,e,n),o("black",0,.95,-1.12,1.16,.62,.06),o("pane",0,.9,.72,.92,.66,.03);for(let l of[-1,1])o("frame",l*.56,.8,-.1,.04,.82,.04),o("frame",l*.5,.86,.72,.05,.74,.05),this.wheel(t+l*.58*r-.8*a,s+.24,e-l*.58*a-.8*r,.24,.14,n);return o("black",0,.8,-.62,1.05,.16,.5),this.wheel(t+1.02*a,s+.24,e+1.02*r,.24,.14,n),o("lamp",0,.66,1.24,.18,.16,.06),this}man(t,e,n="quilt",s=0,r=0){let a=Math.cos(s),o=Math.sin(s),l=(h,c,d,u,f,_,p,m)=>this.rbox(h,t+c*a+u*o,r+d,e-c*o+u*a,f,_,p,m,s);return l("frame",-.09,0,.07,.15,.84,.17,.06),l("frame",.09,0,-.07,.15,.84,.17,.06),l(n,0,.78,0,.42,.64,.25,.1),l(n,-.25,.84,-.05,.11,.56,.13,.05),l(n,.25,.84,.05,.11,.56,.13,.05),l("skin",0,1.44,.01,.18,.24,.2,.085),l("black",0,1.58,-.02,.195,.12,.215,.055),this}build(t=!0){let e=new Mn;for(let n in this.q){let{p:s,n:r,t:a,i:o}=this.q[n],l=new yi;l.setAttribute("position",new sn(s,3)),l.setAttribute("normal",new sn(r,3)),l.setAttribute("uv",new sn(a,2)),l.setIndex(o);let h=new We(l,this.M[n]);h.name=n,h.castShadow=t&&!this.M[n].transparent&&n!=="mark",h.receiveShadow=!0,e.add(h)}return this.q={},e}wall(t,e,n,s,r,a,o,l=[],h=.2,c=null,d=0){let u=Math.hypot(s-e,r-n),f=(s-e)/u,_=(r-n)/u,p=Math.atan2(-_,f),m=(M,E,T,A,v,x=h,y=0)=>this.box(M,e+f*(E+T)/2-_*y,a+A,n+_*(E+T)/2+f*y,T-E,v-A,x,p),g=0;for(let M of[...l].sort((E,T)=>E.a-T.a)){let E=Math.max(g,M.a),T=Math.min(u,M.b);if(T-E<.15)continue;m(t,g,E,0,o);let A=Math.min(M.hi,o);if(M.lo>0&&m(t,E,T,0,Math.min(M.lo,o)),A<o&&m(t,E,T,A,o),M.k==="win"||M.k==="glass"){let v=(d+Math.round(E*7))%3?"glass":"glass2",x=Math.max(1,Math.round((T-E)/.95));if(m(c?v:"pane",E,T,M.lo,A,.03),A-M.lo>.3)for(let y=0;y<=x;y++)m("frame",E+(T-E)*y/x-(y?y===x?.06:.03:0),E+(T-E)*y/x+(y?y===x?0:.03:.06),M.lo,A,.09);m("frame",E,T,A-.06,A,.09),m("frame",E,T,M.lo,M.lo+.06,.09),c&&M.lo>.3&&m("trim",E-.08,T+.08,M.lo-.08,M.lo,h+.16)}g=T}return m(t,g,u,0,o),this}},Mp=(i,t,e)=>Math.min(e,Math.max(t,i)),xc=(i,t,e,n=1.9)=>(i.onBeforeCompile=s=>{s.uniforms.rD=i.userData.d||={value:.5},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP,vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP,vWN;uniform float rD;float rh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}`).replace("#include <emissivemap_fragment>",`
{vec3 n=normalize(vWN),r=normalize(vWP-cameraPosition);bool z=abs(n.z)>.5;vec2 P=vec2(z?vWP.x:vWP.z,vWP.y-(${t.toFixed(3)})),C=vec2(${n.toFixed(2)},${e.toFixed(3)});vec3 d=z?vec3(r.x,r.y,-r.z*sign(n.z)):vec3(r.z,r.y,-r.x*sign(n.x));d.z=max(d.z,.02);vec2 id=floor(P/C),q=P-id*C;float k=rh(id+(z?0.:41.)+sign(n.x+n.z)*7.),k2=rh(id*1.7+3.),D=3.2;
float tx=d.x>0.?(C.x-q.x)/d.x:-q.x/min(d.x,-1e-4),ty=d.y>0.?(C.y-q.y)/d.y:-q.y/min(d.y,-1e-4),tz=D/d.z,t=min(min(tx,ty),tz);vec3 h=vec3(q,0.)+d*t;
vec3 w=mix(vec3(.72,.66,.56),vec3(.55,.62,.62),step(.6,k2)),c=t==ty?(d.y>0.?vec3(.8):vec3(.34,.22,.14)):w;if(t==tz){vec2 e=abs(h.xy-vec2(C.x*(.3+.4*k),1.5));if(e.x<.45&&e.y<.32)c=mix(vec3(.2,.3,.34),vec3(.5,.28,.16),k2);if(h.y<.85&&h.x>C.x*.15&&h.x<C.x*.85)c=mix(vec3(.24,.3,.28),vec3(.3,.18,.1),k);}
c*=mix(1.,.3,h.z/D);float cv=k<.3?.22:k<.62?.42:k<.72?1.02:.12;float x=(q.x+d.x*.14/d.z)/C.x;if(x<cv*.5||x>1.-cv*.5){float f=.72+.28*sin(x*C.x*46.);c=mix(vec3(.78,.7,.58),vec3(.6,.66,.7),step(.5,k2))*f*.8;}
float nk=emissive.r,lit=step(.38,rh(id*2.3+9.));totalEmissiveRadiance=c*rD+c*vec3(1.,.74,.42)*nk*(.12+2.2*lit);}`)},i);function bp(i,t,e=3,n=3.05){let s=(l,h=.85,c=0,d={})=>new Mi({color:l,roughness:h,metalness:c,...d}),r=(l,h,c={})=>s(l,.12,0,{transparent:!0,opacity:h,depthWrite:!1,...c}),a=(l,h,c,d=.85,u=0,f={})=>{let _=gp(h,c,f.ry||c);return delete f.ry,s(l,d,0,{map:_,...u?{bumpMap:_,bumpScale:u}:{},...f})},o=l=>a(l,"leaf",1,.8,0,{alphaTest:.42});return{wall:a(i,"clean",3.2,.86,.5),dark:a(t,"clad",1.6,.8,3),trim:a("#fffcf5","clean",2.6,.75,.3),slab:a("#cfcdc6","conc",3,.92,1),conc:a("#bdbbb4","conc",2.4,.95,1),glass:xc(s("#93a4aa",.03,1,{emissive:"#ffffff",emissiveIntensity:0}),e,n),glass2:xc(s("#93a4aa",.03,1,{emissive:"#ffffff",emissiveIntensity:0}),e,n),cglass:s("#4d626b",.04,.85),pane:r("#a9d3de",.32),rail:r("#b7dce2",.3),frame:s("#20292d",.45,.5),steel:s("#a3adb1",.32,.85),wood:a("#9c6d48","wood",1.1,.55,.8),wood2:a("#cdab82","wood",1.3,.5,.6),grass:a("#7c9d63","grass",7,1,2),lawn:a("#78ac4b","grass",3,1,3),ground:a("#a3b089","grass",11,1,2),s1:a("#a5815a","soil",4,1,2),s2:a("#bd8d5d","soil",5,1,2),s3:a("#d0a970","soil",5,1,2),s4:a("#a69c87","soil",4,1,2),road:a("#676b6d","asphalt",3.4,.93,1.5),mark:s("#ece9dd",.75),path:a("#d3cabb","paver",1.6,.9,2),plot:a("#c4a581","soil",6,1,3),nb:a("#f3ead6","stain",8,.95),nb2:a("#e4e3dc","stain",7,.95),nb3:a("#efd6b8","stain",8,.95),nb4:a("#cddcda","stain",9,.95),nb5:a("#c4826b","stain",6,.95),nw:xc(s("#7f8f95",.1,1,{emissive:"#ffffff",emissiveIntensity:0}),0,3,1.5),nw2:xc(s("#7f8f95",.1,1,{emissive:"#ffffff",emissiveIntensity:0}),0,3,1.5),trunk:a("#7d5c41","wood",.7,1,3),leaf:o("#6d9a45"),leaf2:o("#8db653"),black:s("#1b2023",.6),white:s("#f6f4ef",.38),red:s("#a5281f",.22,.25),blue:s("#24577d",.2,.35),silver:s("#c9ced0",.22,.6),cng:s("#1f7a3f",.35,.1),skin:s("#9a6a4b",.8),lamp:s("#fff2cc",.4,0,{emissive:"#ffdf9a",emissiveIntensity:.4}),tile:a("#f1ebdf","marble",1.2,.22),tile2:a("#dce5e6","tiles",1.2,.25,.8),tile3:a("#cdac88","planks",1.7,.42,.8),part:a("#fdfaf4","clean",3,.9),cap:s("#46555a",.8),sofa:a("#5c827a","cloth",.5,.97,1.5),cloth:a("#e3d2b2","cloth",.4,.97,1.2),bed:a("#ffffff","cloth",.6,.95,.8),quilt:a("#8ba6b6","cloth",.5,.95,1.6),rug:a("#a9735c","rug",1,1,1),counter:s("#30393b",.16,.1),pool:a("#36b4cb","water",2.4,.04,.6),shop:s("#ffe1a6",.5,0,{emissive:"#ffcf80",emissiveIntensity:.35}),sign:s("#005f2e",.5),raw:a("#b9715a","clad",1,.95,2),crane:s("#e2a52c",.5),solar:a("#2c4f7e","cell",1,.16,0,{metalness:.4}),core:a("#b4c2c3","plaster",2,.85)}}function wp(i,t,e=1024,n=360){let s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d"),a=new qi(s);a.colorSpace=nn,a.anisotropy=4;let o=()=>{r.fillStyle="#005f2e",r.fillRect(0,0,e,n),r.fillStyle="#f4b860",r.fillRect(0,n-14,e,14),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle";let l=150;do r.font=`${l-=6}px Tiro, serif`;while(r.measureText(i).width>e-90&&l>40);r.fillText(i,e/2,t?n*.42:n/2),t&&(r.font="600 46px Anek, sans-serif",r.fillStyle="#dcefdf",r.fillText(t,e/2,n*.78,e-80)),a.needsUpdate=!0};return o(),{t:a,draw:o,m:new Xi({map:a,side:bi})}}var wi=(i,t,e)=>new ee(i).lerp(new ee(t),e);var Qa=i=>()=>(i=i*16807%2147483647)/2147483647,s1=(i,t,e)=>Math.min(e,Math.max(t,i)),Qe=(i,t)=>t?i.gh+(t-1)*i.fh:0;function Sp(i,t,e){let n=()=>new Tn(i),s={},r=[],o=t.pw/2,l=t.pl/2,h=[["s4",-15,-9],["s3",-9,-4.5],["s2",-4.5,-1.2],["s1",-1.2,-.25],["ground",-.25,0]],c=t.road,d=t.rd,u=-l-(d.b?d.b+2.6:0),f=v=>v?v+2.6:0,_=(v,x,y,I,P)=>{for(let[U,V,k]of h)v.span(U,x,y,V,k,I,P)},p=n();_(p,-62,62,-62,-l),_(p,-62,-o,-l,l),_(p,o,62,-l,l),p.span("s4",-o,o,-15,-13.2,-l,l);for(let[v,x]of[[-1,d.l],[1,d.r]])if(x){let y=v*(o+1.2),I=v*(o+1.2+x);p.span("road",y,I,.01,.055,-62,l),p.span("path",v*o,y,0,.14,-62,l),p.span("path",I,I+v*1.2,0,.14,-62,l);for(let P=-59;P<l;P+=6)p.box("mark",(y+I)/2,.055,P+1.3,.14,.02,2.6)}if(d.b){let v=-l-1.2,x=v-d.b;p.span("road",-62,62,.01,.05,x,v);for(let[y,I]of[[-62,-o-(d.l?1.2:0)],[-o,o],[o+(d.r?1.2:0),62]])p.span("path",y,I,0,.13,v,-l);for(let y of[[-62,-o-f(d.l)],[-o,o],[o+f(d.r),62]])p.span("path",y[0],y[1],0,.13,x-1.2,x);for(let y=-62;y<62;y+=6)p.box("mark",y+1.3,.05,(v+x)/2,2.6,.02,.14);p.car(-o-5,(v+x)/2+d.b*.22,"blue",Math.PI/2,.05)}d.r&&p.car(o+1.2+d.r*.72,-l*.5,"white",0,.05),d.l&&p.car(-o-1.2-d.l*.72,-l*.3,"silver",Math.PI,.05);let m=Qa(71),g=Qa(11),M=(v,x,y,I,P,U=1)=>{let V=P*3,k=["nb","nb2","nb3","nb","nb4","nb5"][Math.floor(g()*6)],W="nb2";p.box(k,v,0,x,y,V,I);for(let X=1;X<=P;X++)p.box(W,v,X*3-.12,x,y+.16,.14,I+.16);for(let X=0;X<P;X++)for(let G of[-1,1]){let N=g()<.5;for(let O=-y/2+1.5,B=0;O<y/2-1;O+=2.7,B++)if(G===U&&X&&B%2===0===N&&y>7){p.box(W,v+O,X*3-.02,x+G*(I/2+.55),2.3,.12,1.1),p.box(k,v+O,X*3+.1,x+G*(I/2+1.05),2.3,.85,.08);for(let Z of[-1.12,1.12])p.box(k,v+O+Z,X*3+.1,x+G*(I/2+.55),.08,.85,1);p.box(m()<.4?"nw2":"nw",v+O,X*3+.1,x+G*(I/2+.02),1.5,2.1,.06)}else p.box(m()<.4?"nw2":"nw",v+O,X*3+.95,x+G*(I/2+.01),1.35,1.3,.05),p.box("trim",v+O,X*3+.95,x+G*(I/2+.03),.05,1.3,.06),p.box(W,v+O,X*3+2.32,x+G*(I/2+.2),1.7,.08,.45);for(let O=-I/2+1.5;O<I/2-1;O+=3)p.box(m()<.4?"nw2":"nw",v+G*(y/2+.01),X*3+.95,x+O,.05,1.3,1.25),p.box(W,v+G*(y/2+.18),X*3+2.32,x+O,.4,.08,1.6)}for(let X of[-1,1])p.box(k,v,V,x+X*(I/2-.06),y,.8,.12),p.box(k,v+X*(y/2-.06),V,x,.12,.8,I);if(p.box(k,v+y*.2,V,x,2.4,2.3,2.8),p.box(W,v+y*.2,V+2.3,x,2.8,.12,3.2),g()<.8&&p.cyl("black",v+y*.2,V+2.42,x,.55,1.1,.55,12),g()<.45)for(let X=0;X<4;X++)p.bush(v-y*.34+X*.8,x+U*(I/2-.5),.8+g()*.5,V+.1);if(g()<.3)for(let X of[-1,0,1])for(let G of[-1,1]){p.box("conc",v+X*y*.38,V,x+G*I*.36,.28,1,.28);for(let N of[-.08,.08])p.box("trunk",v+X*y*.38+N,V+1,x+G*I*.36,.03,.8,.03)}};for(let v of[-1,1]){let x=o+2+f(v>0?d.r:d.l);for(let y=0;x<44;y++){let I=9+g()*5;for(let[P,U]of[[0,t.pl*.72],[d.b?u-l:-t.pl*.95,t.pl*.7]])M(v*(x+I/2),P+l-U/2-1.5,I,U,y||P?2+Math.floor(g()*3):1+Math.floor(g()*2));x+=I+1.6+g()*2}}for(let v=-o-2;v<o+3;){let x=8+g()*4;M(v+x/2,u-3-t.pl*.3,x,t.pl*.55,3+Math.floor(g()*3)),v+=x+1.4}for(let v=0;v<22;v++){let x=(g()-.5)*110,y=u-t.pl-4-g()*22;p.tree(x,y,1+g()*.7)}s.rear=p.build(),p=n(),_(p,-62,62,l,62),p.span("path",-62,62,0,.14,l,l+1.2),p.span("road",-62,62,.01,.05,l+1.2,l+1.2+c),p.span("path",-62,62,0,.14,l+1.2+c,l+2.6+c);for(let v=-62;v<62;v+=6)p.span("mark",v,v+2.6,.05,.07,l+1.2+c/2-.07,l+1.2+c/2+.07);p.car(-o-8,l+1.2+c*.27,"silver",Math.PI/2,.05),p.car(o+13,l+1.2+c*.74,"red",-Math.PI/2,.05),p.cng(-o-1.5,l+1.2+c*.74,-Math.PI/2,.05),p.cng(o+5+(d.r||0),l+1.2+c*.3,Math.PI/2,.05);{let v=l+2.25+c,x=8.2,y=[-52,-28,-o-6.5,o+9,o+32,58];y.forEach((I,P)=>{p.cyl("conc",I,0,v,.16,x+.8,.11,9);for(let U of[0,-.7])p.box("steel",I,x+U,v,.07,.07,1.5);if(P%3===1&&(p.cyl("steel",I+.42,x-2.4,v,.3,.95,.3,12),p.box("steel",I+.2,x-1.9,v,.4,.06,.06)),P)for(let[U,V]of[[.07,-.65],[.07,0],[.07,.65],[-.63,-.55],[-.63,.55],[-1.5,.05],[-1.75,0]])p.cable("black",[y[P-1],x+U,v+V],[I,x+U,v+V],.5+Math.abs(V)*.3-U*.15,U<-1?.035:.018)});for(let I=-40;I<40;I+=1.1)g()<.8&&p.bush(I,l+3.3+c+g()*.5,1+g()*1.1);for(let I=0;I<16;I++)p.tree((g()-.5)*90,l+8+c+g()*18,.8+g()*.7)}for(let v of[l+1.12,l+1.2+c])p.span("conc",-62,62,.05,.17,v,v+.1);if(c>4)for(let v=l+1.7;v<l+.9+c;v+=.95)p.span("mark",-o-5.4,-o-2.6,.05,.066,v,v+.5);[[-o*.4,.6,"red",1.5],[o*.55,.55,"cloth",-1.6],[-o-4.2,.6,"blue",1.4],[o*.2,2+c,"quilt",1.7],[-o*.9,2.1+c,"white",-1.5]].forEach(([v,x,y,I])=>p.man(v,l+x,y,I,.14));for(let v=-58;v<62;v+=8.5)if(Math.abs(v)>o+9&&p.tree(v,l+4.6+c,.8+g()*.5),Math.abs(v)>5){let x=v+4,y=l+1.9+c;p.cyl("steel",x,0,y,.08,5.6,.05,10),p.box("steel",x,5.55,y-.6,.07,.07,1.3),p.box("lamp",x,5.45,y-1.1,.24,.1,.5),r.push([x,y-1.1])}s.front=p.build(),p=n();{let v=l+3+c;for(let x=-40;x<40;){let y=9+g()*5,I=9+g()*3;M(x+y/2,v+3.5+I/2,y,I,2+Math.floor(g()*4),-1),x+=y+1.4+g()*2}for(let x=-44;x<44;){let y=10+g()*6;M(x+y/2,v+24,y,11,4+Math.floor(g()*4)),x+=y+3}}s.far=p.build(),p=n(),p.span("plot",-o,o,-.25,.02,-l,l),s.plot=p.build(!1),p=n();for(let[v,x,y,I]of[[-o,-l,o,-l],[-o,-l,-o,l],[o,-l,o,l],[-o,l,o,l]]){let P=Math.hypot(y-v,I-x),U=Math.max(2,Math.round(P/2.6));for(let V=0;V<=U;V++)p.box("wood",v+(y-v)*V/U,0,x+(I-x)*V/U,.12,1.25,.12);for(let V of[.45,1.02])p.box("trim",(v+y)/2,V,(x+I)/2,v===y?.05:P,.07,v===y?P:.05)}let E=Qa(5);for(let v=0;v<26;v++)p.bush((E()-.5)*(t.pw-1),(E()-.5)*(t.pl-1),.35+E()*.5);s.fence=p.build(),p=n();let T=Math.min(4.2,t.pw*.36),A=o-T-.9;p.span("path",-o,o,.02,.08,-l,l),p.span("trim",-o,-o+.16,0,1.9,-l,l),p.span("trim",o-.16,o,0,1.9,-l,l),p.span("trim",-o,o,0,1.9,-l,-l+.16),p.span("trim",-o,A,0,1.5,l-.16,l),p.span("dark",-o,A,1.5,1.62,l-.2,l+.04),p.span("trim",A+T,o,0,1.5,l-.16,l);for(let v of[A,A+T])p.box("dark",v,0,l-.1,.42,2.5,.42),p.box("lamp",v,2.5,l-.1,.26,.3,.26);for(let v=A+.3;v<A+T-.15;v+=.24)p.box("frame",v,.12,l-.1,.05,1.75,.05);p.span("frame",A+.2,A+T-.2,.3,.38,l-.13,l-.07),p.span("frame",A+.2,A+T-.2,1.6,1.7,l-.13,l-.07);for(let v=-o+.9;v<A-.4;v+=.8)p.bush(v,l-.62,.95,.08);return s.yard=p.build(),Object.defineProperty(s,"lamps",{value:r,enumerable:!1}),s}function Tp(i,t,e){let n=Qr(t),s=e.base==="1"?-3.3:-1.1,r={pile:[],y:s},a=new Tn(i);for(let{x:o,z:l}of n.P)for(let h of[-.42,.42])a.cyl("slab",o+h,-11.5,l,.27,11.5,.27,10);r.pile=a.build(),r.pile.position.y=s-.3,a=new Tn(i);for(let{x:o,z:l}of n.P)a.box("conc",o,s-.7,l,1.7,.75,1.1),a.box("conc",o,s,l,.42,-s,.42);for(let o of n.Z)a.box("slab",0,-.62,o,t.W,.5,.3);for(let o of n.X){let l=n.P.filter(d=>d.x===o).map(d=>d.z),h=Math.min(...l),c=Math.max(...l);c>h&&a.box("slab",o,-.62,(h+c)/2,.3,.5,c-h)}if(e.base==="1"){let o=t.W/2,l=t.D/2;a.span("conc",-o,o,s-.1,s+.12,-l,l),a.span("conc",-o,o,s,0,-l,-l+.25),a.span("conc",-o,-o+.25,s,0,-l,l),a.span("conc",o-.25,o,s,0,-l,l);let h=0;for(let c=-o+2;c<o-1.2;c+=2.7)a.car(c,l-3.2,["silver","blue","red","white"][h++%4],0,s+.12)}return r.base=a.build(),r}function Ap(i,t,e){let n=new Tn(i),s=Qe(t,e),r=e?t.fh:t.gh,a=Qr(t),o=t.W/2,l=t.D/2;if(n.span("slab",-o,o,s-(e?.18:-.02),s+(e?0:.12),-l,l),e<=t.floors){for(let{x:h,z:c}of a.P)n.box("conc",h,s,c,.36,r-.18,.36);for(let h of[-l+.15,l-.15])n.box("slab",0,s+r-.5,h,t.W,.32,.28);for(let h of[-o+.15,o-.15])n.box("slab",h,s+r-.5,0,.28,.32,t.D)}return n.build()}var Ep=i=>(t,e)=>[i.x+t,i.back?i.z+e:i.z-e];function Cp(i,t,e,n){let s=new Tn(i),r=Qe(t,n),a=t.fh-.18,o=e.rail||"glass",l=Qa(31+n*77);l();for(let f of t.F){let _=Ep(f),p=f.back?-1:1,m=t.rooms.filter(I=>I.r===0),g=es(t),M=ar(t),E=M.front,[T,A]=_(0,.1),[v]=_(t.fw,.1);s.wall("wall",T,A,v,A,r,a,E,.2,1,n*5+f.i);for(let I of g){let P=I.w-.5,U=f.x+I.x+I.w/2,V=f.z+p*.62,k=f.z+p*1.2;if(s.box("trim",U,r-.16,V,P+.1,.2,1.24),o==="wall")s.box("wall",U,r+.04,k,P,1,.12);else if(o==="steel"){for(let W=-P/2;W<=P/2+.01;W+=.14)s.box("frame",U+W,r+.04,k,.03,.95,.03);s.box("frame",U,r+.98,k,P,.06,.06)}else s.box("rail",U,r+.06,k,P,.92,.03),s.box("steel",U,r+.98,k,P,.05,.07);for(let W of[-1,1])o==="wall"?s.box("wall",U+W*P/2,r+.04,V,.12,1,1.2):(s.box(o==="steel"?"frame":"rail",U+W*P/2,r+.06,V,.03,.92,1.16),s.box("steel",U+W*P/2,r+.98,V,.05,.05,1.2));if(l()<.75&&s.bush(U-P/2+.5,k-p*.35,.9,r+.04),l()<.45&&s.bush(U+P/2-.5,k-p*.35,1.1,r+.04),s.box("lamp",U,r+a-.06,V,.3,.05,.3),I.t==="living")for(let W of[-1,1])s.box("dark",U+W*(I.w/2-.1),r-.18,f.z+p*.68,.2,t.fh,1.42)}for(let I of m)if(I.x>.1){let P=f.x+I.x;for(let U=-3;U<=3;U++)s.box("wood",P+U*.15,r-.18,f.z+p*.05,.075,t.fh,.12)}s.box("trim",f.x+t.fw/2,r+a-.1,f.z+p*.02,t.fw,.1,.1);let x=m.find(I=>I.t==="master");if(x&&!g.includes(x))for(let I=0;I<5;I++)s.box("wood",f.x+x.x+x.w*.82+I*.16,r,f.z+p*.06,.07,a,.12);for(let[I,P]of[[f.L,0],[f.R,t.fw]])if(I){let U=P?-1:1,V=P?M.R:M.L,k=f.x+P+U*.1,[,W]=_(0,0),[,X]=_(0,t.fd);s.wall("wall",k,W,k,X,r,a,V,.2,1,n*3+f.i),V.forEach((G,N)=>{let O=_(0,(G.a+G.b)/2)[1],B=f.x+P-U*.24;G.b-G.a>.8&&(N+n)%3!==1&&(s.box("white",B,r+.18,O,.32,.56,.82),s.wheel(B-U*.17,r+.46,O-.08,.22,.03),s.box("steel",B,r+.12,O,.3,.05,.7))});{let G=_(0,t.fd*.47)[1];for(let N of[0,.16])s.cyl("white",f.x+P-U*.1,r-.2,G+N,.055,t.fh,.055,8)}for(let G of V)G.b-G.a>.8&&s.box("trim",f.x+P+U*-.22,r+2.36,_(0,(G.a+G.b)/2)[1],.5,.07,G.b-G.a+.5)}let y=t.F.length%2&&f.back&&t.c>1;if(y||t.r===1){let[,I]=_(0,t.fd);y&&s.wall("wall",f.x,I,f.x+t.fw,I,r,a,[])}}let h=t.W/2,c=t.cz-t.st/2,d=t.cz+t.st/2,u=[{a:t.st/2-.6,b:t.st/2+.6,lo:.5,hi:2.4,k:"win"}];for(let f of[-h+.1,h-.1])s.wall("dark",f,c,f,d,r,a,u,.2,1,n);t.r===1&&s.wall("wall",-h,c+.1,h,c+.1,r,a,[.2,.5,.8].map(f=>({a:t.W*f-.6,b:t.W*f+.6,lo:.85,hi:2.2,k:"win"})),.2,1,n),s.span("trim",-h-.06,h+.06,r-.2,r-.02,-t.D/2-.06,-t.D/2+.1),s.span("trim",-h-.06,h+.06,r-.2,r-.02,t.D/2-.1,t.D/2+.06);for(let f of[-h,h])s.box("trim",f,r-.2,0,.14,.18,t.D);return s.build()}function pu(i,t,e,n,s,r){let a=s1(+s||(t.floors>5?1:0),0,4),o=t.cz,l=t.st,h=1.9*a+3.1,c=-h/2;i.span("tile2",-t.W/2+.1,t.W/2-.1,e,e+.03,o-l/2,o+l/2);for(let u=0;u<a;u++){let f=c+.95+u*1.9;i.span("core",f-.9,f+.9,e,e+n,o-l/2+.05,o-l/2+.2),i.span("core",f-.9,f-.8,e,e+n,o-l/2,o+l*.16),i.span("core",f+.8,f+.9,e,e+n,o-l/2,o+l*.16),i.span("steel",f-.8,f+.8,e,e+Math.min(n,2.1),o+l*.1,o+l*.16),r&&i.box("silver",f,e+.04,o-l*.15,1.4,.1,l*.4)}let d=c+1.9*a+.25;for(let u=0;u<9;u++){let f=Math.min(n,.17*(u+1));i.box("conc",d+.15+u*.27,e,o-l*.27,.27,f,l*.4),.17*(18-u)<n+.2&&i.box("conc",d+.15+u*.27,e,o+l*.17,.27,Math.min(n,.17*(18-u)),l*.4)}}function Rp(i,t,e,n){let s=new Tn(i),r=t.W/2,a=t.D/2,o=t.gh-.18,l=e.ground==="shop";pu(s,t,.12,o-.12,e.lifts),s.span("tile",-2.6,2.6,.12,.16,t.cz+t.st/2,(t.r===1,a));let h=a;if(l){h=a-5;let d=ta(t),u=(t.W-2.6)/d,f=-r;for(let _=0;_<d;_++)_===Math.floor(d/2)&&(f+=2.6),s.span("wall",f,f+.2,.1,o,h,a-.1),s.span("wall",f+u-.2,f+u,.1,o,h,a-.1),s.span("shop",f+.2,f+u-.2,.1,o-.8,a-.5,a-.45),s.span(["sign","blue","red","wood"][_%4],f+.1,f+u-.1,o-.8,o-.15,a-.2,a+.1),s.span("frame",f+u/2-.04,f+u/2+.04,.1,o-.8,a-.52,a-.38),s.span("tile",f,f+u,.1,.14,h,a),f+=u;s.span("wall",-r,r,.1,o,h-.1,h+.1)}let c=["silver","blue","white","red"];mc(t,e).forEach((d,u)=>{for(let f of[-1.17,1.17])s.span("mark",d.x+f-.04,d.x+f+.04,.12,.14,d.z-2.3,d.z+2.3);u%5!==3&&s.car(d.x,d.z,c[u%4],d.back?Math.PI:0,.12)}),s.span("dark",-2.6,2.6,o-.55,o-.3,h-.2,a+1.5);for(let d of[-2.4,2.4])s.box("wood",d,.1,a+1.3,.2,o-.6,.2);return l||s.box("wood",r-1.1,.12,a+.1-1.1,0,0,0),s.box("wall",-t.pw/2+1.1,.08,t.pl/2-1.7-t.bz,1.5,2.3,1.5),s.box("dark",-t.pw/2+1.1,2.38,t.pl/2-1.7-t.bz,1.8,.12,1.8),s.box("glass",-t.pw/2+1.86,1.05,t.pl/2-1.7-t.bz,.05,.8,.9),s.box("steel",r-1.6,.12,-a-.1+1.2,0,0,0),s.build()}function Ip(i,t,e){let n=new Tn(i),s=t.W/2,r=t.D/2,a=0,o=e.roof||"garden",l=t.cz+t.st/2,h=t.cz-t.st/2;for(let u of[-r+.08,r-.08])n.box("wall",0,a,u,t.W,1,.16);for(let u of[-s+.08,s-.08])n.box("wall",u,a,0,.16,1,t.D);for(let u of[-r+.08,r-.08])n.box("trim",0,a+1,u,t.W+.1,.08,.28);for(let u of[-s+.08,s-.08])n.box("trim",u,a+1,0,.28,.08,t.D+.1);n.span("tile",-s+.16,s-.16,0,.03,-r+.16,r-.16);let c=Math.min(6.4,t.W*.55);n.box("wall",0,0,t.cz,c,2.7,t.st-.3),n.box("dark",0,2.7,t.cz,c+.4,.16,t.st+.1),n.box("frame",-c*.25,0,l-.14,.95,2.1,.06),n.cyl("black",c*.22,2.86,t.cz,.75,1.5,.75,14),n.cyl("black",-c*.2,2.86,t.cz,.75,1.5,.75,14);let d=Qa(17);for(let u of rr(t,e.roof).cells)r1(n,u,d);return n.build()}function r1(i,t,e){let{x:n,z:s,w:r,d:a}=t,o=u=>n+u*r,l=u=>s+u*a,h=u=>i.box(u,n,.03,s,r,.06,a),c=(u,f,_=2.5)=>{for(let p of[-1,1])for(let m of[-1,1])i.box("wood",n+p*(u/2-.1),0,s+m*(f/2-.1),.16,_,.16);for(let p=-u/2;p<=u/2+.01;p+=.42)i.box("wood",n+p,_,s,.1,.16,f+.4)},d=(u,f,_,p)=>{i.box("sofa",u,.09,f,_,.42,.75),i.box("sofa",u,.5,f+p*.3,_,.4,.18)};if(t.k==="garden"){h("lawn");for(let u=-r/2+.45;u<r/2-.2;u+=.85)i.box("wood2",n+u,0,s+a/2-.22,.75,.42,.45),i.bush(n+u,s+a/2-.22,.8+e()*.5,.4);for(let u=-a/2+.5;u<a/2-.7;u+=.85)i.box("wood2",n-r/2+.22,0,s+u,.45,.42,.75),i.bush(n-r/2+.22,s+u,.8+e()*.6,.4);i.tree(o(-.12),l(-.18),.6,.08),r>4&&i.tree(o(.28),l(.12),.5,.08),a>5&&i.tree(o(.05),l(.28),.45,.08),i.span("tile",o(.1),o(.5),.09,.11,l(-.5),l(-.5)+.9),i.box("wood",o(.3),.09,l(-.32),1.5,.42,.42)}if(t.k==="pool"){let u=Math.min(r-1.2,9.5),f=Math.min(a-1.1,5.2);if(i.box("wood2",n,.03,s,r,.3,a),i.box("tile2",n,.33,s,u+.5,.09,f+.5),i.box("pool",n,.36,s,u,.08,f),a-f>1.9){for(let _=-u/2+.8;_<u/2;_+=1.5)i.box("white",n+_,.36,s-f/2-.95,.62,.22,1.5),i.box("white",n+_,.55,s-f/2-1.5,.62,.3,.45);i.cyl("wood",n+u/2-.3,.33,s-f/2-.9,.05,2.2,.05,8),i.cyl("rug",n+u/2-.3,2.35,s-f/2-.9,1.2,.45,.05,14)}for(let _ of[-.18,.18])i.cyl("silver",n+u/2-.1,.4,s+_*1.6,.03,.85,.03,6)}if(t.k==="hall"){let u=r-.2,f=a-.2,_=3;h("tile");for(let[p,m,g,M]of[[-u/2,f/2,u/2,f/2],[-u/2,-f/2,u/2,-f/2],[-u/2,-f/2,-u/2,f/2],[u/2,-f/2,u/2,f/2]]){let E=Math.hypot(g-p,M-m);i.wall("wall",n+p,s+m,n+g,s+M,0,_,[{a:.35,b:E-.35,lo:.1,hi:2.6,k:"win"}],.18,1,1)}i.box("dark",n,_,s,r+.3,.18,a+.3)}if(t.k==="seat"&&(h("wood2"),c(r-.3,a-.3),d(n,s-a/2+.75,Math.min(r-1,3),-1),a>3&&d(n,s+a/2-.75,Math.min(r-1,3),1),i.box("wood",n,.09,s,Math.min(1.1,r*.4),.36,.6)),t.k==="bbq"){h("tile");let u=Math.min(r-.5,3.2);if(i.box("dark",n,.09,s-a/2+.5,u,.85,.7),i.box("steel",n,.94,s-a/2+.5,u+.08,.06,.76),i.box("black",n-u*.22,1,s-a/2+.5,.9,.1,.55),i.box("lamp",n-u*.22,1.1,s-a/2+.5,.7,.03,.4),a>2.6){i.cyl("wood2",n,.09,s+a*.16,.1,.7,.1,8),i.cyl("wood",n,.78,s+a*.16,.65,.06,.65,18);for(let f=0;f<4;f++)i.cyl("sofa",n+Math.cos(f*1.571+.7)*1.05,.09,s+a*.16+Math.sin(f*1.571+.7)*Math.min(1.05,a*.3),.22,.45,.22,10)}}if(t.k==="gym"){h("black"),c(r-.3,a-.3,2.7),i.box("pane",n,2.86,s,r,.04,a);for(let u=0;u<Math.min(3,Math.floor(r/1.3));u++){let f=n-r/2+.9+u*1.25;i.box("silver",f,.12,s-a*.12,.75,.16,1.7),i.box("steel",f,.28,s-a*.12-.75,.7,1.05,.08),i.box("black",f,1.3,s-a*.12-.75,.6,.35,.06)}i.box("red",o(.2),.3,l(.36),1.2,.14,.35),i.box("steel",o(-.25),.1,l(.38),1.2,.8,.3)}if(t.k==="play"){h("rug"),i.box("blue",o(-.2),.09,s,1,1.25,1);for(let u of[-1,1])for(let f of[-1,1])i.box("crane",o(-.2)+u*.5,.09,s+f*.5,.1,2.2,.1);i.box("red",o(-.2),2.25,s,1.3,.12,1.3);for(let u=0;u<6;u++)i.box("crane",o(-.2)+.6+u*.28,1.15-u*.19,s,.32,.07,.6);if(r>3.6){let u=o(.3);for(let f of[-.9,.9])i.box("red",u,.09,s+f,.09,2.1,.09);i.box("red",u,2.1,s,.09,.09,1.9);for(let f of[-.35,.35]){for(let _ of[-.16,.16])i.box("steel",u,.6,s+f+_,.02,1.5,.02);i.box("wood2",u,.55,s+f,.28,.05,.4)}}}if(t.k==="pray"){h("tile3"),c(r-.2,a-.2,2.6),i.box("white",n,2.78,s,r,.06,a);for(let u=-r/2+.6;u<r/2-.35;u+=.85)for(let f=-a/2+.8;f<a/2-.5;f+=1.4)i.box("sign",n+u,.09,s+f,.68,.02,1.15);i.box("wall",n,.09,s-a/2+.1,r-.4,2.2,.1)}if(t.k==="wash"){for(let f of[-1,1])i.box("steel",n+f*(r/2-.25),.03,s,.08,1.9,.08),i.box("steel",n+f*(r/2-.25),1.85,s,.06,.06,Math.min(a-.4,2.2));let u=["white","blue","cloth","red","quilt"];for(let f of[-.8,0,.8])if(Math.abs(f)<a/2-.3){i.box("steel",n,1.88,s+f,r-.5,.015,.015);for(let _=-r/2+.8,p=0;_<r/2-.7;_+=.95,p++)e()<.75&&i.box(u[Math.floor(e()*5)],n+_,1.88-.8,s+f,.7,.8,.03)}}if(t.k==="solar")for(let u=-a/2+.8;u<a/2-.4;u+=1.7)for(let f=-r/2+.95;f<r/2-.7;f+=1.8)i.box("solar",n+f,.75,s+u,1.65,.06,1.05),i.box("steel",n+f,.03,s+u,.08,.72,.08)}function _c(i,t,e,n,s,r){let a=new Tn(i),o=Ep(e),l=t.rooms,h={bath:"tile2",kitchen:"tile2",foyer:"tile",corr:"tile",dining:"tile",living:"tile3",master:"tile3",bed:"tile3",store:"tile",pray:"rug"},c=(d,u,f,_,p,m,g)=>{let[M,E]=o(u,f);a.box(d,M,n+m,E,_,g,p)};for(let d of l)c(h[d.t],d.x+d.w/2,d.y+d.h/2,d.w,d.h,0,.04);for(let d of zs(t,e).lines){let u=d.out?.2:.11,f=d.ax==="u"?o(d.a,d.at):o(d.at,d.a),_=d.ax==="u"?o(d.b,d.at):o(d.at,d.b),p=d.holes.map(m=>({...m,a:m.a-d.a,b:m.b-d.a,hi:r?m.hi:m.k==="gap"?9:m.hi,k:r&&m.bal?"gap":m.k}));if(a.wall("part",...f,..._,n,s,p,u),!r)a.wall("cap",...f,..._,n+s,.035,p.filter(m=>m.k==="gap").map(m=>({...m,hi:1})),u+.01);else for(let m of d.holes){let g=(M,E,T,A,v,x,y=0)=>{let I=d.ax==="u"?(E+T)/2:d.at+y,P=d.ax==="u"?d.at+y:(E+T)/2;c(M,I,P,d.ax==="u"?T-E:x,d.ax==="u"?x:T-E,A,v-A)};if(m.d){if(g("wood",m.a-.03,m.a+.04,.04,m.hi,u+.05),g("wood",m.b-.04,m.b+.03,.04,m.hi,u+.05),g("wood",m.a,m.b,m.hi-.05,m.hi+.02,u+.05),m.d.k==="main")g("wood",m.a+.04,m.b-.04,.04,m.hi-.05,.05),g("steel",m.b-.16,m.b-.1,1,1.16,.16);else if(m.d.k==="door"){let M=m.d.r,E=m.b-m.a-.08,T=d.ax==="u"?M.y+M.h/2:M.x+M.w/2,A=Math.sign(T-d.at),v=d.ax==="u"?[m.a+.05,d.at+A*(E/2+.06),.045,E]:[d.at+A*(E/2+.06),m.a+.05,E,.045];c("wood2",...v,.04,2.03);let x=d.ax==="u"?[m.a+.05,d.at+A*(E-.02),.12,.1]:[d.at+A*(E-.02),m.a+.05,.1,.12];c("steel",...x,1,.04)}}else if(m.bal){let M=(m.a+m.b)/2;g("pane",m.a,M,.06,m.hi,.03,.03);for(let E of[m.a,M-.05,m.b-.05])g("frame",E,E+.05,.04,m.hi,.1);g("frame",m.a,m.b,m.hi-.06,m.hi,.1)}}}for(let d of l)vc(c,d);if(r){c("white",t.fw/2,t.fd/2,t.fw,t.fd,s-.03,.04);for(let d of l)a1(c,d,t)}for(let d of es(t)){c("tile",d.x+d.w/2,-.62,d.w-.5,1.24,-.12,.14),c("rail",d.x+d.w/2,-1.2,d.w-.5,.04,.02,.9),c("steel",d.x+d.w/2,-1.2,d.w-.5,.07,.92,.05);let[u,f]=o(d.x+.7,-.9);a.bush(u,f,1,n);let[_,p]=o(d.x+d.w-.7,-.9);if(a.bush(_,p,.8,n),d.w>3.4){let m=d.x+d.w/2;c("wood",m,-.65,.46,.46,.42,.03),c("frame",m,-.65,.05,.05,.02,.4),c("white",m,-.62,.08,.08,.45,.09);for(let g of[-1,1]){let M=m+g*.68;c("wood2",M,-.65,.5,.5,.36,.05),c("cloth",M,-.65,.44,.44,.4,.07),c("wood2",M+g*.24,-.65,.04,.5,.4,.45);for(let E of[-1,1])for(let T of[-1,1])c("wood2",M+E*.21,-.65+T*.21,.04,.04,.02,.36)}}}return a.build()}function a1(i,t,e){let n=t.x+t.w/2,s=t.y+t.h/2,r=2.87,a=es(e).includes(t);if(i("lamp",n+(/bed|living|dining|master/.test(t.t)?Math.min(1,t.w*.28):0),s,.34,.34,r-.05,.05),/bed|living|dining|master/.test(t.t)&&(i("white",n,s,.05,.05,r-.32,.32),i("white",n,s,.2,.2,r-.4,.1),i("wood2",n,s,1.3,.12,r-.36,.02),i("wood2",n,s,.12,1.3,r-.36,.02),i("lamp",n-Math.min(1,t.w*.28),s,.34,.34,r-.05,.05)),t.r===0){let o=t.w*(a?.62:.5);for(let l of[-1,1])for(let h=0;h<7;h++)i("bed",n+l*(o/2-.02+h*.062),.17+h%2*.035,.075,.075,.07,2.44);i("wood",n,.17,o+.75,.05,2.52,.05),/bed|master/.test(t.t)&&i("white",t.x+t.w-.8,.24,.85,.22,2.45,.27)}if(/bed|master/.test(t.t))for(let o of[-.42,.42])i("wood",n+o,t.y+t.h-.08,.5,.03,1.5,.62),i(o<0?"leaf2":"rug",n+o,t.y+t.h-.1,.42,.03,1.54,.54);if(t.t==="living"){let o=t.x+1.3;i("wood",o,t.y+t.h-.08,1.3,.03,1.45,.75),i("quilt",o,t.y+t.h-.1,1.2,.03,1.5,.65),i("leaf",t.x+t.w-.4,.75,.35,.35,.4,.9),i("white",t.x+t.w-.4,.75,.36,.36,.04,.38)}t.t==="kitchen"&&(i("wood2",n,t.y+t.h-.26,t.w-.3,.36,1.62,.66),i("steel",t.x+t.w*.4,t.y+t.h-.3,.62,.46,1.5,.12)),t.t==="bath"&&(i("pane",t.x+t.w-.09,t.y+t.h*.45,.03,.5,1.15,.75),i("steel",n,t.y+.12,.22,.22,2.05,.03)),t.t==="dining"&&(i("frame",t.x+t.w*.55,s,.02,.02,2.1,.7),i("lamp",t.x+t.w*.55,s,.5,.3,1.95,.16))}function vc(i,t){let{x:e,y:n,w:s,h:r,t:a}=t,o=u=>e+u,l=u=>n+u,h=.16,c=(u,f,_,p,m,g="wood",M=.05)=>{for(let E of[-1,1])for(let T of[-1,1])i(g,u+E*(_/2-M),f+T*(p/2-M),M,M,.04,m)},d=(u,f,_,p,m,g)=>{let M=(A,v,x,y,I,P,U)=>g?i(A,u+x*m,f+v,I,y,P,U):i(A,u+v,f+x*m,y,I,P,U),E=_>1.9?3:_>1.3?2:1,T=_-.36;M("sofa",0,0,_,p,.14,.2),M("sofa",0,p/2-.1,_,.2,.14,.66);for(let A of[-1,1])M("sofa",A*(_/2-.09),0,.18,p,.14,.46);for(let A=0;A<E;A++){let v=(A+.5)/E*T-T/2;M("sofa",v,-.06,T/E-.02,p-.3,.33,.15),M("sofa",v,p/2-.26,T/E-.03,.17,.46,.38)}for(let A of[-1,1])for(let v of[-1,1])M("wood",A*(_/2-.1),v*(p/2-.1),.05,.05,.04,.11);E>1&&(M("cloth",-T/2+.22,p/2-.42,.4,.13,.5,.36),M("quilt",T/2-.22,p/2-.42,.38,.13,.5,.34))};if(a==="bed"||a==="master"){let u=Math.min(a==="master"?1.8:1.5,s-.7),f=Math.min(2.05,r-.7),_=o(s/2),p=l(r-h-f/2),m=l(r-h+.02);i("wood",_,p,u+.08,f,.12,.16),c(_,p,u,f,.1),i("bed",_,p,u,f-.05,.27,.22),i("quilt",_,p-f*.16,u+.09,f*.64,.33,.2),i("bed",_,p+f*.13,u+.1,.26,.45,.1);for(let g of[-.25,.25])i("bed",_+g*u,p+f/2-.3,u*.43,.4,.5,.15),i("cloth",_+g*u*.8,p+f/2-.5,.36,.14,.52,.3);for(let g=0;g<5;g++)i("sofa",_+(g-2)*(u+.3)/5,m,(u+.3)/5-.01,.1,.3,.82);for(let g of[-1,1])if(u+1.2<s){let M=_+g*(u/2+.32);i("wood",M,l(r-h-.25),.42,.4,.16,.34),i("steel",M,l(r-h-.46),.12,.02,.32,.02),c(M,l(r-h-.25),.42,.4,.14),i("steel",M,l(r-h-.25),.03,.03,.5,.2),i("lamp",M,l(r-h-.25),.2,.2,.7,.2)}if(r>3.2&&s>2.7){let g=Math.min(1.7,r*.42),M=l(r*.28),E=g>1.3?3:2;i("wood2",o(s-h-.3),M,.55,g,.04,2.1);for(let T=0;T<E;T++){let A=M-g/2+(T+.5)*g/E;i("wood2",o(s-h-.585),A,.02,g/E-.015,.1,1.98),i("steel",o(s-h-.605),A+(T%2?-1:1)*(g/E/2-.06),.02,.02,.9,.34)}}s>3&&i("rug",_,p-f*.42,u+.9,1.1,.04,.015)}if(a==="living"){let u=Math.min(2.3,s-1.75),f=.3+u/2,_=Math.min(1.8,r*.5);i("rug",o(s/2),l(r*.5),Math.min(3,s-.8),Math.min(2.2,r-.7),.04,.015),d(o(f),l(r-.6),u,.88,1),d(o(.62),l(r*.4),.86,.84,-1,1);{let p=o(s/2+.1),m=l(r*.46);i("wood",p,m,1.05,.6,.36,.045),i("wood2",p,m,.85,.42,.14,.03),c(p,m,1.05,.6,.34,"frame",.04),i("white",p-.2,m,.26,.2,.405,.03),i("counter",p-.2,m,.22,.16,.435,.025),i("leaf2",p+.28,m,.16,.16,.4,.2)}i("wood",o(s-.3),l(r*.42),.38,_,.16,.3),i("white",o(s-.3),l(r*.42),.4,_+.02,.46,.02),c(o(s-.3),l(r*.42),.36,_,.14),i("black",o(s-.16),l(r*.42),.04,Math.min(1.4,r*.4),.78,.78),i("wood2",o(s-.135),l(r*.42),.02,_+.3,.16,2.1)}if(a==="dining"){let u=Math.min(1.8,Math.max(1.2,s*.3)),f=Math.min(.95,r-1.3),_=o(Math.max(u/2+.5,s*.55)),p=l(r/2);i("wood",_,p,u,f,.73,.04),i("frame",_,p,u-.3,.06,.66,.07),c(_,p,u-.1,f-.1,.7,"frame",.05);for(let m of[-1,1])for(let g=0;g<2+(u>1.5);g++){let M=2+(u>1.5),E=_+(g-(M-1)/2)*u/M,T=p+m*(f/2+.2);i("cloth",E,T,.43,.42,.43,.07),i("cloth",E,T+m*.2,.42,.06,.52,.42),c(E,T,.42,.4,.42,"frame",.03)}if(s>4.5){i("silver",o(.45),l(.45),.66,.66,.06,1.72),i("frame",o(.45),l(.79),.66,.012,1.12,.015);for(let m of[.7,1.25])i("steel",o(.2),l(.8),.025,.03,m,.3)}i("white",_,p,.16,.16,.77,.13),i("leaf2",_,p,.22,.22,.88,.24)}if(a==="kitchen"){i("white",o(s/2),l(r-.34),s-.24,.58,.12,.76);{let u=Math.max(2,Math.round((s-.24)/.5));for(let f=0;f<u;f++){let _=o(.12+(f+.5)*(s-.24)/u);i("frame",_+(s-.24)/u/2,l(r-.635),.008,.012,.14,.72),i("steel",_,l(r-.645),.18,.015,.8,.015)}}i("counter",o(s/2),l(r-.35),s-.22,.62,.88,.05),i("white",o(s-.36),l(r*.45),.58,r*.55,.04,.84),i("counter",o(s-.37),l(r*.45),.62,r*.55,.88,.05),i("black",o(s*.4),l(r-.34),.6,.42,.93,.04),i("steel",o(s-.37),l(r*.4),.42,.55,.91,.03),r>2.6&&i("silver",o(.42),l(r*.3),.62,.62,.04,1.42)}if(a==="bath"&&(i("white",o(s*.5),l(r-.42),.38,.55,.04,.4),i("white",o(s*.5),l(r-.2),.42,.18,.04,.78),i("white",o(s-.32),l(r*.45),.4,.5,.7,.14),i("counter",o(s-.32),l(r*.45),.3,.3,.04,.66),i("pane",o(s/2),l(Math.min(r*.3,1)),s-.2,.04,.04,1.4),i("tile",o(s/2),l(Math.min(r*.15,.5)),s-.24,Math.min(r*.28,.9),.04,.03)),a==="foyer"&&(i("wood",o(s-.28),l(r*.45),.3,Math.min(1.1,r*.35),.04,.85),i("rug",o(s*.42),l(r-.6),Math.min(.8,s-.4),.5,.04,.015)),a==="store")for(let u of[.2,.75,1.3])i("wood2",o(s/2),l(r-.3),s-.3,.4,u,.05);a==="pray"&&i("sofa",o(s/2),l(r/2),.7,1.15,.04,.02)}function Pp(i,t){let e=new Tn(i);for(let[n,s]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])e.box("crane",n,0,s,.12,t,.12);for(let n=0;n<t;n+=1.6)for(let s of[-.5,.5])e.box("crane",0,n,s,1,.07,.07),e.box("crane",s,n,0,.07,.07,1);return e.box("crane",5.5,t,0,17,.5,.5),e.box("conc",-3,t-.9,0,1.6,1.3,1.1),e.box("crane",0,t,0,1.1,2.6,1.1),e.box("black",10.5,t-7,0,.04,7,.04),e.box("conc",10.5,t-7.6,0,1.1,.6,1.1),e.build()}function Lp(i,t,e,n){let[s,...r]=t.split(";"),[a,o]=s.split(",").map(Number),l=Math.sqrt(e/(a*o)),h=new Tn(i);for(let c of r){let[d,u,f,_]=c.split(",").map(Number),p=(d+f/2-a/2)*l,m=(u+_/2-o/2)*l;h.box("part",p,0,m,f*l,n,_*l),h.box("cap",p,n,m,f*l+.01,.04,_*l+.01)}return{g:h.build(),w:a*l,h:o*l}}var is=1190,ui=842,vs=940,ys=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),_e=i=>Math.round(i*10)/10,rn=i=>{let t=Math.round(i/qn*12);return`${Math.floor(t/12)}'-${t%12}"`},yt={ink:"#16211c",wall:"#22302a",thin:"#5d6b64",dim:"#8a3b12",fur:"#7d8a83",glass:"#2b7a9b",green:"#005f2e",grid:"#b0482f"},Si=class{constructor(){this.o=[]}fit(t,e,n,s,r=70,a=70,o=vs-140,l=ui-150){let h=Math.min(o/(n-t),l/(s-e));return this.k=h,this.ox=r+(o-h*(n-t))/2-t*h,this.oy=a+(l-h*(s-e))/2-e*h,this}x(t){return _e(this.ox+t*this.k)}y(t){return _e(this.oy+t*this.k)}raw(t){return this.o.push(t),this}rect(t,e,n,s,r=""){let a=this.x(Math.min(t,n)),o=this.y(Math.min(e,s));return this.raw(`<rect x="${a}" y="${o}" width="${_e(Math.abs(n-t)*this.k)}" height="${_e(Math.abs(s-e)*this.k)}" ${r}/>`)}line(t,e,n,s,r=`stroke="${yt.thin}"`){return this.raw(`<path d="M${this.x(t)} ${this.y(e)}L${this.x(n)} ${this.y(s)}" ${r}/>`)}circ(t,e,n,s){return this.raw(`<circle cx="${this.x(t)}" cy="${this.y(e)}" r="${n}" ${s}/>`)}text(t,e,n,s=14,r="",a=0,o=0){return this.raw(`<text x="${_e(this.x(t)+a)}" y="${_e(this.y(e)+o)}" font-size="${s}" ${r}>${ys(n)}</text>`)}dim(t,e,n,s,r,a=13,o){let l=Math.abs(n-t)<1e-6,h=this.x(t)+(l?r:0),c=this.y(e)+(l?0:r),d=this.x(n)+(l?r:0),u=this.y(s)+(l?0:r),f=Math.hypot(d-h,u-c);if(f<8)return this;let _=`stroke="${yt.dim}" stroke-width=".8"`,p=o||rn(Math.hypot(n-t,s-e)),m=(h+d)/2,g=(c+u)/2,M=f<p.length*a*.5?Math.max(9,f/(p.length*.52)):a;return this.raw(`<path d="M${_e(h)} ${_e(c)}L${_e(d)} ${_e(u)}${l?`M${this.x(t)+Math.sign(r)*5} ${c}H${_e(h+Math.sign(r)*5)}M${this.x(t)+Math.sign(r)*5} ${u}H${_e(h+Math.sign(r)*5)}`:`M${h} ${this.y(e)+Math.sign(r)*5}V${_e(c+Math.sign(r)*5)}M${d} ${this.y(e)+Math.sign(r)*5}V${_e(c+Math.sign(r)*5)}`}M${_e(h-4)} ${_e(c+4)}l8 -8M${_e(d-4)} ${_e(u+4)}l8 -8" ${_} fill="none"/>`),this.raw(`<text x="${_e(m)}" y="${_e(g-5)}" font-size="${_e(M)}" fill="${yt.dim}" paint-order="stroke" stroke="#fff" stroke-width="3" ${l?`transform="rotate(-90 ${_e(m)} ${_e(g)})"`:""}>${p}</text>`)}end(){return this.o.join("")}},Dp=i=>({bed:"#fff",quilt:"#dfe9ee",sofa:"#dbe7e2",cloth:"#efe7d8",rug:"none",white:"#fff",counter:"#e3e7e5",wood:"#efe4d6",wood2:"#f3eadf",steel:"#e8ecec",silver:"#eef0f0",black:"#c9cfcc",leaf2:"#d5e6cd",lamp:"none",pane:"none",tile:"none"})[i]||"#fff";function mu(i,t="bn"){let e=t==="en",n=(b,H)=>e?H:b,s=jr(i),r=n(i.nameBn,i.nameEn||i.nameBn)||n("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),a=n(i.areaBn,i.areaEn||i.areaBn)||"",o=es(s),l=Qr(s),h=mc(s,i),c=b=>n(...Kr[b.t]),d=s.W/2,u=s.D/2,f='text-anchor="middle" font-weight="600"',_='text-anchor="middle"',p=b=>e?String(b):String(b).replace(/\d/g,H=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF"[H]),m=`fill="${yt.thin}" text-anchor="middle"`,g=b=>(H,tt)=>[b.x+H,b.back?b.z+tt:b.z-tt],M=`stroke="${yt.ink}" stroke-width="1" fill="none"`,E=i.ground==="shop",T=Math.min(4,+i.lifts||(s.floors>5?1:0)),A={},v=(b,H)=>{let tt=s.rooms.filter(j=>j.t===b.t);return c(b)+(tt.length>1?" "+p(tt.indexOf(b)+1):"")};function x(b,H,tt={}){let j=g(H),z=(S,w,D,Q,K)=>{let[ot,ut]=j(S,w),[it,et]=j(S+D,w+Q);return b.rect(ot,ut,it,et,K)},dt=S=>S.out?.25:.127;if(tt.furn){let S=(w,D,Q,K,ot,ut,it)=>{ut>1.2||K<.06||ot<.06||w==="rug"||z(D-K/2,Q-ot/2,K,ot,`fill="${Dp(w)}" stroke="${yt.fur}" stroke-width=".7"`)};for(let w of s.rooms)vc(S,w)}for(let S of o)z(S.x+.25,-1.25,S.w-.5,1.25,`fill="#f4f7f5" stroke="${yt.ink}" stroke-width="1"`),z(S.x+.33,-1.17,S.w-.66,1.17,`fill="none" stroke="${yt.thin}" stroke-width=".6"`);let{lines:lt,doors:ht}=zs(s,H);for(let S of lt){let w=dt(S),D=(K,ot)=>{ot-K>.01&&(S.ax==="u"?z(K,S.at-w/2,ot-K,w,`fill="${tt.light?"#9aa6a0":yt.wall}"`):z(S.at-w/2,K,w,ot-K,`fill="${tt.light?"#9aa6a0":yt.wall}"`))},Q=S.a-(S.ax==="u",0);for(let K of[...S.holes].sort((ot,ut)=>ot.a-ut.a))if(D(Q,K.a),Q=K.b,K.k==="win")for(let ot of[-w/2,0,w/2]){let[ut,it]=S.ax==="u"?j(K.a,S.at+ot):j(S.at+ot,K.a),[et,gt]=S.ax==="u"?j(K.b,S.at+ot):j(S.at+ot,K.b);b.line(ut,it,et,gt,`stroke="${yt.glass}" stroke-width="1"`)}D(Q,S.b)}for(let S of ht){if(S.k==="open")continue;let w=S.b-S.a,D=S.r,Q=S.ax==="u"?D.y+D.h/2:D.x+D.w/2,K=Math.sign(Q-S.at)||1,ot=S.ax==="u"?j(S.a,S.at):j(S.at,S.a),ut=S.ax==="u"?j(S.a,S.at+K*w):j(S.at+K*w,S.a),it=S.ax==="u"?j(S.b,S.at):j(S.at,S.b),et=(ut[0]-ot[0])*(it[1]-ot[1])-(ut[1]-ot[1])*(it[0]-ot[0])>0?1:0;b.raw(`<path d="M${b.x(ot[0])} ${b.y(ot[1])}L${b.x(ut[0])} ${b.y(ut[1])}A${_e(w*b.k)} ${_e(w*b.k)} 0 0 ${et} ${b.x(it[0])} ${b.y(it[1])}" fill="none" stroke="${yt.ink}" stroke-width="1"/>`)}if(tt.names)for(let S of s.rooms){let[w,D]=j(S.x+S.w/2,S.y+S.h/2),Q=S.w*b.k,K=S.h*b.k,ot=tt.names===2?v(S):c(S),ut=Math.max(8.5,Math.min(tt.names===2?17:13,Q/(ot.length*.52+1),K/3)),it=`${rn(S.w-.13)} x ${rn(S.h-.13)}`,et=K>ut*2.6&&Q>34,gt='paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"';Q<16||(b.text(w,D,ot,_e(ut),`${f} ${gt}`,0,et?-1:ut*.35),et&&Q>58&&b.text(w,D,it,_e(Math.max(8,Math.min(ut*.86,Q/9.2))),`${_} fill="${yt.dim}" ${gt}`,0,ut*1.02))}return{P:j,lines:lt,doors:ht,q:z}}function y(b,H=1){let tt=T,j=s.cz,z=s.st,dt=1.9*tt+3.1,lt=-dt/2;b.rect(-d,j-z/2,d,j+z/2,'fill="#f6f8f6" stroke="none"');for(let S=0;S<tt;S++){let w=lt+.95+S*1.9;b.rect(w-.9,j-z/2,w+.9,j+z*.16,`fill="#fff" stroke="${yt.wall}" stroke-width="3"`),b.line(w-.8,j-z/2+.1,w+.8,j+z*.1),b.line(w+.8,j-z/2+.1,w-.8,j+z*.1),b.text(w,j-z*.15,n("\u09B2\u09BF\u09AB\u099F","Lift"),11,`${f} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,4)}let ht=lt+1.9*tt+.15;b.rect(ht,j-z*.47,ht+2.6,j+z*.37,`fill="#fff" stroke="${yt.wall}" stroke-width="1.5"`);for(let S=1;S<10;S++)b.line(ht+S*.26,j-z*.47,ht+S*.26,j+z*.37);b.line(ht,j-z*.05,ht+2.6,j-z*.05,`stroke="${yt.ink}" stroke-width="2"`),H&&b.text(ht+1.3,j,n("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Stairs"),11,`${f} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,13);for(let S of[-1,1])b.rect(S*d-.125,j-z/2,S*d+.125,j+z/2,`fill="${yt.wall}"`),b.rect(S*d-.13,j-.6,S*d+.13,j+.6,`fill="#fff" stroke="${yt.glass}"`);s.r===1&&b.rect(-d,j-z/2-.125,d,j-z/2+.125,`fill="${yt.wall}"`)}let I=(b,H=.36,tt=`fill="${yt.ink}"`)=>{for(let j of l.P)b.rect(j.x-H/2,j.z-H/2,j.x+H/2,j.z+H/2,tt)},P={s:180,n:0,e:90,w:270,se:135,sw:225}[i.face],U=(b,H)=>P===void 0?"":`<g transform="translate(${b} ${H}) rotate(${(180-P+360)%360})"><circle r="21" fill="#fff" stroke="${yt.ink}"/><path d="M0 -19L7 11L0 6L-7 11Z" fill="${yt.ink}"/></g><text x="${b}" y="${H+40}" font-size="13" ${_}>${n("\u0989\u09A4\u09CD\u09A4\u09B0","North")} </text>`,V=b=>{let H=b.k*qn*10,tt=70,j=ui-34;return`<path d="M${tt} ${j}h${_e(H)}m0 -5v10M${tt} ${j-5}v10M${_e(tt+H/2)} ${j-3}v6" stroke="${yt.ink}" fill="none"/><text x="${_e(tt+H+10)}" y="${j+5}" font-size="13">${n("\u09E7\u09E6 \u09AB\u09C1\u099F","10 ft")}</text>`},k=[],W=(b,H,tt,j,z=[],dt={})=>{let lt=214,ht=0,S=z.filter(Boolean).map(w=>{if(typeof w=="string"){ht&&(lt+=12),ht=0;let D=[],Q="";for(let ot of w.split(" "))(Q+ot).length>30&&(D.push(Q.trim()),Q=""),Q+=ot+" ";D.push(Q.trim());let K=D.map(ot=>`<text x="962" y="${lt+=19}" font-size="13.5" fill="#33413a">${ys(ot)}</text>`).join("");return lt+=8,K}return ht=1,lt+=23,`<text x="962" y="${lt}" font-size="14">${ys(w[0])}</text><text x="1166" y="${lt}" font-size="14" font-weight="600" text-anchor="end">${ys(w[1])}</text><path d="M962 ${lt+6}H1166" stroke="#d5ddd8"/>`}).join("");k.push({id:b,no:H,title:tt,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${is} ${ui}" font-family="Anek,sans-serif" fill="${yt.ink}" role="img" aria-label="${ys(tt+", "+r)}"><rect width="${is}" height="${ui}" fill="#fff"/><path d="M14 14H${is-14}V${ui-14}H14ZM${vs} 14V${ui-14}" fill="none" stroke="${yt.ink}" stroke-width="1.6"/><g>${j.end()}</g>${dt.noBar?"":V(j)}${dt.north?U(vs-48,52):""}<rect x="${vs}" y="14" width="${is-vs-14}" height="74" fill="${yt.green}"/><text x="962" y="46" font-size="20" font-weight="600" fill="#fff">VPD Properties</text><text x="962" y="70" font-size="14" fill="#dcefdf">&amp; Development</text><text x="962" y="118" font-size="${Math.min(23,340/r.length)}" font-weight="600">${ys(r)}</text><text x="962" y="140" font-size="14.5" fill="#33413a">${ys(a)}</text><path d="M${vs} 154H${is-14}M${vs} 206H${is-14}M${vs} ${ui-118}H${is-14}M${vs} ${ui-62}H${is-14}" stroke="${yt.ink}"/><text x="962" y="187" font-size="${Math.min(20,330/tt.length)}" font-weight="600">${ys(tt)}</text>${S}${[n("\u09A7\u09BE\u09B0\u09A3\u09BE \u09A8\u0995\u09B6\u09BE, \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09AF\u09BC\u0964","Concept drawing, not for"),n("\u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u09AE\u09BE\u09AA, \u09B0\u09A1 \u0993 \u09AD\u09BF\u09A4 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8","construction. A licensed engineer"),n("\u09A8\u09BF\u09AC\u09A8\u09CD\u09A7\u09BF\u09A4 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u0993 \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF\u0964","and architect set the final design.")].map((w,D)=>`<text x="962" y="${ui-97+D*16}" font-size="12.5" fill="#8a3b12">${w}</text>`).join("")}<text x="962" y="${ui-30}" font-size="15">${n("\u09AA\u09BE\u09A4\u09BE","Sheet")}</text><text x="1166" y="${ui-28}" font-size="24" font-weight="600" text-anchor="end">${H}</text></svg>`})},X=s.F[0],G=Math.round(s.W*s.D/.092903),N=b=>p(Math.round(b).toLocaleString("en-IN"))+n(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft"),O=b=>(b.w-.13)*(b.h-.13)/.092903,B=s.pw/2,Z=s.pl/2,mt=Math.min(s.road,9);{let b=et=>et?Math.min(et,9):0,H=b(s.rd.f),tt=b(s.rd.b),j=b(s.rd.l),z=b(s.rd.r),dt=.6,lt=-B-(j?j+dt+1:2),ht=B+(z?z+dt+1:2),S=-Z-(tt?tt+dt+1:1.5),w=Z+H+dt+1,D=new Si().fit(lt-.8,S-.4,ht+.6,w+.4),Q=s.bz,K=`fill="#e9ecea" stroke="${yt.thin}"`,ot='stroke="#fff" stroke-width="2" stroke-dasharray="14 9"',ut=et=>p(Math.round(et/qn))+n(" \u09AB\u09C1\u099F \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE"," ft road"),it=(et,gt)=>D.raw(`<text transform="translate(${D.x(et)+5} ${D.y(-Z*.35)}) rotate(-90)" font-size="15" ${f}>${gt}</text>`);j&&D.rect(-B-dt-j,S,-B-dt,Z+dt,K),z&&D.rect(B+dt,S,B+dt+z,Z+dt,K),tt&&D.rect(lt,-Z-dt-tt,ht,-Z-dt,K),D.rect(lt,Z+dt,ht,Z+dt+H,K),D.line(lt,Z+dt+H/2,ht,Z+dt+H/2,ot),tt&&(D.line(lt,-Z-dt-tt/2,ht,-Z-dt-tt/2,ot),D.text(0,-Z-dt-tt/2,ut(s.rd.b),15,f,0,6)),j&&it(-B-dt-j/2,ut(s.rd.l)),z&&it(B+dt+z/2,ut(s.rd.r)),D.text(0,Z+dt+H/2,i.road?ut(s.rd.f):n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),16,f,0,6),D.rect(-B,-Z,B,Z,`fill="#f1f5ec" stroke="${yt.ink}" stroke-width="2.4" stroke-dasharray="16 5 3 5"`),D.rect(-d,Q-u,d,Q+u,`fill="#d3ded7" stroke="${yt.ink}" stroke-width="2"`);for(let et of s.F)for(let gt of o){let Et=et.back?-1:1;D.rect(et.x+gt.x+.25,Q+et.z,et.x+gt.x+gt.w-.25,Q+et.z+Et*1.25,`fill="#e6eee9" stroke="${yt.ink}" stroke-width="1"`)}D.text(0,Q,n(`\u09AD\u09AC\u09A8, \u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${p(s.floors)} \u09A4\u09B2\u09BE`,`Building, ground + ${s.floors}`),17,f,0,-4),D.text(0,Q,`${rn(s.W)} x ${rn(s.D)}`,15,`${_} fill="${yt.dim}"`,0,18),D.dim(-B,Z,B,Z,14),D.dim(-B,-Z,-B,Z,j?14:-20),D.dim(-B,Q,-d,Q,0,12),D.dim(d,Q,B,Q,0,12),D.dim(0,-Z,0,Q-u,0,12),D.dim(0,Q+u,0,Z,0,12),W("site","A-1",n("\u099C\u09AE\u09BF\u09B0 \u09A8\u0995\u09B6\u09BE","Site plan"),D,[[n("\u099C\u09AE\u09BF","Land"),p(s.katha)+n(" \u0995\u09BE\u09A0\u09BE"," katha")],[n("\u099C\u09AE\u09BF\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Plot area"),N(s.w*s.l)],Jr[i.face]&&[n("\u09AE\u09C1\u0996","Facing"),Jr[i.face][e?1:0]],[n("\u09AD\u09AC\u09A8 \u099C\u09AE\u09BF\u09B0","Building covers"),p(s.cover)+"%"],[n("\u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Open space"),p(100-s.cover)+"%"],i.w&&i.l?"":n("\u099C\u09AE\u09BF\u09B0 \u099A\u0993\u09A1\u09BC\u09BE \u0993 \u09B2\u09AE\u09CD\u09AC\u09BE \u0986\u09A8\u09CD\u09A6\u09BE\u099C\u09C7 \u09A7\u09B0\u09BE\u0964","Plot width and depth are assumed."),n("\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u0995\u09A4 \u099B\u09BE\u09A1\u09BC\u09A4\u09C7 \u09B9\u09AC\u09C7 \u09A4\u09BE \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09A8\u09BF\u09AF\u09BC\u09AE\u09C7 \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Setbacks must be checked against RAJUK rules.")],{north:1})}{let b=s.bz,H=new Si().fit(-B-1,-Z-b-.6,B+1,Z-b+1.2),tt=-Z-b,j=Z-b,z=Math.min(4.2,s.pw*.36),dt=B-z-.9;H.rect(-B,tt,B,j,`fill="#f7faf6" stroke="${yt.wall}" stroke-width="4"`),H.rect(dt,j-.15,dt+z,j+.15,`fill="#fff" stroke="${yt.ink}"`),H.text(dt+z/2,j,n("\u0997\u09C7\u099F","Gate"),14,f,0,20),H.rect(-d,-u,d,u,`fill="#fff" stroke="${yt.thin}" stroke-dasharray="7 5"`),y(H);for(let lt of h)H.rect(lt.x-1.17,lt.z-2.35,lt.x+1.17,lt.z+2.35,`fill="none" stroke="${yt.thin}" stroke-width=".8"`),H.raw(`<rect x="${H.x(lt.x-.88)}" y="${H.y(lt.z-2.1)}" width="${_e(1.76*H.k)}" height="${_e(4.2*H.k)}" rx="${_e(.4*H.k)}" fill="#e7eef1" stroke="${yt.thin}"/><rect x="${H.x(lt.x-.7)}" y="${H.y(lt.z-1)}" width="${_e(1.4*H.k)}" height="${_e(1.9*H.k)}" rx="4" fill="#fff" stroke="${yt.thin}"/>`);if(E){let lt=ta(s),ht=(s.W-2.6)/lt,S=-d;for(let w=0;w<lt;w++)w===Math.floor(lt/2)&&(S+=2.6),H.rect(S,u-5,S+ht,u,`fill="#fdf5e6" stroke="${yt.wall}" stroke-width="3"`),H.text(S+ht/2,u-2.5,n("\u09A6\u09CB\u0995\u09BE\u09A8 ","Shop ")+p(w+1),13,f,0,0),H.text(S+ht/2,u-2.5,`${rn(ht)} x ${rn(5)}`,11,`${_} fill="${yt.dim}"`,0,17),S+=ht}H.text(0,E?u-2.5:u-1,n("\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"),14,f,0,5),H.rect(-B+.35,j-2.45,-B+1.85,j-.95,`fill="#fff" stroke="${yt.wall}" stroke-width="3"`),H.text(-B+1.1,j-1.7,n("\u0997\u09BE\u09B0\u09CD\u09A1","Guard"),11,f,0,4),I(H),H.dim(-d,-u,d,-u,-14),H.dim(-d,-u,-d,u,-12),W("ground","A-2",n("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Ground floor plan"),H,[[n("\u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking"),p(h.length)+n("\u099F\u09BF","")],E&&[n("\u09A6\u09CB\u0995\u09BE\u09A8","Shops"),p(ta(s))+n("\u099F\u09BF","")],[n("\u09B2\u09BF\u09AB\u099F","Lifts"),p(T)+n("\u099F\u09BF","")],n("\u0995\u09BE\u09B2\u09CB \u099A\u09BE\u09B0\u0995\u09CB\u09A8\u09BE \u09A6\u09BE\u0997\u0997\u09C1\u09B2\u09CB \u0995\u09B2\u09BE\u09AE\u0964","Black squares are columns."),n("\u0997\u09BE\u09A1\u09BC\u09BF \u0998\u09CB\u09B0\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","The architect must check turning space.")],{north:1})}{let b=new Si().fit(-d-1.2,-u-2.6,d+.6,u+2.6);y(b);for(let H of s.F)x(b,H,{names:1});I(b,.34);for(let H of s.F){let tt=g(H),j=H.back?-1:1;for(let ht of s.rooms.filter(S=>S.r===0)){let[S,w]=tt(ht.x,0);b.dim(S,w,S+ht.w,w,j*(1.25*b.k+13),12)}let z=s.rooms.find(ht=>ht.t==="dining"),[dt,lt]=tt(z.x+z.w*.8,z.y+z.h*.5);if(H.L||!H.L&&!H.R)for(let ht of[s.rooms[0],z,s.rooms.find(S=>S.t==="kitchen")]);b.raw(`<circle cx="${b.x(dt)}" cy="${b.y(lt)}" r="14" fill="${yt.green}"/><text x="${b.x(dt)}" y="${b.y(lt)+6}" font-size="17" font-weight="600" fill="#fff" ${_}>${H.u}</text>`)}b.dim(-d,-u,-d,u,-26),b.dim(-d,u,d,u,1.25*b.k+36),W("floor","A-3",n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Typical floor plan"),b,[[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats per floor"),p(s.units)+n("\u099F\u09BF","")],[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),N(s.size)],[n("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Floor area"),N(G)],[n("\u098F\u0995\u0987 \u09B0\u0995\u09AE \u09A4\u09B2\u09BE","Same floors"),p(s.floors)+n("\u099F\u09BF","")],n("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AE\u09BE\u09AA\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF, \u09B2\u09BF\u09AB\u099F \u0993 \u0995\u09B0\u09BF\u09A1\u09B0\u09C7\u09B0 \u09AD\u09BE\u0997 \u09A7\u09B0\u09BE \u0986\u099B\u09C7\u0964","Flat size includes a share of stairs, lift and lobby.")],{north:1})}let Rt=b=>{let H=new Si().fit(-.9,-s.fd-.5,s.fw+.5,1.9),tt={...X,x:0,z:0,back:!1,L:!0},j=x(H,tt,b);return{p:H,...j,f:tt}};{let{p:b}=Rt({names:2});for(let H of s.rooms.filter(tt=>tt.r===0))b.dim(H.x,0,H.x+H.w,0,1.25*b.k+16,13);b.dim(0,0,s.fw,0,1.25*b.k+40,14),b.dim(0,-s.fd,0,0,-26,14);for(let H of o)b.text(H.x+H.w/2,.62,n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),14,f,0,5);W("flat","A-4",n("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE, \u09AE\u09BE\u09AA\u09B8\u09B9","Flat plan with sizes"),b,[...s.rooms.filter(H=>H.t!=="corr").map(H=>[v(H),N(O(H))]),[n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),p(o.length)+n("\u099F\u09BF","")]])}{let{p:b}=Rt({furn:1,names:0}),H='paint-order="stroke" stroke="#fff" stroke-width="4"';for(let tt of s.rooms)tt.w*b.k>60&&tt.t!=="corr"&&b.text(tt.x+tt.w/2,-tt.y,v(tt),14,`${f} ${H}`,0,-10);for(let tt of o)b.text(tt.x+tt.w/2,.62,n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),13,f,0,5);W("furn","A-5",n("\u0986\u09B8\u09AC\u09BE\u09AC\u09C7\u09B0 \u09B8\u09BE\u099C","Furniture layout"),b,[n("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u0998\u09B0\u09C7 \u0996\u09BE\u099F, \u0986\u09B2\u09AE\u09BE\u09B0\u09BF, \u09B8\u09CB\u09AB\u09BE, \u099F\u09C7\u09AC\u09BF\u09B2 \u0993 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0\u09C7\u09B0 \u09A4\u09BE\u0995 \u09AC\u09B8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB, \u09AF\u09C7\u09A8 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09CB\u099D\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","Beds, wardrobes, sofas, tables and kitchen counters are drawn so you can judge the space."),n("\u0986\u09B8\u09AC\u09BE\u09AC \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is not included in the price.")])}{let b=new Si().fit(-d-1.4,-u-1.2,d+.6,u+1.2),H=i.roof||"garden",tt=s.cz+s.st/2,j=Math.min(6.4,s.W*.55),z=tt+.5,dt=u-.5,lt=s.W-1.2,ht=dt-z;b.rect(-d,-u,d,u,`fill="#fff" stroke="${yt.wall}" stroke-width="5"`),b.rect(-j/2,s.cz-s.st/2+.15,j/2,tt-.15,`fill="#e3e9e5" stroke="${yt.wall}" stroke-width="3"`),b.text(0,s.cz,n("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF\u0998\u09B0","Stairs"),12,f,0,-6);for(let D of[-1,1])b.circ(D*j*.34,s.cz,_e(.6*b.k),`fill="#fff" stroke="${yt.ink}"`);b.text(0,s.cz,n("\u099F\u09CD\u09AF\u09BE\u0982\u0995","Tanks"),11.5,_,0,12);let S=rr(s,i.roof),w={garden:"#dcebd3",pool:"#cfe8f0",hall:"#f7f1e4",seat:"#f0e2d2",bbq:"#f6e3d6",gym:"#e3e6e8",play:"#fbe6c9",pray:"#e2efe6",wash:"#f3f6f7",solar:"#d7e0ec"};for(let D of S.cells){let Q=D.x-D.w/2,K=D.x+D.w/2,ot=D.z-D.d/2,ut=D.z+D.d/2,it=n(...ts[D.k]),et=Math.max(9,Math.min(16,D.w*b.k/(it.length*.5+1))),gt='paint-order="stroke" stroke="#fff" stroke-width="3.5"',Et=`stroke="${yt.thin}" stroke-width=".7"`;if(b.rect(Q,ot,K,ut,`fill="${w[D.k]}" stroke="${yt.ink}"`),D.k==="pool"){let F=Math.min(D.w-1.2,9.5),rt=Math.min(D.d-1.1,5.2);b.rect(D.x-F/2,D.z-rt/2,D.x+F/2,D.z+rt/2,`fill="#8fc9dc" stroke="${yt.glass}" stroke-width="2.5"`)}if(D.k==="garden")for(let F=Q+.45;F<K-.2;F+=.85)b.circ(F,ut-.3,_e(.28*b.k),'fill="#a9cf97" stroke="#6d9a58"');if(D.k==="seat"||D.k==="pray"||D.k==="gym")for(let F=Q+.5;F<K;F+=.5)b.line(F,ot,F,ut,Et);if(D.k==="solar")for(let F=ot+.3;F<ut-.9;F+=1.7)for(let rt=Q+.15;rt<K-1.5;rt+=1.8)b.rect(rt,F,rt+1.65,F+1.05,`fill="#8ea6c4" ${Et}`);if(D.k==="wash")for(let F of[-.8,0,.8])Math.abs(F)<D.d/2-.2&&b.line(Q+.2,D.z+F,K-.2,D.z+F,`${Et} stroke-dasharray="5 3"`);D.k==="hall"&&b.rect(Q+.1,ot+.1,K-.1,ut-.1,`fill="none" stroke="${yt.wall}" stroke-width="4"`),b.text(D.x,D.z,it,_e(et),`${f} ${gt}`,0,0),b.text(D.x,D.z,`${rn(D.w)} x ${rn(D.d)}`,_e(Math.max(8.5,et*.82)),`${_} fill="${yt.dim}" ${gt}`,0,et*1.05)}S.cells.length||b.text(0,(z+dt)/2,n("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),18,f),b.dim(-d,-u,d,-u,-14),b.dim(-d,-u,-d,u,-14),W("roof","A-6",n("\u099B\u09BE\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE","Roof plan"),b,[[n("\u099B\u09BE\u09A6\u09C7\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Roof area"),N(G)],...S.cells.map(D=>[n(...ts[D.k]),N(D.w*D.d/.092903)]),n("\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u0993 \u09AC\u09C3\u09B7\u09CD\u099F\u09BF\u09B0 \u09AA\u09BE\u09A8\u09BF\u09B0 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B0\u09BE\u0996\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Leave room for solar panels and rainwater pipes.")],{north:1})}let vt=Qe(s,s.floors+1),ct=vt+4,[,Mt,Ct]=sr.col[i.col]||sr.col.white,At=(b,H)=>{let tt=[[0,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...Array.from({length:s.floors},(j,z)=>[Qe(s,z+1),p(z+2)+n(" \u09A4\u09B2\u09BE","")]),[vt,n("\u099B\u09BE\u09A6","Roof")]];for(let[j,z]of tt)b.raw(`<path d="M${b.x(H)} ${b.y(-j)}h-34" stroke="${yt.dim}" stroke-width=".8"/><path d="M${b.x(H)-34} ${b.y(-j)}l-5 -8h10z" fill="${yt.dim}"/>`),b.text(H,-j,(e&&z.match(/^\d+$/)?"L"+z:z)+"  +"+rn(j),12,`text-anchor="end" fill="${yt.dim}"`,-44,1)},_t=(b,H,tt)=>{b.rect(H-tt/2,-vt-2.7,H+tt/2,-vt,`fill="${Mt}" stroke="${yt.ink}"`);for(let j of[-1,1])b.rect(H+j*tt*.25-.7,-vt-4.1,H+j*tt*.25+.7,-vt-2.7,`fill="#5c6663" stroke="${yt.ink}"`)},Ft=(b,H)=>b.raw(`<circle cx="${b.x(H)}" cy="${b.y(-1.58)}" r="${_e(.12*b.k)}" fill="${yt.thin}"/><path d="M${b.x(H)} ${b.y(-1.42)}V${b.y(-.75)}L${b.x(H-.16)} ${b.y(0)}M${b.x(H)} ${b.y(-.75)}L${b.x(H+.16)} ${b.y(0)}M${b.x(H-.25)} ${b.y(-1.05)}L${b.x(H)} ${b.y(-1.32)}L${b.x(H+.25)} ${b.y(-1.05)}" stroke="${yt.thin}" stroke-width="1.6" fill="none"/>`),ie=(b,H,tt,j,z)=>{b.rect(H,-tt-z,H+j,-tt,`fill="#bcd6df" stroke="${yt.ink}" stroke-width=".9"`);let dt=Math.max(1,Math.round(j/.95));for(let lt=1;lt<dt;lt++)b.line(H+j*lt/dt,-tt-z,H+j*lt/dt,-tt,`stroke="${yt.ink}" stroke-width=".7"`)};{let b=new Si().fit(-d-3.4,-ct-1,d+2.4,1.2);b.rect(-d-2,0,d+2.2,.25,`fill="${yt.thin}"`),b.rect(-d,-vt,d,-s.gh,`fill="${Mt}" stroke="${yt.ink}" stroke-width="1.6"`);let H=ar(s).front;for(let tt=1;tt<=s.floors;tt++){let j=Qe(s,tt);for(let z of s.F.filter(dt=>!dt.back)){for(let dt of H)ie(b,z.x+dt.a,j+dt.lo,dt.b-dt.a,dt.hi-dt.lo);for(let dt of o)if(b.rect(z.x+dt.x+.25,-j-1.02,z.x+dt.x+dt.w-.25,-j-.04,i.rail==="wall"?`fill="${Mt}" stroke="${yt.ink}"`:`fill="#dfeef2" fill-opacity=".75" stroke="${yt.ink}" stroke-width=".8"`),i.rail==="steel")for(let lt=.4;lt<dt.w-.3;lt+=.2)b.line(z.x+dt.x+lt,-j-1,z.x+dt.x+lt,-j-.04)}b.rect(-d-.1,-j-.02,d+.1,-j+.2,`fill="#f3efe6" stroke="${yt.ink}" stroke-width=".8"`)}for(let tt of l.P.filter(j=>j.z>u-.5))b.rect(tt.x-.18,-s.gh,tt.x+.18,0,`fill="#c9ceca" stroke="${yt.ink}"`);if(E){let tt=ta(s),j=(s.W-2.6)/tt,z=-d;for(let dt=0;dt<tt;dt++)dt===Math.floor(tt/2)&&(z+=2.6),b.rect(z+.15,-2.75,z+j-.15,0,`fill="#fdf0d6" stroke="${yt.ink}"`),b.rect(z+.1,-3.3,z+j-.1,-2.75,`fill="${yt.green}" stroke="${yt.ink}"`),z+=j}else b.rect(-1.6,-2.6,1.6,0,`fill="#eadfd2" stroke="${yt.ink}"`);b.rect(-d,-vt-1,d,-vt,`fill="${Mt}" stroke="${yt.ink}" stroke-width="1.4"`),_t(b,0,Math.min(6.4,s.W*.55)),b.text(0,-s.gh-.1,r,Math.min(17,5.5*b.k/r.length*1.6),`${f} fill="${yt.green}" paint-order="stroke" stroke="#fff" stroke-width="4"`,0,6),Ft(b,d+1.2),Ft(b,-d-.9),At(b,-d-.3),b.dim(-d,.25,d,.25,14),b.dim(d,-vt,d,0,30,14),W("front","A-7",n("\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Front elevation"),b,[[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),rn(vt)],[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE","Each floor"),rn(s.fh)],[n("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),rn(s.gh)],[n("\u09B0\u0982","Colour"),n(sr.col[i.col||"white"][0],{white:"White",brick:"Brick red",wood:"Wood brown",grey:"Grey",green:"Green"}[i.col||"white"]||"")],n("\u09AE\u09BE\u09AA \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B8\u09AE\u09BE\u09A8 \u0989\u099A\u09CD\u099A\u09A4\u09BE \u09A5\u09C7\u0995\u09C7 \u09A7\u09B0\u09BE\u0964","Heights are measured from road level.")])}let zt=[];for(let b of s.F.filter(H=>H.L))for(let H of ar(s).L)zt.push([b.back?b.z+H.a:b.z-H.b,H.b-H.a,H.lo,H.hi-H.lo]);{let b=new Si().fit(-u-4,-ct-1,u+3,1.2);b.rect(-u-2.4,0,u+2.4,.25,`fill="${yt.thin}"`),b.rect(-u,-vt,u,-s.gh,`fill="${Mt}" stroke="${yt.ink}" stroke-width="1.6"`),b.rect(s.cz-s.st/2,-vt,s.cz+s.st/2,-s.gh,`fill="${i.col&&i.col!=="white"?Ct:"#8d9390"}" stroke="${yt.ink}"`);for(let H=1;H<=s.floors;H++){let tt=Qe(s,H);for(let[j,z,dt,lt]of zt)ie(b,j,tt+dt,z,lt);ie(b,s.cz-.6,tt+.5,1.2,1.9),b.rect(u,-tt-1.02,u+1.25,-tt+.16,`fill="#dfeef2" stroke="${yt.ink}" stroke-width=".8"`),s.r===2&&b.rect(-u-1.25,-tt-1.02,-u,-tt+.16,`fill="#dfeef2" stroke="${yt.ink}" stroke-width=".8"`),b.rect(-u-.1,-tt-.02,u+.1,-tt+.2,`fill="#f3efe6" stroke="${yt.ink}" stroke-width=".8"`)}for(let H of[...new Set(l.P.filter(tt=>tt.x<-d+.5).map(tt=>tt.z))])b.rect(H-.18,-s.gh,H+.18,0,`fill="#c9ceca" stroke="${yt.ink}"`);b.rect(-u,-vt-1,u,-vt,`fill="${Mt}" stroke="${yt.ink}" stroke-width="1.4"`),_t(b,s.cz,s.st),Ft(b,u+1.8),At(b,-u-1.5),b.dim(-u,.25,u,.25,14),b.text(u,0,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995","Road side"),13,f,30,36),W("side","A-8",n("\u09AA\u09BE\u09B6\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Side elevation"),b,[[n("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09B2\u09AE\u09CD\u09AC\u09BE","Building depth"),rn(s.D)],[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),rn(vt)],n("\u0997\u09BE\u09A2\u09BC \u0985\u0982\u09B6\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF \u0993 \u09B2\u09BF\u09AB\u099F\u0964","The darker strip holds the stairs and lift.")])}{let b=i.base==="1"?3.3:1.1,H=new Si().fit(-u-4,-ct-.6,u+5.6,9.5);H.rect(-u-3,0,u+5.4,9.2,'fill="#efe4d2"'),H.rect(-u-3,4.5,u+5.4,9.2,'fill="#e6d3b3"'),H.text(u+3.2,2.4,n("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay"),13,_),H.text(u+3.2,7,n("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF","Dense sand"),13,_),H.line(-u-3,0,u+5.4,0,`stroke="${yt.ink}" stroke-width="2"`);let tt=[...new Set(l.P.filter(j=>j.x<-d+.5).map(j=>j.z))];for(let j of tt){H.rect(j-.85,b,j+.85,b+.7,`fill="#a3a9a5" stroke="${yt.ink}"`);for(let z of[-.42,.42])H.rect(j+z-.25,b+.7,j+z+.25,9,`fill="#c4c9c6" stroke="${yt.ink}" stroke-width=".8"`);H.rect(j-.18,0,j+.18,b,`fill="#a3a9a5" stroke="${yt.ink}"`),H.rect(j-.15,-vt,j+.15,0,`fill="#d8dcd9" stroke="${yt.thin}" stroke-width=".7"`)}H.rect(-u,.1,u,.55,`fill="#a3a9a5" stroke="${yt.ink}"`),i.base==="1"&&H.rect(-u,.55,u,b,`fill="#fff" stroke="${yt.wall}" stroke-width="4"`);for(let j=1;j<=s.floors+1;j++){let z=Qe(s,j);if(H.rect(-u,-z,u,-z+.16,`fill="${yt.wall}"`),j<=s.floors){H.rect(u,-z,u+1.25,-z+.16,`fill="${yt.wall}"`),H.line(u+1.22,-z-1,u+1.22,-z,`stroke="${yt.ink}" stroke-width="1.6"`),s.r===2&&(H.rect(-u-1.25,-z,-u,-z+.16,`fill="${yt.wall}"`),H.line(-u-1.22,-z-1,-u-1.22,-z,`stroke="${yt.ink}" stroke-width="1.6"`));for(let dt of s.F.filter((lt,ht,S)=>S.findIndex(w=>w.back===lt.back)===ht))for(let lt of[0,...new Set(s.rooms.filter(ht=>ht.x<.1).map(ht=>ht.y+ht.h))]){let ht=dt.back?dt.z+lt:dt.z-lt;H.rect(ht-.07,-z-s.fh+.16,ht+.07,-z,`fill="#fff" stroke="${yt.ink}" stroke-width=".8"`)}}}for(let j=0;j<=s.floors;j++){let z=Qe(s,j),dt=j?s.fh:s.gh,lt=s.cz-s.st*.42,ht=s.st*.84,S=`M${H.x(lt)} ${H.y(-z)}`;for(let w=1;w<=8;w++)S+=`V${H.y(-z-dt/2*w/8)}H${H.x(lt+ht*w/8)}`;for(let w=1;w<=8;w++)S+=`V${H.y(-z-dt/2-dt/2*w/8)}H${H.x(lt+ht-ht*w/8)}`;H.raw(`<path d="${S}" fill="none" stroke="${yt.ink}" stroke-width="1"/>`)}H.rect(-u,-vt-1,-u+.16,-vt,`fill="${yt.wall}"`),H.rect(u-.16,-vt-1,u,-vt,`fill="${yt.wall}"`),H.rect(s.cz-s.st/2,-vt-2.7,s.cz+s.st/2,-vt,`fill="none" stroke="${yt.wall}" stroke-width="3"`),At(H,-u-1.5),Ft(H,u-1.4),H.dim(u,-vt,u,0,1.25*H.k+22),W("section","A-9",n("\u0995\u09BE\u099F\u09BE \u09A6\u09C3\u09B6\u09CD\u09AF","Section"),H,[[n("\u09A4\u09B2\u09BE\u09B0 \u0989\u099A\u09CD\u099A\u09A4\u09BE","Floor height"),rn(s.fh)],[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),rn(vt)],i.base==="1"&&[n("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),n("\u0986\u099B\u09C7","Yes")],n("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09A0\u09BF\u0995 \u09B9\u09AC\u09C7\u0964","Pile depth is set after the soil test.")])}let Kt=b=>{l.X.filter((H,tt,j)=>!tt||H-j[tt-1]>.7).forEach((H,tt)=>{b.line(H,-u-.8,H,u+.8,`stroke="${yt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),b.raw(`<circle cx="${b.x(H)}" cy="${b.y(-u-.8)-15}" r="14" fill="#fff" stroke="${yt.grid}"/>`),b.text(H,-u-.8,String(tt+1),14,f,0,-10)}),l.Z.filter((H,tt,j)=>!tt||H-j[tt-1]>.7).forEach((H,tt,j)=>{b.line(-d-.8,H,d+.8,H,`stroke="${yt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),b.raw(`<circle cx="${b.x(-d-.8)-15}" cy="${b.y(H)}" r="14" fill="#fff" stroke="${yt.grid}"/>`),b.text(-d-.8,H,String.fromCharCode(65+tt),14,f,-15,5),tt&&b.dim(d+.8,j[tt-1],d+.8,H,18,12)})},se=()=>new Si().fit(-d-2,-u-2,d+2.2,u+1.2),Zt=(b,H,tt)=>{for(let[j,z]of[["x","z"],["z","x"]])for(let dt of l[j==="x"?"X":"Z"]){let lt=l.P.filter(ht=>ht[j]===dt).map(ht=>ht[z]).sort((ht,S)=>ht-S);for(let ht=1;ht<lt.length;ht++)lt[ht]-lt[ht-1]<9.5&&(j==="x"?b.rect(dt-H/2,lt[ht-1],dt+H/2,lt[ht],tt):b.rect(lt[ht-1],dt-H/2,lt[ht],dt+H/2,tt))}};{let b=se();b.rect(-d,-u,d,u,`fill="#fafbfa" stroke="${yt.thin}"`);for(let H of s.F)x(b,H,{light:1});Zt(b,.26,`fill="#cfe0d6" fill-opacity=".85" stroke="${yt.green}" stroke-width=".8"`),I(b,.42),Kt(b),W("cols","S-1",n("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE","Columns and beams"),b,[[n("\u0995\u09B2\u09BE\u09AE","Columns"),p(l.P.length)+n("\u099F\u09BF","")],n("\u0995\u09B2\u09BE\u09AE\u0997\u09C1\u09B2\u09CB \u0998\u09B0\u09C7\u09B0 \u0995\u09CB\u09A8\u09BE\u09AF\u09BC \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0, \u0998\u09B0\u09C7\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u0995\u09CB\u09A8\u09CB\u099F\u09BF \u09A8\u09C7\u0987\u0964","Columns sit inside wall corners, none stands in the middle of a room."),n("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE\u09C7\u09B0 \u09AE\u09BE\u09AA \u098F\u09AC\u0982 \u09B0\u09A1\u09C7\u09B0 \u09B9\u09BF\u09B8\u09BE\u09AC \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8, \u098F\u0996\u09BE\u09A8\u09C7 \u09B6\u09C1\u09A7\u09C1 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE\u09A8\u0964","Only positions are shown. The engineer sets column, beam and steel sizes.")])}{let b=se();b.rect(-d,-u,d,u,`fill="#f7f1e6" stroke="${yt.thin}"`),Zt(b,.3,`fill="#d9dedb" stroke="${yt.ink}" stroke-width=".8"`);for(let H of l.P){b.rect(H.x-.85,H.z-.55,H.x+.85,H.z+.55,`fill="#eef1ef" stroke="${yt.ink}" stroke-width="1.4"`);for(let tt of[-.42,.42])b.circ(H.x+tt,H.z,_e(.27*b.k),`fill="#fff" stroke="${yt.ink}" stroke-dasharray="4 2"`)}I(b,.36),Kt(b),W("found","S-2",n("\u09AD\u09BF\u09A4 \u0993 \u09AA\u09BE\u0987\u09B2","Foundation and piles"),b,[[n("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps"),p(l.P.length)+n("\u099F\u09BF","")],[n("\u09AA\u09BE\u0987\u09B2","Piles"),p(l.P.length*2)+n("\u099F\u09BF (\u09A7\u09BE\u09B0\u09A3\u09BE)"," (idea)")],n("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u09B8\u0982\u0996\u09CD\u09AF\u09BE, \u09AC\u09CD\u09AF\u09BE\u09B8 \u0993 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets pile number, diameter and depth after the soil test.")])}let Re=(b,H)=>H.map(([tt,j],z)=>{let dt=500+z*30;return`<g transform="translate(975 ${dt-5})">${tt}</g><text x="998" y="${dt}" font-size="13.5">${j}</text>`}).join(""),ve='<circle r="7" fill="#fff" stroke="#b26a00" stroke-width="1.5"/><path d="M-5 -5L5 5M5 -5L-5 5" stroke="#b26a00"/>',Le='<circle r="3" fill="#2b5878"/><path d="M0 0L12 -5M0 0L-2 13M0 0L-10 -8" stroke="#2b5878" stroke-width="2.4" stroke-linecap="round"/>',jt='<path d="M-7 0A7 7 0 0 1 7 0Z" fill="#fff" stroke="#8a1f1f" stroke-width="1.5"/><path d="M0 -7V-11" stroke="#8a1f1f" stroke-width="1.5"/>',De='<circle r="4.5" fill="#005f2e"/><path d="M3 -3L10 -10" stroke="#005f2e" stroke-width="1.8"/>',Ue='<rect x="-11" y="-5" width="22" height="10" fill="#dceaf2" stroke="#2b5878"/>',Je='<rect x="-7" y="-7" width="14" height="14" fill="#fff" stroke="#5d6b64"/><path d="M-5 0H5M0 -5V5" stroke="#5d6b64"/>',Fe=(b,H,tt,j,z=0,dt=0)=>b.raw(`<g transform="translate(${_e(b.x(H)+z)} ${_e(b.y(tt)+dt)})">${j}</g>`);{let{p:b,doors:H}=Rt({light:1}),tt={l:0,f:0,s:0,a:0};for(let z of s.rooms){let dt=z.x+z.w/2,lt=-(z.y+z.h/2);if(/bed|master|living|dining/.test(z.t)){Fe(b,dt,lt,Le),tt.f++;for(let S of[-.28,.28])Fe(b,dt+z.w*S,lt,ve),tt.l++;for(let S of[.12,.88])Fe(b,z.x+z.w*S,-(z.y+(z.r===0?.32:z.h-.32)),jt),tt.s++;/bed|master/.test(z.t)&&(Fe(b,z.x+z.w-.75,-(z.y+(z.r?z.h-.45:.5)),Ue,0,z.r?14:-8),tt.a++),b.text(dt,lt,v(z),13,`${m}`,0,z.h*b.k*.28)}else if(Fe(b,dt,lt,ve),tt.l++,/bath|kitchen/.test(z.t)&&Fe(b,z.x+.3,-(z.y+z.h-.3),Je),z.t==="kitchen")for(let S of[.4,.8])Fe(b,z.x+z.w*S,-(z.y+z.h-.7),jt),tt.s++}for(let z of H)if(z.k!=="open"){let dt=z.r,lt=z.ax==="u"?Math.sign(dt.y+dt.h/2-z.at):Math.sign(dt.x+dt.w/2-z.at);z.ax==="u"?Fe(b,z.b+.22,-(z.at+lt*.22),De):Fe(b,z.at+lt*.22,-(z.b+.22),De)}let j=s.rooms.find(z=>z.t==="foyer");j&&Fe(b,j.x+j.w-.2,-(j.y+j.h*.5),'<rect x="-7" y="-11" width="14" height="22" fill="#8a1f1f"/>'),b.raw(Re(b,[[ve,n("\u09AC\u09BE\u09A4\u09BF","Light")],[Le,n("\u09AA\u09BE\u0996\u09BE","Fan")],[jt,n("\u09B8\u0995\u09C7\u099F","Socket")],[De,n("\u09B8\u09C1\u0987\u099A","Switch")],[Ue,n("\u098F\u09B8\u09BF","AC")],[Je,n("\u098F\u0997\u099C\u09B8\u09CD\u099F \u09AA\u09BE\u0996\u09BE","Exhaust fan")],['<rect x="-6" y="-9" width="12" height="18" fill="#8a1f1f"/>',n("\u09A1\u09BF\u09AC\u09BF \u09AC\u0995\u09CD\u09B8","Board")]])),W("elec","E-1",n("\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09A4\u09C7\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","Electrical points"),b,[[n("\u09AC\u09BE\u09A4\u09BF","Lights"),p(tt.l)],[n("\u09AA\u09BE\u0996\u09BE","Fans"),p(tt.f)],[n("\u09B8\u0995\u09C7\u099F","Sockets"),p(tt.s)],[n("\u098F\u09B8\u09BF\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","AC points"),p(tt.a)],n("\u09B2\u09CB\u09A1 \u0993 \u09A4\u09BE\u09B0\u09C7\u09B0 \u09AE\u09BE\u09AA \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","An electrical engineer sets loads and cables.")])}{let{p:b}=Rt({light:1}),H=s.rooms.filter(lt=>/bath|kitchen/.test(lt.t)),tt='stroke="#1f78a4" stroke-width="2.6" fill="none"',j='stroke="#7a4a21" stroke-width="3" fill="none" stroke-dasharray="9 5"';for(let lt of H)vc((ht,S,w,D,Q,K)=>{K<1.2&&D>.06&&Q>.06&&ht!=="tile"&&b.rect(S-D/2,-w-Q/2,S+D/2,-w+Q/2,`fill="${Dp(ht)}" stroke="${yt.thin}" stroke-width=".8"`)},lt);let z=s.fw*.5,dt=-s.fd;b.rect(z-.35,dt-.3,z+.35,dt+.12,`fill="#cfe4ef" stroke="${yt.ink}"`),b.text(z,dt,n("\u0989\u09AA\u09B0\u09C7-\u09A8\u09BF\u099A\u09C7 \u09AA\u09BE\u0987\u09AA","Riser"),12,f,0,-14);for(let lt of H){let ht=lt.x+lt.w/2,S=-(lt.y+lt.h-.22);b.raw(`<path d="M${b.x(z)} ${b.y(dt+.2)}H${b.x(ht)}V${b.y(S)}" ${tt}/>`),b.raw(`<path d="M${b.x(ht)+7} ${b.y(S)+6}V${b.y(dt+.34)}H${b.x(z)}" ${j}/>`),b.circ(ht,S,4.5,'fill="#1f78a4"'),b.text(ht,-(lt.y+.3),v(lt),13,`${f} paint-order="stroke" stroke="#fff" stroke-width="4"`,0,-2)}b.raw(Re(b,[['<path d="M-10 0H12" stroke="#1f78a4" stroke-width="3"/>',n("\u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Water supply")],['<path d="M-10 0H12" stroke="#7a4a21" stroke-width="3" stroke-dasharray="7 4"/>',n("\u09AE\u09AF\u09BC\u09B2\u09BE \u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Waste line")],['<circle r="4.5" fill="#1f78a4"/>',n("\u09B8\u0982\u09AF\u09CB\u0997","Connection")]])),W("water","P-1",n("\u09AA\u09BE\u09A8\u09BF \u0993 \u09AA\u09AF\u09BC\u09CB\u09A8\u09BF\u09B7\u09CD\u0995\u09BE\u09B6\u09A8","Water and drainage"),b,[[n("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),p(H.length-1)+n("\u099F\u09BF","")],n("\u09B2\u09BE\u0987\u09A8\u09C7\u09B0 \u09AA\u09A5 \u09A7\u09BE\u09B0\u09A3\u09BE \u09AE\u09BE\u09A4\u09CD\u09B0\u0964 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u09AE\u09BE\u09AA, \u09A2\u09BE\u09B2 \u0993 \u09B8\u09C7\u09AA\u099F\u09BF\u0995 \u099F\u09CD\u09AF\u09BE\u0982\u0995 \u09AA\u09CD\u09B2\u09BE\u09AE\u09CD\u09AC\u09BF\u0982 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","Routes are only an idea. A plumbing engineer sets pipe sizes, slopes and the septic tank.")])}{let b=new Si().fit(0,0,100,100),H=zs(s,X).doors,tt=ar(s),j=[...tt.front,...X.L?tt.L:[],...X.R?tt.R:[]],z=(S,w,D,Q,K,ot)=>{let ut=`<text x="${S}" y="${w}" font-size="18" font-weight="600">${Q}</text>`;w+=14;let it=D/K.length,et=(gt,Et,F)=>gt.map((rt,pt)=>`<text x="${_e(pt?S+it*pt+it-8:S+8)}" y="${Et}" font-size="14.5" ${pt?'text-anchor="end"':""} ${F?'font-weight="600"':""}>${ys(rt)}</text>`).join("");ut+=`<rect x="${S}" y="${w}" width="${D}" height="28" fill="#e3ece6"/>`+et(K,w+19,1),ot.forEach((gt,Et)=>{let F=w+28+Et*27;ut+=`<path d="M${S} ${F+27}h${D}" stroke="#d5ddd8"/>`+et(gt,F+18)}),b.raw(ut)},dt=(S,w)=>Object.values(S.reduce((D,Q)=>{let K=w(Q);return(D[K.join()]||=[...K,0])[K.length]++,D},{})),lt=n("\u099F\u09BF","");z(50,60,420,n("\u098F\u0995\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u0998\u09B0","Rooms in one flat"),[n("\u0998\u09B0","Room"),n("\u09AE\u09BE\u09AA","Size"),n("\u0986\u09AF\u09BC\u09A4\u09A8","Area")],s.rooms.map(S=>[v(S),`${rn(S.w-.13)} x ${rn(S.h-.13)}`,N(O(S))])),z(500,60,410,n("\u09A6\u09B0\u099C\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Doors in one flat"),[n("\u09A7\u09B0\u09A8","Type"),n("\u09AE\u09BE\u09AA","Size"),n("\u0995\u09AF\u09BC\u099F\u09BF","Count")],dt(H.filter(S=>S.k!=="open"),S=>[S.k==="main"?n("\u09AE\u09C2\u09B2 \u09A6\u09B0\u099C\u09BE","Main door"):S.r.t==="bath"?n("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathroom"):n("\u0998\u09B0","Room"),`${rn(S.b-S.a)} x 7'-0"`]).map(S=>[S[0],S[1],p(S[2])+lt])),z(500,250,410,n("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Windows in one flat"),[n("\u09A7\u09B0\u09A8","Type"),n("\u09AE\u09BE\u09AA","Size"),n("\u0995\u09AF\u09BC\u099F\u09BF","Count")],dt(j,S=>[S.bal?n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE\u09B0 \u09A6\u09B0\u099C\u09BE","Balcony door"):n("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Window"),`${rn(S.b-S.a)} x ${rn(S.hi-S.lo)}`]).slice(0,8).map(S=>[S[0],S[1],p(S[2])+lt]));let ht=G*(s.floors+1);z(500,545,410,n("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Whole building"),[n("\u09AC\u09BF\u09B7\u09AF\u09BC","Item"),n("\u09AA\u09B0\u09BF\u09AE\u09BE\u09A3","Amount")],[[n("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Total flats"),p(s.floors*s.units)+lt],[n("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u099B\u09BE\u09A6","One floor slab"),N(G)],[n("\u09B8\u09AC \u09A4\u09B2\u09BE \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7","All floors"),N(ht)],[n("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4","Floor to land ratio"),p((ht/(s.w*s.l)).toFixed(2))],[n("\u099C\u09AE\u09BF\u09B0 \u0989\u09AA\u09B0 \u09AD\u09AC\u09A8","Land covered"),p(s.cover)+"%"]]),W("list","A-10",n("\u09AE\u09BE\u09AA \u0993 \u09B8\u0982\u0996\u09CD\u09AF\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE","Schedules"),b,[n("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4 (FAR) \u098F\u09AC\u0982 \u099C\u09AE\u09BF \u09A2\u09BE\u0995\u09BE\u09B0 \u09B9\u09BE\u09B0 \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09B8\u09C0\u09AE\u09BE\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE, \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09AC\u09C7\u09A8\u0964","The architect must check the floor area ratio and land coverage against RAJUK limits.")],{noBar:1})}let tn=["site","ground","floor","flat","furn","front","side","section","roof","cols","found","elec","water","list"];return k.sort((b,H)=>tn.indexOf(b.id)-tn.indexOf(H.id))}function Up(i,t,e){let n="http://www.w3.org/2000/svg",s=(l,h)=>{let c=document.createElementNS(n,l);for(let d in h)c.setAttribute(d,h[d]);return c},r=s("svg",{viewBox:`-.35 ${t.back?-1.5:-.35} ${i.fw+.7} ${i.fd+1.85}`}),a=s("g",t.back?{}:{transform:`translate(0 ${i.fd}) scale(1 -1)`});r.append(a),i.rooms.forEach((l,h)=>{let c=s("rect",{x:l.x,y:l.y,width:l.w,height:l.h,fill:"#f4f7f5",class:"r"});c.addEventListener("click",()=>e(h)),a.append(c)}),es(i).forEach((l,h)=>{let c=s("rect",{x:l.x+.25,y:-1.25,width:l.w-.5,height:1.25,fill:"#cfe3d6",class:"r"});c.addEventListener("click",()=>e("b"+h)),a.append(c)});for(let l of zs(i,t).lines){let h=l.a,c=(d,u,f)=>u-d>.02&&a.append(s("path",{d:l.ax==="u"?`M${d} ${l.at}H${u}`:`M${l.at} ${d}V${u}`,stroke:f?"#7fb3c8":"#22302a","stroke-width":l.out?.22:.15}));for(let d of[...l.holes].sort((u,f)=>u.a-f.a))c(h,d.a),d.k==="win"&&c(d.a,d.b,1),h=d.b;c(h,l.b)}let o=s("g",{});return o.append(s("path",{d:"M0 0L-1.1 -2.1A2.4 2.4 0 0 1 1.1 -2.1Z",fill:"#e79f38","fill-opacity":.45}),s("circle",{r:.36,fill:"#c2410c",stroke:"#fff","stroke-width":.12})),r.append(o),{svg:r,set:(l,h,c)=>o.setAttribute("transform",`translate(${l.toFixed(2)} ${(t.back?h:i.fd-h).toFixed(2)}) rotate(${c.toFixed(1)})`)}}var Np,o1=async i=>{let t=new Uint8Array(await(await fetch(i)).arrayBuffer()),e="";for(let n=0;n<t.length;n+=8192)e+=String.fromCharCode(...t.subarray(n,n+8192));return btoa(e)};async function yc(i,t=2380){Np||=o1("/f/anek.woff2").then(o=>`<style>@font-face{font-family:Anek;src:url(data:font/woff2;base64,${o});font-weight:100 800}</style>`).catch(()=>"");let e=i.replace("viewBox",`width="${t}" height="${Math.round(t*ui/is)}" viewBox`).replace(/(<svg[^>]*>)/,"$1"+await Np),n=URL.createObjectURL(new Blob([e],{type:"image/svg+xml"})),s=new Image;s.src=n,await s.decode(),await new Promise(o=>setTimeout(o,120));let r=document.createElement("canvas");r.width=t,r.height=Math.round(t*ui/is);let a=r.getContext("2d");return a.fillStyle="#fff",a.fillRect(0,0,r.width,r.height),a.drawImage(s,0,0),URL.revokeObjectURL(n),r}async function gu(i){let t=new TextEncoder,e=[],n=[],s=0,r=c=>{let d=typeof c=="string"?t.encode(c):c;e.push(d),s+=d.length},a=(c,d)=>{n[c]=s,r(`${c} 0 obj
${d}
endobj
`)};r(`%PDF-1.4
`);let o=i.map((c,d)=>3+d*3);a(1,"<</Type/Catalog/Pages 2 0 R>>"),a(2,`<</Type/Pages/Count ${i.length}/Kids[${o.map(c=>c+" 0 R").join(" ")}]>>`);for(let c=0;c<i.length;c++){let d=await yc(i[c].svg,2e3),u=new Uint8Array(await(await new Promise(p=>d.toBlob(p,"image/jpeg",.9))).arrayBuffer()),f=o[c],_="q 1190.55 0 0 841.89 0 0 cm /I Do Q";a(f,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 1190.55 841.89]/Resources<</XObject<</I ${f+1} 0 R>>>>/Contents ${f+2} 0 R>>`),n[f+1]=s,r(`${f+1} 0 obj
<</Type/XObject/Subtype/Image/Width ${d.width}/Height ${d.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${u.length}>>
stream
`),r(u),r(`
endstream
endobj
`),a(f+2,`<</Length ${_.length}>>
stream
${_}
endstream`)}let l=s,h=3+i.length*3;return r(`xref
0 ${h}
0000000000 65535 f 
`+Array.from({length:h-1},(c,d)=>String(n[d+1]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer<</Size ${h}/Root 1 0 R>>
startxref
${l}
%%EOF`),new Blob(e,{type:"application/pdf"})}var xu=`.t3w{--k:#0f2530;position:relative;display:grid;grid-template-columns:minmax(330px,390px) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto auto;min-height:max(600px,min(84svh,820px));background:#0f2530;color:#fff;font:400 18px/1.5 Anek,sans-serif;text-align:left}
.t3w *{box-sizing:border-box}
.t3v{grid-area:1/2/3/3;min-height:320px;position:relative;min-width:0;min-height:0;overflow:hidden;background:#cfdde2}.t3v canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.t3v canvas:active{cursor:grabbing}.full .t3v canvas{touch-action:none}
.t3l span{position:absolute;left:0;top:0;padding:3px 9px 1px;border-radius:3px;background:#0f2530e6;color:#fff;font-size:16px;line-height:1.4;white-space:nowrap;pointer-events:none;transition:opacity .2s;will-change:transform}.t3l .hi{background:#fff;color:#10231a;font-weight:600}
.t3c{grid-area:1/1;display:flex;flex-direction:column;min-height:0;padding:26px 28px 8px}
.t3c strong{font-weight:600;color:#f4b860;font-size:18px;margin-bottom:12px;display:flex;justify-content:space-between;gap:12px}.t3o{color:#b9cbd1;font-weight:400;white-space:nowrap}.t3s h3{font:400 32px/1.28 Tiro,serif;margin:0;color:#fff}.t3s p{margin:10px 0 0;color:#dce7ea}
.t3b{margin-top:18px}.t3b>*{margin:0 0 14px!important}
.t3w dl,.t3w ul{margin:0}.t3b dl div{display:flex;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:1px solid #ffffff2b}.t3b dt i,.t3k i{display:inline-block;width:14px;height:14px;border-radius:2px;margin-right:8px;vertical-align:-1px}.t3b dd{margin:0;font-weight:600;text-align:right}
.t3b ul{list-style:none;padding:0;display:grid;gap:4px}.t3b a{color:#f4b860}.t3e{color:#b9cbd1;font-size:16px}.t3k{display:flex;flex-wrap:wrap;gap:4px 18px}
.t3r{display:grid;gap:2px}.t3d{font-size:20px;font-weight:600;color:#f4b860}.t3w .t3r input{box-shadow:none!important;border:0!important;background:none!important;padding:0!important;grid-column:auto;-webkit-appearance:none;appearance:none;width:100%;height:44px;margin:0;padding:0;border:0;background:none;cursor:pointer;--p:50%}
.t3r input::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,#f4b860 var(--p),#ffffff40 var(--p))}.t3r input::-moz-range-track{height:6px;border-radius:3px;background:linear-gradient(90deg,#f4b860 var(--p),#ffffff40 var(--p))}.t3r input::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;margin-top:-11px;border-radius:50%;background:#f4b860;border:4px solid #0f2530;box-shadow:0 0 0 2px #f4b860}.t3r input::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#f4b860;border:4px solid #0f2530;box-shadow:0 0 0 2px #f4b860}
.t3i{display:flex;gap:8px;overflow-x:auto}.t3i button{flex:none;padding:0;border:0;border-radius:3px;overflow:hidden;cursor:zoom-in;background:none}.t3i img{width:128px;height:88px;object-fit:cover;display:block}
.t3w button{font-family:Anek,sans-serif}.t3g{grid-area:2/1;align-self:end;display:flex;align-items:stretch;gap:10px;padding:10px 28px 24px}.t3a{min-height:50px;padding:10px 18px;border:0;border-radius:4px;font-size:17px;font-weight:600;line-height:1.25;cursor:pointer;color:#fff;background:#ffffff1f}.t3a:disabled{opacity:.35;cursor:default}.t3a.p{background:#f4b860;color:#2a1a02;flex:1}.t3h{display:grid;gap:8px}
.t3n{grid-area:3/1/4/3;display:flex;flex-wrap:wrap;gap:0 2px;background:#0b1c25;padding:0 10px}.t3n button{flex:1 0 auto;min-height:54px;padding:10px 13px 8px;border:0;border-top:3px solid transparent;background:none;color:#c6d6da;font-size:17px;cursor:pointer;white-space:nowrap}.t3n button[aria-selected=true]{color:#fff;font-weight:600;border-color:#f4b860;background:#ffffff14}.t3n button:hover{color:#fff}
.t3z{grid-area:2/2;align-self:end;padding:14px 26px 8px;background:#1a3542;border-left:1px solid #0b1c25}.t3z[hidden]{display:none}.t3w:has(>.t3z:not([hidden]))>.t3v{grid-row:1/2}.t3u{display:flex;flex-wrap:wrap;align-items:center;gap:2px 14px}.t3u .t3d{flex:0 1 auto}.t3u>span:not(.t3d){color:#dce7ea}.t3y{margin-left:auto;min-height:40px;padding:6px 13px;border:1px solid #ffffff66;border-radius:4px;background:none;color:#fff;font-size:16px;cursor:pointer}
.t3t{position:absolute;top:14px;right:14px;display:flex;gap:8px;z-index:2}.t3t button{min-height:44px;padding:8px 15px;border:0;border-radius:4px;background:#0f2530e0;color:#fff;font-size:16px;font-weight:600;cursor:pointer}
.t3w :focus-visible{outline:3px solid #e79f38;outline-offset:2px}.t3w.full{position:fixed;inset:0;z-index:99;height:100dvh;max-height:none;min-height:0}.t3lock{overflow:hidden}
.t3x{margin:auto;border:0;padding:0;background:none;max-width:94vw;color:#fff}.t3x[open]{display:grid;gap:10px}.t3x::backdrop{background:#0b1c25e8}.t3x img{max-width:94vw;max-height:78dvh;object-fit:contain;margin:auto;display:block}
@media(max-width:820px){.t3w{grid-template-columns:minmax(0,1fr);grid-template-rows:min(58svh,470px) auto auto auto auto;min-height:0;font-size:17px}.t3v{grid-area:1/1}.t3z{grid-area:2/1;padding:10px 16px 2px;border:0}.t3g{grid-area:3/1;padding:12px 16px}.t3c{grid-area:4/1;padding:4px 18px 18px}.t3n{grid-area:5/1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;padding:0;background:#ffffff1f}.t3c strong{font-size:16px;margin-bottom:6px}.t3s h3{font-size:26px}.t3s p{margin-top:4px;font-size:17px;line-height:1.45}.t3b{margin-top:12px}.t3a{min-height:50px;padding:8px 18px}.t3n button{min-height:52px;padding:8px 6px 6px;font-size:16px;background:#0b1c25;white-space:normal;line-height:1.2}.t3n button[aria-selected=true]{background:#1d3947}.t3i{flex-wrap:wrap;overflow:visible}.t3l span{font-size:14px;padding:2px 7px 0}.t3t{top:10px;right:10px;gap:6px}.t3t button{padding:8px 11px;font-size:15px}.t3z .t3d{font-size:17px}.t3y{font-size:15px;min-height:38px;padding:4px 10px}}
.t3w.full{grid-template-rows:minmax(0,1fr) auto auto}.t3w.full .t3c{overflow-y:auto}@media(max-width:820px){.t3w.full{grid-template-rows:minmax(0,1fr) auto auto auto auto}.t3w.full .t3b,.t3w.full .t3n,.t3w.full .t3s p{display:none}.t3w.full .t3c{padding-bottom:14px}.t3w.full .t3c:has(.t3q) .t3b{display:block;max-height:26dvh;overflow-y:auto}}
@media(max-width:940px) and (orientation:landscape){.t3w.full{grid-template-columns:260px minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}.t3w.full .t3v{grid-area:1/2/3/3}.t3w.full .t3z{grid-area:2/2}.t3w.full .t3c{grid-area:1/1}.t3w.full .t3g{grid-area:2/1}}
.t3w.cmp:not(.full){min-height:0;grid-template-columns:minmax(0,1fr);grid-template-rows:min(56svh,460px) auto auto auto auto}.t3w.cmp:not(.full) .t3v{grid-area:1/1}.t3w.cmp:not(.full) .t3z{grid-area:2/1;border:0}.t3w.cmp:not(.full) .t3g{grid-area:3/1;padding:12px 18px}.t3w.cmp:not(.full) .t3c{grid-area:4/1;padding:4px 18px 18px}.t3w.cmp:not(.full) .t3n{grid-area:5/1}
.t3m{position:absolute;left:14px;top:14px;width:min(170px,30%);padding:7px;border-radius:6px;background:#fffffff0;z-index:2}.t3m[hidden]{display:none}.t3m svg{display:block;width:100%;height:auto;max-height:210px}.t3m .r{cursor:pointer}.t3m .r:hover{fill:#f6d9a6}
.t3q{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}.t3q button{min-height:42px;padding:7px 13px 5px;border:1px solid #ffffff4d;border-radius:4px;background:none;color:#fff;font-size:16px;cursor:pointer}.t3q button[aria-pressed=true]{background:#f4b860;border-color:#f4b860;color:#2a1a02;font-weight:600}
.n3g{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:22px 18px;font-family:Anek,sans-serif}.n3g button{display:grid;gap:9px;align-content:start;padding:0;border:0;background:none;text-align:left;cursor:zoom-in;font:600 17px/1.35 Anek,sans-serif;color:inherit;min-width:0}.n3g svg,.n3g img{display:block;width:100%;aspect-ratio:1190/842;object-fit:contain;background:#fff;box-shadow:0 0 0 1px #0f253026}.n3g button:hover svg,.n3g button:hover img{box-shadow:0 0 0 2px #005f2e}.n3b{margin-top:24px}.n3p{min-height:52px;padding:12px 22px;border:0;border-radius:4px;background:#005f2e;color:#fff;font:600 18px/1.3 Anek,sans-serif;cursor:pointer}.n3p:disabled{opacity:.6}
.n3d{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#0f2530;color:#fff;font:400 17px/1.4 Anek,sans-serif}.n3d[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}.n3d header,.n3d footer{display:flex;gap:8px;align-items:center;padding:10px 14px}.n3d header b{flex:1;font-size:19px}.n3d footer{justify-content:center;flex-wrap:wrap}.n3d footer .p{flex:none}.n3z{overflow:auto;background:#c9d3ce;overscroll-behavior:contain;display:grid;align-items:safe center;justify-items:safe center}.n3z svg,.n3z img{display:block;max-width:none;height:auto;background:#fff}
.n3g :focus-visible,.n3p:focus-visible,.n3d :focus-visible{outline:3px solid #e79f38;outline-offset:2px}
@media(max-width:820px){.t3m{left:8px;top:8px;width:96px;padding:5px}.t3q button{min-height:40px;font-size:15px;padding:6px 11px 4px}.n3g{grid-template-columns:1fr 1fr;gap:16px 12px}.n3g button{font-size:15px}.n3d footer .t3a{padding:8px 13px;min-height:46px}}

.t3x.vd{width:min(560px,94vw);padding:26px 24px 22px;border-radius:6px;background:#0f2530;font:400 18px/1.5 Anek,sans-serif}.vd h3{margin:0;font:400 28px/1.3 Tiro,serif}.vd p{margin:0;color:#dce7ea}.vd .ch{display:grid;grid-template-columns:1fr 1fr;gap:12px}.vd .ch button{display:grid;justify-items:center;gap:12px;padding:20px 10px 14px;border:2px solid #ffffff4d;border-radius:4px;background:none;color:#fff;font:600 18px/1.3 Anek,sans-serif;cursor:pointer}.vd .ch button:hover{border-color:#f4b860}.vd .ch i{display:block;border:3px solid #f4b860;border-radius:3px}.vd .ch small{font-weight:400;font-size:16px;color:#c6d6da}.vd video{width:100%;max-height:56dvh;background:#000;border-radius:4px}.vd .row{display:flex;flex-wrap:wrap;gap:10px}.vd a.t3a{display:grid;place-items:center;text-decoration:none}.t3pg{position:absolute;inset:auto 0 0 0;z-index:5;padding:16px 20px;background:#0f2530f2;display:grid;gap:10px}.t3pg i{display:block;height:8px;border-radius:4px;background:#ffffff33;overflow:hidden}.t3pg i i{height:100%;border-radius:0;background:#f4b860}.t3pg div{display:flex;justify-content:space-between;align-items:center;gap:12px}
.flm .t3c,.flm .t3g,.flm .t3n,.flm .t3z,.flm .t3t{pointer-events:none;opacity:.35}.flm .t3m{display:none}
`;function Fp(i,t=.5){let n=300/Math.max(i.naturalWidth||i.width,i.naturalHeight||i.height),s=Math.round((i.naturalWidth||i.width)*n),r=Math.round((i.naturalHeight||i.height)*n),a=document.createElement("canvas");a.width=s,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0});o.fillStyle="#fff",o.fillRect(0,0,s,r),o.imageSmoothingQuality="high",o.drawImage(i,0,0,s,r);let l=o.getImageData(0,0,s,r).data,h=new Uint8Array(s*r),c=new Float64Array(256);for(let N=0;N<h.length;N++)h[N]=l[N*4]*.3+l[N*4+1]*.59+l[N*4+2]*.11,c[h[N]]++;let d=0;for(let N=0;N<256;N++)d+=N*c[N];let u=0,f=0,_=-1,p=128;for(let N=0;N<256;N++){if(f+=c[N],!f)continue;let O=h.length-f;if(!O)break;u+=N*c[N];let B=f*O*(u/f-(d-u)/O)**2;B>_&&(_=B,p=N)}p=Math.min(215,p*(.62+t*.8));let m=new Uint8Array(s*r);for(let N=0;N<m.length;N++)m[N]=h[N]<p?1:0;let g=Math.round(9+(1-t)*10),M=new Uint8Array(s*r),E=(N,O)=>N>=0&&O>=0&&N<s&&O<r&&m[O*s+N];for(let N=0;N<r;N++)for(let O=0;O<s;){if(!m[N*s+O]){O++;continue}let B=O;for(;B<s&&m[N*s+B];)B++;if(B-O>=g)for(let Z=O;Z<B;Z++)(E(Z,N-1)||E(Z,N+1))&&(M[N*s+Z]=1);O=B}for(let N=0;N<s;N++)for(let O=0;O<r;){if(!m[O*s+N]){O++;continue}let B=O;for(;B<r&&m[B*s+N];)B++;if(B-O>=g)for(let Z=O;Z<B;Z++)(E(N-1,Z)||E(N+1,Z))&&(M[Z*s+N]=1);O=B}let T=new Int32Array(s*r),A=[];for(let N=0;N<M.length;N++)if(M[N]&&!T[N]){let O=[N],B=A.length+1;T[N]=B;let Z=0,mt=s,Rt=r,vt=0,ct=0;for(;O.length;){let Mt=O.pop(),Ct=Mt%s,At=(Mt-Ct)/s;Z++,mt=Math.min(mt,Ct),vt=Math.max(vt,Ct),Rt=Math.min(Rt,At),ct=Math.max(ct,At);for(let _t=-2;_t<=2;_t++)for(let Ft=-2;Ft<=2;Ft++){let ie=Ct+Ft,zt=At+_t,Kt=zt*s+ie;ie>=0&&zt>=0&&ie<s&&zt<r&&M[Kt]&&!T[Kt]&&(T[Kt]=B,O.push(Kt))}}A.push({n:B,c:Z,a:mt,b:Rt,e:vt,f:ct})}if(!A.length)return null;A.sort((N,O)=>(O.e-O.a)*(O.f-O.b)-(N.e-N.a)*(N.f-N.b));let v=A[0],x=v.a,y=v.b,I=v.e+1,P=v.f+1,U=I-x,V=P-y;if(U<50||V<50)return null;let k=new Set(A.filter(N=>N.c>=16&&N.a>=x-2&&N.e<=I+2&&N.b>=y-2&&N.f<=P+2).map(N=>N.n)),W=0;for(let N=0;N<M.length;N++)M[N]&&!k.has(T[N])?M[N]=0:W+=M[N];let X=W/(U*V);if(X<.015||X>.42)return null;let G=[];for(let N=y;N<P;N++)for(let O=x;O<I;O++){if(!M[N*s+O])continue;let B=1;for(;O+B<I&&M[N*s+O+B];)B++;let Z=1;for(;N+Z<P&&M[(N+Z)*s+O];)Z++;let mt=1,Rt=1;if(B>=Z)for(mt=B;N+Rt<P;Rt++){let vt=0;for(;vt<mt&&M[(N+Rt)*s+O+vt];)vt++;if(vt<mt)break}else for(Rt=Z;O+mt<I;mt++){let vt=0;for(;vt<Rt&&M[(N+vt)*s+O+mt];)vt++;if(vt<Rt)break}for(let vt=0;vt<Rt;vt++)for(let ct=0;ct<mt;ct++)M[(N+vt)*s+O+ct]=0;mt*Rt>=3&&G.push([O-x,N-y,mt,Rt])}return G.length<4?null:(G.sort((N,O)=>O[2]*O[3]-N[2]*N[3]),{walls:`${U},${V};`+G.slice(0,420).map(N=>N.join(",")).join(";"),crop:[x/s,y/r,U/s,V/r].map(N=>+N.toFixed(4)).join(","),n:G.length})}var Op=new Uint8Array(4097);for(let i=0;i<=4096;i++){let t=i/4096;Op[i]=Math.round(255*(t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055))}var Ms=i=>Op[i<=0?0:i>=1?4096:i*4096|0],ti=1024,Mc=class{constructor(){this.soft=!0,this.domElement=document.createElement("canvas"),this.g=this.domElement.getContext("2d"),this.b=document.createElement("canvas"),this.bg=this.b.getContext("2d"),this.shadowMap={needsUpdate:!0},this.pr=1,this.w=this.h=1,this.sz=new Float32Array(ti*ti),this.vp=new be,this.sv=new be,this.hi=0,this.tx=new WeakMap}setPixelRatio(t){this.pr=t}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e;let n=Math.min(this.pr,1.25);this.domElement.width=Math.round(t*n),this.domElement.height=Math.round(e*n)}dispose(){clearTimeout(this.hi),this.dead=1}forceContextLoss(){}render(t,e,n){clearTimeout(this.hi);let s=performance.now(),r=this.domElement.width,a=this.domElement.height,o=n?Math.min(1,Math.sqrt(11e5/(r*a))):Math.min(1,Math.sqrt((this.last>90?6e4:13e4)/(r*a)));this.draw(t,e,Math.max(8,Math.round(r*o)),Math.max(8,Math.round(a*o)),n),n||(this.last=performance.now()-s,this.hi=setTimeout(()=>this.dead||this.render(t,e,1),140)),this.g.imageSmoothingQuality="high",this.g.drawImage(this.b,0,0,r,a)}tex(t){let e=t.map,n=e?.image;if(!n||!(n.width||n.naturalWidth))return null;let s=e.version,r=this.tx.get(e);if(r&&r.v===s)return r;let a=Math.min(1024,n.naturalWidth||n.width),o=Math.round(a*(n.naturalHeight||n.height)/(n.naturalWidth||n.width)),l=document.createElement("canvas");l.width=a,l.height=o;let h=l.getContext("2d",{willReadFrequently:!0});h.drawImage(n,0,0,a,o);let c=[{w:a,h:o,d:h.getImageData(0,0,a,o).data}],d=e.wrapS===1e3;if(d)for(let f=a>>1,_=o>>1;f>=4;f>>=1,_>>=1){let p=document.createElement("canvas");p.width=f,p.height=_;let m=p.getContext("2d",{willReadFrequently:!0});m.imageSmoothingQuality="high",m.drawImage(l,0,0,f,_),c.push({w:f,h:_,d:m.getImageData(0,0,f,_).data})}let u={v:s,w:a,h:o,d:c[0].d,lv:c,rp:d,rx:e.repeat.x,ry:e.repeat.y,ox:e.offset.x,oy:e.offset.y};return this.tx.set(e,u),u}draw(t,e,n,s,r){(this.W!==n||this.H!==s)&&(this.W=this.b.width=n,this.H=this.b.height=s,this.z=new Float32Array(n*s),this.im=this.bg.createImageData(n,s),this.px=new Uint32Array(this.im.data.buffer)),t.updateMatrixWorld(),e.updateMatrixWorld(),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let{z:a,px:o}=this,l=t.userData,h=l.sun,c=new st().subVectors(h.position,h.target.position).normalize(),d=new ee(l.top),u=new ee(l.low),f=new st(0,0,-1).applyQuaternion(e.quaternion),_=Math.asin(f.y),p=Math.tan(e.fov*Math.PI/360);for(let P=0;P<s;P++){let U=Math.sin(_+Math.atan((1-2*P/s)*p)),V=Math.pow(Math.min(1,Math.max(0,U*1.27)),.6),k=4278190080|Ms(u.b+(d.b-u.b)*V)<<16|Ms(u.g+(d.g-u.g)*V)<<8|Ms(u.r+(d.r-u.r)*V);o.fill(k,P*n,P*n+n)}a.fill(0);let m=[],g=[];if(t.traverseVisible(P=>{P.isMesh&&P.material.side!==1&&(P.material.transparent?g:m).push(P)}),this.shadowMap.needsUpdate&&(r||!this.s1)){this.s1=1,this.shadowMap.needsUpdate=!1;let P=h.shadow.camera;P.position.copy(h.position),P.lookAt(h.target.position),P.updateMatrixWorld(),this.sv.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),this.sz.fill(-9);for(let U of m)U.castShadow&&this.shade(U)}let M=t.fog,E=l.hemi,T=E.color,A=E.groundColor,v=E.intensity*(l.night?.45:1)/Math.PI,x=h.intensity/Math.PI,y=l.night?.1:t.environmentIntensity*.5,I={L:c,hi:v,si:x,sk:T,gd:A,sc:h.color,env:y,top:d,low:u,F:M};for(let P of m)this.mesh(P,n,s,I,1,e);for(let P of g)this.mesh(P,n,s,I,P.material.opacity,e);this.bg.putImageData(this.im,0,0)}shade(t){let e=t.geometry.attributes.position,n=t.geometry.index.array,s=new be().multiplyMatrices(this.sv,t.matrixWorld).elements,r=e.count,a=e.array,o=new Float32Array(r),l=new Float32Array(r),h=new Float32Array(r),c=this.sz;for(let d=0;d<r;d++){let u=a[d*3],f=a[d*3+1],_=a[d*3+2];o[d]=(s[0]*u+s[4]*f+s[8]*_+s[12]+1)*ti/2,l[d]=(s[1]*u+s[5]*f+s[9]*_+s[13]+1)*ti/2,h[d]=-(s[2]*u+s[6]*f+s[10]*_+s[14])}for(let d=0;d<n.length;d+=3){let u=n[d],f=n[d+1],_=n[d+2],p=o[u],m=l[u],g=o[f],M=l[f],E=o[_],T=l[_],A=(g-p)*(T-m)-(E-p)*(M-m);if(A<=0)continue;let v=Math.max(0,Math.ceil(Math.min(p,g,E)-.5)),x=Math.min(ti-1,Math.floor(Math.max(p,g,E)-.5)),y=Math.max(0,Math.ceil(Math.min(m,M,T)-.5)),I=Math.min(ti-1,Math.floor(Math.max(m,M,T)-.5));for(let P=y;P<=I;P++)for(let U=v;U<=x;U++){let V=U+.5,k=P+.5,W=((g-V)*(T-k)-(E-V)*(M-k))/A,X=((E-V)*(m-k)-(p-V)*(T-k))/A,G=1-W-X;if(W<0||X<0||G<0)continue;let N=W*h[u]+X*h[f]+G*h[_],O=P*ti+U;N>c[O]&&(c[O]=N)}}}mesh(t,e,n,s,r,a){let o=t.isInstancedMesh?t.count:1,l=new be,h=new be,c=new ee;for(let d=0;d<o;d++)t.isInstancedMesh&&(t.getMatrixAt(d,l),h.multiplyMatrices(t.matrixWorld,l),t.getColorAt(d,c)),this.tri(t,t.isInstancedMesh?h:t.matrixWorld,t.isInstancedMesh?c:t.material.color,e,n,s,r,a)}tri(t,e,n,s,r,a,o,l){let h=t.geometry,c=h.attributes.position.array,d=h.attributes.normal.array,u=h.attributes.uv?.array,f=h.index.array,_=c.length/3,p=new be().multiplyMatrices(this.vp,e).elements,m=e.elements,g=new be().multiplyMatrices(this.sv,e).elements,M=t.material,E=M.isMeshBasicMaterial,T=this.tex(M),{z:A,px:v,sz:x}=this,{L:y,F:I}=a,P=M.emissive,U=M.emissiveIntensity||0,V=M.metalness||0,k=M.alphaTest>0,W=2*Math.tan(l.fov*Math.PI/360)/r,X=V>.6,G=this.vx?.length>=_*7?this.vx:this.vx=new Float32Array(_*7),N=M.side===2,O=t.receiveShadow&&!E;for(let Mt=0;Mt<_;Mt++){let Ct=c[Mt*3],At=c[Mt*3+1],_t=c[Mt*3+2],Ft=Mt*7;G[Ft]=p[0]*Ct+p[4]*At+p[8]*_t+p[12],G[Ft+1]=p[1]*Ct+p[5]*At+p[9]*_t+p[13],G[Ft+2]=p[3]*Ct+p[7]*At+p[11]*_t+p[15],G[Ft+3]=(g[0]*Ct+g[4]*At+g[8]*_t+g[12]+1)*ti/2,G[Ft+4]=(g[1]*Ct+g[5]*At+g[9]*_t+g[13]+1)*ti/2,G[Ft+5]=-(g[2]*Ct+g[6]*At+g[10]*_t+g[14])}let B=[],Z=l.near,mt=I.color.r,Rt=I.color.g,vt=I.color.b,ct=1/(I.far-I.near);for(let Mt=0;Mt<f.length;Mt+=3){let Ct=[f[Mt],f[Mt+1],f[Mt+2]],At=G[Ct[0]*7+2],_t=G[Ct[1]*7+2],Ft=G[Ct[2]*7+2];if(At<Z&&_t<Z&&Ft<Z)continue;if(At>=Z&&_t>=Z&&Ft>=Z){let D=Ct[0]*7,Q=Ct[1]*7,K=Ct[2]*7,ot=G[D]/At,ut=G[D+1]/At,it=G[Q]/_t,et=G[Q+1]/_t,gt=G[K]/Ft,Et=G[K+1]/Ft;if(ot>1&&it>1&&gt>1||ot<-1&&it<-1&&gt<-1||ut>1&&et>1&&Et>1||ut<-1&&et<-1&&Et<-1||!N&&(it-ot)*(Et-ut)-(gt-ot)*(et-ut)<=0)continue}B.length=0;let ie=D=>{let Q=D*7;return[G[Q],G[Q+1],G[Q+2],G[Q+3],G[Q+4],G[Q+5],T?u[D*2]:0,T?u[D*2+1]:0]},zt=Ct.map(ie);for(let D=0;D<3;D++){let Q=zt[D],K=zt[(D+1)%3];if(Q[2]>=Z&&B.push(Q),Q[2]>=Z!=K[2]>=Z){let ot=(Z-Q[2])/(K[2]-Q[2]);B.push(Q.map((ut,it)=>ut+(K[it]-ut)*ot))}}let Kt=Ct[0]*3,se=Ct[1]*3,Zt=Ct[2]*3,Re=d[Kt]+d[se]+d[Zt],ve=d[Kt+1]+d[se+1]+d[Zt+1],Le=d[Kt+2]+d[se+2]+d[Zt+2],jt=m[0]*Re+m[4]*ve+m[8]*Le,De=m[1]*Re+m[5]*ve+m[9]*Le,Ue=m[2]*Re+m[6]*ve+m[10]*Le,Je=Math.hypot(jt,De,Ue)||1;jt/=Je,De/=Je,Ue/=Je;let Fe=Math.max(0,jt*y.x+De*y.y+Ue*y.z),tn=De*.5+.5,b=n.r,H=n.g,tt=n.b,j,z,dt,lt=0,ht=0,S=0;if(E)j=b,z=H,dt=tt;else{let D=X?.55:1,Q=a.env*(.55+.45*tn),K=a.hi;j=b*D*((a.gd.r+(a.sk.r-a.gd.r)*tn)*K+Q),z=H*D*((a.gd.g+(a.sk.g-a.gd.g)*tn)*K+Q),dt=tt*D*((a.gd.b+(a.sk.b-a.gd.b)*tn)*K+Q),X&&(j+=a.low.r*b*.35,z+=a.low.g*H*.35,dt+=a.low.b*tt*.35);let ot=a.si*Fe*D;lt=b*ot*a.sc.r,ht=H*ot*a.sc.g,S=tt*ot*a.sc.b,U&&(j+=P.r*U,z+=P.g*U,dt+=P.b*U)}let w=.0016+.004*(1-Fe);for(let D=1;D+1<B.length;D++){let Q=B[0],K=B[D],ot=B[D+1],ut=1/Q[2],it=(Q[0]*ut+1)*s/2,et=(1-Q[1]*ut)*r/2,gt=1/K[2],Et=(K[0]*gt+1)*s/2,F=(1-K[1]*gt)*r/2,rt=1/ot[2],pt=(ot[0]*rt+1)*s/2,St=(1-ot[1]*rt)*r/2,Pt=(Et-it)*(St-et)-(pt-it)*(F-et);if(Pt>0){if(!N)continue;[K,ot]=[ot,K],[gt,rt]=[rt,gt],[Et,pt]=[pt,Et],[F,St]=[St,F],Pt=-Pt}if(Pt>-.01)continue;let Dt=Math.max(0,Math.ceil(Math.min(et,F,St)-.5)),ne=Math.min(r-1,Math.floor(Math.max(et,F,St)-.5)),xt=Math.max(0,Math.ceil(Math.min(it,Et,pt)-.5)),fe=Math.min(s-1,Math.floor(Math.max(it,Et,pt)-.5)),$t=1/Pt,Ot=(F-St)*$t,xe=(St-et)*$t;for(let Ie=Dt;Ie<=ne;Ie++){let ke=Ie+.5,Ni=xt+.5,Rn=((Et-Ni)*(St-ke)-(pt-Ni)*(F-ke))*$t,In=((pt-Ni)*(et-ke)-(it-Ni)*(St-ke))*$t,ei=Ie*s+xt;for(let fr=xt;fr<=fe;fr++,ei++,Rn+=Ot,In+=xe){let Yn=1-Rn-In;if(Rn<0||In<0||Yn<0)continue;let Ai=Rn*ut+In*gt+Yn*rt;if(Ai<=A[ei])continue;let re=1/Ai,Zn=Rn*ut*re,Pn=In*gt*re,Bn=Yn*rt*re,ni=j,zn=z,pi=dt;if(Fe>0&&!E){let $e=1;if(O){let Vn=Zn*Q[3]+Pn*K[3]+Bn*ot[3],Nn=Zn*Q[4]+Pn*K[4]+Bn*ot[4];if(Vn>1&&Nn>1&&Vn<ti-2&&Nn<ti-2){let Gn=Zn*Q[5]+Pn*K[5]+Bn*ot[5]+w,ii=(Nn|0)*ti+(Vn|0);$e=((Gn>=x[ii])+(Gn>=x[ii+1])+(Gn>=x[ii+ti])+(Gn>=x[ii+ti+1]))/4}}ni+=lt*$e,zn+=ht*$e,pi+=S*$e}if(T){let $e=Zn*Q[6]+Pn*K[6]+Bn*ot[6],Vn=Zn*Q[7]+Pn*K[7]+Bn*ot[7];$e=$e*T.rx+T.ox,Vn=1-(Vn*T.ry+T.oy);let Nn=T;T.rp&&($e-=Math.floor($e),Vn-=Math.floor(Vn),Nn=T.lv[Math.min(T.lv.length-1,Math.max(0,Math.round(Math.log2(re*T.rx*T.w*W))))|0]);let Gn=(Math.min(Nn.h-1,Math.max(0,Vn*Nn.h|0))*Nn.w+Math.min(Nn.w-1,Math.max(0,$e*Nn.w|0)))*4,ii=Nn.d;if(k&&ii[Gn+3]<110)continue;let ls=R=>(R/=255,R*R*(.3+.7*R)+R*.02);ni*=ls(ii[Gn]),zn*=ls(ii[Gn+1]),pi*=ls(ii[Gn+2])}if(re>I.near){let $e=Math.min(1,(re-I.near)*ct);ni+=(mt-ni)*$e,zn+=(Rt-zn)*$e,pi+=(vt-pi)*$e}if(o<1){let $e=v[ei];v[ei]=4278190080|Ms(pi)*o+($e>>16&255)*(1-o)<<16|Ms(zn)*o+($e>>8&255)*(1-o)<<8|Ms(ni)*o+($e&255)*(1-o)}else A[ei]=Ai,v[ei]=4278190080|Ms(pi)<<16|Ms(zn)<<8|Ms(ni)}}}}}};var _u="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",bc=class{constructor(t,e){this.rn=t,this.N=e,this.n=0;let n=t.getContext();this.ok=!!n.getExtension("EXT_color_buffer_float")||!!n.getExtension("EXT_color_buffer_half_float");let s=!!n.getExtension("EXT_color_buffer_float")&&!!n.getExtension("EXT_float_blend");this.cam=new Ks(-1,1,1,-1,0,1),this.q=new We(new li(2,2)),this.q.frustumCulled=!1,this.sc=new Js,this.sc.add(this.q);let r={type:Xn,magFilter:hn,minFilter:hn};this.live=new xn(4,4,{...r,samples:4}),this.one=new xn(4,4,r),this.one.depthTexture=new Li(4,4,hi),this.one.depthTexture.minFilter=this.one.depthTexture.magFilter=He,this.sum=new xn(4,4,{...r,type:s?$n:Xn,magFilter:He,minFilter:He,depthBuffer:!1}),this.add=new jn({transparent:!0,blending:Os,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:null},a:{value:1},P:{value:new be},I:{value:new be},r:{value:.8},s:{value:0},k:{value:.8}},vertexShader:_u,fragmentShader:`varying vec2 u;uniform sampler2D t,d;uniform float a,r,s,k;uniform mat4 P,I;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 V(vec2 q){float z=texture2D(d,q).r;vec4 p=I*vec4(vec3(q,z)*2.-1.,1.);return p.xyz/p.w;}
void main(){vec4 c=texture2D(t,u);float z=texture2D(d,u).r;float o=0.;if(z<.99999){vec3 p=V(u);vec2 e=1./vec2(textureSize(d,0));vec3 l=V(u-vec2(e.x,0.)),R=V(u+vec2(e.x,0.)),b=V(u-vec2(0.,e.y)),T=V(u+vec2(0.,e.y));vec3 dx=abs(l.z-p.z)<abs(R.z-p.z)?p-l:R-p,dy=abs(b.z-p.z)<abs(T.z-p.z)?p-b:T-p;vec3 n=normalize(cross(dx,dy));
for(int i=0;i<5;i++){float f=float(i)+s*5.;float x=h(u*913.+f*.137),y=h(u*571.+f*.291+3.),w=h(u*337.+f*.417+7.);float th=6.28318*x,ph=acos(2.*y-1.);vec3 q=vec3(sin(ph)*cos(th),sin(ph)*sin(th),cos(ph));q=normalize(q+n*1.02);float L=r*(.05+w*w);vec3 S=p+n*.012*max(1.,-p.z*.05)+q*L;vec4 g=P*vec4(S,1.);vec2 v=g.xy/g.w*.5+.5;if(v.x<0.||v.y<0.||v.x>1.||v.y>1.)continue;float D=V(v).z;if(D>S.z+.004*-p.z*.12+.004&&D-S.z<r*1.3)o+=1.;}}
float A=1.-k*o/5.;gl_FragColor=vec4(min(c.rgb,vec3(24.))*A,a);}`}),this.out=new jn({blending:Zi,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},v:{value:.16},b:{value:0},q:{value:null},x:{value:new de(1,1)}},vertexShader:_u,fragmentShader:`varying vec2 u;uniform sampler2D t,q;uniform float v,b;uniform vec2 x;void main(){vec3 c=texture2D(t,u).rgb;if(b>0.)c+=min(texture2D(q,u).rgb,vec3(1.6))*b;float g=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(g),c,1.0);c*=1.05;c=mix(c,c*c*(3.-2.*min(c,vec3(1.))),.18*step(max(c.r,max(c.g,c.b)),1.));vec2 q=u-.5;c*=1.-v*smoothstep(.25,.95,dot(q,q)*2.);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}glow(t){if(!this.out.uniforms.b.value)return;let e={type:Xn,magFilter:hn,minFilter:hn,depthBuffer:!1},n=Math.max(8,Math.round(this.w/5)),s=Math.max(8,Math.round(this.h/5));this.g1||(this.g1=new xn(n,s,e),this.g2=new xn(n,s,e),this.blur=new jn({blending:Zi,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new de},m:{value:0}},vertexShader:_u,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 d;uniform float m;void main(){vec3 c=vec3(0.);if(m>.5){for(int i=0;i<4;i++)for(int j=0;j<4;j++)c+=min(max(texture2D(t,u+(vec2(float(i),float(j))-1.5)*d).rgb-.7,0.),vec3(3.));c/=16.;}else{float s=0.;for(int i=-6;i<=6;i++){float f=float(i),w=exp(-f*f/14.);c+=texture2D(t,u+d*f).rgb*w;s+=w;}c/=s;}gl_FragColor=vec4(c,1.);}"})),(this.g1.width!==n||this.g1.height!==s)&&(this.g1.setSize(n,s),this.g2.setSize(n,s));let r=this.blur.uniforms,a=(o,l,h,c,d)=>{r.t.value=o,r.d.value.set(l,h),r.m.value=c,this.pass(this.blur,d)};a(t,1.25/this.w,1.25/this.h,1,this.g1),a(this.g1.texture,1/n,0,0,this.g2),a(this.g2.texture,0,1/s,0,this.g1),a(this.g1.texture,2.2/n,0,0,this.g2),a(this.g2.texture,0,2.2/s,0,this.g1),this.out.uniforms.q.value=this.g1.texture}size(t,e){for(let n of[this.live,this.one,this.sum])n.setSize(t,e);this.w=t,this.h=e,this.n=0,this.out.uniforms.x.value.set(t,e)}pass(t,e,n=!0){let{rn:s}=this,r=s.autoClear,a=s.shadowMap.needsUpdate;s.shadowMap.needsUpdate=!1,this.q.material=t,s.autoClear=n,s.setRenderTarget(e),s.render(this.sc,this.cam),s.autoClear=r,s.shadowMap.needsUpdate=a}move(t,e){let{rn:n}=this;this.n=0,n.setRenderTarget(this.live),n.clear(),n.render(t,e),this.glow(this.live.texture),this.out.uniforms.t.value=this.live.texture,this.pass(this.out,null)}step(t,e,n,s){if(!this.ok||this.n>=this.N)return!1;let{rn:r}=this,a=this.n,o=this.add.uniforms,l=(h,c)=>{let d=1,u=0;for(;h;)d/=c,u+=d*(h%c),h=Math.floor(h/c);return u};return n(a,this.N,l),e.setViewOffset(this.w,this.h,l(a+1,2)-.5,l(a+1,3)-.5,this.w,this.h),r.shadowMap.needsUpdate=!0,r.setRenderTarget(this.one),r.clear(),r.render(t,e),o.t.value=this.one.texture,o.d.value=this.one.depthTexture,o.P.value.copy(e.projectionMatrix),o.I.value.copy(e.projectionMatrixInverse),o.a.value=1/(a+1),o.s.value=a,o.r.value=s,e.clearViewOffset(),this.pass(this.add,this.sum,!1),this.n++,this.n<this.N}show(){this.glow(this.sum.texture),this.out.uniforms.t.value=this.sum.texture,this.pass(this.out,null)}dispose(){this.g1?.dispose(),this.g2?.dispose(),this.blur?.dispose();for(let t of[this.live,this.one,this.sum])t.depthTexture?.dispose(),t.dispose();this.add.dispose(),this.out.dispose(),this.q.geometry.dispose()}};var Ru=(i,t,e)=>{if(!t.has(i))throw TypeError("Cannot "+e)},J=(i,t,e)=>(Ru(i,t,"read from private field"),e?e.call(i):t.get(i)),Se=(i,t,e)=>{if(t.has(i))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(i):t.set(i,e)},En=(i,t,e,n)=>(Ru(i,t,"write to private field"),n?n.call(i,e):t.set(i,e),e),c1=(i,t,e,n)=>({set _(s){En(i,t,s,e)},get _(){return J(i,t,n)}}),Ce=(i,t,e)=>(Ru(i,t,"access private method"),e),Pe=new Uint8Array(8),os=new DataView(Pe.buffer),yn=i=>[(i%256+256)%256],Ne=i=>(os.setUint16(0,i,!1),[Pe[0],Pe[1]]),h1=i=>(os.setInt16(0,i,!1),[Pe[0],Pe[1]]),Bp=i=>(os.setUint32(0,i,!1),[Pe[1],Pe[2],Pe[3]]),Wt=i=>(os.setUint32(0,i,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),u1=i=>(os.setInt32(0,i,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),dr=i=>(os.setUint32(0,Math.floor(i/2**32),!1),os.setUint32(4,i,!1),[Pe[0],Pe[1],Pe[2],Pe[3],Pe[4],Pe[5],Pe[6],Pe[7]]),Iu=i=>(os.setInt16(0,2**8*i,!1),[Pe[0],Pe[1]]),rs=i=>(os.setInt32(0,2**16*i,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),vu=i=>(os.setInt32(0,2**30*i,!1),[Pe[0],Pe[1],Pe[2],Pe[3]]),Ti=(i,t=!1)=>{let e=Array(i.length).fill(null).map((n,s)=>i.charCodeAt(s));return t&&e.push(0),e},Cc=i=>i&&i[i.length-1],Pu=i=>{let t;for(let e of i)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},as=(i,t,e=!0)=>{let n=i*t;return e?Math.round(n):n},zp=i=>{let t=i*(Math.PI/180),e=Math.cos(t),n=Math.sin(t);return[e,n,0,-n,e,0,0,0,1]},Vp=zp(0),Gp=i=>[rs(i[0]),rs(i[1]),vu(i[2]),rs(i[3]),rs(i[4]),vu(i[5]),rs(i[6]),rs(i[7]),vu(i[8])],no=i=>!i||typeof i!="object"?i:Array.isArray(i)?i.map(no):Object.fromEntries(Object.entries(i).map(([t,e])=>[t,no(e)])),sa=i=>i>=0&&i<2**32,un=(i,t,e)=>({type:i,contents:t&&new Uint8Array(t.flat(10)),children:e}),Ze=(i,t,e,n,s)=>un(i,[yn(t),Bp(e),n??[]],s),d1=i=>{let t=512;return i.fragmented?un("ftyp",[Ti("iso5"),Wt(t),Ti("iso5"),Ti("iso6"),Ti("mp41")]):un("ftyp",[Ti("isom"),Wt(t),Ti("isom"),i.holdsAvc?Ti("avc1"):[],Ti("mp41")])},yu=i=>({type:"mdat",largeSize:i}),f1=i=>({type:"free",size:i}),wc=(i,t,e=!1)=>un("moov",null,[p1(t,i),...i.map(n=>m1(n,t)),e?X1(i):null]),p1=(i,t)=>{let e=as(Math.max(0,...t.filter(a=>a.samples.length>0).map(a=>{let o=Pu(a.samples);return o.presentationTimestamp+o.duration})),wu),n=Math.max(...t.map(a=>a.id))+1,s=!sa(i)||!sa(e),r=s?dr:Wt;return Ze("mvhd",+s,0,[r(i),r(i),Wt(wu),r(e),rs(1),Iu(1),Array(10).fill(0),Gp(Vp),Array(24).fill(0),Wt(n)])},m1=(i,t)=>un("trak",null,[g1(i,t),x1(i,t)]),g1=(i,t)=>{let e=Pu(i.samples),n=as(e?e.presentationTimestamp+e.duration:0,wu),s=!sa(t)||!sa(n),r=s?dr:Wt,a;return i.info.type==="video"?a=typeof i.info.rotation=="number"?zp(i.info.rotation):i.info.rotation:a=Vp,Ze("tkhd",+s,3,[r(t),r(t),Wt(i.id),Wt(0),r(n),Array(8).fill(0),Ne(0),Ne(0),Iu(i.info.type==="audio"?1:0),Ne(0),Gp(a),rs(i.info.type==="video"?i.info.width:0),rs(i.info.type==="video"?i.info.height:0)])},x1=(i,t)=>un("mdia",null,[_1(i,t),v1(i.info.type==="video"?"vide":"soun"),y1(i)]),_1=(i,t)=>{let e=Pu(i.samples),n=as(e?e.presentationTimestamp+e.duration:0,i.timescale),s=!sa(t)||!sa(n),r=s?dr:Wt;return Ze("mdhd",+s,0,[r(t),r(t),Wt(i.timescale),r(n),Ne(21956),Ne(0)])},v1=i=>Ze("hdlr",0,0,[Ti("mhlr"),Ti(i),Wt(0),Wt(0),Wt(0),Ti("mp4-muxer-hdlr",!0)]),y1=i=>un("minf",null,[i.info.type==="video"?M1():b1(),w1(),A1(i)]),M1=()=>Ze("vmhd",0,1,[Ne(0),Ne(0),Ne(0),Ne(0)]),b1=()=>Ze("smhd",0,0,[Ne(0),Ne(0)]),w1=()=>un("dinf",null,[S1()]),S1=()=>Ze("dref",0,0,[Wt(1)],[T1()]),T1=()=>Ze("url ",0,1),A1=i=>{let t=i.compositionTimeOffsetTable.length>1||i.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return un("stbl",null,[E1(i),z1(i),V1(i),G1(i),H1(i),W1(i),t?$1(i):null])},E1=i=>Ze("stsd",0,0,[Wt(1)],[i.info.type==="video"?C1(ny[i.info.codec],i):O1(sy[i.info.codec],i)]),C1=(i,t)=>un(i,[Array(6).fill(0),Ne(1),Ne(0),Ne(0),Array(12).fill(0),Ne(t.info.width),Ne(t.info.height),Wt(4718592),Wt(4718592),Wt(0),Ne(1),Array(32).fill(0),Ne(24),h1(65535)],[iy[t.info.codec](t),t.info.decoderConfig.colorSpace?L1(t):null]),R1={bt709:1,bt470bg:5,smpte170m:6},I1={bt709:1,smpte170m:6,"iec61966-2-1":13},P1={rgb:0,bt709:1,bt470bg:5,smpte170m:6},L1=i=>un("colr",[Ti("nclx"),Ne(R1[i.info.decoderConfig.colorSpace.primaries]),Ne(I1[i.info.decoderConfig.colorSpace.transfer]),Ne(P1[i.info.decoderConfig.colorSpace.matrix]),yn((i.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),D1=i=>i.info.decoderConfig&&un("avcC",[...new Uint8Array(i.info.decoderConfig.description)]),N1=i=>i.info.decoderConfig&&un("hvcC",[...new Uint8Array(i.info.decoderConfig.description)]),U1=i=>{if(!i.info.decoderConfig)return null;let t=i.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),n=Number(e[1]),s=Number(e[2]),o=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return Ze("vpcC",1,0,[yn(n),yn(s),yn(o),yn(2),yn(2),yn(2),Ne(0)])},F1=()=>{let e=(1<<7)+1;return un("av1C",[e,0,0,0])},O1=(i,t)=>un(i,[Array(6).fill(0),Ne(1),Ne(0),Ne(0),Wt(0),Ne(t.info.numberOfChannels),Ne(16),Ne(0),Ne(0),rs(t.info.sampleRate)],[ry[t.info.codec](t)]),k1=i=>{let t=new Uint8Array(i.info.decoderConfig.description);return Ze("esds",0,0,[Wt(58753152),yn(32+t.byteLength),Ne(1),yn(0),Wt(75530368),yn(18+t.byteLength),yn(64),yn(21),Bp(0),Wt(130071),Wt(130071),Wt(92307584),yn(t.byteLength),...t,Wt(109084800),yn(1),yn(2)])},B1=i=>{let t=3840,e=0,n=i.info.decoderConfig?.description;if(n){if(n.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(n)?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(n);t=s.getUint16(10,!0),e=s.getInt16(14,!0)}return un("dOps",[yn(0),yn(i.info.numberOfChannels),Ne(t),Wt(i.info.sampleRate),Iu(e),yn(0)])},z1=i=>Ze("stts",0,0,[Wt(i.timeToSampleTable.length),i.timeToSampleTable.map(t=>[Wt(t.sampleCount),Wt(t.sampleDelta)])]),V1=i=>{if(i.samples.every(e=>e.type==="key"))return null;let t=[...i.samples.entries()].filter(([,e])=>e.type==="key");return Ze("stss",0,0,[Wt(t.length),t.map(([e])=>Wt(e+1))])},G1=i=>Ze("stsc",0,0,[Wt(i.compactlyCodedChunkTable.length),i.compactlyCodedChunkTable.map(t=>[Wt(t.firstChunk),Wt(t.samplesPerChunk),Wt(1)])]),H1=i=>Ze("stsz",0,0,[Wt(0),Wt(i.samples.length),i.samples.map(t=>Wt(t.size))]),W1=i=>i.finalizedChunks.length>0&&Cc(i.finalizedChunks).offset>=2**32?Ze("co64",0,0,[Wt(i.finalizedChunks.length),i.finalizedChunks.map(t=>dr(t.offset))]):Ze("stco",0,0,[Wt(i.finalizedChunks.length),i.finalizedChunks.map(t=>Wt(t.offset))]),$1=i=>Ze("ctts",0,0,[Wt(i.compositionTimeOffsetTable.length),i.compositionTimeOffsetTable.map(t=>[Wt(t.sampleCount),Wt(t.sampleCompositionTimeOffset)])]),X1=i=>un("mvex",null,i.map(q1)),q1=i=>Ze("trex",0,0,[Wt(i.id),Wt(1),Wt(0),Wt(0),Wt(0)]),kp=(i,t)=>un("moof",null,[Y1(i),...t.map(Z1)]),Y1=i=>Ze("mfhd",0,0,[Wt(i)]),Hp=i=>{let t=0,e=0,n=0,s=0,r=i.type==="delta";return e|=+r,r?t|=1:t|=2,t<<24|e<<16|n<<8|s},Z1=i=>un("traf",null,[J1(i),K1(i),j1(i)]),J1=i=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=i.currentChunk.samples[1]??i.currentChunk.samples[0],n={duration:e.timescaleUnitsToNextSample,size:e.size,flags:Hp(e)};return Ze("tfhd",0,t,[Wt(i.id),Wt(n.duration),Wt(n.size),Wt(n.flags)])},K1=i=>Ze("tfdt",1,0,[dr(as(i.currentChunk.startTimestamp,i.timescale))]),j1=i=>{let t=i.currentChunk.samples.map(p=>p.timescaleUnitsToNextSample),e=i.currentChunk.samples.map(p=>p.size),n=i.currentChunk.samples.map(Hp),s=i.currentChunk.samples.map(p=>as(p.presentationTimestamp-p.decodeTimestamp,i.timescale)),r=new Set(t),a=new Set(e),o=new Set(n),l=new Set(s),h=o.size===2&&n[0]!==n[1],c=r.size>1,d=a.size>1,u=!h&&o.size>1,f=l.size>1||[...l].some(p=>p!==0),_=0;return _|=1,_|=4*+h,_|=256*+c,_|=512*+d,_|=1024*+u,_|=2048*+f,Ze("trun",1,_,[Wt(i.currentChunk.samples.length),Wt(i.currentChunk.offset-i.currentChunk.moofOffset||0),h?Wt(n[0]):[],i.currentChunk.samples.map((p,m)=>[c?Wt(t[m]):[],d?Wt(e[m]):[],u?Wt(n[m]):[],f?u1(s[m]):[]])])},Q1=i=>un("mfra",null,[...i.map(ty),ey()]),ty=(i,t)=>Ze("tfra",1,0,[Wt(i.id),Wt(63),Wt(i.finalizedChunks.length),i.finalizedChunks.map(n=>[dr(as(n.startTimestamp,i.timescale)),dr(n.moofOffset),Wt(t+1),Wt(1),Wt(1)])]),ey=()=>Ze("mfro",0,0,[Wt(0)]),ny={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},iy={avc:D1,hevc:N1,vp9:U1,av1:F1},sy={aac:"mp4a",opus:"Opus"},ry={aac:k1,opus:B1};var Nc=class{},Lu=class extends Nc{constructor(){super(...arguments),this.buffer=null}},Wp=class extends Nc{constructor(i){if(super(),this.options=i,typeof i!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(i.onData){if(typeof i.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(i.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(i.chunked!==void 0&&typeof i.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(i.chunkSize!==void 0&&(!Number.isInteger(i.chunkSize)||i.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},ay=class extends Nc{constructor(i,t){if(super(),this.stream=i,this.options=t,!(i instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},or,ea,$p=class{constructor(){this.pos=0,Se(this,or,new Uint8Array(8)),Se(this,ea,new DataView(J(this,or).buffer)),this.offsets=new WeakMap}seek(i){this.pos=i}writeU32(i){J(this,ea).setUint32(0,i,!1),this.write(J(this,or).subarray(0,4))}writeU64(i){J(this,ea).setUint32(0,Math.floor(i/2**32),!1),J(this,ea).setUint32(4,i,!1),this.write(J(this,or).subarray(0,8))}writeAscii(i){for(let t=0;t<i.length;t++)J(this,ea).setUint8(t%8,i.charCodeAt(t)),t%8===7&&this.write(J(this,or));i.length%8!==0&&this.write(J(this,or).subarray(0,i.length%8))}writeBox(i){if(this.offsets.set(i,this.pos),i.contents&&!i.children)this.writeBoxHeader(i,i.size??i.contents.byteLength+8),this.write(i.contents);else{let t=this.pos;if(this.writeBoxHeader(i,0),i.contents&&this.write(i.contents),i.children)for(let s of i.children)s&&this.writeBox(s);let e=this.pos,n=i.size??e-t;this.seek(t),this.writeBoxHeader(i,n),this.seek(e)}}writeBoxHeader(i,t){this.writeU32(i.largeSize?1:t),this.writeAscii(i.type),i.largeSize&&this.writeU64(t)}measureBoxHeader(i){return 8+(i.largeSize?8:0)}patchBox(i){let t=this.pos;this.seek(this.offsets.get(i)),this.writeBox(i),this.seek(t)}measureBox(i){if(i.contents&&!i.children)return this.measureBoxHeader(i)+i.contents.byteLength;{let t=this.measureBoxHeader(i);if(i.contents&&(t+=i.contents.byteLength),i.children)for(let e of i.children)e&&(t+=this.measureBox(e));return t}}};or=new WeakMap;ea=new WeakMap;var Sc,ur,oo,to,Tc,Mu,oy=class extends $p{constructor(i){super(),Se(this,Tc),Se(this,Sc,void 0),Se(this,ur,new ArrayBuffer(2**16)),Se(this,oo,new Uint8Array(J(this,ur))),Se(this,to,0),En(this,Sc,i)}write(i){Ce(this,Tc,Mu).call(this,this.pos+i.byteLength),J(this,oo).set(i,this.pos),this.pos+=i.byteLength,En(this,to,Math.max(J(this,to),this.pos))}finalize(){Ce(this,Tc,Mu).call(this,this.pos),J(this,Sc).buffer=J(this,ur).slice(0,Math.max(J(this,to),this.pos))}};Sc=new WeakMap;ur=new WeakMap;oo=new WeakMap;to=new WeakMap;Tc=new WeakSet;Mu=function(i){let t=J(this,ur).byteLength;for(;t<i;)t*=2;if(t===J(this,ur).byteLength)return;let e=new ArrayBuffer(t),n=new Uint8Array(e);n.set(J(this,oo),0),En(this,ur,e),En(this,oo,n)};var ly=2**24,cy=2,io,lr,eo,ws,fi,Rc,bu,Du,Xp,Nu,qp,so,Ic,Uu=class extends $p{constructor(i){super(),Se(this,Rc),Se(this,Du),Se(this,Nu),Se(this,so),Se(this,io,void 0),Se(this,lr,[]),Se(this,eo,void 0),Se(this,ws,void 0),Se(this,fi,[]),En(this,io,i),En(this,eo,i.options?.chunked??!1),En(this,ws,i.options?.chunkSize??ly)}write(i){J(this,lr).push({data:i.slice(),start:this.pos}),this.pos+=i.byteLength}flush(){if(J(this,lr).length===0)return;let i=[],t=[...J(this,lr)].sort((e,n)=>e.start-n.start);i.push({start:t[0].start,size:t[0].data.byteLength});for(let e=1;e<t.length;e++){let n=i[i.length-1],s=t[e];s.start<=n.start+n.size?n.size=Math.max(n.size,s.start+s.data.byteLength-n.start):i.push({start:s.start,size:s.data.byteLength})}for(let e of i){e.data=new Uint8Array(e.size);for(let n of J(this,lr))e.start<=n.start&&n.start<e.start+e.size&&e.data.set(n.data,n.start-e.start);J(this,eo)?(Ce(this,Rc,bu).call(this,e.data,e.start),Ce(this,so,Ic).call(this)):J(this,io).options.onData?.(e.data,e.start)}J(this,lr).length=0}finalize(){J(this,eo)&&Ce(this,so,Ic).call(this,!0)}};io=new WeakMap;lr=new WeakMap;eo=new WeakMap;ws=new WeakMap;fi=new WeakMap;Rc=new WeakSet;bu=function(i,t){let e=J(this,fi).findIndex(o=>o.start<=t&&t<o.start+J(this,ws));e===-1&&(e=Ce(this,Nu,qp).call(this,t));let n=J(this,fi)[e],s=t-n.start,r=i.subarray(0,Math.min(J(this,ws)-s,i.byteLength));n.data.set(r,s);let a={start:s,end:s+r.byteLength};if(Ce(this,Du,Xp).call(this,n,a),n.written[0].start===0&&n.written[0].end===J(this,ws)&&(n.shouldFlush=!0),J(this,fi).length>cy){for(let o=0;o<J(this,fi).length-1;o++)J(this,fi)[o].shouldFlush=!0;Ce(this,so,Ic).call(this)}r.byteLength<i.byteLength&&Ce(this,Rc,bu).call(this,i.subarray(r.byteLength),t+r.byteLength)};Du=new WeakSet;Xp=function(i,t){let e=0,n=i.written.length-1,s=-1;for(;e<=n;){let r=Math.floor(e+(n-e+1)/2);i.written[r].start<=t.start?(e=r+1,s=r):n=r-1}for(i.written.splice(s+1,0,t),(s===-1||i.written[s].end<t.start)&&s++;s<i.written.length-1&&i.written[s].end>=i.written[s+1].start;)i.written[s].end=Math.max(i.written[s].end,i.written[s+1].end),i.written.splice(s+1,1)};Nu=new WeakSet;qp=function(i){let e={start:Math.floor(i/J(this,ws))*J(this,ws),data:new Uint8Array(J(this,ws)),written:[],shouldFlush:!1};return J(this,fi).push(e),J(this,fi).sort((n,s)=>n.start-s.start),J(this,fi).indexOf(e)};so=new WeakSet;Ic=function(i=!1){for(let t=0;t<J(this,fi).length;t++){let e=J(this,fi)[t];if(!(!e.shouldFlush&&!i)){for(let n of e.written)J(this,io).options.onData?.(e.data.subarray(n.start,n.end),e.start+n.start);J(this,fi).splice(t--,1)}}};var hy=class extends Uu{constructor(i){super(new Wp({onData:(t,e)=>i.stream.write({type:"write",data:t,position:e}),chunked:!0,chunkSize:i.options?.chunkSize}))}},wu=1e3,uy=["avc","hevc","vp9","av1"],dy=["aac","opus"],fy=2082844800,py=["strict","offset","cross-track-offset"],te,ue,Pc,di,Dn,An,na,ia,Fu,cr,hr,ro,Su,Yp,Tu,Zp,Ou,Jp,Au,Kp,ku,jp,Ac,Eu,ss,bs,Bu,Qp,ao,Lc,Dc,zu,ra,lo,Ec,Cu,tm=class{constructor(i){if(Se(this,Su),Se(this,Tu),Se(this,Ou),Se(this,Au),Se(this,ku),Se(this,Ac),Se(this,ss),Se(this,Bu),Se(this,ao),Se(this,Dc),Se(this,ra),Se(this,Ec),Se(this,te,void 0),Se(this,ue,void 0),Se(this,Pc,void 0),Se(this,di,void 0),Se(this,Dn,null),Se(this,An,null),Se(this,na,Math.floor(Date.now()/1e3)+fy),Se(this,ia,[]),Se(this,Fu,1),Se(this,cr,[]),Se(this,hr,[]),Se(this,ro,!1),Ce(this,Su,Yp).call(this,i),i.video=no(i.video),i.audio=no(i.audio),i.fastStart=no(i.fastStart),this.target=i.target,En(this,te,{firstTimestampBehavior:"strict",...i}),i.target instanceof Lu)En(this,ue,new oy(i.target));else if(i.target instanceof Wp)En(this,ue,new Uu(i.target));else if(i.target instanceof ay)En(this,ue,new hy(i.target));else throw new Error(`Invalid target: ${i.target}`);Ce(this,Au,Kp).call(this),Ce(this,Tu,Zp).call(this)}addVideoChunk(i,t,e,n){if(!(i instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(n!==void 0&&!Number.isFinite(n))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(i.byteLength);i.copyTo(s),this.addVideoChunkRaw(s,i.type,e??i.timestamp,i.duration,t,n)}addVideoChunkRaw(i,t,e,n,s,r){if(!(i instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(Ce(this,Ec,Cu).call(this),!J(this,te).video)throw new Error("No video track declared.");if(typeof J(this,te).fastStart=="object"&&J(this,Dn).samples.length===J(this,te).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${J(this,te).fastStart.expectedVideoChunks}).`);let a=Ce(this,Ac,Eu).call(this,J(this,Dn),i,t,e,n,s,r);if(J(this,te).fastStart==="fragmented"&&J(this,An)){for(;J(this,hr).length>0&&J(this,hr)[0].decodeTimestamp<=a.decodeTimestamp;){let o=J(this,hr).shift();Ce(this,ss,bs).call(this,J(this,An),o)}a.decodeTimestamp<=J(this,An).lastDecodeTimestamp?Ce(this,ss,bs).call(this,J(this,Dn),a):J(this,cr).push(a)}else Ce(this,ss,bs).call(this,J(this,Dn),a)}addAudioChunk(i,t,e){if(!(i instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let n=new Uint8Array(i.byteLength);i.copyTo(n),this.addAudioChunkRaw(n,i.type,e??i.timestamp,i.duration,t)}addAudioChunkRaw(i,t,e,n,s){if(!(i instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(Ce(this,Ec,Cu).call(this),!J(this,te).audio)throw new Error("No audio track declared.");if(typeof J(this,te).fastStart=="object"&&J(this,An).samples.length===J(this,te).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${J(this,te).fastStart.expectedAudioChunks}).`);let r=Ce(this,Ac,Eu).call(this,J(this,An),i,t,e,n,s);if(J(this,te).fastStart==="fragmented"&&J(this,Dn)){for(;J(this,cr).length>0&&J(this,cr)[0].decodeTimestamp<=r.decodeTimestamp;){let a=J(this,cr).shift();Ce(this,ss,bs).call(this,J(this,Dn),a)}r.decodeTimestamp<=J(this,Dn).lastDecodeTimestamp?Ce(this,ss,bs).call(this,J(this,An),r):J(this,hr).push(r)}else Ce(this,ss,bs).call(this,J(this,An),r)}finalize(){if(J(this,ro))throw new Error("Cannot finalize a muxer more than once.");if(J(this,te).fastStart==="fragmented"){for(let t of J(this,cr))Ce(this,ss,bs).call(this,J(this,Dn),t);for(let t of J(this,hr))Ce(this,ss,bs).call(this,J(this,An),t);Ce(this,Dc,zu).call(this,!1)}else J(this,Dn)&&Ce(this,ao,Lc).call(this,J(this,Dn)),J(this,An)&&Ce(this,ao,Lc).call(this,J(this,An));let i=[J(this,Dn),J(this,An)].filter(Boolean);if(J(this,te).fastStart==="in-memory"){let t;for(let n=0;n<2;n++){let s=wc(i,J(this,na)),r=J(this,ue).measureBox(s);t=J(this,ue).measureBox(J(this,di));let a=J(this,ue).pos+r+t;for(let o of J(this,ia)){o.offset=a;for(let{data:l}of o.samples)a+=l.byteLength,t+=l.byteLength}if(a<2**32)break;t>=2**32&&(J(this,di).largeSize=!0)}let e=wc(i,J(this,na));J(this,ue).writeBox(e),J(this,di).size=t,J(this,ue).writeBox(J(this,di));for(let n of J(this,ia))for(let s of n.samples)J(this,ue).write(s.data),s.data=null}else if(J(this,te).fastStart==="fragmented"){let t=J(this,ue).pos,e=Q1(i);J(this,ue).writeBox(e);let n=J(this,ue).pos-t;J(this,ue).seek(J(this,ue).pos-4),J(this,ue).writeU32(n)}else{let t=J(this,ue).offsets.get(J(this,di)),e=J(this,ue).pos-t;J(this,di).size=e,J(this,di).largeSize=e>=2**32,J(this,ue).patchBox(J(this,di));let n=wc(i,J(this,na));if(typeof J(this,te).fastStart=="object"){J(this,ue).seek(J(this,Pc)),J(this,ue).writeBox(n);let s=t-J(this,ue).pos;J(this,ue).writeBox(f1(s))}else J(this,ue).writeBox(n)}Ce(this,ra,lo).call(this),J(this,ue).finalize(),En(this,ro,!0)}};te=new WeakMap;ue=new WeakMap;Pc=new WeakMap;di=new WeakMap;Dn=new WeakMap;An=new WeakMap;na=new WeakMap;ia=new WeakMap;Fu=new WeakMap;cr=new WeakMap;hr=new WeakMap;ro=new WeakMap;Su=new WeakSet;Yp=function(i){if(typeof i!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(i.target instanceof Nc))throw new TypeError("The target must be provided and an instance of Target.");if(i.video){if(!uy.includes(i.video.codec))throw new TypeError(`Unsupported video codec: ${i.video.codec}`);if(!Number.isInteger(i.video.width)||i.video.width<=0)throw new TypeError(`Invalid video width: ${i.video.width}. Must be a positive integer.`);if(!Number.isInteger(i.video.height)||i.video.height<=0)throw new TypeError(`Invalid video height: ${i.video.height}. Must be a positive integer.`);let t=i.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(i.video.frameRate!==void 0&&(!Number.isInteger(i.video.frameRate)||i.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${i.video.frameRate}. Must be a positive integer.`)}if(i.audio){if(!dy.includes(i.audio.codec))throw new TypeError(`Unsupported audio codec: ${i.audio.codec}`);if(!Number.isInteger(i.audio.numberOfChannels)||i.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${i.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(i.audio.sampleRate)||i.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${i.audio.sampleRate}. Must be a positive integer.`)}if(i.firstTimestampBehavior&&!py.includes(i.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${i.firstTimestampBehavior}`);if(typeof i.fastStart=="object"){if(i.video){if(i.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(i.fastStart.expectedVideoChunks)||i.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(i.audio){if(i.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(i.fastStart.expectedAudioChunks)||i.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(i.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(i.minFragmentDuration!==void 0&&(!Number.isFinite(i.minFragmentDuration)||i.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Tu=new WeakSet;Zp=function(){if(J(this,ue).writeBox(d1({holdsAvc:J(this,te).video?.codec==="avc",fragmented:J(this,te).fastStart==="fragmented"})),En(this,Pc,J(this,ue).pos),J(this,te).fastStart==="in-memory")En(this,di,yu(!1));else if(J(this,te).fastStart!=="fragmented"){if(typeof J(this,te).fastStart=="object"){let i=Ce(this,Ou,Jp).call(this);J(this,ue).seek(J(this,ue).pos+i)}En(this,di,yu(!0)),J(this,ue).writeBox(J(this,di))}Ce(this,ra,lo).call(this)};Ou=new WeakSet;Jp=function(){if(typeof J(this,te).fastStart!="object")return;let i=0,t=[J(this,te).fastStart.expectedVideoChunks,J(this,te).fastStart.expectedAudioChunks];for(let e of t)e&&(i+=8*Math.ceil(2/3*e),i+=4*e,i+=12*Math.ceil(2/3*e),i+=4*e,i+=8*e);return i+=4096,i};Au=new WeakSet;Kp=function(){if(J(this,te).video&&En(this,Dn,{id:1,info:{type:"video",codec:J(this,te).video.codec,width:J(this,te).video.width,height:J(this,te).video.height,rotation:J(this,te).video.rotation??0,decoderConfig:null},timescale:J(this,te).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),J(this,te).audio&&(En(this,An,{id:J(this,te).video?2:1,info:{type:"audio",codec:J(this,te).audio.codec,numberOfChannels:J(this,te).audio.numberOfChannels,sampleRate:J(this,te).audio.sampleRate,decoderConfig:null},timescale:J(this,te).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),J(this,te).audio.codec==="aac")){let i=Ce(this,ku,jp).call(this,2,J(this,te).audio.sampleRate,J(this,te).audio.numberOfChannels);J(this,An).info.decoderConfig={codec:J(this,te).audio.codec,description:i,numberOfChannels:J(this,te).audio.numberOfChannels,sampleRate:J(this,te).audio.sampleRate}}};ku=new WeakSet;jp=function(i,t,e){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),r=e,a="";a+=i.toString(2).padStart(5,"0"),a+=s.toString(2).padStart(4,"0"),s===15&&(a+=t.toString(2).padStart(24,"0")),a+=r.toString(2).padStart(4,"0");let o=Math.ceil(a.length/8)*8;a=a.padEnd(o,"0");let l=new Uint8Array(a.length/8);for(let h=0;h<a.length;h+=8)l[h/8]=parseInt(a.slice(h,h+8),2);return l};Ac=new WeakSet;Eu=function(i,t,e,n,s,r,a){let o=n/1e6,l=(n-(a??0))/1e6,h=s/1e6,c=Ce(this,Bu,Qp).call(this,o,l,i);return o=c.presentationTimestamp,l=c.decodeTimestamp,r?.decoderConfig&&(i.info.decoderConfig===null?i.info.decoderConfig=r.decoderConfig:Object.assign(i.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:o,decodeTimestamp:l,duration:h,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:as(h,i.timescale)}};ss=new WeakSet;bs=function(i,t){J(this,te).fastStart!=="fragmented"&&i.samples.push(t);let e=as(t.presentationTimestamp-t.decodeTimestamp,i.timescale);if(i.lastTimescaleUnits!==null){let s=as(t.decodeTimestamp,i.timescale,!1),r=Math.round(s-i.lastTimescaleUnits);if(i.lastTimescaleUnits+=r,i.lastSample.timescaleUnitsToNextSample=r,J(this,te).fastStart!=="fragmented"){let a=Cc(i.timeToSampleTable);a.sampleCount===1?(a.sampleDelta=r,a.sampleCount++):a.sampleDelta===r?a.sampleCount++:(a.sampleCount--,i.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let o=Cc(i.compositionTimeOffsetTable);o.sampleCompositionTimeOffset===e?o.sampleCount++:i.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else i.lastTimescaleUnits=0,J(this,te).fastStart!=="fragmented"&&(i.timeToSampleTable.push({sampleCount:1,sampleDelta:as(t.duration,i.timescale)}),i.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));i.lastSample=t;let n=!1;if(!i.currentChunk)n=!0;else{let s=t.presentationTimestamp-i.currentChunk.startTimestamp;if(J(this,te).fastStart==="fragmented"){let r=J(this,Dn)??J(this,An),a=J(this,te).minFragmentDuration??1;i===r&&t.type==="key"&&s>=a&&(n=!0,Ce(this,Dc,zu).call(this))}else n=s>=.5}n&&(i.currentChunk&&Ce(this,ao,Lc).call(this,i),i.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),i.currentChunk.samples.push(t)};Bu=new WeakSet;Qp=function(i,t,e){let n=J(this,te).firstTimestampBehavior==="strict",s=e.lastDecodeTimestamp===-1;if(n&&s&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(J(this,te).firstTimestampBehavior==="offset"||J(this,te).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let a;J(this,te).firstTimestampBehavior==="offset"?a=e.firstDecodeTimestamp:a=Math.min(J(this,Dn)?.firstDecodeTimestamp??1/0,J(this,An)?.firstDecodeTimestamp??1/0),t-=a,i-=a}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:i,decodeTimestamp:t}};ao=new WeakSet;Lc=function(i){if(J(this,te).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(i.currentChunk){if(i.finalizedChunks.push(i.currentChunk),J(this,ia).push(i.currentChunk),(i.compactlyCodedChunkTable.length===0||Cc(i.compactlyCodedChunkTable).samplesPerChunk!==i.currentChunk.samples.length)&&i.compactlyCodedChunkTable.push({firstChunk:i.finalizedChunks.length,samplesPerChunk:i.currentChunk.samples.length}),J(this,te).fastStart==="in-memory"){i.currentChunk.offset=0;return}i.currentChunk.offset=J(this,ue).pos;for(let t of i.currentChunk.samples)J(this,ue).write(t.data),t.data=null;Ce(this,ra,lo).call(this)}};Dc=new WeakSet;zu=function(i=!0){if(J(this,te).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[J(this,Dn),J(this,An)].filter(o=>o&&o.currentChunk);if(t.length===0)return;let e=c1(this,Fu)._++;if(e===1){let o=wc(t,J(this,na),!0);J(this,ue).writeBox(o)}let n=J(this,ue).pos,s=kp(e,t);J(this,ue).writeBox(s);{let o=yu(!1),l=0;for(let c of t)for(let d of c.currentChunk.samples)l+=d.size;let h=J(this,ue).measureBox(o)+l;h>=2**32&&(o.largeSize=!0,h=J(this,ue).measureBox(o)+l),o.size=h,J(this,ue).writeBox(o)}for(let o of t){o.currentChunk.offset=J(this,ue).pos,o.currentChunk.moofOffset=n;for(let l of o.currentChunk.samples)J(this,ue).write(l.data),l.data=null}let r=J(this,ue).pos;J(this,ue).seek(J(this,ue).offsets.get(s));let a=kp(e,t);J(this,ue).writeBox(a),J(this,ue).seek(r);for(let o of t)o.finalizedChunks.push(o.currentChunk),J(this,ia).push(o.currentChunk),o.currentChunk=null;i&&Ce(this,ra,lo).call(this)};ra=new WeakSet;lo=function(){J(this,ue)instanceof Uu&&J(this,ue).flush()};Ec=new WeakSet;Cu=function(){if(J(this,ro))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Vs=+window.__t3fps||30,my=i=>i*i*(3-2*i),an=(i,t,e)=>i+(t-i)*e,em=()=>new Promise(i=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),i()},t.port2.postMessage(0)});async function nm(i,t){if(!window.VideoEncoder||!window.VideoFrame)return null;for(let e of["avc1.640028","avc1.4d0028","avc1.42e028","avc1.42001f"]){let n={codec:e,width:i,height:t,bitrate:i*t*4.6,framerate:Vs,avc:{format:"avc"}};try{if((await VideoEncoder.isConfigSupported(n)).supported)return n}catch{}}return null}function gy(i,t){let{T:e,s:n,d:s,dec:r,num:a,bn:o,money:l,ar:h,nm:c,steps:d,rooms:u,balcony:f,END:_}=i,p=A=>d.includes(A),m=[],g=a(n.size)+e(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft"),M=n.rooms.filter(A=>/bed|master/.test(A.t)).length,E=s.cost?.share;m.push([4.6,A=>({step:"done",a:an(-16,14,A),p:an(9,5,A),r:an(1.12,.98,A),hour:9.5}),c,[h,e(`\u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${o(n.floors)} \u09A4\u09B2\u09BE`,`Ground + ${n.floors} floors`)].filter(Boolean).join(", "),1]),m.push([3.6,A=>({step:"land",a:an(-12,16,A),p:an(44,34,A),r:an(1.12,.95,A)}),e("\u09AF\u09C7 \u099C\u09AE\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7","The land"),r(n.katha)+e(" \u0995\u09BE\u09A0\u09BE"," katha")+(s.road?e(`, \u09B8\u09BE\u09AE\u09A8\u09C7 ${r(+s.road)} \u09AB\u09C1\u099F \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`, ${s.road} ft road in front`):"")]),m.push([6.4,A=>({step:"rise",a:an(-10,46,A),p:an(20,10,A),r:an(1.08,1,A),day:_*Math.min(1,A*1.06)}),e("\u09A7\u09BE\u09AA\u09C7 \u09A7\u09BE\u09AA\u09C7 \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u0989\u09A0\u09AC\u09C7","How it goes up"),""]),m.push([3.8,A=>({step:"flat",a:an(-14,22,A),p:an(58,44,A),r:an(1.1,.96,A)*(t?1.3:1)}),e(`\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC ${o(n.units)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`${n.units} flats on each floor`),g+e(`, ${o(M)} \u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0`,`, ${M} bedrooms`)]);let T={living:e("\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0","Living room"),master:e("\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u09AC\u09C7\u09A1","Master bedroom"),dining:e("\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0","Dining"),kitchen:e("\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0","Kitchen")};return u.slice(0,2).forEach((A,v)=>m.push([4.2,x=>({step:"walk",room:A,yaw:an(v%2?26:-30,v%2?-26:26,x),pitch:-7,go:an(0,.35,x)}),T[n.rooms[A].t],""])),f&&m.push([2.6,A=>({step:"walk",room:f,yaw:an(-30,26,A),pitch:-9}),e("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE \u09A5\u09C7\u0995\u09C7","From the balcony"),""]),m.push([3.6,A=>({step:"roof",a:an(-22,20,A),p:an(46,32,A),r:an(1.1,.92,A)}),e("\u099B\u09BE\u09A6","The roof"),e("\u09B8\u09AC\u09BE\u09B0 \u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Shared by every owner")]),m.push([6.2,A=>({step:"done",a:an(26,-8,A),p:an(3,6,A),r:an(.94,1.1,A),hour:an(15.5,19.4,Math.min(1,A*1.25))}),c,[E&&e("\u098F\u0995\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","One flat ")+l(E),i.phone&&e("\u0995\u09B2 \u0995\u09B0\u09C1\u09A8 ","Call ")+o(i.phone)].filter(Boolean).join("  "),2]),m}function im(i){let{el:t,T:e,wrap:n,cv:s,sf:r}=i,a=(...h)=>{let c=t("dialog",{c:"t3x vd"},...h);return c.addEventListener("close",()=>c.remove()),n.append(c),c.showModal(),c},o=e("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close");if(r||!window.VideoEncoder){let h=a(t("h3",{},e("\u098F\u0996\u09BE\u09A8\u09C7 \u09AD\u09BF\u09A1\u09BF\u0993 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB \u09AF\u09BE\u099A\u09CD\u099B\u09C7 \u09A8\u09BE","Video is not available here")),t("p",{},e("Chrome-\u098F\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09B8\u0982\u09B8\u09CD\u0995\u09B0\u09A3\u09C7, \u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0 \u09AC\u09BE \u09AD\u09BE\u09B2\u09CB \u09AB\u09CB\u09A8 \u09A5\u09C7\u0995\u09C7 \u0996\u09C1\u09B2\u09C7 \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09AA\u09C1\u09A8\u0964","Open this page in an up-to-date Chrome on a computer or a newer phone.")),t("div",{c:"row"},t("button",{type:"button",c:"t3a p",onclick:()=>h.close()},o)));return}let l=a(t("h3",{},e("\u09AD\u09BF\u09A1\u09BF\u0993 \u09AC\u09BE\u09A8\u09BE\u09A8","Make a video")),t("p",{},e("\u099C\u09AE\u09BF \u09A5\u09C7\u0995\u09C7 \u099B\u09BE\u09A6, \u0998\u09B0\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0 \u0986\u09B0 \u09B0\u09BE\u09A4\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09EA\u09E6 \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7\u09B0 \u09AD\u09BF\u09A1\u09BF\u0993\u0964","About 40 seconds: the land, the build, the rooms, the roof and the evening.")),t("div",{c:"ch"},t("button",{type:"button",onclick:()=>{l.close(),Vu(i,1)}},t("i",{style:"width:44px;height:78px"}),t("span",{},e("\u0996\u09BE\u09A1\u09BC\u09BE","Portrait")),t("small",{},e("\u09B0\u09BF\u09B2\u09B8, \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u099F\u09BE\u09B8","Reels, status"))),t("button",{type:"button",onclick:()=>{l.close(),Vu(i,0)}},t("i",{style:"width:104px;height:58px;margin:10px 0"}),t("span",{},e("\u0986\u09A1\u09BC\u09BE\u0986\u09A1\u09BC\u09BF","Landscape")),t("small",{},e("\u09AB\u09C7\u09B8\u09AC\u09C1\u0995, \u0987\u0989\u099F\u09BF\u0989\u09AC","Facebook, YouTube")))),t("div",{c:"row"},t("button",{type:"button",c:"t3a",onclick:()=>l.close()},e("\u09A5\u09BE\u0995","Cancel"))))}async function Vu(i,t){let{el:e,T:n,wrap:s,cv:r,bn:a}=i,o=gy(i,t),l=o.reduce((E,T)=>E+T[0],0),h=Math.round(l*Vs),c=!1,d=null,u=null,f=null,_=e("i"),p=e("b"),m=e("div",{c:"t3pg","aria-live":"off"},e("div",{},e("span",{},n("\u09AD\u09BF\u09A1\u09BF\u0993 \u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7, \u09AA\u09BE\u09A4\u09BE \u0996\u09CB\u09B2\u09BE \u09B0\u09BE\u0996\u09C1\u09A8","Making the video, keep this page open")),p),e("i",{},_),e("div",{},e("span"),e("button",{type:"button",c:"t3a",onclick:()=>{c=!0}},n("\u09AC\u09BE\u09A4\u09BF\u09B2","Cancel")))),g=r.parentNode;g.append(m),s.classList.add("flm"),g.scrollIntoView({block:"nearest"});let M=()=>r.isConnected;try{f=await navigator.wakeLock?.request("screen")}catch{}try{let[E,T]=t?[720,1280]:[1280,720];i.open(E,T),await em();let A=r.getContext("webgl2"),v=new Uint8Array(4),x=()=>A.readPixels(0,0,1,1,A.RGBA,A.UNSIGNED_BYTE,v);i.frame(o[0][1](0),6),x();let y=performance.now();i.frame(o[0][1](.5),6),x();let I=(performance.now()-y)/6,P=75e3/h,U=Math.floor(P/I),V=0;U>=22&&await nm(E*1.5,T*1.5)&&(E*=1.5,T*=1.5,I*=2.25,U=Math.floor(P/I),i.close(),i.open(E,T),V=1),U=Math.max(1,Math.min(14,U)),U<4&&(U=I*4*h<2e5?4:1);let k=await nm(E,T);if(!k)throw"codec";let W=new tm({target:new Lu,video:{codec:"avc",width:E,height:T,frameRate:Vs},fastStart:"in-memory"});d=new VideoEncoder({output:(At,_t)=>W.addVideoChunk(At,_t),error:At=>{u=At}}),d.configure(k);let X=document.createElement("canvas");X.width=E,X.height=T;let G=X.getContext("2d"),N=document.createElement("canvas");N.width=E,N.height=T;let O=N.getContext("2d"),B=Math.min(E,T)/720,Z=await new Promise(At=>{let _t=new Image;_t.onload=()=>At(_t),_t.onerror=()=>At(null),_t.src=i.logo});await Promise.all([document.fonts.load("60px Tiro",i.nm),document.fonts.load("600 30px Anek","\u0995\u09B2 01")]).catch(()=>{});let mt=(At,_t)=>{let Ft=At.split(" "),ie=[""];for(let zt of Ft){let Kt=(ie[ie.length-1]+" "+zt).trim();G.measureText(Kt).width>_t&&ie[ie.length-1]?ie.push(zt):ie[ie.length-1]=Kt}return ie},Rt=(At,_t,Ft,ie,zt)=>{G.save(),G.globalAlpha=ie;let Kt=44*B,se=G.createLinearGradient(0,T*(Ft?.5:.66),0,T);se.addColorStop(0,"rgba(8,22,30,0)"),se.addColorStop(1,"rgba(8,22,30,.86)"),G.fillStyle=se,G.fillRect(0,T*.4,E,T*.6),G.textBaseline="alphabetic",G.shadowColor="rgba(0,0,0,.45)",G.shadowBlur=10*B;let Zt=(Ft?62:46)*B,Re=(Ft?32:29)*B;G.font=`600 ${Re}px Anek, sans-serif`;let ve=_t?mt(_t.replace(/  /g," "),E-Kt*2):[],Le=T-Kt-(t?40*B:0);G.fillStyle=Ft===2?"#f4b860":"#fff";for(let jt of[...ve].reverse())G.fillText(jt,Kt,Le),Le-=Re*1.35;G.font=`${Zt}px Tiro, serif`,G.fillStyle="#fff",ve.length&&(Le-=Re*.2);for(let jt of mt(At,E-Kt*2).reverse())G.fillText(jt,Kt,Le),Le-=Zt*1.22;if(Z&&Ft){let jt=(zt?104:84)*B;G.shadowBlur=0,G.drawImage(Z,Kt,Le-jt+Zt*.2,jt,jt)}G.restore()},vt=0,ct=0,Mt=performance.now();for(let At=0;At<o.length;At++){let[_t,Ft,ie,zt,Kt]=o[At],se=Math.round(_t*Vs);for(let Zt=0;Zt<se;Zt++){if(c||u||!M())throw u||"quit";i.frame(Ft(Kt===2?my(Zt/(se-1)):Zt/(se-1)),U),G.globalAlpha=1,G.drawImage(r,0,0,E,T);let Re=Zt/Vs,ve=(se-Zt)/Vs,Le=Math.min(1,Math.max(0,(Re-.25)*2.4))*(At===o.length-1?1:Math.min(1,ve*3));Rt(ie,zt,Kt,Le,At===o.length-1),At&&Re<.5&&(G.globalAlpha=1-Re/.5,G.drawImage(N,0,0)),!At&&Re<.5&&(G.globalAlpha=1-Re/.5,G.fillStyle="#0f2530",G.fillRect(0,0,E,T)),G.globalAlpha=1,Zt===se-1&&O.drawImage(X,0,0);let jt=new VideoFrame(X,{timestamp:Math.round(vt*1e6/Vs),duration:Math.round(1e6/Vs)});if(d.encode(jt,{keyFrame:vt%60===0}),jt.close(),vt++,performance.now()-ct>250){ct=performance.now();let De=vt/h,Ue=(ct-Mt)/vt*(h-vt)/1e3;_.style.width=De*100+"%",p.textContent=a(Math.round(De*100))+"%"+(vt>40?n(`, \u0986\u09B0 ${a(Math.max(1,Math.round(Ue)))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1`,`, ${Math.max(1,Math.round(Ue))} s left`):"")}for(await em();d.encodeQueueSize>6;)await new Promise(De=>setTimeout(De,8))}}if(await d.flush(),u)throw u;W.finalize();let Ct=new Blob([W.target.buffer],{type:"video/mp4"});xy(i,Ct)}catch(E){if(E!=="quit"){console.error(E);let T=e("dialog",{c:"t3x vd"},e("h3",{},n("\u09AD\u09BF\u09A1\u09BF\u0993 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB \u0997\u09C7\u09B2 \u09A8\u09BE","The video could not be made")),e("p",{},n("\u0985\u09A8\u09CD\u09AF \u0985\u09CD\u09AF\u09BE\u09AA \u0993 \u099F\u09CD\u09AF\u09BE\u09AC \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C7 \u0986\u09AC\u09BE\u09B0 \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C1\u09A8, \u09AC\u09BE \u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u0995\u09B0\u09C1\u09A8\u0964","Close other apps and tabs and try again, or use a computer.")),e("button",{type:"button",c:"t3a p",onclick:()=>T.close()},n("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close")));T.addEventListener("close",()=>T.remove()),M()&&(s.append(T),T.showModal())}}finally{try{d?.state!=="closed"&&d?.close()}catch{}f?.release?.().catch?.(()=>{}),m.remove(),s.classList.remove("flm"),M()&&i.close()}}function xy(i,t){let{el:e,T:n,wrap:s,d:r,bn:a}=i,o=URL.createObjectURL(t),l="VPD-"+((r.nameEn||"").replace(/[^\w]+/g,"-").replace(/^-|-$/g,"")||"project")+".mp4",h=new File([t],l,{type:"video/mp4"}),c=!!navigator.canShare?.({files:[h]})&&matchMedia("(pointer:coarse)").matches,d=e("dialog",{c:"t3x vd"},e("h3",{},n("\u09AD\u09BF\u09A1\u09BF\u0993 \u09A4\u09C8\u09B0\u09BF","Your video is ready")),e("video",{src:o,controls:!0,playsInline:!0,muted:!0,autoplay:!0,loop:!0}),e("div",{c:"row"},e("a",{c:"t3a p",href:o,download:l},n(`\u09A8\u09BE\u09AE\u09BE\u09A8 (${a(Math.max(1,Math.round(t.size/1e6)))} MB)`,`Download (${Math.max(1,Math.round(t.size/1e6))} MB)`)),c&&e("button",{type:"button",c:"t3a",onclick:()=>navigator.share({files:[h],title:i.nm}).catch(()=>{})},n("\u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8","Share")),e("button",{type:"button",c:"t3a",onclick:()=>d.close()},n("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close"))),e("p",{},n("\u09AD\u09BF\u09A1\u09BF\u0993\u09A4\u09C7 \u09B6\u09AC\u09CD\u09A6 \u09A8\u09C7\u0987\u0964 \u09AB\u09C7\u09B8\u09AC\u09C1\u0995\u09C7 \u09A6\u09C7\u0993\u09AF\u09BC\u09BE\u09B0 \u09B8\u09AE\u09AF\u09BC \u0997\u09BE\u09A8 \u09AF\u09CB\u0997 \u0995\u09B0\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u09A8\u0964","The video has no sound. You can add music when you post it.")));d.addEventListener("close",()=>{d.remove(),setTimeout(()=>URL.revokeObjectURL(o),6e4)}),s.append(d),d.showModal(),window.__film=t}var sm="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Cn=(i,t,e)=>Math.min(e,Math.max(t,i)),dn=Math.PI/180,Gs=matchMedia("(prefers-reduced-motion:reduce)").matches,Ut=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)t[s]!=null&&(s.startsWith("on")?n.addEventListener(s.slice(2),t[s]):s==="c"?n.className=t[s]:s in n&&s!=="list"?n[s]=t[s]:n.setAttribute(s,t[s]));return n.append(...e.flat(9).filter(s=>s!=null&&s!==!1&&s!=="")),n},_y=()=>{try{return!!document.createElement("canvas").getContext("2d")}catch{return!1}},vy=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},yy=i=>{if(vy())try{return new dc(i)}catch{}return new Mc};function My(i,t,e={}){let n=e.lang==="en",s=(C,L)=>n?L:C,r=C=>n?String(C):String(C).replace(/\d/g,L=>sm[L]),a=C=>r(Math.round(C).toLocaleString("en-IN")),o=C=>r(Math.round(C*100)/100),l=C=>s(a(C)+" \u099F\u09BE\u0995\u09BE","Tk "+a(C)),h=C=>C>=1e7?s(o(C/1e7)+" \u0995\u09CB\u099F\u09BF \u099F\u09BE\u0995\u09BE","Tk "+o(C/1e7)+" crore"):C>=1e5?s(o(C/1e5)+" \u09B2\u09BE\u0996 \u099F\u09BE\u0995\u09BE","Tk "+o(C/1e5)+" lakh"):l(C);document.getElementById("t3css")||document.head.append(Ut("style",{id:"t3css",textContent:xu}));let c=jr(t),d=s(t.nameBn,t.nameEn||t.nameBn)||s("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),u=s(t.areaBn,t.areaEn||t.areaBn)||"",[,f,_]=sr.col[t.col]||sr.col.white,p=bp(f,t.col==="white"||!t.col?"#8b847b":_,Qe(c,1),c.fh),m=innerWidth<820,g=yy({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),M=!!g.soft,E=g.domElement;g.setPixelRatio(Math.min(devicePixelRatio||1,m?1.75:1.5)),g.shadowMap.enabled=!0,g.shadowMap.type=js,g.shadowMap.autoUpdate=!1,g.toneMapping=za;let T=M?null:new bc(g,m?40:64);g.info&&(g.info.autoReset=!0);let A=new Js,v=new Wn(34,1,.3,400),x=new Oa("#dcebf5","#8c8468",1.1),y=new Vr("#fff",3);A.fog=new ba("#dfe9ee",70,170),A.add(x,y,y.target),y.castShadow=!0,y.shadow.mapSize.set(m?1024:2048,m?1024:2048),y.shadow.bias=-6e-4,y.shadow.normalBias=.05,A.userData.sun=y,A.userData.hemi=x;let I=new Vr("#dcebf5",0);M||(I.castShadow=!0,I.shadow.mapSize.set(m?768:1024,m?768:1024),I.shadow.bias=-8e-4,I.shadow.normalBias=.07,A.add(I,I.target));let P=new Br(190,24,24),U=new We(P,new Xi({vertexColors:!0,side:bn,fog:!1,depthWrite:!1}));P.setAttribute("color",new oi(new Float32Array(P.attributes.position.count*3),3)),A.add(U);let V=new We(new Br(180,48,16,0,Math.PI*2,0,Math.PI/2),new Xi({map:yp(),transparent:!0,side:bn,fog:!1,depthWrite:!1}));V.renderOrder=-1,M||A.add(V);let k=(C,L)=>{A.userData.top=C,A.userData.low=L;let $=P.attributes.position,ft=P.attributes.color,It=new ee,wt=new ee(C),bt=new ee(L);for(let Ht=0;Ht<$.count;Ht++)It.copy(bt).lerp(wt,Math.pow(Cn($.getY(Ht)/150,0,1),.6)),ft.setXYZ(Ht,It.r,It.g,It.b);ft.needsUpdate=!0},W=M?{dispose(){}}:new qr(g),X=(...C)=>{if(M)return null;let L=xp(...C),$=W.fromEquirectangular(L).texture;return L.dispose(),$},G=X("#5f97cf",["#b9d3e6","#f3f1ea"],"#8f8c7d"),N=X("#0b1a28",["#1d2f40","#3a4650"],"#141d22",1);for(let C of["glass","glass2","nw","nw2","pool","steel","silver","counter","solar"])M||(p[C].envMap=G,p[C].envMapIntensity=1);let O=["glass","glass2","nw","nw2","pool","steel","silver","counter","solar"],B={},Z=(C,L)=>(B[C]=L,A.add(L),L),mt=Z("b",new Mn);mt.position.z=c.bz;let Rt=Sp(p,c,t);for(let C in Rt)Z(C,Rt[C]);let vt=new Xi({map:vp(),transparent:!0,blending:Ba,depthWrite:!1,opacity:0,fog:!1});if(!M){let C=new li(12,12);for(let[L,$]of Rt.lamps){let ft=new We(C,vt);ft.rotation.x=-Math.PI/2,ft.position.set(L,.2,$),B.front.add(ft)}}let ct=B.front.children.filter(C=>C.material===vt),Mt=Tp(p,c,t);mt.add(Mt.pile,Mt.base);let Ct=[],At=[];for(let C=0;C<=c.floors+1;C++)Ct[C]=Ap(p,c,C),mt.add(Ct[C]);for(let C=1;C<=c.floors;C++)At[C]=Cp(p,c,t,C),mt.add(At[C]);let _t=Rp(p,c,t);mt.add(_t);let Ft=Ip(p,c,t),ie=Qe(c,c.floors+1);mt.add(Ft),Ft.position.y=ie;let zt=ie+3,Kt=Pp(p,ie+11);Kt.position.set(-c.W/2-1.6,0,-c.D/2+2),mt.add(Kt);let se=Math.min(c.floors,Math.max(1,Math.ceil(c.floors/2))),Zt=new Mn,Re=c.F.map(C=>{let L=_c(p,c,C,Qe(c,se),1.25);return Zt.add(L),L});{let C=new Tn(p);pu(C,c,Qe(c,se)+.01,1.25,t.lifts,1),Zt.add(C.build())}mt.add(Zt);let ve=Z("flat",new Mn),Le={...c.F[0],x:-c.fw/2,z:c.fd/2,back:!1},jt=null;if(t.walls)try{jt=Lp(p,t.walls,c.size*.85*cu*(t.pf==="1"?c.units*1.12:1),1.5),ve.add(jt.g)}catch{jt=null}jt||ve.add(_c(p,c,Le,0,1.45));let De=new We(new Da(60,48),new Mi({color:"#e2e6e6",roughness:1}));De.rotation.x=-Math.PI/2,De.position.y=-.14,De.receiveShadow=!0,ve.add(De);let Ue=(C,L)=>new Ua().load(C,$=>{$.colorSpace=nn,$.anisotropy=4,L($),oe(1)},void 0,()=>{}),Je=C=>(t.imgs||[]).filter(L=>L.k===C),Fe=Je("plan")[0];if(jt&&Fe){let C=new Mi({roughness:.7}),L=new We(new li(jt.w,jt.h),C);L.rotation.x=-Math.PI/2,L.position.y=.02,L.receiveShadow=!0,ve.add(L),Ue(Fe.src,$=>{let[,,ft]=(t.crop||"").split("|");if(C.map=$,t.crop){let[It,wt,bt,Ht]=t.crop.split(",").map(Number);$.repeat.set(bt,Ht),$.offset.set(It,1-wt-Ht)}C.needsUpdate=!0})}let tn=Je("top")[0],b=null;tn&&(b=new We(new li(c.pw,c.pl),new Mi({roughness:1})),b.rotation.x=-Math.PI/2,b.position.y=.05,b.receiveShadow=!0,b.visible=!1,A.add(b),Ue(tn.src,C=>{let L=C.image.width/C.image.height,$=c.pw/c.pl;L>$?(C.repeat.set($/L,1),C.offset.set((1-$/L)/2,0)):(C.repeat.set(1,L/$),C.offset.set(0,(1-L/$)/2)),b.material.map=C,b.material.needsUpdate=!0}));let H=wp(d,u),tt=Math.min(5.6,c.pw*.5),j=Z("board",new Mn);{let C=new Tn(p);for(let $ of[-1,1])C.box("wood",$*tt*.42,0,0,.16,1.9,.16);j.add(C.build());let L=new We(new li(tt,tt*.3516),H.m);L.position.set(0,1.5+tt*.176,.1),j.add(L),j.position.set(-c.pw/2+tt/2+.7,0,c.pl/2-1)}let z=new We(new li(4.6,1.617),H.m);z.position.set(0,c.gh+.28,c.D/2+1.56),z.scale.setScalar(.86),_t.add(z),document.fonts?.load?.("80px Tiro",d).then(()=>document.fonts.load("600 40px Anek",u)).then(()=>{H.draw(),oe(1)}).catch(()=>{});let dt=Object.fromEntries((t.flats||[]).map(C=>[C.floor+"|"+String(C.unit).toUpperCase(),C])),lt=[];for(let C=1;C<=c.floors;C++)for(let L of c.F)lt.push({k:C,f:L,r:dt[C+1+"|"+L.u],n:`${C+1}${L.u}`});let ht=(t.flats||[]).length>0,S={free:"#1f9d55",hold:"#e6a02d",sold:"#8d9699",pick:"#ffd45e"},w=new Ra(new Yi(1,1,1),new Mi({transparent:!0,opacity:.8,roughness:.5,depthWrite:!1}),lt.length),D=new be,Q=new vi;w.frustumCulled=!1,lt.forEach((C,L)=>{let $=C.f.back?1:-1;D.compose(new st(C.f.x+c.fw/2+(C.f.R-C.f.L)*.07,Qe(c,C.k)+c.fh/2-.1,C.f.z+$*c.fd/2-$*.05),Q,new st(c.fw-.12+(+C.f.L+ +C.f.R)*.14,c.fh-.32,c.fd-.1+.3)),w.setMatrixAt(L,D)}),mt.add(w);let K=-1,ot=()=>{lt.forEach((C,L)=>w.setColorAt(L,new ee(L===K?S.pick:ht?C.r?S[C.r.status]||S.free:"#cfd6d2":"#7fb893"))),w.instanceColor.needsUpdate=!0};ot();let ut=Z("cost",new Mn),it=Z("pay",new Mn),et=t.cost?[[s("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u0993 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF","Land share and registration"),t.cost.land,"#b98a4a"],[s("\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3 \u0993 \u0985\u09A8\u09CD\u09AF\u09BE\u09A8\u09CD\u09AF","Construction and other"),t.cost.con,"#2f7a57"],[s("VPD-\u098F\u09B0 \u09B8\u09C7\u09AC\u09BE","VPD service"),t.cost.fee,"#f4b860"]].filter(C=>C[1]>0):[],gt=et.reduce((C,L)=>C+L[1],0);ut.position.z=c.bz;{let C=.3,L=ie-.3;for(let $ of et){let ft=L*$[1]/gt,It=new We(new Yi(c.W,Math.max(.2,ft-.25),c.D),new Mi({color:$[2],roughness:.35}));It.position.y=$[3]=C+ft/2,It.castShadow=It.receiveShadow=!0,ut.add(It),C+=ft}}let Et=t.pay||[],F=[];if(Et.length){let C=Et.length,L=Math.min(1.5,30/C),$=Math.max(...Et.map(ft=>ft.amount));Et.forEach((ft,It)=>{let wt=Math.max(.15,ft.amount/$*13),bt=new We(new Yi(L*.72,wt,1.6),new Mi({color:ft.i?"#2f7a57":"#f4b860",roughness:.45}));bt.position.set((It-(C-1)/2)*L,wt/2,0),bt.castShadow=bt.receiveShadow=!0,it.add(bt),F.push([bt.position.x,wt,ft])})}let rt=Z("dim",new Mn);{let C=new Tn(p),L=c.pw/2,$=c.pl/2;C.span("sign",-L,L,.16,.2,$+.35,$+.47);for(let ft of[-L,L])C.box("sign",ft,.16,$+.41,.1,.04,.9);C.span("sign",-L-.75,-L-.63,.16,.2,-$,$);for(let ft of[-$,$])C.box("sign",-L-.69,.16,ft,.9,.04,.1);rt.add(C.build(!1))}let pt={s:180,n:0,e:90,w:270,se:135,sw:225}[t.face],St=C=>{let L=(C-(pt??180))*dn;return[-Math.sin(L),Math.cos(L)]},Pt=St(0);if(pt!==void 0){let C=new Tn(p),L=Math.atan2(Pt[0],Pt[1]),$=c.pw/2+4.2+(c.rd.r?c.rd.r+1.6:0),ft=c.pl/2-1;C.cyl("white",$,.02,ft,1.9,.06,1.9,28),C.box("red",$+Pt[0]*.55,.09,ft+Pt[1]*.55,.34,.06,1.5,L),C.box("frame",$-Pt[0]*.55,.09,ft-Pt[1]*.55,.34,.06,1.5,L),rt.add(C.build(!1)),rt.n=[$+Pt[0]*2.9,1,ft+Pt[1]*2.9]}let Dt=fp(c.floors),ne=t.w&&t.l,xt=C=>o(C)+s(" \u09AB\u09C1\u099F"," ft"),fe=/^\d{4}-/.test(t.start||"")?t.start:"",$t=n?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]:["\u099C\u09BE\u09A8\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AB\u09C7\u09AC\u09CD\u09B0\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AE\u09BE\u09B0\u09CD\u099A","\u098F\u09AA\u09CD\u09B0\u09BF\u09B2","\u09AE\u09C7","\u099C\u09C1\u09A8","\u099C\u09C1\u09B2\u09BE\u0987","\u0986\u0997\u09B8\u09CD\u099F","\u09B8\u09C7\u09AA\u09CD\u099F\u09C7\u09AE\u09CD\u09AC\u09B0","\u0985\u0995\u09CD\u099F\u09CB\u09AC\u09B0","\u09A8\u09AD\u09C7\u09AE\u09CD\u09AC\u09B0","\u09A1\u09BF\u09B8\u09C7\u09AE\u09CD\u09AC\u09B0"],Ot=C=>{if(!fe)return s(`\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 ${r(Math.round(C/30.4))} \u09AE\u09BE\u09B8`,`Month ${Math.round(C/30.4)} from start`);let L=new Date(Date.parse(fe)+C*864e5);return $t[L.getUTCMonth()]+" "+r(L.getUTCFullYear())},xe=C=>String(C??"").split(`
`).filter(Boolean),Ie=c.pw/2,ke=c.pl/2,Ni=ht?lt.filter(C=>C.r&&(C.r.status||"free")==="free").length:0,Rn={v:10},In=c.rd.r?-1:1,ei=rr(c,t.roof).cells,fr=(C,L)=>[s("\u09B8\u09BE\u09AE\u09A8\u09C7","Front"),s("\u09AA\u09C7\u099B\u09A8\u09C7","Back"),s("\u09AC\u09BE\u09AE\u09C7","Left"),s("\u09A1\u09BE\u09A8\u09C7","Right")][C],Yn=[[t.road&&c.rd.f,0],[c.rd.b,1],[c.rd.l,2],[c.rd.r,3]].filter(C=>C[0]).map(([C,L])=>[L,Math.round(C/qn)]),Ai=(C,L,$)=>{let ft=$.filter(wt=>wt.t===C.t).length,It=ft>1?" "+r($.slice(0,L+1).filter(wt=>wt.t===C.t).length):"";return s(...Kr[C.t])+It},re=[{id:"land",n:s("\u099C\u09AE\u09BF","Land"),h:s("\u09AF\u09C7 \u099C\u09AE\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7","The land"),t:u?s(`${u} \u098F\u09B2\u09BE\u0995\u09BE\u09AF\u09BC, ${c.road&&t.road?"\u09B8\u09BE\u09AE\u09A8\u09C7 "+xt(t.road)+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u0964":"\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09B8\u09B9 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"}`,`In ${u}${t.road?", with a "+t.road+" ft road in front.":"."}`):s("\u099C\u09AE\u09BF\u09B0 \u09AE\u09BE\u09AA \u0986\u09B0 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u0964","Its size and surroundings."),day:0,fence:1,R:Math.max(c.pw,c.pl)*.78+4,y:1,a:-32*In,p:36,facts:[[s("\u099C\u09AE\u09BF","Land"),o(c.katha)+s(" \u0995\u09BE\u09A0\u09BE"," katha")],[s("\u09AE\u09BE\u09AA","Size"),(ne?"":s("\u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 ","about "))+o(Math.round(c.w))+" \xD7 "+xt(Math.round(c.l))],...Yn.map(([C,L])=>[s(["\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0","\u09AA\u09C7\u099B\u09A8\u09C7\u09B0","\u09AC\u09BE\u09AE \u09AA\u09BE\u09B6\u09C7\u09B0","\u09A1\u09BE\u09A8 \u09AA\u09BE\u09B6\u09C7\u09B0"][C]+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE",["Front","Back","Left","Right"][C]+" road"),xt(L)]),Jr[t.face]&&[s("\u09AE\u09C1\u0996","Facing"),Jr[t.face][n?1:0]]],L:[[0,.5,ke+1,xt(Math.round(c.w))],[-Ie-1.3,.5,0,xt(Math.round(c.l))],[Ie*.1,.3,ke+1.4+c.road/2,t.road?s(`${xt(t.road)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${t.road} ft road`):s("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...Yn.filter(C=>C[0]).map(([C,L])=>[...C===1?[0,.3,-ke-1.2-c.rd.b/2]:C===2?[-Ie-1.2-c.rd.l/2,.3,-ke*.45]:[Ie+1.2+c.rd.r/2,.3,-ke*.45],s(`${xt(L)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${L} ft road`)]),rt.n&&[...rt.n,s("\u0989\u09A4\u09CD\u09A4\u09B0","North")]],pics:["land","top"]},{id:"under",n:s("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7","Foundation"),h:s("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7 \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","Below the ground"),t:s("\u09AA\u09BE\u0987\u09B2 \u09AE\u09BE\u099F\u09BF\u09B0 \u09B6\u0995\u09CD\u09A4 \u09B8\u09CD\u09A4\u09B0\u09C7 \u09AD\u09B0 \u09A6\u09C7\u09AF\u09BC, \u09A4\u09BE\u09B0 \u0993\u09AA\u09B0 \u0995\u09CD\u09AF\u09BE\u09AA \u0986\u09B0 \u09AC\u09BF\u09AE \u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8 \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7\u0964","Piles rest on firm soil. Caps and beams on top carry the whole building."),cut:1,day:345,R:15.5+c.pw*.22,y:-4.5,a:-20*In,p:17,facts:[t.base==="1"&&[s("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),s("\u0986\u099B\u09C7","Yes")]],fine:s("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0986\u09B8\u09B2 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets the real pile depth after the soil test."),L:[[c.W*.2,Mt.y-7,ke+.3,s("\u09AA\u09BE\u0987\u09B2","Piles")],[-c.W*.3,Mt.y-.3,ke+.2,s("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps")],[Ie+4,-10.5,ke,s("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF\u09B0 \u09B8\u09CD\u09A4\u09B0","Dense sand")],[Ie+4,-3,ke,s("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay")]]},{id:"rise",n:s("\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC","Rising"),h:s("\u09AD\u09AC\u09A8 \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u0989\u09A0\u09AC\u09C7","How the building goes up"),t:s("\u099B\u09AC\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7\u09B0 \u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u09B8\u09AE\u09AF\u09BC \u098F\u0997\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A8\u0964","Drag the slider under the picture to move through time."),day:-1,R:zt*.62+5,y:zt*.42,a:-34*In,p:16,time:1,fine:s("\u09B8\u09AE\u09AF\u09BC \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995, \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8 \u0993 \u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","Times are estimates. Approval and weather can change them.")},{id:"ground",n:s("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),h:t.ground==="shop"?s("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u09A6\u09CB\u0995\u09BE\u09A8","Shops on the ground floor"):s("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking on the ground floor"),t:s("\u0989\u09AA\u09B0\u09C7\u09B0 \u09A4\u09B2\u09BE\u0997\u09C1\u09B2\u09CB \u09A4\u09C1\u09B2\u09C7 \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7, \u09AF\u09BE\u09A4\u09C7 \u09AD\u09C7\u09A4\u09B0\u099F\u09BE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","The floors above are lifted so you can see inside."),up:1,gap:26,R:Math.max(c.W,c.D)*.62+3,y:1.5,a:-28*In,p:34,facts:[[s("\u09B2\u09BF\u09AB\u099F","Lifts"),t.lifts?r(t.lifts)+s("\u099F\u09BF",""):""]],L:[[0,2.4,c.bz+c.cz+1,s("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")],[Ie-3,2.9,ke,s("\u0997\u09C7\u099F","Gate")],[-Ie+1.1,3.1,ke-1.7,s("\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8","Guard")]]},{id:"plate",n:s("\u098F\u0995 \u09A4\u09B2\u09BE","One floor"),h:s(`\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC ${r(c.units)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`${c.units} flat${c.units>1?"s":""} on each floor`),t:s("\u098F\u0995\u099F\u09BF \u09A4\u09B2\u09BE \u0995\u09C7\u099F\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB\u0964 \u09B8\u09AC \u09A4\u09B2\u09BE \u098F\u0995\u0987 \u09B0\u0995\u09AE\u0964","One floor, cut open. Every floor is the same."),plate:1,up:se+1,gap:22,R:Math.max(c.W,c.D)*.6+2.5,y:Qe(c,se),a:-24*In,p:50,facts:[[s("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),a(c.size)+s(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")]],L:[...c.F.map(C=>[C.x+c.fw/2,Qe(c,se)+1.6,c.bz+C.z+(C.back?1:-1)*c.fd*.5,s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+C.u,1]),[0,Qe(c,se)+1.6,c.bz+c.cz,s("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")]],fine:s("\u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u098F\u0995\u099F\u09BF \u09A7\u09BE\u09B0\u09A3\u09BE\u0964 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u0998\u09B0 \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","One possible layout. The approved plan may differ.")},{id:"flat",n:s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0","Inside a flat"),h:s(`${a(c.size)} \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`A ${a(c.size)} sq ft flat`),t:jt?s("\u09A8\u09BF\u099C\u09C7\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE \u09A5\u09C7\u0995\u09C7 \u09A4\u09CB\u09B2\u09BE \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Walls raised from our own floor plan. Turn it to see each room."):s("\u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Turn it to see each room."),studio:1,R:(jt?Math.max(jt.w,jt.h):Math.max(c.fw,c.fd))*.62+.8,y:.4,a:-26,p:48,facts:jt?[]:[[s("\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedrooms"),r(c.rooms.filter(C=>/bed|master/.test(C.t)).length)+s("\u099F\u09BF","")],[s("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),r(c.rooms.filter(C=>C.t==="bath").length)+s("\u099F\u09BF","")],[s("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),r(Math.min(c.nb,c.rooms.filter(C=>C.r===0).length))+s("\u099F\u09BF","")]],L:jt?[]:c.rooms.map((C,L,$)=>[Le.x+C.x+C.w/2,1.2,Le.z-C.y-C.h/2,Ai(C,L,$)+(C.dim?` ${r(C.dim[0])}\xD7${r(C.dim[1])}`:""),{living:3,master:3,bed:2,dining:2,kitchen:2}[C.t]||0]),pics:["plan"],fine:jt?s("\u09A8\u0995\u09B6\u09BE\u09B0 \u099B\u09AC\u09BF \u09A5\u09C7\u0995\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A4\u09CB\u09B2\u09BE, \u09AE\u09BE\u09AA \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995\u0964","Raised from the plan image. Sizes are approximate."):s("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"walk",n:s("\u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside"),h:s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09C7\u0981\u099F\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Walk through the flat"),t:s("\u0998\u09B0\u09C7\u09B0 \u09A8\u09BE\u09AE\u09C7, \u099B\u09CB\u099F \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u09AC\u09BE \u09AE\u09C7\u099D\u09C7\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u09A4\u09BE\u0995\u09BE\u09A8\u0964","Tap a room name, the small plan or the floor. Drag to look around."),walk:1,R:13,y:0,a:0,p:5,fine:s("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"roof",n:s("\u099B\u09BE\u09A6","Roof"),h:ei.length?s("\u099B\u09BE\u09A6\u09C7 \u09AF\u09BE \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","What is on the roof"):s("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),t:s("\u09B8\u09AC \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u0964","Shared by every owner."),R:Math.max(c.W,c.D)*.6+2,y:ie+.5,a:28*In,p:40,facts:ei.map(C=>[s(...ts[C.k]),o(Math.round(C.w/qn))+" \xD7 "+xt(Math.round(C.d/qn))]),L:ei.map(C=>[C.x,ie+1.6,c.bz+C.z,s(...ts[C.k]),ts[C.k][2]])},{id:"done",n:s("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Finished"),h:s("\u09B6\u09C7\u09B7 \u09B9\u09B2\u09C7 \u09AF\u09C7\u09AE\u09A8 \u09B9\u09AC\u09C7","How it will look"),t:s("\u099B\u09AC\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7\u09B0 \u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u09B8\u0995\u09BE\u09B2 \u09A5\u09C7\u0995\u09C7 \u09B0\u09BE\u09A4 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Drag the slider under the picture from morning to night."),sun:1,R:zt*.57+4.5,y:zt*.47,a:-36*In,p:4,facts:[[s("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),s(`\u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${r(c.floors)} \u09A4\u09B2\u09BE`,`Ground + ${c.floors}`)],[s("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats"),r(c.floors*c.units)+s("\u099F\u09BF","")],t.cost?.share&&[s("\u098F\u0995\u099F\u09BF \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0","One share"),h(t.cost.share)]],feat:xe(s(t.featBn,t.featEn||t.featBn)),pics:["front"],fine:pt===void 0?"":s("\u09B0\u09CB\u09A6 \u0986\u09B8\u09C7 \u099C\u09AE\u09BF\u09B0 \u0986\u09B8\u09B2 \u09A6\u09BF\u0995 \u09A7\u09B0\u09C7\u0964","Sunlight follows the plot\u2019s real direction.")},{id:"share",n:s("\u0995\u09CB\u09A8 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Choose a flat"),h:ht?s(`${r(Ni)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u0996\u09BE\u09B2\u09BF \u0986\u099B\u09C7`,`${Ni} flats available`):s("\u09A8\u09BF\u099C\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8","Choose your flat"),t:s("\u09AD\u09AC\u09A8\u09C7\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7 \u09AF\u09C7 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u099A\u09BE\u09A8 \u09A4\u09BE\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09AA\u09C7\u099B\u09A8\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u0993 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Tap a flat on the building. Turn it to see the flats at the back."),share:1,R:zt*.6+4,y:zt*.43,a:-30*In,p:14},et.length&&{id:"cost",n:s("\u09B9\u09BF\u09B8\u09BE\u09AC","Costs"),h:s(`\u098F\u0995 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0\u09C7 ${h(t.cost.share)}`,`${h(t.cost.share)} per share`),t:s("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09AF\u09A4 \u0989\u0981\u099A\u09C1 \u0985\u0982\u09B6, \u099F\u09BE\u0995\u09BE\u09B0 \u09A4\u09A4 \u09AC\u09A1\u09BC \u09AD\u09BE\u0997\u0964","The taller the block, the bigger that part of the cost."),cost:1,R:zt*.6+6,y:zt*.4,a:-30*In,p:14,facts:[...et.map(C=>[C[0],l(C[1]),C[2]]),[s("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","Per sq ft"),l(t.cost.psf)]],L:et.map(C=>[c.W/2+.3,C[3],c.bz+c.D/2,`${C[0]} ${r(Math.round(C[1]/gt*100))}%`,2]),fine:s("\u098F\u0996\u09A8 \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 \u09B9\u09BF\u09B8\u09BE\u09AC\u0964 \u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u0985\u0999\u09CD\u0995 \u099A\u09C1\u0995\u09CD\u09A4\u09BF\u09A4\u09C7 \u09A5\u09BE\u0995\u09AC\u09C7\u0964","An estimate so far. The contract states the final amount.")},Et.length&&{id:"pay",n:s("\u0995\u09BF\u09B8\u09CD\u09A4\u09BF","Payments"),h:s(`${r(Et.length)} \u09AC\u09BE\u09B0\u09C7 \u099F\u09BE\u0995\u09BE \u09A6\u09C7\u0993\u09AF\u09BC\u09BE`,`Pay in ${Et.length} steps`),t:s("\u098F\u0995\u09C7\u0995\u099F\u09BF \u09B8\u09CD\u09A4\u09AE\u09CD\u09AD \u098F\u0995\u09C7\u0995\u09AC\u09BE\u09B0\u09C7\u09B0 \u099F\u09BE\u0995\u09BE, \u0989\u099A\u09CD\u099A\u09A4\u09BE \u099F\u09BE\u0995\u09BE\u09B0 \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3\u0964","Each column is one payment. Its height is the amount."),pay:1,studio:2,R:Math.max(9,Math.min(17,Et.length*.55)),y:5,a:-18,p:16,facts:[...Et.filter(C=>!C.i).map(C=>[s(C.bn,C.en),l(C.amount)]),...Et.some(C=>C.i)?[[s(`\u0995\u09BF\u09B8\u09CD\u09A4\u09BF, ${r(Et.filter(C=>C.i).length)}\u099F\u09BF`,`${Et.filter(C=>C.i).length} instalments`),s("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF ","")+l(Et.find(C=>C.i).amount)]]:[]],L:F.filter(C=>!C[2].i||C[2].i===1).map(C=>[C[0],C[1]+.6,0,s(C[2].bn,C[2].en)+": "+h(C[2].amount),1])}].filter(Boolean),Zn=Ut("div",{c:"t3l","aria-hidden":"true"}),Pn=Ut("div",{c:"t3z",hidden:!0}),Bn=Ut("div",{c:"t3v"},E,Zn),ni=Ut("h3"),zn=Ut("p"),pi=Ut("div",{c:"t3b"}),$e=Ut("div",{c:"t3n",role:"tablist","aria-label":s("\u09A7\u09BE\u09AA","Steps")},re.map((C,L)=>Ut("button",{type:"button",role:"tab",onclick:()=>{mn(),si(L),m&&!gi&&Bn.scrollIntoView({block:"nearest",behavior:Gs?"auto":"smooth"})}},C.n))),Vn=Ut("button",{type:"button",c:"t3a",onclick:()=>{mn(),si(Y-1)}},s("\u0986\u0997\u09C7","Back")),Nn=Ut("button",{type:"button",c:"t3a p",onclick:()=>{mn(),si(Y+1<re.length?Y+1:0)}}),Gn=Ut("button",{type:"button",c:"t3p",onclick:()=>Bt?mn():ed()}),ii=Ut("button",{type:"button",c:"t3d2",onclick:()=>rd()},s("\u09AD\u09BF\u09A1\u09BF\u0993","Video")),ls=Ut("button",{type:"button",c:"t3f",onclick:()=>Gc()}),R=Ut("div",{c:"t3s","aria-live":"polite"},ni,zn),q=Ut("span",{c:"t3o"}),at=Ut("div",{c:"t3w"+(e.compact?" cmp":"")},Bn,Pn,Ut("div",{c:"t3c"},Ut("strong",{},d,q),R,pi),Ut("div",{c:"t3g"},Vn,Nn),$e,Ut("div",{c:"t3t"},Gn,ii,ls));i.replaceChildren(at),E.setAttribute("role","img"),E.setAttribute("aria-label",s(`${d}-\u098F\u09B0 \u09E9\u09A1\u09BF \u099B\u09AC\u09BF, \u0986\u0999\u09C1\u09B2 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0998\u09CB\u09B0\u09BE\u09A8\u09CB \u09AF\u09BE\u09AF\u09BC`,`3D model of ${d}. Drag to turn it.`));let Y=0,nt=0,Tt=0,Bt=0,Nt=3,Lt=0,Qt=!0,ae=!1,ye=1,Xt=1,pe=Ct.map(()=>[0,0]),ce={a:-30,p:30,r:40,y:2,x:0,z:0},ge={...ce},Me=1,fn=[],qt=0,Ke=null,oe=C=>{Ke||(Nt=Math.max(Nt,C||2),!Lt&&Qt&&!ae&&(Lt=requestAnimationFrame(ho)))};function pn(C){let L=re[Y],$=uu(C,c.floors),ft=!L.share&&!L.cost&&!L.pay&&L.studio===void 0,It=!L.time&&!L.cut&&!L.fence,wt=!L.fence&&!L.cost&&L.studio===void 0;mt.visible=wt,Mt.pile.visible=!!(L.cut||$.pile>0&&$.base<1&&wt),Mt.pile.scale.y=Math.max(.02,L.cut?1:$.pile),Mt.base.visible=!!(L.cut||$.base>0&&L.time&&$.frame<1.5);let bt=L.cut?0:It?c.floors+2:$.frame,Ht=L.cut?0:It?c.floors+1:$.skin;Ct.forEach((Yt,Vt)=>{Yt.visible=bt>Vt&&(!L.plate||Vt<=se||Vt>se);let Xe=L.up&&Vt>=L.up?1:0;pe[Vt][1]=Xe}),At.forEach((Yt,Vt)=>{Yt.visible=Ht>Vt-.5&&!(L.plate&&Vt===se)&&!(L.share&&ht&&!1);let Xe=It||$.win>.5;Yt.children.forEach(Ve=>{/glass|frame|rail|lamp|leaf|steel/.test(Ve.name)&&(Ve.visible=Xe)})});let Jt=It?1:$.paint;p.wall.color.copy(wi("#a9674a",f,Jt)),p.dark.color.copy(wi("#a9674a",t.col&&t.col!=="white"?_:"#8b847b",Jt)),p.trim.color.copy(wi("#b9b8b2","#f3efe6",Jt)),_t.visible=!!(It&&!L.plate||L.time&&$.win>.9),Ft.visible=It&&!L.plate&&L.id!=="ground"||!!L.time&&$.roof>.4,Kt.visible=!!L.time&&C>262&&$.paint<.3,Zt.visible=!!L.plate,Ss.visible=!!L.walk,L.walk&&(At[kt.k].visible=Ct[kt.k].visible=!1),B.far.visible=!!L.walk,w.visible=!!L.share,B.rear.visible=L.studio===void 0,B.front.visible=L.studio===void 0&&!L.cut,B.plot.visible=L.studio===void 0&&!L.cut,B.fence.visible=!!L.fence||!!L.time&&C<240,B.yard.visible=L.studio===void 0&&!L.cut&&!L.fence&&!L.cost&&(It||$.win>.9),B.board.visible=!!L.fence||!!L.time&&$.paint<.5,B.dim.visible=!!L.fence,b&&(b.visible=!!L.fence),b?.visible&&b.material.map&&B.fence.children.forEach(Yt=>Yt.visible=!/leaf/.test(Yt.name)),ve.visible=L.studio!==void 0,ve.children.forEach(Yt=>Yt.visible=L.studio===1||Yt===De),ut.visible=!!L.cost,it.visible=!!L.pay,g.shadowMap.needsUpdate=!0}function je(C){let L=re[Y],$=L.studio!==void 0,ft=-23.44*Math.cos((new Date().getMonth()*30.4+25)/365*2*Math.PI),It=23.8*dn,wt=ft*dn,bt=(C-12)*15*dn,Ht=Math.asin(Math.sin(It)*Math.sin(wt)+Math.cos(It)*Math.cos(wt)*Math.cos(bt)),Jt=Math.atan2(-Math.sin(bt),Math.tan(wt)*Math.cos(It)-Math.sin(It)*Math.cos(bt))/dn,Yt;if(L.sun){let[ki,mm]=St(Jt),ld=Math.cos(Ht);Yt=[ki*ld,Math.max(.06,Math.sin(Ht)),mm*ld]}else Yt=L.walk?[-.5,.42,c.F[kt.f].back?-.75:.75]:$?[-.45,.8,.5]:[-.52,.62,.58];let Vt=L.sun?Cn(Math.sin(Ht)*5+.55,0,1):1,Xe=L.sun?Cn(1-Math.sin(Ht)*2.2,0,1)*Vt:0,Ve=L.walk?Qe(c,kt.k):L.y||0,Oi=L.R*1.25+6;y.position.set(Yt[0]*90,Yt[1]*90+Ve,Yt[2]*90),y.target.position.set(0,Ve,0),y.target.updateMatrixWorld(),y.color.copy(wi("#fff6e6","#ff9b4a",Xe)),y.intensity=2.7*Vt;let Jn=y.shadow.camera;if(Jn.left=Jn.bottom=-Oi,Jn.right=Jn.top=Oi,Jn.near=10,Jn.far=190,Jn.updateProjectionMatrix(),x.intensity=.8+.4*Vt,x.color.copy(wi("#5f83a8","#dcebf5",Vt)),A.environment=Vt>.3?G:N,A.environmentIntensity=L.walk?.75:Vt>.3?.5+.3*Vt:1.6,A.userData.night=Vt<=.3,L.walk?(x.intensity=M?2.3:2.45,x.color.set("#fff9f0"),x.groundColor.set("#e6ddd0")):x.groundColor.set("#8c8468"),!M){y.intensity=(L.walk?5:4.7)*Vt,L.walk||(x.intensity=$?1.15:1.1-.2*Vt,A.environmentIntensity=$?.5:Vt>.3?.42:1.9);for(let ki of O)p[ki].envMap=Vt>.3?G:N,p[ki].envMapIntensity=(Vt>.3?.45+.55*Vt:1.1)*(ki==="silver"?.8:1)}Be={hemi:x.intensity,env:A.environmentIntensity,day:Vt,low:Xe,R:Oi,ty:Ve,v:Yt,st:$,walk:!!L.walk};let gn=Cn(1-Vt*1.5,0,1);p.glass.emissiveIntensity=(M?1.25:.85)*gn,p.glass2.emissiveIntensity=(M?.16:.85)*gn;for(let ki of["glass","glass2","nw","nw2"])p[ki].userData.d&&(p[ki].userData.d.value=L.walk?.5:.02+.42*Vt);T&&(T.out.uniforms.b.value=L.walk||$?0:gn>.02?.9*gn:0),p.lamp.emissiveIntensity=.4+2.4*gn,p.nw2.emissiveIntensity=.9*gn,p.nw.emissiveIntensity=.05*gn,vt.opacity=.5*gn,ct.forEach(ki=>ki.visible=gn>.02),p.shop.emissiveIntensity=.35+1.2*gn,V.visible=!$,V.material.opacity=.15+.75*Vt,V.material.color.copy(wi(wi("#4a5c70","#ffffff",Vt),"#ffc9a0",Xe*.8));let pm=$?"#d5dfe2":wi(wi("#0d2036","#4d8cc8",Vt),"#6b7fa3",Xe*.5),xo=$?"#e9eef0":wi(wi("#3a5268","#d3e4f0",Vt),"#f2bd8c",Xe*.6);k(pm,xo),A.fog.color.copy(xo instanceof ee?xo:new ee(xo)),A.fog.near=$?60:M?62:75,A.fog.far=$?120:M?150:210,g.shadowMap.needsUpdate=!0}let cs=new st,mi=new st,Ui=new st,Te=new ee,on=new ee,Be=null;function ze(C,L,$){let{R:ft,ty:It,v:wt,day:bt,low:Ht,walk:Jt,st:Yt}=Be,Vt=$(C+1,5)*6.283,Xe=Math.sqrt($(C+1,7))*(Jt?2.2:1.5);cs.set(...wt).normalize(),mi.set(0,1,0).cross(cs).normalize(),Ui.crossVectors(cs,mi),y.position.copy(cs).multiplyScalar(90).addScaledVector(mi,Math.cos(Vt)*Xe).addScaledVector(Ui,Math.sin(Vt)*Xe),y.position.y+=It;let Ve=Jt?.04+.75*(C+.5)/L:.05+.95*(C+.5)/L,Oi=C*2.39996+.4,Jn=Math.sqrt(1-Ve*Ve);I.target.position.set(0,It,0),I.target.updateMatrixWorld(),I.position.set(Math.cos(Oi)*Jn*90,Ve*90+It,Math.sin(Oi)*Jn*90);let gn=I.shadow.camera;gn.right!==ft&&(gn.left=gn.bottom=-ft,gn.right=gn.top=ft,gn.near=10,gn.far=190,gn.updateProjectionMatrix()),Te.set(A.userData.top),on.set(A.userData.low),I.color.copy(on).lerp(Te,.35*Ve).lerp(Te.set("#fff"),Yt?.5:.25),I.intensity=Jt?5.5:Yt?2.4:2.25*(.34+.66*bt),x.intensity=Be.hemi*(Jt?.95:.3),A.environmentIntensity=Be.env*(Jt?.85:.45)}let en=()=>{I.intensity=0,x.intensity=Be.hemi,A.environmentIntensity=Be.env,y.position.set(Be.v[0]*90,Be.v[1]*90+Be.ty,Be.v[2]*90)},Hn=!1,aa=0;function Gu(){if(M)return g.render(A,v);Hn&&(en(),Hn=!1,g.shadowMap.needsUpdate=!0),T.move(A,v)}function Hu(C){if(M||!Be)return!1;Hn=!0;let L=performance.now();T.n||(aa=L);let $=!0,ft=0,It=Be.walk?.55:Be.st?.7:1.3;do $=T.step(A,v,ze,It),ft++;while($&&(C?performance.now()-L<2500:ft<3&&performance.now()-L<9));return T.show(),!C&&T.n>2&&performance.now()-aa>T.n*260&&(T.N=Math.min(T.N,14),$=T.n<T.N),$}function Wu(C){if(M||Be?.st)return;let L=Math.max(75,C+28);A.fog.near=L,A.fog.far=L+135}function Hs(){let C=re[Y],L=v.aspect,$=v.fov*dn/2,ft=Math.atan(Math.tan($)*L);return C.R/Math.sin(Math.min($,ft))*(L<1?.86:.9)}function co(){let C=re[Y].walk;v.fov=C?Cn(76/Math.sqrt(Math.min(1.5,v.aspect)),62,80):34,v.near=C?.07:.3,v.updateProjectionMatrix()}function oa(){if(Ke)return;let C=Bn.getBoundingClientRect();if(!(C.width<2)){if(ye=C.width,Xt=C.height,g.setSize(ye,Xt,!1),T){let L=g.getDrawingBufferSize(new de);T.size(L.x,L.y)}v.aspect=ye/Xt,co(),ge.r=Hs()*Me,oe(2)}}function ho(){if(Lt=0,Ke)return;let C=0,L=Gs?1:M?.4:.085;for(let bt in ce){let Ht=ge[bt]-ce[bt];Math.abs(Ht)>.004?(ce[bt]+=Ht*L,C=1):ce[bt]=ge[bt]}if(Math.abs(nt-Tt)>.5){let bt=nt-Tt;Tt+=Gs?bt:Math.sign(bt)*Math.min(Math.abs(bt),Math.max(M?14:3,Math.abs(bt)*(M?.16:.07))),pn(Tt),C=1,re[Y].time&&Ws()}else Tt!==nt&&(Tt=nt,pn(Tt),C=1);let $=re[Y].gap||0;pe.forEach((bt,Ht)=>{let Jt=bt[1]*$,Yt=Jt-bt[0];Math.abs(Yt)>.01?(bt[0]+=Gs?Yt:Yt*(M?.4:.1),C=1,g.shadowMap.needsUpdate=!0):bt[0]=Jt,Ct[Ht].position.y=bt[0],At[Ht]&&(At[Ht].position.y=bt[0])}),_t.visible&&(Ft.position.y=ie+pe[c.floors+1][0]),Bt&&!ha&&!M&&performance.now()-qt<3200&&(ge.a+=.1,C=1);let ft=ce.a*dn,It=ce.p*dn;v.position.set(ce.x+Math.sin(ft)*Math.cos(It)*ce.r,ce.y+Math.sin(It)*ce.r,ce.z+Math.cos(ft)*Math.cos(It)*ce.r),re[Y].cut||(v.position.y=Math.max(.7,v.position.y)),v.lookAt(ce.x,ce.y,ce.z),re[Y].walk&&hm(performance.now())&&(C=1),Wu(ce.r),U.position.copy(v.position),V.position.copy(v.position);let wt=C||--Nt>0;if(wt||ha)Gu();else if(M)Gu();else{Hu()&&(Lt=requestAnimationFrame(ho));return}rm(),(wt||!M&&!ha)&&(Lt=requestAnimationFrame(ho))}let uo=new st;function rm(){let C=[],L=Math.abs(ce.r-ge.r)<2&&Math.abs(ce.a-ge.a)<25;for(let $ of fn){uo.set(...$.p).project(v);let ft=(uo.x+1)/2*ye,It=(1-uo.y)/2*Xt;$.w||=$.e.offsetWidth;let wt=$.w/2+4,bt=!L||uo.z>1||ft<wt||ft>ye-wt||It<18||It>Xt-14||C.some(Ht=>Math.abs(Ht[0]-ft)<Ht[2]+wt&&Math.abs(Ht[1]-It)<30);$.e.style.opacity=bt?0:1,bt||C.push([ft,It,wt]),$.e.style.transform=`translate(${ft.toFixed(1)}px,${It.toFixed(1)}px) translate(-50%,-50%)`}}let Ws=()=>{};function $u(C){let L=(C||[]).filter($=>$&&$[1]);return L.length?Ut("dl",{},L.map(([$,ft,It])=>Ut("div",{},Ut("dt",{},It&&Ut("i",{style:"background:"+It}),$),Ut("dd",{},ft)))):""}let Uc=(C,L,$,ft,It,wt)=>{let bt=Ut("input",{type:"range",min:C,max:L,step:ft,value:$,"aria-label":wt,oninput:()=>{mn(),Ht(),It(+bt.value)}}),Ht=()=>bt.style.setProperty("--p",(bt.value-C)/(L-C)*100+"%");return Ht(),bt.set=Jt=>{bt.value=Jt,Ht()},bt},am=()=>Nt>0;function si(C,L){qt=performance.now(),Y=Cn(C,0,re.length-1);let $=re[Y];ni.textContent=$.h,zn.textContent=$.t,[...$e.children].forEach((wt,bt)=>{wt.setAttribute("aria-selected",bt===Y),wt.tabIndex=bt===Y?0:-1}),q.textContent=s(`\u09A7\u09BE\u09AA ${r(Y+1)}/${r(re.length)}`,`Step ${Y+1} of ${re.length}`),Vn.disabled=!Y,Nn.textContent=Y+1<re.length?s("\u09AA\u09B0\u09C7: ","Next: ")+re[Y+1].n:s("\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Start again"),Zn.replaceChildren(),fn=($.L||[]).filter(Boolean).map(wt=>{let bt=Ut("span",{c:wt[4]?"hi":""},wt[3]);return Zn.append(bt),{p:wt.slice(0,3),e:bt,o:wt[4]||0}}).sort((wt,bt)=>bt.o-wt.o);let ft=($.pics||[]).flatMap(Je),It=[$u($.facts)];if(Ws=()=>{},Pn.replaceChildren(),Pn.hidden=!($.time||$.sun||$.walk&&c.floors>1),$.time){let wt=Ut("b",{c:"t3d"}),bt=Ut("span"),Ht=Uc(0,Dt,0,1,Yt=>{nt=Yt,Tt=Yt,pn(Yt),Ws(),oe(2)},s("\u09B8\u09AE\u09AF\u09BC","Time"));Ws=()=>{let Yt=uu(Tt,c.floors);wt.textContent=n?Yt.t[1]:Yt.t[0],bt.textContent=Ot(Tt),(document.activeElement!==Ht||Bt)&&Ht.set(Tt)};let Jt=Ut("button",{type:"button",c:"t3y",onclick:()=>{mn(),Tt=0,nt=Dt,pn(0),Ws(),oe(3)}},s("\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 \u099A\u09BE\u09B2\u09BE\u09A8","Play from start"));Pn.append(Ut("div",{c:"t3r"},Ut("div",{c:"t3u"},wt,bt,Jt),Ht)),Tt=0,nt=(e.shot||Gs,Dt)}else if($.sun){let wt=Ut("span"),bt=Jt=>{let Yt=Math.round(Jt%1*60),Vt=Math.floor(Jt);return s(`${Vt<6?"\u09B0\u09BE\u09A4":Vt<12?"\u09B8\u0995\u09BE\u09B2":Vt<15?"\u09A6\u09C1\u09AA\u09C1\u09B0":Vt<18?"\u09AC\u09BF\u0995\u09BE\u09B2":Vt<20?"\u09B8\u09A8\u09CD\u09A7\u09CD\u09AF\u09BE":"\u09B0\u09BE\u09A4"} ${r(Vt%12||12)}\u099F\u09BE${Yt?" "+r(Yt):""}`,`${Vt%12||12}${Yt?":"+String(Yt).padStart(2,"0"):""} ${Vt<12?"am":"pm"}`)},Ht=Uc(6,21,Rn.v,.5,Jt=>{Rn.v=Jt,wt.textContent=bt(Jt),je(Jt),oe(2)},s("\u09A6\u09BF\u09A8\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC","Time of day"));wt.className="t3d",wt.textContent=bt(Rn.v),Pn.append(Ut("div",{c:"t3r"},Ut("div",{c:"t3u"},wt),Ht)),$.feat.length&&It.push(Ut("ul",{},$.feat.map(Jt=>Ut("li",{},Jt))))}else $.walk?It.push(cm()):$.share&&It.push(ht?Ut("p",{c:"t3k"},[["free",s("\u0996\u09BE\u09B2\u09BF","Free")],["hold",s("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold")],["sold",s("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")]].map(([wt,bt])=>Ut("span",{},Ut("i",{style:"background:"+S[wt]}),bt))):"",la);if($.time||(Tt=nt=$.day??Dt),ft.length&&It.push(Ut("div",{c:"t3i"},ft.map(wt=>Ut("button",{type:"button",onclick:()=>fm(wt)},Ut("img",{src:wt.src,alt:s({land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE"}[wt.k],{land:"Photo of the land",top:"Land from above",front:"Picture of the building",plan:"Floor plan"}[wt.k]),loading:"lazy"}))))),$.id==="land"&&/^-?\d{1,2}\.\d+,\s*-?\d{1,3}\.\d+$/.test(t.map||"")&&It.push(Ut("a",{href:"https://www.google.com/maps?q="+t.map.replace(/\s/g,""),target:"_blank",rel:"noopener"},s("\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u099F\u09BF \u09A6\u09C7\u0996\u09C1\u09A8","See the place on a map"))),$.fine&&It.push(Ut("p",{c:"t3e"},$.fine)),pi.replaceChildren(...It.filter(Boolean)),pi.scrollTop=0,Oc.hidden=!$.walk,at.classList.toggle("wk",!!$.walk),co(),$.walk&&(It.length,Fc<0&&mo(kt.f,kt.k)),Me=1,Object.assign(ge,{a:ce.a+(($.a-ce.a+540)%360-180),p:$.p,y:($.y||0)+(m&&!$.studio&&!$.cut?$.R*.13:0),x:0,z:$.cut?c.pl/4:$.studio||$.fence?0:$.id==="roof"||$.plate?c.bz:0}),ge.r=Hs(),(L||Gs)&&Object.assign(ce,ge),pn(Tt),je($.sun?Rn.v:10),Ws(),$.walk){let wt=Math.max(0,c.rooms.findIndex(bt=>bt.t==="living"));kt.at=wt,kt.path=[],Ts(wt,null,1),Bt&&dm()}e.onstep?.($.id),oe(3)}let la=Ut("div",{c:"t3h"});function Xu(C){K=C,ot();let L=lt[C],$=L?.r,ft=$?.status||"free";if(!L)return la.replaceChildren(),oe();let It=s(`${r(L.k+1)} \u09A4\u09B2\u09BE, \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ${L.f.u}`,`Level ${L.k+1}, flat ${L.f.u}`),wt=!ht||$&&ft!=="sold";la.replaceChildren(Ut("b",{c:"t3d"},It),$u([[s("\u09B8\u09BE\u0987\u099C","Size"),$?.size?s($.size,String($.size).replace(/[০-৯]/g,bt=>sm.indexOf(bt)).replace("\u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","sq ft")):a(c.size)+s(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")],[s("\u09A6\u09BF\u0995","Side"),L.f.back?s("\u09AA\u09C7\u099B\u09A8\u09C7","Back"):s("\u09B8\u09BE\u09AE\u09A8\u09C7, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995\u09C7","Front, facing the road")],$?.price&&t.cost&&[s("\u09A6\u09BE\u09AE","Price"),l(+$.price)],ht&&[s("\u0985\u09AC\u09B8\u09CD\u09A5\u09BE","Status"),$?{free:s("\u0996\u09BE\u09B2\u09BF","Free"),hold:s("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold"),sold:s("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")}[ft]||s("\u0996\u09BE\u09B2\u09BF","Free"):s("\u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09A8\u09C7\u0987","Not listed")]]),Ut("button",{type:"button",c:"t3a",onclick:()=>{mn(),mo(lt[C].f.i,lt[C].k),si(re.findIndex(bt=>bt.id==="walk"))}},s("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside this flat")),wt&&e.onflat?Ut("button",{type:"button",c:"t3a p",onclick:()=>e.onflat(It)},s("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09A8\u09BF\u09AF\u09BC\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u09C1\u09A8","Ask about this flat")):""),om&&m&&!gi&&la.getBoundingClientRect().bottom>innerHeight&&la.scrollIntoView({block:"nearest",behavior:"smooth"}),oe()}let om=!Gs,kt={f:0,k:se,x:0,z:0,a:0,p:-4,at:0,path:[],end:null},Ss=new Mn;Ss.visible=!1,mt.add(Ss);let Fc=-1,fo=null,Oc=Ut("div",{c:"t3m",hidden:!0});Bn.append(Oc);let pr=es(c),kc=C=>typeof C=="string"?pr[+C[1]]:c.rooms[C],po=(C,L)=>{let $=c.F[kt.f];return[$.x+C,$.back?$.z+L:$.z-L]},qu=(C,L)=>{let $=c.F[kt.f];return[C-$.x,$.back?L-$.z:$.z-L]},ca=[],Yu=(C,L)=>Math.atan2(C,-L)/dn;{for(let C of zs(c,c.F[0]).doors)C.q&&ca.push([c.rooms.indexOf(C.r),c.rooms.indexOf(C.q),C.ax==="u"?[(C.a+C.b)/2,C.at]:[C.at,(C.a+C.b)/2]]);pr.forEach((C,L)=>ca.push(["b"+L,c.rooms.indexOf(C),[C.x+C.w/2+C.w*.155,0]]))}let Zu=C=>{if(typeof C=="string"){let Vt=kc(C);return{u:Vt.x+Vt.w/2,v:-.55,l:[Vt.x+Vt.w/2,-9]}}let L=kc(C),$=ca.find(Vt=>Vt[0]===C)||ca.find(Vt=>Vt[1]===C),ft=L.w*L.h<7.5&&L.t!=="foyer",It=ft?.12:.5,wt=(Vt,Xe,Ve)=>Xe+It>Ve-It?(Xe+Ve)/2:Cn(Vt,Xe+It,Ve-It),bt=L.t==="foyer"?[L.x+L.w/2,L.y+L.h-.6]:$?$[2]:[L.x,L.y],Ht=wt(bt[0],L.x,L.x+L.w),Jt=wt(bt[1],L.y,L.y+L.h),Yt=L.t==="foyer"?[L.x+L.w/2,-3]:[Ht<L.x+L.w/2?L.x+L.w:L.x,Jt<L.y+L.h/2?L.y+L.h:L.y].map((Vt,Xe)=>Vt*.62+(Xe?L.y+L.h/2:L.x+L.w/2)*.38);return ft?{u:Cn(bt[0],L.x+.12,L.x+L.w-.12),v:Cn(bt[1],L.y+.12,L.y+L.h-.12),l:[L.x+L.w/2+(L.x+L.w/2-bt[0])*.5,L.y+L.h/2+(L.y+L.h/2-bt[1])*.5]}:{u:Ht,v:Jt,l:Yt}},Ju=(C,L,$)=>{let ft=po(C,L),It=po(...$);return Yu(It[0]-ft[0],It[1]-ft[1])},Bc=C=>typeof C=="string"?-17:-11;function Ts(C,L,$){let ft=L||Zu(C),It=kt.at,wt=new Map([[It,null]]),bt=[It];for(;bt.length;){let Yt=bt.shift();if(Yt===C)break;for(let Vt of ca)for(let[Xe,Ve]of[[Vt[0],Vt[1]],[Vt[1],Vt[0]]])Xe===Yt&&!wt.has(Ve)&&(wt.set(Ve,[Yt,Vt[2]]),bt.push(Ve))}let Ht=[],Jt=C;for(;wt.get(Jt);)Ht.unshift(wt.get(Jt)[1]),Jt=wt.get(Jt)[0];if(kt.at=C,kt.path=[...Ht,[ft.u,ft.v]].map(Yt=>po(...Yt)),kt.end=ft.l?Ju(ft.u,ft.v,ft.l):null,$||Gs){let Yt=kt.path.pop();kt.x=Yt[0],kt.z=Yt[1],kt.path=[],kt.end!==null&&(kt.a=kt.end),kt.end=null,kt.p=Bc(C)}lm(),oe(3)}function mo(C,L){if(kt.f=Cn(C,0,c.F.length-1),kt.k=Cn(L,1,c.floors),Fc!==kt.f&&(Ss.traverse($=>$.geometry?.dispose?.()),Ss.clear(),Ss.add(_c(p,c,c.F[kt.f],0,2.87,1)),Fc=kt.f,fo=Up(c,c.F[kt.f],$=>{mn(),Ts($)}),Oc.replaceChildren(fo.svg)),Ss.position.y=Qe(c,kt.k),re[Y].walk){pn(Tt),je(10);let $=Math.max(0,c.rooms.findIndex(ft=>ft.t==="living"));kt.at=$,Ts($,null,1)}}let zc=Ut("div",{c:"t3r2"});function lm(){[...zc.querySelectorAll("[data-r]")].forEach(L=>L.setAttribute("aria-pressed",L.dataset.r===String(kt.at)));let C=kc(kt.at);re[Y].walk&&(ni.textContent=typeof kt.at=="string"?s("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"):Ai(C,kt.at,c.rooms))}function cm(){let C=Ut("span"),L=c.floors>1&&Uc(1,c.floors,kt.k,1,$=>{kt.k=$,C.textContent=s(r($+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+($+1)),Ss.position.y=Qe(c,$),pn(Tt),je(10),oe(4)},s("\u0995\u09CB\u09A8 \u09A4\u09B2\u09BE","Level"));return C.textContent=s(r(kt.k+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+(kt.k+1)),zc.replaceChildren(Ut("div",{c:"t3q"},c.rooms.map(($,ft)=>$.t!=="corr"&&Ut("button",{type:"button","data-r":ft,onclick:()=>{mn(),Ts(ft)}},Ai($,ft,c.rooms))),pr.map(($,ft)=>Ut("button",{type:"button","data-r":"b"+ft,onclick:()=>{mn(),Ts("b"+ft)}},s("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony")+(pr.length>1?" "+r(ft+1):"")))),c.F.length>1&&Ut("div",{c:"t3q"},c.F.map(($,ft)=>Ut("button",{type:"button","aria-pressed":ft===kt.f,onclick:It=>{mn(),mo(ft,kt.k),[...It.target.parentNode.children].forEach((wt,bt)=>wt.setAttribute("aria-pressed",bt===ft))}},s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+$.u)))),L&&(C.className="t3d",Pn.replaceChildren(Ut("div",{c:"t3r"},Ut("div",{c:"t3u"},C),L))),zc}let Ku=0;function hm(C){let L=Math.min(.08,(C-Ku)/1e3||.016);Ku=C;let $=0,ft=(wt,bt)=>{let Ht=(wt-kt.a+540)%360-180;return kt.a+=Math.abs(Ht)<.3?Ht:Ht*Math.min(1,L*bt),Math.abs(Ht)>.3};if(kt.path.length){let[wt,bt]=kt.path[0],Ht=wt-kt.x,Jt=bt-kt.z,Yt=Math.hypot(Ht,Jt),Vt=2.3*L;Yt<=Vt?(kt.x=wt,kt.z=bt,kt.path.shift()):(kt.x+=Ht/Yt*Vt,kt.z+=Jt/Yt*Vt,Yt>.25&&ft(Yu(Ht,Jt),5)),$=1}else kt.end!==null&&(kt.p+=(Bc(kt.at)-kt.p)*.1,ft(kt.end,5)||(kt.end=null),$=1);v.position.set(kt.x,Qe(c,kt.k)+1.58,kt.z+c.bz);let It=Math.cos(kt.p*dn);if(v.lookAt(kt.x+Math.sin(kt.a*dn)*It,v.position.y+Math.sin(kt.p*dn),kt.z+c.bz-Math.cos(kt.a*dn)*It),fo){let[wt,bt]=qu(kt.x,kt.z);fo.set(wt,bt,kt.a)}return $}function um(C){let L=E.getBoundingClientRect(),$=new Hr;$.setFromCamera(new de((C.clientX-L.left)/L.width*2-1,1-(C.clientY-L.top)/L.height*2),v);let ft=$.ray.origin,It=$.ray.direction,wt=Qe(c,kt.k);if(It.y>-.03)return;let bt=(wt-ft.y)/It.y,[Ht,Jt]=qu(ft.x+It.x*bt,ft.z+It.z*bt-c.bz),Yt=c.rooms.findIndex(Ve=>Ht>Ve.x&&Ht<Ve.x+Ve.w&&Jt>Ve.y&&Jt<Ve.y+Ve.h);if(Yt<0)return;let Vt=c.rooms[Yt],Xe=(Ve,Oi,Jn)=>Jn-Oi<1?(Oi+Jn)/2:Cn(Ve,Oi+.45,Jn-.45);mn(),Ts(Yt,{u:Xe(Ht,Vt.x,Vt.x+Vt.w),v:Xe(Jt,Vt.y,Vt.y+Vt.h)})}let Fi=new Map,ha=!1,go=0,ua=0,gi=!1,ju=()=>gi||!m||e.free;E.addEventListener("pointerdown",C=>{Fi.set(C.pointerId,[C.clientX,C.clientY]),ua=0,ha=!0;try{E.setPointerCapture(C.pointerId)}catch{}if(Fi.size===2){let[L,$]=[...Fi.values()];go=Math.hypot(L[0]-$[0],L[1]-$[1])/Me}}),E.addEventListener("pointermove",C=>{let L=Fi.get(C.pointerId);if(!L)return;let $=C.clientX-L[0],ft=C.clientY-L[1];if(Fi.set(C.pointerId,[C.clientX,C.clientY]),ua+=Math.abs($)+Math.abs(ft),ua>6&&Bt&&mn(),Fi.size===2){let[It,wt]=[...Fi.values()],bt=Math.hypot(It[0]-wt[0],It[1]-wt[1]);Me=Cn(go?bt/go:1,.4,1);let Ht=Cn(1/Math.max(.01,bt/(go*1)),.35,1.5);Me=Ht,ge.r=Hs()*Ht}else if(re[Y].walk)kt.a-=$*.2,kt.path=[],kt.end=null,ju()&&(kt.p=Cn(kt.p+ft*.16,-50,40));else{ge.a-=$*.32;let It=re[Y];(ju()||Math.abs($)<Math.abs(ft)*0)&&(ge.p=Cn(ge.p+ft*.25,It.cut?-2:3,84)),ce.a+=(ge.a-ce.a)*.5}oe(3)});let Qu=C=>{let L=Fi.get(C.pointerId);if(Fi.delete(C.pointerId),ha=Fi.size>0,L&&ua<8&&re[Y].share&&C.type==="pointerup"){let $=E.getBoundingClientRect(),ft=new Hr;ft.setFromCamera(new de((C.clientX-$.left)/$.width*2-1,1-(C.clientY-$.top)/$.height*2),v);let It=ft.intersectObject(w)[0];It&&(mn(),Xu(It.instanceId))}else L&&ua<8&&re[Y].walk&&C.type==="pointerup"&&um(C)};E.addEventListener("pointerup",Qu),E.addEventListener("pointercancel",Qu),E.addEventListener("wheel",C=>{!gi&&!e.free&&!C.ctrlKey||(C.preventDefault(),Me=Cn(Me*Math.exp(C.deltaY*.001),.3,1.5),ge.r=Hs()*Me,oe(3))},{passive:!1}),E.addEventListener("dblclick",()=>{Me=Me<.8?1:.55,ge.r=Hs()*Me,oe(3)}),$e.addEventListener("keydown",C=>{let L={ArrowRight:1,ArrowLeft:-1}[C.key];L&&(C.preventDefault(),mn(),si(Y+L),$e.children[Y].focus())});function Vc(){Gn.textContent=Bt?s("\u09A5\u09BE\u09AE\u09BE\u09A8","Pause"):s("\u09A8\u09BF\u099C\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8","Play the tour"),Gn.setAttribute("aria-pressed",!!Bt)}let td=()=>{if(Y+1>=re.length)return mn();si(Y+1),Bt=setTimeout(td,re[Y].walk?34e3:re[Y].time?13e3:7500)};function dm(){let C=["dining","living","b","master","kitchen","bed"].map(ft=>ft==="b"?pr.length?"b0":-1:c.rooms.findIndex(It=>It.t===ft)).filter(ft=>ft!==-1),L=0,$=()=>{!Bt||!re[Y].walk||L>=C.length||(Ts(C[L++]),setTimeout($,5400))};setTimeout($,1200)}function ed(){Y===re.length-1&&si(0),Bt=setTimeout(td,re[Y].time?9e3:5500),Vc(),oe()}function mn(){Bt&&(clearTimeout(Bt),Bt=0,Vc())}Vc();let nd=()=>{ls.textContent=gi?s("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Exit full screen"):s("\u09AA\u09C1\u09B0\u09CB \u09AA\u09B0\u09CD\u09A6\u09BE","Full screen")};function Gc(){gi=!gi,at.classList.toggle("full",gi),document.documentElement.classList.toggle("t3lock",gi),gi?at.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{}),nd(),setTimeout(oa,60)}nd();let id=()=>{!document.fullscreenElement&&gi&&Gc()},sd=C=>{C.key==="Escape"&&gi&&!document.fullscreenElement&&Gc()};document.addEventListener("fullscreenchange",id),addEventListener("keydown",sd);function fm(C){let L=Ut("dialog",{c:"t3x"},Ut("img",{src:C.src,alt:""}),Ut("button",{type:"button",c:"t3a p",onclick:()=>L.close()},s("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close")));L.addEventListener("close",()=>L.remove()),L.addEventListener("click",$=>{$.target===L&&L.close()}),at.append(L),L.showModal()}let rd=()=>{mn(),im({el:Ut,T:s,wrap:at,cv:E,sf:M,nm:d,ar:u,bn:r,num:a,dec:o,money:h,s:c,d:t,phone:e.phone,steps:re.map(C=>C.id),logo:"/logo.svg",open(C,L){Ke={c0:Y,dp:g.getPixelRatio(),hr:Rn.v,z:Me},cancelAnimationFrame(Lt),Lt=0,Me=1,E.style.objectFit="contain",Zn.style.visibility="hidden",g.setPixelRatio(1),g.setSize(C,L,!1),T.size(C,L),v.aspect=C/L},frame(C,L){let $=re.findIndex(wt=>wt.id===C.step);($!==Y||Ke.f)&&(Ke.f=0,si($,!0),cancelAnimationFrame(Lt),Lt=0,pe.forEach(wt=>{wt[0]=wt[1]*(re[Y].gap||0)}),re[Y].cut===void 0&&pn(C.day??re[Y].day??Dt));let ft=re[Y];C.day!==void 0&&pn(C.day),C.hour!==void 0&&je(C.hour),co();let It=Hs();if(pe.forEach((wt,bt)=>{Ct[bt].position.y=wt[0],At[bt]&&(At[bt].position.y=wt[0])}),_t.visible&&(Ft.position.y=ie+pe[c.floors+1][0]),ft.walk){let wt=Zu(C.room),[bt,Ht]=po(wt.u,wt.v),Jt=Ju(wt.u,wt.v,wt.l)+(C.yaw||0),Yt=(C.pitch??Bc(C.room))*dn,Vt=Qe(c,kt.k)+1.55,Xe=C.go||0;v.position.set(bt+Math.sin(Jt*dn)*Xe,Vt,Ht+c.bz-Math.cos(Jt*dn)*Xe),v.lookAt(v.position.x+Math.sin(Jt*dn)*Math.cos(Yt),Vt+Math.sin(Yt),v.position.z-Math.cos(Jt*dn)*Math.cos(Yt))}else{let wt=(ft.a+(C.a||0))*dn,bt=(C.p??ft.p)*dn,Ht=It*(C.r||1),Jt=(ft.y||0)+(C.y||0),Yt=ft.cut?c.pl/4:ft.studio||ft.fence?0:ft.id==="roof"||ft.plate?c.bz:0;v.position.set(Math.sin(wt)*Math.cos(bt)*Ht,Math.max(.7,Jt+Math.sin(bt)*Ht),Yt+Math.cos(wt)*Math.cos(bt)*Ht),v.lookAt(0,Jt,Yt)}if(Wu(v.position.length()),U.position.copy(v.position),V.position.copy(v.position),g.shadowMap.needsUpdate=!0,L<2)en(),T.move(A,v);else{let wt=T.N;for(T.N=L,T.n=0,Hn=!0;T.step(A,v,ze,Be.walk?.55:Be.st?.7:1.3););T.show(),T.N=wt}},rooms:["living","master","dining","kitchen"].map(C=>c.rooms.findIndex(L=>L.t===C)).filter(C=>C>=0),balcony:pr.length?"b0":null,END:Dt,close(){let C=Ke;Ke=null,E.style.objectFit="",Zn.style.visibility="",Me=C.z,g.setPixelRatio(C.dp),en(),Rn.v=C.hr,oa(),si(C.c0,!0),oe(3)}})},ad=new ResizeObserver(oa),od=new IntersectionObserver(C=>{Qt=C[0].isIntersecting,Qt?oe(3):mn()});return ad.observe(Bn),od.observe(Bn),oa(),si(Math.max(0,re.findIndex(C=>C.id===e.step)),!0),{shape:c,steps:re.map(C=>C.id),go:C=>si(typeof C=="string"?re.findIndex(L=>L.id===C):C),play:ed,day:C=>{nt=Tt=C,pn(C),Ws(),oe(3)},sun:C=>{Rn.v=C,je(C),oe(3)},choose:Xu,film:rd,step:()=>re[Y].id,walk:C=>Ts(C),enter:mo,eye:kt,ready:()=>M||T.n>=T.N&&!am(),shot(C,L=1200,$=800,ft){let It=Y,wt=g.getPixelRatio(),bt=re.findIndex(Jt=>Jt.id===C);if(si(bt<0?Y:bt,!0),ft?.hour&&je(ft.hour),pe.forEach(Jt=>{Jt[0]=Jt[1]*(re[Y].gap||0)}),Tt=nt,pn(Tt),g.setPixelRatio(1),g.setSize(L,$,!1),v.aspect=L/$,co(),ge.r=Hs(),Object.assign(ce,ge),cancelAnimationFrame(Lt),Lt=0,ho(),cancelAnimationFrame(Lt),Lt=0,M)g.render(A,v,1);else{let Jt=g.getDrawingBufferSize(new de);T.size(Jt.x,Jt.y),Hu(!0)}let Ht=document.createElement("canvas");return Ht.width=L,Ht.height=$,Ht.getContext("2d").drawImage(E,0,0),g.setPixelRatio(wt),oa(),si(It,!0),Ht},destroy(){ae=!0,mn(),cancelAnimationFrame(Lt),ad.disconnect(),od.disconnect(),document.removeEventListener("fullscreenchange",id),removeEventListener("keydown",sd),document.documentElement.classList.remove("t3lock"),A.traverse(C=>{C.geometry?.dispose?.()}),W.dispose(),T?.dispose(),g.dispose(),g.forceContextLoss?.(),at.remove()}}}function by(i,t,e={}){document.getElementById("t3css")||document.head.append(Ut("style",{id:"t3css",textContent:xu}));let n=e.lang==="en",s=(u,f)=>n?f:u,r=(t.imgs||[]).filter(u=>u.k==="draw"||u.k==="plan"),a=t.hid==="1"?[]:mu(t,e.lang),o=u=>{let f=Ut("div");return f.innerHTML=u.svg,f.firstChild},l=(u,f)=>{let _=Ut("a",{href:URL.createObjectURL(u),download:f});document.body.append(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(_.href),2e4)},h="VPD-"+(t.nameEn||"noksha").replace(/[^\w]+/g,"-"),c=async(u,f)=>{let _=u.textContent;u.disabled=!0,u.textContent=s("\u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7\u2026","Preparing\u2026");try{await f()}catch(p){console.error(p),u.textContent=s("\u09B9\u09B2\u09CB \u09A8\u09BE, \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09AA\u09C1\u09A8","Failed, tap again"),setTimeout(()=>{u.textContent=_},2500),u.disabled=!1;return}u.textContent=_,u.disabled=!1};function d(u){let f=[...r,...a],_=1,p=Ut("div",{c:"n3z"}),m=Ut("b"),g=()=>{let v=f[u];_=1;let x=v.svg?o(v):Ut("img",{src:v.src,alt:""});x.style.width="100%",p.replaceChildren(x),p.scrollTo(0,0),m.textContent=v.svg?`${v.no}  ${v.title}`:s("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing"),T.hidden=!v.svg},M=v=>{let x=p.firstChild,y=(p.scrollLeft+p.clientWidth/2)/p.scrollWidth,I=(p.scrollTop+p.clientHeight/2)/p.scrollHeight;_=Cn(_*v,1,5),x.style.width=_*100+"%",p.scrollLeft=y*p.scrollWidth-p.clientWidth/2,p.scrollTop=I*p.scrollHeight-p.clientHeight/2},E=(v,x,y="",I)=>Ut("button",{type:"button",c:"t3a "+y,onclick:x,"aria-label":I},v),T=E(s("\u099B\u09AC\u09BF \u09A8\u09BE\u09AE\u09BE\u09A8","Save image"),v=>c(v.target,async()=>{let x=f[u],y=await yc(x.svg);l(await new Promise(I=>y.toBlob(I,"image/png")),`${h}-${x.no}.png`)})),A=Ut("dialog",{c:"n3d"},Ut("header",{},m,E(s("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close"),()=>A.close())),p,Ut("footer",{},E(s("\u0986\u0997\u09C7","Back"),()=>{u=(u+f.length-1)%f.length,g()}),E("\u2212",()=>M(1/1.5),"",s("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Zoom out")),E("+",()=>M(1.5),"",s("\u09AC\u09A1\u09BC \u0995\u09B0\u09C1\u09A8","Zoom in")),T,E(s("\u09AA\u09B0\u09C7","Next"),()=>{u=(u+1)%f.length,g()},"p")));A.addEventListener("close",()=>{A.remove(),document.documentElement.classList.remove("t3lock")}),document.body.append(A),A.showModal(),document.documentElement.classList.add("t3lock"),g(),innerWidth<700&&setTimeout(()=>{M(2.1),p.scrollLeft=0,p.scrollTop=0},60)}return i.replaceChildren(Ut("div",{c:"n3g"},r.map((u,f)=>Ut("button",{type:"button",onclick:()=>d(f)},Ut("img",{src:u.src,alt:"",loading:"lazy"}),Ut("span",{},s("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing")))),a.map((u,f)=>Ut("button",{type:"button",onclick:()=>d(r.length+f)},o(u),Ut("span",{},u.title)))),a.length?Ut("div",{c:"n3b"},Ut("button",{type:"button",c:"n3p",onclick:u=>c(u.target,async()=>l(await gu(a),h+".pdf"))},s("\u09B8\u09AC \u09A8\u0995\u09B6\u09BE PDF-\u098F \u09A8\u09BE\u09AE\u09BE\u09A8","Save all drawings as PDF"))):""),{list:a}}window.VPD3D={fits:dp,roofPlan:rr,mount:My,gallery:by,sheets:mu,autoRooms:hu,toCanvas:yc,toPdf:gu,ok:_y,parse:up,pub3:pp,shape:jr,walls:Fp,IMG:hp,RAIL:cp,ROOM:Kr};})();
