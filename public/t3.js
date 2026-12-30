(()=>{var Ph=0,Wl=1,Lh=2;var us=1,Dh=2,Zs=3,Qi=0,rn=1,Xn=2,ds=0,Js=1,$l=2,Xl=3,ql=4,Nh=5;var fs=100,Uh=101,Fh=102,Oh=103,Bh=104,kh=200,zh=201,Vh=202,Gh=203,Yl=204,Zl=205,Hh=206,Wh=207,$h=208,Xh=209,qh=210,Yh=211,Zh=212,Jh=213,Kh=214,La=0,Da=1,Na=2,Bs=3,Ua=4,Fa=5,Oa=6,Ba=7,Jl=0,jh=1,Qh=2,yi=0,Kl=1,jl=2,Ql=3,tc=4,ec=5,nc=6,zr=7;var ic=300,Fi=301,ts=302,Vr=303,Gr=304,ka=1e3,ui=1001,za=1002,Ve=1003,lo=1004;var sc=1005;var bn=1006,tu=1007;var ps=1008;var Rn=1009,rc=1010,ac=1011,Ks=1012,co=1013,ei=1014,Un=1015,ni=1016,ho=1017,uo=1018,ms=1020,oc=35902,lc=35899,cc=1021,hc=1022,ii=1023,fi=1026,vi=1027,fo=1028,po=1029,es=1030,mo=1031;var go=1033,Hr=33776,Wr=33777,$r=33778,Xr=33779,xo=35840,_o=35841,yo=35842,vo=35843,Mo=36196,bo=37492,So=37496,wo=37488,To=37489,qr=37490,Ao=37491,Eo=37808,Ro=37809,Co=37810,Io=37811,Po=37812,Lo=37813,Do=37814,No=37815,Uo=37816,Fo=37817,Oo=37818,Bo=37819,ko=37820,zo=37821,Vo=36492,Go=36494,Ho=36495,Wo=36283,$o=36284,Yr=36285,Xo=36286;var gr=2300,Va=2301,Ca=2302,Fl=2303,Ol=2400,Bl=2401,kl=2402;var eu=3200;var qo=0,nu=1,Oi="",un="srgb",xr="srgb-linear",_r="linear",Ee="srgb";var Ia=7680;var iu=519,su=512,ru=513,au=514,uc=515,ou=516,lu=517,dc=518,fc=519,cu=35044;var pc="300 es",Gn=2e3,ks=2001;function Dd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nd.Float16Array=Float16Array);function Ud(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function zs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function hu(){let s=zs("canvas");return s.style.display="block",s}var th={},Vs=null;function mc(...s){let t="THREE."+s.shift();Vs?Vs("log",t,...s):console.log(t,...s)}function uu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ee(...s){s=uu(s);let t="THREE."+s.shift();if(Vs)Vs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function jt(...s){s=uu(s);let t="THREE."+s.shift();if(Vs)Vs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function di(...s){let t=s.join(" ");t in th||(th[t]=!0,ee(...s))}function du(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var fu={[La]:La,[Na]:Oa,[Ua]:Ua,[Bs]:Fa,[Da]:Da,[Oa]:Na,[Ba]:Ba,[Fa]:Bs},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dl=Math.PI/180,Ga=180/Math.PI;function Zr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function _e(s,t,e){return Math.max(t,Math.min(e,s))}function Fd(s,t){return(s%t+t)%t}function fl(s,t,e){return(1-e)*s+e*t}function Yo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function gc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Od(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Bd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ue=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],u=n[i+1],l=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(d!==g||c!==h||u!==f||l!==m){let p=c*h+u*f+l*m+d*g;p<0&&(h=-h,f=-f,m=-m,g=-g,p=-p);let _=1-o;if(p<.9995){let S=Math.acos(p),C=Math.sin(S);_=Math.sin(_*S)/C,o=Math.sin(o*S)/C,c=c*_+h*o,u=u*_+f*o,l=l*_+m*o,d=d*_+g*o}else{c=c*_+h*o,u=u*_+f*o,l=l*_+m*o,d=d*_+g*o;let S=1/Math.sqrt(c*c+u*u+l*l+d*d);c*=S,u*=S,l*=S,d*=S}}t[e]=c,t[e+1]=u,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],u=n[i+2],l=n[i+3],d=r[a],h=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+l*d+c*f-u*h,t[e+1]=c*m+l*h+u*d-o*f,t[e+2]=u*m+l*f+o*h-c*d,t[e+3]=l*m-o*d-c*h-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,u=o(n/2),l=o(i/2),d=o(r/2),h=c(n/2),f=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=h*l*d+u*f*m,this._y=u*f*d-h*l*m,this._z=u*l*m+h*f*d,this._w=u*l*d-h*f*m;break;case"YXZ":this._x=h*l*d+u*f*m,this._y=u*f*d-h*l*m,this._z=u*l*m-h*f*d,this._w=u*l*d+h*f*m;break;case"ZXY":this._x=h*l*d-u*f*m,this._y=u*f*d+h*l*m,this._z=u*l*m+h*f*d,this._w=u*l*d-h*f*m;break;case"ZYX":this._x=h*l*d-u*f*m,this._y=u*f*d+h*l*m,this._z=u*l*m-h*f*d,this._w=u*l*d+h*f*m;break;case"YZX":this._x=h*l*d+u*f*m,this._y=u*f*d+h*l*m,this._z=u*l*m-h*f*d,this._w=u*l*d-h*f*m;break;case"XZY":this._x=h*l*d-u*f*m,this._y=u*f*d-h*l*m,this._z=u*l*m+h*f*d,this._w=u*l*d+h*f*m;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],u=e[2],l=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(l-c)*f,this._y=(r-u)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(l-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+u)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-u)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+l)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+u)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,u=e._z,l=e._w;return this._x=n*l+a*o+i*u-r*c,this._y=i*l+a*c+r*o-n*u,this._z=r*l+a*u+n*c-i*o,this._w=a*l-n*o-i*c-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let u=Math.acos(o),l=Math.sin(u);c=Math.sin(c*u)/l,e=Math.sin(e*u)/l,this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+i*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,u=2*(a*i-o*n),l=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+c*u+a*d-o*l,this.y=n+c*l+o*u-r*d,this.z=i+c*d+r*l-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pl.copy(this).projectOnVector(t),this.sub(pl)}reflect(t){return this.sub(pl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pl=new rt,eh=new Hn,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,u)}set(t,e,n,i,r,a,o,c,u){let l=this.elements;return l[0]=t,l[1]=i,l[2]=o,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],l=n[4],d=n[7],h=n[2],f=n[5],m=n[8],g=i[0],p=i[3],_=i[6],S=i[1],C=i[4],b=i[7],E=i[2],T=i[5],x=i[8];return r[0]=a*g+o*S+c*E,r[3]=a*p+o*C+c*T,r[6]=a*_+o*b+c*x,r[1]=u*g+l*S+d*E,r[4]=u*p+l*C+d*T,r[7]=u*_+l*b+d*x,r[2]=h*g+f*S+m*E,r[5]=h*p+f*C+m*T,r[8]=h*_+f*b+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8];return e*a*l-e*o*u-n*r*l+n*o*c+i*r*u-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8],d=l*a-o*u,h=o*c-l*r,f=u*r-a*c,m=e*d+n*h+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=d*g,t[1]=(i*u-l*n)*g,t[2]=(o*n-i*a)*g,t[3]=h*g,t[4]=(l*e-i*c)*g,t[5]=(i*r-o*e)*g,t[6]=f*g,t[7]=(n*c-u*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*o)+a+t,-i*u,i*c,-i*(-u*a+c*o)+o+e,0,0,1),this}scale(t,e){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ml.makeScale(t,e)),this}rotate(t){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ml.makeRotation(-t)),this}translate(t,e){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ml=new se,nh=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){let s={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(i.r=Li(i.r),i.g=Li(i.g),i.b=Li(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(i.r=Os(i.r),i.g=Os(i.g),i.b=Os(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?_r:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[xr]:{primaries:t,whitePoint:n,transfer:_r,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),s}var xe=kd();function Li(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Os(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bs,Ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=zs("canvas")),bs.width=t.width,bs.height=t.height;let i=bs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Li(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zd=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Zr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(gl(i[a].image)):r.push(gl(i[a]))}else r=gl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function gl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ha.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Vd=0,xl=new rt,_n=class s extends pi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ui,i=ui,r=bn,a=ps,o=ii,c=Rn,u=s.DEFAULT_ANISOTROPY,l=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Zr(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xl).x}get height(){return this.source.getSize(xl).y}get depth(){return this.source.getSize(xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ka:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ka:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=ic;_n.DEFAULT_ANISOTROPY=1;var Le=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,u=c[0],l=c[4],d=c[8],h=c[1],f=c[5],m=c[9],g=c[2],p=c[6],_=c[10];if(Math.abs(l-h)<.01&&Math.abs(d-g)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+h)<.1&&Math.abs(d+g)<.1&&Math.abs(m+p)<.1&&Math.abs(u+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(u+1)/2,b=(f+1)/2,E=(_+1)/2,T=(l+h)/4,x=(d+g)/4,w=(m+p)/4;return C>b&&C>E?C<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(C),i=T/n,r=x/n):b>E?b<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(b),n=T/i,r=w/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=x/r,i=w/r),this.set(n,i,r,e),this}let S=Math.sqrt((p-m)*(p-m)+(d-g)*(d-g)+(h-l)*(h-l));return Math.abs(S)<.001&&(S=1),this.x=(p-m)/S,this.y=(d-g)/S,this.z=(h-l)/S,this.w=Math.acos((u+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wa=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=t,c.height=e,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Wa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yr=class extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $a=class extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,c,u,l,d,h,f,m,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,u,l,d,h,f,m,g,p)}set(t,e,n,i,r,a,o,c,u,l,d,h,f,m,g,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=u,_[6]=l,_[10]=d,_[14]=h,_[3]=f,_[7]=m,_[11]=g,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),u=Math.sin(i),l=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*l,f=a*d,m=o*l,g=o*d;e[0]=c*l,e[4]=-c*d,e[8]=u,e[1]=f+m*u,e[5]=h-g*u,e[9]=-o*c,e[2]=g-h*u,e[6]=m+f*u,e[10]=a*c}else if(t.order==="YXZ"){let h=c*l,f=c*d,m=u*l,g=u*d;e[0]=h+g*o,e[4]=m*o-f,e[8]=a*u,e[1]=a*d,e[5]=a*l,e[9]=-o,e[2]=f*o-m,e[6]=g+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*l,f=c*d,m=u*l,g=u*d;e[0]=h-g*o,e[4]=-a*d,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*l,e[9]=g-h*o,e[2]=-a*u,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*l,f=a*d,m=o*l,g=o*d;e[0]=c*l,e[4]=m*u-f,e[8]=h*u+g,e[1]=c*d,e[5]=g*u+h,e[9]=f*u-m,e[2]=-u,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,f=a*u,m=o*c,g=o*u;e[0]=c*l,e[4]=g-h*d,e[8]=m*d+f,e[1]=d,e[5]=a*l,e[9]=-o*l,e[2]=-u*l,e[6]=f*d+m,e[10]=h-g*d}else if(t.order==="XZY"){let h=a*c,f=a*u,m=o*c,g=o*u;e[0]=c*l,e[4]=-d,e[8]=u*l,e[1]=h*d+g,e[5]=a*l,e[9]=f*d-m,e[2]=m*d-f,e[6]=o*l,e[10]=g*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,Hd)}lookAt(t,e,n){let i=this.elements;return Pn.subVectors(t,e),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Hi.crossVectors(n,Pn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Hi.crossVectors(n,Pn)),Hi.normalize(),ia.crossVectors(Pn,Hi),i[0]=Hi.x,i[4]=ia.x,i[8]=Pn.x,i[1]=Hi.y,i[5]=ia.y,i[9]=Pn.y,i[2]=Hi.z,i[6]=ia.z,i[10]=Pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],l=n[1],d=n[5],h=n[9],f=n[13],m=n[2],g=n[6],p=n[10],_=n[14],S=n[3],C=n[7],b=n[11],E=n[15],T=i[0],x=i[4],w=i[8],N=i[12],I=i[1],z=i[5],q=i[9],B=i[13],V=i[2],Y=i[6],it=i[10],D=i[14],F=i[3],G=i[7],Z=i[11],yt=i[15];return r[0]=a*T+o*I+c*V+u*F,r[4]=a*x+o*z+c*Y+u*G,r[8]=a*w+o*q+c*it+u*Z,r[12]=a*N+o*B+c*D+u*yt,r[1]=l*T+d*I+h*V+f*F,r[5]=l*x+d*z+h*Y+f*G,r[9]=l*w+d*q+h*it+f*Z,r[13]=l*N+d*B+h*D+f*yt,r[2]=m*T+g*I+p*V+_*F,r[6]=m*x+g*z+p*Y+_*G,r[10]=m*w+g*q+p*it+_*Z,r[14]=m*N+g*B+p*D+_*yt,r[3]=S*T+C*I+b*V+E*F,r[7]=S*x+C*z+b*Y+E*G,r[11]=S*w+C*q+b*it+E*Z,r[15]=S*N+C*B+b*D+E*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],u=t[13],l=t[2],d=t[6],h=t[10],f=t[14],m=t[3],g=t[7],p=t[11],_=t[15],S=c*f-u*h,C=o*f-u*d,b=o*h-c*d,E=a*f-u*l,T=a*h-c*l,x=a*d-o*l;return e*(g*S-p*C+_*b)-n*(m*S-p*E+_*T)+i*(m*C-g*E+_*x)-r*(m*b-g*T+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],c=t[2],u=t[6],l=t[10];return e*(a*l-o*u)-n*(r*l-o*c)+i*(r*u-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],u=t[7],l=t[8],d=t[9],h=t[10],f=t[11],m=t[12],g=t[13],p=t[14],_=t[15],S=e*o-n*a,C=e*c-i*a,b=e*u-r*a,E=n*c-i*o,T=n*u-r*o,x=i*u-r*c,w=l*g-d*m,N=l*p-h*m,I=l*_-f*m,z=d*p-h*g,q=d*_-f*g,B=h*_-f*p,V=S*B-C*q+b*z+E*I-T*N+x*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/V;return t[0]=(o*B-c*q+u*z)*Y,t[1]=(i*q-n*B-r*z)*Y,t[2]=(g*x-p*T+_*E)*Y,t[3]=(h*T-d*x-f*E)*Y,t[4]=(c*I-a*B-u*N)*Y,t[5]=(e*B-i*I+r*N)*Y,t[6]=(p*b-m*x-_*C)*Y,t[7]=(l*x-h*b+f*C)*Y,t[8]=(a*q-o*I+u*w)*Y,t[9]=(n*I-e*q-r*w)*Y,t[10]=(m*T-g*b+_*S)*Y,t[11]=(d*b-l*T-f*S)*Y,t[12]=(o*N-a*z-c*w)*Y,t[13]=(e*z-n*N+i*w)*Y,t[14]=(g*C-m*E-p*S)*Y,t[15]=(l*E-d*C+h*S)*Y,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,u=r*a,l=r*o;return this.set(u*a+n,u*o-i*c,u*c+i*o,0,u*o+i*c,l*o+n,l*c-i*a,0,u*c-i*o,l*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,u=r+r,l=a+a,d=o+o,h=r*u,f=r*l,m=r*d,g=a*l,p=a*d,_=o*d,S=c*u,C=c*l,b=c*d,E=n.x,T=n.y,x=n.z;return i[0]=(1-(g+_))*E,i[1]=(f+b)*E,i[2]=(m-C)*E,i[3]=0,i[4]=(f-b)*T,i[5]=(1-(h+_))*T,i[6]=(p+S)*T,i[7]=0,i[8]=(m+C)*x,i[9]=(p-S)*x,i[10]=(1-(h+g))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ss.set(i[0],i[1],i[2]).length(),o=Ss.set(i[4],i[5],i[6]).length(),c=Ss.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Jn.copy(this);let u=1/a,l=1/o,d=1/c;return Jn.elements[0]*=u,Jn.elements[1]*=u,Jn.elements[2]*=u,Jn.elements[4]*=l,Jn.elements[5]*=l,Jn.elements[6]*=l,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,i,r,a,o=Gn,c=!1){let u=this.elements,l=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),m,g;if(c)m=r/(a-r),g=a*r/(a-r);else if(o===Gn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ks)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Gn,c=!1){let u=this.elements,l=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),m,g;if(c)m=1/(a-r),g=a/(a-r);else if(o===Gn)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===ks)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=l,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=m,u[14]=g,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ss=new rt,Jn=new me,Gd=new rt(0,0,0),Hd=new rt(1,1,1),Hi=new rt,ia=new rt,Pn=new rt,sh=new me,rh=new Hn,Di=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],u=i[5],l=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,f),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rh.setFromEuler(this),this.setFromQuaternion(rh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wd=0,ah=new rt,ws=new Hn,Ei=new me,sa=new rt,hr=new rt,$d=new rt,Xd=new Hn,oh=new rt(1,0,0),lh=new rt(0,1,0),ch=new rt(0,0,1),hh={type:"added"},qd={type:"removed"},Ts={type:"childadded",child:null},_l={type:"childremoved",child:null},yl=!0,vl=!0,En=class s extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new rt,e=new Di,n=new Hn,i=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new me},normalMatrix:{value:new se}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=yl,this.matrixWorldAutoUpdate=vl,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(oh,t)}rotateY(t){return this.rotateOnAxis(lh,t)}rotateZ(t){return this.rotateOnAxis(ch,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(oh,t)}translateY(t){return this.translateOnAxis(lh,t)}translateZ(t){return this.translateOnAxis(ch,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sa.copy(t):sa.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(hr,sa,this.up):Ei.lookAt(sa,hr,this.up),this.quaternion.setFromRotationMatrix(Ei),i&&(Ei.extractRotation(i.matrixWorld),ws.setFromRotationMatrix(Ei),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qd),_l.child=t,this.dispatchEvent(_l),_l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hh),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hr,Xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){let d=c[u];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),u=a(t.textures),l=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let u in o){let l=o[u];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vl=t}};En.DEFAULT_UP=new rt(0,1,0);var sn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yd={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),_=this._getHandJoint(u,g);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let l=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=l.position.distanceTo(d.position),f=.02,m=.005;u.inputState.pinching&&h>f+m?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&h<=f-m&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yd)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},rs={h:0,s:0,l:0};function Ml(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Fd(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ml(a,r,t+1/3),this.g=Ml(a,r,t),this.b=Ml(a,r,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return xe.workingToColorSpace(xn.copy(this),t),Math.round(_e(xn.r*255,0,255))*65536+Math.round(_e(xn.g*255,0,255))*256+Math.round(_e(xn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(xn.copy(this),e);let n=xn.r,i=xn.g,r=xn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,u,l=(o+a)/2;if(o===a)c=0,u=0;else{let d=a-o;switch(u=l<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=u,t.l=l,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=un){xe.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,i=xn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(rs),Kn.s===0&&(Kn.h=rs.h),rs.s===0&&(rs.h=Kn.h);let n=fl(Kn.h,rs.h,e),i=fl(Kn.s,rs.s,e),r=fl(Kn.l,rs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Jt;Jt.NAMES=pu;var vr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new rt,Ri=new rt,bl=new rt,Ci=new rt,As=new rt,Es=new rt,uh=new rt,Sl=new rt,wl=new rt,Tl=new rt,Al=new Le,El=new Le,Rl=new Le,Mr=class s{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),jn.subVectors(t,e),i.cross(jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){jn.subVectors(i,e),Ri.subVectors(n,e),bl.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(Ri),c=jn.dot(bl),u=Ri.dot(Ri),l=Ri.dot(bl),d=a*u-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(u*c-o*l)*h,m=(a*l-o*c)*h;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(a,Ci.y),c.addScaledVector(o,Ci.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Al.setScalar(0),El.setScalar(0),Rl.setScalar(0),Al.fromBufferAttribute(t,e),El.fromBufferAttribute(t,n),Rl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(El,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(t,e,n,i){return jn.subVectors(n,e),Ri.subVectors(t,e),jn.cross(Ri).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ri.subVectors(this.a,this.b),jn.cross(Ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;As.subVectors(i,n),Es.subVectors(r,n),Sl.subVectors(t,n);let c=As.dot(Sl),u=Es.dot(Sl);if(c<=0&&u<=0)return e.copy(n);wl.subVectors(t,i);let l=As.dot(wl),d=Es.dot(wl);if(l>=0&&d<=l)return e.copy(i);let h=c*d-l*u;if(h<=0&&c>=0&&l<=0&&c-l>0)return a=c/(c-l),e.copy(n).addScaledVector(As,a);Tl.subVectors(t,r);let f=As.dot(Tl),m=Es.dot(Tl);if(m>=0&&f<=m)return e.copy(r);let g=f*u-c*m;if(g<=0&&u>=0&&m<=0)return o=u/(u-m),e.copy(n).addScaledVector(Es,o);let p=l*m-f*d;if(p<=0&&d-l>=0&&f-m>=0)return uh.subVectors(r,i),o=(d-l)/(d-l+(f-m)),e.copy(i).addScaledVector(uh,o);let _=1/(p+g+h);return a=g*_,o=h*_,e.copy(n).addScaledVector(As,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ra.copy(n.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ur),aa.subVectors(this.max,ur),Rs.subVectors(t.a,ur),Cs.subVectors(t.b,ur),Is.subVectors(t.c,ur),!Cl(Zd,Rs,Cs,Is,aa)))return!1;Wi.subVectors(Cs,Rs),$i.subVectors(Is,Cs),as.subVectors(Rs,Is);let e=[0,-Wi.z,Wi.y,0,-$i.z,$i.y,0,-as.z,as.y,Wi.z,0,-Wi.x,$i.z,0,-$i.x,as.z,0,-as.x,-Wi.y,Wi.x,0,-$i.y,$i.x,0,-as.y,as.x,0];return Cl(e,Rs,Cs,Is,aa)?(oa.crossVectors(Wi,$i),e=[oa.x,oa.y,oa.z],Cl(e,Rs,Cs,Is,aa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Qn=new rt,ra=new mi,Rs=new rt,Cs=new rt,Is=new rt,Wi=new rt,$i=new rt,as=new rt,ur=new rt,aa=new rt,oa=new rt,os=new rt,Zd=[1,0,0,0,1,0,0,0,1];function Cl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){os.fromArray(s,r);let o=i.x*Math.abs(os.x)+i.y*Math.abs(os.y)+i.z*Math.abs(os.z),c=t.dot(os),u=e.dot(os),l=n.dot(os);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>o)return!1}return!0}var Ke=new rt,la=new ue,Jd=0,An=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=cu,this.updateRanges=[],this.gpuType=Un,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)la.fromBufferAttribute(this,e),la.applyMatrix3(t),this.setXY(e,la.x,la.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Od(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bd(t,this.array)}};var br=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sr=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ze=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kd=new mi,dr=new rt,Il=new rt,qi=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dr.subVectors(t,this.center);let e=dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dr.copy(t.center).add(Il)),this.expandByPoint(dr.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jd=0,Vn=new me,Pl=new En,Ps=new rt,Ln=new mi,fr=new mi,ci=new rt,ca=new rt,ha=new rt,Wn=class s extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dd(t)?Sr:br)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(ca.addVectors(this.boundingBox.min,Ln.min),ha.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(ca),this.boundingBox.expandByPoint(ha)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(ca.addVectors(Ln.min,fr.min),ha.addVectors(Ln.max,fr.max),Ln.expandByPoint(ca),Ln.expandByPoint(ha)):(Ln.expandByPoint(fr.min),Ln.expandByPoint(fr.max))}Ln.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ci.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ci));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)ci.fromBufferAttribute(o,u),c&&(Ps.fromBufferAttribute(t,u),ci.add(Ps)),i=Math.max(i,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],u=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new rt,c[N]=new rt;let l=new rt,d=new rt,h=new rt,f=new ue,m=new ue,g=new ue,p=new rt,_=new rt;function S(N,I,z){u[N]=u[I]=u[z]=1,l.fromBufferAttribute(n,N),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,z),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,I),g.fromBufferAttribute(r,z),d.sub(l),h.sub(l),m.sub(f),g.sub(f);let q=1/(m.x*g.y-g.x*m.y);isFinite(q)&&(p.copy(d).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(q),_.copy(h).multiplyScalar(m.x).addScaledVector(d,-g.x).multiplyScalar(q),o[N].add(p),o[I].add(p),o[z].add(p),c[N].add(_),c[I].add(_),c[z].add(_))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let N=0,I=C.length;N<I;++N){let z=C[N],q=z.start,B=z.count;for(let V=q,Y=Math.min(t.count,q+B);V<Y;V+=3)S(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let b=new rt,E=new rt,T=new rt,x=new rt;function w(N){T.fromBufferAttribute(i,N),x.copy(T);let I=o[N];b.copy(I),b.sub(T.multiplyScalar(T.dot(I))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),E.crossVectors(x,I);let q=E.dot(c[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,q)}for(let N=0,I=n.count;N<I;++N)u[N]&&w(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new rt,r=new rt,a=new rt,o=new rt,c=new rt,u=new rt,l=new rt,d=new rt;if(t)for(let h=0,f=t.count;h<f;h+=3){let m=t.getX(h+0),g=t.getX(h+1),p=t.getX(h+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),l.subVectors(a,r),d.subVectors(i,r),l.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),u.fromBufferAttribute(n,p),o.add(l),c.add(l),u.add(l),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),l.subVectors(a,r),d.subVectors(i,r),l.cross(d),n.setXYZ(h+0,l.x,l.y,l.z),n.setXYZ(h+1,l.x,l.y,l.z),n.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(o,c){let u=o.array,l=o.itemSize,d=o.normalized,h=new u.constructor(c.length*l),f=0,m=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*l;for(let _=0;_<l;_++)h[m++]=u[f++]}return new An(h,l,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],u=t(c,n);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let c=[],u=r[o];for(let l=0,d=u.length;l<d;l++){let h=u[l],f=t(h,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],l=[];for(let d=0,h=u.length;d<h;d++){let f=u[d];l.push(f.toJSON(t.data))}l.length>0&&(i[c]=l,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let l=i[u];this.setAttribute(u,l.clone(e))}let r=t.morphAttributes;for(let u in r){let l=[],d=r[u];for(let h=0,f=d.length;h<f;h++)l.push(d[h].clone(e));this.morphAttributes[u]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,l=a.length;u<l;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ll=new rt,Qd=new rt,tf=new se,ti=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ll.subVectors(n,e).cross(Qd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ll),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tf.getNormalMatrix(t),i=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ef=0,Yi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=Js,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Zl,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ia,this.stencilZFail=Ia,this.stencilZPass=Ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ti().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pi=new rt,Dl=new rt,ua=new rt,da=new rt,wr=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pi.copy(this.origin).addScaledVector(this.direction,e),Pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Dl.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),da.copy(this.origin).sub(Dl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ua),o=da.dot(this.direction),c=-da.dot(ua),u=da.lengthSq(),l=Math.abs(1-a*a),d,h,f,m;if(l>0)if(d=a*c-o,h=a*o-c,m=r*l,d>=0)if(h>=-m)if(h<=m){let g=1/l;d*=g,h*=g,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+u}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+u;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+u;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+u):h<=m?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+u):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+u);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Dl).addScaledVector(ua,h),f}intersectSphere(t,e){if(t.radius<0)return null;Pi.subVectors(t.center,this.origin);let n=Pi.dot(this.direction),i=Pi.dot(Pi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,u=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(n=(t.min.x-h.x)*u,i=(t.max.x-h.x)*u):(n=(t.max.x-h.x)*u,i=(t.min.x-h.x)*u),l>=0?(r=(t.min.y-h.y)*l,a=(t.max.y-h.y)*l):(r=(t.max.y-h.y)*l,a=(t.min.y-h.y)*l),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Pi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,c=o.x,u=o.y,l=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,m=e.x-a.x,g=e.y-a.y,p=e.z-a.z,_=n.x-a.x,S=n.y-a.y,C=n.z-a.z,b=Math.abs(c),E=Math.abs(u),T=Math.abs(l),x,w,N,I,z,q,B,V,Y,it,D,F;if(b>=E&&b>=T?(N=c,q=d,Y=m,F=_,c>=0?(x=u,w=l,I=h,z=f,B=g,V=p,it=S,D=C):(x=l,w=u,I=f,z=h,B=p,V=g,it=C,D=S)):E>=T?(N=u,q=h,Y=g,F=S,u>=0?(x=l,w=c,I=f,z=d,B=p,V=m,it=C,D=_):(x=c,w=l,I=d,z=f,B=m,V=p,it=_,D=C)):(N=l,q=f,Y=p,F=C,l>=0?(x=c,w=u,I=d,z=h,B=m,V=g,it=_,D=S):(x=u,w=c,I=h,z=d,B=g,V=m,it=S,D=_)),N===0)return null;let G=x/N,Z=w/N,yt=1/N,Mt=I-G*q,mt=z-Z*q,tt=B-G*Y,_t=V-Z*Y,Et=it-G*F,Dt=D-Z*F,At=Et*_t-Dt*tt,Yt=Mt*Dt-mt*Et,pe=tt*mt-_t*Mt;if(i){if(At<0||Yt<0||pe<0)return null}else if((At<0||Yt<0||pe<0)&&(At>0||Yt>0||pe>0))return null;let Wt=At+Yt+pe;if(Wt===0)return null;let Zt=yt*(At*q+Yt*Y+pe*F);return(Wt>0?Zt<0:Zt>0)?null:this.at(Zt/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ni=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dh=new me,ls=new wr,fa=new qi,fh=new rt,pa=new rt,ma=new rt,ga=new rt,ph=new rt,mh=new rt,gh=new rt,xa=new ue,_a=new ue,ya=new ue,Nl=new Le,va=new Le,xh=new rt,Ma=new rt,Be=class extends En{constructor(t=new Wn,e=new Ni){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(a&&c){va.setScalar(0);for(let u=0,l=a.length;u<l;u++){let d=c[u];d!==0&&(Nl.fromBufferAttribute(a[u],e),o?va.addScaledVector(Nl,d):va.addScaledVector(Nl.sub(n),d))}n.add(va)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),ls.copy(t.ray).recast(t.near),!(fa.containsPoint(ls.origin)===!1&&(ls.intersectSphere(fa,fh)===null||ls.origin.distanceToSquared(fh)>(t.far-t.near)**2))&&(dh.copy(r).invert(),ls.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ls)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){let p=h[m],_=a[p.materialIndex],S=Math.max(p.start,f.start),C=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,E=C;b<E;b+=3){let T=o.getX(b),x=o.getX(b+1),w=o.getX(b+2);i=ba(this,_,t,n,u,l,d,T,x,w),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let p=m,_=g;p<_;p+=3){let S=o.getX(p),C=o.getX(p+1),b=o.getX(p+2);i=ba(this,a,t,n,u,l,d,S,C,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=h.length;m<g;m++){let p=h[m],_=a[p.materialIndex],S=Math.max(p.start,f.start),C=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=S,E=C;b<E;b+=3){let T=b,x=b+1,w=b+2;i=ba(this,_,t,n,u,l,d,T,x,w),i&&(i.faceIndex=Math.floor(b/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let p=m,_=g;p<_;p+=3){let S=p,C=p+1,b=p+2;i=ba(this,a,t,n,u,l,d,S,C,b),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function nf(s,t,e,n,i,r,a,o){let c;if(t.side===rn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Qi,o),c===null)return null;Ma.copy(o),Ma.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(Ma);return u<e.near||u>e.far?null:{distance:u,point:Ma.clone(),object:s}}function ba(s,t,e,n,i,r,a,o,c,u){s.getVertexAttribute("position",o,pa),s.getVertexAttribute("position",c,ma),s.getVertexAttribute("position",u,ga);let l=nf(s,t,e,n,pa,ma,ga,xh);if(l){let d=new rt;Mr.getBarycoord(xh,pa,ma,ga,d),i&&(s.getVertexAttribute("uv",o,xa),s.getVertexAttribute("uv",c,_a),s.getVertexAttribute("uv",u,ya),l.uv=new ue().addScaledVector(xa,d.x).addScaledVector(_a,d.y).addScaledVector(ya,d.z)),r&&(s.getVertexAttribute("uv1",o,xa),s.getVertexAttribute("uv1",c,_a),s.getVertexAttribute("uv1",u,ya),l.uv1=new ue().addScaledVector(xa,d.x).addScaledVector(_a,d.y).addScaledVector(ya,d.z)),a&&(s.getVertexAttribute("normal",o,ph),s.getVertexAttribute("normal",c,mh),s.getVertexAttribute("normal",u,gh),l.normal=new rt().addScaledVector(ph,d.x).addScaledVector(mh,d.y).addScaledVector(gh,d.z),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));let h={a:o,b:c,c:u,normal:new rt,materialIndex:0};Mr.getNormal(pa,ma,ga,h.normal),l.face=h,l.barycoord=d}return l}var Tr=class extends _n{constructor(t=null,e=1,n=1,i,r,a,o,c,u=Ve,l=Ve,d,h){super(null,a,o,c,u,l,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends An{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new me,_h=new me,Sa=[],yh=new mi,sf=new me,pr=new Be,mr=new qi,Er=class extends Be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),yh.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(yh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),mr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(pr.geometry=this.geometry,pr.material=this.material,pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mr.copy(this.boundingSphere),mr.applyMatrix4(n),t.ray.intersectsSphere(mr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ls),_h.multiplyMatrices(n,Ls),pr.matrixWorld=_h,pr.raycast(t,Sa);for(let a=0,o=Sa.length;a<o;a++){let c=Sa[a];c.instanceId=r,c.object=this,e.push(c)}Sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tr(new Float32Array(i*this.count),i,this.count,fo,Un));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cs=new qi,rf=new ue(.5,.5),wa=new rt,Zi=class{constructor(t=new ti,e=new ti,n=new ti,i=new ti,r=new ti,a=new ti){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],u=r[3],l=r[4],d=r[5],h=r[6],f=r[7],m=r[8],g=r[9],p=r[10],_=r[11],S=r[12],C=r[13],b=r[14],E=r[15];if(i[0].setComponents(u-a,f-l,_-m,E-S).normalize(),i[1].setComponents(u+a,f+l,_+m,E+S).normalize(),i[2].setComponents(u+o,f+d,_+g,E+C).normalize(),i[3].setComponents(u-o,f-d,_-g,E-C).normalize(),n)i[4].setComponents(c,h,p,b).normalize(),i[5].setComponents(u-c,f-h,_-p,E-b).normalize();else if(i[4].setComponents(u-c,f-h,_-p,E-b).normalize(),e===Gn)i[5].setComponents(u+c,f+h,_+p,E+b).normalize();else if(e===ks)i[5].setComponents(c,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(t){cs.center.set(0,0,0);let e=rf.distanceTo(t.center);return cs.radius=.7071067811865476+e,cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(wa.x=i.normal.x>0?t.max.x:t.min.x,wa.y=i.normal.y>0?t.max.y:t.min.y,wa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vh=new me,Xa=class s{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];vh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Zi),n[i].setFromProjectionMatrix(vh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Zi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Rr=class extends _n{constructor(t=[],e=Fi,n,i,r,a,o,c,u,l){super(t,e,n,i,r,a,o,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cr=class extends _n{constructor(t,e,n,i,r,a,o,c,u){super(t,e,n,i,r,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends _n{constructor(t,e,n=ei,i,r,a,o=Ve,c=Ve,u,l=fi,d=1){if(l!==fi&&l!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,a,o,c,l,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ir=class extends Ui{constructor(t,e=ei,n=Fi,i,r,a=Ve,o=Ve,c,u=fi){let l={width:t,height:t,depth:1},d=[l,l,l,l,l,l];super(t,t,e,n,i,r,a,o,c,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Pr=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gi=class s extends Wn{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],u=[],l=[],d=[],h=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(d,2));function m(g,p,_,S,C,b,E,T,x,w,N){let I=b/x,z=E/w,q=b/2,B=E/2,V=T/2,Y=x+1,it=w+1,D=0,F=0,G=new rt;for(let Z=0;Z<it;Z++){let yt=Z*z-B;for(let Mt=0;Mt<Y;Mt++){let mt=Mt*I-q;G[g]=mt*S,G[p]=yt*C,G[_]=V,u.push(G.x,G.y,G.z),G[g]=0,G[p]=0,G[_]=T>0?1:-1,l.push(G.x,G.y,G.z),d.push(Mt/x),d.push(1-Z/w),D+=1}}for(let Z=0;Z<w;Z++)for(let yt=0;yt<x;yt++){let Mt=h+yt+Y*Z,mt=h+yt+Y*(Z+1),tt=h+(yt+1)+Y*(Z+1),_t=h+(yt+1)+Y*Z;c.push(Mt,mt,_t),c.push(mt,tt,_t),F+=6}o.addGroup(f,F,N),f+=F,h+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Lr=class s extends Wn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],c=[],u=new rt,l=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*i;u.x=t*Math.cos(f),u.y=t*Math.sin(f),a.push(u.x,u.y,u.z),o.push(0,0,1),l.x=(a[h]/t+1)/2,l.y=(a[h+1]/t+1)/2,c.push(l.x,l.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var xi=class s extends Wn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),u=o+1,l=c+1,d=t/o,h=e/c,f=[],m=[],g=[],p=[];for(let _=0;_<l;_++){let S=_*h-a;for(let C=0;C<u;C++){let b=C*d-r;m.push(b,-S,0),g.push(0,0,1),p.push(C/o),p.push(1-_/c)}}for(let _=0;_<c;_++)for(let S=0;S<o;S++){let C=S+u*_,b=S+u*(_+1),E=S+1+u*(_+1),T=S+1+u*_;f.push(C,b,T),f.push(b,E,T)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(g,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var hs=class s extends Wn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),u=0,l=[],d=new rt,h=new rt,f=[],m=[],g=[],p=[];for(let _=0;_<=n;_++){let S=[],C=_/n,b=a+C*o,E=t*Math.cos(b),T=Math.sqrt(t*t-E*E),x=0;_===0&&a===0?x=.5/e:_===n&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let N=w/e,I=i+N*r;d.x=-T*Math.cos(I),d.y=E,d.z=T*Math.sin(I),m.push(d.x,d.y,d.z),h.copy(d).normalize(),g.push(h.x,h.y,h.z),p.push(N+x,1-C),S.push(u++)}l.push(S)}for(let _=0;_<n;_++)for(let S=0;S<e;S++){let C=l[_][S+1],b=l[_][S],E=l[_+1][S],T=l[_+1][S+1];(_!==0||a>0)&&f.push(C,b,T),(_!==n-1||c<Math.PI)&&f.push(b,E,T)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(g,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function gs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Mh(i))i.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Mh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function yn(s){let t={};for(let e=0;e<s.length;e++){let n=gs(s[e]);for(let i in n)t[i]=n[i]}return t}function Mh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function af(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var mu={clone:gs,merge:yn},of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=of,this.fragmentShader=lf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=af(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(i.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Le().fromArray(i.value);break;case"m3":this.uniforms[n].value=new se().fromArray(i.value);break;case"m4":this.uniforms[n].value=new me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qa=class extends _i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$n=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ya=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Za=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ds(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ta(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ji=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ja=class extends Ji{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bl:r=t,o=2*e-n;break;case kl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bl:a=t,c=2*n-e;break;case kl:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let u=(n-e)*.5,l=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(c-n),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,u=c-o,l=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),g=m*m,p=g*m,_=-h*p+2*h*g-h*m,S=(1+h)*p+(-1.5-2*h)*g+(-.5+h)*m+1,C=(-1-f)*p+(1.5+f)*g+.5*m,b=f*p-f*g;for(let E=0;E!==o;++E)r[E]=_*a[l+E]+S*a[u+E]+C*a[c+E]+b*a[d+E];return r}},Ka=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,u=c-o,l=(n-e)/(i-e),d=1-l;for(let h=0;h!==o;++h)r[h]=a[u+h]*d+a[c+h]*l;return r}},ja=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends Ji{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,u=c-o,l=this.inTangents,d=this.outTangents;if(!l||!d){let m=(n-e)/(i-e),g=1-m;for(let p=0;p!==o;++p)r[p]=a[u+p]*g+a[c+p]*m;return r}let h=o*2,f=t-1;for(let m=0;m!==o;++m){let g=a[u+m],p=a[c+m],_=f*h+m*2,S=d[_],C=d[_+1],b=t*h+m*2,E=l[b],T=l[b+1],x=hf(n,e,S,E,i);r[m]=gu(x,g,C,T,p)}return r}};function gu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function cf(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function hf(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=gu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let c=cf(r,t,e,n,i);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Nn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ta(t.settings)&&(n.settings={inTangents:Ds(t.settings.inTangents,Array),outTangents:Ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case gr:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case Fl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ta(this.settings)&&(bh(this.settings.inTangents,t),bh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ta(this.settings)&&(Sh(this.settings.inTangents,t),Sh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){jt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){jt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&Ud(i))for(let o=0,c=i.length;o!==c;++o){let u=i[o];if(isNaN(u)){jt("KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,u=t[o],l=t[o+1];if(u!==l&&(o!==1||u!==t[0]))if(i)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let m=0;m!==n;++m){let g=e[d+m];if(g!==e[h+m]||g!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,u=0;u!==n;++u)e[c+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ta(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function bh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Sh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Nn.prototype.ValueTypeName="";Nn.prototype.TimeBufferType=Float32Array;Nn.prototype.ValueBufferType=Float32Array;Nn.prototype.DefaultInterpolation=Va;var Ki=class extends Nn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=gr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}};to.prototype.ValueTypeName="color";var eo=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}};eo.prototype.ValueTypeName="number";var no=class extends Ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),u=t*o;for(let l=u+o;u!==l;u+=4)Hn.slerpFlat(r,0,a,u-o,a,u,c);return r}},Dr=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new no(this.times,this.values,this.getValueSize(),t)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Nn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=gr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends Nn{constructor(t,e,n,i){super(t,e,n,i)}};io.prototype.ValueTypeName="vector";var Pa={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(wh(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!wh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function wh(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var so=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(l){o++,r===!1&&i.onStart!==void 0&&i.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,i.onProgress!==void 0&&i.onProgress(l,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,d){return u.push(l,d),this},this.removeHandler=function(l){let d=u.indexOf(l);return d!==-1&&u.splice(d,2),this},this.getHandler=function(l){for(let d=0,h=u.length;d<h;d+=2){let f=u[d],m=u[d+1];if(f.global&&(f.lastIndex=0),f.test(l))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xu=new so,Xs=class{constructor(t){this.manager=t!==void 0?t:xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=new WeakMap,ro=class extends Xs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Pa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ns.get(a);d===void 0&&(d=[],Ns.set(a,d)),d.push({onLoad:e,onError:i})}return a}let o=zs("img");function c(){l(),e&&e(this);let d=Ns.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Ns.delete(this),r.manager.itemEnd(t)}function u(d){l(),i&&i(d),Pa.remove(`image:${t}`);let h=Ns.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onError&&m.onError(d)}Ns.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Pa.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Nr=class extends Xs{constructor(t){super(t)}load(t,e,n,i){let r=new _n,a=new ro(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ur=class extends En{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fr=class extends Ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ul=new me,Th=new rt,Ah=new rt,ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),Ah.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ah),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ul,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,c=i?i.x/r.x:0,u=i?i.y/r.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),e.multiply(Ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Aa=new rt,Ea=new Hn,hi=new rt,Or=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ea,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Aa,Ea,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,hi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Xi=new rt,Eh=new ue,Rh=new ue,Mn=class extends Or{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,Rh),e.subVectors(Rh,Eh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/u,i*=a.width/c,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Br=class extends Or{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},zl=class extends ao{constructor(){super(new Br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},kr=class extends Ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new zl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Us=-90,Fs=1,qs=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Mn(Us,Fs,t,e);i.layers=this.layers,this.add(i);let r=new Mn(Us,Fs,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Us,Fs,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Us,Fs,t,e);o.layers=this.layers,this.add(o);let c=new Mn(Us,Fs,t,e);c.layers=this.layers,this.add(c);let u=new Mn(Us,Fs,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let u of e)this.remove(u);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,u,l]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(d,h,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},oo=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _c="\\[\\]\\.:\\/",uf=new RegExp("["+_c+"]","g"),yc="[^"+_c+"]",df="[^"+_c.replace("\\.","")+"]",ff=/((?:WC+[\/:])*)/.source.replace("WC",yc),pf=/(WCOD+)?/.source.replace("WCOD",df),mf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc),gf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc),xf=new RegExp("^"+ff+pf+mf+gf+"$"),_f=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],Vl=class{constructor(t,e,n){let i=n||Fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Fe=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(uf,"")}static parseTrackName(t){let e=xf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);_f.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(n)||Ra.includes(e.objectIndex)||Ra.includes(i)||Ra.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===u){u=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[i];if(a===void 0){let u=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=Vl;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tx=new Float32Array(1);var Ch=new me,Ys=class{constructor(t,e,n=0,i=1/0){this.ray=new wr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):jt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ch.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ch),this}intersectObject(t,e=!0,n=[]){return Gl(t,this,n,e),n.sort(Ih),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Gl(t[i],this,n,e);return n.sort(Ih),n}};function Ih(s,t){return s.distance-t.distance}function Gl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Gl(r[a],t,e,!0)}}var Hl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function vc(s,t,e,n){let i=yf(n);switch(e){case cc:return s*t;case fo:return s*t/i.components*i.byteLength;case po:return s*t/i.components*i.byteLength;case es:return s*t*2/i.components*i.byteLength;case mo:return s*t*2/i.components*i.byteLength;case hc:return s*t*3/i.components*i.byteLength;case ii:return s*t*4/i.components*i.byteLength;case go:return s*t*4/i.components*i.byteLength;case Hr:case Wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $r:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _o:case vo:return Math.max(s,16)*Math.max(t,8)/4;case xo:case yo:return Math.max(s,8)*Math.max(t,8)/2;case Mo:case bo:case wo:case To:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case So:case qr:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Co:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Po:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case No:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ko:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case zo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Vo:case Go:case Ho:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Wo:case $o:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Yr:case Xo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function yf(s){switch(s){case Rn:case rc:return{byteLength:1,components:1};case Ks:case ac:case ni:return{byteLength:2,components:1};case ho:case uo:return{byteLength:2,components:4};case ei:case co:case Un:return{byteLength:4,components:1};case oc:case lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ku(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Mf(s){let t=new WeakMap;function e(c,u){let l=c.array,d=c.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(u,f),s.bufferData(u,l,d),c.onUploadCallback();let m;if(l instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=s.HALF_FLOAT;else if(l instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=s.SHORT;else if(l instanceof Uint32Array)m=s.UNSIGNED_INT;else if(l instanceof Int32Array)m=s.INT;else if(l instanceof Int8Array)m=s.BYTE;else if(l instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,u,l){let d=u.array,h=u.updateRanges;if(s.bindBuffer(l,c),h.length===0)s.bufferSubData(l,0,d);else{h.sort(i);let f=0;for(let m=1;m<h.length;m++){let g=h[f],p=h[m];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++f,h[f]=p)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){let p=h[m];s.bufferSubData(l,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}u.clearUpdateRanges()}u.onUploadCallback()}function i(c,u){return c.start-u.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(s.deleteBuffer(u.buffer),t.delete(c))}function o(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=t.get(c);(!d||d.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=t.get(c);if(l===void 0)t.set(c,e(c,u));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,c,u),l.version=c.version}}return{get:r,remove:a,update:o}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sf=`#ifdef USE_ALPHAHASH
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
#endif`,wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rf=`#ifdef USE_AOMAP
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
#endif`,Cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,$f=`#define PI 3.141592653589793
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
} // validated`,Xf=`vec3 transformedNormal = objectNormal;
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
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fp=`#ifdef USE_ANISOTROPY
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,yp=`uniform sampler2D dfgLUT;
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
}`,vp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,em=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform float backgroundBlurriness;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,Rm=`#if DEPTH_PACKING == 3200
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
}`,Cm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,km=`#define MATCAP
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
}`,zm=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,$m=`#define STANDARD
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define TOON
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
}`,Ym=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,Qm=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:bf,alphahash_pars_fragment:Sf,alphamap_fragment:wf,alphamap_pars_fragment:Tf,alphatest_fragment:Af,alphatest_pars_fragment:Ef,aomap_fragment:Rf,aomap_pars_fragment:Cf,batching_pars_vertex:If,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Df,bsdfs:Nf,iridescence_fragment:Uf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Of,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:kf,clipping_planes_vertex:zf,color_fragment:Vf,color_pars_fragment:Gf,color_pars_vertex:Hf,color_vertex:Wf,common:$f,defaultnormal_vertex:Xf,displacementmap_pars_vertex:qf,displacementmap_vertex:Yf,emissivemap_fragment:Zf,emissivemap_pars_fragment:Jf,colorspace_fragment:Kf,colorspace_pars_fragment:jf,envmap_fragment:Qf,envmap_common_pars_fragment:tp,envmap_pars_fragment:ep,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:ap,fog_pars_fragment:op,gradientmap_pars_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:xp,lights_physical_fragment:_p,lights_physical_pars_fragment:yp,lights_fragment_begin:vp,lights_fragment_maps:Mp,lights_fragment_end:bp,lightprobes_pars_fragment:Sp,logdepthbuf_fragment:wp,logdepthbuf_pars_fragment:Tp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Ep,map_fragment:Rp,map_pars_fragment:Cp,map_particle_fragment:Ip,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Np,morphcolor_vertex:Up,morphnormal_vertex:Fp,morphtarget_pars_vertex:Op,morphtarget_vertex:Bp,normal_fragment_begin:kp,normal_fragment_maps:zp,normal_pars_fragment:Vp,normal_pars_vertex:Gp,normal_vertex:Hp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:Kp,project_vertex:jp,dithering_fragment:Qp,dithering_pars_fragment:tm,roughnessmap_fragment:em,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:am,skinbase_vertex:om,skinning_pars_vertex:lm,skinning_vertex:cm,skinnormal_vertex:hm,specularmap_fragment:um,specularmap_pars_fragment:dm,tonemapping_fragment:fm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:xm,uv_pars_vertex:_m,uv_vertex:ym,worldpos_vertex:vm,background_vert:Mm,background_frag:bm,backgroundCube_vert:Sm,backgroundCube_frag:wm,cube_vert:Tm,cube_frag:Am,depth_vert:Em,depth_frag:Rm,distance_vert:Cm,distance_frag:Im,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Nm,meshbasic_vert:Um,meshbasic_frag:Fm,meshlambert_vert:Om,meshlambert_frag:Bm,meshmatcap_vert:km,meshmatcap_frag:zm,meshnormal_vert:Vm,meshnormal_frag:Gm,meshphong_vert:Hm,meshphong_frag:Wm,meshphysical_vert:$m,meshphysical_frag:Xm,meshtoon_vert:qm,meshtoon_frag:Ym,points_vert:Zm,points_frag:Jm,shadow_vert:Km,shadow_frag:jm,sprite_vert:Qm,sprite_frag:tg},jr=class extends Dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Rr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new gi(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:ds});r.uniforms.tEquirect.value=e;let a=new Be(i,r),o=e.minFilter;return e.minFilter===ps&&(e.minFilter=bn),new qs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Ko=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qs(1,10,null),this._boxMesh=new Be(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_u(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jo(s,t,e){return new jr(s,{minFilter:ps,generateMipmaps:t,type:ni,colorSpace:xr,depthBuffer:e})}function tr(s,t,e){return new _i({name:s,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:rn,blending:ds,depthTest:!1,depthWrite:!1})}function _u(s){return tr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yu(s){return tr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var eg=256,vu=256,ng=512,Sc=class{constructor(t){this._cubeMapGenerator=new Ko(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max(Yo(6/r),16),eg),o=Math.min(2*a,vu),c=2/o,u=2/a,l=Math.max(Math.sqrt(Math.max(r*r-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=jo(a,!1,!1),n.texture.minFilter=bn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ig());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(l*l),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*l/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Fi||t.mapping===ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yo(i),vu),ng);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ig(){return tr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},bi={basic:{uniforms:yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:yn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:yn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:yn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:yn([Bt.points,Bt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:yn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:yn([Bt.common,Bt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:yn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:yn([Bt.sprite,Bt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:yn([Bt.common,Bt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:yn([Bt.lights,Bt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};bi.physical={uniforms:yn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var Zo={r:0,b:0,g:0},sg=new me,zu=new se;zu.set(-1,0,0,0,1,0,0,0,1);function rg(s,t,e,n,i,r){let a=new Jt(0),o=i===!0?0:1,c,u,l=null,d=0,h=null,f=new WeakMap,m=null;function g(E){let T=E.isScene===!0?E.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Fi||x===ts||x===Vr||x===Gr)&&E.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=p(E):T=t.get(T)}return T}function p(E){let T=E.background,x=f.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(E,x));let w=E.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==w){let N=T.image;if(!(N&&(T.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;m===null&&(m=new Sc(s)),x.renderTarget=m.fromTexture(T,w,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function _(E){let T=!1,x=g(E);x===null?C(a,o):x&&x.isColor&&(C(x,1),T=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(E,T){let x=g(T);x&&x.isCubeTexture?(u===void 0&&(u=new Be(new gi(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:gs(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,N,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sg.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(zu),u.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ee,(l!==x||d!==x.version||h!==s.toneMapping)&&(u.material.needsUpdate=!0,l=x,d=x.version,h=s.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Be(new xi(2,2),new _i({name:"BackgroundMaterial",uniforms:gs(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(l!==x||d!==x.version||h!==s.toneMapping)&&(c.material.needsUpdate=!0,l=x,d=x.version,h=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function C(E,T){E.getRGB(Zo,xc(s)),e.buffers.color.setClear(Zo.r,Zo.g,Zo.b,T,r)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(E,T=1){a.set(E),o=T,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,C(a,o)},render:_,addToRenderList:S,dispose:b}}function ag(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(z,q,B,V,Y){let it=!1,D=d(z,V,B,q);r!==D&&(r=D,u(r.object)),it=f(z,V,B,Y),it&&m(z,V,B,Y),Y!==null&&t.update(Y,s.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,b(z,q,B,V),Y!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function c(){return s.createVertexArray()}function u(z){return s.bindVertexArray(z)}function l(z){return s.deleteVertexArray(z)}function d(z,q,B,V){let Y=V.wireframe===!0,it=n[q.id];it===void 0&&(it={},n[q.id]=it);let D=z.isInstancedMesh===!0?z.id:0,F=it[D];F===void 0&&(F={},it[D]=F);let G=F[B.id];G===void 0&&(G={},F[B.id]=G);let Z=G[Y];return Z===void 0&&(Z=h(c()),G[Y]=Z),Z}function h(z){let q=[],B=[],V=[];for(let Y=0;Y<e;Y++)q[Y]=0,B[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:B,attributeDivisors:V,object:z,attributes:{},index:null}}function f(z,q,B,V){let Y=r.attributes,it=q.attributes,D=0,F=B.getAttributes();for(let G in F)if(F[G].location>=0){let yt=Y[G],Mt=it[G];if(Mt===void 0&&(G==="instanceMatrix"&&z.instanceMatrix&&(Mt=z.instanceMatrix),G==="instanceColor"&&z.instanceColor&&(Mt=z.instanceColor)),yt===void 0||yt.attribute!==Mt||Mt&&yt.data!==Mt.data)return!0;D++}return r.attributesNum!==D||r.index!==V}function m(z,q,B,V){let Y={},it=q.attributes,D=0,F=B.getAttributes();for(let G in F)if(F[G].location>=0){let yt=it[G];yt===void 0&&(G==="instanceMatrix"&&z.instanceMatrix&&(yt=z.instanceMatrix),G==="instanceColor"&&z.instanceColor&&(yt=z.instanceColor));let Mt={};Mt.attribute=yt,yt&&yt.data&&(Mt.data=yt.data),Y[G]=Mt,D++}r.attributes=Y,r.attributesNum=D,r.index=V}function g(){let z=r.newAttributes;for(let q=0,B=z.length;q<B;q++)z[q]=0}function p(z){_(z,0)}function _(z,q){let B=r.newAttributes,V=r.enabledAttributes,Y=r.attributeDivisors;B[z]=1,V[z]===0&&(s.enableVertexAttribArray(z),V[z]=1),Y[z]!==q&&(s.vertexAttribDivisor(z,q),Y[z]=q)}function S(){let z=r.newAttributes,q=r.enabledAttributes;for(let B=0,V=q.length;B<V;B++)q[B]!==z[B]&&(s.disableVertexAttribArray(B),q[B]=0)}function C(z,q,B,V,Y,it,D){D===!0?s.vertexAttribIPointer(z,q,B,Y,it):s.vertexAttribPointer(z,q,B,V,Y,it)}function b(z,q,B,V){g();let Y=V.attributes,it=B.getAttributes(),D=q.defaultAttributeValues;for(let F in it){let G=it[F];if(G.location>=0){let Z=Y[F];if(Z===void 0&&(F==="instanceMatrix"&&z.instanceMatrix&&(Z=z.instanceMatrix),F==="instanceColor"&&z.instanceColor&&(Z=z.instanceColor)),Z!==void 0){let yt=Z.normalized,Mt=Z.itemSize,mt=t.get(Z);if(mt===void 0)continue;let tt=mt.buffer,_t=mt.type,Et=mt.bytesPerElement,Dt=_t===s.INT||_t===s.UNSIGNED_INT||Z.gpuType===co;if(Z.isInterleavedBufferAttribute){let At=Z.data,Yt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,pe=Z.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Wt=0;Wt<G.locationSize;Wt++)_(G.location+Wt,At.meshPerAttribute);z.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Wt=0;Wt<G.locationSize;Wt++)p(G.location+Wt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let Wt=0;Wt<G.locationSize;Wt++)C(G.location+Wt,Mt/G.locationSize,_t,yt,Yt*Et,(pe+Mt/G.locationSize*Wt)*Et,Dt)}else{if(Z.isInstancedBufferAttribute){for(let At=0;At<G.locationSize;At++)_(G.location+At,Z.meshPerAttribute);z.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let At=0;At<G.locationSize;At++)p(G.location+At);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let At=0;At<G.locationSize;At++)C(G.location+At,Mt/G.locationSize,_t,yt,Mt*Et,Mt/G.locationSize*At*Et,Dt)}}else if(D!==void 0){let yt=D[F];if(yt!==void 0)switch(yt.length){case 2:s.vertexAttrib2fv(G.location,yt);break;case 3:s.vertexAttrib3fv(G.location,yt);break;case 4:s.vertexAttrib4fv(G.location,yt);break;default:s.vertexAttrib1fv(G.location,yt)}}}}S()}function E(){N();for(let z in n){let q=n[z];for(let B in q){let V=q[B];for(let Y in V){let it=V[Y];for(let D in it)l(it[D].object),delete it[D];delete V[Y]}}delete n[z]}}function T(z){if(n[z.id]===void 0)return;let q=n[z.id];for(let B in q){let V=q[B];for(let Y in V){let it=V[Y];for(let D in it)l(it[D].object),delete it[D];delete V[Y]}}delete n[z.id]}function x(z){for(let q in n){let B=n[q];for(let V in B){let Y=B[V];if(Y[z.id]===void 0)continue;let it=Y[z.id];for(let D in it)l(it[D].object),delete it[D];delete Y[z.id]}}}function w(z){for(let q in n){let B=n[q],V=z.isInstancedMesh===!0?z.id:0,Y=B[V];if(Y!==void 0){for(let it in Y){let D=Y[it];for(let F in D)l(D[F].object),delete D[F];delete Y[it]}delete B[V],Object.keys(B).length===0&&delete n[q]}}}function N(){I(),a=!0,r!==i&&(r=i,u(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:p,disableUnusedAttributes:S}}function og(s,t,e){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),e.update(u,n,1)}function a(c,u,l){l!==0&&(s.drawArraysInstanced(n,c,u,l),e.update(u,n,l))}function o(c,u,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,l);let h=0;for(let f=0;f<l;f++)h+=u[f];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function lg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(x){return!(x!==ii&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Rn&&x!==Un&&!w&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",l=c(u);l!==u&&(ee("WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:b,maxSamples:E,samples:T}}function cg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ti,o=new se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=l(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,g=d.clipIntersection,p=d.clipShadows,_=s.get(d);if(!i||m===null||m.length===0||r&&!p)r?l(null):u();else{let S=r?0:n,C=S*4,b=_.clippingState||null;c.value=b,b=l(m,h,C,f);for(let E=0;E!==C;++E)b[E]=e[E];_.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(d,h,f,m){let g=d!==null?d.length:0,p=null;if(g!==0){if(p=c.value,m!==!0||p===null){let _=f+g*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<_)&&(p=new Float32Array(_));for(let C=0,b=f;C!==g;++C,b+=4)a.copy(d[C]).applyMatrix4(S,o),a.normal.toArray(p,b),p[b+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var Mu=256,hg=3,ug=20,Vu=256,Gu=16,dg=3,fg=new rt,pg=new Jt,Qs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ko(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=fg}=r,c=this._renderer;this._setSize(a);let u=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,g=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,g===null&&(t.background=c.getClearColor(pg));let p=new qs(n,i,l);return p.position.copy(o),p.update(c,t),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=m,t.background=g,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mu,Yo(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===ts?this._setSize(t.image.length===0?Mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jo(t,!1,!1),n=Math.log2(t)-hg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mg(),this._integrationMaterial=gg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gu);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-dg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Vu*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=c,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function mg(){return tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vu}u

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
	`)}function gg(){return tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gu}},`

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
	`)}function xg(){return tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ug}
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
	`)}function _g(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Vr||f===Gr)if(t.has(h)){let m=t.get(h).texture;return o(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let g=new jr(m.height);return g.fromEquirectangularTexture(s,h),t.set(h,g),h.addEventListener("dispose",u),o(g.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===Vr||f===Gr,g=f===Fi||f===ts;if(m||g){let p=e.get(h),_=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new Qs(s)),p=m?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let S=h.image;return m&&S&&S.height>0||g&&S&&c(S)?(n===null&&(n=new Qs(s)),p=m?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",l),p.texture):null}}}return h}function o(h,f){return f===Vr?h.mapping=Fi:f===Gr&&(h.mapping=ts),h}function c(h){let f=0,m=6;for(let g=0;g<m;g++)h[g]!==void 0&&f++;return f===m}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function l(h){let f=h.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function yg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&di("WebGLRenderer: "+n+" extension not supported."),i}}}function vg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(m=>delete i[m]);function o(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete i[m.id],a.unregister(m);let g=r.get(m);g&&(t.remove(g),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function u(m,g){return i[g.id]!==void 0||(g.addEventListener("dispose",o),i[g.id]=new WeakRef(g),a.register(g,g.id,g),e.memory.geometries++),g}function l(m){let g=m.attributes;for(let p in g)t.update(g[p],s.ARRAY_BUFFER)}function d(m){let g=m.index,p=m.attributes.position,_=0;if(p===void 0)return;let S=g!==null?g.count:p.count-1,C=p.count>=65535?Sr:br,b=new C(Math.ceil(S/3)*6,1),E=b.array;if(g!==null){let x=g.array;_=g.version;for(let w=0,N=0;w<S;w+=3){let I=x[w+0],z=x[w+1],q=x[w+2];E[N++]=I,E[N++]=z,E[N++]=z,E[N++]=q,E[N++]=q,E[N++]=I}}else{_=p.version;for(let x=0,w=0;x<S;x+=3){let N=x+0,I=x+1,z=x+2;E[w++]=N,E[w++]=I,E[w++]=I,E[w++]=z,E[w++]=z,E[w++]=N}}b.version=_;let T=r.get(m);T&&t.remove(T),r.set(m,b)}function h(m){let g=r.get(m);if(g){let p=m.index;p!==null&&g.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in i){let g=i[m].deref();g!==void 0&&c(g)}}return{get:u,update:l,getWireframeAttribute:h,dispose:f}}function Mg(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){s.drawElements(n,h,r,d*a),e.update(h,n,1)}function u(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function l(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let g=0;for(let p=0;p<f;p++)g+=h[p];e.update(g,n,1)}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=l}function bg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Sg(s,t,e){let n=new WeakMap,i=new Le;function r(a,o,c){let u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=l!==void 0?l.length:0,h=n.get(o);if(h===void 0||h.count!==d){let N=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;f===!0&&(C=1),m===!0&&(C=2),g===!0&&(C=3);let b=o.attributes.position.count*C,E=1;b>t.maxTextureSize&&(E=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*E*4*d),x=new yr(T,b,E,d);x.type=Un,x.needsUpdate=!0;let w=C*4;for(let I=0;I<d;I++){let z=p[I],q=_[I],B=S[I],V=b*E*4*I;for(let Y=0;Y<z.count;Y++){let it=Y*w;f===!0&&(i.fromBufferAttribute(z,Y),T[V+it+0]=i.x,T[V+it+1]=i.y,T[V+it+2]=i.z,T[V+it+3]=0),m===!0&&(i.fromBufferAttribute(q,Y),T[V+it+4]=i.x,T[V+it+5]=i.y,T[V+it+6]=i.z,T[V+it+7]=0),g===!0&&(i.fromBufferAttribute(B,Y),T[V+it+8]=i.x,T[V+it+9]=i.y,T[V+it+10]=i.z,T[V+it+11]=B.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new ue(b,E)},n.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<u.length;g++)f+=u[g];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",u)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function wg(s,t,e,n,i){let r=new WeakMap;function a(u){let l=i.render.frame,d=u.geometry,h=t.get(u,d);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==l&&(e.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,l))),u.isSkinnedMesh){let f=u.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function o(){r=new WeakMap}function c(u){let l=u.target;l.removeEventListener("dispose",c),n.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}var Tg={[Kl]:"LINEAR_TONE_MAPPING",[jl]:"REINHARD_TONE_MAPPING",[Ql]:"CINEON_TONE_MAPPING",[tc]:"ACES_FILMIC_TONE_MAPPING",[nc]:"AGX_TONE_MAPPING",[zr]:"NEUTRAL_TONE_MAPPING",[ec]:"CUSTOM_TONE_MAPPING"};function Ag(s,t,e,n,i,r){let a=new Dn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,u=null,l=new Wn;l.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let d=new qa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Be(l,d),f=new Br(-1,1,1,-1,0,1),m=null,g=null,p=!1,_,S=null,C=[],b=!1,E=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),c!==null&&c.setSize(T,x);for(let w=0;w<C.length;w++){let N=C[w];N.setSize&&N.setSize(T,x)}},this.setEffects=function(T){C=T,b=C.length>0&&C[0].isRenderPass===!0;let x=a.width,w=a.height;C.length>0&&o===null&&(o=new Dn(x,w,{type:ni,depthBuffer:!1,stencilBuffer:!1}),c=new Dn(x,w,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let N=i===!0&&C.some(I=>I.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&u===null&&(u=new Ui(x,w),r===!0&&(u.format=vi,u.type=ms)),a.dispose(),a.depthTexture=N?u:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let I=0;I<C.length;I++){let z=C[I];z.setSize&&z.setSize(x,w),N&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(u)}},this.begin=function(T,x){if(p||T.toneMapping===yi&&C.length===0)return!1;if(S=x,x!==null){let w=x.width,N=x.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return b===!1&&T.setRenderTarget(a),_=T.toneMapping,T.toneMapping=yi,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=_,p=!0;let x=performance.now(),w=(x-E)/1e3;E=x;let N=a,I=o;for(let z=0;z<C.length;z++){let q=C[z];q.enabled!==!1&&(q.render(T,I,N,w),q.needsSwap!==!1&&(N=I,I=I===o?c:o))}if(m!==T.outputColorSpace||g!==T.toneMapping){m=T.outputColorSpace,g=T.toneMapping,d.defines={},xe.getTransfer(m)===Ee&&(d.defines.SRGB_TRANSFER="");let z=Tg[g];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,T.setRenderTarget(S),T.render(h,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),l.dispose(),d.dispose()}}var Hu=new _n,Wu=new Ui(1,1),$u=new Ir(1),Xu=new yr,qu=new $a,Yu=new Rr,bu=[],Su=[],wu=new Float32Array(16),Tu=new Float32Array(9),Au=new Float32Array(4);function er(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=bu[i];if(r===void 0&&(r=new Float32Array(i),bu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function tn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function en(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function tl(s,t){let e=Su[t];e===void 0&&(e=new Int32Array(t),Su[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Eg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2fv(this.addr,t),en(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;s.uniform3fv(this.addr,t),en(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4fv(this.addr,t),en(e,t)}}function Pg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Au.set(n),s.uniformMatrix2fv(this.addr,!1,Au),en(e,n)}}function Lg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;Tu.set(n),s.uniformMatrix3fv(this.addr,!1,Tu),en(e,n)}}function Dg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;wu.set(n),s.uniformMatrix4fv(this.addr,!1,wu),en(e,n)}}function Ng(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2iv(this.addr,t),en(e,t)}}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;s.uniform3iv(this.addr,t),en(e,t)}}function Og(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4iv(this.addr,t),en(e,t)}}function Bg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;s.uniform2uiv(this.addr,t),en(e,t)}}function zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;s.uniform3uiv(this.addr,t),en(e,t)}}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;s.uniform4uiv(this.addr,t),en(e,t)}}function el(s){return s.version===0&&(s.compareFunction=fc,s.needsUpdate=!0),s}function Gg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=el(Wu):r=Hu,e.setTexture2D(t||r,i)}function Hg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||qu,i)}function Wg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=el($u):r=Yu,e.setTextureCube(t||r,i)}function $g(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Xu,i)}function Xg(s){switch(s){case 5126:return Eg;case 35664:return Rg;case 35665:return Cg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return kg;case 36295:return zg;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Gg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return $g}}function qg(s,t){s.uniform1fv(this.addr,t)}function Yg(s,t){let e=er(t,this.size,2);s.uniform2fv(this.addr,e)}function Zg(s,t){let e=er(t,this.size,3);s.uniform3fv(this.addr,e)}function Jg(s,t){let e=er(t,this.size,4);s.uniform4fv(this.addr,e)}function Kg(s,t){let e=er(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function jg(s,t){let e=er(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Qg(s,t){let e=er(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function t0(s,t){s.uniform1iv(this.addr,t)}function e0(s,t){s.uniform2iv(this.addr,t)}function n0(s,t){s.uniform3iv(this.addr,t)}function i0(s,t){s.uniform4iv(this.addr,t)}function s0(s,t){s.uniform1uiv(this.addr,t)}function r0(s,t){s.uniform2uiv(this.addr,t)}function a0(s,t){s.uniform3uiv(this.addr,t)}function o0(s,t){s.uniform4uiv(this.addr,t)}function l0(s,t,e){let n=this.cache,i=t.length,r=tl(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=el(Wu):a=Hu;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function c0(s,t,e){let n=this.cache,i=t.length,r=tl(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||qu,r[a])}function h0(s,t,e){let n=this.cache,i=t.length,r=tl(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=el($u):a=Yu;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function u0(s,t,e){let n=this.cache,i=t.length,r=tl(e,i);tn(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Xu,r[a])}function d0(s){switch(s){case 5126:return qg;case 35664:return Yg;case 35665:return Zg;case 35666:return Jg;case 35674:return Kg;case 35675:return jg;case 35676:return Qg;case 5124:case 35670:return t0;case 35667:case 35671:return e0;case 35668:case 35672:return n0;case 35669:case 35673:return i0;case 5125:return s0;case 36294:return r0;case 36295:return a0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return l0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return u0}}var wc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xg(e.type)}},Tc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=d0(e.type)}},Ac=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function Eu(s,t){s.seq.push(t),s.map[t.id]=t}function f0(s,t,e){let n=s.name,i=n.length;for(Mc.lastIndex=0;;){let r=Mc.exec(n),a=Mc.lastIndex,o=r[1],c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===i){Eu(e,u===void 0?new wc(o,s,t):new Tc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Ac(o),Eu(e,d)),e=d}}}var js=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);f0(o,c,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Ru(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var p0=37297,m0=0;function g0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Cu=new se;function x0(s){xe._getMatrix(Cu,xe.workingColorSpace,s);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case _r:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Iu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+g0(s.getShaderSource(t),o)}else return r}function _0(s,t){let e=x0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var y0={[Kl]:"Linear",[jl]:"Reinhard",[Ql]:"Cineon",[tc]:"ACESFilmic",[nc]:"AgX",[zr]:"Neutral",[ec]:"Custom"};function v0(s,t){let e=y0[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new rt;function M0(){xe.getLuminanceCoefficients(Jo);let s=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function b0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kr).join(`
`)}function S0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function w0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Kr(s){return s!==""}function Pu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var T0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(s){return s.replace(T0,A0)}function A0(s,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ec(e)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(s){return s.replace(E0,R0)}function R0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nu(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var C0={[us]:"SHADOWMAP_TYPE_PCF",[Zs]:"SHADOWMAP_TYPE_VSM"};function I0(s){return C0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var P0={[ts]:"ENVMAP_MODE_REFRACTION"};function L0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":P0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var D0={[Jl]:"ENVMAP_BLENDING_MULTIPLY",[jh]:"ENVMAP_BLENDING_MIX",[Qh]:"ENVMAP_BLENDING_ADD"};function N0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":D0[s.combine]||"ENVMAP_BLENDING_NONE"}function U0(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=I0(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=L0(e),d=N0(e),h=b0(e),f=S0(r),m=i.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Kr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Kr).join(`
`),p.length>0&&(p+=`
`)):(g=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kr).join(`
`),p=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?fe.tonemapping_pars_fragment:"",e.toneMapping!==yi?v0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,_0("linearToOutputTexel",e.outputColorSpace),M0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kr).join(`
`)),a=Ec(a),a=Pu(a,e),a=Lu(a,e),o=Ec(o),o=Pu(o,e),o=Lu(o,e),a=Du(a),o=Du(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=_+g+a,C=_+p+o,b=Ru(i,i.VERTEX_SHADER,S),E=Ru(i,i.FRAGMENT_SHADER,C);i.attachShader(m,b),i.attachShader(m,E),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function T(I){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(m)||"",q=i.getShaderInfoLog(b)||"",B=i.getShaderInfoLog(E)||"",V=z.trim(),Y=q.trim(),it=B.trim(),D=!0,F=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,b,E);else{let G=Iu(i,b,"vertex"),Z=Iu(i,E,"fragment");jt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+G+`
`+Z)}else V!==""?ee("WebGLProgram: Program Info Log:",V):(Y===""||it==="")&&(F=!1);F&&(I.diagnostics={runnable:D,programLog:V,vertexShader:{log:Y,prefix:g},fragmentShader:{log:it,prefix:p}})}i.deleteShader(b),i.deleteShader(E),x=new js(i,m),w=w0(i,m)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(m,p0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=m0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=E,this}var F0=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Cc(t),e.set(t,n)),n}},Cc=class{constructor(t){this.id=F0++,this.code=t,this.usedTimes=0}};function O0(s){return s===es||s===qr||s===Yr}function B0(s,t,e,n,i,r){let a=new Hs,o=new Rc,c=new Set,u=[],l=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,w,N,I,z,q){let B=I.fog,V=z.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,it=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=t.get(x.envMap||Y,it),F=h[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&ee("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let Z=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,yt=Z!==void 0?Z.length:0,Mt=0;V.morphAttributes.position!==void 0&&(Mt=1),V.morphAttributes.normal!==void 0&&(Mt=2),V.morphAttributes.color!==void 0&&(Mt=3);let mt,tt,_t,Et;if(F){let Tt=bi[F];mt=Tt.vertexShader,tt=Tt.fragmentShader}else{mt=x.vertexShader,tt=x.fragmentShader;let Tt=o.getVertexShaderStage(x),Qt=o.getFragmentShaderStage(x);o.update(x,Tt,Qt),_t=Tt.id,Et=Qt.id}let Dt=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Yt=z.isInstancedMesh===!0,pe=z.isBatchedMesh===!0,Wt=!!x.map,Zt=!!x.matcap,ge=!!D,ne=ge&&D.isPMREMTexture===!0,Ce=!!x.aoMap,ve=!!x.lightMap,ke=!!x.bumpMap&&x.wireframe===!1,re=!!x.normalMap,ze=!!x.displacementMap,we=!!x.emissiveMap,De=!!x.metalnessMap,Me=!!x.roughnessMap,Ge=x.anisotropy>0,y=x.clearcoat>0,k=x.diffuseRoughness>0,K=x.dispersion>0,X=x.retroreflectivity>0,O=x.iridescence>0,ht=x.sheen>0,ot=x.transmission>0,ut=Ge&&!!x.anisotropyMap,M=y&&!!x.clearcoatMap,v=y&&!!x.clearcoatNormalMap,P=y&&!!x.clearcoatRoughnessMap,J=k&&!!x.diffuseRoughnessMap,$=O&&!!x.iridescenceMap,lt=O&&!!x.iridescenceThicknessMap,ct=ht&&!!x.sheenColorMap,et=ht&&!!x.sheenRoughnessMap,j=!!x.specularMap,ft=!!x.specularColorMap,Rt=!!x.specularIntensityMap,U=ot&&!!x.transmissionMap,st=ot&&!!x.thicknessMap,pt=!!x.gradientMap,St=!!x.alphaMap,Lt=x.alphaTest>0,Nt=!!x.alphaHash,$t=!!x.extensions,dt=yi;x.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(dt=s.toneMapping);let ie=ne?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Gt={shaderID:F,shaderType:x.type,shaderName:x.name,vertexShader:mt,fragmentShader:tt,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:Et,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:pe,batchingColor:pe&&z._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&z.instanceColor!==null,instancingMorph:Yt&&z.morphTexture!==null,outputColorSpace:Dt===null?s.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:Zt,envMap:ge,envMapMode:ge&&D.mapping,envMapPMREM:ne,envMapMaxLod:ne?ie.length-1:null,envMapSize:ne?ie[0].width:null,aoMap:Ce,lightMap:ve,bumpMap:ke,normalMap:re,displacementMap:ze,emissiveMap:we,normalMapObjectSpace:re&&x.normalMapType===nu,normalMapTangentSpace:re&&x.normalMapType===qo,packedNormalMap:re&&x.normalMapType===qo&&O0(x.normalMap.format),metalnessMap:De,roughnessMap:Me,anisotropy:Ge,anisotropyMap:ut,clearcoat:y,clearcoatMap:M,clearcoatNormalMap:v,clearcoatRoughnessMap:P,diffuseRoughness:k,diffuseRoughnessMap:J,dispersion:K,retroreflection:X,iridescence:O,iridescenceMap:$,iridescenceThicknessMap:lt,sheen:ht,sheenColorMap:ct,sheenRoughnessMap:et,specularMap:j,specularColorMap:ft,specularIntensityMap:Rt,transmission:ot,transmissionMap:U,thicknessMap:st,gradientMap:pt,opaque:x.transparent===!1&&x.blending===Js&&x.alphaToCoverage===!1,alphaMap:St,alphaTest:Lt,alphaHash:Nt,combine:x.combine,mapUv:Wt&&f(x.map.channel),aoMapUv:Ce&&f(x.aoMap.channel),lightMapUv:ve&&f(x.lightMap.channel),bumpMapUv:ke&&f(x.bumpMap.channel),normalMapUv:re&&f(x.normalMap.channel),displacementMapUv:ze&&f(x.displacementMap.channel),emissiveMapUv:we&&f(x.emissiveMap.channel),metalnessMapUv:De&&f(x.metalnessMap.channel),roughnessMapUv:Me&&f(x.roughnessMap.channel),anisotropyMapUv:ut&&f(x.anisotropyMap.channel),clearcoatMapUv:M&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:et&&f(x.sheenRoughnessMap.channel),specularMapUv:j&&f(x.specularMap.channel),specularColorMapUv:ft&&f(x.specularColorMap.channel),specularIntensityMapUv:Rt&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:st&&f(x.thicknessMap.channel),alphaMapUv:St&&f(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(re||Ge),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(Wt||St),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&re===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:At,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Mt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:q.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:dt,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Ee,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Ee,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Xn,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function g(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let N in x.defines)w.push(N),w.push(x.defines[N]);return x.isRawShaderMaterial===!1&&(p(w,x),_(w,x)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function _(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let w=h[x.type],N;if(w){let I=bi[w];N=mu.clone(I.uniforms)}else N=x.uniforms;return N}function C(x,w){let N=l.get(w);return N!==void 0?++N.usedTimes:(N=new U0(s,w,x,i),u.push(N),l.set(w,N)),N}function b(x){if(--x.usedTimes===0){let w=u.indexOf(x);u[w]=u[u.length-1],u.pop(),l.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function T(){o.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:S,acquireProgram:C,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:T}}function k0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function z0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Uu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Fu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,m,g,p,_){let S=s[t];return S===void 0?(S={id:h.id,object:h,geometry:f,material:m,materialVariant:a(h),groupOrder:g,renderOrder:h.renderOrder,z:p,group:_},s[t]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=m,S.materialVariant=a(h),S.groupOrder=g,S.renderOrder=h.renderOrder,S.z=p,S.group=_),t++,S}function c(h,f,m,g,p,_,S){S.reversedDepth===!0&&(p=-p);let C=o(h,f,m,g,p,_);m.transmission>0?n.push(C):m.transparent===!0?i.push(C):e.push(C)}function u(h,f,m,g,p,_){let S=o(h,f,m,g,p,_);m.transmission>0?n.unshift(S):m.transparent===!0?i.unshift(S):e.unshift(S)}function l(h,f){e.length>1&&e.sort(h||z0),n.length>1&&n.sort(f||Uu),i.length>1&&i.sort(f||Uu)}function d(){for(let h=t,f=s.length;h<f;h++){let m=s[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:c,unshift:u,finish:d,sort:l}}function V0(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Fu,s.set(n,[a])):i>=r.length?(a=new Fu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function G0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new Jt};break;case"SpotLight":e={position:new rt,direction:new rt,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return s[t.id]=e,e}}}function H0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var W0=0;function $0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function X0(s){let t=new G0,e=H0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new rt,r=new me,a=new me;function o(u){let l=0,d=0,h=0,f=0,m=0,g=0,p=0,_=0,S=0,C=0,b=0,E=0,T=0,x=0,w=0,N=0;u.sort($0);for(let z=0,q=u.length;z<q;z++){let B=u[z],V=B.color,Y=B.intensity,it=B.distance,D=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===es?D=B.shadow.map.texture:D=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)l+=V.r*Y,d+=V.g*Y,h+=V.b*Y;else if(B.isSunLight){let F=t.get(B);if(F.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let G=B.shadow,Z=e.get(B);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[m]=Z,n.sunShadowMap[m]=D;let yt=G.getViewportCount();for(let Mt=0;Mt<yt;Mt++)n.sunShadowMatrix[g+Mt]=G.getMatrix(Mt),n.sunShadowCascade[g+Mt]=G._cascadeData[Mt];g+=yt,m++}n.sun[f]=F,f++}else if(B.isDirectionalLight){let F=t.get(B);if(F.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let G=B.shadow,Z=e.get(B);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.directionalShadow[p]=Z,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=B.shadow.matrix,E++}n.directional[p]=F,p++}else if(B.isSpotLight){let F=t.get(B);F.position.setFromMatrixPosition(B.matrixWorld),F.color.copy(V).multiplyScalar(Y),F.distance=it,F.coneCos=Math.cos(B.angle),F.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),F.decay=B.decay,n.spot[S]=F;let G=B.shadow;if(B.map&&(n.spotLightMap[w]=B.map,w++,G.updateMatrices(B),B.castShadow&&N++),n.spotLightMatrix[S]=G.matrix,B.castShadow){let Z=e.get(B);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,n.spotShadow[S]=Z,n.spotShadowMap[S]=D,x++}S++}else if(B.isRectAreaLight){let F=t.get(B);F.color.copy(V).multiplyScalar(Y),F.halfWidth.set(B.width*.5,0,0),F.halfHeight.set(0,B.height*.5,0),n.rectArea[C]=F,C++}else if(B.isPointLight){let F=t.get(B);if(F.color.copy(B.color).multiplyScalar(B.intensity),F.distance=B.distance,F.decay=B.decay,B.castShadow){let G=B.shadow,Z=e.get(B);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,n.pointShadow[_]=Z,n.pointShadowMap[_]=D,n.pointShadowMatrix[_]=B.shadow.matrix,T++}n.point[_]=F,_++}else if(B.isHemisphereLight){let F=t.get(B);F.skyColor.copy(B.color).multiplyScalar(Y),F.groundColor.copy(B.groundColor).multiplyScalar(Y),n.hemi[b]=F,b++}}C>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==_||I.spotLength!==S||I.rectAreaLength!==C||I.hemiLength!==b||I.numSunShadows!==m||I.numDirectionalShadows!==E||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=C,n.point.length=_,n.hemi.length=b,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,I.sunLength=f,I.directionalLength=p,I.pointLength=_,I.spotLength=S,I.rectAreaLength=C,I.hemiLength=b,I.numSunShadows=m,I.numDirectionalShadows=E,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=w,n.version=W0++)}function c(u,l){let d=0,h=0,f=0,m=0,g=0,p=0,_=l.matrixWorldInverse;for(let S=0,C=u.length;S<C;S++){let b=u[S];if(b.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(_),d++}else if(b.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),h++}else if(b.isSpotLight){let E=n.spot[m];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(_),m++}else if(b.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),a.identity(),r.copy(b.matrixWorld),r.premultiply(_),a.extractRotation(r),E.halfWidth.set(b.width*.5,0,0),E.halfHeight.set(0,b.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(b.matrixWorld),E.position.applyMatrix4(_),f++}else if(b.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(b.matrixWorld),E.direction.transformDirection(_),p++}}}return{setup:o,setupView:c,state:n}}function Ou(s){let t=new X0(s),e=[],n=[],i=[];function r(d){l.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function c(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){t.setupView(e,d)}let l={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o}}function q0(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Ou(s),t.set(i,[o])):r>=a.length?(o=new Ou(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z0=`uniform sampler2D shadow_pass;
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
}`,J0=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],K0=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],Bu=new me,Jr=new rt,bc=new rt;function j0(s,t,e){let n=new Zi,i=new ue,r=new ue,a=new Le,o=new Ya,c=new Za,u={},l=e.maxTextureSize,d={[Qi]:rn,[rn]:Qi,[Xn]:Xn},h=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Y0,fragmentShader:Z0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Wn;m.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Be(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let _=this.type;this.render=function(T,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Dh&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us);let N=s.getRenderTarget(),I=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),q=s.state;q.setBlending(ds),q.buffers.depth.getReversed()===!0?q.buffers.color.setClear(0,0,0,0):q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let B=_!==this.type;B&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Y=>Y.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Y=T.length;V<Y;V++){let it=T[V],D=it.shadow;if(D===void 0){ee("WebGLShadowMap:",it,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;i.copy(D.mapSize);let F=D.getFrameExtents();i.multiply(F),r.copy(D.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/F.x),i.x=r.x*F.x,D.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/F.y),i.y=r.y*F.y,D.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=G,D.map===null||B===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Zs){if(it.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Dn(i.x,i.y,{format:es,type:ni,minFilter:bn,magFilter:bn,generateMipmaps:!1}),D.map.texture.name=it.name+".shadowMap",D.map.depthTexture=new Ui(i.x,i.y,Un),D.map.depthTexture.name=it.name+".shadowMapDepth",D.map.depthTexture.format=fi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ve,D.map.depthTexture.magFilter=Ve}else it.isPointLight?(D.map=new jr(i.x),D.map.depthTexture=new Ir(i.x,ei)):(D.map=new Dn(i.x,i.y),D.map.depthTexture=new Ui(i.x,i.y,ei)),D.map.depthTexture.name=it.name+".shadowMap",D.map.depthTexture.format=fi,this.type===us?(D.map.depthTexture.compareFunction=G?dc:uc,D.map.depthTexture.minFilter=bn,D.map.depthTexture.magFilter=bn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ve,D.map.depthTexture.magFilter=Ve);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==i.x||D.map.height!==i.y)&&D.map.setSize(i.x,i.y);let Z=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();it.isPointLight!==!0&&D.updateMatrices(it,w);let yt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:w.layers;for(let Mt=0;Mt<Z;Mt++){let mt=D.getCamera(Mt);if(it.isPointLight){let tt=D.camera,_t=D.matrix,Et=it.distance||tt.far;Et!==tt.far&&(tt.far=Et,tt.updateProjectionMatrix()),Jr.setFromMatrixPosition(it.matrixWorld),tt.position.copy(Jr),bc.copy(tt.position),bc.add(J0[Mt]),tt.up.copy(K0[Mt]),tt.lookAt(bc),tt.updateMatrixWorld(),_t.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Bu.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Bu,tt.coordinateSystem,tt.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,Mt),s.clear();else{Mt===0&&(s.setRenderTarget(D.map),s.clear());let tt=D.getViewport(Mt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),q.viewport(a)}n=D.getFrustum(Mt),b(x,w,mt,it,yt,this.type)}D.isPointLightShadow!==!0&&this.type===Zs&&S(D,w),D.needsUpdate=!1}_=this.type,p.needsUpdate=!1,s.setRenderTarget(N,I,z)};function S(T,x){let w=t.update(g);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Dn(i.x,i.y,{format:es,type:ni}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,w,h,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,w,f,g,null)}function C(T,x,w,N){let I=null,z=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(z!==void 0)I=z;else if(I=w.isPointLight===!0?c:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let q=I.uuid,B=x.uuid,V=u[q];V===void 0&&(V={},u[q]=V);let Y=V[B];Y===void 0&&(Y=I.clone(),V[B]=Y,x.addEventListener("dispose",E)),I=Y}if(I.visible=x.visible,I.wireframe=x.wireframe,N===Zs?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:d[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,w.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let q=s.properties.get(I);q.light=w}return I}function b(T,x,w,N,I,z){if(T.visible===!1)return;if(T.layers.test(I)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&z===Zs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);let V=t.update(T),Y=T.material;if(Array.isArray(Y)){let it=V.groups;for(let D=0,F=it.length;D<F;D++){let G=it[D],Z=Y[G.materialIndex];if(Z&&Z.visible){let yt=C(T,Z,N,z);T.onBeforeShadow(s,T,x,w,V,yt,G),s.renderBufferDirect(w,null,V,yt,T,G),T.onAfterShadow(s,T,x,w,V,yt,G)}}}else if(Y.visible){let it=C(T,Y,N,z);T.onBeforeShadow(s,T,x,w,V,it,null),s.renderBufferDirect(w,null,V,it,T,null),T.onAfterShadow(s,T,x,w,V,it,null)}}let B=T.children;for(let V=0,Y=B.length;V<Y;V++)b(B[V],x,w,N,I,z)}function E(T){T.target.removeEventListener("dispose",E);for(let w in u){let N=u[w],I=T.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function Q0(s,t){function e(){let U=!1,st=new Le,pt=null,St=new Le(0,0,0,0);return{setMask:function(Lt){pt!==Lt&&!U&&(s.colorMask(Lt,Lt,Lt,Lt),pt=Lt)},setLocked:function(Lt){U=Lt},setClear:function(Lt,Nt,$t,dt,ie){ie===!0&&(Lt*=dt,Nt*=dt,$t*=dt),st.set(Lt,Nt,$t,dt),St.equals(st)===!1&&(s.clearColor(Lt,Nt,$t,dt),St.copy(st))},reset:function(){U=!1,pt=null,St.set(-1,0,0,0)}}}function n(){let U=!1,st=!1,pt=null,St=null,Lt=null;return{setReversed:function(Nt){if(st!==Nt){let $t=t.get("EXT_clip_control");Nt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),st=Nt;let dt=Lt;Lt=null,this.setClear(dt)}},getReversed:function(){return st},setTest:function(Nt){Nt?At(s.DEPTH_TEST):Yt(s.DEPTH_TEST)},setMask:function(Nt){pt!==Nt&&!U&&(s.depthMask(Nt),pt=Nt)},setFunc:function(Nt){if(st&&(Nt=fu[Nt]),St!==Nt){switch(Nt){case La:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case Na:s.depthFunc(s.LESS);break;case Bs:s.depthFunc(s.LEQUAL);break;case Ua:s.depthFunc(s.EQUAL);break;case Fa:s.depthFunc(s.GEQUAL);break;case Oa:s.depthFunc(s.GREATER);break;case Ba:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=Nt}},setLocked:function(Nt){U=Nt},setClear:function(Nt){Lt!==Nt&&(Lt=Nt,st&&(Nt=1-Nt),s.clearDepth(Nt))},reset:function(){U=!1,pt=null,St=null,Lt=null,st=!1}}}function i(){let U=!1,st=null,pt=null,St=null,Lt=null,Nt=null,$t=null,dt=null,ie=null;return{setTest:function(Gt){U||(Gt?At(s.STENCIL_TEST):Yt(s.STENCIL_TEST))},setMask:function(Gt){st!==Gt&&!U&&(s.stencilMask(Gt),st=Gt)},setFunc:function(Gt,Tt,Qt){(pt!==Gt||St!==Tt||Lt!==Qt)&&(s.stencilFunc(Gt,Tt,Qt),pt=Gt,St=Tt,Lt=Qt)},setOp:function(Gt,Tt,Qt){(Nt!==Gt||$t!==Tt||dt!==Qt)&&(s.stencilOp(Gt,Tt,Qt),Nt=Gt,$t=Tt,dt=Qt)},setLocked:function(Gt){U=Gt},setClear:function(Gt){ie!==Gt&&(s.clearStencil(Gt),ie=Gt)},reset:function(){U=!1,st=null,pt=null,St=null,Lt=null,Nt=null,$t=null,dt=null,ie=null}}}let r=new e,a=new n,o=new i,c={},u=new WeakMap,l={},d={},h={},f=new WeakMap,m=[],g=null,p=!1,_=null,S=null,C=null,b=null,E=null,T=null,x=null,w=new Jt(0,0,0),N=0,I=!1,z=null,q=null,B=null,V=null,Y=null,it=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,F=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(G)[1]),D=F>=1):G.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),D=F>=2);let Z=null,yt={},Mt=s.getParameter(s.SCISSOR_BOX),mt=s.getParameter(s.VIEWPORT),tt=new Le().fromArray(Mt),_t=new Le().fromArray(mt);function Et(U,st,pt,St){let Lt=new Uint8Array(4),Nt=s.createTexture();s.bindTexture(U,Nt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $t=0;$t<pt;$t++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(st,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,Lt):s.texImage2D(st+$t,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Lt);return Nt}let Dt={};Dt[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),Dt[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Dt[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(s.DEPTH_TEST),a.setFunc(Bs),re(!1),ze(Wl),At(s.CULL_FACE),ve(ds);function At(U){l[U]!==!0&&(s.enable(U),l[U]=!0)}function Yt(U){l[U]!==!1&&(s.disable(U),l[U]=!1)}function pe(U,st){return U===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===st&&h[s.READ_FRAMEBUFFER]===st?!1:(s.bindFramebuffer(s.FRAMEBUFFER,st),h[s.DRAW_FRAMEBUFFER]=st,h[s.READ_FRAMEBUFFER]=st,!0):h[U]===st?!1:(s.bindFramebuffer(U,st),h[U]=st,!0)}function Wt(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),h[U]||null}function Zt(U,st){let pt=m,St=!1;if(U){pt=f.get(st),pt===void 0&&(pt=[],f.set(st,pt));let Lt=U.textures;if(pt.length!==Lt.length||pt[0]!==s.COLOR_ATTACHMENT0){for(let Nt=0,$t=Lt.length;Nt<$t;Nt++)pt[Nt]=s.COLOR_ATTACHMENT0+Nt;pt.length=Lt.length,St=!0}}else pt[0]!==s.BACK&&(pt[0]=s.BACK,St=!0);St&&s.drawBuffers(pt)}function ge(U){return g!==U?(s.useProgram(U),g=U,!0):!1}let ne={[fs]:s.FUNC_ADD,[Uh]:s.FUNC_SUBTRACT,[Fh]:s.FUNC_REVERSE_SUBTRACT};ne[Oh]=s.MIN,ne[Bh]=s.MAX;let Ce={[kh]:s.ZERO,[zh]:s.ONE,[Vh]:s.SRC_COLOR,[Yl]:s.SRC_ALPHA,[qh]:s.SRC_ALPHA_SATURATE,[$h]:s.DST_COLOR,[Hh]:s.DST_ALPHA,[Gh]:s.ONE_MINUS_SRC_COLOR,[Zl]:s.ONE_MINUS_SRC_ALPHA,[Xh]:s.ONE_MINUS_DST_COLOR,[Wh]:s.ONE_MINUS_DST_ALPHA,[Yh]:s.CONSTANT_COLOR,[Zh]:s.ONE_MINUS_CONSTANT_COLOR,[Jh]:s.CONSTANT_ALPHA,[Kh]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(U,st,pt,St,Lt,Nt,$t,dt,ie,Gt){if(U===ds){p===!0&&(Yt(s.BLEND),p=!1);return}if(p===!1&&(At(s.BLEND),p=!0),U!==Nh){if(U!==_||Gt!==I){if((S!==fs||E!==fs)&&(s.blendEquation(s.FUNC_ADD),S=fs,E=fs),Gt)switch(U){case Js:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $l:s.blendFunc(s.ONE,s.ONE);break;case Xl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ql:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:jt("WebGLState: Invalid blending: ",U);break}else switch(U){case Js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $l:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xl:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",U);break}C=null,b=null,T=null,x=null,w.set(0,0,0),N=0,_=U,I=Gt}return}Lt=Lt||st,Nt=Nt||pt,$t=$t||St,(st!==S||Lt!==E)&&(s.blendEquationSeparate(ne[st],ne[Lt]),S=st,E=Lt),(pt!==C||St!==b||Nt!==T||$t!==x)&&(s.blendFuncSeparate(Ce[pt],Ce[St],Ce[Nt],Ce[$t]),C=pt,b=St,T=Nt,x=$t),(dt.equals(w)===!1||ie!==N)&&(s.blendColor(dt.r,dt.g,dt.b,ie),w.copy(dt),N=ie),_=U,I=!1}function ke(U,st){U.side===Xn?Yt(s.CULL_FACE):At(s.CULL_FACE);let pt=U.side===rn;st&&(pt=!pt),re(pt),U.blending===Js&&U.transparent===!1?ve(ds):ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let St=U.stencilWrite;o.setTest(St),St&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),De(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?At(s.SAMPLE_ALPHA_TO_COVERAGE):Yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function re(U){z!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),z=U)}function ze(U){U!==Ph?(At(s.CULL_FACE),U!==q&&(U===Wl?s.cullFace(s.BACK):U===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Yt(s.CULL_FACE),q=U}function we(U){U!==B&&(D&&s.lineWidth(U),B=U)}function De(U,st,pt){U?(At(s.POLYGON_OFFSET_FILL),(V!==st||Y!==pt)&&(V=st,Y=pt,a.getReversed()&&(st=-st,pt=-pt),s.polygonOffset(st,pt))):Yt(s.POLYGON_OFFSET_FILL)}function Me(U){U?At(s.SCISSOR_TEST):Yt(s.SCISSOR_TEST)}function Ge(U){U===void 0&&(U=s.TEXTURE0+it-1),Z!==U&&(s.activeTexture(U),Z=U)}function y(U,st,pt){pt===void 0&&(Z===null?pt=s.TEXTURE0+it-1:pt=Z);let St=yt[pt];St===void 0&&(St={type:void 0,texture:void 0},yt[pt]=St),(St.type!==U||St.texture!==st)&&(Z!==pt&&(s.activeTexture(pt),Z=pt),s.bindTexture(U,st||Dt[U]),St.type=U,St.texture=st)}function k(){let U=yt[Z];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{s.compressedTexImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function O(){try{s.texSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function ht(){try{s.texSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function ut(){try{s.compressedTexSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function M(){try{s.texStorage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function v(){try{s.texStorage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function P(){try{s.texImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function J(){try{s.texImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function $(U){return d[U]!==void 0?d[U]:s.getParameter(U)}function lt(U,st){d[U]!==st&&(s.pixelStorei(U,st),d[U]=st)}function ct(U){tt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),tt.copy(U))}function et(U){_t.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),_t.copy(U))}function j(U,st){let pt=u.get(st);pt===void 0&&(pt=new WeakMap,u.set(st,pt));let St=pt.get(U);St===void 0&&(St=s.getUniformBlockIndex(st,U.name),s.uniformBlockBinding(st,St,St),pt.set(U,St))}function ft(U,st,pt){let Lt=u.get(st).get(U);c[Lt]!==pt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Lt,pt),c[Lt]=pt)}function Rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),l={},d={},Z=null,yt={},h={},c={},f=new WeakMap,m=[],g=null,p=!1,_=null,S=null,C=null,b=null,E=null,T=null,x=null,w=new Jt(0,0,0),N=0,I=!1,z=null,q=null,B=null,V=null,Y=null,tt.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:Yt,bindFramebuffer:pe,getBoundFramebuffer:Wt,drawBuffers:Zt,useProgram:ge,setBlending:ve,setMaterial:ke,setFlipSided:re,setCullFace:ze,setLineWidth:we,setPolygonOffset:De,setScissorTest:Me,activeTexture:Ge,bindTexture:y,unbindTexture:k,compressedTexImage2D:K,compressedTexImage3D:X,texImage2D:P,texImage3D:J,pixelStorei:lt,getParameter:$,updateUBOMapping:j,uniformBlockBinding:ft,texStorage2D:M,texStorage3D:v,texSubImage2D:O,texSubImage3D:ht,compressedTexSubImage2D:ot,compressedTexSubImage3D:ut,scissor:ct,viewport:et,reset:Rt}}function tx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ue,l=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,g=new FinalizationRegistry(M=>m.delete(M)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(M,v){return p?new OffscreenCanvas(M,v):zs("canvas")}function S(M,v,P){let J=1,$=ut(M);if(($.width>P||$.height>P)&&(J=P/Math.max($.width,$.height)),J<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let lt=Math.floor(J*$.width),ct=Math.floor(J*$.height);h===void 0&&(h=_(lt,ct));let et=v?_(lt,ct):h;return et.width=lt,et.height=ct,et.getContext("2d").drawImage(M,0,0,lt,ct),ee("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+lt+"x"+ct+")."),et}else return"data"in M&&ee("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),M;return M}function C(M){return M.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function b(M){s.generateMipmap(M)}function E(M){return M.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?s.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(M,v,P,J,$,lt=!1){if(M!==null){if(s[M]!==void 0)return s[M];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ct;J&&(ct=t.get("EXT_texture_norm16"),ct||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=v;if(v===s.RED&&(P===s.FLOAT&&(et=s.R32F),P===s.HALF_FLOAT&&(et=s.R16F),P===s.UNSIGNED_BYTE&&(et=s.R8),P===s.UNSIGNED_SHORT&&ct&&(et=ct.R16_EXT),P===s.SHORT&&ct&&(et=ct.R16_SNORM_EXT)),v===s.RED_INTEGER&&(P===s.UNSIGNED_BYTE&&(et=s.R8UI),P===s.UNSIGNED_SHORT&&(et=s.R16UI),P===s.UNSIGNED_INT&&(et=s.R32UI),P===s.BYTE&&(et=s.R8I),P===s.SHORT&&(et=s.R16I),P===s.INT&&(et=s.R32I)),v===s.RG&&(P===s.FLOAT&&(et=s.RG32F),P===s.HALF_FLOAT&&(et=s.RG16F),P===s.UNSIGNED_BYTE&&(et=s.RG8),P===s.UNSIGNED_SHORT&&ct&&(et=ct.RG16_EXT),P===s.SHORT&&ct&&(et=ct.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(P===s.UNSIGNED_BYTE&&(et=s.RG8UI),P===s.UNSIGNED_SHORT&&(et=s.RG16UI),P===s.UNSIGNED_INT&&(et=s.RG32UI),P===s.BYTE&&(et=s.RG8I),P===s.SHORT&&(et=s.RG16I),P===s.INT&&(et=s.RG32I)),v===s.RGB_INTEGER&&(P===s.UNSIGNED_BYTE&&(et=s.RGB8UI),P===s.UNSIGNED_SHORT&&(et=s.RGB16UI),P===s.UNSIGNED_INT&&(et=s.RGB32UI),P===s.BYTE&&(et=s.RGB8I),P===s.SHORT&&(et=s.RGB16I),P===s.INT&&(et=s.RGB32I)),v===s.RGBA_INTEGER&&(P===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),P===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),P===s.UNSIGNED_INT&&(et=s.RGBA32UI),P===s.BYTE&&(et=s.RGBA8I),P===s.SHORT&&(et=s.RGBA16I),P===s.INT&&(et=s.RGBA32I)),v===s.RGB&&(P===s.UNSIGNED_SHORT&&ct&&(et=ct.RGB16_EXT),P===s.SHORT&&ct&&(et=ct.RGB16_SNORM_EXT),P===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),P===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),v===s.RGBA){let j=lt?_r:xe.getTransfer($);P===s.FLOAT&&(et=s.RGBA32F),P===s.HALF_FLOAT&&(et=s.RGBA16F),P===s.UNSIGNED_BYTE&&(et=j===Ee?s.SRGB8_ALPHA8:s.RGBA8),P===s.UNSIGNED_SHORT&&ct&&(et=ct.RGBA16_EXT),P===s.SHORT&&ct&&(et=ct.RGBA16_SNORM_EXT),P===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),P===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(M,v){let P;return M?v===null||v===ei||v===ms?P=s.DEPTH24_STENCIL8:v===Un?P=s.DEPTH32F_STENCIL8:v===Ks&&(P=s.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ei||v===ms?P=s.DEPTH_COMPONENT24:v===Un?P=s.DEPTH_COMPONENT32F:v===Ks&&(P=s.DEPTH_COMPONENT16),P}function w(M,v){return C(M)===!0||M.isFramebufferTexture&&M.minFilter!==Ve&&M.minFilter!==bn?Math.log2(Math.max(v.width,v.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?v.mipmaps.length:1}function N(M){let v=new WeakRef(M);n.get(M).__ref=v,m.add(v),g.register(M,v,v)}function I(M){let v=n.get(M).__ref;v!==void 0&&(m.delete(v),g.unregister(v))}function z(M){B(M.target)}function q(M){V(M.target)}function B(M){M.removeEventListener("dispose",z),I(M),it(M),M.isVideoTexture&&l.delete(M),M.isHTMLTexture&&d.delete(M)}function V(M){M.removeEventListener("dispose",q),I(M),F(M)}function Y(){for(let M of m){let v=M.deref();v!==void 0&&(v.isRenderTarget===!0?V(v):B(v))}m.clear(),d.clear()}function it(M){let v=n.get(M);if(v.__webglInit===void 0)return;let P=M.source,J=f.get(P);if(J){let $=J[v.__cacheKey];$.usedTimes--,$.usedTimes===0&&D(M),Object.keys(J).length===0&&f.delete(P)}n.remove(M)}function D(M){let v=n.get(M);s.deleteTexture(v.__webglTexture);let P=M.source,J=f.get(P);delete J[v.__cacheKey],a.memory.textures--}function F(M){let v=n.get(M);v.__depthDisposeCallback&&v.__depthDisposeCallback();let P=M.depthTexture;if(P&&P.renderTarget===M&&B(P),M.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(v.__webglFramebuffer[$]))for(let lt=0;lt<v.__webglFramebuffer[$].length;lt++)s.deleteFramebuffer(v.__webglFramebuffer[$][lt]);else s.deleteFramebuffer(v.__webglFramebuffer[$]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[$])}else{if(Array.isArray(v.__webglFramebuffer))for(let $=0;$<v.__webglFramebuffer.length;$++)s.deleteFramebuffer(v.__webglFramebuffer[$]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let $=0;$<v.__webglColorRenderbuffer.length;$++)v.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[$]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let J=M.textures;for(let $=0,lt=J.length;$<lt;$++){let ct=n.get(J[$]);ct.__webglTexture&&(s.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(J[$])}n.remove(M)}let G=0;function Z(){G=0}function yt(){return G}function Mt(M){G=M}function mt(){let M=G;return M>=i.maxTextures&&ee("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,M}function tt(M){let v=[];return v.push(M.wrapS),v.push(M.wrapT),v.push(M.wrapR||0),v.push(M.magFilter),v.push(M.minFilter),v.push(M.anisotropy),v.push(M.internalFormat),v.push(M.format),v.push(M.type),v.push(M.generateMipmaps),v.push(M.mipmapsAutoUpdate),v.push(M.premultiplyAlpha),v.push(M.flipY),v.push(M.unpackAlignment),v.push(M.colorSpace),v.join()}function _t(M,v){let P=n.get(M);if(M.isVideoTexture&&ht(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&P.__version!==M.version){let J=M.image;if(J===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(P,M,v);return}}else M.isExternalTexture&&(P.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,P.__webglTexture,s.TEXTURE0+v)}function Et(M,v){let P=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&P.__version!==M.version){ve(P,M,v);return}else M.isExternalTexture&&(P.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,P.__webglTexture,s.TEXTURE0+v)}function Dt(M,v){let P=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&P.__version!==M.version){ve(P,M,v);return}e.bindTexture(s.TEXTURE_3D,P.__webglTexture,s.TEXTURE0+v)}function At(M,v){let P=n.get(M);if(M.version>0&&P.__version!==M.version){ke(P,M,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+v)}let Yt={[ka]:s.REPEAT,[ui]:s.CLAMP_TO_EDGE,[za]:s.MIRRORED_REPEAT},pe={[Ve]:s.NEAREST,[lo]:s.NEAREST_MIPMAP_NEAREST,[sc]:s.NEAREST_MIPMAP_LINEAR,[bn]:s.LINEAR,[tu]:s.LINEAR_MIPMAP_NEAREST,[ps]:s.LINEAR_MIPMAP_LINEAR},Wt={[su]:s.NEVER,[fc]:s.ALWAYS,[ru]:s.LESS,[uc]:s.LEQUAL,[au]:s.EQUAL,[dc]:s.GEQUAL,[ou]:s.GREATER,[lu]:s.NOTEQUAL};function Zt(M,v){let P=v.magFilter,J=v.minFilter;if(v.type===Un&&v.format!==fi&&v.format!==vi&&t.has("OES_texture_float_linear")===!1&&((P!==Ve||J!==Ve&&J!==lo)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),P=Ve,J=J!==Ve&&J!==bn&&v.mipmaps.length>0?lo:Ve),s.texParameteri(M,s.TEXTURE_WRAP_S,Yt[v.wrapS]),s.texParameteri(M,s.TEXTURE_WRAP_T,Yt[v.wrapT]),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,Yt[v.wrapR]),s.texParameteri(M,s.TEXTURE_MAG_FILTER,pe[P]),s.texParameteri(M,s.TEXTURE_MIN_FILTER,pe[J]),v.compareFunction&&(s.texParameteri(M,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(M,s.TEXTURE_COMPARE_FUNC,Wt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ve||v.minFilter!==sc&&v.minFilter!==ps||v.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let $=t.get("EXT_texture_filter_anisotropic");s.texParameterf(M,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ge(M,v){let P=!1;M.__webglInit===void 0&&(M.__webglInit=!0,v.addEventListener("dispose",z),N(v));let J=v.source,$=f.get(J);$===void 0&&($={},f.set(J,$));let lt=tt(v);if(lt!==M.__cacheKey){$[lt]===void 0&&($[lt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,P=!0),$[lt].usedTimes++;let ct=$[M.__cacheKey];ct!==void 0&&($[M.__cacheKey].usedTimes--,ct.usedTimes===0&&D(v)),M.__cacheKey=lt,M.__webglTexture=$[lt].texture}return P}function ne(M,v,P){return Math.floor(Math.floor(M/P)/v)}function Ce(M,v,P,J){let lt=M.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,P,J,v.data);else{lt.sort((Rt,U)=>Rt.start-U.start);let ct=0;for(let Rt=1;Rt<lt.length;Rt++){let U=lt[ct],st=lt[Rt],pt=U.start+U.count,St=ne(st.start,v.width,4),Lt=ne(U.start,v.width,4);st.start<=pt+1&&St===Lt&&ne(st.start+st.count-1,v.width,4)===St?U.count=Math.max(U.count,st.start+st.count-U.start):(++ct,lt[ct]=st)}lt.length=ct+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),j=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Rt=0,U=lt.length;Rt<U;Rt++){let st=lt[Rt],pt=Math.floor(st.start/4),St=Math.ceil(st.count/4),Lt=pt%v.width,Nt=Math.floor(pt/v.width),$t=St,dt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,Lt,Nt,$t,dt,P,J,v.data)}M.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,j),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function ve(M,v,P){let J=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(J=s.TEXTURE_3D);let $=ge(M,v),lt=v.source;e.bindTexture(J,M.__webglTexture,s.TEXTURE0+P);let ct=n.get(lt);if(lt.version!==ct.__version||$===!0){if(e.activeTexture(s.TEXTURE0+P),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let dt=xe.getPrimaries(xe.workingColorSpace),ie=v.colorSpace===Oi?null:xe.getPrimaries(v.colorSpace),Gt=v.colorSpace===Oi||dt===ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let j=S(v.image,!1,i.maxTextureSize);j=ot(v,j);let ft=r.convert(v.format,v.colorSpace),Rt=r.convert(v.type),U=T(v.internalFormat,ft,Rt,v.normalized,v.colorSpace,v.isVideoTexture);Zt(J,v);let st,pt=v.mipmaps,St=v.isVideoTexture!==!0,Lt=ct.__version===void 0||$===!0,Nt=lt.dataReady,$t=w(v,j);if(v.isDepthTexture)U=x(v.format===vi,v.type),Lt&&(St?e.texStorage2D(s.TEXTURE_2D,1,U,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,U,j.width,j.height,0,ft,Rt,null));else if(v.isDataTexture)if(pt.length>0){St&&Lt&&e.texStorage2D(s.TEXTURE_2D,$t,U,pt[0].width,pt[0].height);for(let dt=0,ie=pt.length;dt<ie;dt++)st=pt[dt],St?Nt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,st.width,st.height,ft,Rt,st.data):e.texImage2D(s.TEXTURE_2D,dt,U,st.width,st.height,0,ft,Rt,st.data);v.generateMipmaps=!1}else St?(Lt&&e.texStorage2D(s.TEXTURE_2D,$t,U,j.width,j.height),Nt&&Ce(v,j,ft,Rt)):e.texImage2D(s.TEXTURE_2D,0,U,j.width,j.height,0,ft,Rt,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){St&&Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,U,pt[0].width,pt[0].height,j.depth);for(let dt=0,ie=pt.length;dt<ie;dt++)if(st=pt[dt],v.format!==ii)if(ft!==null)if(St){if(Nt)if(v.layerUpdates.size>0){let Gt=vc(st.width,st.height,v.format,v.type);for(let Tt of v.layerUpdates){let Qt=st.data.subarray(Tt*Gt/st.data.BYTES_PER_ELEMENT,(Tt+1)*Gt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,Tt,st.width,st.height,1,ft,Qt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,j.depth,ft,st.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,dt,U,st.width,st.height,j.depth,0,st.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,dt,0,0,0,st.width,st.height,j.depth,ft,Rt,st.data):e.texImage3D(s.TEXTURE_2D_ARRAY,dt,U,st.width,st.height,j.depth,0,ft,Rt,st.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{St&&Lt&&e.texStorage2D(s.TEXTURE_2D,$t,U,pt[0].width,pt[0].height);for(let dt=0,ie=pt.length;dt<ie;dt++)st=pt[dt],v.format!==ii?ft!==null?St?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,dt,0,0,st.width,st.height,ft,st.data):e.compressedTexImage2D(s.TEXTURE_2D,dt,U,st.width,st.height,0,st.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Nt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,st.width,st.height,ft,Rt,st.data):e.texImage2D(s.TEXTURE_2D,dt,U,st.width,st.height,0,ft,Rt,st.data)}else if(v.isDataArrayTexture)if(St){if(Lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,$t,U,j.width,j.height,j.depth),Nt)if(v.layerUpdates.size>0){let dt=vc(j.width,j.height,v.format,v.type);for(let ie of v.layerUpdates){let Gt=j.data.subarray(ie*dt/j.data.BYTES_PER_ELEMENT,(ie+1)*dt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ie,j.width,j.height,1,ft,Rt,Gt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ft,Rt,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,U,j.width,j.height,j.depth,0,ft,Rt,j.data);else if(v.isData3DTexture)St?(Lt&&e.texStorage3D(s.TEXTURE_3D,$t,U,j.width,j.height,j.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ft,Rt,j.data)):e.texImage3D(s.TEXTURE_3D,0,U,j.width,j.height,j.depth,0,ft,Rt,j.data);else if(v.isFramebufferTexture){if(Lt)if(St)e.texStorage2D(s.TEXTURE_2D,$t,U,j.width,j.height);else{let dt=j.width,ie=j.height;for(let Gt=0;Gt<$t;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,U,dt,ie,0,ft,Rt,null),dt>>=1,ie>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let dt=s.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==dt){dt.appendChild(j),d.add(v),dt.onpaint=Qt=>{let Pe=Qt.changedElements;for(let Je of d)Pe.includes(Je.image)&&(Je.needsUpdate=!0)},dt.requestPaint();return}let ie;try{ie=dt.getElementImageDefaultSize(j)}catch(Qt){if(Qt.name!=="InvalidStateError")throw Qt;dt.requestPaint();return}let Gt=Math.ceil(ie.width),Tt=Math.ceil(ie.height);if(Gt===0||Tt===0)return;(Lt||M.__width!==Gt||M.__height!==Tt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Gt,Tt,0,s.RGBA,s.UNSIGNED_BYTE,null),M.__width=Gt,M.__height=Tt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,j,{width:Gt,height:Tt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(St&&Lt){let dt=ut(pt[0]);e.texStorage2D(s.TEXTURE_2D,$t,U,dt.width,dt.height)}for(let dt=0,ie=pt.length;dt<ie;dt++)st=pt[dt],St?Nt&&e.texSubImage2D(s.TEXTURE_2D,dt,0,0,ft,Rt,st):e.texImage2D(s.TEXTURE_2D,dt,U,ft,Rt,st);v.generateMipmaps=!1}else if(St){if(Lt){let dt=ut(j);e.texStorage2D(s.TEXTURE_2D,$t,U,dt.width,dt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,Rt,j)}else e.texImage2D(s.TEXTURE_2D,0,U,ft,Rt,j);C(v)&&v.mipmapsAutoUpdate===!0&&b(J),ct.__version=lt.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function ke(M,v,P){if(v.image.length!==6)return;let J=ge(M,v),$=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,M.__webglTexture,s.TEXTURE0+P);let lt=n.get($);if($.version!==lt.__version||J===!0){e.activeTexture(s.TEXTURE0+P);let ct=xe.getPrimaries(xe.workingColorSpace),et=v.colorSpace===Oi?null:xe.getPrimaries(v.colorSpace),j=v.colorSpace===Oi||ct===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let ft=v.isCompressedTexture||v.image[0].isCompressedTexture,Rt=v.image[0]&&v.image[0].isDataTexture,U=[];for(let Tt=0;Tt<6;Tt++)!ft&&!Rt?U[Tt]=S(v.image[Tt],!0,i.maxCubemapSize):U[Tt]=Rt?v.image[Tt].image:v.image[Tt],U[Tt]=ot(v,U[Tt]);let st=U[0],pt=r.convert(v.format,v.colorSpace),St=r.convert(v.type),Lt=T(v.internalFormat,pt,St,v.normalized,v.colorSpace),Nt=v.isVideoTexture!==!0,$t=lt.__version===void 0||J===!0,dt=$.dataReady,ie=w(v,st);Zt(s.TEXTURE_CUBE_MAP,v);let Gt;if(v.isDepthTexture){if(Lt=x(v.format===vi,v.type),$t)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Lt,st.width,st.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Lt,st.width,st.height,0,pt,St,null)}else if(ft){Nt&&$t&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,Lt,st.width,st.height);for(let Tt=0;Tt<6;Tt++){Gt=U[Tt].mipmaps;for(let Qt=0;Qt<Gt.length;Qt++){let Pe=Gt[Qt];v.format!==ii?pt!==null?Nt?dt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,0,0,Pe.width,Pe.height,pt,Pe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,Lt,Pe.width,Pe.height,0,Pe.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,0,0,Pe.width,Pe.height,pt,St,Pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt,Lt,Pe.width,Pe.height,0,pt,St,Pe.data)}}}else{if(Gt=v.mipmaps,Nt&&$t){Gt.length>0&&ie++;let Tt=ut(U[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ie,Lt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Rt){Nt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,U[Tt].width,U[Tt].height,pt,St,U[Tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Lt,U[Tt].width,U[Tt].height,0,pt,St,U[Tt].data);for(let Qt=0;Qt<Gt.length;Qt++){let Je=Gt[Qt].image[Tt].image;Nt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,0,0,Je.width,Je.height,pt,St,Je.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,Lt,Je.width,Je.height,0,pt,St,Je.data)}}else{Nt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,pt,St,U[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,Lt,pt,St,U[Tt]);for(let Qt=0;Qt<Gt.length;Qt++){let Pe=Gt[Qt];Nt?dt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,0,0,pt,St,Pe.image[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Qt+1,Lt,pt,St,Pe.image[Tt])}}}C(v)&&v.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),lt.__version=$.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function re(M,v,P,J,$,lt){let ct=r.convert(P.format,P.colorSpace),et=r.convert(P.type),j=T(P.internalFormat,ct,et,P.normalized,P.colorSpace),ft=n.get(v),Rt=n.get(P);if(Rt.__renderTarget=v,!ft.__hasExternalTextures){let U=Math.max(1,v.width>>lt),st=Math.max(1,v.height>>lt);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,lt,j,U,st,v.depth,0,ct,et,null):e.texImage2D($,lt,j,U,st,0,ct,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,M),O(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,$,Rt.__webglTexture,0,X(v)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,$,Rt.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(M,v,P){if(s.bindRenderbuffer(s.RENDERBUFFER,M),v.depthBuffer){let J=v.depthTexture,$=J&&J.isDepthTexture?J.type:null,lt=x(v.stencilBuffer,$),ct=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;O(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,X(v),lt,v.width,v.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,X(v),lt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,lt,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,M)}else{let J=v.textures;for(let $=0;$<J.length;$++){let lt=J[$],ct=r.convert(lt.format,lt.colorSpace),et=r.convert(lt.type),j=T(lt.internalFormat,ct,et,lt.normalized,lt.colorSpace);O(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,X(v),j,v.width,v.height):P?s.renderbufferStorageMultisample(s.RENDERBUFFER,X(v),j,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,j,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(M,v,P){let J=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,M),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(v.depthTexture);$.__renderTarget=v;let lt=J?v.depthTexture.image[0]:v.depthTexture.image;(!$.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),J?At(v.depthTexture,0):_t(v.depthTexture,0);let ct=$.__webglTexture,et=X(v),j=J?s.TEXTURE_CUBE_MAP_POSITIVE_X+P:s.TEXTURE_2D,ft=v.depthTexture.format===vi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===fi)O(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,j,ct,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,ft,j,ct,0);else if(v.depthTexture.format===vi)O(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,j,ct,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,ft,j,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(M){let v=n.get(M),P=M.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==M.depthTexture){let J=M.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),J){let $=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,J.removeEventListener("dispose",$)};J.addEventListener("dispose",$),v.__depthDisposeCallback=$}v.__boundDepthTexture=J}if(M.depthTexture&&!v.__autoAllocateDepthBuffer)if(P)for(let J=0;J<6;J++)we(v.__webglFramebuffer[J],M,J);else M.texture.mipmaps.length>0?we(v.__webglFramebuffer[0],M,0):we(v.__webglFramebuffer,M,0);else if(P){v.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[J]),v.__webglDepthbuffer[J]===void 0)v.__webglDepthbuffer[J]=s.createRenderbuffer(),ze(v.__webglDepthbuffer[J],M,!1);else{let $=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,lt)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),ze(v.__webglDepthbuffer,M,!1);else{let $=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Me(M,v,P){let J=n.get(M);v!==void 0&&re(J.__webglFramebuffer,M,M.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),P!==void 0&&De(M)}function Ge(M){let v=M.texture,P=n.get(M),J=n.get(v);M.addEventListener("dispose",q),N(M);let $=M.textures,lt=M.isWebGLCubeRenderTarget===!0,ct=$.length>1;if(ct||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=v.version,a.memory.textures++),lt){P.__webglFramebuffer=[];for(let et=0;et<6;et++)if(v.mipmaps.length>0){P.__webglFramebuffer[et]=[];for(let j=0;j<v.mipmaps.length;j++)P.__webglFramebuffer[et][j]=s.createFramebuffer()}else P.__webglFramebuffer[et]=s.createFramebuffer()}else{if(v.mipmaps.length>0){P.__webglFramebuffer=[];for(let et=0;et<v.mipmaps.length;et++)P.__webglFramebuffer[et]=s.createFramebuffer()}else P.__webglFramebuffer=s.createFramebuffer();if(ct)for(let et=0,j=$.length;et<j;et++){let ft=n.get($[et]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(M.samples>0&&O(M)===!1){P.__webglMultisampledFramebuffer=s.createFramebuffer(),P.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let et=0;et<$.length;et++){let j=$[et];P.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,P.__webglColorRenderbuffer[et]);let ft=r.convert(j.format,j.colorSpace),Rt=r.convert(j.type),U=T(j.internalFormat,ft,Rt,j.normalized,j.colorSpace,M.isXRRenderTarget===!0),st=X(M);s.renderbufferStorageMultisample(s.RENDERBUFFER,st,U,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,P.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),M.depthBuffer&&(P.__webglDepthRenderbuffer=s.createRenderbuffer(),ze(P.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Zt(s.TEXTURE_CUBE_MAP,v);for(let et=0;et<6;et++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)re(P.__webglFramebuffer[et][j],M,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,j);else re(P.__webglFramebuffer[et],M,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);C(v)?b(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let et=0,j=$.length;et<j;et++){let ft=$[et],Rt=n.get(ft),U=s.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(U=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(U,Rt.__webglTexture),Zt(U,ft),re(P.__webglFramebuffer,M,ft,s.COLOR_ATTACHMENT0+et,U,0),C(ft)&&b(U)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(et=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,J.__webglTexture),Zt(et,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)re(P.__webglFramebuffer[j],M,v,s.COLOR_ATTACHMENT0,et,j);else re(P.__webglFramebuffer,M,v,s.COLOR_ATTACHMENT0,et,0);C(v)?b(et):v.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&De(M)}function y(M){let v=M.textures;for(let P=0,J=v.length;P<J;P++){let $=v[P];if(C($)&&$.mipmapsAutoUpdate===!0){let lt=E(M),ct=n.get($).__webglTexture;e.bindTexture(lt,ct),b(lt),e.unbindTexture()}}}let k=[];function K(M){if(M.samples>0){if(O(M)===!1){let v=M.textures,P=M.width,J=M.height,$=s.COLOR_BUFFER_BIT,lt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=n.get(M),et=v.length>1;if(et)for(let ft=0;ft<v.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ft=0;ft<v.length;ft++){if(M.resolveDepthBuffer&&(M.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ct.__webglColorRenderbuffer[ft]);let Rt=n.get(v[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Rt,0)}s.blitFramebuffer(0,0,P,J,0,0,P,J,$,s.NEAREST),c===!0&&(k.length=0,k.push(s.COLOR_ATTACHMENT0+ft),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&k.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,k))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let ft=0;ft<v.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,ct.__webglColorRenderbuffer[ft]);let Rt=n.get(v[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,Rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&c){let v=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function X(M){return Math.min(i.maxSamples,M.samples)}function O(M){let v=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ht(M){let v=a.render.frame;l.get(M)!==v&&(l.set(M,v),M.update())}function ot(M,v){let P=M.colorSpace,J=M.format,$=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||P!==xr&&P!==Oi&&(xe.getTransfer(P)===Ee?(J!==ii||$!==Rn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",P)),v}function ut(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(u.width=M.naturalWidth||M.width,u.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(u.width=M.displayWidth,u.height=M.displayHeight):(u.width=M.width,u.height=M.height),u}this.allocateTextureUnit=mt,this.resetTextureUnits=Z,this.getTextureUnits=yt,this.setTextureUnits=Mt,this.setTexture2D=_t,this.setTexture2DArray=Et,this.setTexture3D=Dt,this.setTextureCube=At,this.rebindTextures=Me,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=y,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=re,this.useMultisampledRTT=O,this.dispose=Y}function ex(s,t){function e(n,i=Oi){let r,a=xe.getTransfer(i);if(n===Rn)return s.UNSIGNED_BYTE;if(n===ho)return s.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===oc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===rc)return s.BYTE;if(n===ac)return s.SHORT;if(n===Ks)return s.UNSIGNED_SHORT;if(n===co)return s.INT;if(n===ei)return s.UNSIGNED_INT;if(n===Un)return s.FLOAT;if(n===ni)return s.HALF_FLOAT;if(n===cc)return s.ALPHA;if(n===hc)return s.RGB;if(n===ii)return s.RGBA;if(n===fi)return s.DEPTH_COMPONENT;if(n===vi)return s.DEPTH_STENCIL;if(n===fo)return s.RED;if(n===po)return s.RED_INTEGER;if(n===es)return s.RG;if(n===mo)return s.RG_INTEGER;if(n===go)return s.RGBA_INTEGER;if(n===Hr||n===Wr||n===$r||n===Xr)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xo||n===_o||n===yo||n===vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mo||n===bo||n===So||n===wo||n===To||n===qr||n===Ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mo||n===bo)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wo)return r.COMPRESSED_R11_EAC;if(n===To)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qr)return r.COMPRESSED_RG11_EAC;if(n===Ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Eo||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===ko||n===zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Po)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ko)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===Go||n===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===$o||n===Yr||n===Xo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ix=`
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

}`,Ic=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Pr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _i({vertexShader:nx,fragmentShader:ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pc=class extends pi{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,u=null,l=null,d=null,h=null,f=null,m=null,g=typeof XRWebGLBinding<"u",p=new Ic,_={},S=e.getContextAttributes(),C=null,b=null,E=[],T=[],x=new ue,w=null,N=null,I=new Mn;I.viewport=new Le;let z=new Mn;z.viewport=new Le;let q=[I,z],B=new oo,V=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let _t=E[tt];return _t===void 0&&(_t=new Ws,E[tt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(tt){let _t=E[tt];return _t===void 0&&(_t=new Ws,E[tt]=_t),_t.getGripSpace()},this.getHand=function(tt){let _t=E[tt];return _t===void 0&&(_t=new Ws,E[tt]=_t),_t.getHandSpace()};function it(tt){let _t=T.indexOf(tt.inputSource);if(_t===-1)return;let Et=E[_t];Et!==void 0&&(Et.update(tt.inputSource,tt.frame,u||a),Et.dispatchEvent({type:tt.type,data:tt.inputSource}))}function D(){i.removeEventListener("select",it),i.removeEventListener("selectstart",it),i.removeEventListener("selectend",it),i.removeEventListener("squeeze",it),i.removeEventListener("squeezestart",it),i.removeEventListener("squeezeend",it),i.removeEventListener("end",D),i.removeEventListener("inputsourceschange",F);for(let tt=0;tt<E.length;tt++){let _t=T[tt];_t!==null&&(T[tt]=null,E[tt].disconnect(_t))}V=null,Y=null,p.reset();for(let tt in _)delete _[tt];if(t.setRenderTarget(C),f=null,h=null,d=null,i=null,b=null,mt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),N!==null){let tt=N.camera;tt.fov=N.fov,tt.zoom=N.zoom,tt.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(tt){u=tt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(C=t.getRenderTarget(),i.addEventListener("select",it),i.addEventListener("selectstart",it),i.addEventListener("selectend",it),i.addEventListener("squeeze",it),i.addEventListener("squeezestart",it),i.addEventListener("squeezeend",it),i.addEventListener("end",D),i.addEventListener("inputsourceschange",F),S.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Dt=null,At=null;S.depth&&(At=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=S.stencil?vi:fi,Dt=S.stencil?ms:ei);let Yt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Yt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Dn(h.textureWidth,h.textureHeight,{format:ii,type:Rn,depthTexture:new Ui(h.textureWidth,h.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Et={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Dn(f.framebufferWidth,f.framebufferHeight,{format:ii,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await i.requestReferenceSpace(o),mt.setContext(i),mt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F(tt){for(let _t=0;_t<tt.removed.length;_t++){let Et=tt.removed[_t],Dt=T.indexOf(Et);Dt>=0&&(T[Dt]=null,E[Dt].disconnect(Et))}for(let _t=0;_t<tt.added.length;_t++){let Et=tt.added[_t],Dt=T.indexOf(Et);if(Dt===-1){for(let Yt=0;Yt<E.length;Yt++)if(Yt>=T.length){T.push(Et),Dt=Yt;break}else if(T[Yt]===null){T[Yt]=Et,Dt=Yt;break}if(Dt===-1)break}let At=E[Dt];At&&At.connect(Et)}}function G(tt,_t){_t===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(_t.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let _t=tt.near,Et=tt.far;p.texture!==null&&(p.depthNear>0&&(_t=p.depthNear),p.depthFar>0&&(Et=p.depthFar)),B.near=z.near=I.near=_t,B.far=z.far=I.far=Et,(V!==B.near||Y!==B.far)&&(i.updateRenderState({depthNear:B.near,depthFar:B.far}),V=B.near,Y=B.far),B.layers.mask=tt.layers.mask|6,I.layers.mask=B.layers.mask&-5,z.layers.mask=B.layers.mask&-3;let Dt=tt.parent,At=B.cameras;G(B,Dt);for(let Yt=0;Yt<At.length;Yt++)G(At[Yt],Dt);B.projectionMatrix.copy(I.projectionMatrix),B.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&tt.isPerspectiveCamera&&(N={camera:tt,fov:tt.fov,zoom:tt.zoom}),Z(tt,B,Dt)};function Z(tt,_t,Et){Et===null?tt.matrix.copy(_t.matrixWorld):(tt.matrix.copy(Et.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(_t.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(_t.projectionMatrix),tt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ga*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(tt){c=tt,h!==null&&(h.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(tt){return _[tt]};let yt=null;function Mt(tt,_t){if(l=_t.getViewerPose(u||a),m=_t,l!==null){let Et=l.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Dt=!1;Et.length!==B.cameras.length&&(B.cameras.length=0,Dt=!0);for(let Wt=0;Wt<Et.length;Wt++){let Zt=Et[Wt],ge=null;if(f!==null)ge=f.getViewport(Zt);else{let Ce=d.getViewSubImage(h,Zt);ge=Ce.viewport,Wt===0&&(t.setRenderTargetTextures(b,Ce.colorTexture,Ce.depthStencilTexture),t.setRenderTarget(b))}let ne=q[Wt];ne===void 0&&(ne=new Mn,ne.layers.enable(Wt),ne.viewport=new Le,q[Wt]=ne),ne.matrix.fromArray(Zt.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Zt.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ge.x,ge.y,ge.width,ge.height),Wt===0&&(B.matrix.copy(ne.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Dt===!0&&B.cameras.push(ne)}let At=i.enabledFeatures;if(At&&At.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Wt=d.getDepthInformation(Et[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,i.renderState)}if(At&&At.includes("camera-access")&&g){t.state.unbindTexture(),d=n.getBinding();for(let Wt=0;Wt<Et.length;Wt++){let Zt=Et[Wt].camera;if(Zt){let ge=_[Zt];ge||(ge=new Pr,_[Zt]=ge);let ne=d.getCameraImage(Zt);ge.sourceTexture=ne}}}}for(let Et=0;Et<E.length;Et++){let Dt=T[Et],At=E[Et];Dt!==null&&At!==void 0&&At.update(Dt,_t,u||a)}yt&&yt(tt,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),m=null}let mt=new ku;mt.setAnimationLoop(Mt),this.setAnimationLoop=function(tt){yt=tt},this.dispose=function(){}}},sx=new me,Zu=new se;Zu.set(-1,0,0,0,1,0,0,0,1);function rx(s,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,xc(s)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function i(p,_,S,C,b){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),d(p,_)):_.isMeshPhongMaterial?(r(p,_),l(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),h(p,_),_.isMeshPhysicalMaterial&&f(p,_,b)):_.isMeshMatcapMaterial?(r(p,_),m(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),g(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(a(p,_),_.isLineDashedMaterial&&o(p,_)):_.isPointsMaterial?c(p,_,S,C):_.isSpriteMaterial?u(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===rn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===rn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let S=t.get(_),C=S.envMap,b=S.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler(b)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Zu),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function a(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function o(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function c(p,_,S,C){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*S,p.scale.value=C*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function u(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function l(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function d(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function h(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function f(p,_,S){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===rn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,_){_.matcap&&(p.matcap.value=_.matcap)}function g(p,_){let S=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ax(s,t,e,n){let i={},r={};function a(S,C){let b=C.program;n.uniformBlockBinding(S,b,i[S.id])}function o(S,C){let b=i[S.id];b===void 0&&(m(S),b=c(S),i[S.id]=b,S.addEventListener("dispose",p));let E=C.program;n.updateUBOMapping(S,E);let T=t.render.frame;r[S.id]!==T&&(u(S),r[S.id]=T)}function c(S){let C=s.createBuffer(),b=S.__size,E=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,b,E),s.bindBuffer(s.UNIFORM_BUFFER,null),C}function u(S){let C=i[S.id],b=S.uniforms,E=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let T=0,x=b.length;T<x;T++){let w=b[T];if(Array.isArray(w))for(let N=0,I=w.length;N<I;N++)l(w[N],T,N,E);else l(w,T,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function l(S,C,b,E){if(h(S,C,b,E)===!0){let T=S.__offset,x=S.value;if(Array.isArray(x)){let w=0;for(let N=0;N<x.length;N++){let I=x[N],z=g(I,!0);d(I,S.__data,w),w+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,S.__data)}}function d(S,C,b){typeof S=="number"||typeof S=="boolean"?C[b]=S:S.isMatrix3?(C[b]=S.elements[0],C[b+1]=S.elements[1],C[b+2]=S.elements[2],C[b+3]=0,C[b+4]=S.elements[3],C[b+5]=S.elements[4],C[b+6]=S.elements[5],C[b+7]=0,C[b+8]=S.elements[6],C[b+9]=S.elements[7],C[b+10]=S.elements[8],C[b+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-b),b):S.toArray(C,b)}function h(S,C,b,E){let T=S.value,x=C+"_"+b;if(Array.isArray(T)){E[x]===void 0&&(E[x]=[]);let w=E[x],N=!1;for(let I=0;I<T.length;I++)f(T[I],w,I)===!0&&(N=!0);return N}return f(T,E,x)}function f(S,C,b){if(C[b]===void 0)return typeof S=="number"||typeof S=="boolean"?C[b]=S:ArrayBuffer.isView(S)?C[b]=S.slice():C[b]=S.clone(),!0;{let E=C[b];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return C[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function m(S){let C=S.uniforms,b=0,E=16;for(let x=0,w=C.length;x<w;x++){let N=Array.isArray(C[x])?C[x]:[C[x]];for(let I=0,z=N.length;I<z;I++){let q=N[I],B=Array.isArray(q.value)?q.value:[q.value],V=Array.isArray(C[x])||Array.isArray(q.value),Y=b;for(let D=0,F=B.length;D<F;D++){let G=B[D],Z=g(G,V),yt=b%E,Mt=yt%Z.boundary,mt=yt+Mt;b+=Mt,mt!==0&&E-mt<Z.storage&&(b+=E-mt),D===0&&(Y=b),b+=Z.storage}let it=q.type==="int"?Int32Array:q.type==="uint"?Uint32Array:Float32Array;q.__data=new it((b-Y)/Float32Array.BYTES_PER_ELEMENT),q.__offset=Y}}let T=b%E;return T>0&&(b+=E-T),S.__size=b,S.__cache={},this}function g(S,C){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(S){let C=S.target;C.removeEventListener("dispose",p),s.deleteBuffer(i[C.id]),delete i[C.id],delete r[C.id]}function _(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:a,update:o,dispose:_}}var ox=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mi=null;function lx(){return Mi===null&&(Mi=new Tr(ox,16,16,es,ni),Mi.name="DFG_LUT",Mi.minFilter=bn,Mi.magFilter=bn,Mi.wrapS=ui,Mi.wrapT=ui,Mi.generateMipmaps=!1,Mi.needsUpdate=!0),Mi}var Qo=class{constructor(t={}){let{canvas:e=hu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Rn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=f,p=new Set([go,mo,po]),_=new Set([Rn,ei,Ks,ms,ho,uo]),S=new Uint32Array(4),C=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,x=[],w=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,q=null,B=null,V=null,Y=null;this._outputColorSpace=un;let it=0,D=0,F=null,G=-1,Z=null,yt=new Le,Mt=new Le,mt=null,tt=new Jt(0),_t=0,Et=e.width,Dt=e.height,At=1,Yt=null,pe=null,Wt=new Le(0,0,Et,Dt),Zt=new Le(0,0,Et,Dt),ge=!1,ne=new Zi,Ce=new Xa,ve=!1,ke=!1,re=new me,ze=new rt,we=new Le,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ge(){return F===null?At:1}let y=n;function k(A,H){return e.getContext(A,H)}let K,X,O,ht,ot,ut,M,v,P,J,$,lt,ct,et,j,ft,Rt,U,st,pt,St,Lt,Nt;try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),y===null){let H="webgl2";if(y=k(H,A),y===null)throw k(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(A){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),jt("WebGLRenderer: "+A.message),A}function $t(){K=new yg(y),K.init(),St=new ex(y,K),X=new lg(y,K,t,St),O=new Q0(y,K),X.reversedDepthBuffer&&h&&O.buffers.depth.setReversed(!0),B=y.createFramebuffer(),V=y.createFramebuffer(),Y=y.createFramebuffer(),ht=new bg(y),ot=new k0,ut=new tx(y,K,O,ot,X,St,ht),M=new _g(I),v=new Mf(y),Lt=new ag(y,v),P=new vg(y,v,ht,Lt),J=new wg(y,P,v,Lt,ht),U=new Sg(y,X,ut),j=new cg(ot),$=new B0(I,M,K,X,Lt,j),lt=new rx(I,ot),ct=new V0,et=new q0(K),Rt=new rg(I,M,O,J,m,c),ft=new j0(I,J,X),Nt=new ax(y,ht,X,O),st=new og(y,K,ht),pt=new Mg(y,K,ht),ht.programs=$.programs,I.capabilities=X,I.extensions=K,I.properties=ot,I.renderLists=ct,I.shadowMap=ft,I.state=O,I.info=ht}g!==Rn&&(N=new Ag(g,e.width,e.height,o,i,r));let dt=new Pc(I,y);this.xr=dt,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let A=K.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=K.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(A){A===void 0||A===At||(At=A,this.setSize(Et,Dt,!1))},this.getSize=function(A){return A.set(Et,Dt)},this.setSize=function(A,H,at=!0){if(dt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=A,Dt=H,e.width=Math.floor(A*At),e.height=Math.floor(H*At),at===!0&&(e.style.width=A+"px",e.style.height=H+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Et*At,Dt*At).floor()},this.setDrawingBufferSize=function(A,H,at){Et=A,Dt=H,At=at,e.width=Math.floor(A*at),e.height=Math.floor(H*at),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(g===Rn){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(yt)},this.getViewport=function(A){return A.copy(Wt)},this.setViewport=function(A,H,at,Q){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,H,at,Q),O.viewport(yt.copy(Wt).multiplyScalar(Ge()).round())},this.getScissor=function(A){return A.copy(Zt)},this.setScissor=function(A,H,at,Q){A.isVector4?Zt.set(A.x,A.y,A.z,A.w):Zt.set(A,H,at,Q),O.scissor(Mt.copy(Zt).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(A){O.setScissorTest(ge=A)},this.setOpaqueSort=function(A){Yt=A},this.setTransparentSort=function(A){pe=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,at=!0){let Q=0;if(A){let nt=!1;if(F!==null){let xt=F.texture.format;nt=p.has(xt)}if(nt){let xt=F.texture.type,Ut=_.has(xt),wt=Rt.getClearColor(),Ft=Rt.getClearAlpha(),zt=wt.r,Xt=wt.g,le=wt.b;Ut?(S[0]=zt,S[1]=Xt,S[2]=le,S[3]=Ft,y.clearBufferuiv(y.COLOR,0,S)):(C[0]=zt,C[1]=Xt,C[2]=le,C[3]=Ft,y.clearBufferiv(y.COLOR,0,C))}else Q|=y.COLOR_BUFFER_BIT}H&&(Q|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(Q|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&y.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),q=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),N!==null&&N.dispose(),Rt.dispose(),ct.dispose(),et.dispose(),ut.dispose(),ot.dispose(),M.dispose(),J.dispose(),P.dispose(),Lt.dispose(),Nt.dispose(),$.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",kn),dt.removeEventListener("sessionend",si),dn.stop()};function ie(A){A.preventDefault(),mc("WebGLRenderer: Context Lost."),z=!0}function Gt(){mc("WebGLRenderer: Context Restored."),z=!1;let A=ht.autoReset,H=ft.enabled,at=ft.autoUpdate,Q=ft.needsUpdate,nt=ft.type;$t(),ht.autoReset=A,ft.enabled=H,ft.autoUpdate=at,ft.needsUpdate=Q,ft.type=nt}function Tt(A){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Qt(A){let H=A.target;H.removeEventListener("dispose",Qt),Pe(H)}function Pe(A){Je(A),ot.remove(A)}function Je(A){let H=ot.get(A).programs;H!==void 0&&(H.forEach(function(at){$.releaseProgram(at)}),(A.isShaderMaterial||A.isNodeMaterial)&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,at,Q,nt,xt){H===null&&(H=De);let Ut=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,wt=Te(A,H,at,Q,nt);O.setMaterial(Q,Ut);let Ft=at.index,zt=1;if(Q.wireframe===!0){if(Ft=P.getWireframeAttribute(at),Ft===void 0)return;zt=2}let Xt=at.drawRange,le=at.attributes.position,Ht=Xt.start*zt,ce=(Xt.start+Xt.count)*zt;xt!==null&&(Ht=Math.max(Ht,xt.start*zt),ce=Math.min(ce,(xt.start+xt.count)*zt)),Ft!==null?(Ht=Math.max(Ht,0),ce=Math.min(ce,Ft.count)):le!=null&&(Ht=Math.max(Ht,0),ce=Math.min(ce,le.count));let Ie=ce-Ht;if(Ie<0||Ie===1/0)return;Lt.setup(nt,Q,wt,at,Ft);let Ae,be=st;if(Ft!==null&&(Ae=v.get(Ft),be=pt,be.setIndex(Ae)),nt.isMesh)Q.wireframe===!0?(O.setLineWidth(Q.wireframeLinewidth*Ge()),be.setMode(y.LINES)):be.setMode(y.TRIANGLES);else if(nt.isLine){let nn=Q.linewidth;nn===void 0&&(nn=1),O.setLineWidth(nn*Ge()),nt.isLineSegments?be.setMode(y.LINES):nt.isLineLoop?be.setMode(y.LINE_LOOP):be.setMode(y.LINE_STRIP)}else nt.isPoints?be.setMode(y.POINTS):nt.isSprite&&be.setMode(y.TRIANGLES);if(nt.isBatchedMesh)if(K.get("WEBGL_multi_draw"))be.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let nn=nt._multiDrawStarts,Vt=nt._multiDrawCounts,je=nt._multiDrawCount,ye=Ft?v.get(Ft).bytesPerElement:1,Qe=ot.get(Q).currentProgram.getUniforms();for(let Ye=0;Ye<je;Ye++)Qe.setValue(y,"_gl_DrawID",Ye),be.render(nn[Ye]/ye,Vt[Ye])}else if(nt.isInstancedMesh)be.renderInstances(Ht,Ie,nt.count);else if(at.isInstancedBufferGeometry){let nn=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Vt=Math.min(at.instanceCount,nn);be.renderInstances(Ht,Ie,Vt)}else be.render(Ht,Ie)};function Bn(A,H,at,Q){q!==null&&A.isNodeMaterial&&q.setObject(Q,A),ve===!0&&j.setState(A,at,!1),A.transparent===!0&&A.side===Xn&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,Oe(A,H,Q),A.side=Qi,A.needsUpdate=!0,Oe(A,H,Q),A.side=Xn):Oe(A,H,Q)}this.compile=function(A,H,at=null){at===null&&(at=A),q!==null&&q.renderStart(A,H,at),T=et.get(at),T.init(H),w.push(T),at.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(T.pushLight(nt),nt.castShadow&&T.pushShadow(nt))}),A!==at&&A.traverseVisible(function(nt){nt.isLight&&nt.layers.test(H.layers)&&(T.pushLight(nt),nt.castShadow&&T.pushShadow(nt))}),T.setupLights(),q!==null&&q.updateLights(T.state.lightsArray),ke=this.localClippingEnabled,ve=j.init(this.clippingPlanes,ke),ve===!0&&j.setGlobalState(this.clippingPlanes,H),q!==null&&ft.render(T.state.shadowsArray,at,H);let Q=new Set;return A.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let xt=nt.material;if(xt)if(Array.isArray(xt))for(let Ut=0;Ut<xt.length;Ut++){let wt=xt[Ut];Bn(wt,at,H,nt),Q.add(wt)}else Bn(xt,at,H,nt),Q.add(xt)}),T=w.pop(),q!==null&&q.renderEnd(),Q},this.compileAsync=function(A,H,at=null){let Q=this.compile(A,H,at);return new Promise(nt=>{function xt(){if(Q.forEach(function(Ut){let Ft=ot.get(Ut).currentProgram;(Ft===void 0||Ft.isReady())&&Q.delete(Ut)}),Q.size===0){nt(A);return}setTimeout(xt,10)}K.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ae=null;function Vi(A){ae&&ae(A)}function kn(){dn.stop()}function si(){dn.start()}let dn=new ku;dn.setAnimationLoop(Vi),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(A){ae=A,dt.setAnimationLoop(A),A===null?dn.stop():dn.start()},dt.addEventListener("sessionstart",kn),dt.addEventListener("sessionend",si),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;q!==null&&q.renderStart(A,H);let at=dt.enabled===!0&&dt.isPresenting===!0,Q=N!==null&&(F===null||at)&&N.begin(I,F);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(H),H=dt.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,H,F),T=et.get(A,w.length),T.init(H),T.state.textureUnits=ut.getTextureUnits(),w.push(T),re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ce.setFromArrayCamera(H):ne.setFromProjectionMatrix(re,Gn,H.reversedDepth),ke=this.localClippingEnabled,ve=j.init(this.clippingPlanes,ke),E=ct.get(A,x.length),E.init(),x.push(E),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Ut=I.xr.getDepthSensingMesh();Ut!==null&&vn(Ut,H,-1/0,I.sortObjects)}vn(A,H,0,I.sortObjects),E.finish(),q!==null&&q.updateLights(T.state.lightsArray),I.sortObjects===!0&&E.sort(Yt,pe),Me=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,Me&&Rt.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&j.beginShadows();let nt=T.state.shadowsArray;if(ft.render(nt,A,H),ve===!0&&j.endShadows(),(Q&&N.hasRenderPass())===!1){let Ut=E.opaque,wt=E.transmissive;if(T.setupLights(),H.isArrayCamera){let Ft=H.cameras;if(wt.length>0)for(let zt=0,Xt=Ft.length;zt<Xt;zt++){let le=Ft[zt];Yn(Ut,wt,A,le)}Me&&Rt.render(A);for(let zt=0,Xt=Ft.length;zt<Xt;zt++){let le=Ft[zt];fn(E,A,le,le.viewport)}}else wt.length>0&&Yn(Ut,wt,A,H),Me&&Rt.render(A),fn(E,A,H)}F!==null&&D===0&&(ut.updateMultisampleRenderTarget(F),ut.updateRenderTargetMipmap(F)),Q&&N.end(I),A.isScene===!0&&A.onAfterRender(I,A,H),Lt.resetDefaultState(),G=-1,Z=null,w.pop(),w.length>0?(T=w[w.length-1],ut.setTextureUnits(T.state.textureUnits),ve===!0&&j.setGlobalState(I.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,q!==null&&q.renderEnd()};function vn(A,H,at,Q){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)at=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let Ut=H.isArrayCamera?Ce:ne;if(!A.frustumCulled||A.intersectsFrustum(Ut)){Q&&we.setFromMatrixPosition(A.matrixWorld).applyMatrix4(re);let wt=J.update(A),Ft=A.material;Ft.visible&&E.push(A,wt,Ft,at,we.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let Ut=H.isArrayCamera?Ce:ne;if(!A.frustumCulled||A.intersectsFrustum(Ut)){let wt=J.update(A),Ft=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),we.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),we.copy(wt.boundingSphere.center)),we.applyMatrix4(A.matrixWorld).applyMatrix4(re)),Array.isArray(Ft)){let zt=wt.groups;for(let Xt=0,le=zt.length;Xt<le;Xt++){let Ht=zt[Xt],ce=Ft[Ht.materialIndex];ce&&ce.visible&&E.push(A,wt,ce,at,we.z,Ht,H)}}else Ft.visible&&E.push(A,wt,Ft,at,we.z,null,H)}}}let xt=A.children;for(let Ut=0,wt=xt.length;Ut<wt;Ut++)vn(xt[Ut],H,at,Q)}function fn(A,H,at,Q){let{opaque:nt,transmissive:xt,transparent:Ut}=A;T.setupLightsView(at),ve===!0&&j.setGlobalState(I.clippingPlanes,at),Q&&O.viewport(yt.copy(Q)),nt.length>0&&wn(nt,H,at),xt.length>0&&wn(xt,H,at),Ut.length>0&&wn(Ut,H,at),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Yn(A,H,at,Q){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Q.id]===void 0){let Ht=K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Q.id]=new Dn(1,1,{generateMipmaps:!0,type:Ht?ni:Rn,minFilter:ps,samples:Math.max(4,X.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let xt=T.state.transmissionRenderTarget[Q.id],Ut=Q.viewport||yt;xt.setSize(Ut.z*I.transmissionResolutionScale,Ut.w*I.transmissionResolutionScale);let wt=I.getRenderTarget(),Ft=I.getActiveCubeFace(),zt=I.getActiveMipmapLevel();I.setRenderTarget(xt),I.getClearColor(tt),_t=I.getClearAlpha(),_t<1&&I.setClearColor(16777215,.5),I.clear(),Me&&Rt.render(at);let Xt=I.toneMapping;I.toneMapping=yi;let le=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),T.setupLightsView(Q),ve===!0&&j.setGlobalState(I.clippingPlanes,Q),wn(A,at,Q),ut.updateMultisampleRenderTarget(xt),ut.updateRenderTargetMipmap(xt),K.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let ce=0,Ie=H.length;ce<Ie;ce++){let Ae=H[ce],{object:be,geometry:nn,material:Vt,group:je}=Ae;if(Vt.side===Xn&&be.layers.test(Q.layers)){let ye=Vt.side;Vt.side=rn,Vt.needsUpdate=!0,In(be,at,Q,nn,Vt,je),Vt.side=ye,Vt.needsUpdate=!0,Ht=!0}}Ht===!0&&(ut.updateMultisampleRenderTarget(xt),ut.updateRenderTargetMipmap(xt))}I.setRenderTarget(wt,Ft,zt),I.setClearColor(tt,_t),le!==void 0&&(Q.viewport=le),I.toneMapping=Xt}function wn(A,H,at){let Q=H.isScene===!0?H.overrideMaterial:null;for(let nt=0,xt=A.length;nt<xt;nt++){let Ut=A[nt],{object:wt,geometry:Ft,group:zt}=Ut,Xt=Ut.material;Xt.allowOverride===!0&&Q!==null&&(Xt=Q),wt.layers.test(at.layers)&&In(wt,H,at,Ft,Xt,zt)}}function In(A,H,at,Q,nt,xt){q!==null&&nt.isNodeMaterial&&q.setObject(A,nt),A.onBeforeRender(I,H,at,Q,nt,xt),A.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),nt.onBeforeRender(I,H,at,Q,A,xt),nt.transparent===!0&&nt.side===Xn&&nt.forceSinglePass===!1?(nt.side=rn,nt.needsUpdate=!0,I.renderBufferDirect(at,H,Q,nt,A,xt),nt.side=Qi,nt.needsUpdate=!0,I.renderBufferDirect(at,H,Q,nt,A,xt),nt.side=Xn):I.renderBufferDirect(at,H,Q,nt,A,xt),A.onAfterRender(I,H,at,Q,nt,xt)}function zn(A){let H=0;for(let at of A)at.texture!==null&&H++;return H}function Oe(A,H,at){H.isScene!==!0&&(H=De);let Q=ot.get(A),nt=T.state.lights,xt=T.state.shadowsArray,Ut=nt.state.version,wt=$.getParameters(A,nt.state,xt,H,at,T.state.lightProbeGridArray),Ft=$.getProgramCacheKey(wt),zt=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,Q.fog=H.fog;let Xt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=M.get(A.envMap||Q.environment,Xt),Q.envMapRotation=Q.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",Qt),zt=new Map,Q.programs=zt,Q.programVariants=new Map);let le=zt.get(Ft);if(le!==void 0){if(Q.currentProgram===le&&Q.lightsStateVersion===Ut)return Xe(A,wt),le}else wt.uniforms=$.getUniforms(A),q!==null&&A.isNodeMaterial&&q.build(A,at,wt),A.onBeforeCompile(wt,I),le=$.acquireProgram(wt,Ft),zt.set(Ft,le),Q.uniforms=wt.uniforms;let Ht=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ht.clippingPlanes=j.uniform),Xe(A,wt),Q.needsLights=or(A),Q.lightsStateVersion=Ut,Q.needsLights&&(Ht.ambientLightColor.value=nt.state.ambient,Ht.sunLights.value=nt.state.sun,Ht.sunLightShadows.value=nt.state.sunShadow,Ht.directionalLights.value=nt.state.directional,Ht.directionalLightShadows.value=nt.state.directionalShadow,Ht.spotLights.value=nt.state.spot,Ht.spotLightShadows.value=nt.state.spotShadow,Ht.rectAreaLights.value=nt.state.rectArea,Ht.ltc_1.value=nt.state.rectAreaLTC1,Ht.ltc_2.value=nt.state.rectAreaLTC2,Ht.pointLights.value=nt.state.point,Ht.pointLightShadows.value=nt.state.pointShadow,Ht.hemisphereLights.value=nt.state.hemi,Ht.sunShadowMatrix.value=nt.state.sunShadowMatrix,Ht.sunShadowCascade.value=nt.state.sunShadowCascade,Ht.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Ht.spotLightMatrix.value=nt.state.spotLightMatrix,Ht.spotLightMap.value=nt.state.spotLightMap,Ht.pointShadowMatrix.value=nt.state.pointShadowMatrix),Q.numLightProbeGrids=zn(T.state.lightProbeGridArray),Q.currentProgram=le,Q.uniformsList=null,le}function pn(A,H,at,Q,nt){let xt=ot.get(A),Ut=xt.currentProgram.id+","+Q+","+nt,wt=xt.programVariants.get(Ut);return wt===void 0?(wt=Oe(A,H,at),xt.programVariants.set(Ut,wt)):(xt.currentProgram=wt,xt.uniformsList=null,xt.outputColorSpace=Q,xt.toneMapping=nt),wt}function te(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=js.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Xe(A,H){let at=ot.get(A);at.outputColorSpace=H.outputColorSpace,at.batching=H.batching,at.batchingColor=H.batchingColor,at.instancing=H.instancing,at.instancingColor=H.instancingColor,at.instancingMorph=H.instancingMorph,at.skinning=H.skinning,at.morphTargets=H.morphTargets,at.morphNormals=H.morphNormals,at.morphColors=H.morphColors,at.morphTargetsCount=H.morphTargetsCount,at.numClippingPlanes=H.numClippingPlanes,at.numIntersection=H.numClipIntersection,at.vertexAlphas=H.vertexAlphas,at.vertexTangents=H.vertexTangents,at.toneMapping=H.toneMapping}function Te(A,H,at,Q,nt){H.isScene!==!0&&(H=De),ut.resetTextureUnits();let xt=H.fog,Ut=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?H.environment:null,wt=F===null?I.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:xe.workingColorSpace,Ft=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,zt=M.get(Q.envMap||Ut,Ft),Xt=Q.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,le=!!at.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ht=!!at.morphAttributes.position,ce=!!at.morphAttributes.normal,Ie=!!at.morphAttributes.color,Ae=yi;Q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ae=I.toneMapping);let be=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,nn=be!==void 0?be.length:0,Vt=ot.get(Q),je=T.state.lights;if(ve===!0&&(ke===!0||A!==Z)){let Re=A===Z&&Q.id===G;j.setState(Q,A,Re)}let ye=!1,Qe=!1;Q.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==je.state.version||nt.isBatchedMesh&&Vt.batching===!1||!nt.isBatchedMesh&&Vt.batching===!0||nt.isBatchedMesh&&Vt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Vt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Vt.instancing===!1||!nt.isInstancedMesh&&Vt.instancing===!0||nt.isSkinnedMesh&&Vt.skinning===!1||!nt.isSkinnedMesh&&Vt.skinning===!0||nt.isInstancedMesh&&Vt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Vt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Vt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Vt.instancingMorph===!1&&nt.morphTexture!==null||Vt.envMap!==zt||Q.fog===!0&&Vt.fog!==xt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==j.numPlanes||Vt.numIntersection!==j.numIntersection)||Vt.vertexAlphas!==Xt||Vt.vertexTangents!==le||Vt.morphTargets!==Ht||Vt.morphNormals!==ce||Vt.morphColors!==Ie||Vt.morphTargetsCount!==nn||Vt.numLightProbeGrids!==zn(T.state.lightProbeGridArray)?ye=!0:(Vt.outputColorSpace!==wt||Vt.toneMapping!==Ae)&&(Qe=!0):(ye=!0,Vt.__version=Q.version);let Ye=Vt.currentProgram;(ye===!0||Qe===!0)&&(Ye=Qe===!0?pn(Q,H,nt,wt,Ae):Oe(Q,H,nt),q&&Q.isNodeMaterial&&q.onUpdateProgram(Q,Ye,Vt));let ss=!1,ai=!1,It=!1,he=Ye.getUniforms(),He=Vt.uniforms;if(O.useProgram(Ye.program)&&(ss=!0,ai=!0,It=!0),Q.id!==G&&(G=Q.id,ai=!0),ss||Z!==A){O.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),he.setValue(y,"projectionMatrix",A.projectionMatrix),he.setValue(y,"viewMatrix",A.matrixWorldInverse);let Ne=he.map.cameraPosition;Ne!==void 0&&Ne.setValue(y,ze.setFromMatrixPosition(A.matrixWorld)),X.logarithmicDepthBuffer&&he.setValue(y,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&he.setValue(y,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,ai=!0,It=!0)}if(Vt.needsLights&&(je.state.sunShadowMap.length>0&&he.setValue(y,"sunShadowMap",je.state.sunShadowMap,ut),je.state.directionalShadowMap.length>0&&he.setValue(y,"directionalShadowMap",je.state.directionalShadowMap,ut),je.state.spotShadowMap.length>0&&he.setValue(y,"spotShadowMap",je.state.spotShadowMap,ut),je.state.pointShadowMap.length>0&&he.setValue(y,"pointShadowMap",je.state.pointShadowMap,ut)),nt.isSkinnedMesh){he.setOptional(y,nt,"bindMatrix"),he.setOptional(y,nt,"bindMatrixInverse");let Re=nt.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),he.setValue(y,"boneTexture",Re.boneTexture,ut))}nt.isBatchedMesh&&(he.setOptional(y,nt,"batchingTexture"),he.setValue(y,"batchingTexture",nt._matricesTexture,ut),he.setOptional(y,nt,"batchingIdTexture"),he.setValue(y,"batchingIdTexture",nt._indirectTexture,ut),he.setOptional(y,nt,"batchingColorTexture"),nt._colorsTexture!==null&&he.setValue(y,"batchingColorTexture",nt._colorsTexture,ut));let mn=at.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&U.update(nt,at,Ye),(ai||Vt.receiveShadow!==nt.receiveShadow)&&(Vt.receiveShadow=nt.receiveShadow,he.setValue(y,"receiveShadow",nt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&H.environment!==null&&(He.envMapIntensity.value=H.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=lx()),ai){if(he.setValue(y,"toneMappingExposure",I.toneMappingExposure),Vt.needsLights&&qe(He,It),xt&&Q.fog===!0&&lt.refreshFogUniforms(He,xt),lt.refreshMaterialUniforms(He,Q,At,Dt,T.state.transmissionRenderTarget[A.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Re=b,Ne=0;for(let Tn of T.state.lightProbeGridArray)Tn.texture!==null&&(Re.textures[Ne]=Tn.texture,Re.min[Ne]=Tn.boundingBox.min,Re.max[Ne]=Tn.boundingBox.max,Re.resolution[Ne]=Tn.resolution,Re.intensity[Ne]=Tn.intensity,Ne++);for(let Tn in Re)Re[Tn].length=Ne;He.probesSH.value=Re.textures,He.probesMin.value=Re.min,He.probesMax.value=Re.max,He.probesResolution.value=Re.resolution,He.probesIntensity.value=Re.intensity}js.upload(y,te(Vt),He,ut)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(js.upload(y,te(Vt),He,ut),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&he.setValue(y,"center",nt.center),he.setValue(y,"modelViewMatrix",nt.modelViewMatrix),he.setValue(y,"normalMatrix",nt.normalMatrix),he.setValue(y,"modelMatrix",nt.matrixWorld),Q.uniformsGroups!==void 0){let Re=Q.uniformsGroups;for(let Ne=0,Tn=Re.length;Ne<Tn;Ne++){let vs=Re[Ne];Nt.update(vs,Ye),Nt.bind(vs,Ye)}}return Ye}function qe(A,H){A.ambientLightColor.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function or(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(A,H,at){let Q=ot.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ot.get(A.texture).__webglTexture=H,ot.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:at,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let at=ot.get(A);at.__webglFramebuffer=H,at.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,at=0){F=A,it=H,D=at;let Q=null,nt=!1,xt=!1;if(A){let wt=ot.get(A);if(wt.__useDefaultFramebuffer!==void 0){O.bindFramebuffer(y.FRAMEBUFFER,wt.__webglFramebuffer),yt.copy(A.viewport),Mt.copy(A.scissor),mt=A.scissorTest,O.viewport(yt),O.scissor(Mt),O.setScissorTest(mt),G=-1;return}else if(wt.__webglFramebuffer===void 0)ut.setupRenderTarget(A);else if(wt.__hasExternalTextures)ut.rebindTextures(A,ot.get(A.texture).__webglTexture,ot.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Xt=A.depthTexture;if(wt.__boundDepthTexture!==Xt){if(Xt!==null&&ot.has(Xt)&&(A.width!==Xt.image.width||A.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(A)}}let Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(xt=!0);let zt=ot.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(zt[H])?Q=zt[H][at]:Q=zt[H],nt=!0):A.samples>0&&ut.useMultisampledRTT(A)===!1?Q=ot.get(A).__webglMultisampledFramebuffer:Array.isArray(zt)?Q=zt[at]:Q=zt,yt.copy(A.viewport),Mt.copy(A.scissor),mt=A.scissorTest}else yt.copy(Wt).multiplyScalar(At).round(),Mt.copy(Zt).multiplyScalar(At).round(),mt=ge;if(at!==0&&(Q=B),O.bindFramebuffer(y.FRAMEBUFFER,Q)&&O.drawBuffers(A,Q),O.viewport(yt),O.scissor(Mt),O.setScissorTest(mt),nt){let wt=ot.get(A.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+H,wt.__webglTexture,at)}else if(xt){let wt=H;for(let Ft=0;Ft<A.textures.length;Ft++){let zt=ot.get(A.textures[Ft]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+Ft,zt.__webglTexture,at,wt)}}else if(A!==null&&at!==0){let wt=ot.get(A.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,wt.__webglTexture,at)}G=-1};function ri(A){let H=ot.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=X.textureFormatReadable(A.format),H.__typeReadable=X.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,at,Q,nt,xt,Ut,wt=0){if(!(A&&A.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let zt=O.getBoundFramebuffer(y.READ_FRAMEBUFFER);O.bindFramebuffer(y.READ_FRAMEBUFFER,Ft);try{let Xt=A.textures[wt],le=Xt.format,Ht=Xt.type;A.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+wt);let ce=ri(Xt);if(ce.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-Q&&at>=0&&at<=A.height-nt&&y.readPixels(H,at,Q,nt,St.convert(le),St.convert(Ht),xt)}finally{O.bindFramebuffer(y.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(A,H,at,Q,nt,xt,Ut,wt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ot.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ft=Ft[Ut]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(H>=0&&H<=A.width-Q&&at>=0&&at<=A.height-nt){let zt=O.getBoundFramebuffer(y.READ_FRAMEBUFFER);O.bindFramebuffer(y.READ_FRAMEBUFFER,Ft);let Xt=A.textures[wt],le=Xt.format,Ht=Xt.type;A.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+wt);let ce=ri(Xt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ie=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Ie),y.bufferData(y.PIXEL_PACK_BUFFER,xt.byteLength,y.STREAM_READ),y.readPixels(H,at,Q,nt,St.convert(le),St.convert(Ht),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),O.bindFramebuffer(y.READ_FRAMEBUFFER,zt);let Ae=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await du(y,Ae,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Ie),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,xt),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(Ie),y.deleteSync(Ae),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,at=0){let Q=Math.pow(2,-at),nt=Math.floor(A.image.width*Q),xt=Math.floor(A.image.height*Q),Ut=H!==null?H.x:0,wt=H!==null?H.y:0;ut.setTexture2D(A,0),O.activeTexture(y.TEXTURE0),y.copyTexSubImage2D(y.TEXTURE_2D,at,0,0,Ut,wt,nt,xt),O.unbindTexture()},this.copyTextureToTexture=function(A,H,at=null,Q=null,nt=0,xt=0){let Ut,wt,Ft,zt,Xt,le,Ht,ce,Ie,Ae=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(at!==null)Ut=at.max.x-at.min.x,wt=at.max.y-at.min.y,Ft=at.isBox3?at.max.z-at.min.z:1,zt=at.min.x,Xt=at.min.y,le=at.isBox3?at.min.z:0;else{let he=Math.pow(2,-nt);Ut=Math.floor(A.width*he),wt=Math.floor(A.height*he),A.isDataArrayTexture?Ft=Ae.depth:A.isData3DTexture?Ft=Math.floor(Ae.depth*he):Ft=1,zt=0,Xt=0,le=0}Q!==null?(Ht=Q.x,ce=Q.y,Ie=Q.z):(Ht=0,ce=0,Ie=0);let be=St.convert(H.format),nn=St.convert(H.type),Vt;H.isData3DTexture?(ut.setTexture3D(H,0),Vt=y.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ut.setTexture2DArray(H,0),Vt=y.TEXTURE_2D_ARRAY):(ut.setTexture2D(H,0),Vt=y.TEXTURE_2D),O.activeTexture(y.TEXTURE0),O.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,H.flipY),O.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),O.pixelStorei(y.UNPACK_ALIGNMENT,H.unpackAlignment);let je=O.getParameter(y.UNPACK_ROW_LENGTH),ye=O.getParameter(y.UNPACK_IMAGE_HEIGHT),Qe=O.getParameter(y.UNPACK_SKIP_PIXELS),Ye=O.getParameter(y.UNPACK_SKIP_ROWS),ss=O.getParameter(y.UNPACK_SKIP_IMAGES);O.pixelStorei(y.UNPACK_ROW_LENGTH,Ae.width),O.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Ae.height),O.pixelStorei(y.UNPACK_SKIP_PIXELS,zt),O.pixelStorei(y.UNPACK_SKIP_ROWS,Xt),O.pixelStorei(y.UNPACK_SKIP_IMAGES,le);let ai=A.isDataArrayTexture||A.isData3DTexture,It=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let he=ot.get(A),He=ot.get(H),mn=ot.get(he.__renderTarget),Re=ot.get(He.__renderTarget);O.bindFramebuffer(y.READ_FRAMEBUFFER,mn.__webglFramebuffer),O.bindFramebuffer(y.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ne=0;Ne<Ft;Ne++)ai&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,ot.get(A).__webglTexture,nt,le+Ne),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,ot.get(H).__webglTexture,xt,Ie+Ne)),y.blitFramebuffer(zt,Xt,zt+Ut,Xt+wt,Ht,ce,Ht+Ut,ce+wt,y.DEPTH_BUFFER_BIT,y.NEAREST);O.bindFramebuffer(y.READ_FRAMEBUFFER,null),O.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(nt!==0||A.isRenderTargetTexture||ot.has(A)){let he=ot.get(A),He=ot.get(H);O.bindFramebuffer(y.READ_FRAMEBUFFER,V),O.bindFramebuffer(y.DRAW_FRAMEBUFFER,Y);for(let mn=0;mn<Ft;mn++)ai?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,he.__webglTexture,nt,le+mn):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,he.__webglTexture,nt),It?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,He.__webglTexture,xt,Ie+mn):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,He.__webglTexture,xt),nt!==0?y.blitFramebuffer(zt,Xt,zt+Ut,Xt+wt,Ht,ce,Ht+Ut,ce+wt,y.COLOR_BUFFER_BIT,y.NEAREST):It?y.copyTexSubImage3D(Vt,xt,Ht,ce,Ie+mn,zt,Xt,Ut,wt):y.copyTexSubImage2D(Vt,xt,Ht,ce,zt,Xt,Ut,wt);O.bindFramebuffer(y.READ_FRAMEBUFFER,null),O.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else It?A.isDataTexture||A.isData3DTexture?y.texSubImage3D(Vt,xt,Ht,ce,Ie,Ut,wt,Ft,be,nn,Ae.data):H.isCompressedArrayTexture?y.compressedTexSubImage3D(Vt,xt,Ht,ce,Ie,Ae.width,Ae.height,Ft,be,Ae.data):y.texSubImage3D(Vt,xt,Ht,ce,Ie,Ut,wt,Ft,be,nn,Ae):A.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,xt,Ht,ce,Ut,wt,be,nn,Ae.data):A.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,xt,Ht,ce,Ae.width,Ae.height,be,Ae.data):y.texSubImage2D(y.TEXTURE_2D,xt,Ht,ce,Ut,wt,be,nn,Ae);O.pixelStorei(y.UNPACK_ROW_LENGTH,je),O.pixelStorei(y.UNPACK_IMAGE_HEIGHT,ye),O.pixelStorei(y.UNPACK_SKIP_PIXELS,Qe),O.pixelStorei(y.UNPACK_SKIP_ROWS,Ye),O.pixelStorei(y.UNPACK_SKIP_IMAGES,ss),xt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&y.generateMipmap(Vt),O.unbindTexture()},this.initRenderTarget=function(A){ot.get(A).__webglFramebuffer===void 0&&ut.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ut.setTextureCube(A,0):A.isData3DTexture?ut.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ut.setTexture2DArray(A,0):ut.setTexture2D(A,0),O.unbindTexture()},this.resetState=function(){it=0,D=0,F=null,O.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Ju=[["vatara","\u09AD\u09BE\u099F\u09BE\u09B0\u09BE","Vatara",["\u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7, \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u0993 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u09B0 \u0997\u09BE \u0998\u09C7\u0981\u09B7\u09C7 \u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u0964 \u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09AE\u09CB\u09A1\u09BC \u09A5\u09C7\u0995\u09C7 \u0997\u09C1\u09B2\u09B6\u09BE\u09A8, \u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09A4\u09BF\u09A8 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09B8\u09B9\u099C\u0964","\u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AA\u09BE\u09A1\u09BC\u09BE \u0986\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u09A6\u09C1\u099F\u09CB\u0987 \u0986\u099B\u09C7\u0964 \u09AC\u09BE\u099C\u09BE\u09B0, \u09B8\u09CD\u0995\u09C1\u09B2 \u0993 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u09B9\u09BE\u0981\u099F\u09BE\u09B0 \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC \u09AC\u09B2\u09C7 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A8\u09C7\u0995\u09C7 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u09A8\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C7\u0995 \u0997\u09B2\u09BF \u09B8\u09B0\u09C1\u0964 \u09AA\u09CD\u09B2\u099F \u09A6\u09C7\u0996\u09A4\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0986\u09B8\u09B2 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A5 \u09AE\u09BE\u09AA\u09C1\u09A8 \u098F\u09AC\u0982 \u09AC\u09B0\u09CD\u09B7\u09BE\u09AF\u09BC \u09AA\u09BE\u09A8\u09BF \u099C\u09AE\u09C7 \u0995\u09BF \u09A8\u09BE, \u09AC\u09BE\u09B8\u09BF\u09A8\u09CD\u09A6\u09BE\u09A6\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Vatara sits beside Pragati Sarani, right next to Baridhara and Bashundhara. From Notun Bazar it is easy to reach Gulshan, Kuril and Badda.","It has both old neighbourhoods and new buildings. Markets, schools and hospitals are within walking distance, which many families like.","Many inner lanes are narrow. When you visit a plot, measure the real road width and ask residents whether water collects in the rainy season."]],["badda","\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE","Badda",["\u0997\u09C1\u09B2\u09B6\u09BE\u09A8\u09C7\u09B0 \u09A0\u09BF\u0995 \u09AA\u09C1\u09AC\u09C7, \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09A6\u09C1\u0987 \u09AA\u09BE\u09B6 \u099C\u09C1\u09A1\u09BC\u09C7 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u0964 \u0989\u09A4\u09CD\u09A4\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09AE\u09A7\u09CD\u09AF \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE \u0993 \u09AE\u09C7\u09B0\u09C1\u09B2, \u09A4\u09BF\u09A8 \u0985\u0982\u09B6\u09C7\u09B0 \u099A\u09B0\u09BF\u09A4\u09CD\u09B0 \u09A4\u09BF\u09A8 \u09B0\u0995\u09AE\u0964","\u0997\u09C1\u09B2\u09B6\u09BE\u09A8 \u09B2\u09BF\u0982\u0995 \u09B0\u09CB\u09A1 \u0993 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2 \u0995\u09BE\u099B\u09C7 \u09B9\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u0985\u09AB\u09BF\u09B8\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4\u09C7\u09B0 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE \u09AC\u09C7\u09B6\u09BF\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u09B2\u09BE\u0995\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7 \u09AF\u09C7\u09A4\u09C7 \u09B9\u09AF\u09BC \u09A8\u09BE\u0964","\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u0998\u09A8\u09AC\u09B8\u09A4\u09BF \u09AC\u09B2\u09C7 \u099C\u09AE\u09BF \u099B\u09CB\u099F \u099B\u09CB\u099F \u09AD\u09BE\u0997\u09C7 \u09A5\u09BE\u0995\u09C7, \u09AE\u09BE\u09B2\u09BF\u0995\u0993 \u0985\u09A8\u09C7\u0995 \u09B8\u09AE\u09AF\u09BC \u098F\u0995\u09BE\u09A7\u09BF\u0995\u0964 \u0993\u09AF\u09BC\u09BE\u09B0\u09BF\u09B6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u0995\u09BE\u0997\u099C \u09AC\u09BE\u09A1\u09BC\u09A4\u09BF \u09AF\u09A4\u09CD\u09A8 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"],["Badda lies just east of Gulshan, on both sides of Pragati Sarani. North Badda, Middle Badda and Merul each have their own character.","The Gulshan link road and Hatirjheel are close, so getting to work is convenient. You rarely need to leave the area for daily shopping.","Because it is old and dense, land is held in small pieces, often by several owners. Take extra care with inheritance and partition papers."]],["rampura","\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE","Rampura",["\u09AE\u09BE\u09B2\u09BF\u09AC\u09BE\u0997 \u0986\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE, \u09AA\u09BE\u09B6\u09C7\u0987 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2\u0964 \u09A1\u09BF\u0986\u0987\u099F\u09BF \u09B0\u09CB\u09A1 \u09A7\u09B0\u09C7 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09A6\u09C1\u0987 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","\u09AC\u09B9\u09C1 \u09AC\u099B\u09B0\u09C7\u09B0 \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B2\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09AC\u09BE\u099C\u09BE\u09B0, \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE \u0993 \u0997\u09A3\u09AA\u09B0\u09BF\u09AC\u09B9\u09A8 \u09B8\u09AC\u0987 \u0997\u09CB\u099B\u09BE\u09A8\u09CB\u0964 \u09AE\u09A7\u09CD\u09AF\u09AC\u09BF\u09A4\u09CD\u09A4 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u098F\u099F\u09BF \u09AA\u09B0\u09BF\u099A\u09BF\u09A4 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE\u0964","\u0996\u09BE\u09B2\u09BF \u099C\u09AE\u09BF \u0995\u09AE, \u09A4\u09BE\u0987 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u09BF \u09AD\u09C7\u0999\u09C7 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0995\u09B0\u09BE\u09B0 \u09B8\u09C1\u09AF\u09CB\u0997\u0987 \u09AC\u09C7\u09B6\u09BF \u0986\u09B8\u09C7\u0964 \u09AD\u09BE\u09A1\u09BC\u09BE\u099F\u09BF\u09AF\u09BC\u09BE, \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u098B\u09A3 \u0993 \u09B8\u09AC \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AE\u09A4\u09BF \u0986\u0997\u09C7 \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u0995\u09B0\u09C1\u09A8\u0964"],["Rampura is between Malibagh and Badda, beside Hatirjheel. DIT Road connects it to both sides of the city.","As a long-established residential area it has settled schools, markets, healthcare and public transport. It is a familiar address for middle-income families.","Empty land is rare, so most chances come from replacing an old house. Settle the tenants, old loans and the consent of every owner first."]],["banasree","\u09AC\u09A8\u09B6\u09CD\u09B0\u09C0","Banasree",["\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE\u09B0 \u09AA\u09C1\u09AC\u09C7, \u0996\u09BE\u09B2\u09C7\u09B0 \u09AA\u09BE\u09A1\u09BC \u09A7\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09A8\u09B6\u09CD\u09B0\u09C0\u0964 \u0993\u09AA\u09BE\u09B0\u09C7\u0987 \u0986\u09AB\u09A4\u09BE\u09AC\u09A8\u0997\u09B0\u0964","\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0986\u09B0 \u09AA\u09CD\u09B2\u099F \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0995\u09B0\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09B2\u09C7 \u09AC\u09BE\u09A1\u09BC\u09BF \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u0993 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AC\u09CD\u09B2\u0995\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE \u0986\u099B\u09C7\u0964","\u0986\u09AC\u09BE\u09B8\u09A8 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F \u09B9\u09B2\u09C7 \u09AE\u09C2\u09B2 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6\u09C7\u09B0 \u0995\u09BE\u0997\u099C, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AC\u0995\u09C7\u09AF\u09BC\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8\u0964 \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7, \u09A4\u09BE\u0987 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09BE\u09A8\u0964"],["Banasree is a residential area east of Rampura, laid out in blocks along the canal. Aftabnagar is on the other side.","Planned roads and plots make houses easy to find and reach. Each block has schools, shops and healthcare.","For a plot in a housing project, check the original allotment, transfer permission and any project dues. The land may be filled, so have the soil tested."]],["syed-nagar","\u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0","Syed Nagar",["\u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7, \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u09AF\u09BC\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0\u0964 \u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09BE\u099B\u09C7, \u0986\u09AC\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B6\u09BE\u09A8\u09CD\u09A4 \u09AA\u09BE\u09A1\u09BC\u09BE\u0964","\u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0989\u09A0\u099B\u09C7, \u09A4\u09BE\u0987 \u09AA\u099B\u09A8\u09CD\u09A6\u09AE\u09A4\u09CB \u09AE\u09BE\u09AA\u09C7\u09B0 \u099C\u09AE\u09BF \u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE \u09A4\u09C1\u09B2\u09A8\u09BE\u09AE\u09C2\u09B2\u0995 \u09AC\u09C7\u09B6\u09BF\u0964 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE \u0993 \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u09A6\u09C1\u099F\u09CB\u0987 \u0995\u09BE\u099B\u09C7\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09CB\u09A5\u09BE\u0993 \u0995\u09CB\u09A5\u09BE\u0993 \u098F\u0996\u09A8\u09CB \u09B8\u09B0\u09C1 \u09AC\u09BE \u0985\u09B8\u09AE\u09BE\u09AA\u09CD\u09A4\u0964 \u09AA\u09BE\u09A8\u09BF \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5, \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8 \u0986\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u0995\u09B0\u09BE\u09B0 \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Syed Nagar is inside Vatara, near Madani Avenue. The main road is close, yet the inner lanes stay quiet.","New buildings are going up, so the chance of finding a plot of the right size is better. Both Bashundhara and Baridhara are near.","Some inner roads are still narrow or unfinished. Find out about drainage, gas lines and any plan to widen the road."]],["satarkul","\u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2","Satarkul",["\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2, \u09AF\u09C7\u0996\u09BE\u09A8\u09C7 \u09B6\u09B9\u09B0 \u098F\u0996\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u09AD\u09BF\u09A1\u09BC \u0995\u09AE, \u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u09B6\u09BF\u0964","\u09AF\u09BE\u0981\u09B0\u09BE \u098F\u0995\u099F\u09C1 \u09B8\u09AE\u09AF\u09BC \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AC\u09BE\u09A8\u09BE\u09A4\u09C7 \u099A\u09BE\u09A8, \u09A4\u09BE\u0981\u09A6\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0996\u09BE\u09A8\u09C7 \u099C\u09AE\u09BF \u0996\u09CB\u0981\u099C\u09BE \u09B8\u09B9\u099C \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AE\u09C2\u09B2 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09B8\u0999\u09CD\u0997\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0986\u099B\u09C7\u0964","\u09A8\u09BF\u099A\u09C1 \u09AC\u09BE \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE, \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE\u09B0 \u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u099C\u09B2\u09BE\u09A7\u09BE\u09B0 \u09AC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099A\u09BF\u09B9\u09CD\u09A8, \u0986\u09B0 \u09AC\u09B0\u09CD\u09B7\u09BE\u0995\u09BE\u09B2\u09C7\u09B0 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE \u09A8\u09BE \u09A6\u09C7\u0996\u09C7 \u09B8\u09BF\u09A6\u09CD\u09A7\u09BE\u09A8\u09CD\u09A4 \u09A8\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE\u0964"],["Satarkul is east of Badda, where the city is still growing. It is less crowded and has more open space.","For those who can take their time to build, land may be easier to find here. Madani Avenue connects it to the main city.","Some land may be low or filled. Do not decide before a soil test, a look at the planning map for water bodies or roads, and a visit in the rainy season."]],["100-feet","\u09E7\u09E6\u09E6 \u09AB\u09BF\u099F","100 Feet",["\u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u099A\u09B2\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u0995\u09C7\u0987 \u09B8\u09AC\u09BE\u0987 \u09E7\u09E6\u09E6 \u09AB\u09BF\u099F \u09A8\u09BE\u09AE\u09C7 \u099A\u09C7\u09A8\u09C7\u09A8\u0964","\u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0995\u09BE\u09B0\u09A3\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u09B0\u09C7\u09B8\u09CD\u09A4\u09CB\u09B0\u09BE\u0981\u0993 \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u099A\u0993\u09A1\u09BC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09AA\u09BE\u09B6\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F\u09C7 \u09AD\u09AC\u09A8\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE\u0993 \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u09A4 \u09AD\u09BE\u09B2\u09CB\u0964","\u09AE\u09C2\u09B2 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B2\u09BE\u0997\u09CB\u09AF\u09BC\u09BE \u099C\u09AE\u09BF\u09B0 \u09A6\u09B0 \u09AC\u09C7\u09B6\u09BF\u0964 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A7\u09BF\u0997\u09CD\u09B0\u09B9\u09A3 \u09AC\u09BE \u099B\u09BE\u09A1\u09BC\u09C7\u09B0 \u09AC\u09BF\u09B7\u09AF\u09BC \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8, \u0986\u09B0 \u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u09B6\u09AC\u09CD\u09A6 \u09AE\u09BE\u09A5\u09BE\u09AF\u09BC \u09B0\u09C7\u0996\u09C7 \u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0 \u09AA\u09C7\u099B\u09A8\u09C7 \u09B0\u09BE\u0996\u09BE\u09B0 \u0995\u09A5\u09BE \u09AD\u09BE\u09AC\u09C1\u09A8\u0964"],["100 Feet is what everyone calls Madani Avenue, the wide road running east from Notun Bazar.","The wide road makes travel easy, and shops and restaurants keep opening. Plots beside a wide road usually have better building potential.","Land on the main road costs more. Check for any acquisition or road setback, and consider placing bedrooms at the back because of traffic noise."]],["bashundhara","\u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE","Bashundhara",["\u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7 \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09A1\u09BC \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u0964 \u0995\u09BE\u099B\u09C7\u0987 \u09AF\u09AE\u09C1\u09A8\u09BE \u09AB\u09BF\u0989\u099A\u09BE\u09B0 \u09AA\u09BE\u09B0\u09CD\u0995\u0964","\u09A8\u09B0\u09CD\u09A5 \u09B8\u09BE\u0989\u09A5 \u0993 \u0987\u09A8\u09CD\u09A1\u09BF\u09AA\u09C7\u09A8\u09A1\u09C7\u09A8\u09CD\u099F \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC, \u098F\u09AD\u09BE\u09B0\u0995\u09C7\u09AF\u09BC\u09BE\u09B0 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u0986\u09B0 \u0997\u09CB\u099B\u09BE\u09A8\u09CB \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u09A5\u09BE\u0995\u09BE\u09AF\u09BC \u099A\u09BE\u09B9\u09BF\u09A6\u09BE \u09B8\u09BE\u09B0\u09BE \u09AC\u099B\u09B0 \u09A5\u09BE\u0995\u09C7\u0964","\u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09A8\u09BF\u099C\u09B8\u09CD\u09AC \u09A8\u09BF\u09AF\u09BC\u09AE \u0986\u099B\u09C7\u0964 \u09AA\u09CD\u09B2\u099F\u09C7\u09B0 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u09B6\u09B0\u09CD\u09A4 \u0986\u0997\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964 \u09A6\u09C2\u09B0\u09C7\u09B0 \u09AC\u09CD\u09B2\u0995\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0993 \u09B8\u09C7\u09AC\u09BE \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09C7 \u0986\u09B8\u09C1\u09A8\u0964"],["Bashundhara is a large residential area divided into blocks, beside Kuril and Pragati Sarani. Jamuna Future Park is close by.","North South and Independent universities, Evercare Hospital and orderly roads keep demand steady all year.","The project has its own rules. Learn about allotment, transfer permission and building conditions first. For the farther blocks, see for yourself whether roads and services have reached them."]]];var nr={s:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","South"],n:["\u0989\u09A4\u09CD\u09A4\u09B0","North"],e:["\u09AA\u09C2\u09B0\u09CD\u09AC","East"],w:["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","West"],se:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","South-east"],sw:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","South-west"]};var cx={katha:5,kprice:60,reg:10,floors:8,units:2,size:1200,extra:0,rate:2600,design:5,lift:35,util:15,other:0,cont:5,fee:0,owner:0,step:0},n1=Object.keys(cx);var Si={garden:["\u099B\u09BE\u09A6\u09AC\u09BE\u0997\u09BE\u09A8","Rooftop garden",2],pool:["\u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u09AA\u09C1\u09B2","Swimming pool",2],hall:["\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF \u09B0\u09C1\u09AE","Community room",2],seat:["\u09AC\u09B8\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Seating area",1],bbq:["\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989","Barbecue",1],gym:["\u099C\u09BF\u09AE","Gym",1.2],play:["\u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09A6\u09C7\u09B0 \u0996\u09C7\u09B2\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Children\u2019s play area",1.2],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space",1],wash:["\u0995\u09BE\u09AA\u09A1\u09BC \u09B6\u09C1\u0995\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Drying area",1],solar:["\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2","Solar panels",1]},Ku=s=>[...new Set(String(s||"").split(","))].filter(t=>Object.hasOwn(Si,t));var xs={col:{white:["\u09B8\u09BE\u09A6\u09BE","#e9e4d8","#c9c2b2"],brick:["\u0987\u099F\u09C7\u09B0 \u09B2\u09BE\u09B2","#a65a40","#83422d"],wood:["\u0995\u09BE\u09A0\u09C7\u09B0 \u09AC\u09BE\u09A6\u09BE\u09AE\u09BF","#9a6b42","#76502f"],grey:["\u09A7\u09C2\u09B8\u09B0","#8d979b","#6c7579"],green:["\u09B8\u09AC\u09C1\u099C\u09BE\u09AD","#7f9a83","#617a66"]},ground:{park:"\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE",shop:"\u09A6\u09CB\u0995\u09BE\u09A8"}};var Sn=.3048,Dc=.092903,Lc=720,hx="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",ju=s=>String(s??"").replace(/[০-৯]/g,t=>hx.indexOf(t)),an=s=>{let t=parseFloat(ju(s).replace(/,/g,""));return isFinite(t)&&t>0?t:0},ir={living:["\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0","Living"],dining:["\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0","Dining"],kitchen:["\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0","Kitchen"],bed:["\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedroom"],master:["\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u09AC\u09C7\u09A1","Master bed"],bath:["\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bath"],foyer:["\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"],corr:["\u0995\u09B0\u09BF\u09A1\u09B0","Passage"],store:["\u09B8\u09CD\u099F\u09CB\u09B0","Store"],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space"]},Qu={glass:["\u0995\u09BE\u099A\u09C7\u09B0","Glass"],steel:["\u09B2\u09CB\u09B9\u09BE\u09B0","Steel"],wall:["\u09A6\u09C7\u09AF\u09BC\u09BE\u09B2","Solid"]},td={land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF (\u09AE\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09A1\u09CD\u09B0\u09CB\u09A8)",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF \u09AC\u09BE \u09A8\u0995\u09B6\u09BE",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE",draw:"\u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0\u09B0 \u0986\u0981\u0995\u09BE \u09AA\u09BE\u09A4\u09BE",other:"\u0985\u09A8\u09CD\u09AF"},ux={w:6,l:6,road:6,roadB:6,roadL:6,roadR:6,corner:1,face:2,beds:2,baths:2,balc:2,base:1,rail:5,rooms:700,map:60,pf:1,hid:1};function ed(s){let t=" "+ju(s).replace(/(\d),(?=\d)/g,"$1").replace(/[×✕]|(?<=\d)\s*[*]\s*(?=\d)/g,"x").replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC")+" ",e={c:{},b:{},d3:{},sched:{}},n=(...w)=>{for(let N of w){let I=t.match(N);if(I){let z=an(I[1]);if(z)return z}}return 0},i=w=>w.test(t),r="(?!\\s*(?:\u09A8\u09BE|\u09A8\u09C7\u0987|\u09A8\u09BE\u0987|\u09B9\u09AC\u09C7 \u09A8\u09BE|\u09A5\u09BE\u0995\u09AC\u09C7 \u09A8\u09BE|lagbe na|nai|hobe na|thakbe na))",a=w=>new RegExp("(?:"+w+")(?:\u0993|\u099F\u09BE|\u099F\u09BF)?"+r,"i").test(t),o="(?:\u09AB\u09C1\u099F|\u09AB\u09BF\u099F|feet|foot|fit|fut|ft|')",c="(?:\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE|tola|tala|storey|storied|stories|story|floors?)",u="(\\d+(?:\\.\\d+)?)",l=t.match(/(?:প্রজেক্ট(?:ের|র)?\s*নাম|প্রকল্পের\s*নাম|ভবনের\s*নাম|project(?:\s*er)?\s*na(?:me|m)|name|নাম|naam|nam)\s*(?:হলো|হবে|holo|hobe|is)?\s*[:=\-–]?\s*["“']?([^\n"”।,;]{2,60})/i);l&&(e.name=l[1].split(/[.।]\s/)[0].trim().replace(/\s+(?:হবে|hobe)$/i,""));for(let w of[...Ju].sort((N,I)=>I[1].length-N[1].length))if(t.includes(w[1].replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))||t.includes(w[1])||t.toLowerCase().includes(w[2].toLowerCase())){e.areaBn=w[1],e.areaEn=w[2];break}let d="(?:\u0995\u09BE\u09A0\u09BE|\u0995\u09BE\u09A0\u09BE\u09B0|katha|kattha|kata|kahta)",h="(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)?";l=t.match(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti)?\\s*"+d+"(?:\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|\u098F\u09B0|r|er))?\\s*(?:\u09A6\u09BE\u09AE|dam|price)?\\s*[:=]?\\s*"+u+"\\s*(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)","i")),l&&(e.c.kprice=an(l[1])*(/কোটি|crore|koti/i.test(l[2])?100:1)),e.c.katha=n(new RegExp(u+"\\s*"+d,"i"),new RegExp("(?:\u099C\u09AE\u09BF|land|jomi)\\s*[:=]?\\s*"+u+"\\s*"+d,"i"));let f=[["master","\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0\\s*(?:\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0)?|master\\s*(?:bed(?:room)?)?"],["bed","\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0|bed(?:room|rum)?"],["living","\u09A1\u09CD\u09B0\u09AF\u09BC\u09BF\u0982|\u09B2\u09BF\u09AD\u09BF\u0982|\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0|drawing|living|droing"],["dining","\u09A1\u09BE\u0987\u09A8\u09BF\u0982|\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0|dining"],["kitchen","\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0|\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE \u0998\u09B0|\u0995\u09BF\u099A\u09C7\u09A8|kitchen|kichen"],["bath","\u09AC\u09BE\u09A5(?:\u09B0\u09C1\u09AE)?|\u099F\u09AF\u09BC\u09B2\u09C7\u099F|bath(?:room)?|toilet|washroom"],["store","\u09B8\u09CD\u099F\u09CB\u09B0|store"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C(?:\u09C7\u09B0)?\\s*(?:\u0998\u09B0|\u099C\u09BE\u09AF\u09BC\u0997\u09BE)?|prayer|namaz"]],m=u+"\\s*"+o+"?\\s*(?:x|by|\u09AC\u09BE\u0987|bai)\\s*"+u,g=t,p=[];for(let w of t.matchAll(new RegExp("("+f.map(N=>N[1]).join("|")+")(?:\\s*(?:room|\u09B0\u09C1\u09AE|\u0998\u09B0))?\\s*(?:-?\\s*\\d\\s*(?=[:=(\u2013-]))?\\s*[:=\\-\u2013(]?\\s*"+m,"gi"))){let N=f.find(q=>new RegExp("^(?:"+q[1]+")$","i").test(w[1].trim()))?.[0],I=an(w[2]),z=an(w[3]);N&&I>=3&&z>=3&&I<=60&&z<=60&&(p.push(`${N} ${I}x${z}`),g=g.replace(w[0]," "))}p.length>1&&(e.d3.rooms=p.join(`
`));for(let w of g.matchAll(new RegExp(m,"gi"))){let N=an(w[1]),I=an(w[2]);if(N>=18&&I>=18&&N<=400&&I<=400){e.d3.w=N,e.d3.l=I;break}}l=g.match(new RegExp("(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B8\u09CD\u09A5|\u09B8\u09BE\u09AE\u09A8\u09C7|chowra|width|front)\\s*[:=]?\\s*"+u+"\\s*"+o+"(?!\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE\\s*|wide\\s*)?(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta))","i")),l&&!e.d3.w&&an(l[1])>=18&&(e.d3.w=an(l[1])),l=g.match(new RegExp("(?:\u09B2\u09AE\u09CD\u09AC\u09BE|\u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF|\u0997\u09AD\u09C0\u09B0|lomba|length|depth)\\s*[:=]?\\s*"+u+"\\s*"+o,"i")),l&&!e.d3.l&&an(l[1])>=18&&(e.d3.l=an(l[1]));for(let[w,N]of[["roadB","\u09AA\u09BF\u099B\u09A8\u09C7|\u09AA\u09C7\u099B\u09A8\u09C7|\u09AA\u09BF\u099B\u09A8\u09C7\u09B0|\u09AA\u09C7\u099B\u09A8\u09C7\u09B0|pisone|pichone|pechone|back(?:side)?|rear"],["roadR","\u09A1\u09BE\u09A8\u09C7|\u09A1\u09BE\u09A8\\s*(?:\u09AA\u09BE\u09B6\u09C7|\u09A6\u09BF\u0995\u09C7)|dane|dan\\s*(?:pashe|dike)|right(?:\\s*side)?"],["roadL","\u09AC\u09BE\u09AE\u09C7|\u09AC\u09BE\u09AE\\s*(?:\u09AA\u09BE\u09B6\u09C7|\u09A6\u09BF\u0995\u09C7)|\u09AC\u09BE\u0981\u09AF\u09BC\u09C7|bame|bam\\s*(?:pashe|dike)|left(?:\\s*side)?"]]){let I=g.match(new RegExp("(?:"+N+")(?:\u0993|o)?\\s*[:=]?\\s*"+u+"\\s*"+o+"?(?:\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|wide|er|\u098F\u09B0))?(?:\\s*(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta))?","i"));I&&an(I[1])>=4&&an(I[1])<=200&&(e.d3[w]=an(I[1]),g=g.replace(I[0]," "))}{let w=g.match(new RegExp("(?:\u09B8\u09BE\u09AE\u09A8\u09C7|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0|samne|front)\\s*[:=]?\\s*"+u+"\\s*"+o+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|wide)?\\s*(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta)","i"));w&&(e.d3.road=an(w[1]))}let _=t;t=g;let S="(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta|rastar)";e.d3.road||=n(new RegExp(u+"\\s*"+o+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B6\u09B8\u09CD\u09A4|wide|chowra|er)?\\s*(?:\u09AE\u09C7\u0987\u09A8|main|\u09AA\u09BE\u0995\u09BE|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0)?\\s*"+S,"i"),new RegExp(S+"\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|width)?\\s*[:=]?\\s*"+u+"\\s*"+o,"i")),e.d3.road>200&&(e.d3.road=0),t=_,a("\u0995\u09B0\u09CD\u09A8\u09BE\u09B0|\u0995\u09B0\u09CD\u09A3\u09BE\u09B0|corner|korner")&&!e.d3.roadL&&!e.d3.roadR&&(e.d3.roadR=e.d3.road?Math.round(e.d3.road*.8):16);for(let[w,N]of[["se","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09C2\u09B0\u09CD\u09AC|south[\\s-]*east"],["sw","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|south[\\s-]*west"],["s","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3|south|dokkhin|dokhin"],["n","\u0989\u09A4\u09CD\u09A4\u09B0|north|uttor"],["e","\u09AA\u09C2\u09B0\u09CD\u09AC|east|purbo"],["w","\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|west|poschim"]])if(new RegExp("(?:"+N+")\\s*(?:\u09AE\u09C1\u0996\u09C0|\u09AE\u09C1\u0996\u09BF|\u09AE\u09C1\u0996\u09CB|\u09AE\u09C1\u0996|\u09A6\u09BF\u0995|facing|face|mukhi|muki)","i").test(t)){e.d3.face=w;break}let C=n(/(?:g|জি)\s*\+\s*(\d+)/i,new RegExp("\u09A8\u09BF\u099A\\s*\u09A4\u09B2\u09BE\\s*(?:\\+|\u0993|\u098F\u09AC\u0982|\u09AC\u09BE\u09A6\u09C7)\\s*(\\d+)","i")),b=n(new RegExp("(\\d+)\\s*(?:\u099F\u09BF\\s*)?"+c+"(?!\\s*(?:\u0989\u09AA\u09B0\u09C7|\u0993\\s*\\d))","i"));C?e.c.floors=C:b>1&&(e.c.floors=b-1),e.c.units=n(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE\u09AF\u09BC|\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE\u09AF\u09BC|floor(?:\\s*e)?|tolay?|tola\\s*(?:te|y)?)\\s*(?:\u098F|e)?\\s*(\\d+)","i"),/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:ইউনিট|unit)s?/i,new RegExp("(\\d+)\\s*(?:\u099F\u09BF|\u099F\u09BE|ta|ti)?\\s*(?:\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F|flat)s?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE|floor|tola)","i")),e.c.units>12&&(e.c.units=0),e.c.size=n(/(\d{3,5})\s*(?:-\s*\d+\s*)?(?:বর্গ\s*ফুট|বর্গফিট|স্কয়ার\s*(?:ফুট|ফিট)|স্কয়ার\s*(?:ফুট|ফিট)|sq\.?\s*f(?:ee)?t|sqft|sft|square\s*f(?:ee|oo)?t|skf|borgo\s*fut)/i),e.c.size>9e3&&(e.c.size=0),e.d3.beds=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বেড|শোবার ঘর|bed)/i),e.d3.baths=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বাথ|টয়লেট|bath|toilet)/i),e.d3.balc=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বারান্দা|ব্যালকনি|balcon|baranda|verandah?)/i),e.b.lifts=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:লিফট|lift|elevator)/i)||(a("\u09B2\u09BF\u09AB\u099F|lift")?1:0),a("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F|\u09AC\u09C7\u09B8\u09AE\u09C7\u09A8\u09CD\u099F|basement")&&(e.d3.base="1"),a("\u09A6\u09CB\u0995\u09BE\u09A8|\u09B6\u09AA|shops?\\b|dokan|\u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F")?e.b.ground="shop":a("\u09AA\u09BE\u09B0\u09CD\u0995\u09BF\u0982|\u0997\u09CD\u09AF\u09BE\u09B0\u09C7\u099C|\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0|parking|garage")&&(e.b.ground="park");let E=[["garden","(?:\u099B\u09BE\u09A6|\u099B\u09BE\u09A6\u09C7)\\s*\u09AC\u09BE\u0997\u09BE\u09A8|\u09AC\u09BE\u0997\u09BE\u09A8|garden|bagan"],["pool","\u09B8\u09C1\u0987\u09AE\u09BF\u0982|swimming|swiming|\\bpool"],["hall","\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF|community|\u09B9\u09B2\\s*\u09B0\u09C1\u09AE"],["seat","\u09AC\u09B8\u09BE\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|seating|sitting"],["bbq","\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989|bbq|barbe[cq]ue"],["gym","\u099C\u09BF\u09AE|\\bgym"],["play","\u0996\u09C7\u09B2\u09BE\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|play\\s*(?:area|zone|ground)|khelar"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|prayer\\s*(?:space|area)|namaz"],["wash","\u0995\u09BE\u09AA\u09A1\u09BC\\s*\u09B6\u09C1\u0995\u09BE|drying"],["solar","\u09B8\u09CB\u09B2\u09BE\u09B0|solar"]].filter(([,w])=>a(w.replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))).map(w=>w[0]);E.length&&(e.b.roof=E.join(",")),i(/লাল\s*ইট|ইটের|brick|lal\s*it/i)?e.b.col="brick":i(/কাঠের|বাদামি|wood|badami|brown/i)?e.b.col="wood":i(/ধূসর|ছাই|gr[ae]y/i)?e.b.col="grey":i(/সবুজ(?:াভ)?\s*(?:রং|রঙ)|green\s*colou?r/i)?e.b.col="green":i(/সাদা|white|shada|sada/i)&&(e.b.col="white"),i(/(?:কাচ|কাঁচ|গ্লাস|glass|kach)(?:ের|er)?\s*(?:বারান্দা|রেলিং|ব্যালকনি|railing|balcon|baranda)/i)&&(e.d3.rail="glass");let T=(w,N=1)=>{let I=t.match(new RegExp(w+"\\s*(?:\u09AE\u09BE\u09A8\u09BF|money|\u09AE\u09C2\u09B2\u09CD\u09AF)?\\s*[:=]?\\s*"+u+"\\s*"+h,"i"));return I?an(I[1])*(/কোটি|crore|koti/i.test(I[2]||"")?100:1)/N:0};e.sched.book=T("(?:\u09AC\u09C1\u0995\u09BF\u0982|booking)"),e.sched.book>500&&(e.sched.book/=1e5),e.c.fee=T("(?:\u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8(?:\\s*\u099A\u09BE\u09B0\u09CD\u099C)?|\u09B8\u09C7\u09AC\u09BE|service(?:\\s*charge)?)"),e.c.fee>500&&(e.c.fee/=1e5),e.c.rate=n(new RegExp("(?:\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3|\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3 \u0996\u09B0\u099A|construction(?:\\s*cost)?|nirman)\\s*(?:\u0996\u09B0\u099A|khoroch|cost)?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF\\s*(?:\u09AC\u09B0\u09CD\u0997\\s*\u09AB\u09C1\u099F|\u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0\\s*\u09AB\u09BF\u099F)|per\\s*(?:sqft|sft))?\\s*[:=]?\\s*(\\d{4,5})","i")),e.sched.down=n(/(?:ডাউন\s*পেমেন্ট|down\s*payment|প্রথম\s*কিস্তি)\s*[:=]?\s*(\d+)\s*(?:%|শতাংশ|ভাগ|percent)/i),e.sched.months=n(/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:মাস(?:ে|ের)?|mas(?:er|e)?|months?|মাসিক)\s*(?:কিস্তি|kisti|instal)?/i,/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:কিস্তি|kisti|instal)/i),e.sched.months>120&&(e.sched.months=0);let x=[];for(let[w,N,I]of[["\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0|generator","\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0","Generator"],["\u09B8\u09BF\u09B8\u09BF\\s*(?:\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE|\u099F\u09BF\u09AD\u09BF)|cc\\s*(?:tv|camera)","\u09B8\u09BF\u09B8\u09BF \u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","CCTV"],["\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE|intercom","\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE","Intercom"],["\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8|\u0997\u09BE\u09B0\u09CD\u09A1|guard|security","\u09B8\u09BE\u09B0\u09CD\u09AC\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A4\u09CD\u09A4\u09BE","Security guard"],["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0|\u0985\u0997\u09CD\u09A8\u09BF|fire","\u0986\u0997\u09C1\u09A8 \u09A8\u09C7\u09AD\u09BE\u09A8\u09CB\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE","Fire safety"]])a(w.replace(/য়/g,"\u09AF\u09BC"))&&x.push([N,I]);x.length&&(e.featBn=x.map(w=>w[0]).join(`
`),e.featEn=x.map(w=>w[1]).join(`
`));for(let w of["c","b","d3","sched"])for(let N in e[w])e[w][N]?e[w][N]=String(e[w][N]):delete e[w][N];return e}var on=(s,t,e)=>Math.min(e,Math.max(t,s)),Nc=s=>s<620?[1,1,1]:s<900?[2,2,1]:s<1150?[3,2,2]:s<1750?[3,3,2]:s<2500?[4,4,3]:[5,5,3];function dx(s,t,e){let n=String(s.rooms||"").split(`
`).map(F=>F.trim().match(/^(\w+)\s+([\d.]+)x([\d.]+)$/)).filter(F=>F&&ir[F[1]]).map(F=>({t:F[1],a:+F[2],b:+F[3]})),i=+s.size||1200,r=Nc(i),a=on(+s.beds||n.filter(F=>/bed|master/.test(F.t)).length||r[0],1,6),o=on(+s.baths||n.filter(F=>F.t==="bath").length||r[1],1,6),c={living:1.3,master:1.3,bed:1,dining:1.25,kitchen:.5,bath:.3,foyer:0,store:.2,pray:.3},u={living:3,master:3,bed:2.65,dining:2.6,kitchen:1.95,bath:1.35,foyer:1.2,store:1.2,pray:1.4},l=F=>{let G=n.findIndex(yt=>yt.t===F);G<0&&F==="master"&&(G=n.findIndex(yt=>yt.t==="bed"));let Z=G<0?{}:n.splice(G,1)[0];return{a:Z.a,b:Z.b,t:F,s:Z.a&&c[F]?on(Z.a*Z.b/120,.2,3):c[F]}},d=F=>{let G=F.reduce((mt,tt)=>mt+u[tt.t],0),Z=t-G,yt=F.reduce((mt,tt)=>mt+tt.s,0)||1,Mt=0;for(let mt of F)mt.w=Z>=0?u[mt.t]+Z*mt.s/yt:u[mt.t]*t/G,mt.x=Mt,Mt+=mt.w;return Z},h=[l("living")],f=a-1,m=a>=4&&t>=8.7?1:0;for(let F=0;F<m;F++)h.push(l("bed"));h.push(l("master")),d(h);let g=h[h.length-1],p=t-(g.x+1.05),_=o,S=on(e*.25,2.2,3.4),C=0,b=l("kitchen"),E=[b,l("foyer")];for(let F=0;F<f-m;F++)E.push(l("bed"));o>1&&(C=1,_--);let T=(e-S)*.51,x=0;for(_&&T>=3.3&&(x=1,_--),_&&p>=2.75&&(C++,_--);_-- >0;)E.splice(Math.max(2,E.length-1),0,l("bath"));d(E);let w=["store","pray"].filter(F=>n.some(G=>G.t===F)).map(l),N=Math.min(1.8,p/Math.max(1,C)),I=t-C*N-w.reduce((F,G)=>F+u[G.t],0),z=E.some(F=>F.t!=="foyer"&&Math.min(F.x+F.w,I)-F.x<1),q=(C||w.length)&&(z||C>1||w.length)?1.1:0;q&&(S=Math.max(S,2.5)),T=(e-S)*.51;let B=e-S-T,V=[],Y=(F,G,Z,yt,Mt,mt)=>V.push({t:F.t,dim:F.a?[F.a,F.b]:null,x:G,y:Z,w:yt,h:Mt,r:mt});for(let F of h)Y(F,F.x,0,F.w,B,0);Y(l("dining"),0,B,I,S,1);let it=I;for(let F of w)Y(F,it,B,u[F.t],S-q,1),it+=u[F.t];for(let F=0;F<C;F++)Y(l("bath"),it,B,N,S-q,1),it+=N;q&&Y({t:"corr"},I,B+S-q,t-I,q,1);let D=B+S;for(let F of E)if(F===b&&x){let G=T-on(T*.4,1.35,1.7);Y(F,F.x,D,F.w,G,2),Y(l("bath"),F.x,D+G,F.w,T-G,2)}else Y(F,F.x,D,F.w,T,2);return V}function sr(s){let t=B=>an(s[B]),e=on(Math.round(t("floors"))||8,1,20),n=on(Math.round(t("units"))||2,1,8),i=t("size")||1200,r=t("w"),a=t("l"),o=t("katha"),c=(o||(r&&a?r*a/Lc:5))*Lc;r&&!a?a=c/r:a&&!r?r=c/a:r||(r=Math.round(Math.sqrt(c*.68)),a=c/r);let u=r*Sn,l=a*Sn,d=on(t("road")||20,8,100)*Sn,h=i*.85*Dc,f=2.7,m=Math.min(1,u*.07),g=u-2*m,p=l-2.9,_=null;for(let[B,V]of n===1?[[1,1]]:n===2?[[2,1],[1,2]]:[[Math.ceil(n/2),2]]){let Y=on(B*Math.sqrt(h*.95),Math.min(g,5),g),it=B*V*h/Y+f;it>p&&(Y=Math.min(g,B*V*h/Math.max(3,p-f)),it=B*V*h/Y+f);let D=it>p+.25||Y>g+.1,F=Y/B,G=(it-f)/V,Z=Math.abs(Math.log(F/G))+(D?5:0);(!_||Z<_.q)&&(_={c:B,r:V,W:Y,D:Math.min(it,p),over:D,q:Z,need:it*Y})}let{c:S,r:C,W:b,D:E,over:T}=_,x=b/S,w=(E-f)/C,N=[];for(let B=0;B<n;B++){let V=C===2&&B>=S,Y=V?B-S:B,it=V&&n%2&&S>1;N.push({i:B,u:String.fromCharCode(65+B),x:-b/2+Y*x+(it?x/2*(S-(n-S)):0),z:V?-E/2:E/2,back:V,w:x,d:w,L:!it&&Y===0,R:!it&&Y===S-1})}let I=C===1?-E/2+f/2:0,z=t("roadR")||(s.corner==="1"&&!t("roadL")?d/Sn*.8:0);return{rd:{f:d,b:on(t("roadB"),0,100)*Sn,l:on(t("roadL"),0,100)*Sn,r:on(z,0,100)*Sn},w:r,l:a,katha:o||Math.round(r*a/Lc*10)/10,pw:u,pl:l,road:d,floors:e,units:n,size:i,c:S,r:C,W:b,D:E,fw:x,fd:w,st:f,cz:I,F:N,over:T,cover:Math.round(b*E/(u*l)*100),bz:(1.7-1.2)/-2,fh:3.05,gh:3.6,nb:s.balc===void 0||s.balc===""?2:on(+s.balc||0,0,4),rooms:dx(s,x,w)}}var fx=s=>s.rooms.some(t=>/bed|master|living/.test(t.t)&&Math.min(t.w,t.h)<2.35);function nd(s){let t=(o,c=s.units)=>sr({...s,size:o,units:c}),e=o=>{let c=0,u=0;for(let l=300;l<=6e3;l+=10){let d=t(l,o);if(d.over){if(l-c>200)break;continue}c=l,d.cover<=62&&(u=l)}return{max:c,good:u}},n=on(Math.round(an(s.units))||2,1,8),i=an(s.size),r=e(n),a=i?t(i):null;return{...r,u:n,size:i,ok:!a||!a.over,cover:a?.cover||0,tight:a?fx(a):!1,less:i&&a.over&&[...Array(n-1)].map((o,c)=>n-1-c).find(o=>!t(i,o).over)||0}}function _s(s,t){let e=Ku(t).map(l=>({k:l,w:Si[l][2]})).sort((l,d)=>d.w-l.w),n=.45,i=s.D/2-n,r=s.W/2-n,a=[{z0:s.cz+s.st/2+n,z1:i,L:[]}],o=[],c=[];s.r===2&&a.push({z0:-i,z1:s.cz-s.st/2-n,L:[]});for(let l of e)(l.k==="solar"||l.k==="wash"?a.at(-1):a.reduce((h,f)=>f.L.reduce((m,g)=>m+g.w,0)<h.L.reduce((m,g)=>m+g.w,0)?f:h)).L.push(l);let u=(l,d,h,f,m)=>{if(!l.length)return;if(l.length===1){let C={k:l[0].k,x:(d+h)/2,z:(f+m)/2,w:h-d-.3,d:m-f-.3};return void(Math.min(C.w,C.d)<1.9?c:o).push(C)}let g=l.reduce((C,b)=>C+b.w,0),p=0,_=0;for(;_<l.length-1&&(_===0||p+l[_].w<=g/2+.01);)p+=l[_++].w;let S=p/g;if(h-d>=m-f){let C=d+(h-d)*S;u(l.slice(0,_),d,C,f,m),u(l.slice(_),C,h,f,m)}else{let C=m-(m-f)*S;u(l.slice(0,_),d,h,C,m),u(l.slice(_),d,h,f,C)}};for(let l of a)u(l.L,-r,r,l.z0,l.z1);return{cells:o,small:c.map(l=>l.k)}}var wi=s=>s.rooms.filter(t=>t.r===0).sort((t,e)=>(e.t==="living")-(t.t==="living")||(e.t==="master")-(t.t==="master")).slice(0,s.nb);function ys(s){let t=wi(s),e=s.rooms.filter(i=>i.r===0).map(i=>{let r=t.includes(i),a=i.w*(r?.62:.5),o=i.x+i.w/2;return{a:o-a/2,b:o+a/2,lo:r?.06:.85,hi:r?2.35:2.3,k:"win",bal:r,r:i}}),n=i=>s.rooms.filter(r=>i?r.x+r.w>s.fw-.05:r.x<.05).map(r=>{let a=r.t==="bath"?.55:r.t==="kitchen"?1:r.t==="corr"?.6:Math.min(1.6,r.h*.46),o=r.y+r.h/2;return{a:o-a/2,b:o+a/2,lo:r.t==="bath"?1.55:r.t==="kitchen"?1.1:.85,hi:2.3,k:"win",r}});return{front:e,L:n(0),R:n(1)}}function ns(s,t){let e=s.rooms,n=.02,i=e.find(g=>g.t==="dining"),r=ys(s),a=[],o=(g,p)=>{let _=Math.min(g.x+g.w,p.x+p.w)-Math.max(g.x,p.x),S=Math.min(g.y+g.h,p.y+p.h)-Math.max(g.y,p.y);if(_>.92&&(Math.abs(g.y+g.h-p.y)<n||Math.abs(p.y+p.h-g.y)<n))return{ax:"u",at:Math.abs(g.y+g.h-p.y)<n?p.y:g.y,a:Math.max(g.x,p.x),b:Math.max(g.x,p.x)+_};if(S>.92&&(Math.abs(g.x+g.w-p.x)<n||Math.abs(p.x+p.w-g.x)<n))return{ax:"v",at:Math.abs(g.x+g.w-p.x)<n?p.x:g.x,a:Math.max(g.y,p.y),b:Math.max(g.y,p.y)+S}},c=(...g)=>e.filter(p=>g.includes(p.t)),u=e.find(g=>g.t==="master"),l=e.filter(g=>g.t==="bath").length,d=0;for(let g of e){if(g===i)continue;let p=g.t==="bath"&&l>1&&g.r===1&&!d&&u&&g.x+g.w>s.fw-.1,_=p?(d=1,[u]):g.t==="bath"?[...c("corr","foyer","dining"),...c("bed"),...e]:[i,...c("corr","foyer","living"),...e.filter(S=>S.t!=="bath"),...e];for(let S of _){if(!S||S===g)continue;let C=o(g,S);if(C){let b=C.b-C.a,E=g.t==="corr"?b:g.t==="living"?on(b-2.8,1.1,2.4):g.t==="foyer"?b-.12:0,T=Math.min(b-.1,E||(g.t==="bath"?.76:.9)),x=g.t==="living"?C.b-.2-T/2:E||g.t==="bath"?(C.a+C.b)/2:C.a+.22+T/2;a.push({ax:C.ax,at:C.at,a:x-T/2,b:x+T/2,k:E?"open":"door",r:g,q:S,full:g.t==="corr"});break}}}let h=e.find(g=>g.t==="foyer")||e.filter(g=>g.r===2)[0]||i;a.push({ax:"u",at:s.fd,a:h.x+h.w/2-.5,b:h.x+h.w/2+.5,k:"main",r:h});let f=[],m=(g,p,_,S,C)=>{let b=f.find(E=>E.ax===g&&Math.abs(E.at-p)<n&&Math.min(E.b,S)-Math.max(E.a,_)>-.01);b?(b.a=Math.min(b.a,_),b.b=Math.max(b.b,S)):f.push({ax:g,at:p,a:_,b:S,out:C})};m("u",0,0,s.fw,1),m("u",s.fd,0,s.fw,1),m("v",0,0,s.fd,1),m("v",s.fw,0,s.fd,1);for(let g of e)g.y>n&&m("u",g.y,g.x,g.x+g.w),g.x>n&&m("v",g.x,g.y,g.y+g.h);for(let g of f)g.holes=a.filter(p=>p.ax===g.ax&&Math.abs(p.at-g.at)<n&&p.a>=g.a-n&&p.b<=g.b+n).map(p=>({a:p.a,b:p.b,lo:0,hi:p.full?2.87:p.k==="open"?2.35:2.13,k:"gap",d:p})),g.out&&g.holes.push(...g.ax==="u"?g.at===0?r.front:[]:g.at===0?t.L?r.L:[]:t.R?r.R:[]);return{lines:f,doors:a}}function rr(s){let t=[],e=s.W/2-.2,n=s.D/2-.2,i=(u,l)=>Math.min(l,Math.max(-l,u)),r=(u,l)=>{u=i(u,e),l=i(l,n),t.some(d=>Math.abs(d.x-u)<1.7&&Math.abs(d.z-l)<1.7)||t.push({x:+u.toFixed(2),z:+l.toFixed(2)})},a=s.rooms.find(u=>u.t==="dining").y,o=s.rooms.find(u=>u.r===2).y;for(let u of[-e,e])for(let l of[-n,n,s.cz+s.st/2,s.cz-s.st/2])r(u,l);for(let u of s.F){let l=f=>u.back?u.z+f:u.z-f,d=f=>[...new Set([0,...s.rooms.filter(m=>m.r===f).map(m=>+(m.x+m.w).toFixed(3))])].sort((m,g)=>m-g),h=f=>d(f).filter((m,g,p)=>!g||g===p.length-1||m>2.3&&s.fw-m>2.3);for(let f of h(0))r(u.x+f,l(0)),r(u.x+f,l(a));for(let f of h(2))r(u.x+f,l(s.fd)),s.fd>8.5&&r(u.x+f,l(o))}let c=u=>[...new Set(t.map(l=>l[u]))].sort((l,d)=>l-d);return{P:t,X:c("x"),Z:c("z")}}var ar=s=>2*Math.max(1,Math.round((s.W-2.6)/6.8));function nl(s,t){let e=rr(s).P,n=s.W/2,i=s.D/2,r=[],a=t.ground==="shop",o=(c,u)=>!e.some(l=>Math.abs(l.x-c)<1.16&&Math.abs(l.z-u)<2.4)&&!r.some(l=>Math.abs(l.x-c)<2.35&&Math.abs(l.z-u)<4.7)&&!(Math.abs(c)<2.5&&u>s.cz)&&Math.abs(u-s.cz)>s.st/2+2.25;for(let c of[i-2.5,i-7.4,-i+2.5,-i+7.4])if(!(a&&c>i-7.3))for(let u=-n+1.15;u<=n-1.1;u+=.15)Math.abs(c)<i-2&&o(u,c)&&r.push({x:+u.toFixed(2),z:c,back:c<0});return r}var id=s=>350+24*s+235;function Uc(s,t){let e=350+24*t,n=(a,o)=>on((s-a)/(o-a),0,1),i=[[0,"\u099C\u09AE\u09BF \u09A6\u09C7\u0996\u09BE \u0993 \u0995\u09BE\u0997\u099C \u09AF\u09BE\u099A\u09BE\u0987","Seeing the land, checking papers"],[35,"\u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09A6\u09C7\u09B0 \u099A\u09C1\u0995\u09CD\u09A4\u09BF","Agreement between share owners"],[90,"\u099C\u09AE\u09BF \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF, \u09B8\u09AC\u09BE\u09B0 \u09A8\u09BE\u09AE\u09C7","Land registered in every owner\u2019s name"],[105,"\u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0993 \u09A8\u0995\u09B6\u09BE","Soil test and design"],[150,"\u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","Waiting for RAJUK approval"],[240,"\u09A0\u09BF\u0995\u09BE\u09A6\u09BE\u09B0 \u0993 \u09B8\u09BE\u0987\u099F \u09A4\u09C8\u09B0\u09BF","Contractor and site set-up"],[260,"\u09AA\u09BE\u0987\u09B2\u09BF\u0982","Piling"],[310,"\u09AD\u09BF\u09A4 \u0993 \u0997\u09CD\u09B0\u09C7\u09A1 \u09AC\u09BF\u09AE","Foundation and grade beams"],[350,"\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC \u099B\u09BE\u09A6 \u09A2\u09BE\u09B2\u09BE\u0987","Casting floor by floor"],[e,"\u0987\u099F\u09C7\u09B0 \u0997\u09BE\u0981\u09A5\u09C1\u09A8\u09BF \u09B6\u09C7\u09B7 \u0995\u09B0\u09BE","Finishing the brickwork"],[e+20,"\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE, \u09AA\u09BE\u09A8\u09BF \u0993 \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8, \u09AA\u09CD\u09B2\u09BE\u09B8\u09CD\u099F\u09BE\u09B0","Wiring, plumbing and plaster"],[e+80,"\u099F\u09BE\u0987\u09B2\u09B8, \u09A6\u09B0\u099C\u09BE, \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Tiles, doors and windows"],[e+130,"\u09B0\u0982, \u09AB\u09BF\u099F\u09BF\u0982\u09B8 \u0993 \u09B2\u09BF\u09AB\u099F","Paint, fittings and lift"],[e+185,"\u09AC\u09B8\u09AC\u09BE\u09B8 \u09B8\u09A8\u09A6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u09A6\u09B2\u09BF\u09B2","Occupancy certificate and flat deeds"],[e+235,"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C1\u099D\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0993\u09AF\u09BC\u09BE","Handover"]],r=0;for(;r<i.length-1&&s>=i[r+1][0];)r++;return{t:i[r].slice(1),pile:n(255,310),base:n(305,345),frame:s<335?0:on((s-326)/24,0,t+1),skin:on((s-430)/Math.max(24,e+20-430),0,1)*(t+1),win:n(e+85,e+125),paint:n(e+130,e+172),roof:n(e+150,e+200)}}function sd(s,t){let e={};for(let n in ux)s.d3?.[n]&&(e[n]=s.d3[n]);for(let n of["katha","floors","units","size"])e[n]=s.c?.[n]||s.b?.[n]||"";for(let n of["col","ground","roof","lifts"])e[n]=s.b?.[n]||"";return e.imgs=s.d3?.imgs||[],e.walls=s.d3?.walls||"",e.crop=s.d3?.crop||"",e.start=s.sched?.start||"",Object.assign(e,t)}var px=[[0,1,0,[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[0,-1,0,[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[0,0,1,[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[0,0,-1,[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],[1,0,0,[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[-1,0,0,[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]]],ln=class{constructor(t){this.M=t,this.q={}}k(t){return this.q[t]||={p:[],n:[],i:[]}}box(t,e,n,i,r,a,o,c=0){if(r<.004||a<.004||o<.004)return this;let u=this.k(t),l=Math.cos(c),d=Math.sin(c);for(let[h,f,m,g]of px){let p=u.p.length/3;for(let[_,S,C]of g){let b=(_-.5)*r,E=(C-.5)*o;u.p.push(e+b*l+E*d,n+S*a,i-b*d+E*l),u.n.push(h*l+m*d,f,-h*d+m*l)}u.i.push(p,p+1,p+2,p,p+2,p+3)}return this}span(t,e,n,i,r,a,o){return this.box(t,(e+n)/2,Math.min(i,r),(a+o)/2,Math.abs(n-e),Math.abs(r-i),Math.abs(o-a))}cyl(t,e,n,i,r,a,o=r,c=12){let u=this.k(t),l=u.p.length/3;for(let h=0;h<=c;h++){let f=h/c*6.28319,m=Math.cos(f),g=Math.sin(f);if(u.p.push(e+m*r,n,i+g*r,e+m*o,n+a,i+g*o),u.n.push(m,0,g,m,0,g),h){let p=l+h*2;u.i.push(p-2,p-1,p,p,p-1,p+1)}}let d=u.p.length/3;u.p.push(e,n+a,i),u.n.push(0,1,0);for(let h=0;h<=c;h++){let f=h/c*6.28319;u.p.push(e+Math.cos(f)*o,n+a,i+Math.sin(f)*o),u.n.push(0,1,0),h&&u.i.push(d,d+h+1,d+h)}return this}blob(t,e,n,i,r,a=r,o=9){let c=this.k(t),u=c.p.length/3,l=Math.ceil(o*.7);for(let d=0;d<=l;d++)for(let h=0;h<=o;h++){let f=h%o/o*6.28319,m=d/l*3.14159,g=1+.13*Math.sin(f*3+m*5+e)+.08*Math.cos(f*5-i),p=Math.sin(m)*Math.cos(f),_=Math.sin(m)*Math.sin(f),S=Math.cos(m);if(c.p.push(e+p*r*g,n+S*a*g,i+_*r*g),c.n.push(p,S,_),h&&d){let C=o+1,b=u+d*C+h;c.i.push(b-C-1,b-C,b-1,b-1,b-C,b)}}return this}tree(t,e,n=1,i=0){return this.cyl("trunk",t,i,e,.16*n,2.3*n,.1*n,7),this.blob("leaf",t,i+3.5*n,e,1.6*n,1.45*n),this.blob("leaf2",t+.9*n,i+2.9*n,e+.4*n,1.05*n),this.blob("leaf",t-.8*n,i+3*n,e-.5*n,1.1*n)}bush(t,e,n=1,i=0){return this.blob("leaf2",t,i+.3*n,e,.42*n,.4*n,7)}car(t,e,n,i=0,r=0){let a=Math.cos(i),o=Math.sin(i),c=(u,l,d,h,f,m,g)=>this.box(u,t+l*a+h*o,r+d,e-l*o+h*a,f,m,g,i);c(n,0,.34,0,1.76,.5,4.3),c(n,0,.84,-.15,1.55,.1,2.6),c("glass",0,.84,-.15,1.5,.46,2.3),c(n,0,1.28,-.2,1.44,.08,1.9);for(let u of[-.82,.82])for(let l of[-1.35,1.35])c("black",u,0,l,.2,.62,.62);return c("lamp",.6,.55,2.12,.32,.14,.1),c("lamp",-.6,.55,2.12,.32,.14,.1),this}build(t=!0){let e=new sn;for(let n in this.q){let{p:i,n:r,i:a}=this.q[n],o=new Wn;o.setAttribute("position",new Ze(i,3)),o.setAttribute("normal",new Ze(r,3)),o.setIndex(a);let c=new Be(o,this.M[n]);c.name=n,c.castShadow=t&&!this.M[n].transparent,c.receiveShadow=!0,e.add(c)}return this.q={},e}wall(t,e,n,i,r,a,o,c=[],u=.2,l=null,d=0){let h=Math.hypot(i-e,r-n),f=(i-e)/h,m=(r-n)/h,g=Math.atan2(-m,f),p=(S,C,b,E,T,x=u,w=0)=>this.box(S,e+f*(C+b)/2-m*w,a+E,n+m*(C+b)/2+f*w,b-C,T-E,x,g),_=0;for(let S of[...c].sort((C,b)=>C.a-b.a)){let C=Math.max(_,S.a),b=Math.min(h,S.b);if(b-C<.15)continue;p(t,_,C,0,o);let E=Math.min(S.hi,o);if(S.lo>0&&p(t,C,b,0,Math.min(S.lo,o)),E<o&&p(t,C,b,E,o),S.k==="win"||S.k==="glass"){let T=(d+Math.round(C*7))%3?"glass":"glass2",x=Math.max(1,Math.round((b-C)/.95));if(p(l?T:"pane",C,b,S.lo,E,.03),E-S.lo>.3)for(let w=0;w<=x;w++)p("frame",C+(b-C)*w/x-(w?w===x?.06:.03:0),C+(b-C)*w/x+(w?w===x?0:.03:.06),S.lo,E,.09);p("frame",C,b,E-.06,E,.09),p("frame",C,b,S.lo,S.lo+.06,.09),l&&S.lo>.3&&p("trim",C-.08,b+.08,S.lo-.08,S.lo,u+.16)}_=b}return p(t,_,h,0,o),this}};function rd(s,t){let e=(i,r=.85,a=0,o={})=>new $n({color:i,roughness:r,metalness:a,...o}),n=(i,r,a={})=>e(i,.3,0,{transparent:!0,opacity:r,depthWrite:!1,...a});return{wall:e(s,.82),dark:e(t,.8),trim:e("#f3efe6",.7),slab:e("#b9b8b2",.92),conc:e("#a3a39d",.95),glass:e("#5f8796",.06,.8,{emissive:"#ffc873",emissiveIntensity:0}),glass2:e("#4c7383",.08,.8,{emissive:"#ffb45a",emissiveIntensity:0}),pane:n("#a9d3de",.45),rail:n("#bfe3ea",.38),frame:e("#1d272b",.5,.4),steel:e("#59656a",.4,.7),wood:e("#96653c",.7),wood2:e("#c49a6c",.65),grass:e("#6f9a55",1),lawn:e("#5f9a48",1),ground:e("#b7bda4",1),s1:e("#8a6b47",1),s2:e("#a5794c",1),s3:e("#b8955f",1),s4:e("#8c8371",1),road:e("#4a5054",.95),mark:e("#e9e6da",.8),path:e("#c6c0b1",.95),plot:e("#c39a63",1),nb:e("#d9d8d0",.95),nb2:e("#c8c9c3",.95),nw:e("#8fa0a6",.4,.2),trunk:e("#6b4c33",1),leaf:e("#3f7d3a",1),leaf2:e("#5f9c48",1),black:e("#15191b",.8),white:e("#f4f2ec",.6),red:e("#9c2f27",.35,.3),blue:e("#2b5878",.35,.3),silver:e("#c9ced0",.3,.5),lamp:e("#fff2cc",.4,0,{emissive:"#ffdf9a",emissiveIntensity:.4}),tile:e("#e8e1d3",.45),tile2:e("#d3dde0",.4),tile3:e("#c9a77c",.55),part:e("#f5f2ea",.85),cap:e("#3c4a4a",.8),sofa:e("#4e6f68",.95),cloth:e("#d8c5a4",.95),bed:e("#fbf8f1",.95),quilt:e("#7f9aa8",.95),rug:e("#b56a4a",1),counter:e("#3a4648",.3,.1),pool:e("#2fa6bd",.06,.1),shop:e("#ffe1a6",.5,0,{emissive:"#ffcf80",emissiveIntensity:.35}),sign:e("#005f2e",.6),raw:e("#a9674a",.95),crane:e("#e2a52c",.6),solar:e("#17304d",.2,.5),core:e("#9fb0b2",.85)}}function ad(s,t,e=1024,n=360){let i=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d"),a=new Cr(i);a.colorSpace=un,a.anisotropy=4;let o=()=>{r.fillStyle="#005f2e",r.fillRect(0,0,e,n),r.fillStyle="#f4b860",r.fillRect(0,n-14,e,14),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle";let c=150;do r.font=`${c-=6}px Tiro, serif`;while(r.measureText(s).width>e-90&&c>40);r.fillText(s,e/2,t?n*.42:n/2),t&&(r.font="600 46px Anek, sans-serif",r.fillStyle="#dcefdf",r.fillText(t,e/2,n*.78,e-80)),a.needsUpdate=!0};return o(),{t:a,draw:o,m:new Ni({map:a,side:Xn})}}var Ti=(s,t,e)=>new Jt(s).lerp(new Jt(t),e);var il=s=>()=>(s=s*16807%2147483647)/2147483647,mx=(s,t,e)=>Math.min(e,Math.max(t,s)),We=(s,t)=>t?s.gh+(t-1)*s.fh:0;function od(s,t,e){let n=()=>new ln(s),i={},a=t.pw/2,o=t.pl/2,c=[["s4",-15,-9],["s3",-9,-4.5],["s2",-4.5,-1.2],["s1",-1.2,-.25],["ground",-.25,0]],u=t.road,l=t.rd,d=-o-(l.b?l.b+2.6:0),h=b=>b?b+2.6:0,f=(b,E,T,x,w)=>{for(let[N,I,z]of c)b.span(N,E,T,I,z,x,w)},m=n();f(m,-62,62,-62,-o),f(m,-62,-a,-o,o),f(m,a,62,-o,o),m.span("s4",-a,a,-15,-13.2,-o,o);for(let[b,E]of[[-1,l.l],[1,l.r]])if(E){let T=b*(a+1.2),x=b*(a+1.2+E);m.span("road",T,x,.01,.055,-62,o),m.span("path",b*a,T,0,.14,-62,o),m.span("path",x,x+b*1.2,0,.14,-62,o);for(let w=-59;w<o;w+=6)m.box("mark",(T+x)/2,.055,w+1.3,.14,.02,2.6)}if(l.b){let b=-o-1.2,E=b-l.b;m.span("road",-62,62,.01,.05,E,b);for(let[T,x]of[[-62,-a-(l.l?1.2:0)],[-a,a],[a+(l.r?1.2:0),62]])m.span("path",T,x,0,.13,b,-o);for(let T of[[-62,-a-h(l.l)],[-a,a],[a+h(l.r),62]])m.span("path",T[0],T[1],0,.13,E-1.2,E);for(let T=-62;T<62;T+=6)m.box("mark",T+1.3,.05,(b+E)/2,2.6,.02,.14);m.car(-a-5,(b+E)/2+l.b*.22,"blue",Math.PI/2,.05)}l.r&&m.car(a+1.2+l.r*.72,-o*.5,"white",0,.05),l.l&&m.car(-a-1.2-l.l*.72,-o*.3,"silver",Math.PI,.05);let g=il(11),p=(b,E,T,x,w)=>{let N=w*3;m.box(g()<.5?"nb":"nb2",b,0,E,T,N,x),m.box("nb2",b,N,E,T+.3,.35,x+.3);for(let I=0;I<w;I++)for(let z of[-1,1]){for(let q=-T/2+1.5;q<T/2-1;q+=2.7)m.box("nw",b+q,I*3+1,E+z*x/2,1.3,1.3,.06);for(let q=-x/2+1.5;q<x/2-1;q+=3)m.box("nw",b+z*T/2,I*3+1,E+q,.06,1.3,1.3)}m.box("nb2",b+T*.2,N,E,2.2,2,2.4)};for(let b of[-1,1]){let E=a+2+h(b>0?l.r:l.l);for(let T=0;E<44;T++){let x=9+g()*5;for(let[w,N]of[[0,t.pl*.72],[l.b?d-o:-t.pl*.95,t.pl*.7]])p(b*(E+x/2),w+o-N/2-1.5,x,N,T||w?2+Math.floor(g()*3):1+Math.floor(g()*2));E+=x+1.6+g()*2}}for(let b=-a-2;b<a+3;){let E=8+g()*4;p(b+E/2,d-3-t.pl*.3,E,t.pl*.55,3+Math.floor(g()*3)),b+=E+1.4}for(let b=0;b<22;b++){let E=(g()-.5)*110,T=d-t.pl-4-g()*22;m.tree(E,T,1+g()*.7)}i.rear=m.build(),m=n(),f(m,-62,62,o,62),m.span("path",-62,62,0,.14,o,o+1.2),m.span("road",-62,62,.01,.05,o+1.2,o+1.2+u),m.span("path",-62,62,0,.14,o+1.2+u,o+2.6+u);for(let b=-62;b<62;b+=6)m.span("mark",b,b+2.6,.05,.07,o+1.2+u/2-.07,o+1.2+u/2+.07);m.car(-a-8,o+1.2+u*.27,"silver",Math.PI/2,.05),m.car(a+13,o+1.2+u*.74,"red",-Math.PI/2,.05);for(let b=-58;b<62;b+=8.5)if(Math.abs(b)>a+9&&m.tree(b,o+4.6+u,.8+g()*.5),Math.abs(b)>5){let E=b+4,T=o+1.9+u;m.cyl("frame",E,0,T,.07,5.6,.05,8),m.box("frame",E,5.55,T-.6,.08,.08,1.3),m.box("lamp",E,5.45,T-1.1,.24,.1,.5)}i.front=m.build(),m=n();{let b=o+3+u;for(let E=-40;E<40;){let T=9+g()*5,x=9+g()*3;p(E+T/2,b+3.5+x/2,T,x,2+Math.floor(g()*4)),E+=T+1.4+g()*2}for(let E=-44;E<44;){let T=10+g()*6;p(E+T/2,b+24,T,11,4+Math.floor(g()*4)),E+=T+3}}i.far=m.build(),m=n(),m.span("plot",-a,a,-.25,.02,-o,o),i.plot=m.build(!1),m=n();for(let[b,E,T,x]of[[-a,-o,a,-o],[-a,-o,-a,o],[a,-o,a,o],[-a,o,a,o]]){let w=Math.hypot(T-b,x-E),N=Math.max(2,Math.round(w/2.6));for(let I=0;I<=N;I++)m.box("wood",b+(T-b)*I/N,0,E+(x-E)*I/N,.12,1.25,.12);for(let I of[.45,1.02])m.box("trim",(b+T)/2,I,(E+x)/2,b===T?.05:w,.07,b===T?w:.05)}let _=il(5);for(let b=0;b<26;b++)m.bush((_()-.5)*(t.pw-1),(_()-.5)*(t.pl-1),.35+_()*.5);i.fence=m.build(),m=n();let S=Math.min(4.2,t.pw*.36),C=a-S-.9;m.span("path",-a,a,.02,.08,-o,o),m.span("trim",-a,-a+.16,0,1.9,-o,o),m.span("trim",a-.16,a,0,1.9,-o,o),m.span("trim",-a,a,0,1.9,-o,-o+.16),m.span("trim",-a,C,0,1.5,o-.16,o),m.span("dark",-a,C,1.5,1.62,o-.2,o+.04),m.span("trim",C+S,a,0,1.5,o-.16,o);for(let b of[C,C+S])m.box("dark",b,0,o-.1,.42,2.5,.42),m.box("lamp",b,2.5,o-.1,.26,.3,.26);for(let b=C+.3;b<C+S-.15;b+=.24)m.box("frame",b,.12,o-.1,.05,1.75,.05);m.span("frame",C+.2,C+S-.2,.3,.38,o-.13,o-.07),m.span("frame",C+.2,C+S-.2,1.6,1.7,o-.13,o-.07);for(let b=-a+.9;b<C-.4;b+=.8)m.bush(b,o-.62,.95,.08);return i.yard=m.build(),i}function ld(s,t,e){let n=rr(t),i=e.base==="1"?-3.3:-1.1,r={pile:[],y:i},a=new ln(s);for(let{x:o,z:c}of n.P)for(let u of[-.42,.42])a.cyl("slab",o+u,-11.5,c,.27,11.5,.27,10);r.pile=a.build(),r.pile.position.y=i-.3,a=new ln(s);for(let{x:o,z:c}of n.P)a.box("conc",o,i-.7,c,1.7,.75,1.1),a.box("conc",o,i,c,.42,-i,.42);for(let o of n.Z)a.box("slab",0,-.62,o,t.W,.5,.3);for(let o of n.X){let c=n.P.filter(d=>d.x===o).map(d=>d.z),u=Math.min(...c),l=Math.max(...c);l>u&&a.box("slab",o,-.62,(u+l)/2,.3,.5,l-u)}if(e.base==="1"){let o=t.W/2,c=t.D/2;a.span("conc",-o,o,i-.1,i+.12,-c,c),a.span("conc",-o,o,i,0,-c,-c+.25),a.span("conc",-o,-o+.25,i,0,-c,c),a.span("conc",o-.25,o,i,0,-c,c);let u=0;for(let l=-o+2;l<o-1.2;l+=2.7)a.car(l,c-3.2,["silver","blue","red","white"][u++%4],0,i+.12)}return r.base=a.build(),r}function cd(s,t,e){let n=new ln(s),i=We(t,e),r=e?t.fh:t.gh,a=rr(t),o=t.W/2,c=t.D/2;if(n.span("slab",-o,o,i-(e?.18:-.02),i+(e?0:.12),-c,c),e<=t.floors){for(let{x:u,z:l}of a.P)n.box("conc",u,i,l,.36,r-.18,.36);for(let u of[-c+.15,c-.15])n.box("slab",0,i+r-.5,u,t.W,.32,.28);for(let u of[-o+.15,o-.15])n.box("slab",u,i+r-.5,0,.28,.32,t.D)}return n.build()}var hd=s=>(t,e)=>[s.x+t,s.back?s.z+e:s.z-e];function ud(s,t,e,n){let i=new ln(s),r=We(t,n),a=t.fh-.18,o=e.rail||"glass",c=il(31+n*77);c();for(let f of t.F){let m=hd(f),g=f.back?-1:1,p=t.rooms.filter(N=>N.r===0),_=wi(t),S=ys(t),C=S.front,[b,E]=m(0,.1),[T]=m(t.fw,.1);i.wall("wall",b,E,T,E,r,a,C,.2,1,n*5+f.i);for(let N of _){let I=N.w-.5,z=f.x+N.x+N.w/2,q=f.z+g*.62,B=f.z+g*1.2;if(i.box("trim",z,r-.16,q,I+.1,.2,1.24),o==="wall")i.box("wall",z,r+.04,B,I,1,.12);else if(o==="steel"){for(let V=-I/2;V<=I/2+.01;V+=.14)i.box("frame",z+V,r+.04,B,.03,.95,.03);i.box("frame",z,r+.98,B,I,.06,.06)}else i.box("rail",z,r+.06,B,I,.92,.03),i.box("steel",z,r+.98,B,I,.05,.07);for(let V of[-1,1])o==="wall"?i.box("wall",z+V*I/2,r+.04,q,.12,1,1.2):(i.box(o==="steel"?"frame":"rail",z+V*I/2,r+.06,q,.03,.92,1.16),i.box("steel",z+V*I/2,r+.98,q,.05,.05,1.2));if(c()<.75&&i.bush(z-I/2+.5,B-g*.35,.9,r+.04),c()<.45&&i.bush(z+I/2-.5,B-g*.35,1.1,r+.04),i.box("lamp",z,r+a-.06,q,.3,.05,.3),N.t==="living")for(let V of[-1,1])i.box("dark",z+V*(N.w/2-.1),r-.18,f.z+g*.68,.2,t.fh,1.42)}for(let N of p)if(N.x>.1){let I=f.x+N.x;for(let z=-3;z<=3;z++)i.box("wood",I+z*.15,r-.18,f.z+g*.05,.075,t.fh,.12)}let x=p.find(N=>N.t==="master");if(x&&!_.includes(x))for(let N=0;N<5;N++)i.box("wood",f.x+x.x+x.w*.82+N*.16,r,f.z+g*.06,.07,a,.12);for(let[N,I]of[[f.L,0],[f.R,t.fw]])if(N){let z=I?-1:1,q=I?S.R:S.L,B=f.x+I+z*.1,[,V]=m(0,0),[,Y]=m(0,t.fd);i.wall("wall",B,V,B,Y,r,a,q,.2,1,n*3+f.i);for(let it of q)it.b-it.a>.8&&i.box("trim",f.x+I+z*-.22,r+2.36,m(0,(it.a+it.b)/2)[1],.5,.07,it.b-it.a+.5)}let w=t.F.length%2&&f.back&&t.c>1;if(w||t.r===1){let[,N]=m(0,t.fd);w&&i.wall("wall",f.x,N,f.x+t.fw,N,r,a,[])}}let u=t.W/2,l=t.cz-t.st/2,d=t.cz+t.st/2,h=[{a:t.st/2-.6,b:t.st/2+.6,lo:.5,hi:2.4,k:"win"}];for(let f of[-u+.1,u-.1])i.wall("dark",f,l,f,d,r,a,h,.2,1,n);t.r===1&&i.wall("wall",-u,l+.1,u,l+.1,r,a,[.2,.5,.8].map(f=>({a:t.W*f-.6,b:t.W*f+.6,lo:.85,hi:2.2,k:"win"})),.2,1,n),i.span("trim",-u-.06,u+.06,r-.2,r-.02,-t.D/2-.06,-t.D/2+.1),i.span("trim",-u-.06,u+.06,r-.2,r-.02,t.D/2-.1,t.D/2+.06);for(let f of[-u,u])i.box("trim",f,r-.2,0,.14,.18,t.D);return i.build()}function Fc(s,t,e,n,i,r){let a=mx(+i||(t.floors>5?1:0),0,4),o=t.cz,c=t.st,u=1.9*a+3.1,l=-u/2;s.span("tile2",-t.W/2+.1,t.W/2-.1,e,e+.03,o-c/2,o+c/2);for(let h=0;h<a;h++){let f=l+.95+h*1.9;s.span("core",f-.9,f+.9,e,e+n,o-c/2+.05,o-c/2+.2),s.span("core",f-.9,f-.8,e,e+n,o-c/2,o+c*.16),s.span("core",f+.8,f+.9,e,e+n,o-c/2,o+c*.16),s.span("steel",f-.8,f+.8,e,e+Math.min(n,2.1),o+c*.1,o+c*.16),r&&s.box("silver",f,e+.04,o-c*.15,1.4,.1,c*.4)}let d=l+1.9*a+.25;for(let h=0;h<9;h++){let f=Math.min(n,.17*(h+1));s.box("conc",d+.15+h*.27,e,o-c*.27,.27,f,c*.4),.17*(18-h)<n+.2&&s.box("conc",d+.15+h*.27,e,o+c*.17,.27,Math.min(n,.17*(18-h)),c*.4)}}function dd(s,t,e,n){let i=new ln(s),r=t.W/2,a=t.D/2,o=t.gh-.18,c=e.ground==="shop";Fc(i,t,.12,o-.12,e.lifts),i.span("tile",-2.6,2.6,.12,.16,t.cz+t.st/2,(t.r===1,a));let u=a;if(c){u=a-5;let d=ar(t),h=(t.W-2.6)/d,f=-r;for(let m=0;m<d;m++)m===Math.floor(d/2)&&(f+=2.6),i.span("wall",f,f+.2,.1,o,u,a-.1),i.span("wall",f+h-.2,f+h,.1,o,u,a-.1),i.span("shop",f+.2,f+h-.2,.1,o-.8,a-.5,a-.45),i.span(["sign","blue","red","wood"][m%4],f+.1,f+h-.1,o-.8,o-.15,a-.2,a+.1),i.span("frame",f+h/2-.04,f+h/2+.04,.1,o-.8,a-.52,a-.38),i.span("tile",f,f+h,.1,.14,u,a),f+=h;i.span("wall",-r,r,.1,o,u-.1,u+.1)}let l=["silver","blue","white","red"];nl(t,e).forEach((d,h)=>{for(let f of[-1.17,1.17])i.span("mark",d.x+f-.04,d.x+f+.04,.12,.14,d.z-2.3,d.z+2.3);h%5!==3&&i.car(d.x,d.z,l[h%4],d.back?Math.PI:0,.12)}),i.span("dark",-2.6,2.6,o-.55,o-.3,u-.2,a+1.5);for(let d of[-2.4,2.4])i.box("wood",d,.1,a+1.3,.2,o-.6,.2);return c||i.box("wood",r-1.1,.12,a+.1-1.1,0,0,0),i.box("wall",-t.pw/2+1.1,.08,t.pl/2-1.7-t.bz,1.5,2.3,1.5),i.box("dark",-t.pw/2+1.1,2.38,t.pl/2-1.7-t.bz,1.8,.12,1.8),i.box("glass",-t.pw/2+1.86,1.05,t.pl/2-1.7-t.bz,.05,.8,.9),i.box("steel",r-1.6,.12,-a-.1+1.2,0,0,0),i.build()}function fd(s,t,e){let n=new ln(s),i=t.W/2,r=t.D/2,a=0,o=e.roof||"garden",c=t.cz+t.st/2,u=t.cz-t.st/2;for(let h of[-r+.08,r-.08])n.box("wall",0,a,h,t.W,1,.16);for(let h of[-i+.08,i-.08])n.box("wall",h,a,0,.16,1,t.D);for(let h of[-r+.08,r-.08])n.box("trim",0,a+1,h,t.W+.1,.08,.28);for(let h of[-i+.08,i-.08])n.box("trim",h,a+1,0,.28,.08,t.D+.1);n.span("tile",-i+.16,i-.16,0,.03,-r+.16,r-.16);let l=Math.min(6.4,t.W*.55);n.box("wall",0,0,t.cz,l,2.7,t.st-.3),n.box("dark",0,2.7,t.cz,l+.4,.16,t.st+.1),n.box("frame",-l*.25,0,c-.14,.95,2.1,.06),n.cyl("black",l*.22,2.86,t.cz,.75,1.5,.75,14),n.cyl("black",-l*.2,2.86,t.cz,.75,1.5,.75,14);let d=il(17);for(let h of _s(t,e.roof).cells)gx(n,h,d);return n.build()}function gx(s,t,e){let{x:n,z:i,w:r,d:a}=t,o=h=>n+h*r,c=h=>i+h*a,u=h=>s.box(h,n,.03,i,r,.06,a),l=(h,f,m=2.5)=>{for(let g of[-1,1])for(let p of[-1,1])s.box("wood",n+g*(h/2-.1),0,i+p*(f/2-.1),.16,m,.16);for(let g=-h/2;g<=h/2+.01;g+=.42)s.box("wood",n+g,m,i,.1,.16,f+.4)},d=(h,f,m,g)=>{s.box("sofa",h,.09,f,m,.42,.75),s.box("sofa",h,.5,f+g*.3,m,.4,.18)};if(t.k==="garden"){u("lawn");for(let h=-r/2+.45;h<r/2-.2;h+=.85)s.box("wood2",n+h,0,i+a/2-.22,.75,.42,.45),s.bush(n+h,i+a/2-.22,.8+e()*.5,.4);for(let h=-a/2+.5;h<a/2-.7;h+=.85)s.box("wood2",n-r/2+.22,0,i+h,.45,.42,.75),s.bush(n-r/2+.22,i+h,.8+e()*.6,.4);s.tree(o(-.12),c(-.18),.6,.08),r>4&&s.tree(o(.28),c(.12),.5,.08),a>5&&s.tree(o(.05),c(.28),.45,.08),s.span("tile",o(.1),o(.5),.09,.11,c(-.5),c(-.5)+.9),s.box("wood",o(.3),.09,c(-.32),1.5,.42,.42)}if(t.k==="pool"){let h=Math.min(r-1.2,9.5),f=Math.min(a-1.1,5.2);if(s.box("wood2",n,.03,i,r,.3,a),s.box("tile2",n,.33,i,h+.5,.09,f+.5),s.box("pool",n,.36,i,h,.08,f),a-f>1.9){for(let m=-h/2+.8;m<h/2;m+=1.5)s.box("white",n+m,.36,i-f/2-.95,.62,.22,1.5),s.box("white",n+m,.55,i-f/2-1.5,.62,.3,.45);s.cyl("wood",n+h/2-.3,.33,i-f/2-.9,.05,2.2,.05,8),s.cyl("rug",n+h/2-.3,2.35,i-f/2-.9,1.2,.45,.05,14)}for(let m of[-.18,.18])s.cyl("silver",n+h/2-.1,.4,i+m*1.6,.03,.85,.03,6)}if(t.k==="hall"){let h=r-.2,f=a-.2,m=3;u("tile");for(let[g,p,_,S]of[[-h/2,f/2,h/2,f/2],[-h/2,-f/2,h/2,-f/2],[-h/2,-f/2,-h/2,f/2],[h/2,-f/2,h/2,f/2]]){let C=Math.hypot(_-g,S-p);s.wall("wall",n+g,i+p,n+_,i+S,0,m,[{a:.35,b:C-.35,lo:.1,hi:2.6,k:"win"}],.18,1,1)}s.box("dark",n,m,i,r+.3,.18,a+.3)}if(t.k==="seat"&&(u("wood2"),l(r-.3,a-.3),d(n,i-a/2+.75,Math.min(r-1,3),-1),a>3&&d(n,i+a/2-.75,Math.min(r-1,3),1),s.box("wood",n,.09,i,Math.min(1.1,r*.4),.36,.6)),t.k==="bbq"){u("tile");let h=Math.min(r-.5,3.2);if(s.box("dark",n,.09,i-a/2+.5,h,.85,.7),s.box("steel",n,.94,i-a/2+.5,h+.08,.06,.76),s.box("black",n-h*.22,1,i-a/2+.5,.9,.1,.55),s.box("lamp",n-h*.22,1.1,i-a/2+.5,.7,.03,.4),a>2.6){s.cyl("wood2",n,.09,i+a*.16,.1,.7,.1,8),s.cyl("wood",n,.78,i+a*.16,.65,.06,.65,18);for(let f=0;f<4;f++)s.cyl("sofa",n+Math.cos(f*1.571+.7)*1.05,.09,i+a*.16+Math.sin(f*1.571+.7)*Math.min(1.05,a*.3),.22,.45,.22,10)}}if(t.k==="gym"){u("black"),l(r-.3,a-.3,2.7),s.box("pane",n,2.86,i,r,.04,a);for(let h=0;h<Math.min(3,Math.floor(r/1.3));h++){let f=n-r/2+.9+h*1.25;s.box("silver",f,.12,i-a*.12,.75,.16,1.7),s.box("steel",f,.28,i-a*.12-.75,.7,1.05,.08),s.box("black",f,1.3,i-a*.12-.75,.6,.35,.06)}s.box("red",o(.2),.3,c(.36),1.2,.14,.35),s.box("steel",o(-.25),.1,c(.38),1.2,.8,.3)}if(t.k==="play"){u("rug"),s.box("blue",o(-.2),.09,i,1,1.25,1);for(let h of[-1,1])for(let f of[-1,1])s.box("crane",o(-.2)+h*.5,.09,i+f*.5,.1,2.2,.1);s.box("red",o(-.2),2.25,i,1.3,.12,1.3);for(let h=0;h<6;h++)s.box("crane",o(-.2)+.6+h*.28,1.15-h*.19,i,.32,.07,.6);if(r>3.6){let h=o(.3);for(let f of[-.9,.9])s.box("red",h,.09,i+f,.09,2.1,.09);s.box("red",h,2.1,i,.09,.09,1.9);for(let f of[-.35,.35]){for(let m of[-.16,.16])s.box("steel",h,.6,i+f+m,.02,1.5,.02);s.box("wood2",h,.55,i+f,.28,.05,.4)}}}if(t.k==="pray"){u("tile3"),l(r-.2,a-.2,2.6),s.box("white",n,2.78,i,r,.06,a);for(let h=-r/2+.6;h<r/2-.35;h+=.85)for(let f=-a/2+.8;f<a/2-.5;f+=1.4)s.box("sign",n+h,.09,i+f,.68,.02,1.15);s.box("wall",n,.09,i-a/2+.1,r-.4,2.2,.1)}if(t.k==="wash"){for(let f of[-1,1])s.box("steel",n+f*(r/2-.25),.03,i,.08,1.9,.08),s.box("steel",n+f*(r/2-.25),1.85,i,.06,.06,Math.min(a-.4,2.2));let h=["white","blue","cloth","red","quilt"];for(let f of[-.8,0,.8])if(Math.abs(f)<a/2-.3){s.box("steel",n,1.88,i+f,r-.5,.015,.015);for(let m=-r/2+.8,g=0;m<r/2-.7;m+=.95,g++)e()<.75&&s.box(h[Math.floor(e()*5)],n+m,1.88-.8,i+f,.7,.8,.03)}}if(t.k==="solar")for(let h=-a/2+.8;h<a/2-.4;h+=1.7)for(let f=-r/2+.95;f<r/2-.7;f+=1.8)s.box("solar",n+f,.75,i+h,1.65,.06,1.05),s.box("steel",n+f,.03,i+h,.08,.72,.08)}function sl(s,t,e,n,i,r){let a=new ln(s),o=hd(e),c=t.rooms,u={bath:"tile2",kitchen:"tile2",foyer:"tile",corr:"tile",dining:"tile",living:"tile3",master:"tile3",bed:"tile3",store:"tile",pray:"rug"},l=(d,h,f,m,g,p,_)=>{let[S,C]=o(h,f);a.box(d,S,n+p,C,m,_,g)};for(let d of c)l(u[d.t],d.x+d.w/2,d.y+d.h/2,d.w,d.h,0,.04);for(let d of ns(t,e).lines){let h=d.out?.2:.11,f=d.ax==="u"?o(d.a,d.at):o(d.at,d.a),m=d.ax==="u"?o(d.b,d.at):o(d.at,d.b),g=d.holes.map(p=>({...p,a:p.a-d.a,b:p.b-d.a,hi:r?p.hi:p.k==="gap"?9:p.hi,k:r&&p.bal?"gap":p.k}));if(a.wall("part",...f,...m,n,i,g,h),!r)a.wall("cap",...f,...m,n+i,.035,g.filter(p=>p.k==="gap").map(p=>({...p,hi:1})),h+.01);else for(let p of d.holes){let _=(S,C,b,E,T,x,w=0)=>{let N=d.ax==="u"?(C+b)/2:d.at+w,I=d.ax==="u"?d.at+w:(C+b)/2;l(S,N,I,d.ax==="u"?b-C:x,d.ax==="u"?x:b-C,E,T-E)};if(p.d){if(_("wood",p.a-.03,p.a+.04,.04,p.hi,h+.05),_("wood",p.b-.04,p.b+.03,.04,p.hi,h+.05),_("wood",p.a,p.b,p.hi-.05,p.hi+.02,h+.05),p.d.k==="main")_("wood",p.a+.04,p.b-.04,.04,p.hi-.05,.05),_("steel",p.b-.16,p.b-.1,1,1.16,.16);else if(p.d.k==="door"){let S=p.d.r,C=p.b-p.a-.08,b=d.ax==="u"?S.y+S.h/2:S.x+S.w/2,E=Math.sign(b-d.at),T=d.ax==="u"?[p.a+.05,d.at+E*(C/2+.06),.045,C]:[d.at+E*(C/2+.06),p.a+.05,C,.045];l("wood2",...T,.04,2.03);let x=d.ax==="u"?[p.a+.05,d.at+E*(C-.02),.12,.1]:[d.at+E*(C-.02),p.a+.05,.1,.12];l("steel",...x,1,.04)}}else if(p.bal){let S=(p.a+p.b)/2;_("pane",p.a,S,.06,p.hi,.03,.03);for(let C of[p.a,S-.05,p.b-.05])_("frame",C,C+.05,.04,p.hi,.1);_("frame",p.a,p.b,p.hi-.06,p.hi,.1)}}}for(let d of c)rl(l,d);if(r){l("white",t.fw/2,t.fd/2,t.fw,t.fd,i-.03,.04);for(let d of c)xx(l,d,t)}for(let d of wi(t)){l("tile",d.x+d.w/2,-.62,d.w-.5,1.24,-.12,.14),l("rail",d.x+d.w/2,-1.2,d.w-.5,.04,.02,.9),l("steel",d.x+d.w/2,-1.2,d.w-.5,.07,.92,.05);let[h,f]=o(d.x+.7,-.9);a.bush(h,f,1,n);let[m,g]=o(d.x+d.w-.7,-.9);a.bush(m,g,.8,n),d.w>3.4&&(l("wood",d.x+d.w/2,-.65,.5,.5,.02,.45),l("sofa",d.x+d.w/2-.75,-.65,.5,.5,.02,.42))}return a.build()}function xx(s,t,e){let n=t.x+t.w/2,i=t.y+t.h/2,r=2.87,a=wi(e).includes(t);if(s("lamp",n+(/bed|living|dining|master/.test(t.t)?Math.min(1,t.w*.28):0),i,.34,.34,r-.05,.05),/bed|living|dining|master/.test(t.t)&&(s("white",n,i,.05,.05,r-.32,.32),s("white",n,i,.2,.2,r-.4,.1),s("wood2",n,i,1.3,.12,r-.36,.02),s("wood2",n,i,.12,1.3,r-.36,.02),s("lamp",n-Math.min(1,t.w*.28),i,.34,.34,r-.05,.05)),t.r===0){let o=t.w*(a?.62:.5);for(let c of[-1,1])for(let u=0;u<4;u++)s(u%2?"cloth":"quilt",n+c*(o/2+.02+u*.07),.17,.06,.09,.08,2.42);s("wood",n,.17,o+.75,.05,2.52,.05),/bed|master/.test(t.t)&&s("white",t.x+t.w-.8,.24,.85,.22,2.45,.27)}if(/bed|master/.test(t.t))for(let o of[-.42,.42])s("wood",n+o,t.y+t.h-.08,.5,.03,1.5,.62),s(o<0?"leaf2":"rug",n+o,t.y+t.h-.1,.42,.03,1.54,.54);if(t.t==="living"){let o=t.x+1.3;s("wood",o,t.y+t.h-.08,1.3,.03,1.45,.75),s("quilt",o,t.y+t.h-.1,1.2,.03,1.5,.65),s("leaf",t.x+t.w-.4,.75,.35,.35,.4,.9),s("white",t.x+t.w-.4,.75,.36,.36,.04,.38)}t.t==="kitchen"&&(s("wood2",n,t.y+t.h-.26,t.w-.3,.36,1.62,.66),s("steel",t.x+t.w*.4,t.y+t.h-.3,.62,.46,1.5,.12)),t.t==="bath"&&(s("pane",t.x+t.w-.09,t.y+t.h*.45,.03,.5,1.15,.75),s("steel",n,t.y+.12,.22,.22,2.05,.03)),t.t==="dining"&&(s("frame",t.x+t.w*.55,i,.02,.02,2.1,.7),s("lamp",t.x+t.w*.55,i,.5,.3,1.95,.16))}function rl(s,t){let{x:e,y:n,w:i,h:r,t:a}=t,o=d=>e+d,c=d=>n+d,u=.16,l=i>=r?1:0;if(a==="bed"||a==="master"){let d=Math.min(a==="master"?1.8:1.5,i-.7),h=Math.min(2,r-.7),f=o(i/2),m=(t.r===0,c(r-u-h/2));s("wood",f,m,d+.1,h,.04,.26),s("bed",f,m,d,h-.06,.3,.2),s("quilt",f,m-h*.14,d+.04,h*.66,.42,.11);for(let g of[-.25,.25])s("white",f+g*d,m+h/2-.3,d*.4,.36,.5,.12);s("wood",f,c(r-u+.02),d+.3,.07,.04,.95);for(let g of[-1,1])d+1.2<i&&(s("wood",f+g*(d/2+.32),c(r-u-.25),.42,.4,.04,.42),s("lamp",f+g*(d/2+.32),c(r-u-.25),.16,.16,.46,.26));r>3.2&&i>2.7&&s("wood2",o(i-u-.3),c(r*.28),.55,Math.min(1.7,r*.42),.04,1.45),i>3&&s("rug",f,m-h*.42,d+.9,1.1,.04,.015)}if(a==="living"){let d=Math.min(2.4,i-1.75),h=.3+d/2;s("rug",o(i/2),c(r/2),Math.min(3,i-.8),Math.min(2,r-.8),.04,.015),s("sofa",o(h),c(r-.62),d,.85,.04,.4),s("sofa",o(h),c(r-.28),d,.2,.04,.8);for(let f of[-1,1])s("sofa",o(h)+f*d/2,c(r-.6),.2,.9,.04,.6);s("cloth",o(h-d*.3),c(r-.45),.42,.16,.44,.3),s("wood",o(i/2),c(r*.48),1.1,.6,.04,.38),s("counter",o(i/2),c(r*.48),.3,.22,.42,.05),s("sofa",o(.62),c(r*.42),.8,.8,.04,.42),s("sofa",o(.3),c(r*.42),.18,.8,.04,.78),s("wood",o(i-.3),c(r*.42),.38,Math.min(1.8,r*.5),.04,.45),s("black",o(i-.24),c(r*.42),.06,Math.min(1.4,r*.4),.56,.72)}if(a==="dining"){let d=Math.min(1.8,Math.max(1.2,i*.3)),h=Math.min(.95,r-1.3),f=o(Math.max(d/2+.5,i*.55)),m=c(r/2);s("wood",f,m,d,h,.74,.05);for(let g of[-1,1])for(let p of[-1,1])s("wood",f+g*(d/2-.1),m+p*(h/2-.1),.07,.07,.04,.72);for(let g=-1;g<=1;g++)for(let p of[-1,1])s("cloth",f+g*d*.32,m+p*(h/2+.24),.4,.4,.04,.43),s("wood2",f+g*d*.32,m+p*(h/2+.43),.4,.05,.04,.86);i>4.5&&s("white",o(.45),c(.45),.62,.66,.04,1.4),s("leaf2",f,m,.2,.2,.79,.22)}if(a==="kitchen"&&(s("white",o(i/2),c(r-.34),i-.24,.58,.04,.84),s("counter",o(i/2),c(r-.35),i-.22,.62,.88,.05),s("white",o(i-.36),c(r*.45),.58,r*.55,.04,.84),s("counter",o(i-.37),c(r*.45),.62,r*.55,.88,.05),s("black",o(i*.4),c(r-.34),.6,.42,.93,.04),s("steel",o(i-.37),c(r*.4),.42,.55,.91,.03),r>2.6&&s("silver",o(.42),c(r*.3),.62,.62,.04,1.42)),a==="bath"&&(s("white",o(i*.5),c(r-.42),.38,.55,.04,.4),s("white",o(i*.5),c(r-.2),.42,.18,.04,.78),s("white",o(i-.32),c(r*.45),.4,.5,.7,.14),s("counter",o(i-.32),c(r*.45),.3,.3,.04,.66),s("pane",o(i/2),c(Math.min(r*.3,1)),i-.2,.04,.04,1.4),s("tile",o(i/2),c(Math.min(r*.15,.5)),i-.24,Math.min(r*.28,.9),.04,.03)),a==="foyer"&&(s("wood",o(i-.28),c(r*.45),.3,Math.min(1.1,r*.35),.04,.85),s("rug",o(i*.42),c(r-.6),Math.min(.8,i-.4),.5,.04,.015)),a==="store")for(let d of[.2,.75,1.3])s("wood2",o(i/2),c(r-.3),i-.3,.4,d,.05);a==="pray"&&s("sofa",o(i/2),c(r/2),.7,1.15,.04,.02)}function pd(s,t){let e=new ln(s);for(let[n,i]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])e.box("crane",n,0,i,.12,t,.12);for(let n=0;n<t;n+=1.6)for(let i of[-.5,.5])e.box("crane",0,n,i,1,.07,.07),e.box("crane",i,n,0,.07,.07,1);return e.box("crane",5.5,t,0,17,.5,.5),e.box("conc",-3,t-.9,0,1.6,1.3,1.1),e.box("crane",0,t,0,1.1,2.6,1.1),e.box("black",10.5,t-7,0,.04,7,.04),e.box("conc",10.5,t-7.6,0,1.1,.6,1.1),e.build()}function md(s,t,e,n){let[i,...r]=t.split(";"),[a,o]=i.split(",").map(Number),c=Math.sqrt(e/(a*o)),u=new ln(s);for(let l of r){let[d,h,f,m]=l.split(",").map(Number),g=(d+f/2-a/2)*c,p=(h+m/2-o/2)*c;u.box("part",g,0,p,f*c,n,m*c),u.box("cap",g,n,p,f*c+.01,.04,m*c+.01)}return{g:u.build(),w:a*c,h:o*c}}var Ai=1190,Fn=842,Bi=940,ki=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),oe=s=>Math.round(s*10)/10,$e=s=>{let t=Math.round(s/Sn*12);return`${Math.floor(t/12)}'-${t%12}"`},gt={ink:"#16211c",wall:"#22302a",thin:"#5d6b64",dim:"#8a3b12",fur:"#7d8a83",glass:"#2b7a9b",green:"#005f2e",grid:"#b0482f"},qn=class{constructor(){this.o=[]}fit(t,e,n,i,r=70,a=70,o=Bi-140,c=Fn-150){let u=Math.min(o/(n-t),c/(i-e));return this.k=u,this.ox=r+(o-u*(n-t))/2-t*u,this.oy=a+(c-u*(i-e))/2-e*u,this}x(t){return oe(this.ox+t*this.k)}y(t){return oe(this.oy+t*this.k)}raw(t){return this.o.push(t),this}rect(t,e,n,i,r=""){let a=this.x(Math.min(t,n)),o=this.y(Math.min(e,i));return this.raw(`<rect x="${a}" y="${o}" width="${oe(Math.abs(n-t)*this.k)}" height="${oe(Math.abs(i-e)*this.k)}" ${r}/>`)}line(t,e,n,i,r=`stroke="${gt.thin}"`){return this.raw(`<path d="M${this.x(t)} ${this.y(e)}L${this.x(n)} ${this.y(i)}" ${r}/>`)}circ(t,e,n,i){return this.raw(`<circle cx="${this.x(t)}" cy="${this.y(e)}" r="${n}" ${i}/>`)}text(t,e,n,i=14,r="",a=0,o=0){return this.raw(`<text x="${oe(this.x(t)+a)}" y="${oe(this.y(e)+o)}" font-size="${i}" ${r}>${ki(n)}</text>`)}dim(t,e,n,i,r,a=13,o){let c=Math.abs(n-t)<1e-6,u=this.x(t)+(c?r:0),l=this.y(e)+(c?0:r),d=this.x(n)+(c?r:0),h=this.y(i)+(c?0:r),f=Math.hypot(d-u,h-l);if(f<8)return this;let m=`stroke="${gt.dim}" stroke-width=".8"`,g=o||$e(Math.hypot(n-t,i-e)),p=(u+d)/2,_=(l+h)/2,S=f<g.length*a*.5?Math.max(9,f/(g.length*.52)):a;return this.raw(`<path d="M${oe(u)} ${oe(l)}L${oe(d)} ${oe(h)}${c?`M${this.x(t)+Math.sign(r)*5} ${l}H${oe(u+Math.sign(r)*5)}M${this.x(t)+Math.sign(r)*5} ${h}H${oe(u+Math.sign(r)*5)}`:`M${u} ${this.y(e)+Math.sign(r)*5}V${oe(l+Math.sign(r)*5)}M${d} ${this.y(e)+Math.sign(r)*5}V${oe(l+Math.sign(r)*5)}`}M${oe(u-4)} ${oe(l+4)}l8 -8M${oe(d-4)} ${oe(h+4)}l8 -8" ${m} fill="none"/>`),this.raw(`<text x="${oe(p)}" y="${oe(_-5)}" font-size="${oe(S)}" fill="${gt.dim}" paint-order="stroke" stroke="#fff" stroke-width="3" ${c?`transform="rotate(-90 ${oe(p)} ${oe(_)})"`:""}>${g}</text>`)}end(){return this.o.join("")}},gd=s=>({bed:"#fff",quilt:"#dfe9ee",sofa:"#dbe7e2",cloth:"#efe7d8",rug:"none",white:"#fff",counter:"#e3e7e5",wood:"#efe4d6",wood2:"#f3eadf",steel:"#e8ecec",silver:"#eef0f0",black:"#c9cfcc",leaf2:"#d5e6cd",lamp:"none",pane:"none",tile:"none"})[s]||"#fff";function Oc(s,t="bn"){let e=t==="en",n=(y,k)=>e?k:y,i=sr(s),r=n(s.nameBn,s.nameEn||s.nameBn)||n("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),a=n(s.areaBn,s.areaEn||s.areaBn)||"",o=wi(i),c=rr(i),u=nl(i,s),l=y=>n(...ir[y.t]),d=i.W/2,h=i.D/2,f='text-anchor="middle" font-weight="600"',m='text-anchor="middle"',g=y=>e?String(y):String(y).replace(/\d/g,k=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF"[k]),p=`fill="${gt.thin}" text-anchor="middle"`,_=y=>(k,K)=>[y.x+k,y.back?y.z+K:y.z-K],S=`stroke="${gt.ink}" stroke-width="1" fill="none"`,C=s.ground==="shop",b=Math.min(4,+s.lifts||(i.floors>5?1:0)),E={},T=(y,k)=>{let K=i.rooms.filter(X=>X.t===y.t);return l(y)+(K.length>1?" "+g(K.indexOf(y)+1):"")};function x(y,k,K={}){let X=_(k),O=(M,v,P,J,$)=>{let[lt,ct]=X(M,v),[et,j]=X(M+P,v+J);return y.rect(lt,ct,et,j,$)},ht=M=>M.out?.25:.127;if(K.furn){let M=(v,P,J,$,lt,ct,et)=>{ct>1.2||$<.06||lt<.06||v==="rug"||O(P-$/2,J-lt/2,$,lt,`fill="${gd(v)}" stroke="${gt.fur}" stroke-width=".7"`)};for(let v of i.rooms)rl(M,v)}for(let M of o)O(M.x+.25,-1.25,M.w-.5,1.25,`fill="#f4f7f5" stroke="${gt.ink}" stroke-width="1"`),O(M.x+.33,-1.17,M.w-.66,1.17,`fill="none" stroke="${gt.thin}" stroke-width=".6"`);let{lines:ot,doors:ut}=ns(i,k);for(let M of ot){let v=ht(M),P=($,lt)=>{lt-$>.01&&(M.ax==="u"?O($,M.at-v/2,lt-$,v,`fill="${K.light?"#9aa6a0":gt.wall}"`):O(M.at-v/2,$,v,lt-$,`fill="${K.light?"#9aa6a0":gt.wall}"`))},J=M.a-(M.ax==="u",0);for(let $ of[...M.holes].sort((lt,ct)=>lt.a-ct.a))if(P(J,$.a),J=$.b,$.k==="win")for(let lt of[-v/2,0,v/2]){let[ct,et]=M.ax==="u"?X($.a,M.at+lt):X(M.at+lt,$.a),[j,ft]=M.ax==="u"?X($.b,M.at+lt):X(M.at+lt,$.b);y.line(ct,et,j,ft,`stroke="${gt.glass}" stroke-width="1"`)}P(J,M.b)}for(let M of ut){if(M.k==="open")continue;let v=M.b-M.a,P=M.r,J=M.ax==="u"?P.y+P.h/2:P.x+P.w/2,$=Math.sign(J-M.at)||1,lt=M.ax==="u"?X(M.a,M.at):X(M.at,M.a),ct=M.ax==="u"?X(M.a,M.at+$*v):X(M.at+$*v,M.a),et=M.ax==="u"?X(M.b,M.at):X(M.at,M.b),j=(ct[0]-lt[0])*(et[1]-lt[1])-(ct[1]-lt[1])*(et[0]-lt[0])>0?1:0;y.raw(`<path d="M${y.x(lt[0])} ${y.y(lt[1])}L${y.x(ct[0])} ${y.y(ct[1])}A${oe(v*y.k)} ${oe(v*y.k)} 0 0 ${j} ${y.x(et[0])} ${y.y(et[1])}" fill="none" stroke="${gt.ink}" stroke-width="1"/>`)}if(K.names)for(let M of i.rooms){let[v,P]=X(M.x+M.w/2,M.y+M.h/2),J=M.w*y.k,$=M.h*y.k,lt=K.names===2?T(M):l(M),ct=Math.max(8.5,Math.min(K.names===2?17:13,J/(lt.length*.52+1),$/3)),et=`${$e(M.w-.13)} x ${$e(M.h-.13)}`,j=$>ct*2.6&&J>34,ft='paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"';J<16||(y.text(v,P,lt,oe(ct),`${f} ${ft}`,0,j?-1:ct*.35),j&&J>58&&y.text(v,P,et,oe(Math.max(8,Math.min(ct*.86,J/9.2))),`${m} fill="${gt.dim}" ${ft}`,0,ct*1.02))}return{P:X,lines:ot,doors:ut,q:O}}function w(y,k=1){let K=b,X=i.cz,O=i.st,ht=1.9*K+3.1,ot=-ht/2;y.rect(-d,X-O/2,d,X+O/2,'fill="#f6f8f6" stroke="none"');for(let M=0;M<K;M++){let v=ot+.95+M*1.9;y.rect(v-.9,X-O/2,v+.9,X+O*.16,`fill="#fff" stroke="${gt.wall}" stroke-width="3"`),y.line(v-.8,X-O/2+.1,v+.8,X+O*.1),y.line(v+.8,X-O/2+.1,v-.8,X+O*.1),y.text(v,X-O*.15,n("\u09B2\u09BF\u09AB\u099F","Lift"),11,`${f} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,4)}let ut=ot+1.9*K+.15;y.rect(ut,X-O*.47,ut+2.6,X+O*.37,`fill="#fff" stroke="${gt.wall}" stroke-width="1.5"`);for(let M=1;M<10;M++)y.line(ut+M*.26,X-O*.47,ut+M*.26,X+O*.37);y.line(ut,X-O*.05,ut+2.6,X-O*.05,`stroke="${gt.ink}" stroke-width="2"`),k&&y.text(ut+1.3,X,n("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Stairs"),11,`${f} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,13);for(let M of[-1,1])y.rect(M*d-.125,X-O/2,M*d+.125,X+O/2,`fill="${gt.wall}"`),y.rect(M*d-.13,X-.6,M*d+.13,X+.6,`fill="#fff" stroke="${gt.glass}"`);i.r===1&&y.rect(-d,X-O/2-.125,d,X-O/2+.125,`fill="${gt.wall}"`)}let N=(y,k=.36,K=`fill="${gt.ink}"`)=>{for(let X of c.P)y.rect(X.x-k/2,X.z-k/2,X.x+k/2,X.z+k/2,K)},I={s:180,n:0,e:90,w:270,se:135,sw:225}[s.face],z=(y,k)=>I===void 0?"":`<g transform="translate(${y} ${k}) rotate(${(180-I+360)%360})"><circle r="21" fill="#fff" stroke="${gt.ink}"/><path d="M0 -19L7 11L0 6L-7 11Z" fill="${gt.ink}"/></g><text x="${y}" y="${k+40}" font-size="13" ${m}>${n("\u0989\u09A4\u09CD\u09A4\u09B0","North")} </text>`,q=y=>{let k=y.k*Sn*10,K=70,X=Fn-34;return`<path d="M${K} ${X}h${oe(k)}m0 -5v10M${K} ${X-5}v10M${oe(K+k/2)} ${X-3}v6" stroke="${gt.ink}" fill="none"/><text x="${oe(K+k+10)}" y="${X+5}" font-size="13">${n("\u09E7\u09E6 \u09AB\u09C1\u099F","10 ft")}</text>`},B=[],V=(y,k,K,X,O=[],ht={})=>{let ot=214,ut=0,M=O.filter(Boolean).map(v=>{if(typeof v=="string"){ut&&(ot+=12),ut=0;let P=[],J="";for(let lt of v.split(" "))(J+lt).length>30&&(P.push(J.trim()),J=""),J+=lt+" ";P.push(J.trim());let $=P.map(lt=>`<text x="962" y="${ot+=19}" font-size="13.5" fill="#33413a">${ki(lt)}</text>`).join("");return ot+=8,$}return ut=1,ot+=23,`<text x="962" y="${ot}" font-size="14">${ki(v[0])}</text><text x="1166" y="${ot}" font-size="14" font-weight="600" text-anchor="end">${ki(v[1])}</text><path d="M962 ${ot+6}H1166" stroke="#d5ddd8"/>`}).join("");B.push({id:y,no:k,title:K,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Ai} ${Fn}" font-family="Anek,sans-serif" fill="${gt.ink}" role="img" aria-label="${ki(K+", "+r)}"><rect width="${Ai}" height="${Fn}" fill="#fff"/><path d="M14 14H${Ai-14}V${Fn-14}H14ZM${Bi} 14V${Fn-14}" fill="none" stroke="${gt.ink}" stroke-width="1.6"/><g>${X.end()}</g>${ht.noBar?"":q(X)}${ht.north?z(Bi-48,52):""}<rect x="${Bi}" y="14" width="${Ai-Bi-14}" height="74" fill="${gt.green}"/><text x="962" y="46" font-size="20" font-weight="600" fill="#fff">VPD Properties</text><text x="962" y="70" font-size="14" fill="#dcefdf">&amp; Development</text><text x="962" y="118" font-size="${Math.min(23,340/r.length)}" font-weight="600">${ki(r)}</text><text x="962" y="140" font-size="14.5" fill="#33413a">${ki(a)}</text><path d="M${Bi} 154H${Ai-14}M${Bi} 206H${Ai-14}M${Bi} ${Fn-118}H${Ai-14}M${Bi} ${Fn-62}H${Ai-14}" stroke="${gt.ink}"/><text x="962" y="187" font-size="${Math.min(20,330/K.length)}" font-weight="600">${ki(K)}</text>${M}${[n("\u09A7\u09BE\u09B0\u09A3\u09BE \u09A8\u0995\u09B6\u09BE, \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09AF\u09BC\u0964","Concept drawing, not for"),n("\u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u09AE\u09BE\u09AA, \u09B0\u09A1 \u0993 \u09AD\u09BF\u09A4 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8","construction. A licensed engineer"),n("\u09A8\u09BF\u09AC\u09A8\u09CD\u09A7\u09BF\u09A4 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u0993 \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF\u0964","and architect set the final design.")].map((v,P)=>`<text x="962" y="${Fn-97+P*16}" font-size="12.5" fill="#8a3b12">${v}</text>`).join("")}<text x="962" y="${Fn-30}" font-size="15">${n("\u09AA\u09BE\u09A4\u09BE","Sheet")}</text><text x="1166" y="${Fn-28}" font-size="24" font-weight="600" text-anchor="end">${k}</text></svg>`})},Y=i.F[0],it=Math.round(i.W*i.D/.092903),D=y=>g(Math.round(y).toLocaleString("en-IN"))+n(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft"),F=y=>(y.w-.13)*(y.h-.13)/.092903,G=i.pw/2,Z=i.pl/2,yt=Math.min(i.road,9);{let y=j=>j?Math.min(j,9):0,k=y(i.rd.f),K=y(i.rd.b),X=y(i.rd.l),O=y(i.rd.r),ht=.6,ot=-G-(X?X+ht+1:2),ut=G+(O?O+ht+1:2),M=-Z-(K?K+ht+1:1.5),v=Z+k+ht+1,P=new qn().fit(ot-.8,M-.4,ut+.6,v+.4),J=i.bz,$=`fill="#e9ecea" stroke="${gt.thin}"`,lt='stroke="#fff" stroke-width="2" stroke-dasharray="14 9"',ct=j=>g(Math.round(j/Sn))+n(" \u09AB\u09C1\u099F \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE"," ft road"),et=(j,ft)=>P.raw(`<text transform="translate(${P.x(j)+5} ${P.y(-Z*.35)}) rotate(-90)" font-size="15" ${f}>${ft}</text>`);X&&P.rect(-G-ht-X,M,-G-ht,Z+ht,$),O&&P.rect(G+ht,M,G+ht+O,Z+ht,$),K&&P.rect(ot,-Z-ht-K,ut,-Z-ht,$),P.rect(ot,Z+ht,ut,Z+ht+k,$),P.line(ot,Z+ht+k/2,ut,Z+ht+k/2,lt),K&&(P.line(ot,-Z-ht-K/2,ut,-Z-ht-K/2,lt),P.text(0,-Z-ht-K/2,ct(i.rd.b),15,f,0,6)),X&&et(-G-ht-X/2,ct(i.rd.l)),O&&et(G+ht+O/2,ct(i.rd.r)),P.text(0,Z+ht+k/2,s.road?ct(i.rd.f):n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),16,f,0,6),P.rect(-G,-Z,G,Z,`fill="#f1f5ec" stroke="${gt.ink}" stroke-width="2.4" stroke-dasharray="16 5 3 5"`),P.rect(-d,J-h,d,J+h,`fill="#d3ded7" stroke="${gt.ink}" stroke-width="2"`);for(let j of i.F)for(let ft of o){let Rt=j.back?-1:1;P.rect(j.x+ft.x+.25,J+j.z,j.x+ft.x+ft.w-.25,J+j.z+Rt*1.25,`fill="#e6eee9" stroke="${gt.ink}" stroke-width="1"`)}P.text(0,J,n(`\u09AD\u09AC\u09A8, \u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${g(i.floors)} \u09A4\u09B2\u09BE`,`Building, ground + ${i.floors}`),17,f,0,-4),P.text(0,J,`${$e(i.W)} x ${$e(i.D)}`,15,`${m} fill="${gt.dim}"`,0,18),P.dim(-G,Z,G,Z,14),P.dim(-G,-Z,-G,Z,X?14:-20),P.dim(-G,J,-d,J,0,12),P.dim(d,J,G,J,0,12),P.dim(0,-Z,0,J-h,0,12),P.dim(0,J+h,0,Z,0,12),V("site","A-1",n("\u099C\u09AE\u09BF\u09B0 \u09A8\u0995\u09B6\u09BE","Site plan"),P,[[n("\u099C\u09AE\u09BF","Land"),g(i.katha)+n(" \u0995\u09BE\u09A0\u09BE"," katha")],[n("\u099C\u09AE\u09BF\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Plot area"),D(i.w*i.l)],nr[s.face]&&[n("\u09AE\u09C1\u0996","Facing"),nr[s.face][e?1:0]],[n("\u09AD\u09AC\u09A8 \u099C\u09AE\u09BF\u09B0","Building covers"),g(i.cover)+"%"],[n("\u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Open space"),g(100-i.cover)+"%"],s.w&&s.l?"":n("\u099C\u09AE\u09BF\u09B0 \u099A\u0993\u09A1\u09BC\u09BE \u0993 \u09B2\u09AE\u09CD\u09AC\u09BE \u0986\u09A8\u09CD\u09A6\u09BE\u099C\u09C7 \u09A7\u09B0\u09BE\u0964","Plot width and depth are assumed."),n("\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u0995\u09A4 \u099B\u09BE\u09A1\u09BC\u09A4\u09C7 \u09B9\u09AC\u09C7 \u09A4\u09BE \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09A8\u09BF\u09AF\u09BC\u09AE\u09C7 \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Setbacks must be checked against RAJUK rules.")],{north:1})}{let y=i.bz,k=new qn().fit(-G-1,-Z-y-.6,G+1,Z-y+1.2),K=-Z-y,X=Z-y,O=Math.min(4.2,i.pw*.36),ht=G-O-.9;k.rect(-G,K,G,X,`fill="#f7faf6" stroke="${gt.wall}" stroke-width="4"`),k.rect(ht,X-.15,ht+O,X+.15,`fill="#fff" stroke="${gt.ink}"`),k.text(ht+O/2,X,n("\u0997\u09C7\u099F","Gate"),14,f,0,20),k.rect(-d,-h,d,h,`fill="#fff" stroke="${gt.thin}" stroke-dasharray="7 5"`),w(k);for(let ot of u)k.rect(ot.x-1.17,ot.z-2.35,ot.x+1.17,ot.z+2.35,`fill="none" stroke="${gt.thin}" stroke-width=".8"`),k.raw(`<rect x="${k.x(ot.x-.88)}" y="${k.y(ot.z-2.1)}" width="${oe(1.76*k.k)}" height="${oe(4.2*k.k)}" rx="${oe(.4*k.k)}" fill="#e7eef1" stroke="${gt.thin}"/><rect x="${k.x(ot.x-.7)}" y="${k.y(ot.z-1)}" width="${oe(1.4*k.k)}" height="${oe(1.9*k.k)}" rx="4" fill="#fff" stroke="${gt.thin}"/>`);if(C){let ot=ar(i),ut=(i.W-2.6)/ot,M=-d;for(let v=0;v<ot;v++)v===Math.floor(ot/2)&&(M+=2.6),k.rect(M,h-5,M+ut,h,`fill="#fdf5e6" stroke="${gt.wall}" stroke-width="3"`),k.text(M+ut/2,h-2.5,n("\u09A6\u09CB\u0995\u09BE\u09A8 ","Shop ")+g(v+1),13,f,0,0),k.text(M+ut/2,h-2.5,`${$e(ut)} x ${$e(5)}`,11,`${m} fill="${gt.dim}"`,0,17),M+=ut}k.text(0,C?h-2.5:h-1,n("\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"),14,f,0,5),k.rect(-G+.35,X-2.45,-G+1.85,X-.95,`fill="#fff" stroke="${gt.wall}" stroke-width="3"`),k.text(-G+1.1,X-1.7,n("\u0997\u09BE\u09B0\u09CD\u09A1","Guard"),11,f,0,4),N(k),k.dim(-d,-h,d,-h,-14),k.dim(-d,-h,-d,h,-12),V("ground","A-2",n("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Ground floor plan"),k,[[n("\u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking"),g(u.length)+n("\u099F\u09BF","")],C&&[n("\u09A6\u09CB\u0995\u09BE\u09A8","Shops"),g(ar(i))+n("\u099F\u09BF","")],[n("\u09B2\u09BF\u09AB\u099F","Lifts"),g(b)+n("\u099F\u09BF","")],n("\u0995\u09BE\u09B2\u09CB \u099A\u09BE\u09B0\u0995\u09CB\u09A8\u09BE \u09A6\u09BE\u0997\u0997\u09C1\u09B2\u09CB \u0995\u09B2\u09BE\u09AE\u0964","Black squares are columns."),n("\u0997\u09BE\u09A1\u09BC\u09BF \u0998\u09CB\u09B0\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","The architect must check turning space.")],{north:1})}{let y=new qn().fit(-d-1.2,-h-2.6,d+.6,h+2.6);w(y);for(let k of i.F)x(y,k,{names:1});N(y,.34);for(let k of i.F){let K=_(k),X=k.back?-1:1;for(let ut of i.rooms.filter(M=>M.r===0)){let[M,v]=K(ut.x,0);y.dim(M,v,M+ut.w,v,X*(1.25*y.k+13),12)}let O=i.rooms.find(ut=>ut.t==="dining"),[ht,ot]=K(O.x+O.w*.8,O.y+O.h*.5);if(k.L||!k.L&&!k.R)for(let ut of[i.rooms[0],O,i.rooms.find(M=>M.t==="kitchen")]);y.raw(`<circle cx="${y.x(ht)}" cy="${y.y(ot)}" r="14" fill="${gt.green}"/><text x="${y.x(ht)}" y="${y.y(ot)+6}" font-size="17" font-weight="600" fill="#fff" ${m}>${k.u}</text>`)}y.dim(-d,-h,-d,h,-26),y.dim(-d,h,d,h,1.25*y.k+36),V("floor","A-3",n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Typical floor plan"),y,[[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats per floor"),g(i.units)+n("\u099F\u09BF","")],[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),D(i.size)],[n("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Floor area"),D(it)],[n("\u098F\u0995\u0987 \u09B0\u0995\u09AE \u09A4\u09B2\u09BE","Same floors"),g(i.floors)+n("\u099F\u09BF","")],n("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AE\u09BE\u09AA\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF, \u09B2\u09BF\u09AB\u099F \u0993 \u0995\u09B0\u09BF\u09A1\u09B0\u09C7\u09B0 \u09AD\u09BE\u0997 \u09A7\u09B0\u09BE \u0986\u099B\u09C7\u0964","Flat size includes a share of stairs, lift and lobby.")],{north:1})}let Mt=y=>{let k=new qn().fit(-.9,-i.fd-.5,i.fw+.5,1.9),K={...Y,x:0,z:0,back:!1,L:!0},X=x(k,K,y);return{p:k,...X,f:K}};{let{p:y}=Mt({names:2});for(let k of i.rooms.filter(K=>K.r===0))y.dim(k.x,0,k.x+k.w,0,1.25*y.k+16,13);y.dim(0,0,i.fw,0,1.25*y.k+40,14),y.dim(0,-i.fd,0,0,-26,14);for(let k of o)y.text(k.x+k.w/2,.62,n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),14,f,0,5);V("flat","A-4",n("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE, \u09AE\u09BE\u09AA\u09B8\u09B9","Flat plan with sizes"),y,[...i.rooms.filter(k=>k.t!=="corr").map(k=>[T(k),D(F(k))]),[n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),g(o.length)+n("\u099F\u09BF","")]])}{let{p:y}=Mt({furn:1,names:0}),k='paint-order="stroke" stroke="#fff" stroke-width="4"';for(let K of i.rooms)K.w*y.k>60&&K.t!=="corr"&&y.text(K.x+K.w/2,-K.y,T(K),14,`${f} ${k}`,0,-10);for(let K of o)y.text(K.x+K.w/2,.62,n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),13,f,0,5);V("furn","A-5",n("\u0986\u09B8\u09AC\u09BE\u09AC\u09C7\u09B0 \u09B8\u09BE\u099C","Furniture layout"),y,[n("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u0998\u09B0\u09C7 \u0996\u09BE\u099F, \u0986\u09B2\u09AE\u09BE\u09B0\u09BF, \u09B8\u09CB\u09AB\u09BE, \u099F\u09C7\u09AC\u09BF\u09B2 \u0993 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0\u09C7\u09B0 \u09A4\u09BE\u0995 \u09AC\u09B8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB, \u09AF\u09C7\u09A8 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09CB\u099D\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","Beds, wardrobes, sofas, tables and kitchen counters are drawn so you can judge the space."),n("\u0986\u09B8\u09AC\u09BE\u09AC \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is not included in the price.")])}{let y=new qn().fit(-d-1.4,-h-1.2,d+.6,h+1.2),k=s.roof||"garden",K=i.cz+i.st/2,X=Math.min(6.4,i.W*.55),O=K+.5,ht=h-.5,ot=i.W-1.2,ut=ht-O;y.rect(-d,-h,d,h,`fill="#fff" stroke="${gt.wall}" stroke-width="5"`),y.rect(-X/2,i.cz-i.st/2+.15,X/2,K-.15,`fill="#e3e9e5" stroke="${gt.wall}" stroke-width="3"`),y.text(0,i.cz,n("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF\u0998\u09B0","Stairs"),12,f,0,-6);for(let P of[-1,1])y.circ(P*X*.34,i.cz,oe(.6*y.k),`fill="#fff" stroke="${gt.ink}"`);y.text(0,i.cz,n("\u099F\u09CD\u09AF\u09BE\u0982\u0995","Tanks"),11.5,m,0,12);let M=_s(i,s.roof),v={garden:"#dcebd3",pool:"#cfe8f0",hall:"#f7f1e4",seat:"#f0e2d2",bbq:"#f6e3d6",gym:"#e3e6e8",play:"#fbe6c9",pray:"#e2efe6",wash:"#f3f6f7",solar:"#d7e0ec"};for(let P of M.cells){let J=P.x-P.w/2,$=P.x+P.w/2,lt=P.z-P.d/2,ct=P.z+P.d/2,et=n(...Si[P.k]),j=Math.max(9,Math.min(16,P.w*y.k/(et.length*.5+1))),ft='paint-order="stroke" stroke="#fff" stroke-width="3.5"',Rt=`stroke="${gt.thin}" stroke-width=".7"`;if(y.rect(J,lt,$,ct,`fill="${v[P.k]}" stroke="${gt.ink}"`),P.k==="pool"){let U=Math.min(P.w-1.2,9.5),st=Math.min(P.d-1.1,5.2);y.rect(P.x-U/2,P.z-st/2,P.x+U/2,P.z+st/2,`fill="#8fc9dc" stroke="${gt.glass}" stroke-width="2.5"`)}if(P.k==="garden")for(let U=J+.45;U<$-.2;U+=.85)y.circ(U,ct-.3,oe(.28*y.k),'fill="#a9cf97" stroke="#6d9a58"');if(P.k==="seat"||P.k==="pray"||P.k==="gym")for(let U=J+.5;U<$;U+=.5)y.line(U,lt,U,ct,Rt);if(P.k==="solar")for(let U=lt+.3;U<ct-.9;U+=1.7)for(let st=J+.15;st<$-1.5;st+=1.8)y.rect(st,U,st+1.65,U+1.05,`fill="#8ea6c4" ${Rt}`);if(P.k==="wash")for(let U of[-.8,0,.8])Math.abs(U)<P.d/2-.2&&y.line(J+.2,P.z+U,$-.2,P.z+U,`${Rt} stroke-dasharray="5 3"`);P.k==="hall"&&y.rect(J+.1,lt+.1,$-.1,ct-.1,`fill="none" stroke="${gt.wall}" stroke-width="4"`),y.text(P.x,P.z,et,oe(j),`${f} ${ft}`,0,0),y.text(P.x,P.z,`${$e(P.w)} x ${$e(P.d)}`,oe(Math.max(8.5,j*.82)),`${m} fill="${gt.dim}" ${ft}`,0,j*1.05)}M.cells.length||y.text(0,(O+ht)/2,n("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),18,f),y.dim(-d,-h,d,-h,-14),y.dim(-d,-h,-d,h,-14),V("roof","A-6",n("\u099B\u09BE\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE","Roof plan"),y,[[n("\u099B\u09BE\u09A6\u09C7\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Roof area"),D(it)],...M.cells.map(P=>[n(...Si[P.k]),D(P.w*P.d/.092903)]),n("\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u0993 \u09AC\u09C3\u09B7\u09CD\u099F\u09BF\u09B0 \u09AA\u09BE\u09A8\u09BF\u09B0 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B0\u09BE\u0996\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Leave room for solar panels and rainwater pipes.")],{north:1})}let mt=We(i,i.floors+1),tt=mt+4,[,_t,Et]=xs.col[s.col]||xs.col.white,Dt=(y,k)=>{let K=[[0,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...Array.from({length:i.floors},(X,O)=>[We(i,O+1),g(O+2)+n(" \u09A4\u09B2\u09BE","")]),[mt,n("\u099B\u09BE\u09A6","Roof")]];for(let[X,O]of K)y.raw(`<path d="M${y.x(k)} ${y.y(-X)}h-34" stroke="${gt.dim}" stroke-width=".8"/><path d="M${y.x(k)-34} ${y.y(-X)}l-5 -8h10z" fill="${gt.dim}"/>`),y.text(k,-X,(e&&O.match(/^\d+$/)?"L"+O:O)+"  +"+$e(X),12,`text-anchor="end" fill="${gt.dim}"`,-44,1)},At=(y,k,K)=>{y.rect(k-K/2,-mt-2.7,k+K/2,-mt,`fill="${_t}" stroke="${gt.ink}"`);for(let X of[-1,1])y.rect(k+X*K*.25-.7,-mt-4.1,k+X*K*.25+.7,-mt-2.7,`fill="#5c6663" stroke="${gt.ink}"`)},Yt=(y,k)=>y.raw(`<circle cx="${y.x(k)}" cy="${y.y(-1.58)}" r="${oe(.12*y.k)}" fill="${gt.thin}"/><path d="M${y.x(k)} ${y.y(-1.42)}V${y.y(-.75)}L${y.x(k-.16)} ${y.y(0)}M${y.x(k)} ${y.y(-.75)}L${y.x(k+.16)} ${y.y(0)}M${y.x(k-.25)} ${y.y(-1.05)}L${y.x(k)} ${y.y(-1.32)}L${y.x(k+.25)} ${y.y(-1.05)}" stroke="${gt.thin}" stroke-width="1.6" fill="none"/>`),pe=(y,k,K,X,O)=>{y.rect(k,-K-O,k+X,-K,`fill="#bcd6df" stroke="${gt.ink}" stroke-width=".9"`);let ht=Math.max(1,Math.round(X/.95));for(let ot=1;ot<ht;ot++)y.line(k+X*ot/ht,-K-O,k+X*ot/ht,-K,`stroke="${gt.ink}" stroke-width=".7"`)};{let y=new qn().fit(-d-3.4,-tt-1,d+2.4,1.2);y.rect(-d-2,0,d+2.2,.25,`fill="${gt.thin}"`),y.rect(-d,-mt,d,-i.gh,`fill="${_t}" stroke="${gt.ink}" stroke-width="1.6"`);let k=ys(i).front;for(let K=1;K<=i.floors;K++){let X=We(i,K);for(let O of i.F.filter(ht=>!ht.back)){for(let ht of k)pe(y,O.x+ht.a,X+ht.lo,ht.b-ht.a,ht.hi-ht.lo);for(let ht of o)if(y.rect(O.x+ht.x+.25,-X-1.02,O.x+ht.x+ht.w-.25,-X-.04,s.rail==="wall"?`fill="${_t}" stroke="${gt.ink}"`:`fill="#dfeef2" fill-opacity=".75" stroke="${gt.ink}" stroke-width=".8"`),s.rail==="steel")for(let ot=.4;ot<ht.w-.3;ot+=.2)y.line(O.x+ht.x+ot,-X-1,O.x+ht.x+ot,-X-.04)}y.rect(-d-.1,-X-.02,d+.1,-X+.2,`fill="#f3efe6" stroke="${gt.ink}" stroke-width=".8"`)}for(let K of c.P.filter(X=>X.z>h-.5))y.rect(K.x-.18,-i.gh,K.x+.18,0,`fill="#c9ceca" stroke="${gt.ink}"`);if(C){let K=ar(i),X=(i.W-2.6)/K,O=-d;for(let ht=0;ht<K;ht++)ht===Math.floor(K/2)&&(O+=2.6),y.rect(O+.15,-2.75,O+X-.15,0,`fill="#fdf0d6" stroke="${gt.ink}"`),y.rect(O+.1,-3.3,O+X-.1,-2.75,`fill="${gt.green}" stroke="${gt.ink}"`),O+=X}else y.rect(-1.6,-2.6,1.6,0,`fill="#eadfd2" stroke="${gt.ink}"`);y.rect(-d,-mt-1,d,-mt,`fill="${_t}" stroke="${gt.ink}" stroke-width="1.4"`),At(y,0,Math.min(6.4,i.W*.55)),y.text(0,-i.gh-.1,r,Math.min(17,5.5*y.k/r.length*1.6),`${f} fill="${gt.green}" paint-order="stroke" stroke="#fff" stroke-width="4"`,0,6),Yt(y,d+1.2),Yt(y,-d-.9),Dt(y,-d-.3),y.dim(-d,.25,d,.25,14),y.dim(d,-mt,d,0,30,14),V("front","A-7",n("\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Front elevation"),y,[[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),$e(mt)],[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE","Each floor"),$e(i.fh)],[n("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),$e(i.gh)],[n("\u09B0\u0982","Colour"),n(xs.col[s.col||"white"][0],{white:"White",brick:"Brick red",wood:"Wood brown",grey:"Grey",green:"Green"}[s.col||"white"]||"")],n("\u09AE\u09BE\u09AA \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B8\u09AE\u09BE\u09A8 \u0989\u099A\u09CD\u099A\u09A4\u09BE \u09A5\u09C7\u0995\u09C7 \u09A7\u09B0\u09BE\u0964","Heights are measured from road level.")])}let Wt=[];for(let y of i.F.filter(k=>k.L))for(let k of ys(i).L)Wt.push([y.back?y.z+k.a:y.z-k.b,k.b-k.a,k.lo,k.hi-k.lo]);{let y=new qn().fit(-h-4,-tt-1,h+3,1.2);y.rect(-h-2.4,0,h+2.4,.25,`fill="${gt.thin}"`),y.rect(-h,-mt,h,-i.gh,`fill="${_t}" stroke="${gt.ink}" stroke-width="1.6"`),y.rect(i.cz-i.st/2,-mt,i.cz+i.st/2,-i.gh,`fill="${s.col&&s.col!=="white"?Et:"#8d9390"}" stroke="${gt.ink}"`);for(let k=1;k<=i.floors;k++){let K=We(i,k);for(let[X,O,ht,ot]of Wt)pe(y,X,K+ht,O,ot);pe(y,i.cz-.6,K+.5,1.2,1.9),y.rect(h,-K-1.02,h+1.25,-K+.16,`fill="#dfeef2" stroke="${gt.ink}" stroke-width=".8"`),i.r===2&&y.rect(-h-1.25,-K-1.02,-h,-K+.16,`fill="#dfeef2" stroke="${gt.ink}" stroke-width=".8"`),y.rect(-h-.1,-K-.02,h+.1,-K+.2,`fill="#f3efe6" stroke="${gt.ink}" stroke-width=".8"`)}for(let k of[...new Set(c.P.filter(K=>K.x<-d+.5).map(K=>K.z))])y.rect(k-.18,-i.gh,k+.18,0,`fill="#c9ceca" stroke="${gt.ink}"`);y.rect(-h,-mt-1,h,-mt,`fill="${_t}" stroke="${gt.ink}" stroke-width="1.4"`),At(y,i.cz,i.st),Yt(y,h+1.8),Dt(y,-h-1.5),y.dim(-h,.25,h,.25,14),y.text(h,0,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995","Road side"),13,f,30,36),V("side","A-8",n("\u09AA\u09BE\u09B6\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Side elevation"),y,[[n("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09B2\u09AE\u09CD\u09AC\u09BE","Building depth"),$e(i.D)],[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),$e(mt)],n("\u0997\u09BE\u09A2\u09BC \u0985\u0982\u09B6\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF \u0993 \u09B2\u09BF\u09AB\u099F\u0964","The darker strip holds the stairs and lift.")])}{let y=s.base==="1"?3.3:1.1,k=new qn().fit(-h-4,-tt-.6,h+5.6,9.5);k.rect(-h-3,0,h+5.4,9.2,'fill="#efe4d2"'),k.rect(-h-3,4.5,h+5.4,9.2,'fill="#e6d3b3"'),k.text(h+3.2,2.4,n("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay"),13,m),k.text(h+3.2,7,n("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF","Dense sand"),13,m),k.line(-h-3,0,h+5.4,0,`stroke="${gt.ink}" stroke-width="2"`);let K=[...new Set(c.P.filter(X=>X.x<-d+.5).map(X=>X.z))];for(let X of K){k.rect(X-.85,y,X+.85,y+.7,`fill="#a3a9a5" stroke="${gt.ink}"`);for(let O of[-.42,.42])k.rect(X+O-.25,y+.7,X+O+.25,9,`fill="#c4c9c6" stroke="${gt.ink}" stroke-width=".8"`);k.rect(X-.18,0,X+.18,y,`fill="#a3a9a5" stroke="${gt.ink}"`),k.rect(X-.15,-mt,X+.15,0,`fill="#d8dcd9" stroke="${gt.thin}" stroke-width=".7"`)}k.rect(-h,.1,h,.55,`fill="#a3a9a5" stroke="${gt.ink}"`),s.base==="1"&&k.rect(-h,.55,h,y,`fill="#fff" stroke="${gt.wall}" stroke-width="4"`);for(let X=1;X<=i.floors+1;X++){let O=We(i,X);if(k.rect(-h,-O,h,-O+.16,`fill="${gt.wall}"`),X<=i.floors){k.rect(h,-O,h+1.25,-O+.16,`fill="${gt.wall}"`),k.line(h+1.22,-O-1,h+1.22,-O,`stroke="${gt.ink}" stroke-width="1.6"`),i.r===2&&(k.rect(-h-1.25,-O,-h,-O+.16,`fill="${gt.wall}"`),k.line(-h-1.22,-O-1,-h-1.22,-O,`stroke="${gt.ink}" stroke-width="1.6"`));for(let ht of i.F.filter((ot,ut,M)=>M.findIndex(v=>v.back===ot.back)===ut))for(let ot of[0,...new Set(i.rooms.filter(ut=>ut.x<.1).map(ut=>ut.y+ut.h))]){let ut=ht.back?ht.z+ot:ht.z-ot;k.rect(ut-.07,-O-i.fh+.16,ut+.07,-O,`fill="#fff" stroke="${gt.ink}" stroke-width=".8"`)}}}for(let X=0;X<=i.floors;X++){let O=We(i,X),ht=X?i.fh:i.gh,ot=i.cz-i.st*.42,ut=i.st*.84,M=`M${k.x(ot)} ${k.y(-O)}`;for(let v=1;v<=8;v++)M+=`V${k.y(-O-ht/2*v/8)}H${k.x(ot+ut*v/8)}`;for(let v=1;v<=8;v++)M+=`V${k.y(-O-ht/2-ht/2*v/8)}H${k.x(ot+ut-ut*v/8)}`;k.raw(`<path d="${M}" fill="none" stroke="${gt.ink}" stroke-width="1"/>`)}k.rect(-h,-mt-1,-h+.16,-mt,`fill="${gt.wall}"`),k.rect(h-.16,-mt-1,h,-mt,`fill="${gt.wall}"`),k.rect(i.cz-i.st/2,-mt-2.7,i.cz+i.st/2,-mt,`fill="none" stroke="${gt.wall}" stroke-width="3"`),Dt(k,-h-1.5),Yt(k,h-1.4),k.dim(h,-mt,h,0,1.25*k.k+22),V("section","A-9",n("\u0995\u09BE\u099F\u09BE \u09A6\u09C3\u09B6\u09CD\u09AF","Section"),k,[[n("\u09A4\u09B2\u09BE\u09B0 \u0989\u099A\u09CD\u099A\u09A4\u09BE","Floor height"),$e(i.fh)],[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),$e(mt)],s.base==="1"&&[n("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),n("\u0986\u099B\u09C7","Yes")],n("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09A0\u09BF\u0995 \u09B9\u09AC\u09C7\u0964","Pile depth is set after the soil test.")])}let Zt=y=>{c.X.filter((k,K,X)=>!K||k-X[K-1]>.7).forEach((k,K)=>{y.line(k,-h-.8,k,h+.8,`stroke="${gt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),y.raw(`<circle cx="${y.x(k)}" cy="${y.y(-h-.8)-15}" r="14" fill="#fff" stroke="${gt.grid}"/>`),y.text(k,-h-.8,String(K+1),14,f,0,-10)}),c.Z.filter((k,K,X)=>!K||k-X[K-1]>.7).forEach((k,K,X)=>{y.line(-d-.8,k,d+.8,k,`stroke="${gt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),y.raw(`<circle cx="${y.x(-d-.8)-15}" cy="${y.y(k)}" r="14" fill="#fff" stroke="${gt.grid}"/>`),y.text(-d-.8,k,String.fromCharCode(65+K),14,f,-15,5),K&&y.dim(d+.8,X[K-1],d+.8,k,18,12)})},ge=()=>new qn().fit(-d-2,-h-2,d+2.2,h+1.2),ne=(y,k,K)=>{for(let[X,O]of[["x","z"],["z","x"]])for(let ht of c[X==="x"?"X":"Z"]){let ot=c.P.filter(ut=>ut[X]===ht).map(ut=>ut[O]).sort((ut,M)=>ut-M);for(let ut=1;ut<ot.length;ut++)ot[ut]-ot[ut-1]<9.5&&(X==="x"?y.rect(ht-k/2,ot[ut-1],ht+k/2,ot[ut],K):y.rect(ot[ut-1],ht-k/2,ot[ut],ht+k/2,K))}};{let y=ge();y.rect(-d,-h,d,h,`fill="#fafbfa" stroke="${gt.thin}"`);for(let k of i.F)x(y,k,{light:1});ne(y,.26,`fill="#cfe0d6" fill-opacity=".85" stroke="${gt.green}" stroke-width=".8"`),N(y,.42),Zt(y),V("cols","S-1",n("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE","Columns and beams"),y,[[n("\u0995\u09B2\u09BE\u09AE","Columns"),g(c.P.length)+n("\u099F\u09BF","")],n("\u0995\u09B2\u09BE\u09AE\u0997\u09C1\u09B2\u09CB \u0998\u09B0\u09C7\u09B0 \u0995\u09CB\u09A8\u09BE\u09AF\u09BC \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0, \u0998\u09B0\u09C7\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u0995\u09CB\u09A8\u09CB\u099F\u09BF \u09A8\u09C7\u0987\u0964","Columns sit inside wall corners, none stands in the middle of a room."),n("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE\u09C7\u09B0 \u09AE\u09BE\u09AA \u098F\u09AC\u0982 \u09B0\u09A1\u09C7\u09B0 \u09B9\u09BF\u09B8\u09BE\u09AC \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8, \u098F\u0996\u09BE\u09A8\u09C7 \u09B6\u09C1\u09A7\u09C1 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE\u09A8\u0964","Only positions are shown. The engineer sets column, beam and steel sizes.")])}{let y=ge();y.rect(-d,-h,d,h,`fill="#f7f1e6" stroke="${gt.thin}"`),ne(y,.3,`fill="#d9dedb" stroke="${gt.ink}" stroke-width=".8"`);for(let k of c.P){y.rect(k.x-.85,k.z-.55,k.x+.85,k.z+.55,`fill="#eef1ef" stroke="${gt.ink}" stroke-width="1.4"`);for(let K of[-.42,.42])y.circ(k.x+K,k.z,oe(.27*y.k),`fill="#fff" stroke="${gt.ink}" stroke-dasharray="4 2"`)}N(y,.36),Zt(y),V("found","S-2",n("\u09AD\u09BF\u09A4 \u0993 \u09AA\u09BE\u0987\u09B2","Foundation and piles"),y,[[n("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps"),g(c.P.length)+n("\u099F\u09BF","")],[n("\u09AA\u09BE\u0987\u09B2","Piles"),g(c.P.length*2)+n("\u099F\u09BF (\u09A7\u09BE\u09B0\u09A3\u09BE)"," (idea)")],n("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u09B8\u0982\u0996\u09CD\u09AF\u09BE, \u09AC\u09CD\u09AF\u09BE\u09B8 \u0993 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets pile number, diameter and depth after the soil test.")])}let Ce=(y,k)=>k.map(([K,X],O)=>{let ht=500+O*30;return`<g transform="translate(975 ${ht-5})">${K}</g><text x="998" y="${ht}" font-size="13.5">${X}</text>`}).join(""),ve='<circle r="7" fill="#fff" stroke="#b26a00" stroke-width="1.5"/><path d="M-5 -5L5 5M5 -5L-5 5" stroke="#b26a00"/>',ke='<circle r="3" fill="#2b5878"/><path d="M0 0L12 -5M0 0L-2 13M0 0L-10 -8" stroke="#2b5878" stroke-width="2.4" stroke-linecap="round"/>',re='<path d="M-7 0A7 7 0 0 1 7 0Z" fill="#fff" stroke="#8a1f1f" stroke-width="1.5"/><path d="M0 -7V-11" stroke="#8a1f1f" stroke-width="1.5"/>',ze='<circle r="4.5" fill="#005f2e"/><path d="M3 -3L10 -10" stroke="#005f2e" stroke-width="1.8"/>',we='<rect x="-11" y="-5" width="22" height="10" fill="#dceaf2" stroke="#2b5878"/>',De='<rect x="-7" y="-7" width="14" height="14" fill="#fff" stroke="#5d6b64"/><path d="M-5 0H5M0 -5V5" stroke="#5d6b64"/>',Me=(y,k,K,X,O=0,ht=0)=>y.raw(`<g transform="translate(${oe(y.x(k)+O)} ${oe(y.y(K)+ht)})">${X}</g>`);{let{p:y,doors:k}=Mt({light:1}),K={l:0,f:0,s:0,a:0};for(let O of i.rooms){let ht=O.x+O.w/2,ot=-(O.y+O.h/2);if(/bed|master|living|dining/.test(O.t)){Me(y,ht,ot,ke),K.f++;for(let M of[-.28,.28])Me(y,ht+O.w*M,ot,ve),K.l++;for(let M of[.12,.88])Me(y,O.x+O.w*M,-(O.y+(O.r===0?.32:O.h-.32)),re),K.s++;/bed|master/.test(O.t)&&(Me(y,O.x+O.w-.75,-(O.y+(O.r?O.h-.45:.5)),we,0,O.r?14:-8),K.a++),y.text(ht,ot,T(O),13,`${p}`,0,O.h*y.k*.28)}else if(Me(y,ht,ot,ve),K.l++,/bath|kitchen/.test(O.t)&&Me(y,O.x+.3,-(O.y+O.h-.3),De),O.t==="kitchen")for(let M of[.4,.8])Me(y,O.x+O.w*M,-(O.y+O.h-.7),re),K.s++}for(let O of k)if(O.k!=="open"){let ht=O.r,ot=O.ax==="u"?Math.sign(ht.y+ht.h/2-O.at):Math.sign(ht.x+ht.w/2-O.at);O.ax==="u"?Me(y,O.b+.22,-(O.at+ot*.22),ze):Me(y,O.at+ot*.22,-(O.b+.22),ze)}let X=i.rooms.find(O=>O.t==="foyer");X&&Me(y,X.x+X.w-.2,-(X.y+X.h*.5),'<rect x="-7" y="-11" width="14" height="22" fill="#8a1f1f"/>'),y.raw(Ce(y,[[ve,n("\u09AC\u09BE\u09A4\u09BF","Light")],[ke,n("\u09AA\u09BE\u0996\u09BE","Fan")],[re,n("\u09B8\u0995\u09C7\u099F","Socket")],[ze,n("\u09B8\u09C1\u0987\u099A","Switch")],[we,n("\u098F\u09B8\u09BF","AC")],[De,n("\u098F\u0997\u099C\u09B8\u09CD\u099F \u09AA\u09BE\u0996\u09BE","Exhaust fan")],['<rect x="-6" y="-9" width="12" height="18" fill="#8a1f1f"/>',n("\u09A1\u09BF\u09AC\u09BF \u09AC\u0995\u09CD\u09B8","Board")]])),V("elec","E-1",n("\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09A4\u09C7\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","Electrical points"),y,[[n("\u09AC\u09BE\u09A4\u09BF","Lights"),g(K.l)],[n("\u09AA\u09BE\u0996\u09BE","Fans"),g(K.f)],[n("\u09B8\u0995\u09C7\u099F","Sockets"),g(K.s)],[n("\u098F\u09B8\u09BF\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","AC points"),g(K.a)],n("\u09B2\u09CB\u09A1 \u0993 \u09A4\u09BE\u09B0\u09C7\u09B0 \u09AE\u09BE\u09AA \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","An electrical engineer sets loads and cables.")])}{let{p:y}=Mt({light:1}),k=i.rooms.filter(ot=>/bath|kitchen/.test(ot.t)),K='stroke="#1f78a4" stroke-width="2.6" fill="none"',X='stroke="#7a4a21" stroke-width="3" fill="none" stroke-dasharray="9 5"';for(let ot of k)rl((ut,M,v,P,J,$)=>{$<1.2&&P>.06&&J>.06&&ut!=="tile"&&y.rect(M-P/2,-v-J/2,M+P/2,-v+J/2,`fill="${gd(ut)}" stroke="${gt.thin}" stroke-width=".8"`)},ot);let O=i.fw*.5,ht=-i.fd;y.rect(O-.35,ht-.3,O+.35,ht+.12,`fill="#cfe4ef" stroke="${gt.ink}"`),y.text(O,ht,n("\u0989\u09AA\u09B0\u09C7-\u09A8\u09BF\u099A\u09C7 \u09AA\u09BE\u0987\u09AA","Riser"),12,f,0,-14);for(let ot of k){let ut=ot.x+ot.w/2,M=-(ot.y+ot.h-.22);y.raw(`<path d="M${y.x(O)} ${y.y(ht+.2)}H${y.x(ut)}V${y.y(M)}" ${K}/>`),y.raw(`<path d="M${y.x(ut)+7} ${y.y(M)+6}V${y.y(ht+.34)}H${y.x(O)}" ${X}/>`),y.circ(ut,M,4.5,'fill="#1f78a4"'),y.text(ut,-(ot.y+.3),T(ot),13,`${f} paint-order="stroke" stroke="#fff" stroke-width="4"`,0,-2)}y.raw(Ce(y,[['<path d="M-10 0H12" stroke="#1f78a4" stroke-width="3"/>',n("\u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Water supply")],['<path d="M-10 0H12" stroke="#7a4a21" stroke-width="3" stroke-dasharray="7 4"/>',n("\u09AE\u09AF\u09BC\u09B2\u09BE \u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Waste line")],['<circle r="4.5" fill="#1f78a4"/>',n("\u09B8\u0982\u09AF\u09CB\u0997","Connection")]])),V("water","P-1",n("\u09AA\u09BE\u09A8\u09BF \u0993 \u09AA\u09AF\u09BC\u09CB\u09A8\u09BF\u09B7\u09CD\u0995\u09BE\u09B6\u09A8","Water and drainage"),y,[[n("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),g(k.length-1)+n("\u099F\u09BF","")],n("\u09B2\u09BE\u0987\u09A8\u09C7\u09B0 \u09AA\u09A5 \u09A7\u09BE\u09B0\u09A3\u09BE \u09AE\u09BE\u09A4\u09CD\u09B0\u0964 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u09AE\u09BE\u09AA, \u09A2\u09BE\u09B2 \u0993 \u09B8\u09C7\u09AA\u099F\u09BF\u0995 \u099F\u09CD\u09AF\u09BE\u0982\u0995 \u09AA\u09CD\u09B2\u09BE\u09AE\u09CD\u09AC\u09BF\u0982 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","Routes are only an idea. A plumbing engineer sets pipe sizes, slopes and the septic tank.")])}{let y=new qn().fit(0,0,100,100),k=ns(i,Y).doors,K=ys(i),X=[...K.front,...Y.L?K.L:[],...Y.R?K.R:[]],O=(M,v,P,J,$,lt)=>{let ct=`<text x="${M}" y="${v}" font-size="18" font-weight="600">${J}</text>`;v+=14;let et=P/$.length,j=(ft,Rt,U)=>ft.map((st,pt)=>`<text x="${oe(pt?M+et*pt+et-8:M+8)}" y="${Rt}" font-size="14.5" ${pt?'text-anchor="end"':""} ${U?'font-weight="600"':""}>${ki(st)}</text>`).join("");ct+=`<rect x="${M}" y="${v}" width="${P}" height="28" fill="#e3ece6"/>`+j($,v+19,1),lt.forEach((ft,Rt)=>{let U=v+28+Rt*27;ct+=`<path d="M${M} ${U+27}h${P}" stroke="#d5ddd8"/>`+j(ft,U+18)}),y.raw(ct)},ht=(M,v)=>Object.values(M.reduce((P,J)=>{let $=v(J);return(P[$.join()]||=[...$,0])[$.length]++,P},{})),ot=n("\u099F\u09BF","");O(50,60,420,n("\u098F\u0995\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u0998\u09B0","Rooms in one flat"),[n("\u0998\u09B0","Room"),n("\u09AE\u09BE\u09AA","Size"),n("\u0986\u09AF\u09BC\u09A4\u09A8","Area")],i.rooms.map(M=>[T(M),`${$e(M.w-.13)} x ${$e(M.h-.13)}`,D(F(M))])),O(500,60,410,n("\u09A6\u09B0\u099C\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Doors in one flat"),[n("\u09A7\u09B0\u09A8","Type"),n("\u09AE\u09BE\u09AA","Size"),n("\u0995\u09AF\u09BC\u099F\u09BF","Count")],ht(k.filter(M=>M.k!=="open"),M=>[M.k==="main"?n("\u09AE\u09C2\u09B2 \u09A6\u09B0\u099C\u09BE","Main door"):M.r.t==="bath"?n("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathroom"):n("\u0998\u09B0","Room"),`${$e(M.b-M.a)} x 7'-0"`]).map(M=>[M[0],M[1],g(M[2])+ot])),O(500,250,410,n("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Windows in one flat"),[n("\u09A7\u09B0\u09A8","Type"),n("\u09AE\u09BE\u09AA","Size"),n("\u0995\u09AF\u09BC\u099F\u09BF","Count")],ht(X,M=>[M.bal?n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE\u09B0 \u09A6\u09B0\u099C\u09BE","Balcony door"):n("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Window"),`${$e(M.b-M.a)} x ${$e(M.hi-M.lo)}`]).slice(0,8).map(M=>[M[0],M[1],g(M[2])+ot]));let ut=it*(i.floors+1);O(500,545,410,n("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Whole building"),[n("\u09AC\u09BF\u09B7\u09AF\u09BC","Item"),n("\u09AA\u09B0\u09BF\u09AE\u09BE\u09A3","Amount")],[[n("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Total flats"),g(i.floors*i.units)+ot],[n("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u099B\u09BE\u09A6","One floor slab"),D(it)],[n("\u09B8\u09AC \u09A4\u09B2\u09BE \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7","All floors"),D(ut)],[n("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4","Floor to land ratio"),g((ut/(i.w*i.l)).toFixed(2))],[n("\u099C\u09AE\u09BF\u09B0 \u0989\u09AA\u09B0 \u09AD\u09AC\u09A8","Land covered"),g(i.cover)+"%"]]),V("list","A-10",n("\u09AE\u09BE\u09AA \u0993 \u09B8\u0982\u0996\u09CD\u09AF\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE","Schedules"),y,[n("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4 (FAR) \u098F\u09AC\u0982 \u099C\u09AE\u09BF \u09A2\u09BE\u0995\u09BE\u09B0 \u09B9\u09BE\u09B0 \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09B8\u09C0\u09AE\u09BE\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE, \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09AC\u09C7\u09A8\u0964","The architect must check the floor area ratio and land coverage against RAJUK limits.")],{noBar:1})}let Ge=["site","ground","floor","flat","furn","front","side","section","roof","cols","found","elec","water","list"];return B.sort((y,k)=>Ge.indexOf(y.id)-Ge.indexOf(k.id))}function _d(s,t,e){let n="http://www.w3.org/2000/svg",i=(c,u)=>{let l=document.createElementNS(n,c);for(let d in u)l.setAttribute(d,u[d]);return l},r=i("svg",{viewBox:`-.35 ${t.back?-1.5:-.35} ${s.fw+.7} ${s.fd+1.85}`}),a=i("g",t.back?{}:{transform:`translate(0 ${s.fd}) scale(1 -1)`});r.append(a),s.rooms.forEach((c,u)=>{let l=i("rect",{x:c.x,y:c.y,width:c.w,height:c.h,fill:"#f4f7f5",class:"r"});l.addEventListener("click",()=>e(u)),a.append(l)}),wi(s).forEach((c,u)=>{let l=i("rect",{x:c.x+.25,y:-1.25,width:c.w-.5,height:1.25,fill:"#cfe3d6",class:"r"});l.addEventListener("click",()=>e("b"+u)),a.append(l)});for(let c of ns(s,t).lines){let u=c.a,l=(d,h,f)=>h-d>.02&&a.append(i("path",{d:c.ax==="u"?`M${d} ${c.at}H${h}`:`M${c.at} ${d}V${h}`,stroke:f?"#7fb3c8":"#22302a","stroke-width":c.out?.22:.15}));for(let d of[...c.holes].sort((h,f)=>h.a-f.a))l(u,d.a),d.k==="win"&&l(d.a,d.b,1),u=d.b;l(u,c.b)}let o=i("g",{});return o.append(i("path",{d:"M0 0L-1.1 -2.1A2.4 2.4 0 0 1 1.1 -2.1Z",fill:"#e79f38","fill-opacity":.45}),i("circle",{r:.36,fill:"#c2410c",stroke:"#fff","stroke-width":.12})),r.append(o),{svg:r,set:(c,u,l)=>o.setAttribute("transform",`translate(${c.toFixed(2)} ${(t.back?u:s.fd-u).toFixed(2)}) rotate(${l.toFixed(1)})`)}}var xd,_x=async s=>{let t=new Uint8Array(await(await fetch(s)).arrayBuffer()),e="";for(let n=0;n<t.length;n+=8192)e+=String.fromCharCode(...t.subarray(n,n+8192));return btoa(e)};async function al(s,t=2380){xd||=_x("/f/anek.woff2").then(o=>`<style>@font-face{font-family:Anek;src:url(data:font/woff2;base64,${o});font-weight:100 800}</style>`).catch(()=>"");let e=s.replace("viewBox",`width="${t}" height="${Math.round(t*Fn/Ai)}" viewBox`).replace(/(<svg[^>]*>)/,"$1"+await xd),n=URL.createObjectURL(new Blob([e],{type:"image/svg+xml"})),i=new Image;i.src=n,await i.decode(),await new Promise(o=>setTimeout(o,120));let r=document.createElement("canvas");r.width=t,r.height=Math.round(t*Fn/Ai);let a=r.getContext("2d");return a.fillStyle="#fff",a.fillRect(0,0,r.width,r.height),a.drawImage(i,0,0),URL.revokeObjectURL(n),r}async function Bc(s){let t=new TextEncoder,e=[],n=[],i=0,r=l=>{let d=typeof l=="string"?t.encode(l):l;e.push(d),i+=d.length},a=(l,d)=>{n[l]=i,r(`${l} 0 obj
${d}
endobj
`)};r(`%PDF-1.4
`);let o=s.map((l,d)=>3+d*3);a(1,"<</Type/Catalog/Pages 2 0 R>>"),a(2,`<</Type/Pages/Count ${s.length}/Kids[${o.map(l=>l+" 0 R").join(" ")}]>>`);for(let l=0;l<s.length;l++){let d=await al(s[l].svg,2e3),h=new Uint8Array(await(await new Promise(g=>d.toBlob(g,"image/jpeg",.9))).arrayBuffer()),f=o[l],m="q 1190.55 0 0 841.89 0 0 cm /I Do Q";a(f,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 1190.55 841.89]/Resources<</XObject<</I ${f+1} 0 R>>>>/Contents ${f+2} 0 R>>`),n[f+1]=i,r(`${f+1} 0 obj
<</Type/XObject/Subtype/Image/Width ${d.width}/Height ${d.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${h.length}>>
stream
`),r(h),r(`
endstream
endobj
`),a(f+2,`<</Length ${m.length}>>
stream
${m}
endstream`)}let c=i,u=3+s.length*3;return r(`xref
0 ${u}
0000000000 65535 f 
`+Array.from({length:u-1},(l,d)=>String(n[d+1]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer<</Size ${u}/Root 1 0 R>>
startxref
${c}
%%EOF`),new Blob(e,{type:"application/pdf"})}var kc=`.t3w{--k:#0f2530;position:relative;display:grid;grid-template-columns:minmax(330px,400px) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;height:min(86svh,860px);min-height:560px;background:#0f2530;color:#fff;font:400 18px/1.5 Anek,sans-serif;text-align:left;overflow:hidden}
.t3w *{box-sizing:border-box}
.t3v{grid-area:1/2;position:relative;min-width:0;min-height:0;overflow:hidden;background:#cfdde2}.t3v canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.t3v canvas:active{cursor:grabbing}.full .t3v canvas{touch-action:none}
.t3l span{position:absolute;left:0;top:0;padding:3px 9px 1px;border-radius:3px;background:#0f2530e6;color:#fff;font-size:16px;line-height:1.4;white-space:nowrap;pointer-events:none;transition:opacity .2s;will-change:transform}.t3l .hi{background:#fff;color:#10231a;font-weight:600}
.t3c{grid-area:1/1;display:flex;flex-direction:column;min-height:0;padding:26px 28px 20px}
.t3c strong{font-weight:600;color:#f4b860;font-size:18px;margin-bottom:12px}.t3s h3{font:400 32px/1.28 Tiro,serif;margin:0;color:#fff}.t3s p{margin:10px 0 0;color:#dce7ea}
.t3b{flex:1;min-height:0;overflow-y:auto;margin-top:18px;overscroll-behavior:auto}.t3b>*{margin:0 0 14px!important}
.t3w dl,.t3w ul{margin:0}.t3b dl div{display:flex;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:1px solid #ffffff2b}.t3b dt i,.t3k i{display:inline-block;width:14px;height:14px;border-radius:2px;margin-right:8px;vertical-align:-1px}.t3b dd{margin:0;font-weight:600;text-align:right}
.t3b ul{list-style:none;padding:0;display:grid;gap:4px}.t3b a{color:#f4b860}.t3e{color:#b9cbd1;font-size:16px}.t3k{display:flex;flex-wrap:wrap;gap:4px 18px}
.t3r{display:grid;gap:2px}.t3d{font-size:20px;font-weight:600;color:#f4b860}.t3w .t3r input{box-shadow:none!important;border:0!important;background:none!important;padding:0!important;grid-column:auto;-webkit-appearance:none;appearance:none;width:100%;height:44px;margin:0;padding:0;border:0;background:none;cursor:pointer;--p:50%}
.t3r input::-webkit-slider-runnable-track{height:6px;border-radius:3px;background:linear-gradient(90deg,#f4b860 var(--p),#ffffff40 var(--p))}.t3r input::-moz-range-track{height:6px;border-radius:3px;background:linear-gradient(90deg,#f4b860 var(--p),#ffffff40 var(--p))}.t3r input::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;margin-top:-11px;border-radius:50%;background:#f4b860;border:4px solid #0f2530;box-shadow:0 0 0 2px #f4b860}.t3r input::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#f4b860;border:4px solid #0f2530;box-shadow:0 0 0 2px #f4b860}
.t3i{display:flex;gap:8px;overflow-x:auto}.t3i button{flex:none;padding:0;border:0;border-radius:3px;overflow:hidden;cursor:zoom-in;background:none}.t3i img{width:128px;height:88px;object-fit:cover;display:block}
.t3w button{font-family:Anek,sans-serif}.t3g{display:flex;gap:10px;margin-top:14px}.t3a{min-height:50px;padding:10px 18px;border:0;border-radius:4px;font-size:17px;font-weight:600;line-height:1.25;cursor:pointer;color:#fff;background:#ffffff1f}.t3a:disabled{opacity:.35;cursor:default}.t3a.p{background:#f4b860;color:#2a1a02;flex:1}.t3h{display:grid;gap:8px}
.t3n{grid-area:2/1/3/3;display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;background:#0b1c25;padding:0 10px}.t3n::-webkit-scrollbar{display:none}.t3n button{flex:none;min-height:54px;padding:10px 16px 8px;border:0;border-top:3px solid transparent;background:none;color:#c6d6da;font-size:17px;cursor:pointer;white-space:nowrap}.t3n button[aria-selected=true]{color:#fff;font-weight:600;border-color:#f4b860}.t3n button:hover{color:#fff}
.t3t{position:absolute;top:14px;right:14px;display:flex;gap:8px;z-index:2}.t3t button{min-height:44px;padding:8px 15px;border:0;border-radius:4px;background:#0f2530e0;color:#fff;font-size:16px;font-weight:600;cursor:pointer}
.t3w :focus-visible{outline:3px solid #e79f38;outline-offset:2px}.t3w.full{position:fixed;inset:0;z-index:99;height:100dvh;max-height:none;min-height:0}.t3lock{overflow:hidden}
.t3x{margin:auto;border:0;padding:0;background:none;max-width:94vw;color:#fff}.t3x[open]{display:grid;gap:10px}.t3x::backdrop{background:#0b1c25e8}.t3x img{max-width:94vw;max-height:78dvh;object-fit:contain;margin:auto;display:block}
@media(max-width:820px){.t3w{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto auto;height:calc(100svh - 76px);max-height:900px;min-height:560px;font-size:17px}.t3v{grid-area:1/1}.t3n{grid-area:2/1}.t3c{grid-area:3/1;padding:14px 18px 12px;height:278px}.t3c strong{position:absolute;left:14px;top:14px;margin:0;z-index:2;max-width:38vw;padding:9px 12px 6px;border-radius:4px;background:#0f2530e0;font-size:16px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.t3s h3{font-size:24px}.t3s p{margin-top:2px;font-size:16px;line-height:1.4}.t3b{margin-top:8px}.t3b>*{margin-bottom:8px!important}.t3b dl div{padding:5px 0}.t3g{margin-top:8px}.t3a{min-height:46px;padding:8px 16px}.t3n button{min-height:48px;padding:8px 13px 6px;font-size:16px}.t3i img{width:96px;height:66px}.t3l span{font-size:14px;padding:2px 7px 0}.t3t{top:14px;right:14px;gap:6px}.t3t button{padding:8px 11px;font-size:15px}}
@media(max-width:820px) and (orientation:landscape){.t3w.full{grid-template-columns:300px minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}.t3w.full .t3v{grid-area:1/2}.t3w.full .t3c{grid-area:1/1;height:auto}.t3w.full .t3n{grid-area:2/1/3/3}}
.t3w.cmp{height:auto;min-height:0;grid-template-columns:minmax(0,1fr);grid-template-rows:min(56svh,440px) auto auto}.t3w.cmp .t3v{grid-area:1/1}.t3w.cmp .t3n{grid-area:2/1}.t3w.cmp .t3c{grid-area:3/1;height:250px;padding:14px 18px 12px}.t3w.cmp.full{height:100dvh;grid-template-rows:minmax(0,1fr) auto auto}
.t3m{position:absolute;left:14px;bottom:14px;width:min(170px,30%);padding:7px;border-radius:6px;background:#fffffff0;z-index:2}.t3m[hidden]{display:none}.t3m svg{display:block;width:100%;height:auto;max-height:210px}.t3m .r{cursor:pointer}.t3m .r:hover{fill:#f6d9a6}
.t3q{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px}.t3q button{min-height:42px;padding:7px 13px 5px;border:1px solid #ffffff4d;border-radius:4px;background:none;color:#fff;font-size:16px;cursor:pointer}.t3q button[aria-pressed=true]{background:#f4b860;border-color:#f4b860;color:#2a1a02;font-weight:600}
.n3g{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:22px 18px;font-family:Anek,sans-serif}.n3g button{display:grid;gap:9px;align-content:start;padding:0;border:0;background:none;text-align:left;cursor:zoom-in;font:600 17px/1.35 Anek,sans-serif;color:inherit;min-width:0}.n3g svg,.n3g img{display:block;width:100%;aspect-ratio:1190/842;object-fit:contain;background:#fff;box-shadow:0 0 0 1px #0f253026}.n3g button:hover svg,.n3g button:hover img{box-shadow:0 0 0 2px #005f2e}.n3b{margin-top:24px}.n3p{min-height:52px;padding:12px 22px;border:0;border-radius:4px;background:#005f2e;color:#fff;font:600 18px/1.3 Anek,sans-serif;cursor:pointer}.n3p:disabled{opacity:.6}
.n3d{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#0f2530;color:#fff;font:400 17px/1.4 Anek,sans-serif}.n3d[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}.n3d header,.n3d footer{display:flex;gap:8px;align-items:center;padding:10px 14px}.n3d header b{flex:1;font-size:19px}.n3d footer{justify-content:center;flex-wrap:wrap}.n3d footer .p{flex:none}.n3z{overflow:auto;background:#c9d3ce;overscroll-behavior:contain;display:grid;align-items:safe center;justify-items:safe center}.n3z svg,.n3z img{display:block;max-width:none;height:auto;background:#fff}
.n3g :focus-visible,.n3p:focus-visible,.n3d :focus-visible{outline:3px solid #e79f38;outline-offset:2px}
@media(max-width:820px){.t3m{left:10px;bottom:10px;width:112px;padding:5px}.t3q button{min-height:40px;font-size:15px;padding:6px 11px 4px}.n3g{grid-template-columns:1fr 1fr;gap:16px 12px}.n3g button{font-size:15px}.n3d footer .t3a{padding:8px 13px;min-height:46px}}
`;function yd(s,t=.5){let n=300/Math.max(s.naturalWidth||s.width,s.naturalHeight||s.height),i=Math.round((s.naturalWidth||s.width)*n),r=Math.round((s.naturalHeight||s.height)*n),a=document.createElement("canvas");a.width=i,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0});o.fillStyle="#fff",o.fillRect(0,0,i,r),o.imageSmoothingQuality="high",o.drawImage(s,0,0,i,r);let c=o.getImageData(0,0,i,r).data,u=new Uint8Array(i*r),l=new Float64Array(256);for(let D=0;D<u.length;D++)u[D]=c[D*4]*.3+c[D*4+1]*.59+c[D*4+2]*.11,l[u[D]]++;let d=0;for(let D=0;D<256;D++)d+=D*l[D];let h=0,f=0,m=-1,g=128;for(let D=0;D<256;D++){if(f+=l[D],!f)continue;let F=u.length-f;if(!F)break;h+=D*l[D];let G=f*F*(h/f-(d-h)/F)**2;G>m&&(m=G,g=D)}g=Math.min(215,g*(.62+t*.8));let p=new Uint8Array(i*r);for(let D=0;D<p.length;D++)p[D]=u[D]<g?1:0;let _=Math.round(9+(1-t)*10),S=new Uint8Array(i*r),C=(D,F)=>D>=0&&F>=0&&D<i&&F<r&&p[F*i+D];for(let D=0;D<r;D++)for(let F=0;F<i;){if(!p[D*i+F]){F++;continue}let G=F;for(;G<i&&p[D*i+G];)G++;if(G-F>=_)for(let Z=F;Z<G;Z++)(C(Z,D-1)||C(Z,D+1))&&(S[D*i+Z]=1);F=G}for(let D=0;D<i;D++)for(let F=0;F<r;){if(!p[F*i+D]){F++;continue}let G=F;for(;G<r&&p[G*i+D];)G++;if(G-F>=_)for(let Z=F;Z<G;Z++)(C(D-1,Z)||C(D+1,Z))&&(S[Z*i+D]=1);F=G}let b=new Int32Array(i*r),E=[];for(let D=0;D<S.length;D++)if(S[D]&&!b[D]){let F=[D],G=E.length+1;b[D]=G;let Z=0,yt=i,Mt=r,mt=0,tt=0;for(;F.length;){let _t=F.pop(),Et=_t%i,Dt=(_t-Et)/i;Z++,yt=Math.min(yt,Et),mt=Math.max(mt,Et),Mt=Math.min(Mt,Dt),tt=Math.max(tt,Dt);for(let At=-2;At<=2;At++)for(let Yt=-2;Yt<=2;Yt++){let pe=Et+Yt,Wt=Dt+At,Zt=Wt*i+pe;pe>=0&&Wt>=0&&pe<i&&Wt<r&&S[Zt]&&!b[Zt]&&(b[Zt]=G,F.push(Zt))}}E.push({n:G,c:Z,a:yt,b:Mt,e:mt,f:tt})}if(!E.length)return null;E.sort((D,F)=>(F.e-F.a)*(F.f-F.b)-(D.e-D.a)*(D.f-D.b));let T=E[0],x=T.a,w=T.b,N=T.e+1,I=T.f+1,z=N-x,q=I-w;if(z<50||q<50)return null;let B=new Set(E.filter(D=>D.c>=16&&D.a>=x-2&&D.e<=N+2&&D.b>=w-2&&D.f<=I+2).map(D=>D.n)),V=0;for(let D=0;D<S.length;D++)S[D]&&!B.has(b[D])?S[D]=0:V+=S[D];let Y=V/(z*q);if(Y<.015||Y>.42)return null;let it=[];for(let D=w;D<I;D++)for(let F=x;F<N;F++){if(!S[D*i+F])continue;let G=1;for(;F+G<N&&S[D*i+F+G];)G++;let Z=1;for(;D+Z<I&&S[(D+Z)*i+F];)Z++;let yt=1,Mt=1;if(G>=Z)for(yt=G;D+Mt<I;Mt++){let mt=0;for(;mt<yt&&S[(D+Mt)*i+F+mt];)mt++;if(mt<yt)break}else for(Mt=Z;F+yt<N;yt++){let mt=0;for(;mt<Mt&&S[(D+mt)*i+F+yt];)mt++;if(mt<Mt)break}for(let mt=0;mt<Mt;mt++)for(let tt=0;tt<yt;tt++)S[(D+mt)*i+F+tt]=0;yt*Mt>=3&&it.push([F-x,D-w,yt,Mt])}return it.length<4?null:(it.sort((D,F)=>F[2]*F[3]-D[2]*D[3]),{walls:`${z},${q};`+it.slice(0,420).map(D=>D.join(",")).join(";"),crop:[x/i,w/r,z/i,q/r].map(D=>+D.toFixed(4)).join(","),n:it.length})}var vd=new Uint8Array(4097);for(let s=0;s<=4096;s++){let t=s/4096;vd[s]=Math.round(255*(t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055))}var zi=s=>vd[s<=0?0:s>=1?4096:s*4096|0],Cn=1024,ol=class{constructor(){this.soft=!0,this.domElement=document.createElement("canvas"),this.g=this.domElement.getContext("2d"),this.b=document.createElement("canvas"),this.bg=this.b.getContext("2d"),this.shadowMap={needsUpdate:!0},this.pr=1,this.w=this.h=1,this.sz=new Float32Array(Cn*Cn),this.vp=new me,this.sv=new me,this.hi=0,this.tx=new WeakMap}setPixelRatio(t){this.pr=t}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e;let n=Math.min(this.pr,1.25);this.domElement.width=Math.round(t*n),this.domElement.height=Math.round(e*n)}dispose(){clearTimeout(this.hi),this.dead=1}forceContextLoss(){}render(t,e,n){clearTimeout(this.hi);let i=performance.now(),r=this.domElement.width,a=this.domElement.height,o=n?Math.min(1,Math.sqrt(11e5/(r*a))):Math.min(1,Math.sqrt((this.last>90?6e4:13e4)/(r*a)));this.draw(t,e,Math.max(8,Math.round(r*o)),Math.max(8,Math.round(a*o)),n),n||(this.last=performance.now()-i,this.hi=setTimeout(()=>this.dead||this.render(t,e,1),140)),this.g.imageSmoothingQuality="high",this.g.drawImage(this.b,0,0,r,a)}tex(t){let e=t.map,n=e?.image;if(!n||!(n.width||n.naturalWidth))return null;let i=e.version,r=this.tx.get(e);if(r&&r.v===i)return r;let a=Math.min(1024,n.naturalWidth||n.width),o=Math.round(a*(n.naturalHeight||n.height)/(n.naturalWidth||n.width)),c=document.createElement("canvas");c.width=a,c.height=o;let u=c.getContext("2d",{willReadFrequently:!0});u.drawImage(n,0,0,a,o);let l={v:i,w:a,h:o,d:u.getImageData(0,0,a,o).data,rx:e.repeat.x,ry:e.repeat.y,ox:e.offset.x,oy:e.offset.y};return this.tx.set(e,l),l}draw(t,e,n,i,r){(this.W!==n||this.H!==i)&&(this.W=this.b.width=n,this.H=this.b.height=i,this.z=new Float32Array(n*i),this.im=this.bg.createImageData(n,i),this.px=new Uint32Array(this.im.data.buffer)),t.updateMatrixWorld(),e.updateMatrixWorld(),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let{z:a,px:o}=this,c=t.userData,u=c.sun,l=new rt().subVectors(u.position,u.target.position).normalize(),d=new Jt(c.top),h=new Jt(c.low),f=new rt(0,0,-1).applyQuaternion(e.quaternion),m=Math.asin(f.y),g=Math.tan(e.fov*Math.PI/360);for(let I=0;I<i;I++){let z=Math.sin(m+Math.atan((1-2*I/i)*g)),q=Math.pow(Math.min(1,Math.max(0,z*1.27)),.6),B=4278190080|zi(h.b+(d.b-h.b)*q)<<16|zi(h.g+(d.g-h.g)*q)<<8|zi(h.r+(d.r-h.r)*q);o.fill(B,I*n,I*n+n)}a.fill(0);let p=[],_=[];if(t.traverseVisible(I=>{I.isMesh&&I.material.side!==1&&(I.material.transparent?_:p).push(I)}),this.shadowMap.needsUpdate&&(r||!this.s1)){this.s1=1,this.shadowMap.needsUpdate=!1;let I=u.shadow.camera;I.position.copy(u.position),I.lookAt(u.target.position),I.updateMatrixWorld(),this.sv.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),this.sz.fill(-9);for(let z of p)z.castShadow&&this.shade(z)}let S=t.fog,C=c.hemi,b=C.color,E=C.groundColor,T=C.intensity*(c.night?.45:1)/Math.PI,x=u.intensity/Math.PI,w=c.night?.1:t.environmentIntensity*.5,N={L:l,hi:T,si:x,sk:b,gd:E,sc:u.color,env:w,top:d,low:h,F:S};for(let I of p)this.mesh(I,n,i,N,1,e);for(let I of _)this.mesh(I,n,i,N,I.material.opacity,e);this.bg.putImageData(this.im,0,0)}shade(t){let e=t.geometry.attributes.position,n=t.geometry.index.array,i=new me().multiplyMatrices(this.sv,t.matrixWorld).elements,r=e.count,a=e.array,o=new Float32Array(r),c=new Float32Array(r),u=new Float32Array(r),l=this.sz;for(let d=0;d<r;d++){let h=a[d*3],f=a[d*3+1],m=a[d*3+2];o[d]=(i[0]*h+i[4]*f+i[8]*m+i[12]+1)*Cn/2,c[d]=(i[1]*h+i[5]*f+i[9]*m+i[13]+1)*Cn/2,u[d]=-(i[2]*h+i[6]*f+i[10]*m+i[14])}for(let d=0;d<n.length;d+=3){let h=n[d],f=n[d+1],m=n[d+2],g=o[h],p=c[h],_=o[f],S=c[f],C=o[m],b=c[m],E=(_-g)*(b-p)-(C-g)*(S-p);if(E<=0)continue;let T=Math.max(0,Math.ceil(Math.min(g,_,C)-.5)),x=Math.min(Cn-1,Math.floor(Math.max(g,_,C)-.5)),w=Math.max(0,Math.ceil(Math.min(p,S,b)-.5)),N=Math.min(Cn-1,Math.floor(Math.max(p,S,b)-.5));for(let I=w;I<=N;I++)for(let z=T;z<=x;z++){let q=z+.5,B=I+.5,V=((_-q)*(b-B)-(C-q)*(S-B))/E,Y=((C-q)*(p-B)-(g-q)*(b-B))/E,it=1-V-Y;if(V<0||Y<0||it<0)continue;let D=V*u[h]+Y*u[f]+it*u[m],F=I*Cn+z;D>l[F]&&(l[F]=D)}}}mesh(t,e,n,i,r,a){let o=t.isInstancedMesh?t.count:1,c=new me,u=new me,l=new Jt;for(let d=0;d<o;d++)t.isInstancedMesh&&(t.getMatrixAt(d,c),u.multiplyMatrices(t.matrixWorld,c),t.getColorAt(d,l)),this.tri(t,t.isInstancedMesh?u:t.matrixWorld,t.isInstancedMesh?l:t.material.color,e,n,i,r,a)}tri(t,e,n,i,r,a,o,c){let u=t.geometry,l=u.attributes.position.array,d=u.attributes.normal.array,h=u.attributes.uv?.array,f=u.index.array,m=l.length/3,g=new me().multiplyMatrices(this.vp,e).elements,p=e.elements,_=new me().multiplyMatrices(this.sv,e).elements,S=t.material,C=S.isMeshBasicMaterial,b=this.tex(S),{z:E,px:T,sz:x}=this,{L:w,F:N}=a,I=S.emissive,z=S.emissiveIntensity||0,q=S.metalness||0,B=q>.6,V=this.vx?.length>=m*7?this.vx:this.vx=new Float32Array(m*7),Y=S.side===2,it=t.receiveShadow&&!C;for(let mt=0;mt<m;mt++){let tt=l[mt*3],_t=l[mt*3+1],Et=l[mt*3+2],Dt=mt*7;V[Dt]=g[0]*tt+g[4]*_t+g[8]*Et+g[12],V[Dt+1]=g[1]*tt+g[5]*_t+g[9]*Et+g[13],V[Dt+2]=g[3]*tt+g[7]*_t+g[11]*Et+g[15],V[Dt+3]=(_[0]*tt+_[4]*_t+_[8]*Et+_[12]+1)*Cn/2,V[Dt+4]=(_[1]*tt+_[5]*_t+_[9]*Et+_[13]+1)*Cn/2,V[Dt+5]=-(_[2]*tt+_[6]*_t+_[10]*Et+_[14])}let D=[],F=c.near,G=N.color.r,Z=N.color.g,yt=N.color.b,Mt=1/(N.far-N.near);for(let mt=0;mt<f.length;mt+=3){let tt=[f[mt],f[mt+1],f[mt+2]],_t=V[tt[0]*7+2],Et=V[tt[1]*7+2],Dt=V[tt[2]*7+2];if(_t<F&&Et<F&&Dt<F)continue;if(_t>=F&&Et>=F&&Dt>=F){let M=tt[0]*7,v=tt[1]*7,P=tt[2]*7,J=V[M]/_t,$=V[M+1]/_t,lt=V[v]/Et,ct=V[v+1]/Et,et=V[P]/Dt,j=V[P+1]/Dt;if(J>1&&lt>1&&et>1||J<-1&&lt<-1&&et<-1||$>1&&ct>1&&j>1||$<-1&&ct<-1&&j<-1||!Y&&(lt-J)*(j-$)-(et-J)*(ct-$)<=0)continue}D.length=0;let At=M=>{let v=M*7;return[V[v],V[v+1],V[v+2],V[v+3],V[v+4],V[v+5],b?h[M*2]:0,b?h[M*2+1]:0]},Yt=tt.map(At);for(let M=0;M<3;M++){let v=Yt[M],P=Yt[(M+1)%3];if(v[2]>=F&&D.push(v),v[2]>=F!=P[2]>=F){let J=(F-v[2])/(P[2]-v[2]);D.push(v.map(($,lt)=>$+(P[lt]-$)*J))}}let pe=tt[0]*3,Wt=tt[1]*3,Zt=tt[2]*3,ge=d[pe]+d[Wt]+d[Zt],ne=d[pe+1]+d[Wt+1]+d[Zt+1],Ce=d[pe+2]+d[Wt+2]+d[Zt+2],ve=p[0]*ge+p[4]*ne+p[8]*Ce,ke=p[1]*ge+p[5]*ne+p[9]*Ce,re=p[2]*ge+p[6]*ne+p[10]*Ce,ze=Math.hypot(ve,ke,re)||1;ve/=ze,ke/=ze,re/=ze;let we=Math.max(0,ve*w.x+ke*w.y+re*w.z),De=ke*.5+.5,Me=n.r,Ge=n.g,y=n.b,k,K,X,O=0,ht=0,ot=0;if(C)k=Me,K=Ge,X=y;else{let M=B?.55:1,v=a.env*(.55+.45*De),P=a.hi;k=Me*M*((a.gd.r+(a.sk.r-a.gd.r)*De)*P+v),K=Ge*M*((a.gd.g+(a.sk.g-a.gd.g)*De)*P+v),X=y*M*((a.gd.b+(a.sk.b-a.gd.b)*De)*P+v),B&&(k+=a.low.r*Me*.35,K+=a.low.g*Ge*.35,X+=a.low.b*y*.35);let J=a.si*we*M;O=Me*J*a.sc.r,ht=Ge*J*a.sc.g,ot=y*J*a.sc.b,z&&(k+=I.r*z,K+=I.g*z,X+=I.b*z)}let ut=.0016+.004*(1-we);for(let M=1;M+1<D.length;M++){let v=D[0],P=D[M],J=D[M+1],$=1/v[2],lt=(v[0]*$+1)*i/2,ct=(1-v[1]*$)*r/2,et=1/P[2],j=(P[0]*et+1)*i/2,ft=(1-P[1]*et)*r/2,Rt=1/J[2],U=(J[0]*Rt+1)*i/2,st=(1-J[1]*Rt)*r/2,pt=(j-lt)*(st-ct)-(U-lt)*(ft-ct);if(pt>0){if(!Y)continue;[P,J]=[J,P],[et,Rt]=[Rt,et],[j,U]=[U,j],[ft,st]=[st,ft],pt=-pt}if(pt>-.01)continue;let St=Math.max(0,Math.ceil(Math.min(ct,ft,st)-.5)),Lt=Math.min(r-1,Math.floor(Math.max(ct,ft,st)-.5)),Nt=Math.max(0,Math.ceil(Math.min(lt,j,U)-.5)),$t=Math.min(i-1,Math.floor(Math.max(lt,j,U)-.5)),dt=1/pt,ie=(ft-st)*dt,Gt=(st-ct)*dt;for(let Tt=St;Tt<=Lt;Tt++){let Qt=Tt+.5,Pe=Nt+.5,Je=((j-Pe)*(st-Qt)-(U-Pe)*(ft-Qt))*dt,Bn=((U-Pe)*(ct-Qt)-(lt-Pe)*(st-Qt))*dt,ae=Tt*i+Nt;for(let Vi=Nt;Vi<=$t;Vi++,ae++,Je+=ie,Bn+=Gt){let kn=1-Je-Bn;if(Je<0||Bn<0||kn<0)continue;let si=Je*$+Bn*et+kn*Rt;if(si<=E[ae])continue;let dn=1/si,vn=Je*$*dn,fn=Bn*et*dn,Yn=kn*Rt*dn,wn=k,In=K,zn=X;if(we>0&&!C){let Oe=1;if(it){let pn=vn*v[3]+fn*P[3]+Yn*J[3],te=vn*v[4]+fn*P[4]+Yn*J[4];if(pn>1&&te>1&&pn<Cn-2&&te<Cn-2){let Xe=vn*v[5]+fn*P[5]+Yn*J[5]+ut,Te=(te|0)*Cn+(pn|0);Oe=((Xe>=x[Te])+(Xe>=x[Te+1])+(Xe>=x[Te+Cn])+(Xe>=x[Te+Cn+1]))/4}}wn+=O*Oe,In+=ht*Oe,zn+=ot*Oe}if(b){let Oe=vn*v[6]+fn*P[6]+Yn*J[6],pn=vn*v[7]+fn*P[7]+Yn*J[7];Oe=Oe*b.rx+b.ox,pn=1-(pn*b.ry+b.oy);let te=(Math.min(b.h-1,Math.max(0,pn*b.h|0))*b.w+Math.min(b.w-1,Math.max(0,Oe*b.w|0)))*4,Xe=b.d,Te=qe=>(qe/=255,qe*qe*(.3+.7*qe)+qe*.02);wn*=Te(Xe[te]),In*=Te(Xe[te+1]),zn*=Te(Xe[te+2])}if(dn>N.near){let Oe=Math.min(1,(dn-N.near)*Mt);wn+=(G-wn)*Oe,In+=(Z-In)*Oe,zn+=(yt-zn)*Oe}if(o<1){let Oe=T[ae];T[ae]=4278190080|zi(zn)*o+(Oe>>16&255)*(1-o)<<16|zi(In)*o+(Oe>>8&255)*(1-o)<<8|zi(wn)*o+(Oe&255)*(1-o)}else E[ae]=si,T[ae]=4278190080|zi(zn)<<16|zi(In)<<8|zi(wn)}}}}}};var Md="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",cn=(s,t,e)=>Math.min(e,Math.max(t,s)),On=Math.PI/180,is=matchMedia("(prefers-reduced-motion:reduce)").matches,kt=(s,t={},...e)=>{let n=document.createElement(s);for(let i in t)t[i]!=null&&(i.startsWith("on")?n.addEventListener(i.slice(2),t[i]):i==="c"?n.className=t[i]:i in n&&i!=="list"?n[i]=t[i]:n.setAttribute(i,t[i]));return n.append(...e.flat(9).filter(i=>i!=null&&i!==!1&&i!=="")),n},vx=()=>{try{return!!document.createElement("canvas").getContext("2d")}catch{return!1}},Mx=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},bx=s=>{if(Mx())try{return new Qo(s)}catch{}return new ol};function Sx(s,t,e={}){let n=e.lang==="en",i=(R,L)=>n?L:R,r=R=>n?String(R):String(R).replace(/\d/g,L=>Md[L]),a=R=>r(Math.round(R).toLocaleString("en-IN")),o=R=>r(Math.round(R*100)/100),c=R=>i(a(R)+" \u099F\u09BE\u0995\u09BE","Tk "+a(R)),u=R=>R>=1e7?i(o(R/1e7)+" \u0995\u09CB\u099F\u09BF \u099F\u09BE\u0995\u09BE","Tk "+o(R/1e7)+" crore"):R>=1e5?i(o(R/1e5)+" \u09B2\u09BE\u0996 \u099F\u09BE\u0995\u09BE","Tk "+o(R/1e5)+" lakh"):c(R);document.getElementById("t3css")||document.head.append(kt("style",{id:"t3css",textContent:kc}));let l=sr(t),d=i(t.nameBn,t.nameEn||t.nameBn)||i("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),h=i(t.areaBn,t.areaEn||t.areaBn)||"",[,f,m]=xs.col[t.col]||xs.col.white,g=rd(f,t.col==="white"||!t.col?"#5b5f5d":m),p=innerWidth<820,_=bx({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.shot}),S=!!_.soft,C=_.domElement;_.setPixelRatio(Math.min(devicePixelRatio||1,p?1.75:2)),_.shadowMap.enabled=!0,_.shadowMap.type=us,_.shadowMap.autoUpdate=!1,_.toneMapping=zr;let b=new $s,E=new Mn(34,1,.3,400),T=new Fr("#dcebf5","#8c8468",1.1),x=new kr("#fff",3);b.fog=new vr("#dfe9ee",70,170),b.add(T,x,x.target),x.castShadow=!0,x.shadow.mapSize.set(p?1024:2048,p?1024:2048),x.shadow.bias=-6e-4,x.shadow.normalBias=.05,b.userData.sun=x,b.userData.hemi=T;let w=new hs(190,24,24),N=new Be(w,new Ni({vertexColors:!0,side:rn,fog:!1,toneMapped:!1,depthWrite:!1}));w.setAttribute("color",new An(new Float32Array(w.attributes.position.count*3),3)),b.add(N);let I=(R,L)=>{b.userData.top=R,b.userData.low=L;let W=w.attributes.position,vt=w.attributes.color,Ct=new Jt,Pt=new Jt(R),bt=new Jt(L);for(let Ot=0;Ot<W.count;Ot++)Ct.copy(bt).lerp(Pt,Math.pow(cn(W.getY(Ot)/150,0,1),.6)),vt.setXYZ(Ot,Ct.r,Ct.g,Ct.b);vt.needsUpdate=!0},z=S?{dispose(){}}:new Qs(_),q=(R,L,W)=>{if(S)return null;let vt=new $s,Ct=new hs(50,16,16),Pt=Ct.attributes.position,bt=new Float32Array(Pt.count*3),Ot=new Jt,de=new Jt(R),Kt=new Jt(L),qt=new Jt(W);for(let Se=0;Se<Pt.count;Se++){let Ue=Pt.getY(Se)/50;Ue>0?Ot.copy(Kt).lerp(de,Math.pow(Ue,.5)):Ot.copy(qt),bt.set([Ot.r,Ot.g,Ot.b],Se*3)}return Ct.setAttribute("color",new An(bt,3)),vt.add(new Be(Ct,new Ni({vertexColors:!0,side:rn}))),z.fromScene(vt,.02).texture},B=q("#8fb9dc","#f4f1e6","#8d8b7c"),V=q("#0b1a28","#33434d","#141d22"),Y={},it=(R,L)=>(Y[R]=L,b.add(L),L),D=it("b",new sn);D.position.z=l.bz;let F=od(g,l,t);for(let R in F)it(R,F[R]);let G=ld(g,l,t);D.add(G.pile,G.base);let Z=[],yt=[];for(let R=0;R<=l.floors+1;R++)Z[R]=cd(g,l,R),D.add(Z[R]);for(let R=1;R<=l.floors;R++)yt[R]=ud(g,l,t,R),D.add(yt[R]);let Mt=dd(g,l,t);D.add(Mt);let mt=fd(g,l,t),tt=We(l,l.floors+1);D.add(mt),mt.position.y=tt;let _t=tt+3,Et=pd(g,tt+11);Et.position.set(-l.W/2-1.6,0,-l.D/2+2),D.add(Et);let Dt=Math.min(l.floors,Math.max(1,Math.ceil(l.floors/2))),At=new sn,Yt=l.F.map(R=>{let L=sl(g,l,R,We(l,Dt),1.25);return At.add(L),L});{let R=new ln(g);Fc(R,l,We(l,Dt)+.01,1.25,t.lifts,1),At.add(R.build())}D.add(At);let pe=it("flat",new sn),Wt={...l.F[0],x:-l.fw/2,z:l.fd/2,back:!1},Zt=null;if(t.walls)try{Zt=md(g,t.walls,l.size*.85*Dc*(t.pf==="1"?l.units*1.12:1),1.5),pe.add(Zt.g)}catch{Zt=null}Zt||pe.add(sl(g,l,Wt,0,1.45));let ge=new Be(new Lr(60,48),new $n({color:"#dfe5dc",roughness:1}));ge.rotation.x=-Math.PI/2,ge.position.y=-.14,ge.receiveShadow=!0,pe.add(ge);let ne=(R,L)=>new Nr().load(R,W=>{W.colorSpace=un,W.anisotropy=4,L(W),zt(1)},void 0,()=>{}),Ce=R=>(t.imgs||[]).filter(L=>L.k===R),ve=Ce("plan")[0];if(Zt&&ve){let R=new $n({roughness:.7}),L=new Be(new xi(Zt.w,Zt.h),R);L.rotation.x=-Math.PI/2,L.position.y=.02,L.receiveShadow=!0,pe.add(L),ne(ve.src,W=>{let[,,vt]=(t.crop||"").split("|");if(R.map=W,t.crop){let[Ct,Pt,bt,Ot]=t.crop.split(",").map(Number);W.repeat.set(bt,Ot),W.offset.set(Ct,1-Pt-Ot)}R.needsUpdate=!0})}let ke=Ce("top")[0],re=null;ke&&(re=new Be(new xi(l.pw,l.pl),new $n({roughness:1})),re.rotation.x=-Math.PI/2,re.position.y=.05,re.receiveShadow=!0,re.visible=!1,b.add(re),ne(ke.src,R=>{let L=R.image.width/R.image.height,W=l.pw/l.pl;L>W?(R.repeat.set(W/L,1),R.offset.set((1-W/L)/2,0)):(R.repeat.set(1,L/W),R.offset.set(0,(1-L/W)/2)),re.material.map=R,re.material.needsUpdate=!0}));let ze=ad(d,h),we=Math.min(5.6,l.pw*.5),De=it("board",new sn);{let R=new ln(g);for(let W of[-1,1])R.box("wood",W*we*.42,0,0,.16,1.9,.16);De.add(R.build());let L=new Be(new xi(we,we*.3516),ze.m);L.position.set(0,1.5+we*.176,.1),De.add(L),De.position.set(-l.pw/2+we/2+.7,0,l.pl/2-1)}let Me=new Be(new xi(4.6,1.617),ze.m);Me.position.set(0,l.gh+.28,l.D/2+1.56),Me.scale.setScalar(.86),Mt.add(Me),document.fonts?.load?.("80px Tiro",d).then(()=>document.fonts.load("600 40px Anek",h)).then(()=>{ze.draw(),zt(1)}).catch(()=>{});let Ge=Object.fromEntries((t.flats||[]).map(R=>[R.floor+"|"+String(R.unit).toUpperCase(),R])),y=[];for(let R=1;R<=l.floors;R++)for(let L of l.F)y.push({k:R,f:L,r:Ge[R+1+"|"+L.u],n:`${R+1}${L.u}`});let k=(t.flats||[]).length>0,K={free:"#1f9d55",hold:"#e6a02d",sold:"#8d9699",pick:"#ffd45e"},X=new Er(new gi(1,1,1),new $n({transparent:!0,opacity:.8,roughness:.5,depthWrite:!1}),y.length),O=new me,ht=new Hn;X.frustumCulled=!1,y.forEach((R,L)=>{let W=R.f.back?1:-1;O.compose(new rt(R.f.x+l.fw/2+(R.f.R-R.f.L)*.07,We(l,R.k)+l.fh/2-.1,R.f.z+W*l.fd/2-W*.05),ht,new rt(l.fw-.12+(+R.f.L+ +R.f.R)*.14,l.fh-.32,l.fd-.1+.3)),X.setMatrixAt(L,O)}),D.add(X);let ot=-1,ut=()=>{y.forEach((R,L)=>X.setColorAt(L,new Jt(L===ot?K.pick:k?R.r?K[R.r.status]||K.free:"#cfd6d2":"#7fb893"))),X.instanceColor.needsUpdate=!0};ut();let M=it("cost",new sn),v=it("pay",new sn),P=t.cost?[[i("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u0993 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF","Land share and registration"),t.cost.land,"#b98a4a"],[i("\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3 \u0993 \u0985\u09A8\u09CD\u09AF\u09BE\u09A8\u09CD\u09AF","Construction and other"),t.cost.con,"#2f7a57"],[i("VPD-\u098F\u09B0 \u09B8\u09C7\u09AC\u09BE","VPD service"),t.cost.fee,"#f4b860"]].filter(R=>R[1]>0):[],J=P.reduce((R,L)=>R+L[1],0);M.position.z=l.bz;{let R=.3,L=tt-.3;for(let W of P){let vt=L*W[1]/J,Ct=new Be(new gi(l.W,Math.max(.2,vt-.25),l.D),new $n({color:W[2],roughness:.35}));Ct.position.y=W[3]=R+vt/2,Ct.castShadow=Ct.receiveShadow=!0,M.add(Ct),R+=vt}}let $=t.pay||[],lt=[];if($.length){let R=$.length,L=Math.min(1.5,30/R),W=Math.max(...$.map(vt=>vt.amount));$.forEach((vt,Ct)=>{let Pt=Math.max(.15,vt.amount/W*13),bt=new Be(new gi(L*.72,Pt,1.6),new $n({color:vt.i?"#2f7a57":"#f4b860",roughness:.45}));bt.position.set((Ct-(R-1)/2)*L,Pt/2,0),bt.castShadow=bt.receiveShadow=!0,v.add(bt),lt.push([bt.position.x,Pt,vt])})}let ct=it("dim",new sn);{let R=new ln(g),L=l.pw/2,W=l.pl/2;R.span("sign",-L,L,.16,.2,W+.35,W+.47);for(let vt of[-L,L])R.box("sign",vt,.16,W+.41,.1,.04,.9);R.span("sign",-L-.75,-L-.63,.16,.2,-W,W);for(let vt of[-W,W])R.box("sign",-L-.69,.16,vt,.9,.04,.1);ct.add(R.build(!1))}let et={s:180,n:0,e:90,w:270,se:135,sw:225}[t.face],j=R=>{let L=(R-(et??180))*On;return[-Math.sin(L),Math.cos(L)]},ft=j(0);if(et!==void 0){let R=new ln(g),L=Math.atan2(ft[0],ft[1]),W=l.pw/2+4.2+(l.rd.r?l.rd.r+1.6:0),vt=l.pl/2-1;R.cyl("white",W,.02,vt,1.9,.06,1.9,28),R.box("red",W+ft[0]*.55,.09,vt+ft[1]*.55,.34,.06,1.5,L),R.box("frame",W-ft[0]*.55,.09,vt-ft[1]*.55,.34,.06,1.5,L),ct.add(R.build(!1)),ct.n=[W+ft[0]*2.9,1,vt+ft[1]*2.9]}let Rt=id(l.floors),U=t.w&&t.l,st=R=>o(R)+i(" \u09AB\u09C1\u099F"," ft"),pt=/^\d{4}-/.test(t.start||"")?t.start:"",St=n?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]:["\u099C\u09BE\u09A8\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AB\u09C7\u09AC\u09CD\u09B0\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AE\u09BE\u09B0\u09CD\u099A","\u098F\u09AA\u09CD\u09B0\u09BF\u09B2","\u09AE\u09C7","\u099C\u09C1\u09A8","\u099C\u09C1\u09B2\u09BE\u0987","\u0986\u0997\u09B8\u09CD\u099F","\u09B8\u09C7\u09AA\u09CD\u099F\u09C7\u09AE\u09CD\u09AC\u09B0","\u0985\u0995\u09CD\u099F\u09CB\u09AC\u09B0","\u09A8\u09AD\u09C7\u09AE\u09CD\u09AC\u09B0","\u09A1\u09BF\u09B8\u09C7\u09AE\u09CD\u09AC\u09B0"],Lt=R=>{if(!pt)return i(`\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 ${r(Math.round(R/30.4))} \u09AE\u09BE\u09B8`,`Month ${Math.round(R/30.4)} from start`);let L=new Date(Date.parse(pt)+R*864e5);return St[L.getUTCMonth()]+" "+r(L.getUTCFullYear())},Nt=R=>String(R??"").split(`
`).filter(Boolean),$t=l.pw/2,dt=l.pl/2,ie=k?y.filter(R=>R.r&&(R.r.status||"free")==="free").length:0,Gt={v:10},Tt=l.rd.r?-1:1,Qt=_s(l,t.roof).cells,Pe=(R,L)=>[i("\u09B8\u09BE\u09AE\u09A8\u09C7","Front"),i("\u09AA\u09C7\u099B\u09A8\u09C7","Back"),i("\u09AC\u09BE\u09AE\u09C7","Left"),i("\u09A1\u09BE\u09A8\u09C7","Right")][R],Je=[[t.road&&l.rd.f,0],[l.rd.b,1],[l.rd.l,2],[l.rd.r,3]].filter(R=>R[0]).map(([R,L])=>[L,Math.round(R/Sn)]),Bn=(R,L,W)=>{let vt=W.filter(Pt=>Pt.t===R.t).length,Ct=vt>1?" "+r(W.slice(0,L+1).filter(Pt=>Pt.t===R.t).length):"";return i(...ir[R.t])+Ct},ae=[{id:"land",n:i("\u099C\u09AE\u09BF","Land"),h:i("\u09AF\u09C7 \u099C\u09AE\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7","The land"),t:h?i(`${h} \u098F\u09B2\u09BE\u0995\u09BE\u09AF\u09BC, ${l.road&&t.road?"\u09B8\u09BE\u09AE\u09A8\u09C7 "+st(t.road)+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u0964":"\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09B8\u09B9 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"}`,`In ${h}${t.road?", with a "+t.road+" ft road in front.":"."}`):i("\u099C\u09AE\u09BF\u09B0 \u09AE\u09BE\u09AA \u0986\u09B0 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u0964","Its size and surroundings."),day:0,fence:1,R:Math.max(l.pw,l.pl)*.78+4,y:1,a:-32*Tt,p:40,facts:[[i("\u099C\u09AE\u09BF","Land"),o(l.katha)+i(" \u0995\u09BE\u09A0\u09BE"," katha")],[i("\u09AE\u09BE\u09AA","Size"),(U?"":i("\u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 ","about "))+o(Math.round(l.w))+" \xD7 "+st(Math.round(l.l))],...Je.map(([R,L])=>[i(["\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0","\u09AA\u09C7\u099B\u09A8\u09C7\u09B0","\u09AC\u09BE\u09AE \u09AA\u09BE\u09B6\u09C7\u09B0","\u09A1\u09BE\u09A8 \u09AA\u09BE\u09B6\u09C7\u09B0"][R]+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE",["Front","Back","Left","Right"][R]+" road"),st(L)]),nr[t.face]&&[i("\u09AE\u09C1\u0996","Facing"),nr[t.face][n?1:0]]],L:[[0,.5,dt+1,st(Math.round(l.w))],[-$t-1.3,.5,0,st(Math.round(l.l))],[$t*.1,.3,dt+1.4+l.road/2,t.road?i(`${st(t.road)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${t.road} ft road`):i("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...Je.filter(R=>R[0]).map(([R,L])=>[...R===1?[0,.3,-dt-1.2-l.rd.b/2]:R===2?[-$t-1.2-l.rd.l/2,.3,-dt*.45]:[$t+1.2+l.rd.r/2,.3,-dt*.45],i(`${st(L)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${L} ft road`)]),ct.n&&[...ct.n,i("\u0989\u09A4\u09CD\u09A4\u09B0","North")]],pics:["land","top"]},{id:"under",n:i("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7","Foundation"),h:i("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7 \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","Below the ground"),t:i("\u09AA\u09BE\u0987\u09B2 \u09AE\u09BE\u099F\u09BF\u09B0 \u09B6\u0995\u09CD\u09A4 \u09B8\u09CD\u09A4\u09B0\u09C7 \u09AD\u09B0 \u09A6\u09C7\u09AF\u09BC, \u09A4\u09BE\u09B0 \u0993\u09AA\u09B0 \u0995\u09CD\u09AF\u09BE\u09AA \u0986\u09B0 \u09AC\u09BF\u09AE \u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8 \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7\u0964","Piles rest on firm soil. Caps and beams on top carry the whole building."),cut:1,day:345,R:15.5+l.pw*.22,y:-4.5,a:-20*Tt,p:17,facts:[t.base==="1"&&[i("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),i("\u0986\u099B\u09C7","Yes")]],fine:i("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0986\u09B8\u09B2 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets the real pile depth after the soil test."),L:[[l.W*.2,G.y-7,dt+.3,i("\u09AA\u09BE\u0987\u09B2","Piles")],[-l.W*.3,G.y-.3,dt+.2,i("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps")],[$t+4,-10.5,dt,i("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF\u09B0 \u09B8\u09CD\u09A4\u09B0","Dense sand")],[$t+4,-3,dt,i("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay")]]},{id:"rise",n:i("\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC","Rising"),h:i("\u09AD\u09AC\u09A8 \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u0989\u09A0\u09AC\u09C7","How the building goes up"),t:i("\u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u09B8\u09AE\u09AF\u09BC \u098F\u0997\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A8\u0964","Drag to move through time."),day:-1,R:_t*.62+5,y:_t*.42,a:-34*Tt,p:16,time:1,fine:i("\u09B8\u09AE\u09AF\u09BC \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995, \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8 \u0993 \u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","Times are estimates. Approval and weather can change them.")},{id:"ground",n:i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),h:t.ground==="shop"?i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u09A6\u09CB\u0995\u09BE\u09A8","Shops on the ground floor"):i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking on the ground floor"),t:i("\u0989\u09AA\u09B0\u09C7\u09B0 \u09A4\u09B2\u09BE\u0997\u09C1\u09B2\u09CB \u09A4\u09C1\u09B2\u09C7 \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7, \u09AF\u09BE\u09A4\u09C7 \u09AD\u09C7\u09A4\u09B0\u099F\u09BE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","The floors above are lifted so you can see inside."),up:1,gap:26,R:Math.max(l.W,l.D)*.62+3,y:1.5,a:-28*Tt,p:34,facts:[[i("\u09B2\u09BF\u09AB\u099F","Lifts"),t.lifts?r(t.lifts)+i("\u099F\u09BF",""):""]],L:[[0,2.4,l.bz+l.cz+1,i("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")],[$t-3,2.9,dt,i("\u0997\u09C7\u099F","Gate")],[-$t+1.1,3.1,dt-1.7,i("\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8","Guard")]]},{id:"plate",n:i("\u098F\u0995 \u09A4\u09B2\u09BE","One floor"),h:i(`\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC ${r(l.units)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`${l.units} flat${l.units>1?"s":""} on each floor`),t:i("\u098F\u0995\u099F\u09BF \u09A4\u09B2\u09BE \u0995\u09C7\u099F\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB\u0964 \u09B8\u09AC \u09A4\u09B2\u09BE \u098F\u0995\u0987 \u09B0\u0995\u09AE\u0964","One floor, cut open. Every floor is the same."),plate:1,up:Dt+1,gap:22,R:Math.max(l.W,l.D)*.6+2.5,y:We(l,Dt),a:-24*Tt,p:50,facts:[[i("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),a(l.size)+i(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")]],L:[...l.F.map(R=>[R.x+l.fw/2,We(l,Dt)+1.6,l.bz+R.z+(R.back?1:-1)*l.fd*.5,i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+R.u,1]),[0,We(l,Dt)+1.6,l.bz+l.cz,i("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")]],fine:i("\u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u098F\u0995\u099F\u09BF \u09A7\u09BE\u09B0\u09A3\u09BE\u0964 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u0998\u09B0 \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","One possible layout. The approved plan may differ.")},{id:"flat",n:i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0","Inside a flat"),h:i(`${a(l.size)} \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`A ${a(l.size)} sq ft flat`),t:Zt?i("\u09A8\u09BF\u099C\u09C7\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE \u09A5\u09C7\u0995\u09C7 \u09A4\u09CB\u09B2\u09BE \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Walls raised from our own floor plan. Turn it to see each room."):i("\u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Turn it to see each room."),studio:1,R:(Zt?Math.max(Zt.w,Zt.h):Math.max(l.fw,l.fd))*.62+.8,y:.4,a:-26,p:48,facts:Zt?[]:[[i("\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedrooms"),r(l.rooms.filter(R=>/bed|master/.test(R.t)).length)+i("\u099F\u09BF","")],[i("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),r(l.rooms.filter(R=>R.t==="bath").length)+i("\u099F\u09BF","")],[i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),r(Math.min(l.nb,l.rooms.filter(R=>R.r===0).length))+i("\u099F\u09BF","")]],L:Zt?[]:l.rooms.map((R,L,W)=>[Wt.x+R.x+R.w/2,1.2,Wt.z-R.y-R.h/2,Bn(R,L,W)+(R.dim?` ${r(R.dim[0])}\xD7${r(R.dim[1])}`:""),{living:3,master:3,bed:2,dining:2,kitchen:2}[R.t]||0]),pics:["plan"],fine:Zt?i("\u09A8\u0995\u09B6\u09BE\u09B0 \u099B\u09AC\u09BF \u09A5\u09C7\u0995\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A4\u09CB\u09B2\u09BE, \u09AE\u09BE\u09AA \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995\u0964","Raised from the plan image. Sizes are approximate."):i("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"walk",n:i("\u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside"),h:i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09C7\u0981\u099F\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Walk through the flat"),t:i("\u0998\u09B0\u09C7\u09B0 \u09A8\u09BE\u09AE\u09C7, \u099B\u09CB\u099F \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u09AC\u09BE \u09AE\u09C7\u099D\u09C7\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u09A4\u09BE\u0995\u09BE\u09A8\u0964","Tap a room name, the small plan or the floor. Drag to look around."),walk:1,R:13,y:0,a:0,p:5,fine:i("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"roof",n:i("\u099B\u09BE\u09A6","Roof"),h:Qt.length?i("\u099B\u09BE\u09A6\u09C7 \u09AF\u09BE \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","What is on the roof"):i("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),t:i("\u09B8\u09AC \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u0964","Shared by every owner."),R:Math.max(l.W,l.D)*.6+2,y:tt+.5,a:28*Tt,p:40,facts:Qt.map(R=>[i(...Si[R.k]),o(Math.round(R.w/Sn))+" \xD7 "+st(Math.round(R.d/Sn))]),L:Qt.map(R=>[R.x,tt+1.6,l.bz+R.z,i(...Si[R.k]),Si[R.k][2]])},{id:"done",n:i("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Finished"),h:i("\u09B6\u09C7\u09B7 \u09B9\u09B2\u09C7 \u09AF\u09C7\u09AE\u09A8 \u09B9\u09AC\u09C7","How it will look"),t:i("\u09B8\u0995\u09BE\u09B2 \u09A5\u09C7\u0995\u09C7 \u09B0\u09BE\u09A4, \u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u0986\u09B2\u09CB \u09AC\u09A6\u09B2\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Drag from morning to night."),sun:1,R:_t*.6+5,y:_t*.43,a:-36*Tt,p:13,facts:[[i("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),i(`\u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${r(l.floors)} \u09A4\u09B2\u09BE`,`Ground + ${l.floors}`)],[i("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats"),r(l.floors*l.units)+i("\u099F\u09BF","")],t.cost?.share&&[i("\u098F\u0995\u099F\u09BF \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0","One share"),u(t.cost.share)]],feat:Nt(i(t.featBn,t.featEn||t.featBn)),pics:["front"],fine:et===void 0?"":i("\u09B0\u09CB\u09A6 \u0986\u09B8\u09C7 \u099C\u09AE\u09BF\u09B0 \u0986\u09B8\u09B2 \u09A6\u09BF\u0995 \u09A7\u09B0\u09C7\u0964","Sunlight follows the plot\u2019s real direction.")},{id:"share",n:i("\u0995\u09CB\u09A8 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Choose a flat"),h:k?i(`${r(ie)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u0996\u09BE\u09B2\u09BF \u0986\u099B\u09C7`,`${ie} flats available`):i("\u09A8\u09BF\u099C\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8","Choose your flat"),t:i("\u09AD\u09AC\u09A8\u09C7\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7 \u09AF\u09C7 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u099A\u09BE\u09A8 \u09A4\u09BE\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09AA\u09C7\u099B\u09A8\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u0993 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Tap a flat on the building. Turn it to see the flats at the back."),share:1,R:_t*.6+4,y:_t*.43,a:-30*Tt,p:14},P.length&&{id:"cost",n:i("\u09B9\u09BF\u09B8\u09BE\u09AC","Costs"),h:i(`\u098F\u0995 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0\u09C7 ${u(t.cost.share)}`,`${u(t.cost.share)} per share`),t:i("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09AF\u09A4 \u0989\u0981\u099A\u09C1 \u0985\u0982\u09B6, \u099F\u09BE\u0995\u09BE\u09B0 \u09A4\u09A4 \u09AC\u09A1\u09BC \u09AD\u09BE\u0997\u0964","The taller the block, the bigger that part of the cost."),cost:1,R:_t*.6+6,y:_t*.4,a:-30*Tt,p:14,facts:[...P.map(R=>[R[0],c(R[1]),R[2]]),[i("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","Per sq ft"),c(t.cost.psf)]],L:P.map(R=>[l.W/2+.3,R[3],l.bz+l.D/2,`${R[0]} ${r(Math.round(R[1]/J*100))}%`,2]),fine:i("\u098F\u0996\u09A8 \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 \u09B9\u09BF\u09B8\u09BE\u09AC\u0964 \u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u0985\u0999\u09CD\u0995 \u099A\u09C1\u0995\u09CD\u09A4\u09BF\u09A4\u09C7 \u09A5\u09BE\u0995\u09AC\u09C7\u0964","An estimate so far. The contract states the final amount.")},$.length&&{id:"pay",n:i("\u0995\u09BF\u09B8\u09CD\u09A4\u09BF","Payments"),h:i(`${r($.length)} \u09AC\u09BE\u09B0\u09C7 \u099F\u09BE\u0995\u09BE \u09A6\u09C7\u0993\u09AF\u09BC\u09BE`,`Pay in ${$.length} steps`),t:i("\u098F\u0995\u09C7\u0995\u099F\u09BF \u09B8\u09CD\u09A4\u09AE\u09CD\u09AD \u098F\u0995\u09C7\u0995\u09AC\u09BE\u09B0\u09C7\u09B0 \u099F\u09BE\u0995\u09BE, \u0989\u099A\u09CD\u099A\u09A4\u09BE \u099F\u09BE\u0995\u09BE\u09B0 \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3\u0964","Each column is one payment. Its height is the amount."),pay:1,studio:2,R:Math.max(9,Math.min(17,$.length*.55)),y:5,a:-18,p:16,facts:[...$.filter(R=>!R.i).map(R=>[i(R.bn,R.en),c(R.amount)]),...$.some(R=>R.i)?[[i(`\u0995\u09BF\u09B8\u09CD\u09A4\u09BF, ${r($.filter(R=>R.i).length)}\u099F\u09BF`,`${$.filter(R=>R.i).length} instalments`),i("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF ","")+c($.find(R=>R.i).amount)]]:[]],L:lt.filter(R=>!R[2].i||R[2].i===1).map(R=>[R[0],R[1]+.6,0,i(R[2].bn,R[2].en)+": "+u(R[2].amount),1])}].filter(Boolean),Vi=kt("div",{c:"t3l","aria-hidden":"true"}),kn=kt("div",{c:"t3v"},C,Vi),si=kt("h3"),dn=kt("p"),vn=kt("div",{c:"t3b"}),fn=kt("div",{c:"t3n",role:"tablist","aria-label":i("\u09A7\u09BE\u09AA","Steps")},ae.map((R,L)=>kt("button",{type:"button",role:"tab",onclick:()=>{hn(),Qe(L)}},R.n))),Yn=kt("button",{type:"button",c:"t3a",onclick:()=>{hn(),Qe(te-1)}},i("\u0986\u0997\u09C7","Back")),wn=kt("button",{type:"button",c:"t3a p",onclick:()=>{hn(),Qe(te+1<ae.length?te+1:0)}}),In=kt("button",{type:"button",c:"t3p",onclick:()=>qe?hn():qc()}),zn=kt("button",{type:"button",c:"t3f",onclick:()=>ul()}),Oe=kt("div",{c:"t3s","aria-live":"polite"},si,dn),pn=kt("div",{c:"t3w"+(e.compact?" cmp":"")},kn,kt("div",{c:"t3c"},kt("strong",{},d),Oe,vn,kt("div",{c:"t3g"},Yn,wn)),fn,kt("div",{c:"t3t"},In,zn));s.replaceChildren(pn),C.setAttribute("role","img"),C.setAttribute("aria-label",i(`${d}-\u098F\u09B0 \u09E9\u09A1\u09BF \u099B\u09AC\u09BF, \u0986\u0999\u09C1\u09B2 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0998\u09CB\u09B0\u09BE\u09A8\u09CB \u09AF\u09BE\u09AF\u09BC`,`3D model of ${d}. Drag to turn it.`));let te=0,Xe=0,Te=0,qe=0,or=3,ri=0,A=!0,H=!1,at=1,Q=1,nt=Z.map(()=>[0,0]),xt={a:-30,p:30,r:40,y:2,x:0,z:0},Ut={...xt},wt=1,Ft=[],zt=R=>{or=Math.max(or,R||2),!ri&&A&&!H&&(ri=requestAnimationFrame(Ae))};function Xt(R){let L=ae[te],W=Uc(R,l.floors),vt=!L.share&&!L.cost&&!L.pay&&L.studio===void 0,Ct=!L.time&&!L.cut&&!L.fence,Pt=!L.fence&&!L.cost&&L.studio===void 0;D.visible=Pt,G.pile.visible=!!(L.cut||W.pile>0&&W.base<1&&Pt),G.pile.scale.y=Math.max(.02,L.cut?1:W.pile),G.base.visible=!!(L.cut||W.base>0&&L.time&&W.frame<1.5);let bt=L.cut?0:Ct?l.floors+2:W.frame,Ot=L.cut?0:Ct?l.floors+1:W.skin;Z.forEach((Kt,qt)=>{Kt.visible=bt>qt&&(!L.plate||qt<=Dt||qt>Dt);let Se=L.up&&qt>=L.up?1:0;nt[qt][1]=Se}),yt.forEach((Kt,qt)=>{Kt.visible=Ot>qt-.5&&!(L.plate&&qt===Dt)&&!(L.share&&k&&!1);let Se=Ct||W.win>.5;Kt.children.forEach(Ue=>{/glass|frame|rail|lamp|leaf|steel/.test(Ue.name)&&(Ue.visible=Se)})});let de=Ct?1:W.paint;g.wall.color.copy(Ti("#a9674a",f,de)),g.dark.color.copy(Ti("#a9674a",t.col&&t.col!=="white"?m:"#5b5f5d",de)),g.trim.color.copy(Ti("#b9b8b2","#f3efe6",de)),Mt.visible=!!(Ct&&!L.plate||L.time&&W.win>.9),mt.visible=Ct&&!L.plate&&L.id!=="ground"||!!L.time&&W.roof>.4,Et.visible=!!L.time&&R>262&&W.paint<.3,At.visible=!!L.plate,he.visible=!!L.walk,L.walk&&(yt[It.k].visible=Z[It.k].visible=!1),Y.far.visible=!!L.walk,X.visible=!!L.share,Y.rear.visible=L.studio===void 0,Y.front.visible=L.studio===void 0&&!L.cut,Y.plot.visible=L.studio===void 0&&!L.cut,Y.fence.visible=!!L.fence||!!L.time&&R<240,Y.yard.visible=L.studio===void 0&&!L.cut&&!L.fence&&!L.cost&&(Ct||W.win>.9),Y.board.visible=!!L.fence||!!L.time&&W.paint<.5,Y.dim.visible=!!L.fence,re&&(re.visible=!!L.fence),re?.visible&&re.material.map&&Y.fence.children.forEach(Kt=>Kt.visible=!/leaf/.test(Kt.name)),pe.visible=L.studio!==void 0,pe.children.forEach(Kt=>Kt.visible=L.studio===1||Kt===ge),M.visible=!!L.cost,v.visible=!!L.pay,_.shadowMap.needsUpdate=!0}function le(R){let L=ae[te],W=L.studio!==void 0,vt=-23.44*Math.cos((new Date().getMonth()*30.4+25)/365*2*Math.PI),Ct=23.8*On,Pt=vt*On,bt=(R-12)*15*On,Ot=Math.asin(Math.sin(Ct)*Math.sin(Pt)+Math.cos(Ct)*Math.cos(Pt)*Math.cos(bt)),de=Math.atan2(-Math.sin(bt),Math.tan(Pt)*Math.cos(Ct)-Math.sin(Ct)*Math.cos(bt))/On,Kt;if(L.sun){let[Pd,Ld]=j(de),Qc=Math.cos(Ot);Kt=[Pd*Qc,Math.max(.06,Math.sin(Ot)),Ld*Qc]}else Kt=L.walk?[-.5,.42,l.F[It.f].back?-.75:.75]:W?[-.45,.8,.5]:[-.52,.62,.58];let qt=L.sun?cn(Math.sin(Ot)*5+.55,0,1):1,Se=L.sun?cn(1-Math.sin(Ot)*2.2,0,1)*qt:0,Ue=L.walk?We(l,It.k):L.y||0,Ms=L.R*1.25+6;x.position.set(Kt[0]*90,Kt[1]*90+Ue,Kt[2]*90),x.target.position.set(0,Ue,0),x.target.updateMatrixWorld(),x.color.copy(Ti("#fff6e6","#ff9b4a",Se)),x.intensity=2.7*qt;let Zn=x.shadow.camera;Zn.left=Zn.bottom=-Ms,Zn.right=Zn.top=Ms,Zn.near=10,Zn.far=190,Zn.updateProjectionMatrix(),T.intensity=.8+.4*qt,T.color.copy(Ti("#5f83a8","#dcebf5",qt)),b.environment=qt>.3?B:V,b.environmentIntensity=L.walk?.75:qt>.3?.5+.3*qt:1.6,b.userData.night=qt<=.3,L.walk?(T.intensity=2.3,T.color.set("#fff4e6"),T.groundColor.set("#d9c9b0")):T.groundColor.set("#8c8468");let ea=cn(1-qt*1.5,0,1);g.glass.emissiveIntensity=1.5*ea,g.glass2.emissiveIntensity=.16*ea,g.lamp.emissiveIntensity=.4+2.4*ea,g.shop.emissiveIntensity=.35+1.2*ea;let Id=W?"#cfdcd8":Ti(Ti("#0d2036","#6fa3cf",qt),"#6b7fa3",Se*.5),na=W?"#eef2ec":Ti(Ti("#3a5268","#e6eef0",qt),"#f0b27a",Se*.8);I(Id,na),b.fog.color.copy(na instanceof Jt?na:new Jt(na)),b.fog.near=W?60:62,b.fog.far=W?120:150,_.shadowMap.needsUpdate=!0}function Ht(){let R=ae[te],L=E.aspect,W=E.fov*On/2,vt=Math.atan(Math.tan(W)*L);return R.R/Math.sin(Math.min(W,vt))*(L<1?.86:.9)}function ce(){let R=ae[te].walk;E.fov=R?cn(76/Math.sqrt(Math.min(1.5,E.aspect)),62,80):34,E.near=R?.07:.3,E.updateProjectionMatrix()}function Ie(){let R=kn.getBoundingClientRect();R.width<2||(at=R.width,Q=R.height,_.setSize(at,Q,!1),E.aspect=at/Q,ce(),Ut.r=Ht()*wt,zt(2))}function Ae(){ri=0;let R=0,L=is?1:S?.4:.085;for(let Pt in xt){let bt=Ut[Pt]-xt[Pt];Math.abs(bt)>.004?(xt[Pt]+=bt*L,R=1):xt[Pt]=Ut[Pt]}if(Math.abs(Xe-Te)>.5){let Pt=Xe-Te;Te+=is?Pt:Math.sign(Pt)*Math.min(Math.abs(Pt),Math.max(S?14:3,Math.abs(Pt)*(S?.16:.07))),Xt(Te),R=1,ae[te].time&&Vt()}else Te!==Xe&&(Te=Xe,Xt(Te),R=1);let W=ae[te].gap||0;nt.forEach((Pt,bt)=>{let Ot=Pt[1]*W,de=Ot-Pt[0];Math.abs(de)>.01?(Pt[0]+=is?de:de*(S?.4:.1),R=1,_.shadowMap.needsUpdate=!0):Pt[0]=Ot,Z[bt].position.y=Pt[0],yt[bt]&&(yt[bt].position.y=Pt[0])}),Mt.visible&&(mt.position.y=tt+nt[l.floors+1][0]),qe&&!cl&&!S&&(Ut.a+=.1,R=1);let vt=xt.a*On,Ct=xt.p*On;E.position.set(xt.x+Math.sin(vt)*Math.cos(Ct)*xt.r,xt.y+Math.sin(Ct)*xt.r,xt.z+Math.cos(vt)*Math.cos(Ct)*xt.r),ae[te].cut||(E.position.y=Math.max(.7,E.position.y)),E.lookAt(xt.x,xt.y,xt.z),ae[te].walk&&Ad(performance.now())&&(R=1),N.position.copy(E.position),_.render(b,E),nn(),(R||--or>0)&&(ri=requestAnimationFrame(Ae))}let be=new rt;function nn(){let R=[],L=Math.abs(xt.r-Ut.r)<2&&Math.abs(xt.a-Ut.a)<25;for(let W of Ft){be.set(...W.p).project(E);let vt=(be.x+1)/2*at,Ct=(1-be.y)/2*Q;W.w||=W.e.offsetWidth;let Pt=W.w/2+4,bt=!L||be.z>1||vt<Pt||vt>at-Pt||Ct<18||Ct>Q-14||R.some(Ot=>Math.abs(Ot[0]-vt)<Ot[2]+Pt&&Math.abs(Ot[1]-Ct)<30);W.e.style.opacity=bt?0:1,bt||R.push([vt,Ct,Pt]),W.e.style.transform=`translate(${vt.toFixed(1)}px,${Ct.toFixed(1)}px) translate(-50%,-50%)`}}let Vt=()=>{};function je(R){let L=(R||[]).filter(W=>W&&W[1]);return L.length?kt("dl",{},L.map(([W,vt,Ct])=>kt("div",{},kt("dt",{},Ct&&kt("i",{style:"background:"+Ct}),W),kt("dd",{},vt)))):""}let ye=(R,L,W,vt,Ct,Pt)=>{let bt=kt("input",{type:"range",min:R,max:L,step:vt,value:W,"aria-label":Pt,oninput:()=>{hn(),Ot(),Ct(+bt.value)}}),Ot=()=>bt.style.setProperty("--p",(bt.value-R)/(L-R)*100+"%");return Ot(),bt.set=de=>{bt.value=de,Ot()},bt};function Qe(R,L){te=cn(R,0,ae.length-1);let W=ae[te];si.textContent=W.h,dn.textContent=W.t,[...fn.children].forEach((bt,Ot)=>{bt.setAttribute("aria-selected",Ot===te),bt.tabIndex=Ot===te?0:-1});let vt=fn.children[te];fn.scrollTo({left:vt.offsetLeft-fn.clientWidth/2+vt.offsetWidth/2,behavior:is||L?"auto":"smooth"}),Yn.disabled=!te,wn.textContent=te+1<ae.length?i("\u09AA\u09B0\u09C7: ","Next: ")+ae[te+1].n:i("\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Start again"),Vi.replaceChildren(),Ft=(W.L||[]).filter(Boolean).map(bt=>{let Ot=kt("span",{c:bt[4]?"hi":""},bt[3]);return Vi.append(Ot),{p:bt.slice(0,3),e:Ot,o:bt[4]||0}}).sort((bt,Ot)=>Ot.o-bt.o);let Ct=(W.pics||[]).flatMap(Ce),Pt=W.sun?[]:[je(W.facts)];if(Vt=()=>{},W.time){let bt=kt("b",{c:"t3d"}),Ot=kt("span"),de=ye(0,Rt,0,1,Kt=>{Xe=Kt,Te=Kt,Xt(Kt),Vt(),zt(2)},i("\u09B8\u09AE\u09AF\u09BC","Time"));Vt=()=>{let Kt=Uc(Te,l.floors);bt.textContent=n?Kt.t[1]:Kt.t[0],Ot.textContent=Lt(Te),(document.activeElement!==de||qe)&&de.set(Te)},Pt.push(kt("div",{c:"t3r"},bt,Ot,de)),Te=0,Xe=(e.shot||is,Rt)}else if(W.sun){let bt=kt("span"),Ot=Kt=>{let qt=Math.round(Kt%1*60),Se=Math.floor(Kt);return i(`${Se<6?"\u09B0\u09BE\u09A4":Se<12?"\u09B8\u0995\u09BE\u09B2":Se<15?"\u09A6\u09C1\u09AA\u09C1\u09B0":Se<18?"\u09AC\u09BF\u0995\u09BE\u09B2":Se<20?"\u09B8\u09A8\u09CD\u09A7\u09CD\u09AF\u09BE":"\u09B0\u09BE\u09A4"} ${r(Se%12||12)}\u099F\u09BE${qt?" "+r(qt):""}`,`${Se%12||12}${qt?":"+String(qt).padStart(2,"0"):""} ${Se<12?"am":"pm"}`)},de=ye(6,21,Gt.v,.5,Kt=>{Gt.v=Kt,bt.textContent=Ot(Kt),le(Kt),zt(2)},i("\u09A6\u09BF\u09A8\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC","Time of day"));bt.textContent=Ot(Gt.v),Pt.push(kt("div",{c:"t3r"},bt,de),je(W.facts)),W.feat.length&&Pt.push(kt("ul",{},W.feat.map(Kt=>kt("li",{},Kt))))}else W.walk?Pt.push(Td()):W.share&&Pt.push(k?kt("p",{c:"t3k"},[["free",i("\u0996\u09BE\u09B2\u09BF","Free")],["hold",i("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold")],["sold",i("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")]].map(([bt,Ot])=>kt("span",{},kt("i",{style:"background:"+K[bt]}),Ot))):"",Ye);if(W.time||(Te=Xe=W.day??Rt),Ct.length&&Pt.push(kt("div",{c:"t3i"},Ct.map(bt=>kt("button",{type:"button",onclick:()=>Cd(bt)},kt("img",{src:bt.src,alt:i({land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE"}[bt.k],{land:"Photo of the land",top:"Land from above",front:"Picture of the building",plan:"Floor plan"}[bt.k]),loading:"lazy"}))))),W.id==="land"&&/^-?\d{1,2}\.\d+,\s*-?\d{1,3}\.\d+$/.test(t.map||"")&&Pt.push(kt("a",{href:"https://www.google.com/maps?q="+t.map.replace(/\s/g,""),target:"_blank",rel:"noopener"},i("\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u099F\u09BF \u09A6\u09C7\u0996\u09C1\u09A8","See the place on a map"))),W.fine&&Pt.push(kt("p",{c:"t3e"},W.fine)),vn.replaceChildren(...Pt.filter(Boolean)),vn.scrollTop=0,Re.hidden=!W.walk,pn.classList.toggle("wk",!!W.walk),ce(),W.walk&&(Pt.length,He<0&&Qr(It.f,It.k)),wt=1,Object.assign(Ut,{a:xt.a+((W.a-xt.a+540)%360-180),p:W.p,y:(W.y||0)+(p&&!W.studio&&!W.cut?W.R*.13:0),x:0,z:W.cut?l.pl/4:W.studio||W.fence?0:W.id==="roof"||W.plate?l.bz:0}),Ut.r=Ht(),(L||is)&&Object.assign(xt,Ut),Xt(Te),le(W.sun?Gt.v:10),Vt(),W.walk){let bt=Math.max(0,l.rooms.findIndex(Ot=>Ot.t==="foyer"));It.at=bt,It.path=[],Gi(bt,null,1),qe&&Rd()}e.onstep?.(W.id),zt(3)}let Ye=kt("div",{c:"t3h"});function ss(R){ot=R,ut();let L=y[R],W=L?.r,vt=W?.status||"free";if(!L)return Ye.replaceChildren(),zt();let Ct=i(`${r(L.k+1)} \u09A4\u09B2\u09BE, \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ${L.f.u}`,`Level ${L.k+1}, flat ${L.f.u}`),Pt=!k||W&&vt!=="sold";Ye.replaceChildren(kt("b",{c:"t3d"},Ct),je([[i("\u09B8\u09BE\u0987\u099C","Size"),W?.size?i(W.size,String(W.size).replace(/[০-৯]/g,bt=>Md.indexOf(bt)).replace("\u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","sq ft")):a(l.size)+i(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")],[i("\u09A6\u09BF\u0995","Side"),L.f.back?i("\u09AA\u09C7\u099B\u09A8\u09C7","Back"):i("\u09B8\u09BE\u09AE\u09A8\u09C7, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995\u09C7","Front, facing the road")],W?.price&&t.cost&&[i("\u09A6\u09BE\u09AE","Price"),c(+W.price)],k&&[i("\u0985\u09AC\u09B8\u09CD\u09A5\u09BE","Status"),W?{free:i("\u0996\u09BE\u09B2\u09BF","Free"),hold:i("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold"),sold:i("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")}[vt]||i("\u0996\u09BE\u09B2\u09BF","Free"):i("\u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09A8\u09C7\u0987","Not listed")]]),kt("button",{type:"button",c:"t3a",onclick:()=>{hn(),Qr(y[R].f.i,y[R].k),Qe(ae.findIndex(bt=>bt.id==="walk"))}},i("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside this flat")),Pt&&e.onflat?kt("button",{type:"button",c:"t3a p",onclick:()=>e.onflat(Ct)},i("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09A8\u09BF\u09AF\u09BC\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u09C1\u09A8","Ask about this flat")):""),ai&&vn.scrollTo({top:Ye.offsetTop-vn.offsetTop,behavior:"smooth"}),zt()}let ai=!is,It={f:0,k:Dt,x:0,z:0,a:0,p:-4,at:0,path:[],end:null},he=new sn;he.visible=!1,D.add(he);let He=-1,mn=null,Re=kt("div",{c:"t3m",hidden:!0});kn.append(Re);let Ne=wi(l),Tn=R=>typeof R=="string"?Ne[+R[1]]:l.rooms[R],vs=(R,L)=>{let W=l.F[It.f];return[W.x+R,W.back?W.z+L:W.z-L]},zc=(R,L)=>{let W=l.F[It.f];return[R-W.x,W.back?L-W.z:W.z-L]},lr=[],Vc=(R,L)=>Math.atan2(R,-L)/On;{for(let R of ns(l,l.F[0]).doors)R.q&&lr.push([l.rooms.indexOf(R.r),l.rooms.indexOf(R.q),R.ax==="u"?[(R.a+R.b)/2,R.at]:[R.at,(R.a+R.b)/2]]);Ne.forEach((R,L)=>lr.push(["b"+L,l.rooms.indexOf(R),[R.x+R.w/2+R.w*.155,0]]))}let bd=R=>{if(typeof R=="string"){let qt=Tn(R);return{u:qt.x+qt.w/2,v:-.55,l:[qt.x+qt.w/2,-9]}}let L=Tn(R),W=lr.find(qt=>qt[0]===R)||lr.find(qt=>qt[1]===R),vt=L.w*L.h<7.5&&L.t!=="foyer",Ct=vt?.12:.5,Pt=(qt,Se,Ue)=>Se+Ct>Ue-Ct?(Se+Ue)/2:cn(qt,Se+Ct,Ue-Ct),bt=L.t==="foyer"?[L.x+L.w/2,L.y+L.h-.6]:W?W[2]:[L.x,L.y],Ot=Pt(bt[0],L.x,L.x+L.w),de=Pt(bt[1],L.y,L.y+L.h),Kt=L.t==="foyer"?[L.x+L.w/2,-3]:[Ot<L.x+L.w/2?L.x+L.w:L.x,de<L.y+L.h/2?L.y+L.h:L.y].map((qt,Se)=>qt*.62+(Se?L.y+L.h/2:L.x+L.w/2)*.38);return vt?{u:cn(bt[0],L.x+.12,L.x+L.w-.12),v:cn(bt[1],L.y+.12,L.y+L.h-.12),l:[L.x+L.w/2+(L.x+L.w/2-bt[0])*.5,L.y+L.h/2+(L.y+L.h/2-bt[1])*.5]}:{u:Ot,v:de,l:Kt}},Sd=(R,L,W)=>{let vt=vs(R,L),Ct=vs(...W);return Vc(Ct[0]-vt[0],Ct[1]-vt[1])},Gc=R=>typeof R=="string"?-17:-11;function Gi(R,L,W){let vt=L||bd(R),Ct=It.at,Pt=new Map([[Ct,null]]),bt=[Ct];for(;bt.length;){let Kt=bt.shift();if(Kt===R)break;for(let qt of lr)for(let[Se,Ue]of[[qt[0],qt[1]],[qt[1],qt[0]]])Se===Kt&&!Pt.has(Ue)&&(Pt.set(Ue,[Kt,qt[2]]),bt.push(Ue))}let Ot=[],de=R;for(;Pt.get(de);)Ot.unshift(Pt.get(de)[1]),de=Pt.get(de)[0];if(It.at=R,It.path=[...Ot,[vt.u,vt.v]].map(Kt=>vs(...Kt)),It.end=vt.l?Sd(vt.u,vt.v,vt.l):null,W||is){let Kt=It.path.pop();It.x=Kt[0],It.z=Kt[1],It.path=[],It.end!==null&&(It.a=It.end),It.end=null,It.p=Gc(R)}wd(),zt(3)}function Qr(R,L){if(It.f=cn(R,0,l.F.length-1),It.k=cn(L,1,l.floors),He!==It.f&&(he.traverse(W=>W.geometry?.dispose?.()),he.clear(),he.add(sl(g,l,l.F[It.f],0,2.87,1)),He=It.f,mn=_d(l,l.F[It.f],W=>{hn(),Gi(W)}),Re.replaceChildren(mn.svg)),he.position.y=We(l,It.k),ae[te].walk){Xt(Te),le(10);let W=Math.max(0,l.rooms.findIndex(vt=>vt.t==="foyer"));It.at=W,Gi(W,null,1)}}let ll=kt("div",{c:"t3r2"});function wd(){[...ll.querySelectorAll("[data-r]")].forEach(L=>L.setAttribute("aria-pressed",L.dataset.r===String(It.at)));let R=Tn(It.at);ae[te].walk&&(si.textContent=typeof It.at=="string"?i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"):Bn(R,It.at,l.rooms))}function Td(){let R=kt("span"),L=l.floors>1&&ye(1,l.floors,It.k,1,W=>{It.k=W,R.textContent=i(r(W+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+(W+1)),he.position.y=We(l,W),Xt(Te),le(10),zt(4)},i("\u0995\u09CB\u09A8 \u09A4\u09B2\u09BE","Level"));return R.textContent=i(r(It.k+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+(It.k+1)),ll.replaceChildren(kt("div",{c:"t3q"},l.rooms.map((W,vt)=>W.t!=="corr"&&kt("button",{type:"button","data-r":vt,onclick:()=>{hn(),Gi(vt)}},Bn(W,vt,l.rooms))),Ne.map((W,vt)=>kt("button",{type:"button","data-r":"b"+vt,onclick:()=>{hn(),Gi("b"+vt)}},i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony")+(Ne.length>1?" "+r(vt+1):"")))),L&&kt("div",{c:"t3r"},R,L),l.F.length>1&&kt("div",{c:"t3q"},l.F.map((W,vt)=>kt("button",{type:"button","aria-pressed":vt===It.f,onclick:Ct=>{hn(),Qr(vt,It.k),[...Ct.target.parentNode.children].forEach((Pt,bt)=>Pt.setAttribute("aria-pressed",bt===vt))}},i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+W.u)))),ll}let Hc=0;function Ad(R){let L=Math.min(.08,(R-Hc)/1e3||.016);Hc=R;let W=0,vt=(Pt,bt)=>{let Ot=(Pt-It.a+540)%360-180;return It.a+=Math.abs(Ot)<.3?Ot:Ot*Math.min(1,L*bt),Math.abs(Ot)>.3};if(It.path.length){let[Pt,bt]=It.path[0],Ot=Pt-It.x,de=bt-It.z,Kt=Math.hypot(Ot,de),qt=2.3*L;Kt<=qt?(It.x=Pt,It.z=bt,It.path.shift()):(It.x+=Ot/Kt*qt,It.z+=de/Kt*qt,Kt>.25&&vt(Vc(Ot,de),5)),W=1}else It.end!==null&&(It.p+=(Gc(It.at)-It.p)*.1,vt(It.end,5)||(It.end=null),W=1);E.position.set(It.x,We(l,It.k)+1.58,It.z+l.bz);let Ct=Math.cos(It.p*On);if(E.lookAt(It.x+Math.sin(It.a*On)*Ct,E.position.y+Math.sin(It.p*On),It.z+l.bz-Math.cos(It.a*On)*Ct),mn){let[Pt,bt]=zc(It.x,It.z);mn.set(Pt,bt,It.a)}return W}function Ed(R){let L=C.getBoundingClientRect(),W=new Ys;W.setFromCamera(new ue((R.clientX-L.left)/L.width*2-1,1-(R.clientY-L.top)/L.height*2),E);let vt=W.ray.origin,Ct=W.ray.direction,Pt=We(l,It.k);if(Ct.y>-.03)return;let bt=(Pt-vt.y)/Ct.y,[Ot,de]=zc(vt.x+Ct.x*bt,vt.z+Ct.z*bt-l.bz),Kt=l.rooms.findIndex(Ue=>Ot>Ue.x&&Ot<Ue.x+Ue.w&&de>Ue.y&&de<Ue.y+Ue.h);if(Kt<0)return;let qt=l.rooms[Kt],Se=(Ue,Ms,Zn)=>Zn-Ms<1?(Ms+Zn)/2:cn(Ue,Ms+.45,Zn-.45);hn(),Gi(Kt,{u:Se(Ot,qt.x,qt.x+qt.w),v:Se(de,qt.y,qt.y+qt.h)})}let oi=new Map,cl=!1,ta=0,cr=0,li=!1,Wc=()=>li||!p||e.free;C.addEventListener("pointerdown",R=>{oi.set(R.pointerId,[R.clientX,R.clientY]),cr=0,cl=!0;try{C.setPointerCapture(R.pointerId)}catch{}if(oi.size===2){let[L,W]=[...oi.values()];ta=Math.hypot(L[0]-W[0],L[1]-W[1])/wt}}),C.addEventListener("pointermove",R=>{let L=oi.get(R.pointerId);if(!L)return;let W=R.clientX-L[0],vt=R.clientY-L[1];if(oi.set(R.pointerId,[R.clientX,R.clientY]),cr+=Math.abs(W)+Math.abs(vt),cr>6&&qe&&hn(),oi.size===2){let[Ct,Pt]=[...oi.values()],bt=Math.hypot(Ct[0]-Pt[0],Ct[1]-Pt[1]);wt=cn(ta?bt/ta:1,.4,1);let Ot=cn(1/Math.max(.01,bt/(ta*1)),.35,1.5);wt=Ot,Ut.r=Ht()*Ot}else if(ae[te].walk)It.a-=W*.2,It.path=[],It.end=null,Wc()&&(It.p=cn(It.p+vt*.16,-50,40));else{Ut.a-=W*.32;let Ct=ae[te];(Wc()||Math.abs(W)<Math.abs(vt)*0)&&(Ut.p=cn(Ut.p+vt*.25,Ct.cut?-2:3,84)),xt.a+=(Ut.a-xt.a)*.5}zt(3)});let $c=R=>{let L=oi.get(R.pointerId);if(oi.delete(R.pointerId),cl=oi.size>0,L&&cr<8&&ae[te].share&&R.type==="pointerup"){let W=C.getBoundingClientRect(),vt=new Ys;vt.setFromCamera(new ue((R.clientX-W.left)/W.width*2-1,1-(R.clientY-W.top)/W.height*2),E);let Ct=vt.intersectObject(X)[0];Ct&&(hn(),ss(Ct.instanceId))}else L&&cr<8&&ae[te].walk&&R.type==="pointerup"&&Ed(R)};C.addEventListener("pointerup",$c),C.addEventListener("pointercancel",$c),C.addEventListener("wheel",R=>{!li&&!e.free&&!R.ctrlKey||(R.preventDefault(),wt=cn(wt*Math.exp(R.deltaY*.001),.3,1.5),Ut.r=Ht()*wt,zt(3))},{passive:!1}),C.addEventListener("dblclick",()=>{wt=wt<.8?1:.55,Ut.r=Ht()*wt,zt(3)}),fn.addEventListener("keydown",R=>{let L={ArrowRight:1,ArrowLeft:-1}[R.key];L&&(R.preventDefault(),hn(),Qe(te+L),fn.children[te].focus())});function hl(){In.textContent=qe?i("\u09A5\u09BE\u09AE\u09BE\u09A8","Pause"):i("\u09A8\u09BF\u099C\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8","Play the tour"),In.setAttribute("aria-pressed",!!qe)}let Xc=()=>{if(te+1>=ae.length)return hn();Qe(te+1),qe=setTimeout(Xc,ae[te].walk?34e3:ae[te].time?13e3:7500)};function Rd(){let R=["dining","living","b","master","kitchen","bed"].map(vt=>vt==="b"?Ne.length?"b0":-1:l.rooms.findIndex(Ct=>Ct.t===vt)).filter(vt=>vt!==-1),L=0,W=()=>{!qe||!ae[te].walk||L>=R.length||(Gi(R[L++]),setTimeout(W,5400))};setTimeout(W,1200)}function qc(){te===ae.length-1&&Qe(0),qe=setTimeout(Xc,ae[te].time?9e3:5500),hl(),zt()}function hn(){qe&&(clearTimeout(qe),qe=0,hl())}hl();let Yc=()=>{zn.textContent=li?i("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Exit full screen"):i("\u09AA\u09C1\u09B0\u09CB \u09AA\u09B0\u09CD\u09A6\u09BE","Full screen")};function ul(){li=!li,pn.classList.toggle("full",li),document.documentElement.classList.toggle("t3lock",li),li?pn.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{}),Yc(),setTimeout(Ie,60)}Yc();let Zc=()=>{!document.fullscreenElement&&li&&ul()},Jc=R=>{R.key==="Escape"&&li&&!document.fullscreenElement&&ul()};document.addEventListener("fullscreenchange",Zc),addEventListener("keydown",Jc);function Cd(R){let L=kt("dialog",{c:"t3x"},kt("img",{src:R.src,alt:""}),kt("button",{type:"button",c:"t3a p",onclick:()=>L.close()},i("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close")));L.addEventListener("close",()=>L.remove()),L.addEventListener("click",W=>{W.target===L&&L.close()}),pn.append(L),L.showModal()}let Kc=new ResizeObserver(Ie),jc=new IntersectionObserver(R=>{A=R[0].isIntersecting,A?zt(3):hn()});return Kc.observe(kn),jc.observe(kn),Ie(),Qe(Math.max(0,ae.findIndex(R=>R.id===e.step)),!0),{shape:l,steps:ae.map(R=>R.id),go:R=>Qe(typeof R=="string"?ae.findIndex(L=>L.id===R):R),play:qc,day:R=>{Xe=Te=R,Xt(R),Vt(),zt(3)},sun:R=>{Gt.v=R,le(R),zt(3)},choose:ss,step:()=>ae[te].id,walk:R=>Gi(R),enter:Qr,eye:It,shot(R,L=1200,W=800,vt){let Ct=te,Pt=_.getPixelRatio(),bt=ae.findIndex(de=>de.id===R);Qe(bt<0?te:bt,!0),vt?.hour&&le(vt.hour),nt.forEach(de=>{de[0]=de[1]*(ae[te].gap||0)}),Te=Xe,Xt(Te),_.setPixelRatio(1),_.setSize(L,W,!1),E.aspect=L/W,ce(),Ut.r=Ht(),Object.assign(xt,Ut),cancelAnimationFrame(ri),ri=0,Ae(),_.render(b,E,1);let Ot=document.createElement("canvas");return Ot.width=L,Ot.height=W,Ot.getContext("2d").drawImage(C,0,0),_.setPixelRatio(Pt),Ie(),Qe(Ct,!0),Ot},destroy(){H=!0,hn(),cancelAnimationFrame(ri),Kc.disconnect(),jc.disconnect(),document.removeEventListener("fullscreenchange",Zc),removeEventListener("keydown",Jc),document.documentElement.classList.remove("t3lock"),b.traverse(R=>{R.geometry?.dispose?.()}),z.dispose(),_.dispose(),_.forceContextLoss?.(),pn.remove()}}}function wx(s,t,e={}){document.getElementById("t3css")||document.head.append(kt("style",{id:"t3css",textContent:kc}));let n=e.lang==="en",i=(h,f)=>n?f:h,r=(t.imgs||[]).filter(h=>h.k==="draw"||h.k==="plan"),a=t.hid==="1"?[]:Oc(t,e.lang),o=h=>{let f=kt("div");return f.innerHTML=h.svg,f.firstChild},c=(h,f)=>{let m=kt("a",{href:URL.createObjectURL(h),download:f});document.body.append(m),m.click(),m.remove(),setTimeout(()=>URL.revokeObjectURL(m.href),2e4)},u="VPD-"+(t.nameEn||"noksha").replace(/[^\w]+/g,"-"),l=async(h,f)=>{let m=h.textContent;h.disabled=!0,h.textContent=i("\u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7\u2026","Preparing\u2026");try{await f()}catch(g){console.error(g),h.textContent=i("\u09B9\u09B2\u09CB \u09A8\u09BE, \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09AA\u09C1\u09A8","Failed, tap again"),setTimeout(()=>{h.textContent=m},2500),h.disabled=!1;return}h.textContent=m,h.disabled=!1};function d(h){let f=[...r,...a],m=1,g=kt("div",{c:"n3z"}),p=kt("b"),_=()=>{let T=f[h];m=1;let x=T.svg?o(T):kt("img",{src:T.src,alt:""});x.style.width="100%",g.replaceChildren(x),g.scrollTo(0,0),p.textContent=T.svg?`${T.no}  ${T.title}`:i("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing"),b.hidden=!T.svg},S=T=>{let x=g.firstChild,w=(g.scrollLeft+g.clientWidth/2)/g.scrollWidth,N=(g.scrollTop+g.clientHeight/2)/g.scrollHeight;m=cn(m*T,1,5),x.style.width=m*100+"%",g.scrollLeft=w*g.scrollWidth-g.clientWidth/2,g.scrollTop=N*g.scrollHeight-g.clientHeight/2},C=(T,x,w="",N)=>kt("button",{type:"button",c:"t3a "+w,onclick:x,"aria-label":N},T),b=C(i("\u099B\u09AC\u09BF \u09A8\u09BE\u09AE\u09BE\u09A8","Save image"),T=>l(T.target,async()=>{let x=f[h],w=await al(x.svg);c(await new Promise(N=>w.toBlob(N,"image/png")),`${u}-${x.no}.png`)})),E=kt("dialog",{c:"n3d"},kt("header",{},p,C(i("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close"),()=>E.close())),g,kt("footer",{},C(i("\u0986\u0997\u09C7","Back"),()=>{h=(h+f.length-1)%f.length,_()}),C("\u2212",()=>S(1/1.5),"",i("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Zoom out")),C("+",()=>S(1.5),"",i("\u09AC\u09A1\u09BC \u0995\u09B0\u09C1\u09A8","Zoom in")),b,C(i("\u09AA\u09B0\u09C7","Next"),()=>{h=(h+1)%f.length,_()},"p")));E.addEventListener("close",()=>{E.remove(),document.documentElement.classList.remove("t3lock")}),document.body.append(E),E.showModal(),document.documentElement.classList.add("t3lock"),_(),innerWidth<700&&setTimeout(()=>{S(2.1),g.scrollLeft=0,g.scrollTop=0},60)}return s.replaceChildren(kt("div",{c:"n3g"},r.map((h,f)=>kt("button",{type:"button",onclick:()=>d(f)},kt("img",{src:h.src,alt:"",loading:"lazy"}),kt("span",{},i("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing")))),a.map((h,f)=>kt("button",{type:"button",onclick:()=>d(r.length+f)},o(h),kt("span",{},h.title)))),a.length?kt("div",{c:"n3b"},kt("button",{type:"button",c:"n3p",onclick:h=>l(h.target,async()=>c(await Bc(a),u+".pdf"))},i("\u09B8\u09AC \u09A8\u0995\u09B6\u09BE PDF-\u098F \u09A8\u09BE\u09AE\u09BE\u09A8","Save all drawings as PDF"))):""),{list:a}}window.VPD3D={fits:nd,roofPlan:_s,mount:Sx,gallery:wx,sheets:Oc,autoRooms:Nc,toCanvas:al,toPdf:Bc,ok:vx,parse:ed,pub3:sd,shape:sr,walls:yd,IMG:td,RAIL:Qu,ROOM:ir};})();
