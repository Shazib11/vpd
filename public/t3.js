(()=>{var fd=0,Gh=1,dd=2;var lr=1,pd=2,Qr=3,Vs=0,Tn=1,Ai=2,Qi=0,Gs=1,ta=2,Hh=3,Wh=4,md=5;var cr=100,gd=101,xd=102,_d=103,vd=104,yd=200,bd=201,Md=202,wd=203,$h=204,Xh=205,Sd=206,Td=207,Ad=208,Ed=209,Cd=210,Rd=211,Id=212,Pd=213,Ld=214,cl=0,hl=1,ul=2,Br=3,fl=4,dl=5,pl=6,ml=7,qh=0,Dd=1,Nd=2,ts=0,Yh=1,Zh=2,Jh=3,Kh=4,jh=5,Qh=6,ea=7;var tu=300,ys=301,Hs=302,hr=303,na=304,zr=1e3,$i=1001,gl=1002,$e=1003,kl=1004;var eu=1005;var pn=1006,Fd=1007;var ur=1008;var ei=1009,nu=1010,iu=1011,to=1012,Bl=1013,ui=1014,Xn=1015,qn=1016,zl=1017,Vl=1018,fr=1020,su=35902,ru=35899,ou=1021,au=1022,Bi=1023,qi=1026,es=1027,Gl=1028,Hl=1029,Ws=1030,Wl=1031;var $l=1033,ia=33776,sa=33777,ra=33778,oa=33779,Xl=35840,ql=35841,Yl=35842,Zl=35843,Jl=36196,Kl=37492,jl=37496,Ql=37488,tc=37489,aa=37490,ec=37491,nc=37808,ic=37809,sc=37810,rc=37811,oc=37812,ac=37813,lc=37814,cc=37815,hc=37816,uc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,_c=36495,vc=36283,yc=36284,la=36285,bc=36286;var Ro=2300,xl=2301,ol=2302,Ph=2303,Lh=2400,Dh=2401,Nh=2402;var Ud=3200;var Mc=0,Od=1,bs="",ln="srgb",Io="srgb-linear",Po="linear",Be="srgb";var al=7680;var kd=519,Bd=512,zd=513,Vd=514,lu=515,Gd=516,Hd=517,cu=518,hu=519,Wd=35044;var uu="300 es",Mi=2e3,Vr=2001;function e0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var n0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(n0.Float16Array=Float16Array);function i0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Gr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $d(){let n=Gr("canvas");return n.style.display="block",n}var Lf={},Hr=null;function fu(...n){let t="THREE."+n.shift();Hr?Hr("log",t,...n):console.log(t,...n)}function Xd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ce(...n){n=Xd(n);let t="THREE."+n.shift();if(Hr)Hr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function oe(...n){n=Xd(n);let t="THREE."+n.shift();if(Hr)Hr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Xi(...n){let t=n.join(" ");t in Lf||(Lf[t]=!0,ce(...n))}function qd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Yd={[cl]:cl,[ul]:pl,[fl]:fl,[Br]:dl,[hl]:hl,[pl]:ul,[ml]:ml,[dl]:Br},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ah=Math.PI/180,_l=180/Math.PI;function ca(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function Re(n,t,e){return Math.max(t,Math.min(e,n))}function s0(n,t){return(n%t+t)%t}function lh(n,t,e){return(1-e)*n+e*t}function wc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function du(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function r0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function o0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=du(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var le=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],x=r[o+2],p=r[o+3];if(f!==p||l!==u||h!==d||c!==x){let m=l*u+h*d+c*x+f*p;m<0&&(u=-u,d=-d,x=-x,p=-p,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+u*a,h=h*g+d*a,c=c*g+x*a,f=f*g+p*a}else{l=l*g+u*a,h=h*g+d*a,c=c*g+x*a,f=f*g+p*a;let y=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=y,h*=y,c*=y,f*=y}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],f=r[o],u=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+c*f+l*d-h*u,t[e+1]=l*x+c*u+h*f-a*d,t[e+2]=h*x+c*d+a*u-l*f,t[e+3]=c*x-a*f-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=u*c*f+h*d*x,this._y=h*d*f-u*c*x,this._z=h*c*x+u*d*f,this._w=h*c*f-u*d*x;break;case"YXZ":this._x=u*c*f+h*d*x,this._y=h*d*f-u*c*x,this._z=h*c*x-u*d*f,this._w=h*c*f+u*d*x;break;case"ZXY":this._x=u*c*f-h*d*x,this._y=h*d*f+u*c*x,this._z=h*c*x+u*d*f,this._w=h*c*f-u*d*x;break;case"ZYX":this._x=u*c*f-h*d*x,this._y=h*d*f+u*c*x,this._z=h*c*x-u*d*f,this._w=h*c*f+u*d*x;break;case"YZX":this._x=u*c*f+h*d*x,this._y=h*d*f+u*c*x,this._z=h*c*x-u*d*f,this._w=h*c*f-u*d*x;break;case"XZY":this._x=u*c*f-h*d*x,this._y=h*d*f-u*c*x,this._z=h*c*x+u*d*f,this._w=h*c*f+u*d*x;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},st=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),c=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*h+o*f-a*c,this.y=i+l*c+a*h-r*f,this.z=s+l*f+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ch.copy(this).projectOnVector(t),this.sub(ch)}reflect(t){return this.sub(ch.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ch=new st,Df=new wi,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],f=i[7],u=i[2],d=i[5],x=i[8],p=s[0],m=s[3],g=s[6],y=s[1],M=s[4],_=s[7],b=s[2],w=s[5],v=s[8];return r[0]=o*p+a*y+l*b,r[3]=o*m+a*M+l*w,r[6]=o*g+a*_+l*v,r[1]=h*p+c*y+f*b,r[4]=h*m+c*M+f*w,r[7]=h*g+c*_+f*v,r[2]=u*p+d*y+x*b,r[5]=u*m+d*M+x*w,r[8]=u*g+d*_+x*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=c*o-a*h,u=a*l-c*r,d=h*r-o*l,x=e*f+i*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/x;return t[0]=f*p,t[1]=(s*h-c*i)*p,t[2]=(a*i-s*o)*p,t[3]=u*p,t[4]=(c*e-s*l)*p,t[5]=(s*r-a*e)*p,t[6]=d*p,t[7]=(i*l-h*e)*p,t[8]=(o*e-i*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(hh.makeScale(t,e)),this}rotate(t){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(hh.makeRotation(-t)),this}translate(t,e){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(hh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},hh=new fe,Nf=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a0(){let n={enabled:!0,workingColorSpace:Io,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=_s(s.r),s.g=_s(s.g),s.b=_s(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=kr(s.r),s.g=kr(s.g),s.b=kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bs?Po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Io]:{primaries:t,whitePoint:i,transfer:Po,toXYZ:Nf,fromXYZ:Ff,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:i,transfer:Be,toXYZ:Nf,fromXYZ:Ff,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),n}var Ce=a0();function _s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var wr,vl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{wr===void 0&&(wr=Gr("canvas")),wr.width=t.width,wr.height=t.height;let s=wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=wr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Gr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_s(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_s(e[i]/255)*255):e[i]=_s(e[i]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},l0=0,Wr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(uh(s[o].image)):r.push(uh(s[o]))}else r=uh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var c0=0,fh=new st,Vn=class n extends Yi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=$i,s=$i,r=pn,o=ur,a=Bi,l=ei,h=n.DEFAULT_ANISOTROPY,c=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=ca(),this.name="",this.source=new Wr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zr:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case gl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zr:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case gl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=tu;Vn.DEFAULT_ANISOTROPY=1;var Ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],x=l[9],p=l[2],m=l[6],g=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-p)<.01&&Math.abs(x-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+p)<.1&&Math.abs(x+m)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,_=(d+1)/2,b=(g+1)/2,w=(c+u)/4,v=(f+p)/4,S=(x+m)/4;return M>_&&M>b?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=v/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=w/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=v/r,s=S/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-x)*(m-x)+(f-p)*(f-p)+(u-c)*(u-c));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(f-p)/y,this.z=(u-c)/y,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yl=class extends Yi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Wr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends yl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lo=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bl=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,h,c,f,u,d,x,p,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,c,f,u,d,x,p,m)}set(t,e,i,s,r,o,a,l,h,c,f,u,d,x,p,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=h,g[6]=c,g[10]=f,g[14]=u,g[3]=d,g[7]=x,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Sr.setFromMatrixColumn(t,0).length(),r=1/Sr.setFromMatrixColumn(t,1).length(),o=1/Sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*c,d=o*f,x=a*c,p=a*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+x*h,e[5]=u-p*h,e[9]=-a*l,e[2]=p-u*h,e[6]=x+d*h,e[10]=o*l}else if(t.order==="YXZ"){let u=l*c,d=l*f,x=h*c,p=h*f;e[0]=u+p*a,e[4]=x*a-d,e[8]=o*h,e[1]=o*f,e[5]=o*c,e[9]=-a,e[2]=d*a-x,e[6]=p+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*c,d=l*f,x=h*c,p=h*f;e[0]=u-p*a,e[4]=-o*f,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*c,e[9]=p-u*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*c,d=o*f,x=a*c,p=a*f;e[0]=l*c,e[4]=x*h-d,e[8]=u*h+p,e[1]=l*f,e[5]=p*h+u,e[9]=d*h-x,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*h,x=a*l,p=a*h;e[0]=l*c,e[4]=p-u*f,e[8]=x*f+d,e[1]=f,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*f+x,e[10]=u-p*f}else if(t.order==="XZY"){let u=o*l,d=o*h,x=a*l,p=a*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+p,e[5]=o*c,e[9]=d*f-x,e[2]=x*f-d,e[6]=a*c,e[10]=p*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(h0,t,u0)}lookAt(t,e,i){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ps.crossVectors(i,oi),Ps.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ps.crossVectors(i,oi)),Ps.normalize(),La.crossVectors(oi,Ps),s[0]=Ps.x,s[4]=La.x,s[8]=oi.x,s[1]=Ps.y,s[5]=La.y,s[9]=oi.y,s[2]=Ps.z,s[6]=La.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],f=i[5],u=i[9],d=i[13],x=i[2],p=i[6],m=i[10],g=i[14],y=i[3],M=i[7],_=i[11],b=i[15],w=s[0],v=s[4],S=s[8],I=s[12],R=s[1],O=s[5],H=s[9],F=s[13],W=s[2],q=s[6],k=s[10],D=s[14],B=s[3],z=s[7],$=s[11],pt=s[15];return r[0]=o*w+a*R+l*W+h*B,r[4]=o*v+a*O+l*q+h*z,r[8]=o*S+a*H+l*k+h*$,r[12]=o*I+a*F+l*D+h*pt,r[1]=c*w+f*R+u*W+d*B,r[5]=c*v+f*O+u*q+d*z,r[9]=c*S+f*H+u*k+d*$,r[13]=c*I+f*F+u*D+d*pt,r[2]=x*w+p*R+m*W+g*B,r[6]=x*v+p*O+m*q+g*z,r[10]=x*S+p*H+m*k+g*$,r[14]=x*I+p*F+m*D+g*pt,r[3]=y*w+M*R+_*W+b*B,r[7]=y*v+M*O+_*q+b*z,r[11]=y*S+M*H+_*k+b*$,r[15]=y*I+M*F+_*D+b*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],x=t[3],p=t[7],m=t[11],g=t[15],y=l*d-h*u,M=a*d-h*f,_=a*u-l*f,b=o*d-h*c,w=o*u-l*c,v=o*f-a*c;return e*(p*y-m*M+g*_)-i*(x*y-m*b+g*w)+s*(x*M-p*b+g*v)-r*(x*_-p*w+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-i*(r*c-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],x=t[12],p=t[13],m=t[14],g=t[15],y=e*a-i*o,M=e*l-s*o,_=e*h-r*o,b=i*l-s*a,w=i*h-r*a,v=s*h-r*l,S=c*p-f*x,I=c*m-u*x,R=c*g-d*x,O=f*m-u*p,H=f*g-d*p,F=u*g-d*m,W=y*F-M*H+_*O+b*R-w*I+v*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/W;return t[0]=(a*F-l*H+h*O)*q,t[1]=(s*H-i*F-r*O)*q,t[2]=(p*v-m*w+g*b)*q,t[3]=(u*w-f*v-d*b)*q,t[4]=(l*R-o*F-h*I)*q,t[5]=(e*F-s*R+r*I)*q,t[6]=(m*_-x*v-g*M)*q,t[7]=(c*v-u*_+d*M)*q,t[8]=(o*H-a*R+h*S)*q,t[9]=(i*R-e*H-r*S)*q,t[10]=(x*w-p*_+g*y)*q,t[11]=(f*_-c*w-d*y)*q,t[12]=(a*I-o*O-l*S)*q,t[13]=(e*O-i*I+s*S)*q,t[14]=(p*M-x*b-m*y)*q,t[15]=(c*b-f*M+u*y)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,f=a+a,u=r*h,d=r*c,x=r*f,p=o*c,m=o*f,g=a*f,y=l*h,M=l*c,_=l*f,b=i.x,w=i.y,v=i.z;return s[0]=(1-(p+g))*b,s[1]=(d+_)*b,s[2]=(x-M)*b,s[3]=0,s[4]=(d-_)*w,s[5]=(1-(u+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(x+M)*v,s[9]=(m-y)*v,s[10]=(1-(u+p))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Sr.set(s[0],s[1],s[2]).length(),a=Sr.set(s[4],s[5],s[6]).length(),l=Sr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Di.copy(this);let h=1/o,c=1/a,f=1/l;return Di.elements[0]*=h,Di.elements[1]*=h,Di.elements[2]*=h,Di.elements[4]*=c,Di.elements[5]*=c,Di.elements[6]*=c,Di.elements[8]*=f,Di.elements[9]*=f,Di.elements[10]*=f,e.setFromRotationMatrix(Di),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Mi,l=!1){let h=this.elements,c=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),x,p;if(l)x=r/(o-r),p=o*r/(o-r);else if(a===Mi)x=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Vr)x=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=p,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Mi,l=!1){let h=this.elements,c=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),x,p;if(l)x=1/(o-r),p=o/(o-r);else if(a===Mi)x=-2/(o-r),p=-(o+r)/(o-r);else if(a===Vr)x=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=x,h[14]=p,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Sr=new st,Di=new ye,h0=new st(0,0,0),u0=new st(1,1,1),Ps=new st,La=new st,oi=new st,Uf=new ye,Of=new wi,vs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Of.setFromEuler(this),this.setFromQuaternion(Of,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vs.DEFAULT_ORDER="XYZ";var $r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},f0=0,kf=new st,Tr=new wi,ds=new ye,Da=new st,Mo=new st,d0=new st,p0=new wi,Bf=new st(1,0,0),zf=new st(0,1,0),Vf=new st(0,0,1),Gf={type:"added"},m0={type:"removed"},Ar={type:"childadded",child:null},dh={type:"childremoved",child:null},ph=!0,mh=!0,Qn=class n extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new st,e=new vs,i=new wi,s=new st(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new fe}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=ph,this.matrixWorldAutoUpdate=mh,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(t,e){return Tr.setFromAxisAngle(t,e),this.quaternion.premultiply(Tr),this}rotateX(t){return this.rotateOnAxis(Bf,t)}rotateY(t){return this.rotateOnAxis(zf,t)}rotateZ(t){return this.rotateOnAxis(Vf,t)}translateOnAxis(t,e){return kf.copy(t).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bf,t)}translateY(t){return this.translateOnAxis(zf,t)}translateZ(t){return this.translateOnAxis(Vf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Da.copy(t):Da.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Mo,Da,this.up):ds.lookAt(Da,Mo,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(ds),this.quaternion.premultiply(Tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gf),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(m0),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gf),Ar.child=t,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,d0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,p0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ph}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ph=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),mh=t}};Qn.DEFAULT_UP=new st(0,1,0);var Sn=class extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},g0={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let p of t.hand.values()){let m=e.getJointPose(p,i),g=this._getHandJoint(h,p);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,x=.005;h.inputState.pinching&&u>d+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Sn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},tr={h:0,s:0,l:0};function gh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ee=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ce.workingColorSpace){if(t=s0(t,1),e=Re(e,0,1),i=Re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=gh(o,r,t+1/3),this.g=gh(o,r,t),this.b=gh(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let i=Zd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_s(t.r),this.g=_s(t.g),this.b=_s(t.b),this}copyLinearToSRGB(t){return this.r=kr(t.r),this.g=kr(t.g),this.b=kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Ce.workingToColorSpace(zn.copy(this),t),Math.round(Re(zn.r*255,0,255))*65536+Math.round(Re(zn.g*255,0,255))*256+Math.round(Re(zn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(zn.copy(this),e);let i=zn.r,s=zn.g,r=zn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=ln){Ce.workingToColorSpace(zn.copy(this),t);let e=zn.r,i=zn.g,s=zn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(tr),Ni.s===0&&(Ni.h=tr.h),tr.s===0&&(tr.h=Ni.h);let i=lh(Ni.h,tr.h,e),s=lh(Ni.s,tr.s,e),r=lh(Ni.l,tr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new ee;ee.NAMES=Zd;var Do=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},rr=class extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new st,ps=new st,xh=new st,ms=new st,Er=new st,Cr=new st,Hf=new st,_h=new st,vh=new st,yh=new st,bh=new Ye,Mh=new Ye,wh=new Ye,No=class n{constructor(t=new st,e=new st,i=new st){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fi.subVectors(t,e),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fi.subVectors(s,e),ps.subVectors(i,e),xh.subVectors(t,e);let o=Fi.dot(Fi),a=Fi.dot(ps),l=Fi.dot(xh),h=ps.dot(ps),c=ps.dot(xh),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(h*l-a*c)*u,x=(o*c-a*l)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(o,ms.y),l.addScaledVector(a,ms.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return bh.setScalar(0),Mh.setScalar(0),wh.setScalar(0),bh.fromBufferAttribute(t,e),Mh.fromBufferAttribute(t,i),wh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bh,r.x),o.addScaledVector(Mh,r.y),o.addScaledVector(wh,r.z),o}static isFrontFacing(t,e,i,s){return Fi.subVectors(i,e),ps.subVectors(t,e),Fi.cross(ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Fi.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Er.subVectors(s,i),Cr.subVectors(r,i),_h.subVectors(t,i);let l=Er.dot(_h),h=Cr.dot(_h);if(l<=0&&h<=0)return e.copy(i);vh.subVectors(t,s);let c=Er.dot(vh),f=Cr.dot(vh);if(c>=0&&f<=c)return e.copy(s);let u=l*f-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(i).addScaledVector(Er,o);yh.subVectors(t,r);let d=Er.dot(yh),x=Cr.dot(yh);if(x>=0&&d<=x)return e.copy(r);let p=d*h-l*x;if(p<=0&&h>=0&&x<=0)return a=h/(h-x),e.copy(i).addScaledVector(Cr,a);let m=c*x-d*f;if(m<=0&&f-c>=0&&d-x>=0)return Hf.subVectors(r,s),a=(f-c)/(f-c+(d-x)),e.copy(s).addScaledVector(Hf,a);let g=1/(m+p+u);return o=p*g,a=u*g,e.copy(i).addScaledVector(Er,o).addScaledVector(Cr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Na.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Na.copy(i.boundingBox)),Na.applyMatrix4(t.matrixWorld),this.union(Na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wo),Fa.subVectors(this.max,wo),Rr.subVectors(t.a,wo),Ir.subVectors(t.b,wo),Pr.subVectors(t.c,wo),!Sh(x0,Rr,Ir,Pr,Fa)))return!1;Ls.subVectors(Ir,Rr),Ds.subVectors(Pr,Ir),er.subVectors(Rr,Pr);let e=[0,-Ls.z,Ls.y,0,-Ds.z,Ds.y,0,-er.z,er.y,Ls.z,0,-Ls.x,Ds.z,0,-Ds.x,er.z,0,-er.x,-Ls.y,Ls.x,0,-Ds.y,Ds.x,0,-er.y,er.x,0];return Sh(e,Rr,Ir,Pr,Fa)?(Ua.crossVectors(Ls,Ds),e=[Ua.x,Ua.y,Ua.z],Sh(e,Rr,Ir,Pr,Fa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new st,new st,new st,new st,new st,new st,new st,new st],Ui=new st,Na=new Zi,Rr=new st,Ir=new st,Pr=new st,Ls=new st,Ds=new st,er=new st,wo=new st,Fa=new st,Ua=new st,nr=new st,x0=[1,0,0,0,1,0,0,0,1];function Sh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){nr.fromArray(n,r);let a=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=t.dot(nr),h=e.dot(nr),c=i.dot(nr);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var dn=new st,Oa=new le,_0=0,li=class extends Yi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wd,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?du(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Oa.fromBufferAttribute(this,e),Oa.applyMatrix3(t),this.setXY(e,Oa.x,Oa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):r0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):o0(t,this.array)}};var Fo=class extends li{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Uo=class extends li{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var cn=class extends li{constructor(t,e,i){super(new Float32Array(t),e,i)}},v0=new Zi,So=new st,Th=new st,Fs=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):v0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;So.subVectors(t,this.center);let e=So.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(So,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(So.copy(t.center).add(Th)),this.expandByPoint(So.copy(t.center).sub(Th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},y0=0,bi=new ye,Ah=new Qn,Lr=new st,ai=new Zi,To=new Zi,Hi=new st,ka=new st,Ba=new st,Si=class n extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e0(t)?Uo:Fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new fe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lr).negate(),this.translate(Lr.x,Lr.y,Lr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new cn(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(ka.addVectors(this.boundingBox.min,ai.min),Ba.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(ka),this.boundingBox.expandByPoint(Ba)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let i=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];To.setFromBufferAttribute(a),this.morphTargetsRelative?(ka.addVectors(ai.min,To.min),Ba.addVectors(ai.max,To.max),ai.expandByPoint(ka),ai.expandByPoint(Ba)):(ai.expandByPoint(To.min),ai.expandByPoint(To.max))}ai.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Hi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Hi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Hi.fromBufferAttribute(a,h),l&&(Lr.fromBufferAttribute(t,h),Hi.add(Lr)),s=Math.max(s,i.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new li(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new st,l[I]=new st;let c=new st,f=new st,u=new st,d=new le,x=new le,p=new le,m=new st,g=new st;function y(I,R,O){h[I]=h[R]=h[O]=1,c.fromBufferAttribute(i,I),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,O),d.fromBufferAttribute(r,I),x.fromBufferAttribute(r,R),p.fromBufferAttribute(r,O),f.sub(c),u.sub(c),x.sub(d),p.sub(d);let H=1/(x.x*p.y-p.x*x.y);isFinite(H)&&(m.copy(f).multiplyScalar(p.y).addScaledVector(u,-x.y).multiplyScalar(H),g.copy(u).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(H),a[I].add(m),a[R].add(m),a[O].add(m),l[I].add(g),l[R].add(g),l[O].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,R=M.length;I<R;++I){let O=M[I],H=O.start,F=O.count;for(let W=H,q=Math.min(t.count,H+F);W<q;W+=3)y(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let _=new st,b=new st,w=new st,v=new st;function S(I){w.fromBufferAttribute(s,I),v.copy(w);let R=a[I];_.copy(R),_.sub(w.multiplyScalar(w.dot(R))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),b.crossVectors(v,R);let H=b.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,H)}for(let I=0,R=i.count;I<R;++I)h[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new li(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new st,r=new st,o=new st,a=new st,l=new st,h=new st,c=new st,f=new st;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,m),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(i,x),l.fromBufferAttribute(i,p),h.fromBufferAttribute(i,m),a.add(c),l.add(c),h.add(c),i.setXYZ(x,a.x,a.y,a.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Hi.fromBufferAttribute(t,e),Hi.normalize(),t.setXYZ(e,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,f=a.normalized,u=new h.constructor(l.length*c),d=0,x=0;for(let p=0,m=l.length;p<m;p++){a.isInterleavedBufferAttribute?d=l[p]*a.data.stride+a.offset:d=l[p]*c;for(let g=0;g<c;g++)u[x++]=h[d++]}return new li(u,c,f)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,f=h.length;c<f;c++){let u=h[c],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){let d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Eh=new st,b0=new st,M0=new fe,Oi=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Eh.subVectors(i,e).cross(b0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||M0.getNormalMatrix(t),s=this.coplanarPoint(Eh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},w0=0,Us=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=Gs,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$h,this.blendDst=Xh,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=al,this.stencilZFail=al,this.stencilZPass=al,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xs=new st,Ch=new st,za=new st,Va=new st,Oo=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ch.copy(t).add(e).multiplyScalar(.5),za.copy(e).sub(t).normalize(),Va.copy(this.origin).sub(Ch);let r=t.distanceTo(e)*.5,o=-this.direction.dot(za),a=Va.dot(this.direction),l=-Va.dot(za),h=Va.lengthSq(),c=Math.abs(1-o*o),f,u,d,x;if(c>0)if(f=o*l-a,u=o*a-l,x=r*c,f>=0)if(u>=-x)if(u<=x){let p=1/c;f*=p,u*=p,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+h}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u<=-x?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=x?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ch).addScaledVector(za,u),d}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(i=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(i=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,x=e.x-o.x,p=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,M=i.z-o.z,_=Math.abs(l),b=Math.abs(h),w=Math.abs(c),v,S,I,R,O,H,F,W,q,k,D,B;if(_>=b&&_>=w?(I=l,H=f,q=x,B=g,l>=0?(v=h,S=c,R=u,O=d,F=p,W=m,k=y,D=M):(v=c,S=h,R=d,O=u,F=m,W=p,k=M,D=y)):b>=w?(I=h,H=u,q=p,B=y,h>=0?(v=c,S=l,R=d,O=f,F=m,W=x,k=M,D=g):(v=l,S=c,R=f,O=d,F=x,W=m,k=g,D=M)):(I=c,H=d,q=m,B=M,c>=0?(v=l,S=h,R=f,O=u,F=x,W=p,k=g,D=y):(v=h,S=l,R=u,O=f,F=p,W=x,k=y,D=g)),I===0)return null;let z=v/I,$=S/I,pt=1/I,bt=R-z*H,_t=O-$*H,at=F-z*q,Tt=W-$*q,At=k-z*B,Et=D-$*B,xt=At*Tt-Et*at,Ut=bt*Et-_t*At,ae=at*_t-Tt*bt;if(s){if(xt<0||Ut<0||ae<0)return null}else if((xt<0||Ut<0||ae<0)&&(xt>0||Ut>0||ae>0))return null;let zt=xt+Ut+ae;if(zt===0)return null;let Kt=pt*(xt*H+Ut*q+ae*B);return(zt>0?Kt<0:Kt>0)?null:this.at(Kt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ji=class extends Us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wf=new ye,ir=new Oo,Ga=new Fs,$f=new st,Ha=new st,Wa=new st,$a=new st,Xf=new st,qf=new st,Yf=new st,Xa=new le,qa=new le,Ya=new le,Rh=new Ye,Za=new Ye,Zf=new st,Ja=new st,Xe=class extends Qn{constructor(t=new Si,e=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Za.setScalar(0);for(let h=0,c=o.length;h<c;h++){let f=l[h];f!==0&&(Rh.fromBufferAttribute(o[h],e),a?Za.addScaledVector(Rh,f):Za.addScaledVector(Rh.sub(i),f))}i.add(Za)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),ir.copy(t.ray).recast(t.near),!(Ga.containsPoint(ir.origin)===!1&&(ir.intersectSphere(Ga,$f)===null||ir.origin.distanceToSquared($f)>(t.far-t.near)**2))&&(Wf.copy(r).invert(),ir.copy(t.ray).applyMatrix4(Wf),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ir)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,p=u.length;x<p;x++){let m=u[x],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=M;_<b;_+=3){let w=a.getX(_),v=a.getX(_+1),S=a.getX(_+2);s=Ka(this,g,t,i,h,c,f,w,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),p=Math.min(a.count,d.start+d.count);for(let m=x,g=p;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);s=Ka(this,o,t,i,h,c,f,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,p=u.length;x<p;x++){let m=u[x],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=M;_<b;_+=3){let w=_,v=_+1,S=_+2;s=Ka(this,g,t,i,h,c,f,w,v,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),p=Math.min(l.count,d.start+d.count);for(let m=x,g=p;m<g;m+=3){let y=m,M=m+1,_=m+2;s=Ka(this,o,t,i,h,c,f,y,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function S0(n,t,e,i,s,r,o,a){let l;if(t.side===Tn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Vs,a),l===null)return null;Ja.copy(a),Ja.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Ja);return h<e.near||h>e.far?null:{distance:h,point:Ja.clone(),object:n}}function Ka(n,t,e,i,s,r,o,a,l,h){n.getVertexAttribute("position",a,Ha),n.getVertexAttribute("position",l,Wa),n.getVertexAttribute("position",h,$a);let c=S0(n,t,e,i,Ha,Wa,$a,Zf);if(c){let f=new st;No.getBarycoord(Zf,Ha,Wa,$a,f),s&&(n.getVertexAttribute("uv",a,Xa),n.getVertexAttribute("uv",l,qa),n.getVertexAttribute("uv",h,Ya),c.uv=new le().addScaledVector(Xa,f.x).addScaledVector(qa,f.y).addScaledVector(Ya,f.z)),r&&(n.getVertexAttribute("uv1",a,Xa),n.getVertexAttribute("uv1",l,qa),n.getVertexAttribute("uv1",h,Ya),c.uv1=new le().addScaledVector(Xa,f.x).addScaledVector(qa,f.y).addScaledVector(Ya,f.z)),o&&(n.getVertexAttribute("normal",a,Xf),n.getVertexAttribute("normal",l,qf),n.getVertexAttribute("normal",h,Yf),c.normal=new st().addScaledVector(Xf,f.x).addScaledVector(qf,f.y).addScaledVector(Yf,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new st,materialIndex:0};No.getNormal(Ha,Wa,$a,u.normal),c.face=u,c.barycoord=f}return c}var ko=class extends Vn{constructor(t=null,e=1,i=1,s,r,o,a,l,h=$e,c=$e,f,u){super(null,o,a,l,h,c,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bo=class extends li{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Dr=new ye,Jf=new ye,ja=[],Kf=new Zi,T0=new ye,Ao=new Xe,Eo=new Fs,zo=class extends Xe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,T0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),Kf.copy(t.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Kf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Dr),Eo.copy(t.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(Eo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Eo.copy(this.boundingSphere),Eo.applyMatrix4(i),t.ray.intersectsSphere(Eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Jf.multiplyMatrices(i,Dr),Ao.matrixWorld=Jf,Ao.raycast(t,ja);for(let o=0,a=ja.length;o<a;o++){let l=ja[o];l.instanceId=r,l.object=this,e.push(l)}ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Bo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ko(new Float32Array(s*this.count),s,this.count,Gl,Xn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<i.length;h++)o+=i[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},sr=new Fs,A0=new le(.5,.5),Qa=new st,Os=class{constructor(t=new Oi,e=new Oi,i=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],f=r[5],u=r[6],d=r[7],x=r[8],p=r[9],m=r[10],g=r[11],y=r[12],M=r[13],_=r[14],b=r[15];if(s[0].setComponents(h-o,d-c,g-x,b-y).normalize(),s[1].setComponents(h+o,d+c,g+x,b+y).normalize(),s[2].setComponents(h+a,d+f,g+p,b+M).normalize(),s[3].setComponents(h-a,d-f,g-p,b-M).normalize(),i)s[4].setComponents(l,u,m,_).normalize(),s[5].setComponents(h-l,d-u,g-m,b-_).normalize();else if(s[4].setComponents(h-l,d-u,g-m,b-_).normalize(),e===Mi)s[5].setComponents(h+l,d+u,g+m,b+_).normalize();else if(e===Vr)s[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(t){sr.center.set(0,0,0);let e=A0.distanceTo(t.center);return sr.radius=.7071067811865476+e,sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Qa.x=s.normal.x>0?t.max.x:t.min.x,Qa.y=s.normal.y>0?t.max.y:t.min.y,Qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jf=new ye,Ml=class n{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Os),i[s].setFromProjectionMatrix(jf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Os),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Vo=class extends Vn{constructor(t=[],e=ys,i,s,r,o,a,l,h,c){super(t,e,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ki=class extends Vn{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Vn{constructor(t,e,i=ui,s,r,o,a=$e,l=$e,h,c=qi,f=1){if(c!==qi&&c!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Wr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Go=class extends ki{constructor(t,e=ui,i=ys,s,r,o=$e,a=$e,l,h=qi){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,i,s,r,o,a,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ho=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ji=class n extends Si{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],f=[],u=0,d=0;x("z","y","x",-1,-1,i,e,t,o,r,0),x("z","y","x",1,-1,i,e,-t,o,r,1),x("x","z","y",1,1,t,i,e,s,o,2),x("x","z","y",1,-1,t,i,-e,s,o,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(h,3)),this.setAttribute("normal",new cn(c,3)),this.setAttribute("uv",new cn(f,2));function x(p,m,g,y,M,_,b,w,v,S,I){let R=_/v,O=b/S,H=_/2,F=b/2,W=w/2,q=v+1,k=S+1,D=0,B=0,z=new st;for(let $=0;$<k;$++){let pt=$*O-F;for(let bt=0;bt<q;bt++){let _t=bt*R-H;z[p]=_t*y,z[m]=pt*M,z[g]=W,h.push(z.x,z.y,z.z),z[p]=0,z[m]=0,z[g]=w>0?1:-1,c.push(z.x,z.y,z.z),f.push(bt/v),f.push(1-$/S),D+=1}}for(let $=0;$<S;$++)for(let pt=0;pt<v;pt++){let bt=u+pt+q*$,_t=u+pt+q*($+1),at=u+(pt+1)+q*($+1),Tt=u+(pt+1)+q*$;l.push(bt,_t,Tt),l.push(_t,at,Tt),B+=6}a.addGroup(d,B,I),d+=B,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wo=class n extends Si{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new st,c=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,l.push(c.x,c.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new cn(o,3)),this.setAttribute("normal",new cn(a,3)),this.setAttribute("uv",new cn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function E0(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Jd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(i&&(r=L0(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let c=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],x=n[u+1];d<a&&(a=d),x<l&&(l=x),d>c&&(c=d),x>f&&(f=x)}h=Math.max(c-a,f-l),h=h!==0?32767/h:0}return $o(r,o,e,a,l,h,0),o}function Jd(n,t,e,i,s){let r;if(s===H0(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Qf(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Qf(o/i|0,n[o],n[o+1],r);return r&&qr(r,r.next)&&(qo(r),r=r.next),r}function or(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(qr(e,e.next)||nn(e.prev,e,e.next)===0)){if(qo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function $o(n,t,e,i,s,r,o){if(!n)return;!o&&r&&O0(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,h=n.next;if(r?R0(n,i,s,r):C0(n)){t.push(l.i,n.i,h.i),qo(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=I0(or(n),t),$o(n,t,e,i,s,r,2)):o===2&&P0(n,t,e,i,s,r):$o(or(n),t,e,i,s,r,1);break}}}function C0(n){let t=n.prev,e=n,i=n.next;if(nn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,h=i.y,c=Math.min(s,r,o),f=Math.min(a,l,h),u=Math.max(s,r,o),d=Math.max(a,l,h),x=i.next;for(;x!==t;){if(x.x>=c&&x.x<=u&&x.y>=f&&x.y<=d&&Co(s,a,r,l,o,h,x.x,x.y)&&nn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function R0(n,t,e,i){let s=n.prev,r=n,o=n.next;if(nn(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,f=r.y,u=o.y,d=Math.min(a,l,h),x=Math.min(c,f,u),p=Math.max(a,l,h),m=Math.max(c,f,u),g=Fh(d,x,t,e,i),y=Fh(p,m,t,e,i),M=n.prevZ,_=n.nextZ;for(;M&&M.z>=g&&_&&_.z<=y;){if(M.x>=d&&M.x<=p&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&Co(a,c,l,f,h,u,M.x,M.y)&&nn(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=d&&_.x<=p&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Co(a,c,l,f,h,u,_.x,_.y)&&nn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=p&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&Co(a,c,l,f,h,u,M.x,M.y)&&nn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=p&&_.y>=x&&_.y<=m&&_!==s&&_!==o&&Co(a,c,l,f,h,u,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function I0(n,t){let e=n;do{let i=e.prev,s=e.next.next;!qr(i,s)&&jd(i,e,e.next,s)&&Xo(i,s)&&Xo(s,i)&&(t.push(i.i,e.i,s.i),qo(e),qo(e.next),e=n=s),e=e.next}while(e!==n);return or(e)}function P0(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&z0(o,a)){let l=Qd(o,a);o=or(o,o.next),l=or(l,l.next),$o(o,t,e,i,s,r,0),$o(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function L0(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,h=Jd(n,a,l,i,!1);h===h.next&&(h.steiner=!0),s.push(B0(h))}s.sort(D0);for(let r=0;r<s.length;r++)e=N0(s[r],e);return e}function D0(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function N0(n,t){let e=F0(n,t);if(!e)return t;let i=Qd(e,n);return or(i,i.next),or(e,e.next)}function F0(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(qr(n,e))return e;do{if(qr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,h=o.y,c=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Kd(s<h?i:r,s,l,h,s<h?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Xo(e,n)&&(f<c||f===c&&(e.x>o.x||e.x===o.x&&U0(o,e)))&&(o=e,c=f)}e=e.next}while(e!==a);return o}function U0(n,t){return nn(n.prev,n,t.prev)<0&&nn(t.next,n,n.next)<0}function O0(n,t,e,i){let s=n;do s.z===0&&(s.z=Fh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,k0(s)}function k0(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Fh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function B0(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Kd(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Co(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Kd(n,t,e,i,s,r,o,a)}function z0(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!V0(n,t)&&(Xo(n,t)&&Xo(t,n)&&G0(n,t)&&(nn(n.prev,n,t.prev)||nn(n,t.prev,t))||qr(n,t)&&nn(n.prev,n,n.next)>0&&nn(t.prev,t,t.next)>0)}function nn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function qr(n,t){return n.x===t.x&&n.y===t.y}function jd(n,t,e,i){let s=el(nn(n,t,e)),r=el(nn(n,t,i)),o=el(nn(e,i,n)),a=el(nn(e,i,t));return!!(s!==r&&o!==a||s===0&&tl(n,e,t)||r===0&&tl(n,i,t)||o===0&&tl(e,n,i)||a===0&&tl(e,t,i))}function tl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function el(n){return n>0?1:n<0?-1:0}function V0(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&jd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Xo(n,t){return nn(n.prev,n,n.next)<0?nn(n,t,n.next)>=0&&nn(n,n.prev,t)>=0:nn(n,t,n.prev)<0||nn(n,n.next,t)<0}function G0(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Qd(n,t){let e=Uh(n.i,n.x,n.y),i=Uh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Qf(n,t,e,i){let s=Uh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function qo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function H0(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Oh=class{static triangulate(t,e,i=2){return E0(t,e,i)}},Yo=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];td(t),ed(i,t);let o=t.length;e.forEach(td);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ed(i,e[l]);let a=Oh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function td(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ed(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ci=class n extends Si{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,f=t/a,u=e/l,d=[],x=[],p=[],m=[];for(let g=0;g<c;g++){let y=g*u-o;for(let M=0;M<h;M++){let _=M*f-r;x.push(_,-y,0),p.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+h*g,_=y+h*(g+1),b=y+1+h*(g+1),w=y+1+h*g;d.push(M,_,w),d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new cn(x,3)),this.setAttribute("normal",new cn(p,3)),this.setAttribute("uv",new cn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Yr=class n extends Si{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],f=new st,u=new st,d=[],x=[],p=[],m=[];for(let g=0;g<=i;g++){let y=[],M=g/i,_=o+M*a,b=t*Math.cos(_),w=Math.sqrt(t*t-b*b),v=0;g===0&&o===0?v=.5/e:g===i&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let I=S/e,R=s+I*r;f.x=-w*Math.cos(R),f.y=b,f.z=w*Math.sin(R),x.push(f.x,f.y,f.z),u.copy(f).normalize(),p.push(u.x,u.y,u.z),m.push(I+v,1-M),y.push(h++)}c.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let M=c[g][y+1],_=c[g][y],b=c[g+1][y],w=c[g+1][y+1];(g!==0||o>0)&&d.push(M,_,w),(g!==i-1||l<Math.PI)&&d.push(_,b,w)}this.setIndex(d),this.setAttribute("position",new cn(x,3)),this.setAttribute("normal",new cn(p,3)),this.setAttribute("uv",new cn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function dr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(nd(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(nd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Gn(n){let t={};for(let e=0;e<n.length;e++){let i=dr(n[e]);for(let s in i)t[s]=i[s]}return t}function nd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function W0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var tp={clone:dr,merge:Gn},$0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$0,this.fragmentShader=X0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=W0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ee().setHex(s.value);break;case"v2":this.uniforms[i].value=new le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new st().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wl=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ti=class extends Us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Sl=class extends Us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tl=class extends Us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function nl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ks=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Al=class extends ks{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Dh:r=t,a=2*e-i;break;case Nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Dh:o=t,l=2*i-e;break;case Nh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),p=x*x,m=p*x,g=-u*m+2*u*p-u*x,y=(1+u)*m+(-1.5-2*u)*p+(-.5+u)*x+1,M=(-1-d)*m+(1.5+d)*p+.5*x,_=d*m-d*p;for(let b=0;b!==a;++b)r[b]=g*o[c+b]+y*o[h+b]+M*o[l+b]+_*o[f+b];return r}},El=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(s-e),f=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*f+o[l+u]*c;return r}},Cl=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rl=class extends ks{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,f=this.outTangents;if(!c||!f){let x=(i-e)/(s-e),p=1-x;for(let m=0;m!==a;++m)r[m]=o[h+m]*p+o[l+m]*x;return r}let u=a*2,d=t-1;for(let x=0;x!==a;++x){let p=o[h+x],m=o[l+x],g=d*u+x*2,y=f[g],M=f[g+1],_=t*u+x*2,b=c[_],w=c[_+1],v=Y0(i,e,y,b,s);r[x]=ep(v,p,M,w,m)}return r}};function ep(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function q0(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Y0(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=ep(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=q0(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),nl(t.settings)&&(i.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ro:e=this.InterpolantFactoryMethodDiscrete;break;case xl:e=this.InterpolantFactoryMethodLinear;break;case ol:e=this.InterpolantFactoryMethodSmooth;break;case Ph:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return xl;case this.InterpolantFactoryMethodSmooth:return ol;case this.InterpolantFactoryMethodBezier:return Ph}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;nl(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;nl(this.settings)&&(sd(this.settings.inTangents,t),sd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&i0(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){oe("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ol,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let x=0;x!==i;++x){let p=e[f+x];if(p!==e[u+x]||p!==e[d+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,nl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function id(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function sd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=xl;var Bs=class extends hi{constructor(t,e,i){super(t,e,i)}};Bs.prototype.ValueTypeName="bool";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Ro;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Il.prototype.ValueTypeName="color";var Pl=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Pl.prototype.ValueTypeName="number";var Ll=class extends ks{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)wi.slerpFlat(r,0,o,h-a,o,h,l);return r}},Zo=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var zs=class extends hi{constructor(t,e,i){super(t,e,i)}};zs.prototype.ValueTypeName="string";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ro;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Dl.prototype.ValueTypeName="vector";var ll={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(rd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!rd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function rd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Nl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let d=h[f],x=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new Nl,Zr=class{constructor(t){this.manager=t!==void 0?t:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=new WeakMap,Fl=class extends Zr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=ll.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Fr.get(o);f===void 0&&(f=[],Fr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Gr("img");function l(){c(),e&&e(this);let f=Fr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Fr.delete(this),r.manager.itemEnd(t)}function h(f){c(),s&&s(f),ll.remove(`image:${t}`);let u=Fr.get(this)||[];for(let d=0;d<u.length;d++){let x=u[d];x.onError&&x.onError(f)}Fr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ll.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Jo=class extends Zr{constructor(t){super(t)}load(t,e,i,s){let r=new Vn,o=new Fl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Ko=class extends Qn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},jo=class extends Ko{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ih=new ye,od=new st,ad=new st,Ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;od.setFromMatrixPosition(t.matrixWorld),e.position.copy(od),ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ad),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ih.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ih,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Vr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(Ih)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},il=new st,sl=new wi,Wi=new st,Qo=class extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(il,sl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(il,sl,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(il,sl,Wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ns=new st,ld=new le,cd=new le,$n=class extends Qo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_l*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ah*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _l*2*Math.atan(Math.tan(ah*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z),Ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ns.x,Ns.y).multiplyScalar(-t/Ns.z)}getViewSize(t,e){return this.getViewBounds(t,ld,cd),e.subVectors(cd,ld)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ah*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ar=class extends Qo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},kh=class extends Ul{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Jr=class extends Ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.target=new Qn,this.shadow=new kh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ur=-90,Or=1,Kr=class extends Qn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $n(Ur,Or,t,e);s.layers=this.layers,this.add(s);let r=new $n(Ur,Or,t,e);r.layers=this.layers,this.add(r);let o=new $n(Ur,Or,t,e);o.layers=this.layers,this.add(o);let a=new $n(Ur,Or,t,e);a.layers=this.layers,this.add(a);let l=new $n(Ur,Or,t,e);l.layers=this.layers,this.add(l);let h=new $n(Ur,Or,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Vr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let p=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=p,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(f,u,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Ol=class extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mu="\\[\\]\\.:\\/",Z0=new RegExp("["+mu+"]","g"),gu="[^"+mu+"]",J0="[^"+mu.replace("\\.","")+"]",K0=/((?:WC+[\/:])*)/.source.replace("WC",gu),j0=/(WCOD+)?/.source.replace("WCOD",J0),Q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gu),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gu),eg=new RegExp("^"+K0+j0+Q0+tg+"$"),ng=["material","materials","bones","map"],rl=["__proto__","constructor","prototype"],Bh=class{constructor(t,e,i){let s=i||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(t){let e=eg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(rl.includes(i)||rl.includes(e.objectIndex)||rl.includes(s)||rl.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Bh;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cb=new Float32Array(1);var hd=new ye,jr=class{constructor(t,e,i=0,s=1/0){this.ray=new Oo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new $r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hd),this}intersectObject(t,e=!0,i=[]){return zh(t,this,i,e),i.sort(ud),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)zh(t[s],this,i,e);return i.sort(ud),i}};function ud(n,t){return n.distance-t.distance}function zh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)zh(r[o],t,e,!0)}}var Vh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function xu(n,t,e,i){let s=ig(i);switch(e){case ou:return n*t;case Gl:return n*t/s.components*s.byteLength;case Hl:return n*t/s.components*s.byteLength;case Ws:return n*t*2/s.components*s.byteLength;case Wl:return n*t*2/s.components*s.byteLength;case au:return n*t*3/s.components*s.byteLength;case Bi:return n*t*4/s.components*s.byteLength;case $l:return n*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ra:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:case Zl:return Math.max(n,16)*Math.max(t,8)/4;case Xl:case Yl:return Math.max(n,8)*Math.max(t,8)/2;case Jl:case Kl:case Ql:case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case jl:case aa:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case rc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case pc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case gc:case xc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vc:case yc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case la:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ig(n){switch(n){case ei:case nu:return{byteLength:1,components:1};case to:case iu:case qn:return{byteLength:2,components:1};case zl:case Vl:return{byteLength:2,components:4};case ui:case Bl:case Xn:return{byteLength:4,components:1};case su:case ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Sp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function rg(n){let t=new WeakMap;function e(l,h){let c=l.array,f=l.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(h,d),n.bufferData(h,c,f),l.onUploadCallback();let x;if(c instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=n.HALF_FLOAT;else if(c instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=n.SHORT;else if(c instanceof Uint32Array)x=n.UNSIGNED_INT;else if(c instanceof Int32Array)x=n.INT;else if(c instanceof Int8Array)x=n.BYTE;else if(c instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,h,c){let f=h.array,u=h.updateRanges;if(n.bindBuffer(c,l),u.length===0)n.bufferSubData(c,0,f);else{u.sort(s);let d=0;for(let x=1;x<u.length;x++){let p=u[d],m=u[x];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++d,u[d]=m)}u.length=d+1;for(let x=0,p=u.length;x<p;x++){let m=u[x];n.bufferSubData(c,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(n.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,h),c.version=l.version}}return{get:r,remove:o,update:a}}var og=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ag=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Og=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xg=`#ifdef USE_GRADIENTMAP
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
}`,qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kg=`#ifdef USE_ANISOTROPY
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nx=`PhysicalMaterial material;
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
#endif`,ix=`uniform sampler2D dfgLUT;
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
}`,sx=`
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
#endif`,rx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,px=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mx=`#if defined( USE_POINTS_UV )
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
#endif`,gx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_x=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vx=`#if defined( USE_MORPHCOLORS )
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
#endif`,yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cx=`#ifdef USE_NORMALMAP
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
#endif`,Rx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Px=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wx=`float getShadowMask() {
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
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yx=`#ifdef USE_SKINNING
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
#endif`,Zx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qx=`#ifdef USE_TRANSMISSION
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
#endif`,t1=`#ifdef USE_TRANSMISSION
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
#endif`,e1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,r1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,o1=`uniform sampler2D t2D;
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
}`,a1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l1=`uniform float backgroundBlurriness;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`#include <common>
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
}`,f1=`#if DEPTH_PACKING == 3200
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
}`,d1=`#define DISTANCE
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
}`,p1=`#define DISTANCE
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
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`uniform float scale;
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
}`,_1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,y1=`uniform vec3 diffuse;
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
}`,b1=`#define LAMBERT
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
}`,M1=`#define LAMBERT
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
}`,w1=`#define MATCAP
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
}`,S1=`#define MATCAP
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
}`,T1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,E1=`#define PHONG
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
}`,C1=`#define PHONG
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
}`,R1=`#define STANDARD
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
}`,I1=`#define STANDARD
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
}`,P1=`#define TOON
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
}`,L1=`#define TOON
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
}`,D1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,U1=`uniform vec3 color;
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
}`,O1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:og,alphahash_pars_fragment:ag,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:fg,aomap_pars_fragment:dg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:xg,bsdfs:_g,iridescence_fragment:vg,bumpmap_pars_fragment:yg,clipping_planes_fragment:bg,clipping_planes_pars_fragment:Mg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Sg,color_fragment:Tg,color_pars_fragment:Ag,color_pars_vertex:Eg,color_vertex:Cg,common:Rg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Pg,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ng,colorspace_fragment:Fg,colorspace_pars_fragment:Ug,envmap_fragment:Og,envmap_common_pars_fragment:kg,envmap_pars_fragment:Bg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Kg,envmap_vertex:Vg,fog_vertex:Gg,fog_pars_vertex:Hg,fog_fragment:Wg,fog_pars_fragment:$g,gradientmap_pars_fragment:Xg,lightmap_pars_fragment:qg,lights_lambert_fragment:Yg,lights_lambert_pars_fragment:Zg,lights_pars_begin:Jg,lights_toon_fragment:jg,lights_toon_pars_fragment:Qg,lights_phong_fragment:tx,lights_phong_pars_fragment:ex,lights_physical_fragment:nx,lights_physical_pars_fragment:ix,lights_fragment_begin:sx,lights_fragment_maps:rx,lights_fragment_end:ox,lightprobes_pars_fragment:ax,logdepthbuf_fragment:lx,logdepthbuf_pars_fragment:cx,logdepthbuf_pars_vertex:hx,logdepthbuf_vertex:ux,map_fragment:fx,map_pars_fragment:dx,map_particle_fragment:px,map_particle_pars_fragment:mx,metalnessmap_fragment:gx,metalnessmap_pars_fragment:xx,morphinstance_vertex:_x,morphcolor_vertex:vx,morphnormal_vertex:yx,morphtarget_pars_vertex:bx,morphtarget_vertex:Mx,normal_fragment_begin:wx,normal_fragment_maps:Sx,normal_pars_fragment:Tx,normal_pars_vertex:Ax,normal_vertex:Ex,normalmap_pars_fragment:Cx,clearcoat_normal_fragment_begin:Rx,clearcoat_normal_fragment_maps:Ix,clearcoat_pars_fragment:Px,iridescence_pars_fragment:Lx,opaque_fragment:Dx,packing:Nx,premultiplied_alpha_fragment:Fx,project_vertex:Ux,dithering_fragment:Ox,dithering_pars_fragment:kx,roughnessmap_fragment:Bx,roughnessmap_pars_fragment:zx,shadowmap_pars_fragment:Vx,shadowmap_pars_vertex:Gx,shadowmap_vertex:Hx,shadowmask_pars_fragment:Wx,skinbase_vertex:$x,skinning_pars_vertex:Xx,skinning_vertex:qx,skinnormal_vertex:Yx,specularmap_fragment:Zx,specularmap_pars_fragment:Jx,tonemapping_fragment:Kx,tonemapping_pars_fragment:jx,transmission_fragment:Qx,transmission_pars_fragment:t1,uv_pars_fragment:e1,uv_pars_vertex:n1,uv_vertex:i1,worldpos_vertex:s1,background_vert:r1,background_frag:o1,backgroundCube_vert:a1,backgroundCube_frag:l1,cube_vert:c1,cube_frag:h1,depth_vert:u1,depth_frag:f1,distance_vert:d1,distance_frag:p1,equirect_vert:m1,equirect_frag:g1,linedashed_vert:x1,linedashed_frag:_1,meshbasic_vert:v1,meshbasic_frag:y1,meshlambert_vert:b1,meshlambert_frag:M1,meshmatcap_vert:w1,meshmatcap_frag:S1,meshnormal_vert:T1,meshnormal_frag:A1,meshphong_vert:E1,meshphong_frag:C1,meshphysical_vert:R1,meshphysical_frag:I1,meshtoon_vert:P1,meshtoon_frag:L1,points_vert:D1,points_frag:N1,shadow_vert:F1,shadow_frag:U1,sprite_vert:O1,sprite_frag:k1},fa=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:dr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:Qi});r.uniforms.tEquirect.value=e;let o=new Xe(s,r),a=e.minFilter;return e.minFilter===ur&&(e.minFilter=pn),new Kr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ac=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new Xe(new ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ys||t.mapping===Hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ec(n,t,e){return new fa(n,{minFilter:ur,generateMipmaps:t,type:qn,colorSpace:Io,depthBuffer:e})}function io(n,t,e){return new ti({name:n,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Tn,blending:Qi,depthTest:!1,depthWrite:!1})}function ip(n){return io(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(n){return io(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var B1=256,rp=256,z1=512,yu=class{constructor(t){this._cubeMapGenerator=new Ac(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(wc(6/r),16),B1),a=Math.min(2*o,rp),l=2/a,h=2/o,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ec(o,!1,!1),i.texture.minFilter=pn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=V1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ys||t.mapping===Hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wc(s),rp),z1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function V1(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},is={basic:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Gn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Gn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Gn([Gt.points,Gt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Gn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Gn([Gt.common,Gt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Gn([Gt.sprite,Gt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Gn([Gt.common,Gt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Gn([Gt.lights,Gt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};is.physical={uniforms:Gn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var Sc={r:0,b:0,g:0},G1=new ye,Tp=new fe;Tp.set(-1,0,0,0,1,0,0,0,1);function H1(n,t,e,i,s,r){let o=new ee(0),a=s===!0?0:1,l,h,c=null,f=0,u=null,d=new WeakMap,x=null;function p(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let v=w.mapping;(v===ys||v===Hs||v===hr||v===na)&&b.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(b):w=t.get(w)}return w}function m(b){let w=b.background,v=d.get(b);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(b,v));let S=b.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==S){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new yu(n)),v.renderTarget=x.fromTexture(w,S,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function g(b){let w=!1,v=p(b);v===null?M(o,a):v&&v.isColor&&(M(v,1),w=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(b,w){let v=p(w);v&&v.isCubeTexture?(h===void 0&&(h=new Xe(new ji(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:dr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Tp),h.material.toneMapped=Ce.getTransfer(v.colorSpace)!==Be,(c!==v||f!==v.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,c=v,f=v.version,u=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Xe(new ci(2,2),new ti({name:"BackgroundMaterial",uniforms:dr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(v.colorSpace)!==Be,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(c!==v||f!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,c=v,f=v.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function M(b,w){b.getRGB(Sc,pu(n)),e.buffers.color.setClear(Sc.r,Sc.g,Sc.b,w,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(b,w=1){o.set(b),a=w,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,M(o,a)},render:g,addToRenderList:y,dispose:_}}function W1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(O,H,F,W,q){let k=!1,D=f(O,W,F,H);r!==D&&(r=D,h(r.object)),k=d(O,W,F,q),k&&x(O,W,F,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,_(O,H,F,W),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function h(O){return n.bindVertexArray(O)}function c(O){return n.deleteVertexArray(O)}function f(O,H,F,W){let q=W.wireframe===!0,k=i[H.id];k===void 0&&(k={},i[H.id]=k);let D=O.isInstancedMesh===!0?O.id:0,B=k[D];B===void 0&&(B={},k[D]=B);let z=B[F.id];z===void 0&&(z={},B[F.id]=z);let $=z[q];return $===void 0&&($=u(l()),z[q]=$),$}function u(O){let H=[],F=[],W=[];for(let q=0;q<e;q++)H[q]=0,F[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:W,object:O,attributes:{},index:null}}function d(O,H,F,W){let q=r.attributes,k=H.attributes,D=0,B=F.getAttributes();for(let z in B)if(B[z].location>=0){let pt=q[z],bt=k[z];if(bt===void 0&&(z==="instanceMatrix"&&O.instanceMatrix&&(bt=O.instanceMatrix),z==="instanceColor"&&O.instanceColor&&(bt=O.instanceColor)),pt===void 0||pt.attribute!==bt||bt&&pt.data!==bt.data)return!0;D++}return r.attributesNum!==D||r.index!==W}function x(O,H,F,W){let q={},k=H.attributes,D=0,B=F.getAttributes();for(let z in B)if(B[z].location>=0){let pt=k[z];pt===void 0&&(z==="instanceMatrix"&&O.instanceMatrix&&(pt=O.instanceMatrix),z==="instanceColor"&&O.instanceColor&&(pt=O.instanceColor));let bt={};bt.attribute=pt,pt&&pt.data&&(bt.data=pt.data),q[z]=bt,D++}r.attributes=q,r.attributesNum=D,r.index=W}function p(){let O=r.newAttributes;for(let H=0,F=O.length;H<F;H++)O[H]=0}function m(O){g(O,0)}function g(O,H){let F=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;F[O]=1,W[O]===0&&(n.enableVertexAttribArray(O),W[O]=1),q[O]!==H&&(n.vertexAttribDivisor(O,H),q[O]=H)}function y(){let O=r.newAttributes,H=r.enabledAttributes;for(let F=0,W=H.length;F<W;F++)H[F]!==O[F]&&(n.disableVertexAttribArray(F),H[F]=0)}function M(O,H,F,W,q,k,D){D===!0?n.vertexAttribIPointer(O,H,F,q,k):n.vertexAttribPointer(O,H,F,W,q,k)}function _(O,H,F,W){p();let q=W.attributes,k=F.getAttributes(),D=H.defaultAttributeValues;for(let B in k){let z=k[B];if(z.location>=0){let $=q[B];if($===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&($=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&($=O.instanceColor)),$!==void 0){let pt=$.normalized,bt=$.itemSize,_t=t.get($);if(_t===void 0)continue;let at=_t.buffer,Tt=_t.type,At=_t.bytesPerElement,Et=Tt===n.INT||Tt===n.UNSIGNED_INT||$.gpuType===Bl;if($.isInterleavedBufferAttribute){let xt=$.data,Ut=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ae=$.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let zt=0;zt<z.locationSize;zt++)g(z.location+zt,xt.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let zt=0;zt<z.locationSize;zt++)m(z.location+zt);n.bindBuffer(n.ARRAY_BUFFER,at);for(let zt=0;zt<z.locationSize;zt++)M(z.location+zt,bt/z.locationSize,Tt,pt,Ut*At,(ae+bt/z.locationSize*zt)*At,Et)}else{if($.isInstancedBufferAttribute){for(let xt=0;xt<z.locationSize;xt++)g(z.location+xt,$.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xt=0;xt<z.locationSize;xt++)m(z.location+xt);n.bindBuffer(n.ARRAY_BUFFER,at);for(let xt=0;xt<z.locationSize;xt++)M(z.location+xt,bt/z.locationSize,Tt,pt,bt*At,bt/z.locationSize*xt*At,Et)}}else if(D!==void 0){let pt=D[B];if(pt!==void 0)switch(pt.length){case 2:n.vertexAttrib2fv(z.location,pt);break;case 3:n.vertexAttrib3fv(z.location,pt);break;case 4:n.vertexAttrib4fv(z.location,pt);break;default:n.vertexAttrib1fv(z.location,pt)}}}}y()}function b(){I();for(let O in i){let H=i[O];for(let F in H){let W=H[F];for(let q in W){let k=W[q];for(let D in k)c(k[D].object),delete k[D];delete W[q]}}delete i[O]}}function w(O){if(i[O.id]===void 0)return;let H=i[O.id];for(let F in H){let W=H[F];for(let q in W){let k=W[q];for(let D in k)c(k[D].object),delete k[D];delete W[q]}}delete i[O.id]}function v(O){for(let H in i){let F=i[H];for(let W in F){let q=F[W];if(q[O.id]===void 0)continue;let k=q[O.id];for(let D in k)c(k[D].object),delete k[D];delete q[O.id]}}}function S(O){for(let H in i){let F=i[H],W=O.isInstancedMesh===!0?O.id:0,q=F[W];if(q!==void 0){for(let k in q){let D=q[k];for(let B in D)c(D[B].object),delete D[B];delete q[k]}delete F[W],Object.keys(F).length===0&&delete i[H]}}}function I(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:p,enableAttribute:m,disableUnusedAttributes:y}}function $1(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,c){c!==0&&(n.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function X1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Bi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let S=v===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ei&&v!==Xn&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(ce("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:p,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:_,maxSamples:b,samples:w}}function q1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Oi,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,p=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!s||x===null||x.length===0||r&&!m)r?c(null):h();else{let y=r?0:i,M=y*4,_=g.clippingState||null;l.value=_,_=c(x,u,M,d);for(let b=0;b!==M;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(f,u,d,x){let p=f!==null?f.length:0,m=null;if(p!==0){if(m=l.value,x!==!0||m===null){let g=d+p*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=d;M!==p;++M,_+=4)o.copy(f[M]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}var op=256,Y1=3,Z1=20,Ap=256,Ep=16,J1=3,K1=new st,j1=new ee,no=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ac(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=K1}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(j1));let m=new Kr(i,s,c);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=x,t.background=p,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(op,wc(t))}_fromTexture(t,e){t.mapping===ys||t.mapping===Hs?this._setSize(t.image.length===0?op:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ec(t,!1,!1),i=Math.log2(t)-Y1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ec(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q1(),this._integrationMaterial=t_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ep);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-J1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Ap*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=e_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Q1(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ap}u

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
	`)}function t_(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ep}},`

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
	`)}function e_(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z1}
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
	`)}function n_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===hr||d===na)if(t.has(u)){let x=t.get(u).texture;return a(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let p=new fa(x.height);return p.fromEquirectangularTexture(n,u),t.set(u,p),u.addEventListener("dispose",h),a(p.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===hr||d===na,p=d===ys||d===Hs;if(x||p){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new no(n)),m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return x&&y&&y.height>0||p&&y&&l(y)?(i===null&&(i=new no(n)),m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",c),m.texture):null}}}return u}function a(u,d){return d===hr?u.mapping=ys:d===na&&(u.mapping=Hs),u}function l(u){let d=0,x=6;for(let p=0;p<x;p++)u[p]!==void 0&&d++;return d===x}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function c(u){let d=u.target;d.removeEventListener("dispose",c);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function i_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Xi("WebGLRenderer: "+i+" extension not supported."),s}}}function s_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let p=r.get(x);p&&(t.remove(p),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function h(x,p){return s[p.id]!==void 0||(p.addEventListener("dispose",a),s[p.id]=new WeakRef(p),o.register(p,p.id,p),e.memory.geometries++),p}function c(x){let p=x.attributes;for(let m in p)t.update(p[m],n.ARRAY_BUFFER)}function f(x){let p=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let y=p!==null?p.count:m.count-1,M=m.count>=65535?Uo:Fo,_=new M(Math.ceil(y/3)*6,1),b=_.array;if(p!==null){let v=p.array;g=p.version;for(let S=0,I=0;S<y;S+=3){let R=v[S+0],O=v[S+1],H=v[S+2];b[I++]=R,b[I++]=O,b[I++]=O,b[I++]=H,b[I++]=H,b[I++]=R}}else{g=m.version;for(let v=0,S=0;v<y;v+=3){let I=v+0,R=v+1,O=v+2;b[S++]=I,b[S++]=R,b[S++]=R,b[S++]=O,b[S++]=O,b[S++]=I}}_.version=g;let w=r.get(x);w&&t.remove(w),r.set(x,_)}function u(x){let p=r.get(x);if(p){let m=x.index;m!==null&&p.version<m.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let p=s[x].deref();p!==void 0&&l(p)}}return{get:h,update:c,getWireframeAttribute:u,dispose:d}}function r_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function h(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function c(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let p=0;for(let m=0;m<d;m++)p+=u[m];e.update(p,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function o_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function a_(n,t,e){let i=new WeakMap,s=new Ye;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==f){let I=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),x===!0&&(M=2),p===!0&&(M=3);let _=a.attributes.position.count*M,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let w=new Float32Array(_*b*4*f),v=new Lo(w,_,b,f);v.type=Xn,v.needsUpdate=!0;let S=M*4;for(let R=0;R<f;R++){let O=m[R],H=g[R],F=y[R],W=_*b*4*R;for(let q=0;q<O.count;q++){let k=q*S;d===!0&&(s.fromBufferAttribute(O,q),w[W+k+0]=s.x,w[W+k+1]=s.y,w[W+k+2]=s.z,w[W+k+3]=0),x===!0&&(s.fromBufferAttribute(H,q),w[W+k+4]=s.x,w[W+k+5]=s.y,w[W+k+6]=s.z,w[W+k+7]=0),p===!0&&(s.fromBufferAttribute(F,q),w[W+k+8]=s.x,w[W+k+9]=s.y,w[W+k+10]=s.z,w[W+k+11]=F.itemSize===4?s.w:1)}}u={count:f,texture:v,size:new le(_,b)},i.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let p=0;p<h.length;p++)d+=h[p];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function l_(n,t,e,i,s){let r=new WeakMap;function o(h){let c=s.render.frame,f=h.geometry,u=t.get(h,f);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var c_={[Yh]:"LINEAR_TONE_MAPPING",[Zh]:"REINHARD_TONE_MAPPING",[Jh]:"CINEON_TONE_MAPPING",[Kh]:"ACES_FILMIC_TONE_MAPPING",[Qh]:"AGX_TONE_MAPPING",[ea]:"NEUTRAL_TONE_MAPPING",[jh]:"CUSTOM_TONE_MAPPING"};function h_(n,t,e,i,s,r){let o=new vn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new Si;c.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new cn([0,2,0,0,2,0],2));let f=new wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xe(c,f),d=new ar(-1,1,1,-1,0,1),x=null,p=null,m=!1,g,y=null,M=[],_=!1,b=performance.now();this.setSize=function(w,v){o.setSize(w,v),a!==null&&a.setSize(w,v),l!==null&&l.setSize(w,v);for(let S=0;S<M.length;S++){let I=M[S];I.setSize&&I.setSize(w,v)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;let v=o.width,S=o.height;M.length>0&&a===null&&(a=new vn(v,S,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(v,S,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&h===null&&(h=new ki(v,S),r===!0&&(h.format=es,h.type=fr)),o.dispose(),o.depthTexture=I?h:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<M.length;R++){let O=M[R];O.setSize&&O.setSize(v,S),I&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(w,v){if(m||w.toneMapping===ts&&M.length===0)return!1;if(y=v,v!==null){let S=v.width,I=v.height;(o.width!==S||o.height!==I)&&this.setSize(S,I)}return _===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=ts,!0},this.hasRenderPass=function(){return _},this.end=function(w){w.toneMapping=g,m=!0;let v=performance.now(),S=(v-b)/1e3;b=v;let I=o,R=a;for(let O=0;O<M.length;O++){let H=M[O];H.enabled!==!1&&(H.render(w,R,I,S),H.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(x!==w.outputColorSpace||p!==w.toneMapping){x=w.outputColorSpace,p=w.toneMapping,f.defines={},Ce.getTransfer(x)===Be&&(f.defines.SRGB_TRANSFER="");let O=c_[p];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(y),w.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),f.dispose()}}var Cp=new Vn,Rp=new ki(1,1),Ip=new Go(1),Pp=new Lo,Lp=new bl,Dp=new Vo,ap=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function so(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=ap[s];if(r===void 0&&(r=new Float32Array(s),ap[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rc(n,t){let e=lp[t];e===void 0&&(e=new Int32Array(t),lp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function u_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function f_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2fv(this.addr,t),bn(e,t)}}function d_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;n.uniform3fv(this.addr,t),bn(e,t)}}function p_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4fv(this.addr,t),bn(e,t)}}function m_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,i))return;up.set(i),n.uniformMatrix2fv(this.addr,!1,up),bn(e,i)}}function g_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,i))return;hp.set(i),n.uniformMatrix3fv(this.addr,!1,hp),bn(e,i)}}function x_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,i))return;cp.set(i),n.uniformMatrix4fv(this.addr,!1,cp),bn(e,i)}}function __(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function v_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2iv(this.addr,t),bn(e,t)}}function y_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3iv(this.addr,t),bn(e,t)}}function b_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4iv(this.addr,t),bn(e,t)}}function M_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function w_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2uiv(this.addr,t),bn(e,t)}}function S_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3uiv(this.addr,t),bn(e,t)}}function T_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4uiv(this.addr,t),bn(e,t)}}function Ic(n){return n.version===0&&(n.compareFunction=hu,n.needsUpdate=!0),n}function A_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ic(Rp):r=Cp,e.setTexture2D(t||r,s)}function E_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Lp,s)}function C_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ic(Ip):r=Dp,e.setTextureCube(t||r,s)}function R_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pp,s)}function I_(n){switch(n){case 5126:return u_;case 35664:return f_;case 35665:return d_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return b_;case 5125:return M_;case 36294:return w_;case 36295:return S_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return R_}}function P_(n,t){n.uniform1fv(this.addr,t)}function L_(n,t){let e=so(t,this.size,2);n.uniform2fv(this.addr,e)}function D_(n,t){let e=so(t,this.size,3);n.uniform3fv(this.addr,e)}function N_(n,t){let e=so(t,this.size,4);n.uniform4fv(this.addr,e)}function F_(n,t){let e=so(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function U_(n,t){let e=so(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function O_(n,t){let e=so(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function k_(n,t){n.uniform1iv(this.addr,t)}function B_(n,t){n.uniform2iv(this.addr,t)}function z_(n,t){n.uniform3iv(this.addr,t)}function V_(n,t){n.uniform4iv(this.addr,t)}function G_(n,t){n.uniform1uiv(this.addr,t)}function H_(n,t){n.uniform2uiv(this.addr,t)}function W_(n,t){n.uniform3uiv(this.addr,t)}function $_(n,t){n.uniform4uiv(this.addr,t)}function X_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ic(Rp):o=Cp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function q_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lp,r[o])}function Y_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ic(Ip):o=Dp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Z_(n,t,e){let i=this.cache,s=t.length,r=Rc(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),bn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pp,r[o])}function J_(n){switch(n){case 5126:return P_;case 35664:return L_;case 35665:return D_;case 35666:return N_;case 35674:return F_;case 35675:return U_;case 35676:return O_;case 5124:case 35670:return k_;case 35667:case 35671:return B_;case 35668:case 35672:return z_;case 35669:case 35673:return V_;case 5125:return G_;case 36294:return H_;case 36295:return W_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return X_;case 35679:case 36299:case 36307:return q_;case 35680:case 36300:case 36308:case 36293:return Y_;case 36289:case 36303:case 36311:case 36292:return Z_}}var bu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=I_(e.type)}},Mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=J_(e.type)}},wu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},_u=/(\w+)(\])?(\[|\.)?/g;function fp(n,t){n.seq.push(t),n.map[t.id]=t}function K_(n,t,e){let i=n.name,s=i.length;for(_u.lastIndex=0;;){let r=_u.exec(i),o=_u.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){fp(e,h===void 0?new bu(a,n,t):new Mu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new wu(a),fp(e,f)),e=f}}}var eo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);K_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function dp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var j_=37297,Q_=0;function tv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var pp=new fe;function ev(n){Ce._getMatrix(pp,Ce.workingColorSpace,n);let t=`mat3( ${pp.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case Po:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tv(n.getShaderSource(t),a)}else return r}function nv(n,t){let e=ev(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iv={[Yh]:"Linear",[Zh]:"Reinhard",[Jh]:"Cineon",[Kh]:"ACESFilmic",[Qh]:"AgX",[ea]:"Neutral",[jh]:"Custom"};function sv(n,t){let e=iv[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tc=new st;function rv(){Ce.getLuminanceCoefficients(Tc);let n=Tc.x.toFixed(4),t=Tc.y.toFixed(4),e=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function av(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function lv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ua(n){return n!==""}function gp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(n){return n.replace(cv,hv)}function hv(n,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Su(e)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(n){return n.replace(uv,fv)}function fv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var dv={[lr]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function pv(n){return dv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[Hs]:"ENVMAP_MODE_REFRACTION"};function gv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xv={[qh]:"ENVMAP_BLENDING_MULTIPLY",[Dd]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function _v(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":xv[n.combine]||"ENVMAP_BLENDING_NONE"}function vv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=pv(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=gv(e),f=_v(e),u=ov(e),d=av(r),x=s.createProgram(),p,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ua).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ua).join(`
`),m.length>0&&(m+=`
`)):(p=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[vp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ts?"#define TONE_MAPPING":"",e.toneMapping!==ts?Me.tonemapping_pars_fragment:"",e.toneMapping!==ts?sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,nv("linearToOutputTexel",e.outputColorSpace),rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),o=Su(o),o=gp(o,e),o=xp(o,e),a=Su(a),a=gp(a,e),a=xp(a,e),o=_p(o),a=_p(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+p+o,M=g+m+a,_=dp(s,s.VERTEX_SHADER,y),b=dp(s,s.FRAGMENT_SHADER,M);s.attachShader(x,_),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(R){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",H=s.getShaderInfoLog(_)||"",F=s.getShaderInfoLog(b)||"",W=O.trim(),q=H.trim(),k=F.trim(),D=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,b);else{let z=mp(s,_,"vertex"),$=mp(s,b,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+z+`
`+$)}else W!==""?ce("WebGLProgram: Program Info Log:",W):(q===""||k==="")&&(B=!1);B&&(R.diagnostics={runnable:D,programLog:W,vertexShader:{log:q,prefix:p},fragmentShader:{log:k,prefix:m}})}s.deleteShader(_),s.deleteShader(b),v=new eo(s,x),S=lv(s,x)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,j_)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Q_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=b,this}var yv=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Au(t),e.set(t,i)),i}},Au=class{constructor(t){this.id=yv++,this.code=t,this.usedTimes=0}};function bv(n){return n===Ws||n===aa||n===la}function Mv(n,t,e,i,s,r){let o=new $r,a=new Tu,l=new Set,h=[],c=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,S,I,R,O,H){let F=R.fog,W=O.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=t.get(v.envMap||q,k),B=u[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&ce("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let $=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=$!==void 0?$.length:0,bt=0;W.morphAttributes.position!==void 0&&(bt=1),W.morphAttributes.normal!==void 0&&(bt=2),W.morphAttributes.color!==void 0&&(bt=3);let _t,at,Tt,At;if(B){let Ot=is[B];_t=Ot.vertexShader,at=Ot.fragmentShader}else{_t=v.vertexShader,at=v.fragmentShader;let Ot=a.getVertexShaderStage(v),pe=a.getFragmentShaderStage(v);a.update(v,Ot,pe),Tt=Ot.id,At=pe.id}let Et=n.getRenderTarget(),xt=n.state.buffers.depth.getReversed(),Ut=O.isInstancedMesh===!0,ae=O.isBatchedMesh===!0,zt=!!v.map,Kt=!!v.matcap,de=!!D,qt=de&&D.isPMREMTexture===!0,Se=!!v.aoMap,Ae=!!v.lightMap,Pe=!!v.bumpMap&&v.wireframe===!1,_e=!!v.normalMap,xe=!!v.displacementMap,Le=!!v.emissiveMap,Ne=!!v.metalnessMap,Fe=!!v.roughnessMap,en=v.anisotropy>0,T=v.clearcoat>0,G=v.diffuseRoughness>0,et=v.dispersion>0,j=v.retroreflectivity>0,V=v.iridescence>0,ht=v.sheen>0,ct=v.transmission>0,ut=en&&!!v.anisotropyMap,E=T&&!!v.clearcoatMap,A=T&&!!v.clearcoatNormalMap,N=T&&!!v.clearcoatRoughnessMap,Q=G&&!!v.diffuseRoughnessMap,K=V&&!!v.iridescenceMap,rt=V&&!!v.iridescenceThicknessMap,ft=ht&&!!v.sheenColorMap,it=ht&&!!v.sheenRoughnessMap,nt=!!v.specularMap,gt=!!v.specularColorMap,Pt=!!v.specularIntensityMap,U=ct&&!!v.transmissionMap,ot=ct&&!!v.thicknessMap,mt=!!v.gradientMap,St=!!v.alphaMap,Lt=v.alphaTest>0,Dt=!!v.alphaHash,Qt=!!v.extensions,vt=ts;v.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(vt=n.toneMapping);let ne=qt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,$t={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:_t,fragmentShader:at,defines:v.defines,customVertexShaderID:Tt,customFragmentShaderID:At,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:ae,batchingColor:ae&&O._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&O.instanceColor!==null,instancingMorph:Ut&&O.morphTexture!==null,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:Kt,envMap:de,envMapMode:de&&D.mapping,envMapPMREM:qt,envMapMaxLod:qt?ne.length-1:null,envMapSize:qt?ne[0].width:null,aoMap:Se,lightMap:Ae,bumpMap:Pe,normalMap:_e,displacementMap:xe,emissiveMap:Le,normalMapObjectSpace:_e&&v.normalMapType===Od,normalMapTangentSpace:_e&&v.normalMapType===Mc,packedNormalMap:_e&&v.normalMapType===Mc&&bv(v.normalMap.format),metalnessMap:Ne,roughnessMap:Fe,anisotropy:en,anisotropyMap:ut,clearcoat:T,clearcoatMap:E,clearcoatNormalMap:A,clearcoatRoughnessMap:N,diffuseRoughness:G,diffuseRoughnessMap:Q,dispersion:et,retroreflection:j,iridescence:V,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:ht,sheenColorMap:ft,sheenRoughnessMap:it,specularMap:nt,specularColorMap:gt,specularIntensityMap:Pt,transmission:ct,transmissionMap:U,thicknessMap:ot,gradientMap:mt,opaque:v.transparent===!1&&v.blending===Gs&&v.alphaToCoverage===!1,alphaMap:St,alphaTest:Lt,alphaHash:Dt,combine:v.combine,mapUv:zt&&d(v.map.channel),aoMapUv:Se&&d(v.aoMap.channel),lightMapUv:Ae&&d(v.lightMap.channel),bumpMapUv:Pe&&d(v.bumpMap.channel),normalMapUv:_e&&d(v.normalMap.channel),displacementMapUv:xe&&d(v.displacementMap.channel),emissiveMapUv:Le&&d(v.emissiveMap.channel),metalnessMapUv:Ne&&d(v.metalnessMap.channel),roughnessMapUv:Fe&&d(v.roughnessMap.channel),anisotropyMapUv:ut&&d(v.anisotropyMap.channel),clearcoatMapUv:E&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(v.sheenRoughnessMap.channel),specularMapUv:nt&&d(v.specularMap.channel),specularColorMapUv:gt&&d(v.specularColorMap.channel),specularIntensityMapUv:Pt&&d(v.specularIntensityMap.channel),transmissionMapUv:U&&d(v.transmissionMap.channel),thicknessMapUv:ot&&d(v.thicknessMap.channel),alphaMapUv:St&&d(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(_e||en),vertexNormals:!!W.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(zt||St),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||W.attributes.normal===void 0&&_e===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:vt,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&Ce.getTransfer(v.map.colorSpace)===Be,decodeVideoTextureEmissive:Le&&v.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(v.emissiveMap.colorSpace)===Be,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ai,flipSided:v.side===Tn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Qt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&v.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(S,v),g(S,v)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function g(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let S=u[v.type],I;if(S){let R=is[S];I=tp.clone(R.uniforms)}else I=v.uniforms;return I}function M(v,S){let I=c.get(S);return I!==void 0?++I.usedTimes:(I=new vv(n,S,v,s),h.push(I),c.set(S,I)),I}function _(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),c.delete(v.cacheKey),v.destroy()}}function b(v){a.remove(v)}function w(){a.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:_,releaseShaderCache:b,programs:h,dispose:w}}function wv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Sv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function yp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,x,p,m,g){let y=n[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:x,materialVariant:o(u),groupOrder:p,renderOrder:u.renderOrder,z:m,group:g},n[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=x,y.materialVariant=o(u),y.groupOrder=p,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,d,x,p,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(u,d,x,p,m,g);x.transmission>0?i.push(M):x.transparent===!0?s.push(M):e.push(M)}function h(u,d,x,p,m,g){let y=a(u,d,x,p,m,g);x.transmission>0?i.unshift(y):x.transparent===!0?s.unshift(y):e.unshift(y)}function c(u,d){e.length>1&&e.sort(u||Sv),i.length>1&&i.sort(d||yp),s.length>1&&s.sort(d||yp)}function f(){for(let u=t,d=n.length;u<d;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:f,sort:c}}function Tv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new bp,n.set(i,[o])):s>=r.length?(o=new bp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Av(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new ee};break;case"SpotLight":e={position:new st,direction:new st,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new st,halfWidth:new st,halfHeight:new st};break}return n[t.id]=e,e}}}function Ev(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Cv=0;function Rv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Iv(n){let t=new Av,e=Ev(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new st,r=new ye,o=new ye;function a(h){let c=0,f=0,u=0,d=0,x=0,p=0,m=0,g=0,y=0,M=0,_=0,b=0,w=0,v=0,S=0,I=0;h.sort(Rv);for(let O=0,H=h.length;O<H;O++){let F=h[O],W=F.color,q=F.intensity,k=F.distance,D=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ws?D=F.shadow.map.texture:D=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)c+=W.r*q,f+=W.g*q,u+=W.b*q;else if(F.isSunLight){let B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let z=F.shadow,$=e.get(F);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[x]=$,i.sunShadowMap[x]=D;let pt=z.getViewportCount();for(let bt=0;bt<pt;bt++)i.sunShadowMatrix[p+bt]=z.getMatrix(bt),i.sunShadowCascade[p+bt]=z._cascadeData[bt];p+=pt,x++}i.sun[d]=B,d++}else if(F.isDirectionalLight){let B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let z=F.shadow,$=e.get(F);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=D,i.directionalShadowMatrix[m]=F.shadow.matrix,b++}i.directional[m]=B,m++}else if(F.isSpotLight){let B=t.get(F);B.position.setFromMatrixPosition(F.matrixWorld),B.color.copy(W).multiplyScalar(q),B.distance=k,B.coneCos=Math.cos(F.angle),B.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),B.decay=F.decay,i.spot[y]=B;let z=F.shadow;if(F.map&&(i.spotLightMap[S]=F.map,S++,z.updateMatrices(F),F.castShadow&&I++),i.spotLightMatrix[y]=z.matrix,F.castShadow){let $=e.get(F);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=D,v++}y++}else if(F.isRectAreaLight){let B=t.get(F);B.color.copy(W).multiplyScalar(q),B.halfWidth.set(F.width*.5,0,0),B.halfHeight.set(0,F.height*.5,0),i.rectArea[M]=B,M++}else if(F.isPointLight){let B=t.get(F);if(B.color.copy(F.color).multiplyScalar(F.intensity),B.distance=F.distance,B.decay=F.decay,F.castShadow){let z=F.shadow,$=e.get(F);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,$.shadowCameraNear=z.camera.near,$.shadowCameraFar=z.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=F.shadow.matrix,w++}i.point[g]=B,g++}else if(F.isHemisphereLight){let B=t.get(F);B.skyColor.copy(F.color).multiplyScalar(q),B.groundColor.copy(F.groundColor).multiplyScalar(q),i.hemi[_]=B,_++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Gt.LTC_FLOAT_1,i.rectAreaLTC2=Gt.LTC_FLOAT_2):(i.rectAreaLTC1=Gt.LTC_HALF_1,i.rectAreaLTC2=Gt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==_||R.numSunShadows!==x||R.numDirectionalShadows!==b||R.numPointShadows!==w||R.numSpotShadows!==v||R.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=p,i.sunShadowCascade.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=_,R.numSunShadows=x,R.numDirectionalShadows=b,R.numPointShadows=w,R.numSpotShadows=v,R.numSpotMaps=S,i.version=Cv++)}function l(h,c){let f=0,u=0,d=0,x=0,p=0,m=0,g=c.matrixWorldInverse;for(let y=0,M=h.length;y<M;y++){let _=h[y];if(_.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(_.isSpotLight){let b=i.spot[x];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),x++}else if(_.isRectAreaLight){let b=i.rectArea[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Mp(n){let t=new Iv(n),e=[],i=[],s=[];function r(f){c.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function h(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Pv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Mp(n),t.set(s,[a])):r>=o.length?(a=new Mp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dv=`uniform sampler2D shadow_pass;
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
}`,Nv=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],Fv=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],wp=new ye,ha=new st,vu=new st;function Uv(n,t,e){let i=new Os,s=new le,r=new le,o=new Ye,a=new Sl,l=new Tl,h={},c=e.maxTextureSize,f={[Vs]:Tn,[Tn]:Vs,[Ai]:Ai},u=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Lv,fragmentShader:Dv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Si;x.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Xe(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let g=this.type;this.render=function(w,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===pd&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Qi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=g!==this.type;F&&v.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(q=>q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,q=w.length;W<q;W++){let k=w[W],D=k.shadow;if(D===void 0){ce("WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let B=D.getFrameExtents();s.multiply(B),r.copy(D.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/B.x),s.x=r.x*B.x,D.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/B.y),s.y=r.y*B.y,D.mapSize.y=r.y));let z=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||F===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Qr){if(k.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new vn(s.x,s.y,{format:Ws,type:qn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),D.map.texture.name=k.name+".shadowMap",D.map.depthTexture=new ki(s.x,s.y,Xn),D.map.depthTexture.name=k.name+".shadowMapDepth",D.map.depthTexture.format=qi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=$e,D.map.depthTexture.magFilter=$e}else k.isPointLight?(D.map=new fa(s.x),D.map.depthTexture=new Go(s.x,ui)):(D.map=new vn(s.x,s.y),D.map.depthTexture=new ki(s.x,s.y,ui)),D.map.depthTexture.name=k.name+".shadowMap",D.map.depthTexture.format=qi,this.type===lr?(D.map.depthTexture.compareFunction=z?cu:lu,D.map.depthTexture.minFilter=pn,D.map.depthTexture.magFilter=pn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=$e,D.map.depthTexture.magFilter=$e);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let $=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();k.isPointLight!==!0&&D.updateMatrices(k,S);let pt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let bt=0;bt<$;bt++){let _t=D.getCamera(bt);if(k.isPointLight){let at=D.camera,Tt=D.matrix,At=k.distance||at.far;At!==at.far&&(at.far=At,at.updateProjectionMatrix()),ha.setFromMatrixPosition(k.matrixWorld),at.position.copy(ha),vu.copy(at.position),vu.add(Nv[bt]),at.up.copy(Fv[bt]),at.lookAt(vu),at.updateMatrixWorld(),Tt.makeTranslation(-ha.x,-ha.y,-ha.z),wp.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),D._frustum.setFromProjectionMatrix(wp,at.coordinateSystem,at.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,bt),n.clear();else{bt===0&&(n.setRenderTarget(D.map),n.clear());let at=D.getViewport(bt);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),H.viewport(o)}i=D.getFrustum(bt),_(v,S,_t,k,pt,this.type)}D.isPointLightShadow!==!0&&this.type===Qr&&y(D,S),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,R,O)};function y(w,v){let S=t.update(p);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new vn(s.x,s.y,{format:Ws,type:qn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,S,u,p,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,S,d,p,null)}function M(w,v,S,I){let R=null,O=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)R=O;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let H=R.uuid,F=v.uuid,W=h[H];W===void 0&&(W={},h[H]=W);let q=W[F];q===void 0&&(q=R.clone(),W[F]=q,v.addEventListener("dispose",b)),R=q}if(R.visible=v.visible,R.wireframe=v.wireframe,I===Qr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=n.properties.get(R);H.light=S}return R}function _(w,v,S,I,R,O){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===Qr)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let W=t.update(w),q=w.material;if(Array.isArray(q)){let k=W.groups;for(let D=0,B=k.length;D<B;D++){let z=k[D],$=q[z.materialIndex];if($&&$.visible){let pt=M(w,$,I,O);w.onBeforeShadow(n,w,v,S,W,pt,z),n.renderBufferDirect(S,null,W,pt,w,z),w.onAfterShadow(n,w,v,S,W,pt,z)}}}else if(q.visible){let k=M(w,q,I,O);w.onBeforeShadow(n,w,v,S,W,k,null),n.renderBufferDirect(S,null,W,k,w,null),w.onAfterShadow(n,w,v,S,W,k,null)}}let F=w.children;for(let W=0,q=F.length;W<q;W++)_(F[W],v,S,I,R,O)}function b(w){w.target.removeEventListener("dispose",b);for(let S in h){let I=h[S],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Ov(n,t){function e(){let U=!1,ot=new Ye,mt=null,St=new Ye(0,0,0,0);return{setMask:function(Lt){mt!==Lt&&!U&&(n.colorMask(Lt,Lt,Lt,Lt),mt=Lt)},setLocked:function(Lt){U=Lt},setClear:function(Lt,Dt,Qt,vt,ne){ne===!0&&(Lt*=vt,Dt*=vt,Qt*=vt),ot.set(Lt,Dt,Qt,vt),St.equals(ot)===!1&&(n.clearColor(Lt,Dt,Qt,vt),St.copy(ot))},reset:function(){U=!1,mt=null,St.set(-1,0,0,0)}}}function i(){let U=!1,ot=!1,mt=null,St=null,Lt=null;return{setReversed:function(Dt){if(ot!==Dt){let Qt=t.get("EXT_clip_control");Dt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),ot=Dt;let vt=Lt;Lt=null,this.setClear(vt)}},getReversed:function(){return ot},setTest:function(Dt){Dt?xt(n.DEPTH_TEST):Ut(n.DEPTH_TEST)},setMask:function(Dt){mt!==Dt&&!U&&(n.depthMask(Dt),mt=Dt)},setFunc:function(Dt){if(ot&&(Dt=Yd[Dt]),St!==Dt){switch(Dt){case cl:n.depthFunc(n.NEVER);break;case hl:n.depthFunc(n.ALWAYS);break;case ul:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case fl:n.depthFunc(n.EQUAL);break;case dl:n.depthFunc(n.GEQUAL);break;case pl:n.depthFunc(n.GREATER);break;case ml:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=Dt}},setLocked:function(Dt){U=Dt},setClear:function(Dt){Lt!==Dt&&(Lt=Dt,ot&&(Dt=1-Dt),n.clearDepth(Dt))},reset:function(){U=!1,mt=null,St=null,Lt=null,ot=!1}}}function s(){let U=!1,ot=null,mt=null,St=null,Lt=null,Dt=null,Qt=null,vt=null,ne=null;return{setTest:function($t){U||($t?xt(n.STENCIL_TEST):Ut(n.STENCIL_TEST))},setMask:function($t){ot!==$t&&!U&&(n.stencilMask($t),ot=$t)},setFunc:function($t,Ot,pe){(mt!==$t||St!==Ot||Lt!==pe)&&(n.stencilFunc($t,Ot,pe),mt=$t,St=Ot,Lt=pe)},setOp:function($t,Ot,pe){(Dt!==$t||Qt!==Ot||vt!==pe)&&(n.stencilOp($t,Ot,pe),Dt=$t,Qt=Ot,vt=pe)},setLocked:function($t){U=$t},setClear:function($t){ne!==$t&&(n.clearStencil($t),ne=$t)},reset:function(){U=!1,ot=null,mt=null,St=null,Lt=null,Dt=null,Qt=null,vt=null,ne=null}}}let r=new e,o=new i,a=new s,l={},h=new WeakMap,c={},f={},u={},d=new WeakMap,x=[],p=null,m=!1,g=null,y=null,M=null,_=null,b=null,w=null,v=null,S=new ee(0,0,0),I=0,R=!1,O=null,H=null,F=null,W=null,q=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=B>=2);let $=null,pt={},bt=n.getParameter(n.SCISSOR_BOX),_t=n.getParameter(n.VIEWPORT),at=new Ye().fromArray(bt),Tt=new Ye().fromArray(_t);function At(U,ot,mt,St){let Lt=new Uint8Array(4),Dt=n.createTexture();n.bindTexture(U,Dt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<mt;Qt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ot,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,Lt):n.texImage2D(ot+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Lt);return Dt}let Et={};Et[n.TEXTURE_2D]=At(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=At(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=At(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=At(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(n.DEPTH_TEST),o.setFunc(Br),_e(!1),xe(Gh),xt(n.CULL_FACE),Ae(Qi);function xt(U){c[U]!==!0&&(n.enable(U),c[U]=!0)}function Ut(U){c[U]!==!1&&(n.disable(U),c[U]=!1)}function ae(U,ot){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ot&&u[n.READ_FRAMEBUFFER]===ot?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ot),u[n.DRAW_FRAMEBUFFER]=ot,u[n.READ_FRAMEBUFFER]=ot,!0):u[U]===ot?!1:(n.bindFramebuffer(U,ot),u[U]=ot,!0)}function zt(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function Kt(U,ot){let mt=x,St=!1;if(U){mt=d.get(ot),mt===void 0&&(mt=[],d.set(ot,mt));let Lt=U.textures;if(mt.length!==Lt.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Dt=0,Qt=Lt.length;Dt<Qt;Dt++)mt[Dt]=n.COLOR_ATTACHMENT0+Dt;mt.length=Lt.length,St=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,St=!0);St&&n.drawBuffers(mt)}function de(U){return p!==U?(n.useProgram(U),p=U,!0):!1}let qt={[cr]:n.FUNC_ADD,[gd]:n.FUNC_SUBTRACT,[xd]:n.FUNC_REVERSE_SUBTRACT};qt[_d]=n.MIN,qt[vd]=n.MAX;let Se={[yd]:n.ZERO,[bd]:n.ONE,[Md]:n.SRC_COLOR,[$h]:n.SRC_ALPHA,[Cd]:n.SRC_ALPHA_SATURATE,[Ad]:n.DST_COLOR,[Sd]:n.DST_ALPHA,[wd]:n.ONE_MINUS_SRC_COLOR,[Xh]:n.ONE_MINUS_SRC_ALPHA,[Ed]:n.ONE_MINUS_DST_COLOR,[Td]:n.ONE_MINUS_DST_ALPHA,[Rd]:n.CONSTANT_COLOR,[Id]:n.ONE_MINUS_CONSTANT_COLOR,[Pd]:n.CONSTANT_ALPHA,[Ld]:n.ONE_MINUS_CONSTANT_ALPHA};function Ae(U,ot,mt,St,Lt,Dt,Qt,vt,ne,$t){if(U===Qi){m===!0&&(Ut(n.BLEND),m=!1);return}if(m===!1&&(xt(n.BLEND),m=!0),U!==md){if(U!==g||$t!==R){if((y!==cr||b!==cr)&&(n.blendEquation(n.FUNC_ADD),y=cr,b=cr),$t)switch(U){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ta:n.blendFunc(n.ONE,n.ONE);break;case Hh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Wh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:oe("WebGLState: Invalid blending: ",U);break}else switch(U){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Hh:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",U);break}M=null,_=null,w=null,v=null,S.set(0,0,0),I=0,g=U,R=$t}return}Lt=Lt||ot,Dt=Dt||mt,Qt=Qt||St,(ot!==y||Lt!==b)&&(n.blendEquationSeparate(qt[ot],qt[Lt]),y=ot,b=Lt),(mt!==M||St!==_||Dt!==w||Qt!==v)&&(n.blendFuncSeparate(Se[mt],Se[St],Se[Dt],Se[Qt]),M=mt,_=St,w=Dt,v=Qt),(vt.equals(S)===!1||ne!==I)&&(n.blendColor(vt.r,vt.g,vt.b,ne),S.copy(vt),I=ne),g=U,R=!1}function Pe(U,ot){U.side===Ai?Ut(n.CULL_FACE):xt(n.CULL_FACE);let mt=U.side===Tn;ot&&(mt=!mt),_e(mt),U.blending===Gs&&U.transparent===!1?Ae(Qi):Ae(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let St=U.stencilWrite;a.setTest(St),St&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ne(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xt(n.SAMPLE_ALPHA_TO_COVERAGE):Ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(U){O!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),O=U)}function xe(U){U!==fd?(xt(n.CULL_FACE),U!==H&&(U===Gh?n.cullFace(n.BACK):U===dd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ut(n.CULL_FACE),H=U}function Le(U){U!==F&&(D&&n.lineWidth(U),F=U)}function Ne(U,ot,mt){U?(xt(n.POLYGON_OFFSET_FILL),(W!==ot||q!==mt)&&(W=ot,q=mt,o.getReversed()&&(ot=-ot,mt=-mt),n.polygonOffset(ot,mt))):Ut(n.POLYGON_OFFSET_FILL)}function Fe(U){U?xt(n.SCISSOR_TEST):Ut(n.SCISSOR_TEST)}function en(U){U===void 0&&(U=n.TEXTURE0+k-1),$!==U&&(n.activeTexture(U),$=U)}function T(U,ot,mt){mt===void 0&&($===null?mt=n.TEXTURE0+k-1:mt=$);let St=pt[mt];St===void 0&&(St={type:void 0,texture:void 0},pt[mt]=St),(St.type!==U||St.texture!==ot)&&($!==mt&&(n.activeTexture(mt),$=mt),n.bindTexture(U,ot||Et[U]),St.type=U,St.texture=ot)}function G(){let U=pt[$];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function et(){try{n.compressedTexImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function j(){try{n.compressedTexImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function V(){try{n.texSubImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function ht(){try{n.texSubImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function ut(){try{n.compressedTexSubImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function E(){try{n.texStorage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function A(){try{n.texStorage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function N(){try{n.texImage2D(...arguments)}catch(U){oe("WebGLState:",U)}}function Q(){try{n.texImage3D(...arguments)}catch(U){oe("WebGLState:",U)}}function K(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function rt(U,ot){f[U]!==ot&&(n.pixelStorei(U,ot),f[U]=ot)}function ft(U){at.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),at.copy(U))}function it(U){Tt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Tt.copy(U))}function nt(U,ot){let mt=h.get(ot);mt===void 0&&(mt=new WeakMap,h.set(ot,mt));let St=mt.get(U);St===void 0&&(St=n.getUniformBlockIndex(ot,U.name),n.uniformBlockBinding(ot,St,St),mt.set(U,St))}function gt(U,ot,mt){let Lt=h.get(ot).get(U);l[Lt]!==mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Lt,mt),l[Lt]=mt)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},f={},$=null,pt={},u={},l={},d=new WeakMap,x=[],p=null,m=!1,g=null,y=null,M=null,_=null,b=null,w=null,v=null,S=new ee(0,0,0),I=0,R=!1,O=null,H=null,F=null,W=null,q=null,at.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Ut,bindFramebuffer:ae,getBoundFramebuffer:zt,drawBuffers:Kt,useProgram:de,setBlending:Ae,setMaterial:Pe,setFlipSided:_e,setCullFace:xe,setLineWidth:Le,setPolygonOffset:Ne,setScissorTest:Fe,activeTexture:en,bindTexture:T,unbindTexture:G,compressedTexImage2D:et,compressedTexImage3D:j,texImage2D:N,texImage3D:Q,pixelStorei:rt,getParameter:K,updateUBOMapping:nt,uniformBlockBinding:gt,texStorage2D:E,texStorage3D:A,texSubImage2D:V,texSubImage3D:ht,compressedTexSubImage2D:ct,compressedTexSubImage3D:ut,scissor:ft,viewport:it,reset:Pt}}function kv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new le,c=new WeakMap,f=new Set,u,d=new WeakMap,x=new Set,p=new FinalizationRegistry(E=>x.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,A){return m?new OffscreenCanvas(E,A):Gr("canvas")}function y(E,A,N){let Q=1,K=ut(E);if((K.width>N||K.height>N)&&(Q=N/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(Q*K.width),ft=Math.floor(Q*K.height);u===void 0&&(u=g(rt,ft));let it=A?g(rt,ft):u;return it.width=rt,it.height=ft,it.getContext("2d").drawImage(E,0,0,rt,ft),ce("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+rt+"x"+ft+")."),it}else return"data"in E&&ce("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function M(E){return E.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function _(E){n.generateMipmap(E)}function b(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(E,A,N,Q,K,rt=!1){if(E!==null){if(n[E]!==void 0)return n[E];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ft;Q&&(ft=t.get("EXT_texture_norm16"),ft||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=A;if(A===n.RED&&(N===n.FLOAT&&(it=n.R32F),N===n.HALF_FLOAT&&(it=n.R16F),N===n.UNSIGNED_BYTE&&(it=n.R8),N===n.UNSIGNED_SHORT&&ft&&(it=ft.R16_EXT),N===n.SHORT&&ft&&(it=ft.R16_SNORM_EXT)),A===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(it=n.R8UI),N===n.UNSIGNED_SHORT&&(it=n.R16UI),N===n.UNSIGNED_INT&&(it=n.R32UI),N===n.BYTE&&(it=n.R8I),N===n.SHORT&&(it=n.R16I),N===n.INT&&(it=n.R32I)),A===n.RG&&(N===n.FLOAT&&(it=n.RG32F),N===n.HALF_FLOAT&&(it=n.RG16F),N===n.UNSIGNED_BYTE&&(it=n.RG8),N===n.UNSIGNED_SHORT&&ft&&(it=ft.RG16_EXT),N===n.SHORT&&ft&&(it=ft.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(it=n.RG8UI),N===n.UNSIGNED_SHORT&&(it=n.RG16UI),N===n.UNSIGNED_INT&&(it=n.RG32UI),N===n.BYTE&&(it=n.RG8I),N===n.SHORT&&(it=n.RG16I),N===n.INT&&(it=n.RG32I)),A===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(it=n.RGB8UI),N===n.UNSIGNED_SHORT&&(it=n.RGB16UI),N===n.UNSIGNED_INT&&(it=n.RGB32UI),N===n.BYTE&&(it=n.RGB8I),N===n.SHORT&&(it=n.RGB16I),N===n.INT&&(it=n.RGB32I)),A===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),N===n.UNSIGNED_INT&&(it=n.RGBA32UI),N===n.BYTE&&(it=n.RGBA8I),N===n.SHORT&&(it=n.RGBA16I),N===n.INT&&(it=n.RGBA32I)),A===n.RGB&&(N===n.UNSIGNED_SHORT&&ft&&(it=ft.RGB16_EXT),N===n.SHORT&&ft&&(it=ft.RGB16_SNORM_EXT),N===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),A===n.RGBA){let nt=rt?Po:Ce.getTransfer(K);N===n.FLOAT&&(it=n.RGBA32F),N===n.HALF_FLOAT&&(it=n.RGBA16F),N===n.UNSIGNED_BYTE&&(it=nt===Be?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT&&ft&&(it=ft.RGBA16_EXT),N===n.SHORT&&ft&&(it=ft.RGBA16_SNORM_EXT),N===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function v(E,A){let N;return E?A===null||A===ui||A===fr?N=n.DEPTH24_STENCIL8:A===Xn?N=n.DEPTH32F_STENCIL8:A===to&&(N=n.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ui||A===fr?N=n.DEPTH_COMPONENT24:A===Xn?N=n.DEPTH_COMPONENT32F:A===to&&(N=n.DEPTH_COMPONENT16),N}function S(E,A){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==$e&&E.minFilter!==pn?Math.log2(Math.max(A.width,A.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?A.mipmaps.length:1}function I(E){let A=new WeakRef(E);i.get(E).__ref=A,x.add(A),p.register(E,A,A)}function R(E){let A=i.get(E).__ref;A!==void 0&&(x.delete(A),p.unregister(A))}function O(E){F(E.target)}function H(E){W(E.target)}function F(E){E.removeEventListener("dispose",O),R(E),k(E),E.isVideoTexture&&c.delete(E),E.isHTMLTexture&&f.delete(E)}function W(E){E.removeEventListener("dispose",H),R(E),B(E)}function q(){for(let E of x){let A=E.deref();A!==void 0&&(A.isRenderTarget===!0?W(A):F(A))}x.clear(),f.clear()}function k(E){let A=i.get(E);if(A.__webglInit===void 0)return;let N=E.source,Q=d.get(N);if(Q){let K=Q[A.__cacheKey];K.usedTimes--,K.usedTimes===0&&D(E),Object.keys(Q).length===0&&d.delete(N)}i.remove(E)}function D(E){let A=i.get(E);n.deleteTexture(A.__webglTexture);let N=E.source,Q=d.get(N);delete Q[A.__cacheKey],o.memory.textures--}function B(E){let A=i.get(E);A.__depthDisposeCallback&&A.__depthDisposeCallback();let N=E.depthTexture;if(N&&N.renderTarget===E&&F(N),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let rt=0;rt<A.__webglFramebuffer[K].length;rt++)n.deleteFramebuffer(A.__webglFramebuffer[K][rt]);else n.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)n.deleteFramebuffer(A.__webglFramebuffer[K]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Q=E.textures;for(let K=0,rt=Q.length;K<rt;K++){let ft=i.get(Q[K]);ft.__webglTexture&&(n.deleteTexture(ft.__webglTexture),o.memory.textures--),i.remove(Q[K])}i.remove(E)}let z=0;function $(){z=0}function pt(){return z}function bt(E){z=E}function _t(){let E=z;return E>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,E}function at(E){let A=[];return A.push(E.wrapS),A.push(E.wrapT),A.push(E.wrapR||0),A.push(E.magFilter),A.push(E.minFilter),A.push(E.anisotropy),A.push(E.internalFormat),A.push(E.format),A.push(E.type),A.push(E.generateMipmaps),A.push(E.mipmapsAutoUpdate),A.push(E.premultiplyAlpha),A.push(E.flipY),A.push(E.unpackAlignment),A.push(E.colorSpace),A.join()}function Tt(E,A){let N=i.get(E);if(E.isVideoTexture&&ht(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let Q=E.image;if(Q===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(N,E,A);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+A)}function At(E,A){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){Ae(N,E,A);return}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+A)}function Et(E,A){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){Ae(N,E,A);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+A)}function xt(E,A){let N=i.get(E);if(E.version>0&&N.__version!==E.version){Pe(N,E,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+A)}let Ut={[zr]:n.REPEAT,[$i]:n.CLAMP_TO_EDGE,[gl]:n.MIRRORED_REPEAT},ae={[$e]:n.NEAREST,[kl]:n.NEAREST_MIPMAP_NEAREST,[eu]:n.NEAREST_MIPMAP_LINEAR,[pn]:n.LINEAR,[Fd]:n.LINEAR_MIPMAP_NEAREST,[ur]:n.LINEAR_MIPMAP_LINEAR},zt={[Bd]:n.NEVER,[hu]:n.ALWAYS,[zd]:n.LESS,[lu]:n.LEQUAL,[Vd]:n.EQUAL,[cu]:n.GEQUAL,[Gd]:n.GREATER,[Hd]:n.NOTEQUAL};function Kt(E,A){let N=A.magFilter,Q=A.minFilter;if(A.type===Xn&&A.format!==qi&&A.format!==es&&t.has("OES_texture_float_linear")===!1&&((N!==$e||Q!==$e&&Q!==kl)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=$e,Q=Q!==$e&&Q!==pn&&A.mipmaps.length>0?kl:$e),n.texParameteri(E,n.TEXTURE_WRAP_S,Ut[A.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Ut[A.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Ut[A.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ae[N]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ae[Q]),A.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,zt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$e||A.minFilter!==eu&&A.minFilter!==ur||A.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function de(E,A){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,A.addEventListener("dispose",O),I(A));let Q=A.source,K=d.get(Q);K===void 0&&(K={},d.set(Q,K));let rt=at(A);if(rt!==E.__cacheKey){K[rt]===void 0&&(K[rt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,N=!0),K[rt].usedTimes++;let ft=K[E.__cacheKey];ft!==void 0&&(K[E.__cacheKey].usedTimes--,ft.usedTimes===0&&D(A)),E.__cacheKey=rt,E.__webglTexture=K[rt].texture}return N}function qt(E,A,N){return Math.floor(Math.floor(E/N)/A)}function Se(E,A,N,Q){let rt=E.updateRanges;if(rt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,N,Q,A.data);else{rt.sort((Pt,U)=>Pt.start-U.start);let ft=0;for(let Pt=1;Pt<rt.length;Pt++){let U=rt[ft],ot=rt[Pt],mt=U.start+U.count,St=qt(ot.start,A.width,4),Lt=qt(U.start,A.width,4);ot.start<=mt+1&&St===Lt&&qt(ot.start+ot.count-1,A.width,4)===St?U.count=Math.max(U.count,ot.start+ot.count-U.start):(++ft,rt[ft]=ot)}rt.length=ft+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),nt=e.getParameter(n.UNPACK_SKIP_PIXELS),gt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Pt=0,U=rt.length;Pt<U;Pt++){let ot=rt[Pt],mt=Math.floor(ot.start/4),St=Math.ceil(ot.count/4),Lt=mt%A.width,Dt=Math.floor(mt/A.width),Qt=St,vt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(n.TEXTURE_2D,0,Lt,Dt,Qt,vt,N,Q,A.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,gt)}}function Ae(E,A,N){let Q=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=n.TEXTURE_3D);let K=de(E,A),rt=A.source;e.bindTexture(Q,E.__webglTexture,n.TEXTURE0+N);let ft=i.get(rt);if(rt.version!==ft.__version||K===!0){if(e.activeTexture(n.TEXTURE0+N),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let vt=Ce.getPrimaries(Ce.workingColorSpace),ne=A.colorSpace===bs?null:Ce.getPrimaries(A.colorSpace),$t=A.colorSpace===bs||vt===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let nt=y(A.image,!1,s.maxTextureSize);nt=ct(A,nt);let gt=r.convert(A.format,A.colorSpace),Pt=r.convert(A.type),U=w(A.internalFormat,gt,Pt,A.normalized,A.colorSpace,A.isVideoTexture);Kt(Q,A);let ot,mt=A.mipmaps,St=A.isVideoTexture!==!0,Lt=ft.__version===void 0||K===!0,Dt=rt.dataReady,Qt=S(A,nt);if(A.isDepthTexture)U=v(A.format===es,A.type),Lt&&(St?e.texStorage2D(n.TEXTURE_2D,1,U,nt.width,nt.height):e.texImage2D(n.TEXTURE_2D,0,U,nt.width,nt.height,0,gt,Pt,null));else if(A.isDataTexture)if(mt.length>0){St&&Lt&&e.texStorage2D(n.TEXTURE_2D,Qt,U,mt[0].width,mt[0].height);for(let vt=0,ne=mt.length;vt<ne;vt++)ot=mt[vt],St?Dt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,ot.width,ot.height,gt,Pt,ot.data):e.texImage2D(n.TEXTURE_2D,vt,U,ot.width,ot.height,0,gt,Pt,ot.data);A.generateMipmaps=!1}else St?(Lt&&e.texStorage2D(n.TEXTURE_2D,Qt,U,nt.width,nt.height),Dt&&Se(A,nt,gt,Pt)):e.texImage2D(n.TEXTURE_2D,0,U,nt.width,nt.height,0,gt,Pt,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){St&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,U,mt[0].width,mt[0].height,nt.depth);for(let vt=0,ne=mt.length;vt<ne;vt++)if(ot=mt[vt],A.format!==Bi)if(gt!==null)if(St){if(Dt)if(A.layerUpdates.size>0){let $t=xu(ot.width,ot.height,A.format,A.type);for(let Ot of A.layerUpdates){let pe=ot.data.subarray(Ot*$t/ot.data.BYTES_PER_ELEMENT,(Ot+1)*$t/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,Ot,ot.width,ot.height,1,gt,pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,ot.width,ot.height,nt.depth,gt,ot.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,vt,U,ot.width,ot.height,nt.depth,0,ot.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,vt,0,0,0,ot.width,ot.height,nt.depth,gt,Pt,ot.data):e.texImage3D(n.TEXTURE_2D_ARRAY,vt,U,ot.width,ot.height,nt.depth,0,gt,Pt,ot.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{St&&Lt&&e.texStorage2D(n.TEXTURE_2D,Qt,U,mt[0].width,mt[0].height);for(let vt=0,ne=mt.length;vt<ne;vt++)ot=mt[vt],A.format!==Bi?gt!==null?St?Dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,vt,0,0,ot.width,ot.height,gt,ot.data):e.compressedTexImage2D(n.TEXTURE_2D,vt,U,ot.width,ot.height,0,ot.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Dt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,ot.width,ot.height,gt,Pt,ot.data):e.texImage2D(n.TEXTURE_2D,vt,U,ot.width,ot.height,0,gt,Pt,ot.data)}else if(A.isDataArrayTexture)if(St){if(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Qt,U,nt.width,nt.height,nt.depth),Dt)if(A.layerUpdates.size>0){let vt=xu(nt.width,nt.height,A.format,A.type);for(let ne of A.layerUpdates){let $t=nt.data.subarray(ne*vt/nt.data.BYTES_PER_ELEMENT,(ne+1)*vt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,nt.width,nt.height,1,gt,Pt,$t)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,Pt,nt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,U,nt.width,nt.height,nt.depth,0,gt,Pt,nt.data);else if(A.isData3DTexture)St?(Lt&&e.texStorage3D(n.TEXTURE_3D,Qt,U,nt.width,nt.height,nt.depth),Dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,Pt,nt.data)):e.texImage3D(n.TEXTURE_3D,0,U,nt.width,nt.height,nt.depth,0,gt,Pt,nt.data);else if(A.isFramebufferTexture){if(Lt)if(St)e.texStorage2D(n.TEXTURE_2D,Qt,U,nt.width,nt.height);else{let vt=nt.width,ne=nt.height;for(let $t=0;$t<Qt;$t++)e.texImage2D(n.TEXTURE_2D,$t,U,vt,ne,0,gt,Pt,null),vt>>=1,ne>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let vt=n.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==vt){vt.appendChild(nt),f.add(A),vt.onpaint=pe=>{let He=pe.changedElements;for(let Ze of f)He.includes(Ze.image)&&(Ze.needsUpdate=!0)},vt.requestPaint();return}let ne;try{ne=vt.getElementImageDefaultSize(nt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;vt.requestPaint();return}let $t=Math.ceil(ne.width),Ot=Math.ceil(ne.height);if($t===0||Ot===0)return;(Lt||E.__width!==$t||E.__height!==Ot)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,$t,Ot,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=$t,E.__height=Ot),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,nt,{width:$t,height:Ot}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(St&&Lt){let vt=ut(mt[0]);e.texStorage2D(n.TEXTURE_2D,Qt,U,vt.width,vt.height)}for(let vt=0,ne=mt.length;vt<ne;vt++)ot=mt[vt],St?Dt&&e.texSubImage2D(n.TEXTURE_2D,vt,0,0,gt,Pt,ot):e.texImage2D(n.TEXTURE_2D,vt,U,gt,Pt,ot);A.generateMipmaps=!1}else if(St){if(Lt){let vt=ut(nt);e.texStorage2D(n.TEXTURE_2D,Qt,U,vt.width,vt.height)}Dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,gt,Pt,nt)}else e.texImage2D(n.TEXTURE_2D,0,U,gt,Pt,nt);M(A)&&A.mipmapsAutoUpdate===!0&&_(Q),ft.__version=rt.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function Pe(E,A,N){if(A.image.length!==6)return;let Q=de(E,A),K=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+N);let rt=i.get(K);if(K.version!==rt.__version||Q===!0){e.activeTexture(n.TEXTURE0+N);let ft=Ce.getPrimaries(Ce.workingColorSpace),it=A.colorSpace===bs?null:Ce.getPrimaries(A.colorSpace),nt=A.colorSpace===bs||ft===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let gt=A.isCompressedTexture||A.image[0].isCompressedTexture,Pt=A.image[0]&&A.image[0].isDataTexture,U=[];for(let Ot=0;Ot<6;Ot++)!gt&&!Pt?U[Ot]=y(A.image[Ot],!0,s.maxCubemapSize):U[Ot]=Pt?A.image[Ot].image:A.image[Ot],U[Ot]=ct(A,U[Ot]);let ot=U[0],mt=r.convert(A.format,A.colorSpace),St=r.convert(A.type),Lt=w(A.internalFormat,mt,St,A.normalized,A.colorSpace),Dt=A.isVideoTexture!==!0,Qt=rt.__version===void 0||Q===!0,vt=K.dataReady,ne=S(A,ot);Kt(n.TEXTURE_CUBE_MAP,A);let $t;if(A.isDepthTexture){if(Lt=v(A.format===es,A.type),Qt)if(Dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Lt,ot.width,ot.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Lt,ot.width,ot.height,0,mt,St,null)}else if(gt){Dt&&Qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,Lt,ot.width,ot.height);for(let Ot=0;Ot<6;Ot++){$t=U[Ot].mipmaps;for(let pe=0;pe<$t.length;pe++){let He=$t[pe];A.format!==Bi?mt!==null?Dt?vt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe,0,0,He.width,He.height,mt,He.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe,Lt,He.width,He.height,0,He.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe,0,0,He.width,He.height,mt,St,He.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe,Lt,He.width,He.height,0,mt,St,He.data)}}}else{if($t=A.mipmaps,Dt&&Qt){$t.length>0&&ne++;let Ot=ut(U[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ne,Lt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Pt){Dt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,U[Ot].width,U[Ot].height,mt,St,U[Ot].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Lt,U[Ot].width,U[Ot].height,0,mt,St,U[Ot].data);for(let pe=0;pe<$t.length;pe++){let Ze=$t[pe].image[Ot].image;Dt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe+1,0,0,Ze.width,Ze.height,mt,St,Ze.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe+1,Lt,Ze.width,Ze.height,0,mt,St,Ze.data)}}else{Dt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,mt,St,U[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Lt,mt,St,U[Ot]);for(let pe=0;pe<$t.length;pe++){let He=$t[pe];Dt?vt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe+1,0,0,mt,St,He.image[Ot]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe+1,Lt,mt,St,He.image[Ot])}}}M(A)&&A.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),rt.__version=K.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function _e(E,A,N,Q,K,rt){let ft=r.convert(N.format,N.colorSpace),it=r.convert(N.type),nt=w(N.internalFormat,ft,it,N.normalized,N.colorSpace),gt=i.get(A),Pt=i.get(N);if(Pt.__renderTarget=A,!gt.__hasExternalTextures){let U=Math.max(1,A.width>>rt),ot=Math.max(1,A.height>>rt);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,rt,nt,U,ot,A.depth,0,ft,it,null):e.texImage2D(K,rt,nt,U,ot,0,ft,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),V(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,K,Pt.__webglTexture,0,j(A)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,K,Pt.__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function xe(E,A,N){if(n.bindRenderbuffer(n.RENDERBUFFER,E),A.depthBuffer){let Q=A.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,rt=v(A.stencilBuffer,K),ft=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;V(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j(A),rt,A.width,A.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,j(A),rt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,rt,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,E)}else{let Q=A.textures;for(let K=0;K<Q.length;K++){let rt=Q[K],ft=r.convert(rt.format,rt.colorSpace),it=r.convert(rt.type),nt=w(rt.internalFormat,ft,it,rt.normalized,rt.colorSpace);V(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j(A),nt,A.width,A.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,j(A),nt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,nt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Le(E,A,N){let Q=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=i.get(A.depthTexture);K.__renderTarget=A;let rt=Q?A.depthTexture.image[0]:A.depthTexture.image;(!K.__webglTexture||rt.width!==A.width||rt.height!==A.height)&&(rt.width=A.width,rt.height=A.height,A.depthTexture.needsUpdate=!0),Q?xt(A.depthTexture,0):Tt(A.depthTexture,0);let ft=K.__webglTexture,it=j(A),nt=Q?n.TEXTURE_CUBE_MAP_POSITIVE_X+N:n.TEXTURE_2D,gt=A.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===qi)V(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,nt,ft,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,gt,nt,ft,0);else if(A.depthTexture.format===es)V(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,nt,ft,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,gt,nt,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(E){let A=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Q){let K=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),A.__depthDisposeCallback=K}A.__boundDepthTexture=Q}if(E.depthTexture&&!A.__autoAllocateDepthBuffer)if(N)for(let Q=0;Q<6;Q++)Le(A.__webglFramebuffer[Q],E,Q);else E.texture.mipmaps.length>0?Le(A.__webglFramebuffer[0],E,0):Le(A.__webglFramebuffer,E,0);else if(N){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]===void 0)A.__webglDepthbuffer[Q]=n.createRenderbuffer(),xe(A.__webglDepthbuffer[Q],E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,rt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),xe(A.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(E,A,N){let Q=i.get(E);A!==void 0&&_e(Q.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Ne(E)}function en(E){let A=E.texture,N=i.get(E),Q=i.get(A);E.addEventListener("dispose",H),I(E);let K=E.textures,rt=E.isWebGLCubeRenderTarget===!0,ft=K.length>1;if(ft||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=A.version,o.memory.textures++),rt){N.__webglFramebuffer=[];for(let it=0;it<6;it++)if(A.mipmaps.length>0){N.__webglFramebuffer[it]=[];for(let nt=0;nt<A.mipmaps.length;nt++)N.__webglFramebuffer[it][nt]=n.createFramebuffer()}else N.__webglFramebuffer[it]=n.createFramebuffer()}else{if(A.mipmaps.length>0){N.__webglFramebuffer=[];for(let it=0;it<A.mipmaps.length;it++)N.__webglFramebuffer[it]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(ft)for(let it=0,nt=K.length;it<nt;it++){let gt=i.get(K[it]);gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture(),o.memory.textures++)}if(E.samples>0&&V(E)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){let nt=K[it];N.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[it]);let gt=r.convert(nt.format,nt.colorSpace),Pt=r.convert(nt.type),U=w(nt.internalFormat,gt,Pt,nt.normalized,nt.colorSpace,E.isXRRenderTarget===!0),ot=j(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,U,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,N.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),xe(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,A);for(let it=0;it<6;it++)if(A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)_e(N.__webglFramebuffer[it][nt],E,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else _e(N.__webglFramebuffer[it],E,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);M(A)?_(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let it=0,nt=K.length;it<nt;it++){let gt=K[it],Pt=i.get(gt),U=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(U=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(U,Pt.__webglTexture),Kt(U,gt),_e(N.__webglFramebuffer,E,gt,n.COLOR_ATTACHMENT0+it,U,0),M(gt)&&_(U)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(it=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,Q.__webglTexture),Kt(it,A),A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)_e(N.__webglFramebuffer[nt],E,A,n.COLOR_ATTACHMENT0,it,nt);else _e(N.__webglFramebuffer,E,A,n.COLOR_ATTACHMENT0,it,0);M(A)?_(it):A.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Ne(E)}function T(E){let A=E.textures;for(let N=0,Q=A.length;N<Q;N++){let K=A[N];if(M(K)&&K.mipmapsAutoUpdate===!0){let rt=b(E),ft=i.get(K).__webglTexture;e.bindTexture(rt,ft),_(rt),e.unbindTexture()}}}let G=[];function et(E){if(E.samples>0){if(V(E)===!1){let A=E.textures,N=E.width,Q=E.height,K=n.COLOR_BUFFER_BIT,rt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=i.get(E),it=A.length>1;if(it)for(let gt=0;gt<A.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let gt=0;gt<A.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let Pt=i.get(A[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pt,0)}n.blitFramebuffer(0,0,N,Q,0,0,N,Q,K,n.NEAREST),l===!0&&(G.length=0,G.push(n.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&G.push(rt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let gt=0;gt<A.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let Pt=i.get(A[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ft.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,Pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let A=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function j(E){return Math.min(s.maxSamples,E.samples)}function V(E){let A=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ht(E){let A=o.render.frame;c.get(E)!==A&&(c.set(E,A),E.update())}function ct(E,A){let N=E.colorSpace,Q=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==Io&&N!==bs&&(Ce.getTransfer(N)===Be?(Q!==Bi||K!==ei)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",N)),A}function ut(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=_t,this.resetTextureUnits=$,this.getTextureUnits=pt,this.setTextureUnits=bt,this.setTexture2D=Tt,this.setTexture2DArray=At,this.setTexture3D=Et,this.setTextureCube=xt,this.rebindTextures=Fe,this.setupRenderTarget=en,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=V,this.dispose=q}function Bv(n,t){function e(i,s=bs){let r,o=Ce.getTransfer(s);if(i===ei)return n.UNSIGNED_BYTE;if(i===zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ru)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nu)return n.BYTE;if(i===iu)return n.SHORT;if(i===to)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===Xn)return n.FLOAT;if(i===qn)return n.HALF_FLOAT;if(i===ou)return n.ALPHA;if(i===au)return n.RGB;if(i===Bi)return n.RGBA;if(i===qi)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===Gl)return n.RED;if(i===Hl)return n.RED_INTEGER;if(i===Ws)return n.RG;if(i===Wl)return n.RG_INTEGER;if(i===$l)return n.RGBA_INTEGER;if(i===ia||i===sa||i===ra||i===oa)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xl||i===ql||i===Yl||i===Zl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jl||i===Kl||i===jl||i===Ql||i===tc||i===aa||i===ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Jl||i===Kl)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ql)return r.COMPRESSED_R11_EAC;if(i===tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return r.COMPRESSED_RG11_EAC;if(i===ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ic)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===oc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ac)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===hc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===uc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===dc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===mc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gc||i===xc||i===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===gc)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===xc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===yc||i===la||i===bc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ti({vertexShader:zv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends Yi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,x=null,p=typeof XRWebGLBinding<"u",m=new Eu,g={},y=e.getContextAttributes(),M=null,_=null,b=[],w=[],v=new le,S=null,I=null,R=new $n;R.viewport=new Ye;let O=new $n;O.viewport=new Ye;let H=[R,O],F=new Ol,W=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let Tt=b[at];return Tt===void 0&&(Tt=new Xr,b[at]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(at){let Tt=b[at];return Tt===void 0&&(Tt=new Xr,b[at]=Tt),Tt.getGripSpace()},this.getHand=function(at){let Tt=b[at];return Tt===void 0&&(Tt=new Xr,b[at]=Tt),Tt.getHandSpace()};function k(at){let Tt=w.indexOf(at.inputSource);if(Tt===-1)return;let At=b[Tt];At!==void 0&&(At.update(at.inputSource,at.frame,h||o),At.dispatchEvent({type:at.type,data:at.inputSource}))}function D(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let at=0;at<b.length;at++){let Tt=w[at];Tt!==null&&(w[at]=null,b[at].disconnect(Tt))}W=null,q=null,m.reset();for(let at in g)delete g[at];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,_=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),I!==null){let at=I.camera;at.fov=I.fov,at.zoom=I.zoom,at.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,i.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,i.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(at){h=at},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&p&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Et=null,xt=null;y.depth&&(xt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?es:qi,Et=y.stencil?fr:ui);let Ut={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new vn(u.textureWidth,u.textureHeight,{format:Bi,type:ei,depthTexture:new ki(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new vn(d.framebufferWidth,d.framebufferHeight,{format:Bi,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(at){for(let Tt=0;Tt<at.removed.length;Tt++){let At=at.removed[Tt],Et=w.indexOf(At);Et>=0&&(w[Et]=null,b[Et].disconnect(At))}for(let Tt=0;Tt<at.added.length;Tt++){let At=at.added[Tt],Et=w.indexOf(At);if(Et===-1){for(let Ut=0;Ut<b.length;Ut++)if(Ut>=w.length){w.push(At),Et=Ut;break}else if(w[Ut]===null){w[Ut]=At,Et=Ut;break}if(Et===-1)break}let xt=b[Et];xt&&xt.connect(At)}}function z(at,Tt){Tt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(Tt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let Tt=at.near,At=at.far;m.texture!==null&&(m.depthNear>0&&(Tt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),F.near=O.near=R.near=Tt,F.far=O.far=R.far=At,(W!==F.near||q!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),W=F.near,q=F.far),F.layers.mask=at.layers.mask|6,R.layers.mask=F.layers.mask&-5,O.layers.mask=F.layers.mask&-3;let Et=at.parent,xt=F.cameras;z(F,Et);for(let Ut=0;Ut<xt.length;Ut++)z(xt[Ut],Et);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&at.isPerspectiveCamera&&(I={camera:at,fov:at.fov,zoom:at.zoom}),$(at,F,Et)};function $(at,Tt,At){At===null?at.matrix.copy(Tt.matrixWorld):(at.matrix.copy(At.matrixWorld),at.matrix.invert(),at.matrix.multiply(Tt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(Tt.projectionMatrix),at.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=_l*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(at){return g[at]};let pt=null;function bt(at,Tt){if(c=Tt.getViewerPose(h||o),x=Tt,c!==null){let At=c.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Et=!1;At.length!==F.cameras.length&&(F.cameras.length=0,Et=!0);for(let zt=0;zt<At.length;zt++){let Kt=At[zt],de=null;if(d!==null)de=d.getViewport(Kt);else{let Se=f.getViewSubImage(u,Kt);de=Se.viewport,zt===0&&(t.setRenderTargetTextures(_,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(_))}let qt=H[zt];qt===void 0&&(qt=new $n,qt.layers.enable(zt),qt.viewport=new Ye,H[zt]=qt),qt.matrix.fromArray(Kt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Kt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(de.x,de.y,de.width,de.height),zt===0&&(F.matrix.copy(qt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Et===!0&&F.cameras.push(qt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&p){f=i.getBinding();let zt=f.getDepthInformation(At[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(xt&&xt.includes("camera-access")&&p){t.state.unbindTexture(),f=i.getBinding();for(let zt=0;zt<At.length;zt++){let Kt=At[zt].camera;if(Kt){let de=g[Kt];de||(de=new Ho,g[Kt]=de);let qt=f.getCameraImage(Kt);de.sourceTexture=qt}}}}for(let At=0;At<b.length;At++){let Et=w[At],xt=b[At];Et!==null&&xt!==void 0&&xt.update(Et,Tt,h||o)}pt&&pt(at,Tt),Tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Tt}),x=null}let _t=new Sp;_t.setAnimationLoop(bt),this.setAnimationLoop=function(at){pt=at},this.dispose=function(){}}},Gv=new ye,Np=new fe;Np.set(-1,0,0,0,1,0,0,0,1);function Hv(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,pu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),p(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,_=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Np),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function p(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wv(n,t,e,i){let s={},r={};function o(y,M){let _=M.program;i.uniformBlockBinding(y,_,s[y.id])}function a(y,M){let _=s[y.id];_===void 0&&(x(y),_=l(y),s[y.id]=_,y.addEventListener("dispose",m));let b=M.program;i.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(h(y),r[y.id]=w)}function l(y){let M=n.createBuffer(),_=y.__size,b=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,_,b),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function h(y){let M=s[y.id],_=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,v=_.length;w<v;w++){let S=_[w];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)c(S[I],w,I,b);else c(S,w,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(y,M,_,b){if(u(y,M,_,b)===!0){let w=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){let R=v[I],O=p(R,!0);f(R,y.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,y.__data)}}function f(y,M,_){typeof y=="number"||typeof y=="boolean"?M[_]=y:y.isMatrix3?(M[_]=y.elements[0],M[_+1]=y.elements[1],M[_+2]=y.elements[2],M[_+3]=0,M[_+4]=y.elements[3],M[_+5]=y.elements[4],M[_+6]=y.elements[5],M[_+7]=0,M[_+8]=y.elements[6],M[_+9]=y.elements[7],M[_+10]=y.elements[8],M[_+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-_),_):y.toArray(M,_)}function u(y,M,_,b){let w=y.value,v=M+"_"+_;if(Array.isArray(w)){b[v]===void 0&&(b[v]=[]);let S=b[v],I=!1;for(let R=0;R<w.length;R++)d(w[R],S,R)===!0&&(I=!0);return I}return d(w,b,v)}function d(y,M,_){if(M[_]===void 0)return typeof y=="number"||typeof y=="boolean"?M[_]=y:ArrayBuffer.isView(y)?M[_]=y.slice():M[_]=y.clone(),!0;{let b=M[_];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return M[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function x(y){let M=y.uniforms,_=0,b=16;for(let v=0,S=M.length;v<S;v++){let I=Array.isArray(M[v])?M[v]:[M[v]];for(let R=0,O=I.length;R<O;R++){let H=I[R],F=Array.isArray(H.value)?H.value:[H.value],W=Array.isArray(M[v])||Array.isArray(H.value),q=_;for(let D=0,B=F.length;D<B;D++){let z=F[D],$=p(z,W),pt=_%b,bt=pt%$.boundary,_t=pt+bt;_+=bt,_t!==0&&b-_t<$.storage&&(_+=b-_t),D===0&&(q=_),_+=$.storage}let k=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new k((_-q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=q}}let w=_%b;return w>0&&(_+=b-w),y.__size=_,y.__cache={},this}function p(y,M){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let M=y.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function Xv(){return ns===null&&(ns=new ko($v,16,16,Ws,qn),ns.name="DFG_LUT",ns.minFilter=pn,ns.magFilter=pn,ns.wrapS=$i,ns.wrapT=$i,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var Cc=class{constructor(t={}){let{canvas:e=$d(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ei}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=o;let p=d,m=new Set([$l,Wl,Hl]),g=new Set([ei,ui,to,fr,zl,Vl]),y=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,w=null,v=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,H=null,F=null,W=null,q=null;this._outputColorSpace=ln;let k=0,D=0,B=null,z=-1,$=null,pt=new Ye,bt=new Ye,_t=null,at=new ee(0),Tt=0,At=e.width,Et=e.height,xt=1,Ut=null,ae=null,zt=new Ye(0,0,At,Et),Kt=new Ye(0,0,At,Et),de=!1,qt=new Os,Se=new Ml,Ae=!1,Pe=!1,_e=new ye,xe=new st,Le=new Ye,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function en(){return B===null?xt:1}let T=i;function G(P,Y){return e.getContext(P,Y)}let et,j,V,ht,ct,ut,E,A,N,Q,K,rt,ft,it,nt,gt,Pt,U,ot,mt,St,Lt,Dt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),T===null){let Y="webgl2";if(T=G(Y,P),T===null)throw G(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(P){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),oe("WebGLRenderer: "+P.message),P}function Qt(){et=new i_(T),et.init(),St=new Bv(T,et),j=new X1(T,et,t,St),V=new Ov(T,et),j.reversedDepthBuffer&&u&&V.buffers.depth.setReversed(!0),F=T.createFramebuffer(),W=T.createFramebuffer(),q=T.createFramebuffer(),ht=new o_(T),ct=new wv,ut=new kv(T,et,V,ct,j,St,ht),E=new n_(R),A=new rg(T),Lt=new W1(T,A),N=new s_(T,A,ht,Lt),Q=new l_(T,N,A,Lt,ht),U=new a_(T,j,ut),nt=new q1(ct),K=new Mv(R,E,et,j,Lt,nt),rt=new Hv(R,ct),ft=new Tv,it=new Pv(et),Pt=new H1(R,E,V,Q,x,l),gt=new Uv(R,Q,j),Dt=new Wv(T,ht,j,V),ot=new $1(T,et,ht),mt=new r_(T,et,ht),ht.programs=K.programs,R.capabilities=j,R.extensions=et,R.properties=ct,R.renderLists=ft,R.shadowMap=gt,R.state=V,R.info=ht}p!==ei&&(I=new h_(p,e.width,e.height,a,s,r));let vt=new Cu(R,T);this.xr=vt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let P=et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(P){P===void 0||P===xt||(xt=P,this.setSize(At,Et,!1))},this.getSize=function(P){return P.set(At,Et)},this.setSize=function(P,Y,lt=!0){if(vt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}At=P,Et=Y,e.width=Math.floor(P*xt),e.height=Math.floor(Y*xt),lt===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(At*xt,Et*xt).floor()},this.setDrawingBufferSize=function(P,Y,lt){At=P,Et=Y,xt=lt,e.width=Math.floor(P*lt),e.height=Math.floor(Y*lt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,P,Y)},this.setEffects=function(P){if(p===ei){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Y=0;Y<P.length;Y++)if(P[Y].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(pt)},this.getViewport=function(P){return P.copy(zt)},this.setViewport=function(P,Y,lt,tt){P.isVector4?zt.set(P.x,P.y,P.z,P.w):zt.set(P,Y,lt,tt),V.viewport(pt.copy(zt).multiplyScalar(en()).round())},this.getScissor=function(P){return P.copy(Kt)},this.setScissor=function(P,Y,lt,tt){P.isVector4?Kt.set(P.x,P.y,P.z,P.w):Kt.set(P,Y,lt,tt),V.scissor(bt.copy(Kt).multiplyScalar(en()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(P){V.setScissorTest(de=P)},this.setOpaqueSort=function(P){Ut=P},this.setTransparentSort=function(P){ae=P},this.getClearColor=function(P){return P.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,lt=!0){let tt=0;if(P){let Z=!1;if(B!==null){let It=B.texture.format;Z=m.has(It)}if(Z){let It=B.texture.type,Ft=g.has(It),Rt=Pt.getClearColor(),kt=Pt.getClearAlpha(),Ht=Rt.r,ie=Rt.g,Te=Rt.b;Ft?(y[0]=Ht,y[1]=ie,y[2]=Te,y[3]=kt,T.clearBufferuiv(T.COLOR,0,y)):(M[0]=Ht,M[1]=ie,M[2]=Te,M[3]=kt,T.clearBufferiv(T.COLOR,0,M))}else tt|=T.COLOR_BUFFER_BIT}Y&&(tt|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(tt|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&T.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),H=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),I!==null&&I.dispose(),Pt.dispose(),ft.dispose(),it.dispose(),ut.dispose(),ct.dispose(),E.dispose(),Q.dispose(),N.dispose(),Lt.dispose(),Dt.dispose(),K.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",_n),vt.removeEventListener("sessionend",fs),xi.stop()};function ne(P){P.preventDefault(),fu("WebGLRenderer: Context Lost."),O=!0}function $t(){fu("WebGLRenderer: Context Restored."),O=!1;let P=ht.autoReset,Y=gt.enabled,lt=gt.autoUpdate,tt=gt.needsUpdate,Z=gt.type;Qt(),ht.autoReset=P,gt.enabled=Y,gt.autoUpdate=lt,gt.needsUpdate=tt,gt.type=Z}function Ot(P){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pe(P){let Y=P.target;Y.removeEventListener("dispose",pe),He(Y)}function He(P){Ze(P),ct.remove(P)}function Ze(P){let Y=ct.get(P).programs;Y!==void 0&&(Y.forEach(function(lt){K.releaseProgram(lt)}),(P.isShaderMaterial||P.isNodeMaterial)&&K.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,lt,tt,Z,It){Y===null&&(Y=Ne);let Ft=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Rt=kn(P,Y,lt,tt,Z);V.setMaterial(tt,Ft);let kt=lt.index,Ht=1;if(tt.wireframe===!0){if(kt=N.getWireframeAttribute(lt),kt===void 0)return;Ht=2}let ie=lt.drawRange,Te=lt.attributes.position,Yt=ie.start*Ht,me=(ie.start+ie.count)*Ht;It!==null&&(Yt=Math.max(Yt,It.start*Ht),me=Math.min(me,(It.start+It.count)*Ht)),kt!==null?(Yt=Math.max(Yt,0),me=Math.min(me,kt.count)):Te!=null&&(Yt=Math.max(Yt,0),me=Math.min(me,Te.count));let ke=me-Yt;if(ke<0||ke===1/0)return;Lt.setup(Z,tt,Rt,lt,kt);let se,ue=ot;if(kt!==null&&(se=A.get(kt),ue=mt,ue.setIndex(se)),Z.isMesh)tt.wireframe===!0?(V.setLineWidth(tt.wireframeLinewidth*en()),ue.setMode(T.LINES)):ue.setMode(T.TRIANGLES);else if(Z.isLine){let Ue=tt.linewidth;Ue===void 0&&(Ue=1),V.setLineWidth(Ue*en()),Z.isLineSegments?ue.setMode(T.LINES):Z.isLineLoop?ue.setMode(T.LINE_LOOP):ue.setMode(T.LINE_STRIP)}else Z.isPoints?ue.setMode(T.POINTS):Z.isSprite&&ue.setMode(T.TRIANGLES);if(Z.isBatchedMesh)if(et.get("WEBGL_multi_draw"))ue.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ue=Z._multiDrawStarts,Zt=Z._multiDrawCounts,wn=Z._multiDrawCount,be=kt?A.get(kt).bytesPerElement:1,We=ct.get(tt).currentProgram.getUniforms();for(let ze=0;ze<wn;ze++)We.setValue(T,"_gl_DrawID",ze),ue.render(Ue[ze]/be,Zt[ze])}else if(Z.isInstancedMesh)ue.renderInstances(Yt,ke,Z.count);else if(lt.isInstancedBufferGeometry){let Ue=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Zt=Math.min(lt.instanceCount,Ue);ue.renderInstances(Yt,ke,Zt)}else ue.render(Yt,ke)};function xn(P,Y,lt,tt){H!==null&&P.isNodeMaterial&&H.setObject(tt,P),Ae===!0&&nt.setState(P,lt,!1),P.transparent===!0&&P.side===Ai&&P.forceSinglePass===!1?(P.side=Tn,P.needsUpdate=!0,On(P,Y,tt),P.side=Vs,P.needsUpdate=!0,On(P,Y,tt),P.side=Ai):On(P,Y,tt)}this.compile=function(P,Y,lt=null){lt===null&&(lt=P),H!==null&&H.renderStart(P,Y,lt),w=it.get(lt),w.init(Y),S.push(w),lt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),P!==lt&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),H!==null&&H.updateLights(w.state.lightsArray),Pe=this.localClippingEnabled,Ae=nt.init(this.clippingPlanes,Pe),Ae===!0&&nt.setGlobalState(this.clippingPlanes,Y),H!==null&&gt.render(w.state.shadowsArray,lt,Y);let tt=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let It=Z.material;if(It)if(Array.isArray(It))for(let Ft=0;Ft<It.length;Ft++){let Rt=It[Ft];xn(Rt,lt,Y,Z),tt.add(Rt)}else xn(It,lt,Y,Z),tt.add(It)}),w=S.pop(),H!==null&&H.renderEnd(),tt},this.compileAsync=function(P,Y,lt=null){let tt=this.compile(P,Y,lt);return new Promise(Z=>{function It(){if(tt.forEach(function(Ft){let kt=ct.get(Ft).currentProgram;(kt===void 0||kt.isReady())&&tt.delete(Ft)}),tt.size===0){Z(P);return}setTimeout(It,10)}et.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let gi=null;function Nn(P){gi&&gi(P)}function _n(){xi.stop()}function fs(){xi.start()}let xi=new Sp;xi.setAnimationLoop(Nn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(P){gi=P,vt.setAnimationLoop(P),P===null?xi.stop():xi.start()},vt.addEventListener("sessionstart",_n),vt.addEventListener("sessionend",fs),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(P,Y);let lt=vt.enabled===!0&&vt.isPresenting===!0,tt=I!==null&&(B===null||lt)&&I.begin(R,B);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(Y),Y=vt.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,Y,B),w=it.get(P,S.length),w.init(Y),w.state.textureUnits=ut.getTextureUnits(),S.push(w),_e.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Se.setFromArrayCamera(Y):qt.setFromProjectionMatrix(_e,Mi,Y.reversedDepth),Pe=this.localClippingEnabled,Ae=nt.init(this.clippingPlanes,Pe),b=ft.get(P,v.length),b.init(),v.push(b),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Ft=R.xr.getDepthSensingMesh();Ft!==null&&zi(Ft,Y,-1/0,R.sortObjects)}zi(P,Y,0,R.sortObjects),b.finish(),H!==null&&H.updateLights(w.state.lightsArray),R.sortObjects===!0&&b.sort(Ut,ae),Fe=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Fe&&Pt.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&nt.beginShadows();let Z=w.state.shadowsArray;if(gt.render(Z,P,Y),Ae===!0&&nt.endShadows(),(tt&&I.hasRenderPass())===!1){let Ft=b.opaque,Rt=b.transmissive;if(w.setupLights(),Y.isArrayCamera){let kt=Y.cameras;if(Rt.length>0)for(let Ht=0,ie=kt.length;Ht<ie;Ht++){let Te=kt[Ht];re(Ft,Rt,P,Te)}Fe&&Pt.render(P);for(let Ht=0,ie=kt.length;Ht<ie;Ht++){let Te=kt[Ht];ii(b,P,Te,Te.viewport)}}else Rt.length>0&&re(Ft,Rt,P,Y),Fe&&Pt.render(P),ii(b,P,Y)}B!==null&&D===0&&(ut.updateMultisampleRenderTarget(B),ut.updateRenderTargetMipmap(B)),tt&&I.end(R),P.isScene===!0&&P.onAfterRender(R,P,Y),Lt.resetDefaultState(),z=-1,$=null,S.pop(),S.length>0?(w=S[S.length-1],ut.setTextureUnits(w.state.textureUnits),Ae===!0&&nt.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?b=v[v.length-1]:b=null,H!==null&&H.renderEnd()};function zi(P,Y,lt,tt){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)lt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)w.pushLight(P),P.castShadow&&w.pushShadow(P);else if(P.isSprite){let Ft=Y.isArrayCamera?Se:qt;if(!P.frustumCulled||P.intersectsFrustum(Ft)){tt&&Le.setFromMatrixPosition(P.matrixWorld).applyMatrix4(_e);let Rt=Q.update(P),kt=P.material;kt.visible&&b.push(P,Rt,kt,lt,Le.z,null,Y)}}else if(P.isMesh||P.isLine||P.isPoints){let Ft=Y.isArrayCamera?Se:qt;if(!P.frustumCulled||P.intersectsFrustum(Ft)){let Rt=Q.update(P),kt=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Le.copy(P.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Le.copy(Rt.boundingSphere.center)),Le.applyMatrix4(P.matrixWorld).applyMatrix4(_e)),Array.isArray(kt)){let Ht=Rt.groups;for(let ie=0,Te=Ht.length;ie<Te;ie++){let Yt=Ht[ie],me=kt[Yt.materialIndex];me&&me.visible&&b.push(P,Rt,me,lt,Le.z,Yt,Y)}}else kt.visible&&b.push(P,Rt,kt,lt,Le.z,null,Y)}}}let It=P.children;for(let Ft=0,Rt=It.length;Ft<Rt;Ft++)zi(It[Ft],Y,lt,tt)}function ii(P,Y,lt,tt){let{opaque:Z,transmissive:It,transparent:Ft}=P;w.setupLightsView(lt),Ae===!0&&nt.setGlobalState(R.clippingPlanes,lt),tt&&V.viewport(pt.copy(tt)),Z.length>0&&Fn(Z,Y,lt),It.length>0&&Fn(It,Y,lt),Ft.length>0&&Fn(Ft,Y,lt),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function re(P,Y,lt,tt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[tt.id]===void 0){let Yt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[tt.id]=new vn(1,1,{generateMipmaps:!0,type:Yt?qn:ei,minFilter:ur,samples:Math.max(4,j.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let It=w.state.transmissionRenderTarget[tt.id],Ft=tt.viewport||pt;It.setSize(Ft.z*R.transmissionResolutionScale,Ft.w*R.transmissionResolutionScale);let Rt=R.getRenderTarget(),kt=R.getActiveCubeFace(),Ht=R.getActiveMipmapLevel();R.setRenderTarget(It),R.getClearColor(at),Tt=R.getClearAlpha(),Tt<1&&R.setClearColor(16777215,.5),R.clear(),Fe&&Pt.render(lt);let ie=R.toneMapping;R.toneMapping=ts;let Te=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),w.setupLightsView(tt),Ae===!0&&nt.setGlobalState(R.clippingPlanes,tt),Fn(P,lt,tt),ut.updateMultisampleRenderTarget(It),ut.updateRenderTargetMipmap(It),et.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let me=0,ke=Y.length;me<ke;me++){let se=Y[me],{object:ue,geometry:Ue,material:Zt,group:wn}=se;if(Zt.side===Ai&&ue.layers.test(tt.layers)){let be=Zt.side;Zt.side=Tn,Zt.needsUpdate=!0,Hn(ue,lt,tt,Ue,Zt,wn),Zt.side=be,Zt.needsUpdate=!0,Yt=!0}}Yt===!0&&(ut.updateMultisampleRenderTarget(It),ut.updateRenderTargetMipmap(It))}R.setRenderTarget(Rt,kt,Ht),R.setClearColor(at,Tt),Te!==void 0&&(tt.viewport=Te),R.toneMapping=ie}function Fn(P,Y,lt){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,It=P.length;Z<It;Z++){let Ft=P[Z],{object:Rt,geometry:kt,group:Ht}=Ft,ie=Ft.material;ie.allowOverride===!0&&tt!==null&&(ie=tt),Rt.layers.test(lt.layers)&&Hn(Rt,Y,lt,kt,ie,Ht)}}function Hn(P,Y,lt,tt,Z,It){H!==null&&Z.isNodeMaterial&&H.setObject(P,Z),P.onBeforeRender(R,Y,lt,tt,Z,It),P.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(R,Y,lt,tt,P,It),Z.transparent===!0&&Z.side===Ai&&Z.forceSinglePass===!1?(Z.side=Tn,Z.needsUpdate=!0,R.renderBufferDirect(lt,Y,tt,Z,P,It),Z.side=Vs,Z.needsUpdate=!0,R.renderBufferDirect(lt,Y,tt,Z,P,It),Z.side=Ai):R.renderBufferDirect(lt,Y,tt,Z,P,It),P.onAfterRender(R,Y,lt,tt,Z,It)}function Un(P){let Y=0;for(let lt of P)lt.texture!==null&&Y++;return Y}function On(P,Y,lt){Y.isScene!==!0&&(Y=Ne);let tt=ct.get(P),Z=w.state.lights,It=w.state.shadowsArray,Ft=Z.state.version,Rt=K.getParameters(P,Z.state,It,Y,lt,w.state.lightProbeGridArray),kt=K.getProgramCacheKey(Rt),Ht=tt.programs;tt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Y.environment:null,tt.fog=Y.fog;let ie=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;tt.envMap=E.get(P.envMap||tt.environment,ie),tt.envMapRotation=tt.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Ht===void 0&&(P.addEventListener("dispose",pe),Ht=new Map,tt.programs=Ht,tt.programVariants=new Map);let Te=Ht.get(kt);if(Te!==void 0){if(tt.currentProgram===Te&&tt.lightsStateVersion===Ft)return Ln(P,Rt),Te}else Rt.uniforms=K.getUniforms(P),H!==null&&P.isNodeMaterial&&H.build(P,lt,Rt),P.onBeforeCompile(Rt,R),Te=K.acquireProgram(Rt,kt),Ht.set(kt,Te),tt.uniforms=Rt.uniforms;let Yt=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Yt.clippingPlanes=nt.uniform),Ln(P,Rt),tt.needsLights=Wn(P),tt.lightsStateVersion=Ft,tt.needsLights&&(Yt.ambientLightColor.value=Z.state.ambient,Yt.sunLights.value=Z.state.sun,Yt.sunLightShadows.value=Z.state.sunShadow,Yt.directionalLights.value=Z.state.directional,Yt.directionalLightShadows.value=Z.state.directionalShadow,Yt.spotLights.value=Z.state.spot,Yt.spotLightShadows.value=Z.state.spotShadow,Yt.rectAreaLights.value=Z.state.rectArea,Yt.ltc_1.value=Z.state.rectAreaLTC1,Yt.ltc_2.value=Z.state.rectAreaLTC2,Yt.pointLights.value=Z.state.point,Yt.pointLightShadows.value=Z.state.pointShadow,Yt.hemisphereLights.value=Z.state.hemi,Yt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Yt.sunShadowCascade.value=Z.state.sunShadowCascade,Yt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Yt.spotLightMatrix.value=Z.state.spotLightMatrix,Yt.spotLightMap.value=Z.state.spotLightMap,Yt.pointShadowMatrix.value=Z.state.pointShadowMatrix),tt.numLightProbeGrids=Un(w.state.lightProbeGridArray),tt.currentProgram=Te,tt.uniformsList=null,Te}function Pi(P,Y,lt,tt,Z){let It=ct.get(P),Ft=It.currentProgram.id+","+tt+","+Z,Rt=It.programVariants.get(Ft);return Rt===void 0?(Rt=On(P,Y,lt),It.programVariants.set(Ft,Rt)):(It.currentProgram=Rt,It.uniformsList=null,It.outputColorSpace=tt,It.toneMapping=Z),Rt}function Je(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=eo.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Ln(P,Y){let lt=ct.get(P);lt.outputColorSpace=Y.outputColorSpace,lt.batching=Y.batching,lt.batchingColor=Y.batchingColor,lt.instancing=Y.instancing,lt.instancingColor=Y.instancingColor,lt.instancingMorph=Y.instancingMorph,lt.skinning=Y.skinning,lt.morphTargets=Y.morphTargets,lt.morphNormals=Y.morphNormals,lt.morphColors=Y.morphColors,lt.morphTargetsCount=Y.morphTargetsCount,lt.numClippingPlanes=Y.numClippingPlanes,lt.numIntersection=Y.numClipIntersection,lt.vertexAlphas=Y.vertexAlphas,lt.vertexTangents=Y.vertexTangents,lt.toneMapping=Y.toneMapping}function kn(P,Y,lt,tt,Z){Y.isScene!==!0&&(Y=Ne),ut.resetTextureUnits();let It=Y.fog,Ft=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?Y.environment:null,Rt=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ce.workingColorSpace,kt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Ht=E.get(tt.envMap||Ft,kt),ie=tt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Te=!!lt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Yt=!!lt.morphAttributes.position,me=!!lt.morphAttributes.normal,ke=!!lt.morphAttributes.color,se=ts;tt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(se=R.toneMapping);let ue=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Ue=ue!==void 0?ue.length:0,Zt=ct.get(tt),wn=w.state.lights;if(Ae===!0&&(Pe===!0||P!==$)){let ve=P===$&&tt.id===z;nt.setState(tt,P,ve)}let be=!1,We=!1;tt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==wn.state.version||Z.isBatchedMesh&&Zt.batching===!1||!Z.isBatchedMesh&&Zt.batching===!0||Z.isBatchedMesh&&Zt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Zt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Zt.instancing===!1||!Z.isInstancedMesh&&Zt.instancing===!0||Z.isSkinnedMesh&&Zt.skinning===!1||!Z.isSkinnedMesh&&Zt.skinning===!0||Z.isInstancedMesh&&Zt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Zt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Zt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Zt.instancingMorph===!1&&Z.morphTexture!==null||Zt.envMap!==Ht||tt.fog===!0&&Zt.fog!==It||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==nt.numPlanes||Zt.numIntersection!==nt.numIntersection)||Zt.vertexAlphas!==ie||Zt.vertexTangents!==Te||Zt.morphTargets!==Yt||Zt.morphNormals!==me||Zt.morphColors!==ke||Zt.morphTargetsCount!==Ue||Zt.numLightProbeGrids!==Un(w.state.lightProbeGridArray)?be=!0:(Zt.outputColorSpace!==Rt||Zt.toneMapping!==se)&&(We=!0):(be=!0,Zt.__version=tt.version);let ze=Zt.currentProgram;(be===!0||We===!0)&&(ze=We===!0?Pi(tt,Y,Z,Rt,se):On(tt,Y,Z),H&&tt.isNodeMaterial&&H.onUpdateProgram(tt,ze,Zt));let _i=!1,si=!1,Li=!1,Ee=ze.getUniforms(),rn=Zt.uniforms;if(V.useProgram(ze.program)&&(_i=!0,si=!0,Li=!0),tt.id!==z&&(z=tt.id,si=!0),_i||$!==P){V.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ee.setValue(T,"projectionMatrix",P.projectionMatrix),Ee.setValue(T,"viewMatrix",P.matrixWorldInverse);let on=Ee.map.cameraPosition;on!==void 0&&on.setValue(T,xe.setFromMatrixPosition(P.matrixWorld)),j.logarithmicDepthBuffer&&Ee.setValue(T,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ee.setValue(T,"isOrthographic",P.isOrthographicCamera===!0),$!==P&&($=P,si=!0,Li=!0)}if(Zt.needsLights&&(wn.state.sunShadowMap.length>0&&Ee.setValue(T,"sunShadowMap",wn.state.sunShadowMap,ut),wn.state.directionalShadowMap.length>0&&Ee.setValue(T,"directionalShadowMap",wn.state.directionalShadowMap,ut),wn.state.spotShadowMap.length>0&&Ee.setValue(T,"spotShadowMap",wn.state.spotShadowMap,ut),wn.state.pointShadowMap.length>0&&Ee.setValue(T,"pointShadowMap",wn.state.pointShadowMap,ut)),Z.isSkinnedMesh){Ee.setOptional(T,Z,"bindMatrix"),Ee.setOptional(T,Z,"bindMatrixInverse");let ve=Z.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),Ee.setValue(T,"boneTexture",ve.boneTexture,ut))}Z.isBatchedMesh&&(Ee.setOptional(T,Z,"batchingTexture"),Ee.setValue(T,"batchingTexture",Z._matricesTexture,ut),Ee.setOptional(T,Z,"batchingIdTexture"),Ee.setValue(T,"batchingIdTexture",Z._indirectTexture,ut),Ee.setOptional(T,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ee.setValue(T,"batchingColorTexture",Z._colorsTexture,ut));let Jn=lt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&U.update(Z,lt,ze),(si||Zt.receiveShadow!==Z.receiveShadow)&&(Zt.receiveShadow=Z.receiveShadow,Ee.setValue(T,"receiveShadow",Z.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&Y.environment!==null&&(rn.envMapIntensity.value=Y.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=Xv()),si){if(Ee.setValue(T,"toneMappingExposure",R.toneMappingExposure),Zt.needsLights&&Zn(rn,Li),It&&tt.fog===!0&&rt.refreshFogUniforms(rn,It),rt.refreshMaterialUniforms(rn,tt,xt,Et,w.state.transmissionRenderTarget[P.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let ve=_,on=0;for(let Kn of w.state.lightProbeGridArray)Kn.texture!==null&&(ve.textures[on]=Kn.texture,ve.min[on]=Kn.boundingBox.min,ve.max[on]=Kn.boundingBox.max,ve.resolution[on]=Kn.resolution,ve.intensity[on]=Kn.intensity,on++);for(let Kn in ve)ve[Kn].length=on;rn.probesSH.value=ve.textures,rn.probesMin.value=ve.min,rn.probesMax.value=ve.max,rn.probesResolution.value=ve.resolution,rn.probesIntensity.value=ve.intensity}eo.upload(T,Je(Zt),rn,ut)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(eo.upload(T,Je(Zt),rn,ut),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ee.setValue(T,"center",Z.center),Ee.setValue(T,"modelViewMatrix",Z.modelViewMatrix),Ee.setValue(T,"normalMatrix",Z.normalMatrix),Ee.setValue(T,"modelMatrix",Z.matrixWorld),tt.uniformsGroups!==void 0){let ve=tt.uniformsGroups;for(let on=0,Kn=ve.length;on<Kn;on++){let Ks=ve[on];Dt.update(Ks,ze),Dt.bind(Ks,ze)}}return ze}function Zn(P,Y){P.ambientLightColor.needsUpdate=Y,P.sunLights.needsUpdate=Y,P.sunLightShadows.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Wn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(P,Y,lt){let tt=ct.get(P);tt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ct.get(P.texture).__webglTexture=Y,ct.get(P.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:lt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){let lt=ct.get(P);lt.__webglFramebuffer=Y,lt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,lt=0){B=P,k=Y,D=lt;let tt=null,Z=!1,It=!1;if(P){let Rt=ct.get(P);if(Rt.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(T.FRAMEBUFFER,Rt.__webglFramebuffer),pt.copy(P.viewport),bt.copy(P.scissor),_t=P.scissorTest,V.viewport(pt),V.scissor(bt),V.setScissorTest(_t),z=-1;return}else if(Rt.__webglFramebuffer===void 0)ut.setupRenderTarget(P);else if(Rt.__hasExternalTextures)ut.rebindTextures(P,ct.get(P.texture).__webglTexture,ct.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ie=P.depthTexture;if(Rt.__boundDepthTexture!==ie){if(ie!==null&&ct.has(ie)&&(P.width!==ie.image.width||P.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(P)}}let kt=P.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(It=!0);let Ht=ct.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ht[Y])?tt=Ht[Y][lt]:tt=Ht[Y],Z=!0):P.samples>0&&ut.useMultisampledRTT(P)===!1?tt=ct.get(P).__webglMultisampledFramebuffer:Array.isArray(Ht)?tt=Ht[lt]:tt=Ht,pt.copy(P.viewport),bt.copy(P.scissor),_t=P.scissorTest}else pt.copy(zt).multiplyScalar(xt).round(),bt.copy(Kt).multiplyScalar(xt).round(),_t=de;if(lt!==0&&(tt=F),V.bindFramebuffer(T.FRAMEBUFFER,tt)&&V.drawBuffers(P,tt),V.viewport(pt),V.scissor(bt),V.setScissorTest(_t),Z){let Rt=ct.get(P.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Rt.__webglTexture,lt)}else if(It){let Rt=Y;for(let kt=0;kt<P.textures.length;kt++){let Ht=ct.get(P.textures[kt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+kt,Ht.__webglTexture,lt,Rt)}}else if(P!==null&&lt!==0){let Rt=ct.get(P.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Rt.__webglTexture,lt)}z=-1};function Cs(P){let Y=ct.get(P);return(Y.__readFormat!==P.format||Y.__readType!==P.type)&&(Y.__readFormat=P.format,Y.__readType=P.type,Y.__formatReadable=j.textureFormatReadable(P.format),Y.__typeReadable=j.textureTypeReadable(P.type)),Y}this.readRenderTargetPixels=function(P,Y,lt,tt,Z,It,Ft,Rt=0){if(!(P&&P.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(kt=kt[Ft]),Array.isArray(kt)&&(kt=kt[0]),kt){let Ht=V.getBoundFramebuffer(T.READ_FRAMEBUFFER);V.bindFramebuffer(T.READ_FRAMEBUFFER,kt);try{let ie=P.textures[Rt],Te=ie.format,Yt=ie.type;P.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Rt);let me=Cs(ie);if(me.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-tt&&lt>=0&&lt<=P.height-Z&&T.readPixels(Y,lt,tt,Z,St.convert(Te),St.convert(Yt),It)}finally{V.bindFramebuffer(T.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(P,Y,lt,tt,Z,It,Ft,Rt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ft!==void 0&&(kt=kt[Ft]),Array.isArray(kt)&&(kt=kt[0]),kt)if(Y>=0&&Y<=P.width-tt&&lt>=0&&lt<=P.height-Z){let Ht=V.getBoundFramebuffer(T.READ_FRAMEBUFFER);V.bindFramebuffer(T.READ_FRAMEBUFFER,kt);let ie=P.textures[Rt],Te=ie.format,Yt=ie.type;P.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Rt);let me=Cs(ie);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,ke),T.bufferData(T.PIXEL_PACK_BUFFER,It.byteLength,T.STREAM_READ),T.readPixels(Y,lt,tt,Z,St.convert(Te),St.convert(Yt),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(T.READ_FRAMEBUFFER,Ht);let se=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await qd(T,se,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,ke),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,It),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(ke),T.deleteSync(se),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,lt=0){let tt=Math.pow(2,-lt),Z=Math.floor(P.image.width*tt),It=Math.floor(P.image.height*tt),Ft=Y!==null?Y.x:0,Rt=Y!==null?Y.y:0;ut.setTexture2D(P,0),V.activeTexture(T.TEXTURE0),T.copyTexSubImage2D(T.TEXTURE_2D,lt,0,0,Ft,Rt,Z,It),V.unbindTexture()},this.copyTextureToTexture=function(P,Y,lt=null,tt=null,Z=0,It=0){let Ft,Rt,kt,Ht,ie,Te,Yt,me,ke,se=P.isCompressedTexture?P.mipmaps[It]:P.image;if(lt!==null)Ft=lt.max.x-lt.min.x,Rt=lt.max.y-lt.min.y,kt=lt.isBox3?lt.max.z-lt.min.z:1,Ht=lt.min.x,ie=lt.min.y,Te=lt.isBox3?lt.min.z:0;else{let Ee=Math.pow(2,-Z);Ft=Math.floor(P.width*Ee),Rt=Math.floor(P.height*Ee),P.isDataArrayTexture?kt=se.depth:P.isData3DTexture?kt=Math.floor(se.depth*Ee):kt=1,Ht=0,ie=0,Te=0}tt!==null?(Yt=tt.x,me=tt.y,ke=tt.z):(Yt=0,me=0,ke=0);let ue=St.convert(Y.format),Ue=St.convert(Y.type),Zt;Y.isData3DTexture?(ut.setTexture3D(Y,0),Zt=T.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ut.setTexture2DArray(Y,0),Zt=T.TEXTURE_2D_ARRAY):(ut.setTexture2D(Y,0),Zt=T.TEXTURE_2D),V.activeTexture(T.TEXTURE0),V.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(T.UNPACK_ALIGNMENT,Y.unpackAlignment);let wn=V.getParameter(T.UNPACK_ROW_LENGTH),be=V.getParameter(T.UNPACK_IMAGE_HEIGHT),We=V.getParameter(T.UNPACK_SKIP_PIXELS),ze=V.getParameter(T.UNPACK_SKIP_ROWS),_i=V.getParameter(T.UNPACK_SKIP_IMAGES);V.pixelStorei(T.UNPACK_ROW_LENGTH,se.width),V.pixelStorei(T.UNPACK_IMAGE_HEIGHT,se.height),V.pixelStorei(T.UNPACK_SKIP_PIXELS,Ht),V.pixelStorei(T.UNPACK_SKIP_ROWS,ie),V.pixelStorei(T.UNPACK_SKIP_IMAGES,Te);let si=P.isDataArrayTexture||P.isData3DTexture,Li=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let Ee=ct.get(P),rn=ct.get(Y),Jn=ct.get(Ee.__renderTarget),ve=ct.get(rn.__renderTarget);V.bindFramebuffer(T.READ_FRAMEBUFFER,Jn.__webglFramebuffer),V.bindFramebuffer(T.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let on=0;on<kt;on++)si&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.get(P).__webglTexture,Z,Te+on),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.get(Y).__webglTexture,It,ke+on)),T.blitFramebuffer(Ht,ie,Ht+Ft,ie+Rt,Yt,me,Yt+Ft,me+Rt,T.DEPTH_BUFFER_BIT,T.NEAREST);V.bindFramebuffer(T.READ_FRAMEBUFFER,null),V.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||ct.has(P)){let Ee=ct.get(P),rn=ct.get(Y);V.bindFramebuffer(T.READ_FRAMEBUFFER,W),V.bindFramebuffer(T.DRAW_FRAMEBUFFER,q);for(let Jn=0;Jn<kt;Jn++)si?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ee.__webglTexture,Z,Te+Jn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ee.__webglTexture,Z),Li?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,rn.__webglTexture,It,ke+Jn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,rn.__webglTexture,It),Z!==0?T.blitFramebuffer(Ht,ie,Ht+Ft,ie+Rt,Yt,me,Yt+Ft,me+Rt,T.COLOR_BUFFER_BIT,T.NEAREST):Li?T.copyTexSubImage3D(Zt,It,Yt,me,ke+Jn,Ht,ie,Ft,Rt):T.copyTexSubImage2D(Zt,It,Yt,me,Ht,ie,Ft,Rt);V.bindFramebuffer(T.READ_FRAMEBUFFER,null),V.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Li?P.isDataTexture||P.isData3DTexture?T.texSubImage3D(Zt,It,Yt,me,ke,Ft,Rt,kt,ue,Ue,se.data):Y.isCompressedArrayTexture?T.compressedTexSubImage3D(Zt,It,Yt,me,ke,se.width,se.height,kt,ue,se.data):T.texSubImage3D(Zt,It,Yt,me,ke,Ft,Rt,kt,ue,Ue,se):P.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,It,Yt,me,Ft,Rt,ue,Ue,se.data):P.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,It,Yt,me,se.width,se.height,ue,se.data):T.texSubImage2D(T.TEXTURE_2D,It,Yt,me,Ft,Rt,ue,Ue,se);V.pixelStorei(T.UNPACK_ROW_LENGTH,wn),V.pixelStorei(T.UNPACK_IMAGE_HEIGHT,be),V.pixelStorei(T.UNPACK_SKIP_PIXELS,We),V.pixelStorei(T.UNPACK_SKIP_ROWS,ze),V.pixelStorei(T.UNPACK_SKIP_IMAGES,_i),It===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&T.generateMipmap(Zt),V.unbindTexture()},this.initRenderTarget=function(P){ct.get(P).__webglFramebuffer===void 0&&ut.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ut.setTextureCube(P,0):P.isData3DTexture?ut.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ut.setTexture2DArray(P,0):ut.setTexture2D(P,0),V.unbindTexture()},this.resetState=function(){k=0,D=0,B=null,V.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Fp=[["vatara","\u09AD\u09BE\u099F\u09BE\u09B0\u09BE","Vatara",["\u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7, \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u0993 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u09B0 \u0997\u09BE \u0998\u09C7\u0981\u09B7\u09C7 \u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u0964 \u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09AE\u09CB\u09A1\u09BC \u09A5\u09C7\u0995\u09C7 \u0997\u09C1\u09B2\u09B6\u09BE\u09A8, \u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09A4\u09BF\u09A8 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09B8\u09B9\u099C\u0964","\u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AA\u09BE\u09A1\u09BC\u09BE \u0986\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u09A6\u09C1\u099F\u09CB\u0987 \u0986\u099B\u09C7\u0964 \u09AC\u09BE\u099C\u09BE\u09B0, \u09B8\u09CD\u0995\u09C1\u09B2 \u0993 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u09B9\u09BE\u0981\u099F\u09BE\u09B0 \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC \u09AC\u09B2\u09C7 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A8\u09C7\u0995\u09C7 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u09A8\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C7\u0995 \u0997\u09B2\u09BF \u09B8\u09B0\u09C1\u0964 \u09AA\u09CD\u09B2\u099F \u09A6\u09C7\u0996\u09A4\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0986\u09B8\u09B2 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A5 \u09AE\u09BE\u09AA\u09C1\u09A8 \u098F\u09AC\u0982 \u09AC\u09B0\u09CD\u09B7\u09BE\u09AF\u09BC \u09AA\u09BE\u09A8\u09BF \u099C\u09AE\u09C7 \u0995\u09BF \u09A8\u09BE, \u09AC\u09BE\u09B8\u09BF\u09A8\u09CD\u09A6\u09BE\u09A6\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Vatara sits beside Pragati Sarani, right next to Baridhara and Bashundhara. From Notun Bazar it is easy to reach Gulshan, Kuril and Badda.","It has both old neighbourhoods and new buildings. Markets, schools and hospitals are within walking distance, which many families like.","Many inner lanes are narrow. When you visit a plot, measure the real road width and ask residents whether water collects in the rainy season."]],["badda","\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE","Badda",["\u0997\u09C1\u09B2\u09B6\u09BE\u09A8\u09C7\u09B0 \u09A0\u09BF\u0995 \u09AA\u09C1\u09AC\u09C7, \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09A6\u09C1\u0987 \u09AA\u09BE\u09B6 \u099C\u09C1\u09A1\u09BC\u09C7 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u0964 \u0989\u09A4\u09CD\u09A4\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09AE\u09A7\u09CD\u09AF \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE \u0993 \u09AE\u09C7\u09B0\u09C1\u09B2, \u09A4\u09BF\u09A8 \u0985\u0982\u09B6\u09C7\u09B0 \u099A\u09B0\u09BF\u09A4\u09CD\u09B0 \u09A4\u09BF\u09A8 \u09B0\u0995\u09AE\u0964","\u0997\u09C1\u09B2\u09B6\u09BE\u09A8 \u09B2\u09BF\u0982\u0995 \u09B0\u09CB\u09A1 \u0993 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2 \u0995\u09BE\u099B\u09C7 \u09B9\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u0985\u09AB\u09BF\u09B8\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4\u09C7\u09B0 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE \u09AC\u09C7\u09B6\u09BF\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u09B2\u09BE\u0995\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7 \u09AF\u09C7\u09A4\u09C7 \u09B9\u09AF\u09BC \u09A8\u09BE\u0964","\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u0998\u09A8\u09AC\u09B8\u09A4\u09BF \u09AC\u09B2\u09C7 \u099C\u09AE\u09BF \u099B\u09CB\u099F \u099B\u09CB\u099F \u09AD\u09BE\u0997\u09C7 \u09A5\u09BE\u0995\u09C7, \u09AE\u09BE\u09B2\u09BF\u0995\u0993 \u0985\u09A8\u09C7\u0995 \u09B8\u09AE\u09AF\u09BC \u098F\u0995\u09BE\u09A7\u09BF\u0995\u0964 \u0993\u09AF\u09BC\u09BE\u09B0\u09BF\u09B6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u0995\u09BE\u0997\u099C \u09AC\u09BE\u09A1\u09BC\u09A4\u09BF \u09AF\u09A4\u09CD\u09A8 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"],["Badda lies just east of Gulshan, on both sides of Pragati Sarani. North Badda, Middle Badda and Merul each have their own character.","The Gulshan link road and Hatirjheel are close, so getting to work is convenient. You rarely need to leave the area for daily shopping.","Because it is old and dense, land is held in small pieces, often by several owners. Take extra care with inheritance and partition papers."]],["rampura","\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE","Rampura",["\u09AE\u09BE\u09B2\u09BF\u09AC\u09BE\u0997 \u0986\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE, \u09AA\u09BE\u09B6\u09C7\u0987 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2\u0964 \u09A1\u09BF\u0986\u0987\u099F\u09BF \u09B0\u09CB\u09A1 \u09A7\u09B0\u09C7 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09A6\u09C1\u0987 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","\u09AC\u09B9\u09C1 \u09AC\u099B\u09B0\u09C7\u09B0 \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B2\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09AC\u09BE\u099C\u09BE\u09B0, \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE \u0993 \u0997\u09A3\u09AA\u09B0\u09BF\u09AC\u09B9\u09A8 \u09B8\u09AC\u0987 \u0997\u09CB\u099B\u09BE\u09A8\u09CB\u0964 \u09AE\u09A7\u09CD\u09AF\u09AC\u09BF\u09A4\u09CD\u09A4 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u098F\u099F\u09BF \u09AA\u09B0\u09BF\u099A\u09BF\u09A4 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE\u0964","\u0996\u09BE\u09B2\u09BF \u099C\u09AE\u09BF \u0995\u09AE, \u09A4\u09BE\u0987 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u09BF \u09AD\u09C7\u0999\u09C7 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0995\u09B0\u09BE\u09B0 \u09B8\u09C1\u09AF\u09CB\u0997\u0987 \u09AC\u09C7\u09B6\u09BF \u0986\u09B8\u09C7\u0964 \u09AD\u09BE\u09A1\u09BC\u09BE\u099F\u09BF\u09AF\u09BC\u09BE, \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u098B\u09A3 \u0993 \u09B8\u09AC \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AE\u09A4\u09BF \u0986\u0997\u09C7 \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u0995\u09B0\u09C1\u09A8\u0964"],["Rampura is between Malibagh and Badda, beside Hatirjheel. DIT Road connects it to both sides of the city.","As a long-established residential area it has settled schools, markets, healthcare and public transport. It is a familiar address for middle-income families.","Empty land is rare, so most chances come from replacing an old house. Settle the tenants, old loans and the consent of every owner first."]],["banasree","\u09AC\u09A8\u09B6\u09CD\u09B0\u09C0","Banasree",["\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE\u09B0 \u09AA\u09C1\u09AC\u09C7, \u0996\u09BE\u09B2\u09C7\u09B0 \u09AA\u09BE\u09A1\u09BC \u09A7\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09A8\u09B6\u09CD\u09B0\u09C0\u0964 \u0993\u09AA\u09BE\u09B0\u09C7\u0987 \u0986\u09AB\u09A4\u09BE\u09AC\u09A8\u0997\u09B0\u0964","\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0986\u09B0 \u09AA\u09CD\u09B2\u099F \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0995\u09B0\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09B2\u09C7 \u09AC\u09BE\u09A1\u09BC\u09BF \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u0993 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AC\u09CD\u09B2\u0995\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE \u0986\u099B\u09C7\u0964","\u0986\u09AC\u09BE\u09B8\u09A8 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F \u09B9\u09B2\u09C7 \u09AE\u09C2\u09B2 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6\u09C7\u09B0 \u0995\u09BE\u0997\u099C, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AC\u0995\u09C7\u09AF\u09BC\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8\u0964 \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7, \u09A4\u09BE\u0987 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09BE\u09A8\u0964"],["Banasree is a residential area east of Rampura, laid out in blocks along the canal. Aftabnagar is on the other side.","Planned roads and plots make houses easy to find and reach. Each block has schools, shops and healthcare.","For a plot in a housing project, check the original allotment, transfer permission and any project dues. The land may be filled, so have the soil tested."]],["syed-nagar","\u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0","Syed Nagar",["\u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7, \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u09AF\u09BC\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0\u0964 \u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09BE\u099B\u09C7, \u0986\u09AC\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B6\u09BE\u09A8\u09CD\u09A4 \u09AA\u09BE\u09A1\u09BC\u09BE\u0964","\u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0989\u09A0\u099B\u09C7, \u09A4\u09BE\u0987 \u09AA\u099B\u09A8\u09CD\u09A6\u09AE\u09A4\u09CB \u09AE\u09BE\u09AA\u09C7\u09B0 \u099C\u09AE\u09BF \u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE \u09A4\u09C1\u09B2\u09A8\u09BE\u09AE\u09C2\u09B2\u0995 \u09AC\u09C7\u09B6\u09BF\u0964 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE \u0993 \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u09A6\u09C1\u099F\u09CB\u0987 \u0995\u09BE\u099B\u09C7\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09CB\u09A5\u09BE\u0993 \u0995\u09CB\u09A5\u09BE\u0993 \u098F\u0996\u09A8\u09CB \u09B8\u09B0\u09C1 \u09AC\u09BE \u0985\u09B8\u09AE\u09BE\u09AA\u09CD\u09A4\u0964 \u09AA\u09BE\u09A8\u09BF \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5, \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8 \u0986\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u0995\u09B0\u09BE\u09B0 \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Syed Nagar is inside Vatara, near Madani Avenue. The main road is close, yet the inner lanes stay quiet.","New buildings are going up, so the chance of finding a plot of the right size is better. Both Bashundhara and Baridhara are near.","Some inner roads are still narrow or unfinished. Find out about drainage, gas lines and any plan to widen the road."]],["satarkul","\u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2","Satarkul",["\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2, \u09AF\u09C7\u0996\u09BE\u09A8\u09C7 \u09B6\u09B9\u09B0 \u098F\u0996\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u09AD\u09BF\u09A1\u09BC \u0995\u09AE, \u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u09B6\u09BF\u0964","\u09AF\u09BE\u0981\u09B0\u09BE \u098F\u0995\u099F\u09C1 \u09B8\u09AE\u09AF\u09BC \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AC\u09BE\u09A8\u09BE\u09A4\u09C7 \u099A\u09BE\u09A8, \u09A4\u09BE\u0981\u09A6\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0996\u09BE\u09A8\u09C7 \u099C\u09AE\u09BF \u0996\u09CB\u0981\u099C\u09BE \u09B8\u09B9\u099C \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AE\u09C2\u09B2 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09B8\u0999\u09CD\u0997\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0986\u099B\u09C7\u0964","\u09A8\u09BF\u099A\u09C1 \u09AC\u09BE \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE, \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE\u09B0 \u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u099C\u09B2\u09BE\u09A7\u09BE\u09B0 \u09AC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099A\u09BF\u09B9\u09CD\u09A8, \u0986\u09B0 \u09AC\u09B0\u09CD\u09B7\u09BE\u0995\u09BE\u09B2\u09C7\u09B0 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE \u09A8\u09BE \u09A6\u09C7\u0996\u09C7 \u09B8\u09BF\u09A6\u09CD\u09A7\u09BE\u09A8\u09CD\u09A4 \u09A8\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE\u0964"],["Satarkul is east of Badda, where the city is still growing. It is less crowded and has more open space.","For those who can take their time to build, land may be easier to find here. Madani Avenue connects it to the main city.","Some land may be low or filled. Do not decide before a soil test, a look at the planning map for water bodies or roads, and a visit in the rainy season."]],["100-feet","\u09E7\u09E6\u09E6 \u09AB\u09BF\u099F","100 Feet",["\u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u099A\u09B2\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u0995\u09C7\u0987 \u09B8\u09AC\u09BE\u0987 \u09E7\u09E6\u09E6 \u09AB\u09BF\u099F \u09A8\u09BE\u09AE\u09C7 \u099A\u09C7\u09A8\u09C7\u09A8\u0964","\u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0995\u09BE\u09B0\u09A3\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u09B0\u09C7\u09B8\u09CD\u09A4\u09CB\u09B0\u09BE\u0981\u0993 \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u099A\u0993\u09A1\u09BC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09AA\u09BE\u09B6\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F\u09C7 \u09AD\u09AC\u09A8\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE\u0993 \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u09A4 \u09AD\u09BE\u09B2\u09CB\u0964","\u09AE\u09C2\u09B2 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B2\u09BE\u0997\u09CB\u09AF\u09BC\u09BE \u099C\u09AE\u09BF\u09B0 \u09A6\u09B0 \u09AC\u09C7\u09B6\u09BF\u0964 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A7\u09BF\u0997\u09CD\u09B0\u09B9\u09A3 \u09AC\u09BE \u099B\u09BE\u09A1\u09BC\u09C7\u09B0 \u09AC\u09BF\u09B7\u09AF\u09BC \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8, \u0986\u09B0 \u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u09B6\u09AC\u09CD\u09A6 \u09AE\u09BE\u09A5\u09BE\u09AF\u09BC \u09B0\u09C7\u0996\u09C7 \u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0 \u09AA\u09C7\u099B\u09A8\u09C7 \u09B0\u09BE\u0996\u09BE\u09B0 \u0995\u09A5\u09BE \u09AD\u09BE\u09AC\u09C1\u09A8\u0964"],["100 Feet is what everyone calls Madani Avenue, the wide road running east from Notun Bazar.","The wide road makes travel easy, and shops and restaurants keep opening. Plots beside a wide road usually have better building potential.","Land on the main road costs more. Check for any acquisition or road setback, and consider placing bedrooms at the back because of traffic noise."]],["bashundhara","\u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE","Bashundhara",["\u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7 \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09A1\u09BC \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u0964 \u0995\u09BE\u099B\u09C7\u0987 \u09AF\u09AE\u09C1\u09A8\u09BE \u09AB\u09BF\u0989\u099A\u09BE\u09B0 \u09AA\u09BE\u09B0\u09CD\u0995\u0964","\u09A8\u09B0\u09CD\u09A5 \u09B8\u09BE\u0989\u09A5 \u0993 \u0987\u09A8\u09CD\u09A1\u09BF\u09AA\u09C7\u09A8\u09A1\u09C7\u09A8\u09CD\u099F \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC, \u098F\u09AD\u09BE\u09B0\u0995\u09C7\u09AF\u09BC\u09BE\u09B0 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u0986\u09B0 \u0997\u09CB\u099B\u09BE\u09A8\u09CB \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u09A5\u09BE\u0995\u09BE\u09AF\u09BC \u099A\u09BE\u09B9\u09BF\u09A6\u09BE \u09B8\u09BE\u09B0\u09BE \u09AC\u099B\u09B0 \u09A5\u09BE\u0995\u09C7\u0964","\u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09A8\u09BF\u099C\u09B8\u09CD\u09AC \u09A8\u09BF\u09AF\u09BC\u09AE \u0986\u099B\u09C7\u0964 \u09AA\u09CD\u09B2\u099F\u09C7\u09B0 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u09B6\u09B0\u09CD\u09A4 \u0986\u0997\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964 \u09A6\u09C2\u09B0\u09C7\u09B0 \u09AC\u09CD\u09B2\u0995\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0993 \u09B8\u09C7\u09AC\u09BE \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09C7 \u0986\u09B8\u09C1\u09A8\u0964"],["Bashundhara is a large residential area divided into blocks, beside Kuril and Pragati Sarani. Jamuna Future Park is close by.","North South and Independent universities, Evercare Hospital and orderly roads keep demand steady all year.","The project has its own rules. Learn about allotment, transfer permission and building conditions first. For the farther blocks, see for yourself whether roads and services have reached them."]]];var ro={s:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","South"],n:["\u0989\u09A4\u09CD\u09A4\u09B0","North"],e:["\u09AA\u09C2\u09B0\u09CD\u09AC","East"],w:["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","West"],se:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","South-east"],sw:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","South-west"]};var qv={katha:5,kprice:60,reg:10,floors:8,units:2,size:1200,extra:0,rate:2600,design:5,lift:35,util:15,other:0,cont:5,fee:0,owner:0,step:0,btot:0},sS=Object.keys(qv);var ss={garden:["\u099B\u09BE\u09A6\u09AC\u09BE\u0997\u09BE\u09A8","Rooftop garden",2],pool:["\u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u09AA\u09C1\u09B2","Swimming pool",2],hall:["\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF \u09B0\u09C1\u09AE","Community room",2],seat:["\u09AC\u09B8\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Seating area",1],bbq:["\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989","Barbecue",1],gym:["\u099C\u09BF\u09AE","Gym",1.2],play:["\u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09A6\u09C7\u09B0 \u0996\u09C7\u09B2\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Children\u2019s play area",1.2],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space",1],wash:["\u0995\u09BE\u09AA\u09A1\u09BC \u09B6\u09C1\u0995\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Drying area",1],solar:["\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2","Solar panels",1]},Up=n=>[...new Set(String(n||"").split(","))].filter(t=>Object.hasOwn(ss,t));var pr={col:{white:["\u09B8\u09BE\u09A6\u09BE","#e9e4d8","#c9c2b2"],brick:["\u0987\u099F\u09C7\u09B0 \u09B2\u09BE\u09B2","#a65a40","#83422d"],wood:["\u0995\u09BE\u09A0\u09C7\u09B0 \u09AC\u09BE\u09A6\u09BE\u09AE\u09BF","#9a6b42","#76502f"],grey:["\u09A7\u09C2\u09B8\u09B0","#8d979b","#6c7579"],green:["\u09B8\u09AC\u09C1\u099C\u09BE\u09AD","#7f9a83","#617a66"]},ground:{park:"\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE",shop:"\u09A6\u09CB\u0995\u09BE\u09A8"}};var Yn=.3048,Iu=.092903,Ru=720,Yv="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Op=n=>String(n??"").replace(/[০-৯]/g,t=>Yv.indexOf(t)),An=n=>{let t=parseFloat(Op(n).replace(/,/g,""));return isFinite(t)&&t>0?t:0},oo={living:["\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0","Living"],dining:["\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0","Dining"],kitchen:["\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0","Kitchen"],bed:["\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedroom"],master:["\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u09AC\u09C7\u09A1","Master bed"],bath:["\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bath"],foyer:["\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"],corr:["\u0995\u09B0\u09BF\u09A1\u09B0","Passage"],store:["\u09B8\u09CD\u099F\u09CB\u09B0","Store"],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space"]},kp={glass:["\u0995\u09BE\u099A\u09C7\u09B0","Glass"],steel:["\u09B2\u09CB\u09B9\u09BE\u09B0","Steel"],wall:["\u09A6\u09C7\u09AF\u09BC\u09BE\u09B2","Solid"]},Bp={land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF (\u09AE\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09A1\u09CD\u09B0\u09CB\u09A8)",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF \u09AC\u09BE \u09A8\u0995\u09B6\u09BE",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE",draw:"\u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0\u09B0 \u0986\u0981\u0995\u09BE \u09AA\u09BE\u09A4\u09BE",other:"\u0985\u09A8\u09CD\u09AF"},$s={glass:["\u09AB\u09BF\u0989\u099A\u09BE\u09B0 \u0997\u09CD\u09B2\u09BE\u09B8","Future Glass","\u09A2\u09C7\u0989 \u0996\u09C7\u09B2\u09BE\u09A8\u09CB \u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE, \u09AC\u09A1\u09BC \u0995\u09BE\u099A","Flowing balconies, tall glass"],green:["\u0997\u09CD\u09B0\u09BF\u09A8 \u099F\u09BE\u0993\u09AF\u09BC\u09BE\u09B0","Green Tower","\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC \u0997\u09BE\u099B, \u09AA\u09BE\u09A5\u09B0 \u0993 \u0995\u09BE\u09A0","Planted terraces, stone and wood"],classic:["\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF","Classic Luxury","\u0996\u09BF\u09B2\u09BE\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE, \u09AA\u09BE\u09A5\u09B0\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE","Arched windows, carved stone"],"":["\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3","Standard","\u098F\u0996\u09A8\u0995\u09BE\u09B0 \u099A\u09C7\u09A8\u09BE \u09A8\u0995\u09B6\u09BE","The usual look"]},Zv={style:7,w:6,l:6,road:6,roadB:6,roadL:6,roadR:6,corner:1,face:2,beds:2,baths:2,balc:2,base:1,rail:5,rooms:700,map:60,pf:1,hid:1};function zp(n){let t=" "+Op(n).replace(/(\d),(?=\d)/g,"$1").replace(/[×✕]|(?<=\d)\s*[*]\s*(?=\d)/g,"x").replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC")+" ",e={c:{},b:{},d3:{},sched:{}},i=(...S)=>{for(let I of S){let R=t.match(I);if(R){let O=An(R[1]);if(O)return O}}return 0},s=S=>S.test(t),r="(?!\\s*(?:\u09A8\u09BE|\u09A8\u09C7\u0987|\u09A8\u09BE\u0987|\u09B9\u09AC\u09C7 \u09A8\u09BE|\u09A5\u09BE\u0995\u09AC\u09C7 \u09A8\u09BE|lagbe na|nai|hobe na|thakbe na))",o=S=>new RegExp("(?:"+S+")(?:\u0993|\u099F\u09BE|\u099F\u09BF)?"+r,"i").test(t),a="(?:\u09AB\u09C1\u099F|\u09AB\u09BF\u099F|feet|foot|fit|fut|ft|')",l="(?:\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE|tola|tala|storey|storied|stories|story|floors?)",h="(\\d+(?:\\.\\d+)?)",c=t.match(/(?:প্রজেক্ট(?:ের|র)?\s*নাম|প্রকল্পের\s*নাম|ভবনের\s*নাম|project(?:\s*er)?\s*na(?:me|m)|name|নাম|naam|nam)\s*(?:হলো|হবে|holo|hobe|is)?\s*[:=\-–]?\s*["“']?([^\n"”।,;]{2,60})/i);c&&(e.name=c[1].split(/[.।]\s/)[0].trim().replace(/\s+(?:হবে|hobe)$/i,""));for(let S of[...Fp].sort((I,R)=>R[1].length-I[1].length))if(t.includes(S[1].replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))||t.includes(S[1])||t.toLowerCase().includes(S[2].toLowerCase())){e.areaBn=S[1],e.areaEn=S[2];break}let f="(?:\u0995\u09BE\u09A0\u09BE|\u0995\u09BE\u09A0\u09BE\u09B0|katha|kattha|kata|kahta)",u="(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)?";c=t.match(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti)?\\s*"+f+"(?:\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|\u098F\u09B0|r|er))?\\s*(?:\u09A6\u09BE\u09AE|dam|price)?\\s*[:=]?\\s*"+h+"\\s*(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)","i")),c&&(e.c.kprice=An(c[1])*(/কোটি|crore|koti/i.test(c[2])?100:1)),e.c.katha=i(new RegExp(h+"\\s*"+f,"i"),new RegExp("(?:\u099C\u09AE\u09BF|land|jomi)\\s*[:=]?\\s*"+h+"\\s*"+f,"i"));let d=[["master","\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0\\s*(?:\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0)?|master\\s*(?:bed(?:room)?)?"],["bed","\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0|bed(?:room|rum)?"],["living","\u09A1\u09CD\u09B0\u09AF\u09BC\u09BF\u0982|\u09B2\u09BF\u09AD\u09BF\u0982|\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0|drawing|living|droing"],["dining","\u09A1\u09BE\u0987\u09A8\u09BF\u0982|\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0|dining"],["kitchen","\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0|\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE \u0998\u09B0|\u0995\u09BF\u099A\u09C7\u09A8|kitchen|kichen"],["bath","\u09AC\u09BE\u09A5(?:\u09B0\u09C1\u09AE)?|\u099F\u09AF\u09BC\u09B2\u09C7\u099F|bath(?:room)?|toilet|washroom"],["store","\u09B8\u09CD\u099F\u09CB\u09B0|store"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C(?:\u09C7\u09B0)?\\s*(?:\u0998\u09B0|\u099C\u09BE\u09AF\u09BC\u0997\u09BE)?|prayer|namaz"]],x=h+"\\s*"+a+"?\\s*(?:x|by|\u09AC\u09BE\u0987|bai)\\s*"+h,p=t,m=[];for(let S of t.matchAll(new RegExp("("+d.map(I=>I[1]).join("|")+")(?:\\s*(?:room|\u09B0\u09C1\u09AE|\u0998\u09B0))?\\s*(?:-?\\s*\\d\\s*(?=[:=(\u2013-]))?\\s*[:=\\-\u2013(]?\\s*"+x,"gi"))){let I=d.find(H=>new RegExp("^(?:"+H[1]+")$","i").test(S[1].trim()))?.[0],R=An(S[2]),O=An(S[3]);I&&R>=3&&O>=3&&R<=60&&O<=60&&(m.push(`${I} ${R}x${O}`),p=p.replace(S[0]," "))}m.length>1&&(e.d3.rooms=m.join(`
`));for(let S of p.matchAll(new RegExp(x,"gi"))){let I=An(S[1]),R=An(S[2]);if(I>=18&&R>=18&&I<=400&&R<=400){e.d3.w=I,e.d3.l=R;break}}c=p.match(new RegExp("(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B8\u09CD\u09A5|\u09B8\u09BE\u09AE\u09A8\u09C7|chowra|width|front)\\s*[:=]?\\s*"+h+"\\s*"+a+"(?!\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE\\s*|wide\\s*)?(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta))","i")),c&&!e.d3.w&&An(c[1])>=18&&(e.d3.w=An(c[1])),c=p.match(new RegExp("(?:\u09B2\u09AE\u09CD\u09AC\u09BE|\u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF|\u0997\u09AD\u09C0\u09B0|lomba|length|depth)\\s*[:=]?\\s*"+h+"\\s*"+a,"i")),c&&!e.d3.l&&An(c[1])>=18&&(e.d3.l=An(c[1]));for(let[S,I]of[["roadB","\u09AA\u09BF\u099B\u09A8\u09C7|\u09AA\u09C7\u099B\u09A8\u09C7|\u09AA\u09BF\u099B\u09A8\u09C7\u09B0|\u09AA\u09C7\u099B\u09A8\u09C7\u09B0|pisone|pichone|pechone|back(?:side)?|rear"],["roadR","\u09A1\u09BE\u09A8\u09C7|\u09A1\u09BE\u09A8\\s*(?:\u09AA\u09BE\u09B6\u09C7|\u09A6\u09BF\u0995\u09C7)|dane|dan\\s*(?:pashe|dike)|right(?:\\s*side)?"],["roadL","\u09AC\u09BE\u09AE\u09C7|\u09AC\u09BE\u09AE\\s*(?:\u09AA\u09BE\u09B6\u09C7|\u09A6\u09BF\u0995\u09C7)|\u09AC\u09BE\u0981\u09AF\u09BC\u09C7|bame|bam\\s*(?:pashe|dike)|left(?:\\s*side)?"]]){let R=p.match(new RegExp("(?:"+I+")(?:\u0993|o)?\\s*[:=]?\\s*"+h+"\\s*"+a+"?(?:\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|wide|er|\u098F\u09B0))?(?:\\s*(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta))?","i"));R&&An(R[1])>=4&&An(R[1])<=200&&(e.d3[S]=An(R[1]),p=p.replace(R[0]," "))}{let S=p.match(new RegExp("(?:\u09B8\u09BE\u09AE\u09A8\u09C7|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0|samne|front)\\s*[:=]?\\s*"+h+"\\s*"+a+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|wide)?\\s*(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta)","i"));S&&(e.d3.road=An(S[1]))}let g=t;t=p;let y="(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta|rastar)";e.d3.road||=i(new RegExp(h+"\\s*"+a+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B6\u09B8\u09CD\u09A4|wide|chowra|er)?\\s*(?:\u09AE\u09C7\u0987\u09A8|main|\u09AA\u09BE\u0995\u09BE|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0)?\\s*"+y,"i"),new RegExp(y+"\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|width)?\\s*[:=]?\\s*"+h+"\\s*"+a,"i")),e.d3.road>200&&(e.d3.road=0),t=g,o("\u0995\u09B0\u09CD\u09A8\u09BE\u09B0|\u0995\u09B0\u09CD\u09A3\u09BE\u09B0|corner|korner")&&!e.d3.roadL&&!e.d3.roadR&&(e.d3.roadR=e.d3.road?Math.round(e.d3.road*.8):16);for(let[S,I]of[["se","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09C2\u09B0\u09CD\u09AC|south[\\s-]*east"],["sw","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|south[\\s-]*west"],["s","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3|south|dokkhin|dokhin"],["n","\u0989\u09A4\u09CD\u09A4\u09B0|north|uttor"],["e","\u09AA\u09C2\u09B0\u09CD\u09AC|east|purbo"],["w","\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|west|poschim"]])if(new RegExp("(?:"+I+")\\s*(?:\u09AE\u09C1\u0996\u09C0|\u09AE\u09C1\u0996\u09BF|\u09AE\u09C1\u0996\u09CB|\u09AE\u09C1\u0996|\u09A6\u09BF\u0995|facing|face|mukhi|muki)","i").test(t)){e.d3.face=S;break}let M=i(/(?:g|জি)\s*\+\s*(\d+)/i,new RegExp("\u09A8\u09BF\u099A\\s*\u09A4\u09B2\u09BE\\s*(?:\\+|\u0993|\u098F\u09AC\u0982|\u09AC\u09BE\u09A6\u09C7)\\s*(\\d+)","i")),_=i(new RegExp("(\\d+)\\s*(?:\u099F\u09BF\\s*)?"+l+"(?!\\s*(?:\u0989\u09AA\u09B0\u09C7|\u0993\\s*\\d))","i"));M?e.c.floors=M:_>1&&(e.c.floors=_-1),e.c.units=i(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE\u09AF\u09BC|\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE\u09AF\u09BC|floor(?:\\s*e)?|tolay?|tola\\s*(?:te|y)?)\\s*(?:\u098F|e)?\\s*(\\d+)","i"),/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:ইউনিট|unit)s?/i,new RegExp("(\\d+)\\s*(?:\u099F\u09BF|\u099F\u09BE|ta|ti)?\\s*(?:\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F|flat)s?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE|floor|tola)","i")),e.c.units>12&&(e.c.units=0),e.c.size=i(/(\d{3,5})\s*(?:-\s*\d+\s*)?(?:বর্গ\s*ফুট|বর্গফিট|স্কয়ার\s*(?:ফুট|ফিট)|স্কয়ার\s*(?:ফুট|ফিট)|sq\.?\s*f(?:ee)?t|sqft|sft|square\s*f(?:ee|oo)?t|skf|borgo\s*fut)/i),e.c.size>9e3&&(e.c.size=0),e.d3.beds=i(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বেড|শোবার ঘর|bed)/i),e.d3.baths=i(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বাথ|টয়লেট|bath|toilet)/i),e.d3.balc=i(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বারান্দা|ব্যালকনি|balcon|baranda|verandah?)/i),e.b.lifts=i(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:লিফট|lift|elevator)/i)||(o("\u09B2\u09BF\u09AB\u099F|lift")?1:0),o("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F|\u09AC\u09C7\u09B8\u09AE\u09C7\u09A8\u09CD\u099F|basement")&&(e.d3.base="1"),o("\u09A6\u09CB\u0995\u09BE\u09A8|\u09B6\u09AA|shops?\\b|dokan|\u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F")?e.b.ground="shop":o("\u09AA\u09BE\u09B0\u09CD\u0995\u09BF\u0982|\u0997\u09CD\u09AF\u09BE\u09B0\u09C7\u099C|\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0|parking|garage")&&(e.b.ground="park");let b=[["garden","(?:\u099B\u09BE\u09A6|\u099B\u09BE\u09A6\u09C7)\\s*\u09AC\u09BE\u0997\u09BE\u09A8|\u09AC\u09BE\u0997\u09BE\u09A8|garden|bagan"],["pool","\u09B8\u09C1\u0987\u09AE\u09BF\u0982|swimming|swiming|\\bpool"],["hall","\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF|community|\u09B9\u09B2\\s*\u09B0\u09C1\u09AE"],["seat","\u09AC\u09B8\u09BE\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|seating|sitting"],["bbq","\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989|bbq|barbe[cq]ue"],["gym","\u099C\u09BF\u09AE|\\bgym"],["play","\u0996\u09C7\u09B2\u09BE\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|play\\s*(?:area|zone|ground)|khelar"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|prayer\\s*(?:space|area)|namaz"],["wash","\u0995\u09BE\u09AA\u09A1\u09BC\\s*\u09B6\u09C1\u0995\u09BE|drying"],["solar","\u09B8\u09CB\u09B2\u09BE\u09B0|solar"]].filter(([,S])=>o(S.replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))).map(S=>S[0]);b.length&&(e.b.roof=b.join(",")),s(/লাল\s*ইট|ইটের|brick|lal\s*it/i)?e.b.col="brick":s(/কাঠের|বাদামি|wood|badami|brown/i)?e.b.col="wood":s(/ধূসর|ছাই|gr[ae]y/i)?e.b.col="grey":s(/সবুজ(?:াভ)?\s*(?:রং|রঙ)|green\s*colou?r/i)?e.b.col="green":s(/সাদা|white|shada|sada/i)&&(e.b.col="white"),s(/(?:কাচ|কাঁচ|গ্লাস|glass|kach)(?:ের|er)?\s*(?:বারান্দা|রেলিং|ব্যালকনি|railing|balcon|baranda)/i)&&(e.d3.rail="glass");let w=(S,I=1)=>{let R=t.match(new RegExp(S+"\\s*(?:\u09AE\u09BE\u09A8\u09BF|money|\u09AE\u09C2\u09B2\u09CD\u09AF)?\\s*[:=]?\\s*"+h+"\\s*"+u,"i"));return R?An(R[1])*(/কোটি|crore|koti/i.test(R[2]||"")?100:1)/I:0};e.sched.book=w("(?:\u09AC\u09C1\u0995\u09BF\u0982|booking)"),e.sched.book>500&&(e.sched.book/=1e5),e.c.fee=w("(?:\u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8(?:\\s*\u099A\u09BE\u09B0\u09CD\u099C)?|\u09B8\u09C7\u09AC\u09BE|service(?:\\s*charge)?)"),e.c.fee>500&&(e.c.fee/=1e5),e.c.rate=i(new RegExp("(?:\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3|\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3 \u0996\u09B0\u099A|construction(?:\\s*cost)?|nirman)\\s*(?:\u0996\u09B0\u099A|khoroch|cost)?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF\\s*(?:\u09AC\u09B0\u09CD\u0997\\s*\u09AB\u09C1\u099F|\u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0\\s*\u09AB\u09BF\u099F)|per\\s*(?:sqft|sft))?\\s*[:=]?\\s*(\\d{4,5})","i")),e.sched.down=i(/(?:ডাউন\s*পেমেন্ট|down\s*payment|প্রথম\s*কিস্তি)\s*[:=]?\s*(\d+)\s*(?:%|শতাংশ|ভাগ|percent)/i),e.sched.months=i(/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:মাস(?:ে|ের)?|mas(?:er|e)?|months?|মাসিক)\s*(?:কিস্তি|kisti|instal)?/i,/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:কিস্তি|kisti|instal)/i),e.sched.months>12&&(e.sched.months=0);let v=[];for(let[S,I,R]of[["\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0|generator","\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0","Generator"],["\u09B8\u09BF\u09B8\u09BF\\s*(?:\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE|\u099F\u09BF\u09AD\u09BF)|cc\\s*(?:tv|camera)","\u09B8\u09BF\u09B8\u09BF \u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","CCTV"],["\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE|intercom","\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE","Intercom"],["\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8|\u0997\u09BE\u09B0\u09CD\u09A1|guard|security","\u09B8\u09BE\u09B0\u09CD\u09AC\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A4\u09CD\u09A4\u09BE","Security guard"],["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0|\u0985\u0997\u09CD\u09A8\u09BF|fire","\u0986\u0997\u09C1\u09A8 \u09A8\u09C7\u09AD\u09BE\u09A8\u09CB\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE","Fire safety"]])o(S.replace(/য়/g,"\u09AF\u09BC"))&&v.push([I,R]);v.length&&(e.featBn=v.map(S=>S[0]).join(`
`),e.featEn=v.map(S=>S[1]).join(`
`));for(let S of["c","b","d3","sched"])for(let I in e[S])e[S][I]?e[S][I]=String(e[S][I]):delete e[S][I];return e}var En=(n,t,e)=>Math.min(e,Math.max(t,n)),Pu=n=>n<620?[1,1,1]:n<900?[2,2,1]:n<1150?[3,2,2]:n<1750?[3,3,2]:n<2500?[4,4,3]:[5,5,3];function Jv(n,t,e){let i=String(n.rooms||"").split(`
`).map(B=>B.trim().match(/^(\w+)\s+([\d.]+)x([\d.]+)$/)).filter(B=>B&&oo[B[1]]).map(B=>({t:B[1],a:+B[2],b:+B[3]})),s=+n.size||1200,r=Pu(s),o=En(+n.beds||i.filter(B=>/bed|master/.test(B.t)).length||r[0],1,6),a=En(+n.baths||i.filter(B=>B.t==="bath").length||r[1],1,6),l={living:1.3,master:1.3,bed:1,dining:1.25,kitchen:.5,bath:.3,foyer:0,store:.2,pray:.3},h={living:3,master:3,bed:2.65,dining:2.6,kitchen:1.95,bath:1.35,foyer:1.2,store:1.2,pray:1.4},c=B=>{let z=i.findIndex(pt=>pt.t===B);z<0&&B==="master"&&(z=i.findIndex(pt=>pt.t==="bed"));let $=z<0?{}:i.splice(z,1)[0];return{a:$.a,b:$.b,t:B,s:$.a&&l[B]?En($.a*$.b/120,.2,3):l[B]}},f=B=>{let z=B.reduce((_t,at)=>_t+h[at.t],0),$=t-z,pt=B.reduce((_t,at)=>_t+at.s,0)||1,bt=0;for(let _t of B)_t.w=$>=0?h[_t.t]+$*_t.s/pt:h[_t.t]*t/z,_t.x=bt,bt+=_t.w;return $},u=[c("living")],d=o-1,x=o>=4&&t>=8.7?1:0;for(let B=0;B<x;B++)u.push(c("bed"));u.push(c("master")),f(u);let p=u[u.length-1],m=t-(p.x+1.05),g=a,y=En(e*.25,2.2,3.4),M=0,_=c("kitchen"),b=[_,c("foyer")];for(let B=0;B<d-x;B++)b.push(c("bed"));a>1&&(M=1,g--);let w=(e-y)*.51,v=0;for(g&&w>=3.3&&(v=1,g--),g&&m>=2.75&&(M++,g--);g-- >0;)b.splice(Math.max(2,b.length-1),0,c("bath"));f(b);let S=["store","pray"].filter(B=>i.some(z=>z.t===B)).map(c),I=Math.min(1.8,m/Math.max(1,M)),R=t-M*I-S.reduce((B,z)=>B+h[z.t],0),O=b.some(B=>B.t!=="foyer"&&Math.min(B.x+B.w,R)-B.x<1),H=(M||S.length)&&(O||M>1||S.length)?1.1:0;H&&(y=Math.max(y,2.5)),w=(e-y)*.51;let F=e-y-w,W=[],q=(B,z,$,pt,bt,_t)=>W.push({t:B.t,dim:B.a?[B.a,B.b]:null,x:z,y:$,w:pt,h:bt,r:_t});for(let B of u)q(B,B.x,0,B.w,F,0);q(c("dining"),0,F,R,y,1);let k=R;for(let B of S)q(B,k,F,h[B.t],y-H,1),k+=h[B.t];for(let B=0;B<M;B++)q(c("bath"),k,F,I,y-H,1),k+=I;H&&q({t:"corr"},R,F+y-H,t-R,H,1);let D=F+y;for(let B of b)if(B===_&&v){let z=w-En(w*.4,1.35,1.7);q(B,B.x,D,B.w,z,2),q(c("bath"),B.x,D+z,B.w,w-z,2)}else q(B,B.x,D,B.w,w,2);return W}function ao(n){let t=F=>An(n[F]),e=En(Math.round(t("floors"))||8,1,20),i=En(Math.round(t("units"))||2,1,8),s=t("size")||1200,r=t("w"),o=t("l"),a=t("katha"),l=(a||(r&&o?r*o/Ru:5))*Ru;r&&!o?o=l/r:o&&!r?r=l/o:r||(r=Math.round(Math.sqrt(l*.68)),o=l/r);let h=r*Yn,c=o*Yn,f=En(t("road")||20,8,100)*Yn,u=s*.85*Iu,d=2.7,x=Math.min(1,h*.07),p=h-2*x,m=c-2.9,g=null;for(let[F,W]of i===1?[[1,1]]:i===2?[[2,1],[1,2]]:[[Math.ceil(i/2),2]]){let q=En(F*Math.sqrt(u*.95),Math.min(p,5),p),k=F*W*u/q+d;k>m&&(q=Math.min(p,F*W*u/Math.max(3,m-d)),k=F*W*u/q+d);let D=k>m+.25||q>p+.1,B=q/F,z=(k-d)/W,$=Math.abs(Math.log(B/z))+(D?5:0);(!g||$<g.q)&&(g={c:F,r:W,W:q,D:Math.min(k,m),over:D,q:$,need:k*q})}let{c:y,r:M,W:_,D:b,over:w}=g,v=_/y,S=(b-d)/M,I=[];for(let F=0;F<i;F++){let W=M===2&&F>=y,q=W?F-y:F,k=W&&i%2&&y>1;I.push({i:F,u:String.fromCharCode(65+F),x:-_/2+q*v+(k?v/2*(y-(i-y)):0),z:W?-b/2:b/2,back:W,w:v,d:S,L:!k&&q===0,R:!k&&q===y-1})}let R=M===1?-b/2+d/2:0,O=t("roadR")||(n.corner==="1"&&!t("roadL")?f/Yn*.8:0),H={f,b:En(t("roadB"),0,100)*Yn,l:En(t("roadL"),0,100)*Yn,r:En(O,0,100)*Yn};return{style:$s[n.style]?n.style:"",rd:H,w:r,l:o,katha:a||Math.round(r*o/Ru*10)/10,pw:h,pl:c,road:f,floors:e,units:i,size:s,c:y,r:M,W:_,D:b,fw:v,fd:S,st:d,cz:R,F:I,over:w,cover:Math.round(_*b/(h*c)*100),bz:(1.7-1.2)/-2,fh:3.05,gh:3.6,nb:n.balc===void 0||n.balc===""?2:En(+n.balc||0,0,4),rooms:Jv(n,v,S)}}var Kv=n=>n.rooms.some(t=>/bed|master|living/.test(t.t)&&Math.min(t.w,t.h)<2.35);function Vp(n){let t=(a,l=n.units)=>ao({...n,size:a,units:l}),e=a=>{let l=0,h=0;for(let c=300;c<=6e3;c+=10){let f=t(c,a);if(f.over){if(c-l>200)break;continue}l=c,f.cover<=62&&(h=c)}return{max:l,good:h}},i=En(Math.round(An(n.units))||2,1,8),s=An(n.size),r=e(i),o=s?t(s):null;return{...r,u:i,size:s,ok:!o||!o.over,cover:o?.cover||0,tight:o?Kv(o):!1,less:s&&o.over&&[...Array(i-1)].map((a,l)=>i-1-l).find(a=>!t(s,a).over)||0}}function Xs(n,t){let e=Up(t).map(c=>({k:c,w:ss[c][2]})).sort((c,f)=>f.w-c.w),i=.45,s=n.D/2-i,r=n.W/2-i,o=[{z0:n.cz+n.st/2+i,z1:s,L:[]}],a=[],l=[];n.r===2&&o.push({z0:-s,z1:n.cz-n.st/2-i,L:[]});for(let c of e)(c.k==="solar"||c.k==="wash"?o.at(-1):o.reduce((u,d)=>d.L.reduce((x,p)=>x+p.w,0)<u.L.reduce((x,p)=>x+p.w,0)?d:u)).L.push(c);let h=(c,f,u,d,x)=>{if(!c.length)return;if(c.length===1){let M={k:c[0].k,x:(f+u)/2,z:(d+x)/2,w:u-f-.3,d:x-d-.3};return void(Math.min(M.w,M.d)<1.9?l:a).push(M)}let p=c.reduce((M,_)=>M+_.w,0),m=0,g=0;for(;g<c.length-1&&(g===0||m+c[g].w<=p/2+.01);)m+=c[g++].w;let y=m/p;if(u-f>=x-d){let M=f+(u-f)*y;h(c.slice(0,g),f,M,d,x),h(c.slice(g),M,u,d,x)}else{let M=x-(x-d)*y;h(c.slice(0,g),f,u,M,x),h(c.slice(g),f,u,d,M)}};for(let c of o)h(c.L,-r,r,c.z0,c.z1);return{cells:a,small:l.map(c=>c.k)}}var Ei=n=>n.rooms.filter(t=>t.r===0).sort((t,e)=>(e.t==="living")-(t.t==="living")||(e.t==="master")-(t.t==="master")).slice(0,n.nb);function Ms(n){let t=Ei(n),e=n.rooms.filter(s=>s.r===0).map(s=>{let r=t.includes(s),o=n.style==="glass"?.82:n.style==="green"?.74:0,a=s.w*(o||(r?.62:.5)),l=s.x+s.w/2-(n.style==="glass"?s.w*.03:0);return{a:l-a/2,b:l+a/2,lo:o||r?.06:n.style?.4:.85,hi:o?2.62:r?2.35:2.3,k:"win",bal:r,r:s}}),i=s=>n.rooms.filter(r=>s?r.x+r.w>n.fw-.05:r.x<.05).map(r=>{let o=r.t==="bath"?.55:r.t==="kitchen"?1:r.t==="corr"?.6:n.style&&n.style!=="classic"?Math.min(2.7,r.h*.68):Math.min(1.6,r.h*.46),a=r.y+r.h/2,l=n.style&&n.style!=="classic";return{a:a-o/2,b:a+o/2,lo:r.t==="bath"?1.55:r.t==="kitchen"?1.1:l?.06:n.style?.4:.85,hi:l?2.62:2.3,k:"win",r}});return{front:e,L:i(0),R:i(1)}}function qs(n,t){let e=n.rooms,i=.02,s=e.find(p=>p.t==="dining"),r=Ms(n),o=[],a=(p,m)=>{let g=Math.min(p.x+p.w,m.x+m.w)-Math.max(p.x,m.x),y=Math.min(p.y+p.h,m.y+m.h)-Math.max(p.y,m.y);if(g>.92&&(Math.abs(p.y+p.h-m.y)<i||Math.abs(m.y+m.h-p.y)<i))return{ax:"u",at:Math.abs(p.y+p.h-m.y)<i?m.y:p.y,a:Math.max(p.x,m.x),b:Math.max(p.x,m.x)+g};if(y>.92&&(Math.abs(p.x+p.w-m.x)<i||Math.abs(m.x+m.w-p.x)<i))return{ax:"v",at:Math.abs(p.x+p.w-m.x)<i?m.x:p.x,a:Math.max(p.y,m.y),b:Math.max(p.y,m.y)+y}},l=(...p)=>e.filter(m=>p.includes(m.t)),h=e.find(p=>p.t==="master"),c=e.filter(p=>p.t==="bath").length,f=0;for(let p of e){if(p===s)continue;let m=p.t==="bath"&&c>1&&p.r===1&&!f&&h&&p.x+p.w>n.fw-.1,g=m?(f=1,[h]):p.t==="bath"?[...l("corr","foyer","dining"),...l("bed"),...e]:[s,...l("corr","foyer","living"),...e.filter(y=>y.t!=="bath"),...e];for(let y of g){if(!y||y===p)continue;let M=a(p,y);if(M){let _=M.b-M.a,b=p.t==="corr"?_:p.t==="living"?En(_-2.8,1.1,2.4):p.t==="foyer"?_-.12:0,w=Math.min(_-.1,b||(p.t==="bath"?.76:.9)),v=p.t==="living"?M.b-.2-w/2:b||p.t==="bath"?(M.a+M.b)/2:M.a+.22+w/2;o.push({ax:M.ax,at:M.at,a:v-w/2,b:v+w/2,k:b?"open":"door",r:p,q:y,full:p.t==="corr"});break}}}let u=e.find(p=>p.t==="foyer")||e.filter(p=>p.r===2)[0]||s;o.push({ax:"u",at:n.fd,a:u.x+u.w/2-.5,b:u.x+u.w/2+.5,k:"main",r:u});let d=[],x=(p,m,g,y,M)=>{let _=d.find(b=>b.ax===p&&Math.abs(b.at-m)<i&&Math.min(b.b,y)-Math.max(b.a,g)>-.01);_?(_.a=Math.min(_.a,g),_.b=Math.max(_.b,y)):d.push({ax:p,at:m,a:g,b:y,out:M})};x("u",0,0,n.fw,1),x("u",n.fd,0,n.fw,1),x("v",0,0,n.fd,1),x("v",n.fw,0,n.fd,1);for(let p of e)p.y>i&&x("u",p.y,p.x,p.x+p.w),p.x>i&&x("v",p.x,p.y,p.y+p.h);for(let p of d)p.holes=o.filter(m=>m.ax===p.ax&&Math.abs(m.at-p.at)<i&&m.a>=p.a-i&&m.b<=p.b+i).map(m=>({a:m.a,b:m.b,lo:0,hi:m.full?2.87:m.k==="open"?2.35:2.13,k:"gap",d:m})),p.out&&p.holes.push(...p.ax==="u"?p.at===0?r.front:[]:p.at===0?t.L?r.L:[]:t.R?r.R:[]);return{lines:d,doors:o}}function Ys(n){let t=[],e=n.W/2-.2,i=n.D/2-.2,s=(h,c)=>Math.min(c,Math.max(-c,h)),r=(h,c)=>{h=s(h,e),c=s(c,i),t.some(f=>Math.abs(f.x-h)<1.7&&Math.abs(f.z-c)<1.7)||t.push({x:+h.toFixed(2),z:+c.toFixed(2)})},o=n.rooms.find(h=>h.t==="dining").y,a=n.rooms.find(h=>h.r===2).y;for(let h of[-e,e])for(let c of[-i,i,n.cz+n.st/2,n.cz-n.st/2])r(h,c);for(let h of n.F){let c=d=>h.back?h.z+d:h.z-d,f=d=>[...new Set([0,...n.rooms.filter(x=>x.r===d).map(x=>+(x.x+x.w).toFixed(3))])].sort((x,p)=>x-p),u=d=>f(d).filter((x,p,m)=>!p||p===m.length-1||x>2.3&&n.fw-x>2.3);for(let d of u(0))r(h.x+d,c(0)),r(h.x+d,c(o));for(let d of u(2))r(h.x+d,c(n.fd)),n.fd>8.5&&r(h.x+d,c(a))}let l=h=>[...new Set(t.map(c=>c[h]))].sort((c,f)=>c-f);return{P:t,X:l("x"),Z:l("z")}}var lo=n=>2*Math.max(1,Math.round((n.W-2.6)/6.8));function co(n,t){let e=Ys(n).P,i=n.W/2,s=n.D/2,r=[],o=t.ground==="shop",a=(l,h)=>!e.some(c=>Math.abs(c.x-l)<1.16&&Math.abs(c.z-h)<2.4)&&!r.some(c=>Math.abs(c.x-l)<2.35&&Math.abs(c.z-h)<4.7)&&!(Math.abs(l)<2.5&&h>n.cz)&&Math.abs(h-n.cz)>n.st/2+2.25;for(let l of[s-2.5,s-7.4,-s+2.5,-s+7.4])if(!(o&&l>s-7.3))for(let h=-i+1.15;h<=i-1.1;h+=.15)Math.abs(l)<s-2&&a(h,l)&&r.push({x:+h.toFixed(2),z:l,back:l<0});return r}var Gp=n=>350+24*n+235;function Lu(n,t){let e=350+24*t,i=(o,a)=>En((n-o)/(a-o),0,1),s=[[0,"\u099C\u09AE\u09BF \u09A6\u09C7\u0996\u09BE \u0993 \u0995\u09BE\u0997\u099C \u09AF\u09BE\u099A\u09BE\u0987","Seeing the land, checking papers"],[35,"\u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09A6\u09C7\u09B0 \u099A\u09C1\u0995\u09CD\u09A4\u09BF","Agreement between share owners"],[90,"\u099C\u09AE\u09BF \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF, \u09B8\u09AC\u09BE\u09B0 \u09A8\u09BE\u09AE\u09C7","Land registered in every owner\u2019s name"],[105,"\u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0993 \u09A8\u0995\u09B6\u09BE","Soil test and design"],[150,"\u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","Waiting for RAJUK approval"],[240,"\u09A0\u09BF\u0995\u09BE\u09A6\u09BE\u09B0 \u0993 \u09B8\u09BE\u0987\u099F \u09A4\u09C8\u09B0\u09BF","Contractor and site set-up"],[260,"\u09AA\u09BE\u0987\u09B2\u09BF\u0982","Piling"],[310,"\u09AD\u09BF\u09A4 \u0993 \u0997\u09CD\u09B0\u09C7\u09A1 \u09AC\u09BF\u09AE","Foundation and grade beams"],[350,"\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC \u099B\u09BE\u09A6 \u09A2\u09BE\u09B2\u09BE\u0987","Casting floor by floor"],[e,"\u0987\u099F\u09C7\u09B0 \u0997\u09BE\u0981\u09A5\u09C1\u09A8\u09BF \u09B6\u09C7\u09B7 \u0995\u09B0\u09BE","Finishing the brickwork"],[e+20,"\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE, \u09AA\u09BE\u09A8\u09BF \u0993 \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8, \u09AA\u09CD\u09B2\u09BE\u09B8\u09CD\u099F\u09BE\u09B0","Wiring, plumbing and plaster"],[e+80,"\u099F\u09BE\u0987\u09B2\u09B8, \u09A6\u09B0\u099C\u09BE, \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Tiles, doors and windows"],[e+130,"\u09B0\u0982, \u09AB\u09BF\u099F\u09BF\u0982\u09B8 \u0993 \u09B2\u09BF\u09AB\u099F","Paint, fittings and lift"],[e+185,"\u09AC\u09B8\u09AC\u09BE\u09B8 \u09B8\u09A8\u09A6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u09A6\u09B2\u09BF\u09B2","Occupancy certificate and flat deeds"],[e+235,"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C1\u099D\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0993\u09AF\u09BC\u09BE","Handover"]],r=0;for(;r<s.length-1&&n>=s[r+1][0];)r++;return{t:s[r].slice(1),pile:i(255,310),base:i(305,345),frame:n<335?0:En((n-326)/24,0,t+1),skin:En((n-430)/Math.max(24,e+20-430),0,1)*(t+1),win:i(e+85,e+125),paint:i(e+130,e+172),roof:i(e+150,e+200)}}function Hp(n,t){let e={};for(let i in Zv)n.d3?.[i]&&(e[i]=n.d3[i]);for(let i of["katha","floors","units","size"])e[i]=n.c?.[i]||n.b?.[i]||"";for(let i of["col","ground","roof","lifts"])e[i]=n.b?.[i]||"";return e.imgs=n.d3?.imgs||[],e.walls=n.d3?.walls||"",e.crop=n.d3?.crop||"",e.start=n.sched?.start||"",e.x=[...Object.keys(n.c?.ex||{}),...n.d3?.x||[]],Object.assign(e,t)}var Ge=256,Pc=n=>()=>(n=n*16807%2147483647)/2147483647,da=(n,t=n)=>{let e=document.createElement("canvas");return e.width=n,e.height=t,e},sn=(n,t)=>(n%t+t)%t;function Du(n,t,e){let i=new Float32Array(Ge*Ge),s=1,r=0;for(let o=0;o<t;o++){let a=n<<o,l=Pc(e+o*77),h=new Float32Array(a*a);for(let f=0;f<h.length;f++)h[f]=l();let c=Ge/a;for(let f=0;f<Ge;f++){let u=f/c,d=u|0,x=u-d,p=x*x*(3-2*x),m=d%a*a,g=(d+1)%a*a;for(let y=0;y<Ge;y++){let M=y/c,_=M|0,b=M-_,w=b*b*(3-2*b),v=_%a,S=(_+1)%a;i[f*Ge+y]+=s*((h[m+v]*(1-w)+h[m+S]*w)*(1-p)+(h[g+v]*(1-w)+h[g+S]*w)*p)}}r+=s,s*=.55}for(let o=0;o<i.length;o++)i[o]/=r;return i}var jv=null,Wp=()=>jv||={a:Du(4,5,11),b:Du(32,3,23),c:Du(8,4,37),w:Pc(5)};function Cn(n){let t=da(Ge),e=t.getContext("2d"),i=e.createImageData(Ge,Ge),s=i.data,{a:r,b:o,c:a}=Wp(),l=(h,c)=>{let f=Math.sin(h*127.1+c*311.7)*43758.5;return f-Math.floor(f)};for(let h=0;h<Ge;h++)for(let c=0;c<Ge;c++){let f=h*Ge+c,u=n(c/Ge,h/Ge,r[f],o[f],a[f],l,r,f),d=f*4;typeof u=="number"?s[d]=s[d+1]=s[d+2]=u:(s[d]=u[0],s[d+1]=u[1],s[d+2]=u[2]),s[d+3]=255}return e.putImageData(i,0,0),t}var Qv={plaster:()=>Cn((n,t,e,i,s)=>216+e*34+(i-.5)*22),clean:()=>Cn((n,t,e,i,s)=>232+e*14+(i-.5)*12),stain:()=>Cn((n,t,e,i,s)=>{let r=Math.max(0,e-.5)*2;return 218+s*30-r*42+(i-.5)*16}),conc:()=>Cn((n,t,e,i,s)=>{let r=Math.abs(sn(t*2,1)-.5)>.492?34:0;return 182+e*62+(i-.5)*34-r}),clad:()=>Cn((n,t,e,i,s,r)=>{let a=Math.floor(t*8),l=a%2*.25,h=2,c=Math.floor((n+l)*h),f=sn((n+l)*h,1);return sn(t*8,1)<.07||f<.012?96:186+r(c%h,a)*52+(i-.5)*40+(s-.5)*24}),asphalt:()=>Cn((n,t,e,i,s,r)=>{let o=r(Math.floor(n*256),Math.floor(t*256));return 178+e*40+(i-.5)*46+(o>.93?38:o<.08?-40:0)}),paver:()=>Cn((n,t,e,i,s,r)=>{let a=Math.floor(t*8),l=4,h=a%2*.125,c=Math.floor((n+h)*l),f=sn((n+h)*l,1);return sn(t*8,1)<.09||f<.045?128:192+r(c%l,a)*48+(i-.5)*34}),grass:()=>Cn((n,t,e,i,s,r)=>{let o=r(Math.floor(n*256),Math.floor(t*256)),a=.62+e*.4+(i-.5)*.7+(o-.5)*.34;return[230*a+e*16,236*a,205*a]}),soil:()=>Cn((n,t,e,i,s,r)=>{let o=r(Math.floor(n*200),Math.floor(t*200)),a=150+e*70+(i-.5)*60+(o>.96?40:o<.05?-44:0);return[a,a*.97,a*.92]}),marble:()=>Cn((n,t,e,i,s,r,o,a)=>{let h=sn(n*2,1),c=sn(t*2,1),f=h<.012||c<.012,u=Math.abs(Math.sin((e*5+s*2+r(Math.floor(n*2),Math.floor(t*2))*3)*3.14));return f?186:236+(s-.5)*16-Math.pow(1-u,9)*34}),stone2:()=>Cn((n,t,e,i,s)=>{let r=Math.min(sn(n,1),sn(t,1)),o=(e-.5)*1.7+(s-.5)*.35,a=Math.abs(Math.sin((n*1+t*2)*Math.PI+o*5)),l=Math.pow(1-a,26)*(.35+s*.5);return r<.004?200:236+(e-.5)*20+(i-.5)*5-l*46}),tiles:()=>Cn((n,t,e,i,s,r)=>{let a=sn(n*4,1),l=sn(t*4,1);return a<.03||l<.03?176:232+r(Math.floor(n*4),Math.floor(t*4))*16+(i-.5)*8}),planks:()=>Cn((n,t,e,i,s,r,o,a)=>{let h=Math.floor(t*8),c=r(h,3),f=2,u=Math.floor(sn(n+c,1)*f),d=sn((n+c)*f,1),x=sn(t*8,1),p=o[Math.floor(sn(t*5+h*.13,1)*Ge)*Ge+Math.floor(sn(n*.7+h*.3,1)*Ge)];return x<.035||d<.006?120:186+r(u,h)*42+(p-.5)*64+(i-.5)*14}),wood:()=>Cn((n,t,e,i,s,r,o)=>{let a=o[Math.floor(sn(t*6,1)*Ge)*Ge+Math.floor(n*Ge)],l=.5+.5*Math.sin((t*22+e*5)*6.283);return 178+a*52+l*18+(i-.5)*12}),cloth:()=>Cn((n,t,e,i)=>220+Math.sin(n*32*6.283)*Math.sin(t*32*6.283)*16+(e-.5)*26+(i-.5)*14),water:()=>Cn((n,t,e,i,s)=>{let r=Math.pow(1-Math.abs(s-.5)*2,7);return[196+r*59,214+r*41,222+r*33]}),cell:()=>Cn((n,t,e,i,s)=>{let r=sn(n*6,1),o=sn(t*6,1);return r<.05||o<.05?255:120+s*26}),rug:()=>Cn((n,t,e,i,s,r)=>{let o=Math.abs(sn(n*4,1)-.5)+Math.abs(sn(t*4,1)-.5);return(o<.2?252:o<.3?150:205)+(i-.5)*34})};function ty(){let n=da(256),t=n.getContext("2d"),e=Pc(91);for(let i=0;i<120;i++){let s=e()*6.283,r=Math.sqrt(e())*100,o=128+Math.cos(s)*r,a=128+Math.sin(s)*r,l=13+e()*13,h=120+e()*110+i/120*25;t.save(),t.translate(o,a),t.rotate(e()*6.283),t.fillStyle=`rgb(${h*.95|0},${Math.min(255,h*1.03)|0},${h*.82|0})`,t.beginPath(),t.moveTo(-l,0),t.quadraticCurveTo(0,-l*.62,l,0),t.quadraticCurveTo(0,l*.62,-l,0),t.fill(),t.strokeStyle="rgba(255,255,220,.25)",t.lineWidth=1,t.beginPath(),t.moveTo(-l,0),t.lineTo(l,0),t.stroke(),t.restore()}return n}var ey={};function $p(n,t,e=t){let i=new Ki(ey[n]||=n==="leaf"?ty():Qv[n]());return i.colorSpace=ln,i.wrapS=i.wrapT=zr,i.repeat.set(1/t,1/e),i.anisotropy=8,i}function Xp(n,t,e,i){let o=da(1024,512),a=o.getContext("2d"),l=a.createLinearGradient(0,0,0,512/2);l.addColorStop(0,n),l.addColorStop(.55,t[0]),l.addColorStop(1,t[1]),a.fillStyle=l,a.fillRect(0,0,1024,512/2),i||a.drawImage(qp(),0,0,1024,512/2),a.fillStyle=e,a.fillRect(0,512/2,1024,512/2);let h=Pc(8);for(let f=0;f<1024;){let u=16+h()*34,d=8+h()*46,x=i?26+h()*14:126+h()*60;if(a.fillStyle=`rgb(${x|0},${x*1.01|0},${x*1.02|0})`,a.fillRect(f,512/2-d,u,d+3),i)for(let p=0;p<7;p++)h()<.6&&(a.fillStyle="#ffcf87",a.fillRect(f+h()*u,512/2-h()*d,2,3));f+=u+h()*5}let c=new Ki(o);return c.colorSpace=ln,c.mapping=hr,c}var Nu=null;function qp(){if(Nu)return Nu;let{a:n,c:t}=Wp(),e=1024,i=256,s=da(e,i),r=s.getContext("2d"),o=r.createImageData(e,i),a=(l,h,c)=>{let f=sn(h,1)*Ge,u=sn(c,1)*Ge,d=f|0,x=u|0,p=f-d,m=u-x,g=(d+1)%Ge,y=(x+1)%Ge;return(l[x*Ge+d]*(1-p)+l[x*Ge+g]*p)*(1-m)+(l[y*Ge+d]*(1-p)+l[y*Ge+g]*p)*m};for(let l=0;l<i;l++){let h=1-l/i,c=1/Math.max(.12,h);for(let f=0;f<e;f++){let u=f/e,d=a(n,u*2,l/i*1.6*Math.min(3,c)*.6)*.68+a(t,u*4,l/i*3)*.32,x=Math.min(1,Math.max(0,(d-.49)*5))*Math.min(1,h*9)*Math.min(1,(1-h)*5),p=(l*e+f)*4;o.data[p]=o.data[p+1]=o.data[p+2]=255-Math.max(0,d-.62)*160,o.data[p+3]=x*215}}return r.putImageData(o,0,0),Nu=s}var Yp=()=>{let n=da(128),t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,222,170,.8)"),e.addColorStop(.4,"rgba(255,205,145,.24)"),e.addColorStop(1,"rgba(255,180,100,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let i=new Ki(n);return i.colorSpace=ln,i},Zp=()=>{let n=new Ki(qp());return n.colorSpace=ln,n};var ny={wood:1,wood2:1,trunk:1},iy={sofa:1,bed:1,quilt:1,cloth:1},sy={leaf:1,leaf2:1},rs=(()=>{let n=4242;return()=>(n=n*16807%2147483647)/2147483647})(),ry=[[0,1,0,[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[0,-1,0,[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[0,0,1,[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[0,0,-1,[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],[1,0,0,[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[-1,0,0,[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]]],hn=class{constructor(t){this.M=t,this.q={}}k(t){return this.q[t]||={p:[],n:[],t:[],i:[]}}box(t,e,i,s,r,o,a,l=0){if(r<.004||o<.004||a<.004)return this;if(sy[t])return this.puff(t,e,i+o/2,s,r*.62,o*.6,a*.62,Math.round(Jp(r*o*60,10,40)),Math.min(r,o)*.55);if(iy[t]&&Math.min(r,o,a)>.055)return this.rbox(t,e,i,s,r,o,a,Math.min(.09,Math.min(r,o,a)*.42),l);let h=this.k(t),c=Math.cos(l),f=Math.sin(l),u=e*c-s*f,d=e*f+s*c,x=ny[t];for(let[p,m,g,y]of ry){let M=h.p.length/3,_=x&&(m?a>r:o>(p?a:r));for(let[b,w,v]of y){let S=(b-.5)*r,I=(v-.5)*a,R=p?d+I:u+S,O=m?d+I:i+w*o;h.p.push(e+S*c+I*f,i+w*o,s-S*f+I*c),h.n.push(p*c+g*f,m,-p*f+g*c),_?h.t.push(O,R):h.t.push(R,O)}h.i.push(M,M+1,M+2,M,M+2,M+3)}return this}rbox(t,e,i,s,r,o,a,l,h=0){let c=this.k(t),f=Math.cos(h),u=Math.sin(h),d=[r/2,o/2,a/2],x=i+o/2;for(let p=0;p<3;p++)for(let m of[-1,1]){let g=(p+1)%3,y=(p+2)%3,M=c.p.length/3,_=[-d[g],-d[g]+l,d[g]-l,d[g]],b=[-d[y],-d[y]+l,d[y]-l,d[y]];for(let w=0;w<4;w++)for(let v=0;v<4;v++){let S=[0,0,0];S[p]=m*d[p],S[g]=_[v],S[y]=b[w];let I=S.map((k,D)=>Jp(k,-d[D]+l,d[D]-l)),R=S.map((k,D)=>k-I[D]),O=Math.hypot(...R)||1,H=R.map(k=>k/O),F=I[0]+H[0]*l,W=I[1]+H[1]*l,q=I[2]+H[2]*l;c.p.push(e+F*f+q*u,x+W,s-F*u+q*f),c.n.push(H[0]*f+H[2]*u,H[1],-H[0]*u+H[2]*f),c.t.push(S[g],S[y])}for(let w=0;w<3;w++)for(let v=0;v<3;v++){let S=M+w*4+v;m>0?c.i.push(S,S+1,S+5,S,S+5,S+4):c.i.push(S,S+5,S+1,S,S+4,S+5)}}return this}puff(t,e,i,s,r,o,a,l,h){let c=this.k(t);this.M.lite&&(l=Math.max(6,Math.round(l*.55)),h*=1.25);for(let f=0;f<l;f++){let u=rs()*6.283,d=Math.acos(1-2*rs()),x=.45+.55*Math.sqrt(rs()),p=Math.sin(d)*Math.cos(u),m=Math.cos(d),g=Math.sin(d)*Math.sin(u),y=e+p*r*x,M=i+m*o*x,_=s+g*a*x,b=rs()-.5,w=rs()-.5,v=rs()-.5,S=Math.hypot(b,w,v)||1;b/=S,w/=S,v/=S;let I=p+(rs()-.5)*1.3,R=m+(rs()-.5)*1.3,O=g+(rs()-.5)*1.3,H=w*O-v*R,F=v*I-b*O,W=b*R-w*I;S=Math.hypot(H,F,W)||1,H/=S,F/=S,W/=S;let q=h*(.75+rs()*.5),k=p,D=m*.8+.45,B=g;S=Math.hypot(k,D,B)||1;let z=c.p.length/3;for(let[$,pt]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.p.push(y+(b*$+H*pt)*q,M+(w*$+F*pt)*q,_+(v*$+W*pt)*q),c.n.push(k/S,D/S,B/S),c.t.push(($+1)/2,(pt+1)/2);c.i.push(z,z+1,z+2,z,z+2,z+3,z,z+2,z+1,z,z+3,z+2)}return this}loft(t,e,i,s,r,o=0){let a=this.k(t),l=Math.cos(o),h=Math.sin(o),c=a.p.length/3,f=[],u=12,d=([w,v,S,I,R=.86])=>{let O=I-S,H=Math.min(.16,O*.3),F=v*R;return[[-v+H,S],[v-H,S],[v,S+H],[v,S+O*.5],[F+.02,I-H],[F-H,I],[H-F,I],[-F-.02,I-H],[-v,S+O*.5],[-v,S+H]].map(W=>[...W,w])},x=[[e[0][0],e[0][1]*.02,(e[0][2]+e[0][3])/2,(e[0][2]+e[0][3])/2+.01],...e,[e[e.length-1][0],.01,(e[e.length-1][2]+e[e.length-1][3])/2,(e[e.length-1][2]+e[e.length-1][3])/2+.01]].map(d),p=10,m=x.flat(),g=m.map(()=>[0,0,0]),y=[];for(let w=0;w+1<x.length;w++)for(let v=0;v<p;v++){let S=w*p+v,I=w*p+(v+1)%p,R=S+p,O=I+p;y.push([S,R,I],[I,R,O])}let M=(w,v,S)=>{let I=v.map((O,H)=>O-w[H]),R=S.map((O,H)=>O-w[H]);return[I[1]*R[2]-I[2]*R[1],I[2]*R[0]-I[0]*R[2],I[0]*R[1]-I[1]*R[0]]};for(let w of y){let v=M(m[w[0]],m[w[1]],m[w[2]]);for(let S of w)for(let I=0;I<3;I++)g[S][I]+=v[I]}let _=g[p+3],b=_[0]>=0?1:-1;m.forEach((w,v)=>{let S=g[v],I=(Math.hypot(...S)||1)*b;a.p.push(i+w[0]*l+w[2]*h,s+w[1],r-w[0]*h+w[2]*l),a.n.push((S[0]*l+S[2]*h)/I,S[1]/I,(-S[0]*h+S[2]*l)/I),a.t.push(w[2],w[0])});for(let w of y)b>0?a.i.push(c+w[0],c+w[1],c+w[2]):a.i.push(c+w[0],c+w[2],c+w[1]);return this}poly(t,e,i,s,r="y"){let o=this.k(t),a=e.length,l=0;for(let p=0;p<a;p++){let[m,g]=e[p],[y,M]=e[(p+1)%a];l+=m*M-y*g}let h=l<0?[...e].reverse():e,c=(p,m,g,y,M,_)=>{r==="y"?(o.p.push(p,g,m),o.n.push(y,_,M)):(o.p.push(p,m,g),o.n.push(y,M,_)),o.t.push(_?p:p+m,_?m:g)},f=(p,m,g,y)=>r==="y"===y?o.i.push(p,g,m):o.i.push(p,m,g),u=Yo.triangulateShape(h.map(([p,m])=>new le(p,m)),[]);for(let[p,m]of[[i+s,1],[i,-1]]){let g=o.p.length/3;for(let[y,M]of h)c(y,M,p,0,0,m);for(let[y,M,_]of u)f(g+y,g+M,g+_,m>0)}let d=h.map((p,m)=>{let g=h[(m+1)%a],y=Math.hypot(g[0]-p[0],g[1]-p[1])||1;return[(g[1]-p[1])/y,-(g[0]-p[0])/y]}),x=(p,m)=>p[0]*m[0]+p[1]*m[1]>.75?[(p[0]+m[0])/2,(p[1]+m[1])/2]:p;for(let p=0;p<a;p++){let m=d[p],g=x(m,d[(p+a-1)%a]),y=x(m,d[(p+1)%a]),M=h[p],_=h[(p+1)%a],b=o.p.length/3;c(M[0],M[1],i,...g,0),c(_[0],_[1],i,...y,0),c(_[0],_[1],i+s,...y,0),c(M[0],M[1],i+s,...g,0),f(b,b+1,b+2,!0),f(b,b+2,b+3,!0)}return this}strip(t,e,i,s,r){let o=this.k(t),a=e.length,l=r?a:a-1,h=0;for(let c=0;c<l;c++){let[f,u]=e[c],[d,x]=e[(c+1)%a],p=Math.hypot(d-f,x-u)||1,m=(x-u)/p,g=-(d-f)/p;for(let y of[1,-1]){let M=o.p.length/3;for(let[_,b,w,v]of[[f,u,i,h],[d,x,i,h+p],[d,x,i+s,h+p],[f,u,i+s,h]])o.p.push(_,w,b),o.n.push(m*y,0,g*y),o.t.push(v,w);y>0?o.i.push(M,M+2,M+1,M,M+3,M+2):o.i.push(M,M+1,M+2,M,M+2,M+3)}h+=p}return this}ring(t,e,i,s,r,o=.05){let a=f=>Array.from({length:36},(u,d)=>[e+Math.cos(d/18*Math.PI)*f,s+Math.sin(d/18*Math.PI)*f]);this.strip(t,a(r),i,o,!0),this.strip(t,a(r-o),i,o,!0);let l=this.k(t),h=a(r),c=a(r-o);for(let f of[1,-1])for(let u=0;u<36;u++){let d=l.p.length/3,x=(u+1)%36;for(let p of[h[u],h[x],c[x],c[u]])l.p.push(p[0],i+(f>0?o:0),p[1]),l.n.push(0,f,0),l.t.push(0,0);l.i.push(d,d+1,d+2,d,d+2,d+3,d,d+2,d+1,d,d+3,d+2)}return this}palm(t,e,i=1,s=0){let r=4.6*i;for(let l=0;l<7;l++)this.cyl("trunk",t+.05*l*l*.12*i,s+r*l/7,e,(.17-l*.011)*i,r/7+.02,(.15-l*.011)*i,9);let o=t+.05*49*.12*i,a=this.k("leaf2");for(let l=0;l<15;l++){let h=l*2.4+t,c=.3+l%3*.38,f=(1.9+l%2*.3)*i,u=Math.cos(h),d=Math.sin(h),x=null;for(let p=0;p<=5;p++){let m=p/5,g=f*m,y=s+r+(c*m*1.5-1.55*m*m)*i,M=.34*i*Math.sin(Math.PI*Math.min(1,m*.85+.12)),_=a.p.length/3;for(let b of[-1,0,1])a.p.push(o+u*g-d*M*b,y-Math.abs(b)*M*.45,e+d*g+u*M*b),a.n.push(u*.2-d*b*.4,.85,d*.2+u*b*.4),a.t.push(b*.5+.5,m*2.2);if(x!==null)for(let b of[0,1])a.i.push(x+b,x+b+1,_+b+1,x+b,_+b+1,_+b,x+b,_+b+1,x+b+1,x+b,_+b,_+b+1);x=_}}return this}cable(t,e,i,s,r=.02){let a=this.k(t),l=null;for(let h=0;h<=9;h++){let c=h/9,f=[e[0]+(i[0]-e[0])*c,e[1]+(i[1]-e[1])*c-s*4*c*(1-c),e[2]+(i[2]-e[2])*c],u=a.p.length/3;for(let[d,x]of[[0,r],[r,-r*.6],[-r,-r*.6]])a.p.push(f[0],f[1]+x,f[2]+d),a.n.push(0,Math.sign(x),d?Math.sign(d):0),a.t.push(0,0);if(l!==null)for(let d=0;d<3;d++){let x=(d+1)%3;a.i.push(l+d,u+d,l+x,l+x,u+d,u+x,l+d,l+x,u+d,l+x,u+x,u+d)}l=u}return this}wheel(t,e,i,s,r,o=0){let a=Math.cos(o),l=Math.sin(o);for(let[h,c,f]of[["black",s,r],["silver",s*.58,r+.02]]){let u=this.k(h),d=u.p.length/3,x=16,p=(m,g,y,M,_,b)=>{u.p.push(t+m*a+y*l,e+g,i-m*l+y*a),u.n.push(M*a+b*l,_,-M*l+b*a),u.t.push(g,y)};for(let m=0;m<=x;m++){let g=m/x*6.28319,y=Math.cos(g),M=Math.sin(g);if(p(-f/2,y*c,M*c,0,y,M),p(f/2,y*c,M*c,0,y,M),p(-f/2,y*c,M*c,-1,0,0),p(f/2,y*c,M*c,1,0,0),m){let _=d+m*4;u.i.push(_-4,_-3,_,_,_-3,_+1),m<x&&u.i.push(d+2,_+2-4,_+2,d+3,_+3,_+3-4)}}}return this}span(t,e,i,s,r,o,a){return this.box(t,(e+i)/2,Math.min(s,r),(o+a)/2,Math.abs(i-e),Math.abs(r-s),Math.abs(a-o))}cyl(t,e,i,s,r,o,a=r,l=12){let h=this.k(t),c=h.p.length/3;for(let u=0;u<=l;u++){let d=u/l*6.28319,x=Math.cos(d),p=Math.sin(d);if(h.p.push(e+x*r,i,s+p*r,e+x*a,i+o,s+p*a),h.n.push(x,0,p,x,0,p),h.t.push(i,d*r,i+o,d*r),u){let m=c+u*2;h.i.push(m-2,m-1,m,m,m-1,m+1)}}let f=h.p.length/3;h.p.push(e,i+o,s),h.n.push(0,1,0),h.t.push(e,s);for(let u=0;u<=l;u++){let d=u/l*6.28319;h.p.push(e+Math.cos(d)*a,i+o,s+Math.sin(d)*a),h.n.push(0,1,0),h.t.push(e+Math.cos(d)*a,s+Math.sin(d)*a),u&&h.i.push(f,f+u+1,f+u)}return this}tree(t,e,i=1,s=0){this.cyl("trunk",t,s,e,.15*i,2.5*i,.09*i,9);for(let o=0;o<4;o++){let a=o*1.7+t,l=Math.cos(a)*.55*i,h=Math.sin(a)*.55*i;for(let c=0;c<3;c++)this.box("trunk",t+l*(c+.5)/3,s+(2.1+c*.32)*i,e+h*(c+.5)/3,.07*i,.36*i,.07*i)}let r=i<.7?.6:1;for(let[o,a,l,h,c]of[[0,3.7,0,1.35,"leaf"],[.95,3.1,.45,.95,"leaf2"],[-.9,3.2,-.5,1,"leaf"],[.2,3,-1,.85,"leaf"],[-.35,3.05,1,.85,"leaf2"],[.1,4.5,.1,.8,"leaf2"]])this.puff(c,t+o*i,s+a*i,e+l*i,h*i,h*.82*i,h*i,Math.round((26+h*14)*r),.52*i);return this}bush(t,e,i=1,s=0){return this.puff("leaf2",t,s+.3*i,e,.36*i,.3*i,.36*i,22,.2*i)}car(t,e,i,s=0,r=0){let o=Math.cos(s),a=Math.sin(s),l=(h,c,f,u,d,x,p)=>this.box(h,t+c*o+u*a,r+f,e-c*a+u*o,d,x,p,s);this.loft(i,[[-2.16,.74,.4,.8],[-2.02,.84,.27,.93],[-1.3,.88,.2,.95],[0,.89,.2,.93],[.95,.88,.2,.9],[1.75,.84,.25,.78],[2.13,.72,.33,.62]],t,r,e,s),this.loft("cglass",[[-1.72,.7,.84,.95,.9],[-1.05,.74,.84,1.4,.8],[.12,.74,.84,1.43,.8],[1.02,.74,.82,.92,.9]],t,r,e,s),this.loft(i,[[-1.12,.58,1.375,1.425,.92],[-.5,.61,1.41,1.46,.92],[.14,.59,1.4,1.45,.92]],t,r,e,s);for(let h of[-1,1]){for(let c of[-1.38,1.32])this.wheel(t+h*.8*o+c*a,r+.32,e-h*.8*a+c*o,.32,.22,s);l("lamp",h*.55,.56,2.02,.3,.11,.1),l("red",h*.62,.72,-2.08,.26,.12,.08),l(i,h*.72,.9,-.42,.05,.46,.07),l("black",h*.93,.86,.72,.14,.1,.1)}return l("frame",0,.36,2.08,.9,.12,.08),l("white",0,.5,-2.15,.42,.12,.03),this}cng(t,e,i=0,s=0){let r=Math.cos(i),o=Math.sin(i),a=(l,h,c,f,u,d,x)=>this.box(l,t+h*r+f*o,s+c,e-h*o+f*r,u,d,x,i);this.loft("cng",[[-1.25,.56,.35,.95],[-1.1,.64,.28,1.02],[.1,.64,.28,.8],[.75,.5,.3,.9],[1.25,.3,.34,.86]],t,s,e,i),this.loft("cng",[[-1.24,.56,1.5,1.62,.9],[-.6,.64,1.6,1.74,.88],[.5,.6,1.58,1.7,.88],[.72,.5,1.52,1.6,.9]],t,s,e,i),a("black",0,.95,-1.12,1.16,.62,.06),a("pane",0,.9,.72,.92,.66,.03);for(let l of[-1,1])a("frame",l*.56,.8,-.1,.04,.82,.04),a("frame",l*.5,.86,.72,.05,.74,.05),this.wheel(t+l*.58*r-.8*o,s+.24,e-l*.58*o-.8*r,.24,.14,i);return a("black",0,.8,-.62,1.05,.16,.5),this.wheel(t+1.02*o,s+.24,e+1.02*r,.24,.14,i),a("lamp",0,.66,1.24,.18,.16,.06),this}man(t,e,i="quilt",s=0,r=0){let o=Math.cos(s),a=Math.sin(s),l=(h,c,f,u,d,x,p,m)=>this.rbox(h,t+c*o+u*a,r+f,e-c*a+u*o,d,x,p,m,s);return l("frame",-.09,0,.07,.15,.84,.17,.06),l("frame",.09,0,-.07,.15,.84,.17,.06),l(i,0,.78,0,.42,.64,.25,.1),l(i,-.25,.84,-.05,.11,.56,.13,.05),l(i,.25,.84,.05,.11,.56,.13,.05),l("skin",0,1.44,.01,.18,.24,.2,.085),l("black",0,1.58,-.02,.195,.12,.215,.055),this}build(t=!0){let e=new Sn;for(let i in this.q){let{p:s,n:r,t:o,i:a}=this.q[i],l=new Si;l.setAttribute("position",new cn(s,3)),l.setAttribute("normal",new cn(r,3)),l.setAttribute("uv",new cn(o,2)),l.setIndex(a);let h=new Xe(l,this.M[i]);h.name=i,h.castShadow=t&&!this.M[i].transparent&&i!=="mark",h.receiveShadow=!0,e.add(h)}return this.q={},e}wall(t,e,i,s,r,o,a,l=[],h=.2,c=null,f=0){let u=Math.hypot(s-e,r-i),d=(s-e)/u,x=(r-i)/u,p=Math.atan2(-x,d),m=(y,M,_,b,w,v=h,S=0)=>this.box(y,e+d*(M+_)/2-x*S,o+b,i+x*(M+_)/2+d*S,_-M,w-b,v,p),g=0;for(let y of[...l].sort((M,_)=>M.a-_.a)){let M=Math.max(g,y.a),_=Math.min(u,y.b);if(_-M<.15)continue;m(t,g,M,0,a);let b=Math.min(y.hi,a);if(y.lo>0&&m(t,M,_,0,Math.min(y.lo,a)),b<a&&m(t,M,_,b,a),y.k==="win"||y.k==="glass"){let w=(f+Math.round(M*7))%3?"glass":"glass2",v=Math.max(1,Math.round((_-M)/.95));if(m(c?w:"pane",M,_,y.lo,b,.03),b-y.lo>.3)for(let S=0;S<=v;S++)m("frame",M+(_-M)*S/v-(S?S===v?.06:.03:0),M+(_-M)*S/v+(S?S===v?0:.03:.06),y.lo,b,.09);m("frame",M,_,b-.06,b,.09),m("frame",M,_,y.lo,y.lo+.06,.09),c&&y.lo>.3&&m("trim",M-.08,_+.08,y.lo-.08,y.lo,h+.16)}g=_}return m(t,g,u,0,a),this}},Jp=(n,t,e)=>Math.min(e,Math.max(t,n)),Lc=(n,t,e,i=1.9)=>(n.onBeforeCompile=s=>{s.uniforms.rD=n.userData.d||={value:.5},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP,vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP,vWN;uniform float rD;float rh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}`).replace("#include <emissivemap_fragment>",`
{vec3 n=normalize(vWN),r=normalize(vWP-cameraPosition);bool z=abs(n.z)>.5;vec2 P=vec2(z?vWP.x:vWP.z,vWP.y-(${t.toFixed(3)})),C=vec2(${i.toFixed(2)},${e.toFixed(3)});vec3 d=z?vec3(r.x,r.y,-r.z*sign(n.z)):vec3(r.z,r.y,-r.x*sign(n.x));d.z=max(d.z,.02);vec2 id=floor(P/C),q=P-id*C;float k=rh(id+(z?0.:41.)+sign(n.x+n.z)*7.),k2=rh(id*1.7+3.),D=3.2;
float tx=d.x>0.?(C.x-q.x)/d.x:-q.x/min(d.x,-1e-4),ty=d.y>0.?(C.y-q.y)/d.y:-q.y/min(d.y,-1e-4),tz=D/d.z,t=min(min(tx,ty),tz);vec3 h=vec3(q,0.)+d*t;
vec3 w=mix(vec3(.72,.66,.56),vec3(.55,.62,.62),step(.6,k2)),c=t==ty?(d.y>0.?vec3(.8):vec3(.34,.22,.14)):w;if(t==tz){vec2 e=abs(h.xy-vec2(C.x*(.3+.4*k),1.5));if(e.x<.45&&e.y<.32)c=mix(vec3(.2,.3,.34),vec3(.5,.28,.16),k2);if(h.y<.85&&h.x>C.x*.15&&h.x<C.x*.85)c=mix(vec3(.24,.3,.28),vec3(.3,.18,.1),k);}
c*=mix(1.,.3,h.z/D);float cv=k<.3?.22:k<.62?.42:k<.72?1.02:.12;float x=(q.x+d.x*.14/d.z)/C.x;if(x<cv*.5||x>1.-cv*.5){float f=.72+.28*sin(x*C.x*46.);c=mix(vec3(.78,.7,.58),vec3(.6,.66,.7),step(.5,k2))*f*.8;}
float nk=emissive.r,lit=step(.38,rh(id*2.3+9.));totalEmissiveRadiance=c*rD+c*vec3(1.,.74,.42)*nk*(.12+2.2*lit);}`)},n);function Kp(n,t,e=3,i=3.05,s=""){let r=(u,d=.85,x=0,p={})=>new Ti({color:u,roughness:d,metalness:x,...p}),o=(u,d,x={})=>r(u,.12,0,{transparent:!0,opacity:d,depthWrite:!1,...x}),a=(u,d,x,p=.85,m=0,g={})=>{let y=$p(d,x,g.ry||x);return delete g.ry,r(u,p,0,{map:y,...m?{bumpMap:y,bumpScale:m}:{},...g})},l=u=>a(u,"leaf",1,.8,0,{alphaTest:.42}),h=s?{stone:a(s==="classic"?"#e4dccb":"#d8cfbf","clad",2.4,.78,1.2),marble:a("#efe9dd","stone2",2.6,.12),marbleD:a("#3a3c40","stone2",2.2,.12),bronze:r("#6b5b4b",.38,.6),iron:r("#1b1c1e",.42,.55),soffit:a("#a98260","wood",1.4,.5,.5),led:r("#fff1d6",.5,0,{emissive:"#ffce85",emissiveIntensity:.5}),cove:r("#fff3dc",.6,0,{emissive:"#ffd9a0",emissiveIntensity:1.5}),ceil:r("#fbf8f2",.9),lobw:a("#a98260","wood",1.2,.45,.5,{emissive:"#ffbf7d",emissiveIntensity:.08}),jet:o("#f4fbff",.62,{roughness:.2}),nb:a("#f5f2eb","clean",8,.9),nb2:a("#dcdeda","clean",7,.9),nb3:a("#eae0d0","clean",8,.9),nb4:a("#d5dcdd","clean",9,.9),nb5:a("#c7b39d","clean",6,.9),path:a("#dcd5c9","paver",1.6,.85,1.6)}:{},c=s?{tile:a("#e6ddcf","stone2",1.8,.1),tile3:a(s==="glass"?"#c9b18f":"#b98f63","planks",2.2,.3,.6),sofa:a(s==="glass"?"#cfc8bb":s==="green"?"#75806a":"#9d7f63","cloth",.5,.97,1.5),quilt:a(s==="glass"?"#8f8a83":s==="green"?"#8c9a83":"#a98a6c","cloth",.5,.95,1.6),rug:a("#d9d0c2","rug",1,1,1),wood:a("#7d6350","wood",1.1,.42,.6),wood2:a(s==="classic"?"#8a6c55":"#b89d80","wood",1.3,.42,.5),counter:a("#2c2e32","stone2",1.4,.1)}:{};s&&(h.ledc=h.led,Fu(h.stone,e,i),Fu(h.bronze,e,i));let f=s?u=>Fu(u,e,i):u=>u;return{wall:f(a(n,"clean",3.2,.86,.5)),dark:f(a(t,"clad",1.6,.8,3)),trim:a("#fffcf5","clean",2.6,.75,.3),slab:a("#cfcdc6","conc",3,.92,1),conc:a("#bdbbb4","conc",2.4,.95,1),glass:Lc(r("#93a4aa",.03,1,{emissive:"#ffffff",emissiveIntensity:0}),e,i),glass2:Lc(r("#93a4aa",.03,1,{emissive:"#ffffff",emissiveIntensity:0}),e,i),cglass:r("#4d626b",.04,.85),pane:o("#a9d3de",.32),rail:o("#b7dce2",.3),frame:r("#20292d",.45,.5),steel:r("#a3adb1",.32,.85),wood:a("#9c6d48","wood",1.1,.55,.8),wood2:a("#cdab82","wood",1.3,.5,.6),grass:a("#7c9d63","grass",7,1,2),lawn:a("#78ac4b","grass",3,1,3),ground:a("#a3b089","grass",11,1,2),s1:a("#a5815a","soil",4,1,2),s2:a("#bd8d5d","soil",5,1,2),s3:a("#d0a970","soil",5,1,2),s4:a("#a69c87","soil",4,1,2),road:a("#676b6d","asphalt",3.4,.93,1.5),mark:r("#ece9dd",.75),path:a("#d3cabb","paver",1.6,.9,2),plot:a("#c4a581","soil",6,1,3),nb:a("#f3ead6","stain",8,.95),nb2:a("#e4e3dc","stain",7,.95),nb3:a("#efd6b8","stain",8,.95),nb4:a("#cddcda","stain",9,.95),nb5:a("#c4826b","stain",6,.95),nw:Lc(r("#7f8f95",.1,1,{emissive:"#ffffff",emissiveIntensity:0}),0,3,1.5),nw2:Lc(r("#7f8f95",.1,1,{emissive:"#ffffff",emissiveIntensity:0}),0,3,1.5),trunk:a("#7d5c41","wood",.7,1,3),leaf:l("#6d9a45"),leaf2:l("#8db653"),black:r("#1b2023",.6),white:r("#f6f4ef",.38),red:r("#a5281f",.22,.25),blue:r("#24577d",.2,.35),silver:r("#c9ced0",.22,.6),cng:r("#1f7a3f",.35,.1),skin:r("#9a6a4b",.8),lamp:r("#fff2cc",.4,0,{emissive:"#ffdf9a",emissiveIntensity:.4}),tile:a("#f1ebdf","marble",1.2,.22),tile2:a("#dce5e6","tiles",1.2,.25,.8),tile3:a("#cdac88","planks",1.7,.42,.8),part:a("#fdfaf4","clean",3,.9),cap:r("#46555a",.8),sofa:a("#5c827a","cloth",.5,.97,1.5),cloth:a("#e3d2b2","cloth",.4,.97,1.2),bed:a("#ffffff","cloth",.6,.95,.8),quilt:a("#8ba6b6","cloth",.5,.95,1.6),rug:a("#a9735c","rug",1,1,1),counter:r("#30393b",.16,.1),pool:a("#2ba3bd","water",2.4,.04,.6),shop:r("#ffe1a6",.5,0,{emissive:"#ffcf80",emissiveIntensity:.35}),sign:r("#005f2e",.5),raw:a("#b9715a","clad",1,.95,2),crane:r("#e2a52c",.5),solar:a("#2c4f7e","cell",1,.16,0,{metalness:.4}),core:a("#b4c2c3","plaster",2,.85),...h,...c,...s?{nb:a("#efede8","stain",8,.95),nb2:a("#dfe1e0","stain",7,.95),nb3:a("#e6e0d6","stain",8,.95),nb4:a("#d3dadb","stain",9,.95),nb5:a("#cfc6bc","stain",6,.95)}:{},...s==="green"?{wall:f(a(n,"clean",2.6,.8,.6))}:{}}}var Fu=(n,t,e)=>(n.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWy;`).replace("#include <project_vertex>",`#include <project_vertex>
vWy=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWy;`).replace("#include <emissivemap_fragment>",`{float f=fract((vWy.y-(${(t-.3).toFixed(3)}))/${e.toFixed(3)});totalEmissiveRadiance*=.1+1.5*f*f*f+.35*pow(1.-f,6.);totalEmissiveRadiance*=.75+.25*sin(vWy.x*1.9+vWy.z*1.9);}`)},n);function jp(n,t,e,i=1024,s=360){let[r,o,a,l]=e?["#17191b","#e9c98d","#17191b","#d8d3c8"]:["#005f2e","#fff","#f4b860","#dcefdf"],h=document.createElement("canvas");h.width=i,h.height=s;let c=h.getContext("2d"),f=new Ki(h);f.colorSpace=ln,f.anisotropy=4;let u=()=>{c.fillStyle=r,c.fillRect(0,0,i,s),c.fillStyle=a,c.fillRect(0,s-14,i,14),c.fillStyle=o,c.textAlign="center",c.textBaseline="middle";let d=150;do c.font=`${d-=6}px Tiro, serif`;while(c.measureText(n).width>i-90&&d>40);c.fillText(n,i/2,t?s*.42:s/2),t&&(c.font="600 46px Anek, sans-serif",c.fillStyle=l,c.fillText(t,i/2,s*.78,i-80)),f.needsUpdate=!0};return u(),{t:f,draw:u,m:new Ji({map:f,side:Ai})}}var Ci=(n,t,e)=>new ee(n).lerp(new ee(t),e);var Qp=(n,t)=>!n.x?.length||n.x.includes(t),fi=(n,t)=>!!n.x?.includes(t);function Dc(n,t,e){let i=!!t.style,s=(y,M)=>n.M[y]?y:M,r=s("marbleD","dark"),o=s("led","lamp"),a=s("bronze","frame"),l=s("marble","white"),h=t.pw/2,c=t.pl/2,f=t.W/2,u=t.bz+t.D/2,d=t.bz-t.D/2,x=c-u,p=Math.min(4.2,t.pw*.36),m=h-p-(i?.7:.9),g=h-f;if(fi(e,"fount")&&x>1.5){let y=Math.min(1.45,(x-.55)/2),M=Math.min(-h+.5+y+1.1,0),_=u+x/2-.05,b=s("jet","pane");n.cyl(r,M,.06,_,y,.4,y,30),n.cyl("pool",M,.4,_,y-.12,.08,y-.12,30),n.cyl(o,M,.1,_,y+.015,.035,y+.015,30),n.cyl(l,M,.4,_,.16,.75,.12,14),n.cyl(l,M,1.1,_,.2,.16,y*.56,24),n.cyl("pool",M,1.26,_,y*.52,.02,y*.52,24),n.cyl(l,M,1.26,_,.1,.55,.08,12),n.cyl(l,M,1.78,_,.12,.12,y*.3,20),n.cyl("pool",M,1.9,_,y*.27,.02,y*.27,20),n.cyl(b,M,1.9,_,.05,.75,.015,8),n.cyl(b,M,2.35,_,.02,.4,.16,8);for(let w=0;w<12;w++){let v=w*.5236,S=Math.cos(v),I=Math.sin(v);n.cyl(b,M+S*y*.82,.45,_+I*y*.82,.022,.62,.01,5),n.cyl(b,M+S*y*.55,.48,_+I*y*.55,.02,.72,.02,5)}}if(fi(e,"lawn")){if(x>1.3){n.span("lawn",-h+.25,m-.5,.08,.13,c-Math.min(1.5,x*.5),c-.24);let y=fi(e,"fount")&&x>1.5?Math.min(-h+1.6+Math.min(1.45,(x-.55)/2),0):99;for(let M=-h+.7;M<m-.7;M+=1.35)Math.abs(M-y)<1.9||(n.cyl("trunk",M,.1,c-.62,.04,.7,.04,7),n.puff("leaf",M,1.05,c-.62,.34,.36,.34,30,.16),n.puff(M*3%2>0?"red":"white",M+.65,.2,c-.5,.24,.08,.16,12,.07),n.puff("leaf2",M+.65,.16,c-.5,.3,.1,.2,14,.12))}if(g>1.1)for(let y of t.rd.r?[-1,1]:[-1]){n.span("lawn",y*(f+.35),y*(h-.22),.08,.12,d,u-1);for(let M=d+.8;M<u-1;M+=1.5)n.bush(y*(h-.55),M,1.1,.08)}}if(fi(e,"gate")){let y=m-.95,M=c-.95,_=1.35;n.box(r,y,.06,M,_,.85,_),n.box("pane",y,.91,M,_-.06,1.35,_-.06);for(let b of[-1,1])for(let w of[-1,1])n.box(a,y+b*(_/2-.05),.9,M+w*(_/2-.05),.08,1.4,.08);n.box(i?"trim":"dark",y,2.28,M,_+.5,.14,_+.5),n.box(o,y,2.25,M,_-.2,.03,_-.2),n.man(y,M,"blue",0,.1),n.box(r,m,0,c-.1,.62,3.5,.62),n.box(r,m+p,0,c-.1,.62,3.5,.62),n.box(i?"trim":"dark",m+p/2,3.5,c-.1,p+1.3,.3,.95),n.box(o,m+p/2,3.46,c-.1,p-.2,.04,.5)}if(fi(e,"ev"))for(let y of[0,1]){let M=u+.5-y*2.6,_=h-.42;n.box("white",_,.06,M,.28,1.5,.34),n.box(o,_-.15,1.18,M,.02,.14,.24),n.box("black",_-.15,.75,M,.05,.26,.1),n.box("leaf2"in n.M?"sign":"white",_,1.56,M,.3,.05,.36)}if(fi(e,"gen")||fi(e,"sub")){let y=-c+1.25;if((c+d>1.9||g>1.6)&&(fi(e,"gen")&&(n.box("conc",-h+1.35,.05,y,2.1,.15,1.2),n.box("cng",-h+1.35,.2,y,1.95,1.25,1.05),n.box("black",-h+1.35,.45,y+.53,1.2,.7,.03),n.cyl("steel",-h+.75,1.45,y,.07,.7,.07,8)),fi(e,"sub"))){n.box("conc",h-1.35,.05,y,2,.15,1.2),n.box("nb2",h-1.35,.2,y,1.8,1.75,1),n.box("crane",h-1.35,1.1,y+.51,.4,.4,.03);for(let M of[-.55,.55])n.box("steel",h-1.35+M,.4,y+.51,.5,.5,.03)}}if(fi(e,"cctv"))for(let[y,M,_]of[[-f-.16,t.gh-.5,u-.3],[f+.16,t.gh-.5,u-.3],[m,2.3,c+.2],[f+.16,t.gh-.5,d+.4]])n.box("white",y,M,_,.14,.14,.34),n.box("black",y,M+.03,_+.18,.09,.08,.03);if(fi(e,"fire")&&(n.cyl("red",m+p+.02,.02,c+.42,.11,.62,.11,12),n.cyl("red",m+p+.02,.64,c+.42,.13,.1,.05,12),n.box("red",m+p+.02,.36,c+.42,.4,.11,.11),n.box("red",-f-.14,.5,d+1,.2,.8,.6)),e.x?.length?fi(e,"glow"):i){let y=t.gh+t.floors*t.fh-.2;for(let M of[-1,1])for(let _ of[u-.06,d+.06])n.box(o,M*(f+(i?.06:.03)),t.gh-.1,_,.05,y-t.gh,.05);if(fi(e,"glow"))for(let M of[-1,1])n.box(o,M*(f+.05),t.gh-.1,t.bz+t.D*.12,.045,y-t.gh,.045)}}function tm(n,t){let e=t.style,i=t.W/2,s=t.D/2;if(e==="glass"){let r=i-Math.min(4.6,t.W*.36),o=3.7,a=t.cz-t.st/2-.3;for(let l=s-.3;l>a;l-=.42)n.box("bronze",i-.1,-.1,l,.32,o,.07);for(let l=i-.35;l>r;l-=.42)n.box("bronze",l,-.1,s-.12,.07,o,.32);n.box("trim",i-.1,o-.1,(s+a)/2,.52,.2,s-a+.2),n.box("trim",(i+r)/2,o-.1,s-.12,i-r+.3,.2,.52),n.box("led",i-.33,o-.15,(s+a)/2,.04,.06,s-a-.3),n.box("led",(i+r)/2,o-.15,s-.36,i-r-.2,.06,.04)}if(e==="green"){let r=-i+.4,o=-i+.4+Math.min(5.4,t.W*.42),a=3.6;for(let l of[r,o])n.box("stone",l,0,-s+1.1,.6,a,1.6);n.box("stone",(r+o)/2,a,-s+1.1,o-r+.6,.5,1.6),n.box("led",(r+o)/2,a-.04,-s+1.1,o-r-.7,.04,.06);for(let l=r;l<o;l+=.6)n.puff("leaf",l,a+.7,-s+1.1,.42,.32,.6,22,.2),n.puff("leaf2",l,a+.1,-s+1.95,.34,.6,.1,16,.17)}if(e==="classic"){let o=t.cz,a=Math.min(1.7,t.st*.36);n.cyl("trim",0,2.9,o,a*1.2,.25,a*1.2,28);for(let l=0;l<10;l++){let h=l*.6283;n.cyl("trim",Math.cos(h)*a*.98,2.9+.25,o+Math.sin(h)*a*.98,.1,1.25,.08,10)}n.cyl("led",0,2.9+.25,o,a*.45,1.2,a*.45,14),n.cyl("trim",0,2.9+1.5,o,a*1.15,.22,a*1.2,28);for(let l=0;l<9;l++){let h=l/9*1.5708,c=(l+1)/9*1.5708;n.cyl("bronze"in n.M?"bronze":"trim",0,2.9+1.72+Math.sin(h)*a*1.05,o,Math.cos(h)*a,(Math.sin(c)-Math.sin(h))*a*1.05,Math.max(.02,Math.cos(c)*a),28)}n.cyl("trim",0,2.9+1.72+a*1.05,o,.06,.75,.01,10),n.cyl("trim",0,2.9+1.72+a*1.12,o,.13,.14,.13,12)}}function em(n,t){let e=n.M.led?"led":"lamp",i="wood2",s=n.M.marbleD?"marbleD":"tile2",{x:r,z:o,w:a,d:l}=t,h=a>6.2&&l>3,c=Math.min(a-(h?3:.9),10),f=Math.min(l-1.7,4.6),u=r-a/2+.45+c/2,d=o+l/2-f/2-.22;n.box(i,r,.03,o,a,.34,l),n.box(s,u,.37,d,c+.3,.1,f+.3),n.box("pool",u,.4,d,c,.09,f),n.box(e,u,.3,o+l/2+.01,c,.04,.03),n.box("rail",u,.37,o+l/2-.03,c+.4,.95,.03);for(let p=0;p<4;p++)n.box(e,u-c/2+c*(p+.5)/4,.482,d-f/2+.05,.3,.012,.05);if(h){let p=r+a/2-1.35,m=Math.min(1.05,l*.3);n.cyl(s,p,.37,d,m+.15,.42,m+.15,26),n.cyl("pool",p,.76,d,m,.06,m,26),n.cyl(e,p,.42,d,m+.165,.04,m+.165,26)}let x=o-l/2+.72;if(l-f>1.5){let p=0;for(let m=-a/2+.8;m<a/2-1.1;m+=1.25,p++)p%3===2?(n.cyl("trim",r+m,.37,x,.04,2.2,.04,8),n.cyl("white",r+m,2.4,x,1.15,.5,.05,16),n.cyl(i,r+m,.37,x+.1,.24,.4,.24,12)):(n.rbox("sofa",r+m,.5,x+.1,.62,.16,1.15,.06),n.rbox("sofa",r+m,.6,x-.5,.62,.34,.3,.08),n.box("trim",r+m,.37,x,.58,.13,1.3))}}function nm(n,t){let{x:e,z:i,w:s,d:r}=t,o=n.M.led?"led":"lamp",a=n.M.bronze?"bronze":"frame",l=s-.2,h=r-.2,c=2.8;n.box("rug",e,.03,i,l,.06,h);for(let f of[-1,1]){n.box("pane",e,.09,i+f*h/2,l,c,.04),n.box("pane",e+f*l/2,.09,i,.04,c,h);for(let u of[-1,0,1])n.box(a,e+u*l/2,.05,i+f*h/2,.09,c,.09),n.box(a,e+f*l/2,.05,i+u*h/2,.09,c,.09)}n.box("trim",e,c+.05,i,s+.3,.18,r+.3),n.box(o,e,c,i-h*.22,l-.4,.04,.07),n.box(o,e,c,i+h*.22,l-.4,.04,.07);for(let f=0;f<Math.min(4,Math.floor(l/1.15));f++){let u=e-l/2+.75+f*1.1,d=i+h/2-1.05;n.rbox("black",u,.09,d,.7,.2,1.55,.06),n.box("silver",u,.28,d,.5,.02,1.4);for(let x of[-.3,.3])n.box("steel",u+x,.2,d+.62,.05,1.15,.06);n.rbox("black",u,1.25,d+.62,.66,.34,.08,.03)}if(h>2.8){let f=i-h/2+.6;n.box("steel",e+l*.22,.09,f,1.4,2,.1);for(let u of[-.6,.6])n.cyl("black",e+l*.22+u,.5,f+.1,.12,.5,.12,10);n.rbox("red",e+l*.22,.45,f+.6,.4,.1,1.1,.04);for(let u=0;u<5;u++)n.rbox("black",e-l*.3+u*.28,.55,f-.1,.2,.16,.3,.05);n.box(a,e-l*.3+.56,.09,f-.1,1.6,.44,.4)}}var oy=n=>()=>(n=n*16807%2147483647)/2147483647;var ay=(n,t)=>t?n.gh+(t-1)*n.fh:0,im={glass:["#eeedea","#39434a","#fbfbf9"],green:["#dbd3c5","#75695c","#eee8dd"],classic:["#e9e1d2","#cfc4b1","#f7f2e8"]};function os(n,t,e=0){let i=n.W/2+.34-e,s=n.D/2,r=p=>s+1.12+.4*Math.sin(p*.5+t*.62)-e,o=p=>n.r===2?-s-1.12-.3*Math.sin(p*.5+t*.62+2)+e:-s-.3+e,a=1.25,l=[],h=Math.max(10,Math.round(n.W*1.3)),c=(p,m,g)=>{for(let y=1;y<6;y++){let M=y/6,_=1-M;l.push([_*_*p[0]+2*_*M*m[0]+M*M*g[0],_*_*p[1]+2*_*M*m[1]+M*M*g[1]])}};for(let p=0;p<=h;p++){let m=-i+a+(2*i-2*a)*p/h;l.push([m,r(m)])}let f=r(i-a);c([i-a,f],[i,f],[i,f-a]),l.push([i,f-a]);let u=o(i-a);l.push([i,u+a]),c([i,u+a],[i,u],[i-a,u]);for(let p=0;p<=h;p++){let m=i-a-(2*i-2*a)*p/h;l.push([m,o(m)])}let d=o(-i+a);c([-i+a,d],[-i,d],[-i,d+a]),l.push([-i,d+a]);let x=r(-i+a);return l.push([-i,x-a]),c([-i,x-a],[-i,x],[-i+a,x]),l}var ly=(n,t)=>{let e=n.length,i=n.findIndex((r,o)=>t(r)&&!t(n[(o+e-1)%e]));if(i<0)return[];let s=[];for(let r=0;r<e&&t(n[(i+r)%e]);r++)s.push(n[(i+r)%e]);return s};function sm(n,t,e,i){let s=t.style,r=new hn(n),o=ay(t,i),a=t.fh-.18,l=t.W/2,h=t.D/2,c=Ms(t),f=oy(31+i*77),u=Ei(t),d=t.r===2;if(f(),s==="glass"){r.poly("trim",os(t,i),o-.17,.19),r.poly("soffit",os(t,i,.14),o-.185,.01),r.strip("trim",os(t,i),o-.32,.16,!0),r.strip("trim",os(t,i,.07),o-.32,.16,!0),r.strip("led",os(t,i,.085),o-.24,.05,!0);let g=os(t,i,.09);for(let[y,M]of[[1,_=>_[1]>h-.1],[d,_=>_[1]<-h+.1]])if(y){let _=ly(g,M);r.strip("rail",_,o+.04,.98),r.strip("steel",_,o+1.02,.05);for(let b=0;b<_.length;b+=3)r.box("steel",_[b][0],o+.02,_[b][1],.035,1,.035)}}if(s==="green"){let g=[[-l-.1,l+.1,h,1]];d&&g.push([-l-.1,l+.1,-h,-1]);for(let[y,M,_,b]of g){r.span("stone",y,M,o-.3,o+.02,_,_+b*1.4),r.span("soffit",y+.1,M-.1,o-.33,o-.3,_,_+b*(1.4-.12)),r.span("led",y+.15,M-.15,o-.35,o-.33,_+b*(1.4-.2),_+b*(1.4-.16));let v=Math.max(4,Math.round((M-y)/1.55)),S=(M-y)/v;for(let I=0;I<v;I++){let R=y+(I+.5)*S,O=(I+i*2+(b<0?1:0))%5;if(O<3?(r.box("stone",R,o,_+b*(1.4-.22),S,.56,.44),r.puff(O?"leaf2":"leaf",R,o+.74,_+b*(1.4-.22),S*.52,.3,.3,26,.2),r.puff("leaf",R,o+.22,_+b*(1.4+.04),S*.48,.42,.12,20,.17),O===1&&r.puff("leaf2",R+S*.2,o-.3,_+b*(1.4+.06),S*.22,.5,.1,11,.16)):(r.box("rail",R,o+.04,_+b*(1.4-.06),S,.95,.03),r.box("bronze",R,o+.98,_+b*(1.4-.06),S,.05,.06)),O===4)for(let H=-S/2+.09;H<S/2;H+=.17)r.box("wood",R+H,o+.02,_+b*(1.4-.16),.06,a+.1,.1)}if((i+(b>0?0:1))%2){let I=(i%4<2?-1:1)*(l-1.1);r.box("bronze",I,o+.02,_+b*.72,.6,.5,.6),r.tree(I,_+b*.72,.42,o+.4)}}}if(s==="classic"){for(let[g,y]of d?[[h,1],[-h,-1]]:[[h,1]])r.span("trim",-l-.22,l+.22,o-.3,o-.06,g,g+y*.24),r.span("trim",-l-.3,l+.3,o-.06,o+.04,g,g+y*.32),r.span("trim",-l-.12,l+.12,o+a-.62,o+a-.5,g,g+y*.12),i%3===1&&r.span("led",-l,l,o+.04,o+.07,g+y*.2,g+y*.26);for(let g of[-l,l])r.span("trim",g-Math.sign(g)*.02,g+Math.sign(g)*.26,o-.28,o+.04,-h,h)}for(let g of t.F){let y=g.back?-1:1,M=(S,I)=>[g.x+S,g.z-y*I],[_,b]=M(0,.1),[w]=M(t.fw,.1);if(r.wall("wall",_,b,w,b,o,a,c.front,.2,1,i*5+g.i),s==="glass"){for(let S of[0,t.fw])r.box("bronze",g.x+S,o-.3,g.z+y*.55,.12,t.fh,1.05);for(let S of t.rooms)if(S.r===0)for(let I=0;I<4;I++)r.box("bronze",g.x+S.x+S.w*.94-I*.13,o,g.z+y*.06,.05,a,.16);for(let S of u)r.box("led",g.x+S.x+S.w/2,o+a-.03,g.z+y*.5,S.w*.5,.03,.05)}if(s==="green"){for(let S of t.rooms)S.r===0&&r.box("lamp",g.x+S.x+.2,o+1.9,g.z+y*.12,.12,.3,.1);r.box("stone",g.x,o,g.z+y*.5,.16,a,.98)}if(s==="classic"){let S=I=>{r.box("trim",g.x+I,o+.04,g.z+y*.09,.5,a-.54,.2),r.box("trim",g.x+I,o+.04,g.z+y*.12,.6,.3,.26),r.box("trim",g.x+I,o+a-.72,g.z+y*.13,.62,.2,.3)};S(.02),S(t.fw-.02);for(let I of t.rooms)I.r===0&&I.x>.1&&S(I.x);for(let I of c.front){let R=g.x+(I.a+I.b)/2,O=I.b-I.a,H=g.z+y*.1;for(let k of[-1,1])r.box("trim",R+k*(O/2+.1),o+I.lo-.02,H,.2,I.hi-I.lo+.02,.16);let F=9,W=[],q=[];for(let k=0;k<=F;k++){let D=Math.PI*k/F;W.push([R+Math.cos(D)*(O/2+.22),o+I.hi-.02+Math.sin(D)*.42]),q.push([R+Math.cos(D)*(O/2-.02),o+I.hi-.02+Math.sin(D)*.2])}if(r.poly("trim",[...W,...q.reverse()],H-.09,.18,"z"),r.box("dark",R,o+I.hi+.14,H+y*.08,.2,.3,.1),I.bal){let k=Math.min(I.r.w-.7,O+1),D=g.z+y*.62,B=g.z+y*1.08;r.box("trim",R,o-.1,D,k+.2,.16,1.24),r.box("trim",R,o-.2,D,k,.1,1.05);for(let $ of[-1,1])r.box("trim",R+$*k*.36,o-.62,g.z+y*.3,.22,.44,.5),r.box("trim",R+$*k*.36,o-.4,g.z+y*.62,.22,.22,.4);let z=($,pt)=>{r.box("iron",$,o+.06,pt,.026,.92,.026)};for(let $=-k/2;$<=k/2+.01;$+=.13)z(R+$,B);for(let $ of[-1,1])for(let pt=.2;pt<1;pt+=.16)z(R+$*k/2,g.z+y*pt);for(let[$,pt]of[[.1,.04],[.8,.03],[.98,.06]]){r.box("iron",R,o+$,B,k,pt,.05);for(let bt of[-1,1])r.box("iron",R+bt*k/2,o+$,D,.05,pt,.95)}for(let $ of[-1,1])r.bush(R+$*(k/2-.35),B-y*.3,.9,o+.06)}else r.box("trim",R,o+I.lo-.16,H+y*.06,O+.5,.14,.3);r.box("lamp",R+O/2+.42,o+1.75,H+y*.06,.14,.32,.14)}}for(let[S,I]of[[g.L,0],[g.R,t.fw]])if(S){let R=I?-1:1,O=I?c.R:c.L,H=g.x+I+R*.1,[,F]=M(0,0),[,W]=M(0,t.fd);r.wall("wall",H,F,H,W,o,a,O,.2,1,i*3+g.i);for(let q of O){let k=M(0,(q.a+q.b)/2)[1],D=q.b-q.a,B=g.x+I-R*.06;if(s==="classic"){for(let z of[-1,1])r.box("trim",B,o+q.lo,k+z*(D/2+.08),.16,q.hi-q.lo,.16);r.box("trim",B,o+q.hi,k,.24,.2,D+.5),r.box("trim",B,o+q.lo-.14,k,.24,.14,D+.4)}else if(D>.8){r.box("bronze",B-R*.1,o+q.hi,k,.36,.05,D+.2);for(let z of[-1,1])r.box("bronze",B-R*.1,o+q.lo,k+z*(D/2+.08),.36,q.hi-q.lo+.05,.05)}}if(s==="green"){let q=M(0,t.fd*.5)[1];r.box("bronze",g.x+I-R*.06,o-.18,q,.08,t.fh,.9),r.puff("leaf",g.x+I-R*.16,o+a/2,q,.1,a*.56,.42,34,.2)}if(s!=="classic"&&c.L){let q=M(0,.35)[1];r.box(s==="glass"?"dark":"wood",g.x+I-R*.05,o-.18,q,.1,t.fh,.7)}}if(t.F.length%2&&g.back&&t.c>1){let[,S]=M(0,t.fd);r.wall("wall",g.x,S,g.x+t.fw,S,o,a,[])}}let x=t.cz-t.st/2,p=t.cz+t.st/2,m=[{a:.5,b:t.st-.5,lo:.06,hi:2.6,k:"win"}];for(let g of[-l+.1,l-.1])r.wall("dark",g,x,g,p,o,a,m,.2,1,i);if(d||r.wall("wall",-l,x+.1,l,x+.1,o,a,[.2,.5,.8].map(g=>({a:t.W*g-.8,b:t.W*g+.8,lo:.5,hi:2.5,k:"win"})),.2,1,i),s!=="classic")for(let g of[-l,l])r.box(s==="green"?"stone":"trim",g,o-.2,0,.16,.18,t.D);return r.build()}function rm(n,t,e,i){let s=t.style,r=new hn(n),o=t.W/2,a=t.D/2,l=t.gh-.18,h=e.ground==="shop",c=["black","silver","white","blue"],f=t.pl/2-t.bz-a,u=s==="classic"?"iron":"bronze";i(r,t,.12,l-.12,e.lifts),r.span("marble",-o+.1,o-.1,.11,.13,-a+.1,a-.1),co(t,e).forEach((_,b)=>{if(r.span("led",_.x-1.2,_.x-1.16,.13,.145,_.z-2.3,_.z+2.3),r.span("led",_.x+1.16,_.x+1.2,.13,.145,_.z-2.3,_.z+2.3),b%5!==3&&r.car(_.x,_.z,c[b%4],_.back?Math.PI:0,.13),b%2===0&&Qp(e,"ev")){let w=_.z+(_.back?-2.45:2.45)*-1,v=_.x+1.02;r.box("white",v,.13,w,.26,1.35,.2),r.box("led",v,1.2,w+.11,.16,.1,.02),r.box("black",v,.75,w+.12,.12,.22,.06)}});for(let{x:_,z:b}of Ys(t).P)(Math.abs(_)>2.6||b<t.cz)&&(r.box(s==="classic"?"stone":"marbleD",_,.13,b,.5,l-.1,.5),s==="classic"&&(r.box("trim",_,.13,b,.66,.4,.66),r.box("trim",_,l-.4,b,.66,.4,.66)));for(let _=-a+1.6;_<a-.8;_+=2.4)Math.abs(_-t.cz)>t.st/2&&r.span("ledc",-o+.8,o-.8,l-.05,l-.02,_,_+.07);let d=2.45,x=Math.max(t.cz+t.st/2+.1,a-5.4),p=a-.15,m=(x+p)/2;if(h){let _=a-5,b=2*Math.max(1,Math.round((t.W-2.6)/6.8)),w=(t.W-2.6)/b,v=-o;for(let S=0;S<b;S++)S===b/2&&(v+=2.6),r.span("stone",v,v+.25,.1,l,_,a-.1),r.span("stone",v+w-.25,v+w,.1,l,_,a-.1),r.span("shop",v+.25,v+w-.25,.1,l-.7,a-.5,a-.45),r.span(u,v+.1,v+w-.1,l-.7,l-.2,a-.3,a+.1),r.span("led",v+.3,v+w-.3,l-.72,l-.7,a-.1,a+.05),v+=w;r.span("stone",-o,o,.1,l,_-.1,_+.1)}else{r.span("marble",-d,d,.13,.17,x,a+.4);for(let _ of[-1,1]){r.box("pane",_*d,.17,m,.04,l-.2,p-x);for(let b=x;b<=p+.01;b+=(p-x)/3)r.box(u,_*d,.17,b,.08,l-.2,.07)}for(let _ of[-1,1])r.box("pane",_*(d/2+.45),.17,p,d-.9,l-.2,.04),r.box(u,_*.9,.17,p,.08,l-.2,.1),r.box(u,_*d,.17,p,.1,l-.2,.1);r.span(u,-d,d,2.7,2.8,p-.05,p+.05),r.span("lobw",-d,-1,.17,l,x,x+.12),r.span("lobw",1,d,.17,l,x,x+.12),r.span("lobw",-1,1,2.4,l,x,x+.12),r.span("led",-d+.1,-1.1,l-.2,l-.16,x+.13,x+.16),r.span("led",1.1,d-.1,l-.2,l-.16,x+.13,x+.16),r.box("marbleD",-1.55,.17,x+1.15,1.5,1.05,.6),r.box("led",-1.55,.24,x+1.47,1.4,.05,.03),r.box("sofa",1.75,.3,m+.3,.8,.3,1.7),r.box("sofa",2.1,.5,m+.3,.2,.5,1.7),r.box(u,.95,.17,m+.3,.5,.3,.7);for(let[_,b,w]of[[0,.75,0],[.3,.5,.3],[.6,.3,-.2]])r.ring("led",w,l-.95+_,m+.2,b,.06);r.span("ceil",-d,d,l-.04,l,x,p)}let g=Math.min(f-.35,2.6),y=3.1,M=l-.5;if(s==="classic"){r.span("trim",-y,y,M,M+.3,a,a+g),r.span("trim",-y-.1,y+.1,M+.3,M+.42,a,a+g+.1);for(let _ of[-1,1])for(let b of[.72,1]){let w=_*y*.88*b,v=a+g-.3;r.cyl("trim",w,.4,v,.17,M-.55,.14,18),r.box("trim",w,.12,v,.46,.28,.46),r.box("trim",w,M-.18,v,.44,.18,.44)}}else{let _=[];for(let b=0;b<=14;b++){let w=Math.PI*b/14;_.push([Math.cos(Math.PI-w)*y,a+g*(.45+.55*Math.sin(w))])}_.push([y,a-.2],[-y,a-.2]),r.poly(s==="green"?"stone":"trim",_,M,.26),r.strip("led",_.slice(0,15).map(([b,w])=>[b*.95,w-.1]),M-.04,.04);for(let b of[-1,1])r.cyl(u,b*y*.82,.1,a+g*.72,.07,M-.1,.07,12);if(s==="green")for(let b=1;b<14;b++)r.puff("leaf2",_[b][0]*.94,M+.4,_[b][1]-.15,.3,.24,.22,12,.18)}r.span("led",-y*.6,y*.6,M-.03,M,a+.5,a+.58);for(let _ of[-1,1])r.box(u,_*3.35,.1,a+.55,.62,.62,.62),r.puff("leaf",_*3.35,1.15,a+.55,.42,.46,.42,40,.17);return r.build()}function om(n,t,e){let i=t.style,s=new hn(n),r=t.pw/2,o=t.pl/2,a=Math.min(4.2,t.pw*.36),l=r-a-.7,h=i==="classic"?"iron":"bronze",c=t.bz+t.D/2,f=o-c,u=i==="glass"?"trim":"stone";s.span("marble",-r,r,.02,.08,-o,o);for(let p of[-1,1])s.span(u,p*r,p*(r-.18),0,1.9,-o,o),s.span("led",p*(r-.19),p*(r-.2),1.6,1.64,-o+.3,o-.3);if(s.span(u,-r,r,0,1.9,-o,-o+.18),s.span(u,-r,l,0,.95,o-.2,o),s.span("led",-r+.1,l-.1,.1,.14,o,o+.012),i==="classic"){for(let p=-r+.2;p<l;p+=.15)s.box("iron",p,.95,o-.1,.03,.9,.03);s.span("iron",-r,l,1.8,1.86,o-.13,o-.07)}else if(i==="glass")s.box("rail",(l-r)/2,.95,o-.1,l+r,.85,.04);else for(let p=-r+.5;p<l;p+=.75)s.bush(p,o-.1,.95,.85);for(let p of[l,l+a])s.box(i==="classic"?"trim":"marbleD",p,0,o-.1,.5,2.5,.5),s.box("led",p,2.5,o-.1,.34,.22,.34),i==="classic"&&s.box("trim",p,2.72,o-.1,.62,.12,.62);s.span(u,l+a,r,0,1.9,o-.2,o);for(let p=.2;p<2;p+=.2)s.span(h,l+.28,l+a-.28,p,p+.13,o-.13,o-.07);if(i==="classic")for(let p=l+.4;p<l+a-.3;p+=.2)s.box(h,p,.1,o-.1,.03,2.1,.03);let d=Math.min(l+r-1.2,t.pw*.42),x=Math.min(1.1,f-.75);if(!e.x?.length&&x>.5&&d>1.6){let p=-r+.55+d/2,m=o-.5-x/2;s.box("marbleD",p,.04,m,d,.34,x),s.box("pool",p,.3,m,d-.2,.1,x-.2),s.box("led",p,.12,m+x/2+.005,d-.1,.03,.02);let g=Math.max(3,Math.round(d/.7));for(let y=0;y<g;y++){let M=p+(y-(g-1)/2)*(d-.7)/Math.max(1,g-1),_=.75+.45*Math.sin(Math.PI*(y+.5)/g);s.cyl("jet",M,.38,m,.035,_,.012,7),s.cyl("jet",M,.38+_*.55,m,.012,_*.45,.075,7)}}for(let[p,m,g]of[[-r+.75,c-t.D*.22,1],[r-.7,c-t.D*.55,.9],[-r+.7,c-t.D*.72,.95]])t.pw-t.W>1.5&&s.palm(p,m,g*1.1,.08);if(s.palm(-r+.5,o-.62,1,.1),f>1.6)for(let p=-r+.6;p<r-.4;p+=.62)Math.abs(p)>3.7&&!(p>l-r*.02)&&s.bush(p,c+.32,.7,.08);return s.span("led",l-.05,l-.01,.08,.1,c+.3,o-.3),s.span("led",r-.72,r-.68,.08,.1,c+.3,o-.3),Dc(s,t,e),s.build()}function am(n,t,e,i){let s=t.style,r=t.W/2,o=t.D/2,a=t.cz+t.st/2,l=t.cz-t.st/2,h=Math.min(6.4,t.W*.55),c=t.floors+1;if(i.span("tile",-r+.16,r-.16,0,.03,-o+.16,o-.16),s==="glass"){let f=os(t,c);i.poly("trim",f,-.3,.32),i.strip("led",os(t,c,.1),-.34,.04,!0),i.strip("rail",os(t,c,.1),.02,1.05,!0),i.strip("steel",os(t,c,.1),1.07,.05,!0)}if(s==="green"){i.span("stone",-r-.1,r+.1,-.3,.02,o,o+1.4),t.r===2&&i.span("stone",-r-.1,r+.1,-.3,.02,-o-1.4,-o);for(let[f,u,d,x]of[[0,o+1.1,t.W+.2,.5],[0,-o+(t.r===2?-1.1:.3),t.W+.2,.5],[-r+.1,0,.45,t.D],[r-.1,0,.45,t.D]]){i.box("stone",f,0,u,d,.7,x);let p=Math.max(d,x);for(let m=-p/2+.4;m<p/2;m+=.72)i.puff(m*7%2>1?"leaf":"leaf2",f+(d>x?m:0),.95,u+(d>x?0:m),.42,.36,.42,22,.22),d>x&&i.puff("leaf",f+m,.3,u+Math.sign(u)*.3,.34,.46,.1,13,.17)}}if(s==="classic")for(let[f,u,d,x]of[[0,o,t.W,0],[0,-o,t.W,0],[-r,0,0,t.D],[r,0,0,t.D]]){let p=d?1:0,m=d||x,g=Math.sign(p?u:f),y=b=>p?f:f+g*b,M=b=>p?u+g*b:u;for(let[b,w,v,S]of[[-.62,.24,.14,.28],[-.38,.14,.26,.52],[-.24,.26,.36,.72]])i.box("trim",y(v),b,M(v),p?m+S*2:S,w,p?S:m+S*2);for(let b=-m/2+.15;b<m/2;b+=.42)i.box("trim",p?b:y(.42),-.5,p?M(.42):b,p?.2:.34,.16,p?.34:.2);i.box("trim",p?0:y(-.02),.02,p?M(-.02):0,p?m:.3,.16,p?.3:m),i.box("trim",p?0:y(-.02),.92,p?M(-.02):0,p?m:.32,.14,p?.32:m);for(let b=-m/2+.3;b<m/2;b+=.3){let w=p?b:y(-.02),v=p?M(-.02):b;i.cyl("trim",w,.18,v,.045,.3,.085,8),i.cyl("trim",w,.48,v,.085,.44,.045,8)}let _=Math.max(2,Math.round(m/3.2));for(let b=0;b<=_;b++){let w=-m/2+m*b/_,v=p?w:y(0),S=p?M(0):w;i.box("trim",v,.02,S,.46,1.2,.46),p&&(i.cyl("trim",v,1.22,S,.1,.16,.2,10),i.cyl("trim",v,1.38,S,.22,.2,.08,10))}}tm(i,t),i.box(s==="glass"?"dark":"wall",0,0,t.cz,h,2.7,t.st-.3),i.box(s==="classic"?"trim":"dark",0,2.7,t.cz,h+.5,.18,t.st+.2),i.box("led",0,2.66,t.cz+t.st/2-.05,h-.2,.04,.05),i.box("frame",-h*.25,0,a-.14,.95,2.1,.06);for(let f=-h/2+.15;f<h/2;f+=.2)s!=="classic"&&f>h*.02&&i.box(s==="green"?"wood":"bronze",f,0,a-.1,.06,2.7,.1);for(let f of[-1,1])i.box(s==="classic"?"trim":"soffit",f*h*.22,2.88,t.cz,1.9,1.35,t.st*.72);if(s!=="classic"&&!/pool/.test(e.roof||"")){let f=Math.min(t.W*.62,9),u=-r+.5+f/2,d=o-.1,x=1.9,p=2.75,m=s==="green"?"wood":"trim";for(let g of[-1,1])for(let y of[-1,1])i.box(m,u+g*(f/2-.1),0,d-x/2+y*(x/2-.1),.14,p,.14);for(let g of[-1,1])i.box(m,u,p,d-x/2+g*x/2,f+.5,.2,.16);for(let g=-f/2;g<=f/2+.01;g+=.34)i.box(m,u+g,p+.14,d-x/2,.07,.16,x+.7);i.box("led",u,p-.02,d-x/2-x/2+.1,f-.2,.03,.04),i.box("led",u,p-.02,d-.1,f-.2,.03,.04)}}function lm(n,t,e,i,s,r){let o=t.x+t.w/2,a=t.y+t.h/2;if(/bed|living|dining|master/.test(t.t)&&t.w>2.2&&t.h>1.8){let h=Math.min(.5,t.w*.14,t.h*.16),c=e-.2;n("ceil",o,t.y+h/2,t.w,h,c,.12),n("ceil",o,t.y+t.h-h/2,t.w,h,c,.12),n("ceil",t.x+h/2,a,h,t.h,c,.12),n("ceil",t.x+t.w-h/2,a,h,t.h,c,.12),n("cove",o,t.y+h-.05,t.w-h*2,.05,c+.125,.03),n("cove",o,t.y+t.h-h+.05,t.w-h*2,.05,c+.125,.03),n("cove",t.x+h-.05,a,.05,t.h-h*2,c+.125,.03),n("cove",t.x+t.w-h+.05,a,.05,t.h-h*2,c+.125,.03);for(let f of[-1,1])for(let u of[-1,1])n("lamp",o+f*(t.w/2-h/2),a+u*(t.h*.28),.1,.1,c-.012,.014)}else n("lamp",o,a,.3,.3,e-.05,.04);if(t.t==="living"){let[h,c]=s(o,a);i.ring("cove",h,r+e-.75,c,.52,.05),i.ring("cove",h+.1,r+e-.5,c,.32,.05);for(let[f,u]of[[0,0],[.1,.24]])i.box("bronze",h+f,r+e-.72+u,c,.012,.7-u,.012);for(let f of[-1,1])n("cove",t.x+t.w-.12,t.y+t.h*.42+f*(Math.min(1.8,t.h*.5)/2+.18),.03,.03,.16,2.35);for(let f=t.x+.25;f<t.x+t.w*.55;f+=.11)n("wood",f,t.y+t.h-.075,.045,.03,.04,e-.24)}if(t.t==="dining"){let h=t.x+t.w*.55;for(let c of[-.42,0,.42])n("bronze",h+c,a,.012,.012,2,e-2.05),n("bronze",h+c,a,.1,.1,1.9,.14),n("cove",h+c,a,.1,.1,1.86,.03)}if(/bed|master/.test(t.t)){for(let h=t.x+.2;h<t.x+t.w-.15;h+=.16)n(t.t==="master"?"wood2":"cloth",h+.04,t.y+t.h-.075,.13,.03,.04,1.5);n("cove",o,t.y+t.h-.09,t.w-.35,.035,1.55,.03)}t.t==="kitchen"&&(n("marbleD",o,t.y+t.h-.075,t.w-.3,.025,.93,.68),n("cove",o,t.y+t.h-.3,t.w-.4,.03,1.59,.02)),t.t==="bath"&&(n("marble",o,t.y+t.h-.075,t.w-.12,.025,.04,e-.3),n("cove",t.x+t.w-.1,t.y+t.h*.45,.02,.62,1.94,.03))}var ho=n=>()=>(n=n*16807%2147483647)/2147483647,cy=(n,t,e)=>Math.min(e,Math.max(t,n)),tn=(n,t)=>t?n.gh+(t-1)*n.fh:0;function hm(n,t,e){let i=()=>new hn(n),s={},r=[],a=t.pw/2,l=t.pl/2,h=[["s4",-15,-9],["s3",-9,-4.5],["s2",-4.5,-1.2],["s1",-1.2,-.25],["ground",-.25,0]],c=t.road,f=t.rd,u=-l-(f.b?f.b+2.6:0),d=_=>_?_+2.6:0,x=(_,b,w,v,S)=>{for(let[I,R,O]of h)_.span(I,b,w,R,O,v,S)},p=i();x(p,-62,62,-62,-l),x(p,-62,-a,-l,l),x(p,a,62,-l,l),p.span("s4",-a,a,-15,-13.2,-l,l);for(let[_,b]of[[-1,f.l],[1,f.r]])if(b){let w=_*(a+1.2),v=_*(a+1.2+b);p.span("road",w,v,.01,.055,-62,l),p.span("path",_*a,w,0,.14,-62,l),p.span("path",v,v+_*1.2,0,.14,-62,l);for(let S=-59;S<l;S+=6)p.box("mark",(w+v)/2,.055,S+1.3,.14,.02,2.6)}if(f.b){let _=-l-1.2,b=_-f.b;p.span("road",-62,62,.01,.05,b,_);for(let[w,v]of[[-62,-a-(f.l?1.2:0)],[-a,a],[a+(f.r?1.2:0),62]])p.span("path",w,v,0,.13,_,-l);for(let w of[[-62,-a-d(f.l)],[-a,a],[a+d(f.r),62]])p.span("path",w[0],w[1],0,.13,b-1.2,b);for(let w=-62;w<62;w+=6)p.box("mark",w+1.3,.05,(_+b)/2,2.6,.02,.14);p.car(-a-5,(_+b)/2+f.b*.22,"blue",Math.PI/2,.05)}f.r&&p.car(a+1.2+f.r*.72,-l*.5,"white",0,.05),f.l&&p.car(-a-1.2-f.l*.72,-l*.3,"silver",Math.PI,.05);let m=ho(71),g=ho(11),y=(_,b,w,v,S,I=1)=>{let R=S*3,O=["nb","nb2","nb3","nb","nb4","nb5"][Math.floor(g()*6)],H="nb2";p.box(O,_,0,b,w,R,v);for(let F=1;F<=S;F++)p.box(H,_,F*3-.12,b,w+.16,.14,v+.16);for(let F=0;F<S;F++)for(let W of[-1,1]){let q=g()<.5;for(let k=-w/2+1.5,D=0;k<w/2-1;k+=2.7,D++)if(W===I&&F&&D%2===0===q&&w>7){p.box(H,_+k,F*3-.02,b+W*(v/2+.55),2.3,.12,1.1),p.box(O,_+k,F*3+.1,b+W*(v/2+1.05),2.3,.85,.08);for(let B of[-1.12,1.12])p.box(O,_+k+B,F*3+.1,b+W*(v/2+.55),.08,.85,1);p.box(m()<.4?"nw2":"nw",_+k,F*3+.1,b+W*(v/2+.02),1.5,2.1,.06)}else p.box(m()<.4?"nw2":"nw",_+k,F*3+.95,b+W*(v/2+.01),1.35,1.3,.05),p.box("trim",_+k,F*3+.95,b+W*(v/2+.03),.05,1.3,.06),p.box(H,_+k,F*3+2.32,b+W*(v/2+.2),1.7,.08,.45);for(let k=-v/2+1.5;k<v/2-1;k+=3)p.box(m()<.4?"nw2":"nw",_+W*(w/2+.01),F*3+.95,b+k,.05,1.3,1.25),p.box(H,_+W*(w/2+.18),F*3+2.32,b+k,.4,.08,1.6)}for(let F of[-1,1])p.box(O,_,R,b+F*(v/2-.06),w,.8,.12),p.box(O,_+F*(w/2-.06),R,b,.12,.8,v);if(p.box(O,_+w*.2,R,b,2.4,2.3,2.8),p.box(H,_+w*.2,R+2.3,b,2.8,.12,3.2),g()<.8&&p.cyl("black",_+w*.2,R+2.42,b,.55,1.1,.55,12),g()<.45)for(let F=0;F<4;F++)p.bush(_-w*.34+F*.8,b+I*(v/2-.5),.8+g()*.5,R+.1);if(g()<.3)for(let F of[-1,0,1])for(let W of[-1,1]){p.box("conc",_+F*w*.38,R,b+W*v*.36,.28,1,.28);for(let q of[-.08,.08])p.box("trunk",_+F*w*.38+q,R+1,b+W*v*.36,.03,.8,.03)}};for(let _ of[-1,1]){let b=a+2+d(_>0?f.r:f.l);for(let w=0;b<44;w++){let v=9+g()*5;for(let[S,I]of[[0,t.pl*.72],[f.b?u-l:-t.pl*.95,t.pl*.7]])y(_*(b+v/2),S+l-I/2-1.5,v,I,w||S?2+Math.floor(g()*3):1+Math.floor(g()*2));b+=v+1.6+g()*2}}for(let _=-a-2;_<a+3;){let b=8+g()*4;y(_+b/2,u-3-t.pl*.3,b,t.pl*.55,3+Math.floor(g()*3)),_+=b+1.4}for(let _=0;_<22;_++){let b=(g()-.5)*110,w=u-t.pl-4-g()*22;p.tree(b,w,1+g()*.7)}s.rear=p.build(),p=i(),x(p,-62,62,l,62),p.span("path",-62,62,0,.14,l,l+1.2),p.span("road",-62,62,.01,.05,l+1.2,l+1.2+c),p.span("path",-62,62,0,.14,l+1.2+c,l+2.6+c);for(let _=-62;_<62;_+=6)p.span("mark",_,_+2.6,.05,.07,l+1.2+c/2-.07,l+1.2+c/2+.07);p.car(-a-8,l+1.2+c*.27,"silver",Math.PI/2,.05),p.car(a+13,l+1.2+c*.74,"red",-Math.PI/2,.05),p.cng(-a-1.5,l+1.2+c*.74,-Math.PI/2,.05),p.cng(a+5+(f.r||0),l+1.2+c*.3,Math.PI/2,.05);{let _=l+2.25+c,b=8.2,w=[-52,-28,-a-6.5,a+9,a+32,58];t.style||w.forEach((v,S)=>{p.cyl("conc",v,0,_,.16,b+.8,.11,9);for(let I of[0,-.7])p.box("steel",v,b+I,_,.07,.07,1.5);if(S%3===1&&(p.cyl("steel",v+.42,b-2.4,_,.3,.95,.3,12),p.box("steel",v+.2,b-1.9,_,.4,.06,.06)),S)for(let[I,R]of[[.07,-.65],[.07,0],[.07,.65],[-.63,-.55],[-.63,.55],[-1.5,.05],[-1.75,0]])p.cable("black",[w[S-1],b+I,_+R],[v,b+I,_+R],.5+Math.abs(R)*.3-I*.15,I<-1?.035:.018)});for(let v=-40;v<40;v+=1.1)g()<.8&&p.bush(v,l+3.3+c+g()*.5,1+g()*1.1);for(let v=0;v<16;v++)p.tree((g()-.5)*90,l+8+c+g()*18,.8+g()*.7)}for(let _ of[l+1.12,l+1.2+c])p.span("conc",-62,62,.05,.17,_,_+.1);if(c>4)for(let _=l+1.7;_<l+.9+c;_+=.95)p.span("mark",-a-5.4,-a-2.6,.05,.066,_,_+.5);if([[-a*.4,.6,"red",1.5],[a*.55,.55,"cloth",-1.6],[-a-4.2,.6,"blue",1.4],[a*.2,2+c,"quilt",1.7],[-a*.9,2.1+c,"white",-1.5]].forEach(([_,b,w,v])=>p.man(_,l+b,w,v,.14)),t.style)for(let _=-59;_<62;_+=5.2)Math.abs(_)>a+2.4&&!(f.r&&_>a&&_<a+f.r+4)&&!(f.l&&_<-a&&_>-a-f.l-4)&&(p.box("trim",_,.14,l+.62,.95,.38,.8),p.tree(_,l+.62,.95+m()*.3,.4));for(let _=-58;_<62;_+=8.5)if(Math.abs(_)>a+9&&p.tree(_,l+4.6+c,.8+g()*.5),Math.abs(_)>5){let b=_+4,w=l+1.9+c;p.cyl("steel",b,0,w,.08,5.6,.05,10),p.box("steel",b,5.55,w-.6,.07,.07,1.3),p.box("lamp",b,5.45,w-1.1,.24,.1,.5),r.push([b,w-1.1])}s.front=p.build(),p=i();{let _=l+3+c;for(let b=-40;b<40;){let w=9+g()*5,v=9+g()*3;y(b+w/2,_+3.5+v/2,w,v,2+Math.floor(g()*4),-1),b+=w+1.4+g()*2}for(let b=-44;b<44;){let w=10+g()*6;y(b+w/2,_+24,w,11,4+Math.floor(g()*4)),b+=w+3}}s.far=p.build(),p=i(),p.span("plot",-a,a,-.25,.02,-l,l),s.plot=p.build(!1),p=i();for(let[_,b,w,v]of[[-a,-l,a,-l],[-a,-l,-a,l],[a,-l,a,l],[-a,l,a,l]]){let S=Math.hypot(w-_,v-b),I=Math.max(2,Math.round(S/2.6));for(let R=0;R<=I;R++)p.box("wood",_+(w-_)*R/I,0,b+(v-b)*R/I,.12,1.25,.12);for(let R of[.45,1.02])p.box("trim",(_+w)/2,R,(b+v)/2,_===w?.05:S,.07,_===w?S:.05)}let M=ho(5);for(let _=0;_<26;_++)p.bush((M()-.5)*(t.pw-1),(M()-.5)*(t.pl-1),.35+M()*.5);if(s.fence=p.build(),t.style)s.yard=om(n,t,e);else{p=i();let _=Math.min(4.2,t.pw*.36),b=a-_-.9;p.span("path",-a,a,.02,.08,-l,l),p.span("trim",-a,-a+.16,0,1.9,-l,l),p.span("trim",a-.16,a,0,1.9,-l,l),p.span("trim",-a,a,0,1.9,-l,-l+.16),p.span("trim",-a,b,0,1.5,l-.16,l),p.span("dark",-a,b,1.5,1.62,l-.2,l+.04),p.span("trim",b+_,a,0,1.5,l-.16,l);for(let w of[b,b+_])p.box("dark",w,0,l-.1,.42,2.5,.42),p.box("lamp",w,2.5,l-.1,.26,.3,.26);for(let w=b+.3;w<b+_-.15;w+=.24)p.box("frame",w,.12,l-.1,.05,1.75,.05);p.span("frame",b+.2,b+_-.2,.3,.38,l-.13,l-.07),p.span("frame",b+.2,b+_-.2,1.6,1.7,l-.13,l-.07);for(let w=-a+.9;w<b-.4;w+=.8)p.bush(w,l-.62,.95,.08);Dc(p,t,e),s.yard=p.build()}return Object.defineProperty(s,"lamps",{value:r,enumerable:!1}),s}function um(n,t,e){let i=Ys(t),s=e.base==="1"?-3.3:-1.1,r={pile:[],y:s},o=new hn(n);for(let{x:a,z:l}of i.P)for(let h of[-.42,.42])o.cyl("slab",a+h,-11.5,l,.27,11.5,.27,10);r.pile=o.build(),r.pile.position.y=s-.3,o=new hn(n);for(let{x:a,z:l}of i.P)o.box("conc",a,s-.7,l,1.7,.75,1.1),o.box("conc",a,s,l,.42,-s,.42);for(let a of i.Z)o.box("slab",0,-.62,a,t.W,.5,.3);for(let a of i.X){let l=i.P.filter(f=>f.x===a).map(f=>f.z),h=Math.min(...l),c=Math.max(...l);c>h&&o.box("slab",a,-.62,(h+c)/2,.3,.5,c-h)}if(e.base==="1"){let a=t.W/2,l=t.D/2;o.span("conc",-a,a,s-.1,s+.12,-l,l),o.span("conc",-a,a,s,0,-l,-l+.25),o.span("conc",-a,-a+.25,s,0,-l,l),o.span("conc",a-.25,a,s,0,-l,l);let h=0;for(let c=-a+2;c<a-1.2;c+=2.7)o.car(c,l-3.2,["silver","blue","red","white"][h++%4],0,s+.12)}return r.base=o.build(),r}function fm(n,t,e){let i=new hn(n),s=tn(t,e),r=e?t.fh:t.gh,o=Ys(t),a=t.W/2,l=t.D/2;if(i.span("slab",-a,a,s-(e?.18:-.02),s+(e?0:.12),-l,l),e<=t.floors){for(let{x:h,z:c}of o.P)i.box("conc",h,s,c,.36,r-.18,.36);for(let h of[-l+.15,l-.15])i.box("slab",0,s+r-.5,h,t.W,.32,.28);for(let h of[-a+.15,a-.15])i.box("slab",h,s+r-.5,0,.28,.32,t.D)}return i.build()}var dm=n=>(t,e)=>[n.x+t,n.back?n.z+e:n.z-e];function pm(n,t,e,i){if(t.style)return sm(n,t,e,i);let s=new hn(n),r=tn(t,i),o=t.fh-.18,a=e.rail||"glass",l=ho(31+i*77);l();for(let d of t.F){let x=dm(d),p=d.back?-1:1,m=t.rooms.filter(I=>I.r===0),g=Ei(t),y=Ms(t),M=y.front,[_,b]=x(0,.1),[w]=x(t.fw,.1);s.wall("wall",_,b,w,b,r,o,M,.2,1,i*5+d.i);for(let I of g){let R=I.w-.5,O=d.x+I.x+I.w/2,H=d.z+p*.62,F=d.z+p*1.2;if(s.box("trim",O,r-.16,H,R+.1,.2,1.24),a==="wall")s.box("wall",O,r+.04,F,R,1,.12);else if(a==="steel"){for(let W=-R/2;W<=R/2+.01;W+=.14)s.box("frame",O+W,r+.04,F,.03,.95,.03);s.box("frame",O,r+.98,F,R,.06,.06)}else s.box("rail",O,r+.06,F,R,.92,.03),s.box("steel",O,r+.98,F,R,.05,.07);for(let W of[-1,1])a==="wall"?s.box("wall",O+W*R/2,r+.04,H,.12,1,1.2):(s.box(a==="steel"?"frame":"rail",O+W*R/2,r+.06,H,.03,.92,1.16),s.box("steel",O+W*R/2,r+.98,H,.05,.05,1.2));if(l()<.75&&s.bush(O-R/2+.5,F-p*.35,.9,r+.04),l()<.45&&s.bush(O+R/2-.5,F-p*.35,1.1,r+.04),s.box("lamp",O,r+o-.06,H,.3,.05,.3),I.t==="living")for(let W of[-1,1])s.box("dark",O+W*(I.w/2-.1),r-.18,d.z+p*.68,.2,t.fh,1.42)}for(let I of m)if(I.x>.1){let R=d.x+I.x;for(let O=-3;O<=3;O++)s.box("wood",R+O*.15,r-.18,d.z+p*.05,.075,t.fh,.12)}s.box("trim",d.x+t.fw/2,r+o-.1,d.z+p*.02,t.fw,.1,.1);let v=m.find(I=>I.t==="master");if(v&&!g.includes(v))for(let I=0;I<5;I++)s.box("wood",d.x+v.x+v.w*.82+I*.16,r,d.z+p*.06,.07,o,.12);for(let[I,R]of[[d.L,0],[d.R,t.fw]])if(I){let O=R?-1:1,H=R?y.R:y.L,F=d.x+R+O*.1,[,W]=x(0,0),[,q]=x(0,t.fd);s.wall("wall",F,W,F,q,r,o,H,.2,1,i*3+d.i),H.forEach((k,D)=>{let B=x(0,(k.a+k.b)/2)[1],z=d.x+R-O*.24;k.b-k.a>.8&&(D+i)%3!==1&&(s.box("white",z,r+.18,B,.32,.56,.82),s.wheel(z-O*.17,r+.46,B-.08,.22,.03),s.box("steel",z,r+.12,B,.3,.05,.7))});{let k=x(0,t.fd*.47)[1];for(let D of[0,.16])s.cyl("white",d.x+R-O*.1,r-.2,k+D,.055,t.fh,.055,8)}for(let k of H)k.b-k.a>.8&&s.box("trim",d.x+R+O*-.22,r+2.36,x(0,(k.a+k.b)/2)[1],.5,.07,k.b-k.a+.5)}let S=t.F.length%2&&d.back&&t.c>1;if(S||t.r===1){let[,I]=x(0,t.fd);S&&s.wall("wall",d.x,I,d.x+t.fw,I,r,o,[])}}let h=t.W/2,c=t.cz-t.st/2,f=t.cz+t.st/2,u=[{a:t.st/2-.6,b:t.st/2+.6,lo:.5,hi:2.4,k:"win"}];for(let d of[-h+.1,h-.1])s.wall("dark",d,c,d,f,r,o,u,.2,1,i);t.r===1&&s.wall("wall",-h,c+.1,h,c+.1,r,o,[.2,.5,.8].map(d=>({a:t.W*d-.6,b:t.W*d+.6,lo:.85,hi:2.2,k:"win"})),.2,1,i),s.span("trim",-h-.06,h+.06,r-.2,r-.02,-t.D/2-.06,-t.D/2+.1),s.span("trim",-h-.06,h+.06,r-.2,r-.02,t.D/2-.1,t.D/2+.06);for(let d of[-h,h])s.box("trim",d,r-.2,0,.14,.18,t.D);return s.build()}function Nc(n,t,e,i,s,r){let o=cy(+s||(t.floors>5?1:0),0,4),a=t.cz,l=t.st,h=1.9*o+3.1,c=-h/2;n.span("tile2",-t.W/2+.1,t.W/2-.1,e,e+.03,a-l/2,a+l/2);for(let u=0;u<o;u++){let d=c+.95+u*1.9;n.span("core",d-.9,d+.9,e,e+i,a-l/2+.05,a-l/2+.2),n.span("core",d-.9,d-.8,e,e+i,a-l/2,a+l*.16),n.span("core",d+.8,d+.9,e,e+i,a-l/2,a+l*.16),n.span("steel",d-.8,d+.8,e,e+Math.min(i,2.1),a+l*.1,a+l*.16),r&&n.box("silver",d,e+.04,a-l*.15,1.4,.1,l*.4)}let f=c+1.9*o+.25;for(let u=0;u<9;u++){let d=Math.min(i,.17*(u+1));n.box("conc",f+.15+u*.27,e,a-l*.27,.27,d,l*.4),.17*(18-u)<i+.2&&n.box("conc",f+.15+u*.27,e,a+l*.17,.27,Math.min(i,.17*(18-u)),l*.4)}}function mm(n,t,e,i){if(t.style)return rm(n,t,e,Nc);let s=new hn(n),r=t.W/2,o=t.D/2,a=t.gh-.18,l=e.ground==="shop";Nc(s,t,.12,a-.12,e.lifts),s.span("tile",-2.6,2.6,.12,.16,t.cz+t.st/2,(t.r===1,o));let h=o;if(l){h=o-5;let f=lo(t),u=(t.W-2.6)/f,d=-r;for(let x=0;x<f;x++)x===Math.floor(f/2)&&(d+=2.6),s.span("wall",d,d+.2,.1,a,h,o-.1),s.span("wall",d+u-.2,d+u,.1,a,h,o-.1),s.span("shop",d+.2,d+u-.2,.1,a-.8,o-.5,o-.45),s.span(["sign","blue","red","wood"][x%4],d+.1,d+u-.1,a-.8,a-.15,o-.2,o+.1),s.span("frame",d+u/2-.04,d+u/2+.04,.1,a-.8,o-.52,o-.38),s.span("tile",d,d+u,.1,.14,h,o),d+=u;s.span("wall",-r,r,.1,a,h-.1,h+.1)}let c=["silver","blue","white","red"];co(t,e).forEach((f,u)=>{for(let d of[-1.17,1.17])s.span("mark",f.x+d-.04,f.x+d+.04,.12,.14,f.z-2.3,f.z+2.3);u%5!==3&&s.car(f.x,f.z,c[u%4],f.back?Math.PI:0,.12)}),s.span("dark",-2.6,2.6,a-.55,a-.3,h-.2,o+1.5);for(let f of[-2.4,2.4])s.box("wood",f,.1,o+1.3,.2,a-.6,.2);return l||s.box("wood",r-1.1,.12,o+.1-1.1,0,0,0),s.box("wall",-t.pw/2+1.1,.08,t.pl/2-1.7-t.bz,1.5,2.3,1.5),s.box("dark",-t.pw/2+1.1,2.38,t.pl/2-1.7-t.bz,1.8,.12,1.8),s.box("glass",-t.pw/2+1.86,1.05,t.pl/2-1.7-t.bz,.05,.8,.9),s.box("steel",r-1.6,.12,-o-.1+1.2,0,0,0),s.build()}function gm(n,t,e){let i=new hn(n),s=t.W/2,r=t.D/2,o=0,a=e.roof||"garden",l=t.cz+t.st/2,h=t.cz-t.st/2;if(t.style){am(n,t,e,i);let u=ho(17);for(let d of Xs(t,e.roof).cells)cm(i,d,u);return i.build()}for(let u of[-r+.08,r-.08])i.box("wall",0,o,u,t.W,1,.16);for(let u of[-s+.08,s-.08])i.box("wall",u,o,0,.16,1,t.D);for(let u of[-r+.08,r-.08])i.box("trim",0,o+1,u,t.W+.1,.08,.28);for(let u of[-s+.08,s-.08])i.box("trim",u,o+1,0,.28,.08,t.D+.1);i.span("tile",-s+.16,s-.16,0,.03,-r+.16,r-.16);let c=Math.min(6.4,t.W*.55);i.box("wall",0,0,t.cz,c,2.7,t.st-.3),i.box("dark",0,2.7,t.cz,c+.4,.16,t.st+.1),i.box("frame",-c*.25,0,l-.14,.95,2.1,.06),i.cyl("black",c*.22,2.86,t.cz,.75,1.5,.75,14),i.cyl("black",-c*.2,2.86,t.cz,.75,1.5,.75,14);let f=ho(17);for(let u of Xs(t,e.roof).cells)cm(i,u,f);return i.build()}function cm(n,t,e){let{x:i,z:s,w:r,d:o}=t,a=u=>i+u*r,l=u=>s+u*o,h=u=>n.box(u,i,.03,s,r,.06,o),c=(u,d,x=2.5)=>{for(let p of[-1,1])for(let m of[-1,1])n.box("wood",i+p*(u/2-.1),0,s+m*(d/2-.1),.16,x,.16);for(let p=-u/2;p<=u/2+.01;p+=.42)n.box("wood",i+p,x,s,.1,.16,d+.4)},f=(u,d,x,p)=>{n.box("sofa",u,.09,d,x,.42,.75),n.box("sofa",u,.5,d+p*.3,x,.4,.18)};if(t.k==="garden"){h("lawn");for(let u=-r/2+.45;u<r/2-.2;u+=.85)n.box("wood2",i+u,0,s+o/2-.22,.75,.42,.45),n.bush(i+u,s+o/2-.22,.8+e()*.5,.4);for(let u=-o/2+.5;u<o/2-.7;u+=.85)n.box("wood2",i-r/2+.22,0,s+u,.45,.42,.75),n.bush(i-r/2+.22,s+u,.8+e()*.6,.4);n.tree(a(-.12),l(-.18),.6,.08),r>4&&n.tree(a(.28),l(.12),.5,.08),o>5&&n.tree(a(.05),l(.28),.45,.08),n.span("tile",a(.1),a(.5),.09,.11,l(-.5),l(-.5)+.9),n.box("wood",a(.3),.09,l(-.32),1.5,.42,.42)}if(t.k==="pool"&&em(n,t),t.k==="hall"){let u=r-.2,d=o-.2,x=3;h("tile");for(let[p,m,g,y]of[[-u/2,d/2,u/2,d/2],[-u/2,-d/2,u/2,-d/2],[-u/2,-d/2,-u/2,d/2],[u/2,-d/2,u/2,d/2]]){let M=Math.hypot(g-p,y-m);n.wall("wall",i+p,s+m,i+g,s+y,0,x,[{a:.35,b:M-.35,lo:.1,hi:2.6,k:"win"}],.18,1,1)}n.box("dark",i,x,s,r+.3,.18,o+.3)}if(t.k==="seat"&&(h("wood2"),c(r-.3,o-.3),f(i,s-o/2+.75,Math.min(r-1,3),-1),o>3&&f(i,s+o/2-.75,Math.min(r-1,3),1),n.box("wood",i,.09,s,Math.min(1.1,r*.4),.36,.6),n.M.led&&(n.box("led",i,.45,s,Math.min(.6,r*.22),.05,.1),n.box("led",i,2.46,s,r-.8,.03,.05))),t.k==="bbq"){h("tile");let u=Math.min(r-.5,3.2);if(n.box("dark",i,.09,s-o/2+.5,u,.85,.7),n.box("steel",i,.94,s-o/2+.5,u+.08,.06,.76),n.box("black",i-u*.22,1,s-o/2+.5,.9,.1,.55),n.box("lamp",i-u*.22,1.1,s-o/2+.5,.7,.03,.4),o>2.6){n.cyl("wood2",i,.09,s+o*.16,.1,.7,.1,8),n.cyl("wood",i,.78,s+o*.16,.65,.06,.65,18);for(let d=0;d<4;d++)n.cyl("sofa",i+Math.cos(d*1.571+.7)*1.05,.09,s+o*.16+Math.sin(d*1.571+.7)*Math.min(1.05,o*.3),.22,.45,.22,10)}}if(t.k==="gym"&&nm(n,t),t.k==="play"){h("rug"),n.box("blue",a(-.2),.09,s,1,1.25,1);for(let u of[-1,1])for(let d of[-1,1])n.box("crane",a(-.2)+u*.5,.09,s+d*.5,.1,2.2,.1);n.box("red",a(-.2),2.25,s,1.3,.12,1.3);for(let u=0;u<6;u++)n.box("crane",a(-.2)+.6+u*.28,1.15-u*.19,s,.32,.07,.6);if(r>3.6){let u=a(.3);for(let d of[-.9,.9])n.box("red",u,.09,s+d,.09,2.1,.09);n.box("red",u,2.1,s,.09,.09,1.9);for(let d of[-.35,.35]){for(let x of[-.16,.16])n.box("steel",u,.6,s+d+x,.02,1.5,.02);n.box("wood2",u,.55,s+d,.28,.05,.4)}}}if(t.k==="pray"){h("tile3"),c(r-.2,o-.2,2.6),n.box("white",i,2.78,s,r,.06,o);for(let u=-r/2+.6;u<r/2-.35;u+=.85)for(let d=-o/2+.8;d<o/2-.5;d+=1.4)n.box("sign",i+u,.09,s+d,.68,.02,1.15);n.box("wall",i,.09,s-o/2+.1,r-.4,2.2,.1)}if(t.k==="wash"){for(let d of[-1,1])n.box("steel",i+d*(r/2-.25),.03,s,.08,1.9,.08),n.box("steel",i+d*(r/2-.25),1.85,s,.06,.06,Math.min(o-.4,2.2));let u=["white","blue","cloth","red","quilt"];for(let d of[-.8,0,.8])if(Math.abs(d)<o/2-.3){n.box("steel",i,1.88,s+d,r-.5,.015,.015);for(let x=-r/2+.8,p=0;x<r/2-.7;x+=.95,p++)e()<.75&&n.box(u[Math.floor(e()*5)],i+x,1.88-.8,s+d,.7,.8,.03)}}if(t.k==="solar")for(let u=-o/2+.8;u<o/2-.4;u+=1.7)for(let d=-r/2+.95;d<r/2-.7;d+=1.8)n.box("solar",i+d,.75,s+u,1.65,.06,1.05),n.box("steel",i+d,.03,s+u,.08,.72,.08)}function Fc(n,t,e,i,s,r){let o=new hn(n),a=dm(e),l=t.rooms,h={bath:"tile2",kitchen:"tile2",foyer:"tile",corr:"tile",dining:"tile",living:t.style?"tile":"tile3",master:"tile3",bed:"tile3",store:"tile",pray:"rug"},c=(f,u,d,x,p,m,g)=>{let[y,M]=a(u,d);o.box(f,y,i+m,M,x,g,p)};for(let f of l)c(h[f.t],f.x+f.w/2,f.y+f.h/2,f.w,f.h,0,.04);for(let f of qs(t,e).lines){let u=f.out?.2:.11,d=f.ax==="u"?a(f.a,f.at):a(f.at,f.a),x=f.ax==="u"?a(f.b,f.at):a(f.at,f.b),p=f.holes.map(m=>({...m,a:m.a-f.a,b:m.b-f.a,hi:r?m.hi:m.k==="gap"?9:m.hi,k:r&&m.bal?"gap":m.k}));if(o.wall("part",...d,...x,i,s,p,u),!r)o.wall("cap",...d,...x,i+s,.035,p.filter(m=>m.k==="gap").map(m=>({...m,hi:1})),u+.01);else for(let m of f.holes){let g=(y,M,_,b,w,v,S=0)=>{let I=f.ax==="u"?(M+_)/2:f.at+S,R=f.ax==="u"?f.at+S:(M+_)/2;c(y,I,R,f.ax==="u"?_-M:v,f.ax==="u"?v:_-M,b,w-b)};if(m.d){if(g("wood",m.a-.03,m.a+.04,.04,m.hi,u+.05),g("wood",m.b-.04,m.b+.03,.04,m.hi,u+.05),g("wood",m.a,m.b,m.hi-.05,m.hi+.02,u+.05),m.d.k==="main")g("wood",m.a+.04,m.b-.04,.04,m.hi-.05,.05),g("steel",m.b-.16,m.b-.1,1,1.16,.16);else if(m.d.k==="door"){let y=m.d.r,M=m.b-m.a-.08,_=f.ax==="u"?y.y+y.h/2:y.x+y.w/2,b=Math.sign(_-f.at),w=f.ax==="u"?[m.a+.05,f.at+b*(M/2+.06),.045,M]:[f.at+b*(M/2+.06),m.a+.05,M,.045];c("wood2",...w,.04,2.03);let v=f.ax==="u"?[m.a+.05,f.at+b*(M-.02),.12,.1]:[f.at+b*(M-.02),m.a+.05,.1,.12];c("steel",...v,1,.04)}}else if(m.bal){let y=(m.a+m.b)/2;g("pane",m.a,y,.06,m.hi,.03,.03);for(let M of[m.a,y-.05,m.b-.05])g("frame",M,M+.05,.04,m.hi,.1);g("frame",m.a,m.b,m.hi-.06,m.hi,.1)}}}for(let f of l)Uc(c,f,t.style);if(r){c("white",t.fw/2,t.fd/2,t.fw,t.fd,s-.03,.04);for(let f of l)hy(c,f,t,o,a,i)}for(let f of Ei(t)){c("tile",f.x+f.w/2,-.62,f.w-.5,1.24,-.12,.14),c("rail",f.x+f.w/2,-1.2,f.w-.5,.04,.02,.9),c("steel",f.x+f.w/2,-1.2,f.w-.5,.07,.92,.05);let[u,d]=a(f.x+.7,-.9);o.bush(u,d,1,i);let[x,p]=a(f.x+f.w-.7,-.9);if(o.bush(x,p,.8,i),f.w>3.4){let m=f.x+f.w/2;c("wood",m,-.65,.46,.46,.42,.03),c("frame",m,-.65,.05,.05,.02,.4),c("white",m,-.62,.08,.08,.45,.09);for(let g of[-1,1]){let y=m+g*.68;c("wood2",y,-.65,.5,.5,.36,.05),c("cloth",y,-.65,.44,.44,.4,.07),c("wood2",y+g*.24,-.65,.04,.5,.4,.45);for(let M of[-1,1])for(let _ of[-1,1])c("wood2",y+M*.21,-.65+_*.21,.04,.04,.02,.36)}}}return o.build()}function hy(n,t,e,i,s,r){let o=t.x+t.w/2,a=t.y+t.h/2,l=2.87,h=Ei(e).includes(t),c=e.style;if(c?lm(n,t,l,i,s,r):n("lamp",o+(/bed|living|dining|master/.test(t.t)?Math.min(1,t.w*.28):0),a,.34,.34,l-.05,.05),!c&&/bed|living|dining|master/.test(t.t)&&(n("white",o,a,.05,.05,l-.32,.32),n("white",o,a,.2,.2,l-.4,.1),n("wood2",o,a,1.3,.12,l-.36,.02),n("wood2",o,a,.12,1.3,l-.36,.02),n("lamp",o-Math.min(1,t.w*.28),a,.34,.34,l-.05,.05)),t.r===0){let f=Math.min(t.w-1.05,t.w*(c==="glass"?.82:c==="green"?.74:h?.62:.5));for(let u of[-1,1])for(let d=0;d<7;d++)n("bed",o+u*(f/2-.02+d*.062),.17+d%2*.035,.075,.075,.07,2.44);n("wood",o,.17,f+.75,.05,2.52,.05),/bed|master/.test(t.t)&&n("white",t.x+t.w-.8,.24,.85,.22,2.45,.27)}if(/bed|master/.test(t.t)&&!c)for(let f of[-.42,.42])n("wood",o+f,t.y+t.h-.08,.5,.03,1.5,.62),n(f<0?"leaf2":"rug",o+f,t.y+t.h-.1,.42,.03,1.54,.54);if(t.t==="living"){let f=t.x+(c?t.w*.3:1.3);n("wood",f,t.y+t.h-.08,1.3,.03,1.45,.75),n("quilt",f,t.y+t.h-.1,1.2,.03,1.5,.65),n("leaf",t.x+t.w-.4,.75,.35,.35,.4,.9),n("white",t.x+t.w-.4,.75,.36,.36,.04,.38)}t.t==="kitchen"&&(n("wood2",o,t.y+t.h-.26,t.w-.3,.36,1.62,.66),n("steel",t.x+t.w*.4,t.y+t.h-.3,.62,.46,1.5,.12)),t.t==="bath"&&(n("pane",t.x+t.w-.09,t.y+t.h*.45,.03,.5,1.15,.75),n("steel",o,t.y+.12,.22,.22,2.05,.03)),t.t==="dining"&&!c&&(n("frame",t.x+t.w*.55,a,.02,.02,2.1,.7),n("lamp",t.x+t.w*.55,a,.5,.3,1.95,.16))}function Uc(n,t,e){let{x:i,y:s,w:r,h:o,t:a}=t,l=d=>i+d,h=d=>s+d,c=.16,f=(d,x,p,m,g,y="wood",M=.05)=>{for(let _ of[-1,1])for(let b of[-1,1])n(y,d+_*(p/2-M),x+b*(m/2-M),M,M,.04,g)},u=(d,x,p,m,g,y)=>{let M=(w,v,S,I,R,O,H)=>y?n(w,d+S*g,x+v,R,I,O,H):n(w,d+v,x+S*g,I,R,O,H),_=p>1.9?3:p>1.3?2:1,b=p-.36;M("sofa",0,0,p,m,.14,.2),M("sofa",0,m/2-.1,p,.2,.14,.66);for(let w of[-1,1])M("sofa",w*(p/2-.09),0,.18,m,.14,.46);for(let w=0;w<_;w++){let v=(w+.5)/_*b-b/2;M("sofa",v,-.06,b/_-.02,m-.3,.33,.15),M("sofa",v,m/2-.26,b/_-.03,.17,.46,.38)}for(let w of[-1,1])for(let v of[-1,1])M("wood",w*(p/2-.1),v*(m/2-.1),.05,.05,.04,.11);_>1&&(M("cloth",-b/2+.22,m/2-.42,.4,.13,.5,.36),M("quilt",b/2-.22,m/2-.42,.38,.13,.5,.34))};if(a==="bed"||a==="master"){let d=Math.min(a==="master"?1.8:1.5,r-.7),x=Math.min(2.05,o-.7),p=l(r/2),m=h(o-c-x/2),g=h(o-c+.02);n("wood",p,m,d+.08,x,.12,.16),f(p,m,d,x,.1),n("bed",p,m,d,x-.05,.27,.22),n("quilt",p,m-x*.16,d+.09,x*.64,.33,.2),n("bed",p,m+x*.13,d+.1,.26,.45,.1);for(let y of[-.25,.25])n("bed",p+y*d,m+x/2-.3,d*.43,.4,.5,.15),n("cloth",p+y*d*.8,m+x/2-.5,.36,.14,.52,.3);for(let y=0;y<5;y++)n("sofa",p+(y-2)*(d+.3)/5,g,(d+.3)/5-.01,.1,.3,.82);for(let y of[-1,1])if(d+1.2<r){let M=p+y*(d/2+.32);n("wood",M,h(o-c-.25),.42,.4,.16,.34),n("steel",M,h(o-c-.46),.12,.02,.32,.02),f(M,h(o-c-.25),.42,.4,.14),n("steel",M,h(o-c-.25),.03,.03,.5,.2),n("lamp",M,h(o-c-.25),.2,.2,.7,.2)}if(o>3.2&&r>2.7){let y=Math.min(1.7,o*.42),M=h(o*.28),_=y>1.3?3:2;n("wood2",l(r-c-.3),M,.55,y,.04,2.1);for(let b=0;b<_;b++){let w=M-y/2+(b+.5)*y/_;n("wood2",l(r-c-.585),w,.02,y/_-.015,.1,1.98),n("steel",l(r-c-.605),w+(b%2?-1:1)*(y/_/2-.06),.02,.02,.9,.34)}}r>3&&n("rug",p,m-x*.42,d+.9,1.1,.04,.015)}if(a==="living"){let d=Math.min(2.3,r-1.75),x=.3+d/2,p=Math.min(1.8,o*.5);n("rug",l(r/2),h(o*.5),Math.min(3,r-.8),Math.min(2.2,o-.7),.04,.015),u(l(x),h(o-.6),d,.88,1),u(l(.62),h(o*.4),.86,.84,-1,1);{let m=l(r/2+.1),g=h(o*.46);n("wood",m,g,1.05,.6,.36,.045),n("wood2",m,g,.85,.42,.14,.03),f(m,g,1.05,.6,.34,"frame",.04),n("white",m-.2,g,.26,.2,.405,.03),n("counter",m-.2,g,.22,.16,.435,.025),n("leaf2",m+.28,g,.16,.16,.4,.2)}n("wood",l(r-.3),h(o*.42),.38,p,.16,.3),n("white",l(r-.3),h(o*.42),.4,p+.02,.46,.02),f(l(r-.3),h(o*.42),.36,p,.14),n("black",l(r-.16),h(o*.42),.04,Math.min(1.4,o*.4),.78,.78),n(e?"marbleD":"wood2",l(r-.135),h(o*.42),.02,p+.3,.16,e?2.4:2.1)}if(a==="dining"){let d=Math.min(1.8,Math.max(1.2,r*.3)),x=Math.min(.95,o-1.3),p=l(Math.max(d/2+.5,r*.55)),m=h(o/2);n("wood",p,m,d,x,.73,.04),n("frame",p,m,d-.3,.06,.66,.07),f(p,m,d-.1,x-.1,.7,"frame",.05);for(let g of[-1,1])for(let y=0;y<2+(d>1.5);y++){let M=2+(d>1.5),_=p+(y-(M-1)/2)*d/M,b=m+g*(x/2+.2);n("cloth",_,b,.43,.42,.43,.07),n("cloth",_,b+g*.2,.42,.06,.52,.42),f(_,b,.42,.4,.42,"frame",.03)}if(r>4.5){n("silver",l(.45),h(.45),.66,.66,.06,1.72),n("frame",l(.45),h(.79),.66,.012,1.12,.015);for(let g of[.7,1.25])n("steel",l(.2),h(.8),.025,.03,g,.3)}n("white",p,m,.16,.16,.77,.13),n("leaf2",p,m,.22,.22,.88,.24)}if(a==="kitchen"){n("white",l(r/2),h(o-.34),r-.24,.58,.12,.76);{let d=Math.max(2,Math.round((r-.24)/.5));for(let x=0;x<d;x++){let p=l(.12+(x+.5)*(r-.24)/d);n("frame",p+(r-.24)/d/2,h(o-.635),.008,.012,.14,.72),n("steel",p,h(o-.645),.18,.015,.8,.015)}}n("counter",l(r/2),h(o-.35),r-.22,.62,.88,.05),n("white",l(r-.36),h(o*.45),.58,o*.55,.04,.84),n("counter",l(r-.37),h(o*.45),.62,o*.55,.88,.05),n("black",l(r*.4),h(o-.34),.6,.42,.93,.04),n("steel",l(r-.37),h(o*.4),.42,.55,.91,.03),o>2.6&&n("silver",l(.42),h(o*.3),.62,.62,.04,1.42)}if(a==="bath"&&(n("white",l(r*.5),h(o-.42),.38,.55,.04,.4),n("white",l(r*.5),h(o-.2),.42,.18,.04,.78),n("white",l(r-.32),h(o*.45),.4,.5,.7,.14),n("counter",l(r-.32),h(o*.45),.3,.3,.04,.66),n("pane",l(r/2),h(Math.min(o*.3,1)),r-.2,.04,.04,1.4),n("tile",l(r/2),h(Math.min(o*.15,.5)),r-.24,Math.min(o*.28,.9),.04,.03)),a==="foyer"&&(n("wood",l(r-.28),h(o*.45),.3,Math.min(1.1,o*.35),.04,.85),n("rug",l(r*.42),h(o-.6),Math.min(.8,r-.4),.5,.04,.015)),a==="store")for(let d of[.2,.75,1.3])n("wood2",l(r/2),h(o-.3),r-.3,.4,d,.05);a==="pray"&&n("sofa",l(r/2),h(o/2),.7,1.15,.04,.02)}function xm(n,t){let e=new hn(n);for(let[i,s]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])e.box("crane",i,0,s,.12,t,.12);for(let i=0;i<t;i+=1.6)for(let s of[-.5,.5])e.box("crane",0,i,s,1,.07,.07),e.box("crane",s,i,0,.07,.07,1);return e.box("crane",5.5,t,0,17,.5,.5),e.box("conc",-3,t-.9,0,1.6,1.3,1.1),e.box("crane",0,t,0,1.1,2.6,1.1),e.box("black",10.5,t-7,0,.04,7,.04),e.box("conc",10.5,t-7.6,0,1.1,.6,1.1),e.build()}function _m(n,t,e,i){let[s,...r]=t.split(";"),[o,a]=s.split(",").map(Number),l=Math.sqrt(e/(o*a)),h=new hn(n);for(let c of r){let[f,u,d,x]=c.split(",").map(Number),p=(f+d/2-o/2)*l,m=(u+x/2-a/2)*l;h.box("part",p,0,m,d*l,i,x*l),h.box("cap",p,i,m,d*l+.01,.04,x*l+.01)}return{g:h.build(),w:o*l,h:a*l}}var as=1190,di=842,ws=940,Ss=n=>String(n??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ge=n=>Math.round(n*10)/10,un=n=>{let t=Math.round(n/Yn*12);return`${Math.floor(t/12)}'-${t%12}"`},yt={ink:"#16211c",wall:"#22302a",thin:"#5d6b64",dim:"#8a3b12",fur:"#7d8a83",glass:"#2b7a9b",green:"#005f2e",grid:"#b0482f"},Ri=class{constructor(){this.o=[]}fit(t,e,i,s,r=70,o=70,a=ws-140,l=di-150){let h=Math.min(a/(i-t),l/(s-e));return this.k=h,this.ox=r+(a-h*(i-t))/2-t*h,this.oy=o+(l-h*(s-e))/2-e*h,this}x(t){return ge(this.ox+t*this.k)}y(t){return ge(this.oy+t*this.k)}raw(t){return this.o.push(t),this}rect(t,e,i,s,r=""){let o=this.x(Math.min(t,i)),a=this.y(Math.min(e,s));return this.raw(`<rect x="${o}" y="${a}" width="${ge(Math.abs(i-t)*this.k)}" height="${ge(Math.abs(s-e)*this.k)}" ${r}/>`)}line(t,e,i,s,r=`stroke="${yt.thin}"`){return this.raw(`<path d="M${this.x(t)} ${this.y(e)}L${this.x(i)} ${this.y(s)}" ${r}/>`)}circ(t,e,i,s){return this.raw(`<circle cx="${this.x(t)}" cy="${this.y(e)}" r="${i}" ${s}/>`)}text(t,e,i,s=14,r="",o=0,a=0){return this.raw(`<text x="${ge(this.x(t)+o)}" y="${ge(this.y(e)+a)}" font-size="${s}" ${r}>${Ss(i)}</text>`)}dim(t,e,i,s,r,o=13,a){let l=Math.abs(i-t)<1e-6,h=this.x(t)+(l?r:0),c=this.y(e)+(l?0:r),f=this.x(i)+(l?r:0),u=this.y(s)+(l?0:r),d=Math.hypot(f-h,u-c);if(d<8)return this;let x=`stroke="${yt.dim}" stroke-width=".8"`,p=a||un(Math.hypot(i-t,s-e)),m=(h+f)/2,g=(c+u)/2,y=d<p.length*o*.5?Math.max(9,d/(p.length*.52)):o;return this.raw(`<path d="M${ge(h)} ${ge(c)}L${ge(f)} ${ge(u)}${l?`M${this.x(t)+Math.sign(r)*5} ${c}H${ge(h+Math.sign(r)*5)}M${this.x(t)+Math.sign(r)*5} ${u}H${ge(h+Math.sign(r)*5)}`:`M${h} ${this.y(e)+Math.sign(r)*5}V${ge(c+Math.sign(r)*5)}M${f} ${this.y(e)+Math.sign(r)*5}V${ge(c+Math.sign(r)*5)}`}M${ge(h-4)} ${ge(c+4)}l8 -8M${ge(f-4)} ${ge(u+4)}l8 -8" ${x} fill="none"/>`),this.raw(`<text x="${ge(m)}" y="${ge(g-5)}" font-size="${ge(y)}" fill="${yt.dim}" paint-order="stroke" stroke="#fff" stroke-width="3" ${l?`transform="rotate(-90 ${ge(m)} ${ge(g)})"`:""}>${p}</text>`)}end(){return this.o.join("")}},vm=n=>({bed:"#fff",quilt:"#dfe9ee",sofa:"#dbe7e2",cloth:"#efe7d8",rug:"none",white:"#fff",counter:"#e3e7e5",wood:"#efe4d6",wood2:"#f3eadf",steel:"#e8ecec",silver:"#eef0f0",black:"#c9cfcc",leaf2:"#d5e6cd",lamp:"none",pane:"none",tile:"none"})[n]||"#fff";function Uu(n,t="bn"){let e=t==="en",i=(T,G)=>e?G:T,s=ao(n),r=i(n.nameBn,n.nameEn||n.nameBn)||i("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),o=i(n.areaBn,n.areaEn||n.areaBn)||"",a=Ei(s),l=Ys(s),h=co(s,n),c=T=>i(...oo[T.t]),f=s.W/2,u=s.D/2,d='text-anchor="middle" font-weight="600"',x='text-anchor="middle"',p=T=>e?String(T):String(T).replace(/\d/g,G=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF"[G]),m=`fill="${yt.thin}" text-anchor="middle"`,g=T=>(G,et)=>[T.x+G,T.back?T.z+et:T.z-et],y=`stroke="${yt.ink}" stroke-width="1" fill="none"`,M=n.ground==="shop",_=Math.min(4,+n.lifts||(s.floors>5?1:0)),b={},w=(T,G)=>{let et=s.rooms.filter(j=>j.t===T.t);return c(T)+(et.length>1?" "+p(et.indexOf(T)+1):"")};function v(T,G,et={}){let j=g(G),V=(E,A,N,Q,K)=>{let[rt,ft]=j(E,A),[it,nt]=j(E+N,A+Q);return T.rect(rt,ft,it,nt,K)},ht=E=>E.out?.25:.127;if(et.furn){let E=(A,N,Q,K,rt,ft,it)=>{ft>1.2||K<.06||rt<.06||A==="rug"||V(N-K/2,Q-rt/2,K,rt,`fill="${vm(A)}" stroke="${yt.fur}" stroke-width=".7"`)};for(let A of s.rooms)Uc(E,A)}for(let E of a)V(E.x+.25,-1.25,E.w-.5,1.25,`fill="#f4f7f5" stroke="${yt.ink}" stroke-width="1"`),V(E.x+.33,-1.17,E.w-.66,1.17,`fill="none" stroke="${yt.thin}" stroke-width=".6"`);let{lines:ct,doors:ut}=qs(s,G);for(let E of ct){let A=ht(E),N=(K,rt)=>{rt-K>.01&&(E.ax==="u"?V(K,E.at-A/2,rt-K,A,`fill="${et.light?"#9aa6a0":yt.wall}"`):V(E.at-A/2,K,A,rt-K,`fill="${et.light?"#9aa6a0":yt.wall}"`))},Q=E.a-(E.ax==="u",0);for(let K of[...E.holes].sort((rt,ft)=>rt.a-ft.a))if(N(Q,K.a),Q=K.b,K.k==="win")for(let rt of[-A/2,0,A/2]){let[ft,it]=E.ax==="u"?j(K.a,E.at+rt):j(E.at+rt,K.a),[nt,gt]=E.ax==="u"?j(K.b,E.at+rt):j(E.at+rt,K.b);T.line(ft,it,nt,gt,`stroke="${yt.glass}" stroke-width="1"`)}N(Q,E.b)}for(let E of ut){if(E.k==="open")continue;let A=E.b-E.a,N=E.r,Q=E.ax==="u"?N.y+N.h/2:N.x+N.w/2,K=Math.sign(Q-E.at)||1,rt=E.ax==="u"?j(E.a,E.at):j(E.at,E.a),ft=E.ax==="u"?j(E.a,E.at+K*A):j(E.at+K*A,E.a),it=E.ax==="u"?j(E.b,E.at):j(E.at,E.b),nt=(ft[0]-rt[0])*(it[1]-rt[1])-(ft[1]-rt[1])*(it[0]-rt[0])>0?1:0;T.raw(`<path d="M${T.x(rt[0])} ${T.y(rt[1])}L${T.x(ft[0])} ${T.y(ft[1])}A${ge(A*T.k)} ${ge(A*T.k)} 0 0 ${nt} ${T.x(it[0])} ${T.y(it[1])}" fill="none" stroke="${yt.ink}" stroke-width="1"/>`)}if(et.names)for(let E of s.rooms){let[A,N]=j(E.x+E.w/2,E.y+E.h/2),Q=E.w*T.k,K=E.h*T.k,rt=et.names===2?w(E):c(E),ft=Math.max(8.5,Math.min(et.names===2?17:13,Q/(rt.length*.52+1),K/3)),it=`${un(E.w-.13)} x ${un(E.h-.13)}`,nt=K>ft*2.6&&Q>34,gt='paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"';Q<16||(T.text(A,N,rt,ge(ft),`${d} ${gt}`,0,nt?-1:ft*.35),nt&&Q>58&&T.text(A,N,it,ge(Math.max(8,Math.min(ft*.86,Q/9.2))),`${x} fill="${yt.dim}" ${gt}`,0,ft*1.02))}return{P:j,lines:ct,doors:ut,q:V}}function S(T,G=1){let et=_,j=s.cz,V=s.st,ht=1.9*et+3.1,ct=-ht/2;T.rect(-f,j-V/2,f,j+V/2,'fill="#f6f8f6" stroke="none"');for(let E=0;E<et;E++){let A=ct+.95+E*1.9;T.rect(A-.9,j-V/2,A+.9,j+V*.16,`fill="#fff" stroke="${yt.wall}" stroke-width="3"`),T.line(A-.8,j-V/2+.1,A+.8,j+V*.1),T.line(A+.8,j-V/2+.1,A-.8,j+V*.1),T.text(A,j-V*.15,i("\u09B2\u09BF\u09AB\u099F","Lift"),11,`${d} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,4)}let ut=ct+1.9*et+.15;T.rect(ut,j-V*.47,ut+2.6,j+V*.37,`fill="#fff" stroke="${yt.wall}" stroke-width="1.5"`);for(let E=1;E<10;E++)T.line(ut+E*.26,j-V*.47,ut+E*.26,j+V*.37);T.line(ut,j-V*.05,ut+2.6,j-V*.05,`stroke="${yt.ink}" stroke-width="2"`),G&&T.text(ut+1.3,j,i("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Stairs"),11,`${d} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,13);for(let E of[-1,1])T.rect(E*f-.125,j-V/2,E*f+.125,j+V/2,`fill="${yt.wall}"`),T.rect(E*f-.13,j-.6,E*f+.13,j+.6,`fill="#fff" stroke="${yt.glass}"`);s.r===1&&T.rect(-f,j-V/2-.125,f,j-V/2+.125,`fill="${yt.wall}"`)}let I=(T,G=.36,et=`fill="${yt.ink}"`)=>{for(let j of l.P)T.rect(j.x-G/2,j.z-G/2,j.x+G/2,j.z+G/2,et)},R={s:180,n:0,e:90,w:270,se:135,sw:225}[n.face],O=(T,G)=>R===void 0?"":`<g transform="translate(${T} ${G}) rotate(${(180-R+360)%360})"><circle r="21" fill="#fff" stroke="${yt.ink}"/><path d="M0 -19L7 11L0 6L-7 11Z" fill="${yt.ink}"/></g><text x="${T}" y="${G+40}" font-size="13" ${x}>${i("\u0989\u09A4\u09CD\u09A4\u09B0","North")} </text>`,H=T=>{let G=T.k*Yn*10,et=70,j=di-34;return`<path d="M${et} ${j}h${ge(G)}m0 -5v10M${et} ${j-5}v10M${ge(et+G/2)} ${j-3}v6" stroke="${yt.ink}" fill="none"/><text x="${ge(et+G+10)}" y="${j+5}" font-size="13">${i("\u09E7\u09E6 \u09AB\u09C1\u099F","10 ft")}</text>`},F=[],W=(T,G,et,j,V=[],ht={})=>{let ct=214,ut=0,E=V.filter(Boolean).map(A=>{if(typeof A=="string"){ut&&(ct+=12),ut=0;let N=[],Q="";for(let rt of A.split(" "))(Q+rt).length>30&&(N.push(Q.trim()),Q=""),Q+=rt+" ";N.push(Q.trim());let K=N.map(rt=>`<text x="962" y="${ct+=19}" font-size="13.5" fill="#33413a">${Ss(rt)}</text>`).join("");return ct+=8,K}return ut=1,ct+=23,`<text x="962" y="${ct}" font-size="14">${Ss(A[0])}</text><text x="1166" y="${ct}" font-size="14" font-weight="600" text-anchor="end">${Ss(A[1])}</text><path d="M962 ${ct+6}H1166" stroke="#d5ddd8"/>`}).join("");F.push({id:T,no:G,title:et,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${as} ${di}" font-family="Anek,sans-serif" fill="${yt.ink}" role="img" aria-label="${Ss(et+", "+r)}"><rect width="${as}" height="${di}" fill="#fff"/><path d="M14 14H${as-14}V${di-14}H14ZM${ws} 14V${di-14}" fill="none" stroke="${yt.ink}" stroke-width="1.6"/><g>${j.end()}</g>${ht.noBar?"":H(j)}${ht.north?O(ws-48,52):""}<rect x="${ws}" y="14" width="${as-ws-14}" height="74" fill="${yt.green}"/><text x="962" y="46" font-size="20" font-weight="600" fill="#fff">VPD Properties</text><text x="962" y="70" font-size="14" fill="#dcefdf">&amp; Development</text><text x="962" y="118" font-size="${Math.min(23,340/r.length)}" font-weight="600">${Ss(r)}</text><text x="962" y="140" font-size="14.5" fill="#33413a">${Ss(o)}</text><path d="M${ws} 154H${as-14}M${ws} 206H${as-14}M${ws} ${di-118}H${as-14}M${ws} ${di-62}H${as-14}" stroke="${yt.ink}"/><text x="962" y="187" font-size="${Math.min(20,330/et.length)}" font-weight="600">${Ss(et)}</text>${E}${[i("\u09A7\u09BE\u09B0\u09A3\u09BE \u09A8\u0995\u09B6\u09BE, \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09AF\u09BC\u0964","Concept drawing, not for"),i("\u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u09AE\u09BE\u09AA, \u09B0\u09A1 \u0993 \u09AD\u09BF\u09A4 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8","construction. A licensed engineer"),i("\u09A8\u09BF\u09AC\u09A8\u09CD\u09A7\u09BF\u09A4 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u0993 \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF\u0964","and architect set the final design.")].map((A,N)=>`<text x="962" y="${di-97+N*16}" font-size="12.5" fill="#8a3b12">${A}</text>`).join("")}<text x="962" y="${di-30}" font-size="15">${i("\u09AA\u09BE\u09A4\u09BE","Sheet")}</text><text x="1166" y="${di-28}" font-size="24" font-weight="600" text-anchor="end">${G}</text></svg>`})},q=s.F[0],k=Math.round(s.W*s.D/.092903),D=T=>p(Math.round(T).toLocaleString("en-IN"))+i(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft"),B=T=>(T.w-.13)*(T.h-.13)/.092903,z=s.pw/2,$=s.pl/2,pt=Math.min(s.road,9);{let T=nt=>nt?Math.min(nt,9):0,G=T(s.rd.f),et=T(s.rd.b),j=T(s.rd.l),V=T(s.rd.r),ht=.6,ct=-z-(j?j+ht+1:2),ut=z+(V?V+ht+1:2),E=-$-(et?et+ht+1:1.5),A=$+G+ht+1,N=new Ri().fit(ct-.8,E-.4,ut+.6,A+.4),Q=s.bz,K=`fill="#e9ecea" stroke="${yt.thin}"`,rt='stroke="#fff" stroke-width="2" stroke-dasharray="14 9"',ft=nt=>p(Math.round(nt/Yn))+i(" \u09AB\u09C1\u099F \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE"," ft road"),it=(nt,gt)=>N.raw(`<text transform="translate(${N.x(nt)+5} ${N.y(-$*.35)}) rotate(-90)" font-size="15" ${d}>${gt}</text>`);j&&N.rect(-z-ht-j,E,-z-ht,$+ht,K),V&&N.rect(z+ht,E,z+ht+V,$+ht,K),et&&N.rect(ct,-$-ht-et,ut,-$-ht,K),N.rect(ct,$+ht,ut,$+ht+G,K),N.line(ct,$+ht+G/2,ut,$+ht+G/2,rt),et&&(N.line(ct,-$-ht-et/2,ut,-$-ht-et/2,rt),N.text(0,-$-ht-et/2,ft(s.rd.b),15,d,0,6)),j&&it(-z-ht-j/2,ft(s.rd.l)),V&&it(z+ht+V/2,ft(s.rd.r)),N.text(0,$+ht+G/2,n.road?ft(s.rd.f):i("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),16,d,0,6),N.rect(-z,-$,z,$,`fill="#f1f5ec" stroke="${yt.ink}" stroke-width="2.4" stroke-dasharray="16 5 3 5"`),N.rect(-f,Q-u,f,Q+u,`fill="#d3ded7" stroke="${yt.ink}" stroke-width="2"`);for(let nt of s.F)for(let gt of a){let Pt=nt.back?-1:1;N.rect(nt.x+gt.x+.25,Q+nt.z,nt.x+gt.x+gt.w-.25,Q+nt.z+Pt*1.25,`fill="#e6eee9" stroke="${yt.ink}" stroke-width="1"`)}N.text(0,Q,i(`\u09AD\u09AC\u09A8, \u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${p(s.floors)} \u09A4\u09B2\u09BE`,`Building, ground + ${s.floors}`),17,d,0,-4),N.text(0,Q,`${un(s.W)} x ${un(s.D)}`,15,`${x} fill="${yt.dim}"`,0,18),N.dim(-z,$,z,$,14),N.dim(-z,-$,-z,$,j?14:-20),N.dim(-z,Q,-f,Q,0,12),N.dim(f,Q,z,Q,0,12),N.dim(0,-$,0,Q-u,0,12),N.dim(0,Q+u,0,$,0,12),W("site","A-1",i("\u099C\u09AE\u09BF\u09B0 \u09A8\u0995\u09B6\u09BE","Site plan"),N,[[i("\u099C\u09AE\u09BF","Land"),p(s.katha)+i(" \u0995\u09BE\u09A0\u09BE"," katha")],[i("\u099C\u09AE\u09BF\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Plot area"),D(s.w*s.l)],ro[n.face]&&[i("\u09AE\u09C1\u0996","Facing"),ro[n.face][e?1:0]],[i("\u09AD\u09AC\u09A8 \u099C\u09AE\u09BF\u09B0","Building covers"),p(s.cover)+"%"],[i("\u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Open space"),p(100-s.cover)+"%"],n.w&&n.l?"":i("\u099C\u09AE\u09BF\u09B0 \u099A\u0993\u09A1\u09BC\u09BE \u0993 \u09B2\u09AE\u09CD\u09AC\u09BE \u0986\u09A8\u09CD\u09A6\u09BE\u099C\u09C7 \u09A7\u09B0\u09BE\u0964","Plot width and depth are assumed."),i("\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u0995\u09A4 \u099B\u09BE\u09A1\u09BC\u09A4\u09C7 \u09B9\u09AC\u09C7 \u09A4\u09BE \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09A8\u09BF\u09AF\u09BC\u09AE\u09C7 \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Setbacks must be checked against RAJUK rules.")],{north:1})}{let T=s.bz,G=new Ri().fit(-z-1,-$-T-.6,z+1,$-T+1.2),et=-$-T,j=$-T,V=Math.min(4.2,s.pw*.36),ht=z-V-.9;G.rect(-z,et,z,j,`fill="#f7faf6" stroke="${yt.wall}" stroke-width="4"`),G.rect(ht,j-.15,ht+V,j+.15,`fill="#fff" stroke="${yt.ink}"`),G.text(ht+V/2,j,i("\u0997\u09C7\u099F","Gate"),14,d,0,20),G.rect(-f,-u,f,u,`fill="#fff" stroke="${yt.thin}" stroke-dasharray="7 5"`),S(G);for(let ct of h)G.rect(ct.x-1.17,ct.z-2.35,ct.x+1.17,ct.z+2.35,`fill="none" stroke="${yt.thin}" stroke-width=".8"`),G.raw(`<rect x="${G.x(ct.x-.88)}" y="${G.y(ct.z-2.1)}" width="${ge(1.76*G.k)}" height="${ge(4.2*G.k)}" rx="${ge(.4*G.k)}" fill="#e7eef1" stroke="${yt.thin}"/><rect x="${G.x(ct.x-.7)}" y="${G.y(ct.z-1)}" width="${ge(1.4*G.k)}" height="${ge(1.9*G.k)}" rx="4" fill="#fff" stroke="${yt.thin}"/>`);if(M){let ct=lo(s),ut=(s.W-2.6)/ct,E=-f;for(let A=0;A<ct;A++)A===Math.floor(ct/2)&&(E+=2.6),G.rect(E,u-5,E+ut,u,`fill="#fdf5e6" stroke="${yt.wall}" stroke-width="3"`),G.text(E+ut/2,u-2.5,i("\u09A6\u09CB\u0995\u09BE\u09A8 ","Shop ")+p(A+1),13,d,0,0),G.text(E+ut/2,u-2.5,`${un(ut)} x ${un(5)}`,11,`${x} fill="${yt.dim}"`,0,17),E+=ut}G.text(0,M?u-2.5:u-1,i("\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"),14,d,0,5),G.rect(-z+.35,j-2.45,-z+1.85,j-.95,`fill="#fff" stroke="${yt.wall}" stroke-width="3"`),G.text(-z+1.1,j-1.7,i("\u0997\u09BE\u09B0\u09CD\u09A1","Guard"),11,d,0,4),I(G),G.dim(-f,-u,f,-u,-14),G.dim(-f,-u,-f,u,-12),W("ground","A-2",i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Ground floor plan"),G,[[i("\u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking"),p(h.length)+i("\u099F\u09BF","")],M&&[i("\u09A6\u09CB\u0995\u09BE\u09A8","Shops"),p(lo(s))+i("\u099F\u09BF","")],[i("\u09B2\u09BF\u09AB\u099F","Lifts"),p(_)+i("\u099F\u09BF","")],i("\u0995\u09BE\u09B2\u09CB \u099A\u09BE\u09B0\u0995\u09CB\u09A8\u09BE \u09A6\u09BE\u0997\u0997\u09C1\u09B2\u09CB \u0995\u09B2\u09BE\u09AE\u0964","Black squares are columns."),i("\u0997\u09BE\u09A1\u09BC\u09BF \u0998\u09CB\u09B0\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","The architect must check turning space.")],{north:1})}{let T=new Ri().fit(-f-1.2,-u-2.6,f+.6,u+2.6);S(T);for(let G of s.F)v(T,G,{names:1});I(T,.34);for(let G of s.F){let et=g(G),j=G.back?-1:1;for(let ut of s.rooms.filter(E=>E.r===0)){let[E,A]=et(ut.x,0);T.dim(E,A,E+ut.w,A,j*(1.25*T.k+13),12)}let V=s.rooms.find(ut=>ut.t==="dining"),[ht,ct]=et(V.x+V.w*.8,V.y+V.h*.5);if(G.L||!G.L&&!G.R)for(let ut of[s.rooms[0],V,s.rooms.find(E=>E.t==="kitchen")]);T.raw(`<circle cx="${T.x(ht)}" cy="${T.y(ct)}" r="14" fill="${yt.green}"/><text x="${T.x(ht)}" y="${T.y(ct)+6}" font-size="17" font-weight="600" fill="#fff" ${x}>${G.u}</text>`)}T.dim(-f,-u,-f,u,-26),T.dim(-f,u,f,u,1.25*T.k+36),W("floor","A-3",i("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Typical floor plan"),T,[[i("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats per floor"),p(s.units)+i("\u099F\u09BF","")],[i("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),D(s.size)],[i("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Floor area"),D(k)],[i("\u098F\u0995\u0987 \u09B0\u0995\u09AE \u09A4\u09B2\u09BE","Same floors"),p(s.floors)+i("\u099F\u09BF","")],i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AE\u09BE\u09AA\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF, \u09B2\u09BF\u09AB\u099F \u0993 \u0995\u09B0\u09BF\u09A1\u09B0\u09C7\u09B0 \u09AD\u09BE\u0997 \u09A7\u09B0\u09BE \u0986\u099B\u09C7\u0964","Flat size includes a share of stairs, lift and lobby.")],{north:1})}let bt=T=>{let G=new Ri().fit(-.9,-s.fd-.5,s.fw+.5,1.9),et={...q,x:0,z:0,back:!1,L:!0},j=v(G,et,T);return{p:G,...j,f:et}};{let{p:T}=bt({names:2});for(let G of s.rooms.filter(et=>et.r===0))T.dim(G.x,0,G.x+G.w,0,1.25*T.k+16,13);T.dim(0,0,s.fw,0,1.25*T.k+40,14),T.dim(0,-s.fd,0,0,-26,14);for(let G of a)T.text(G.x+G.w/2,.62,i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),14,d,0,5);W("flat","A-4",i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE, \u09AE\u09BE\u09AA\u09B8\u09B9","Flat plan with sizes"),T,[...s.rooms.filter(G=>G.t!=="corr").map(G=>[w(G),D(B(G))]),[i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),p(a.length)+i("\u099F\u09BF","")]])}{let{p:T}=bt({furn:1,names:0}),G='paint-order="stroke" stroke="#fff" stroke-width="4"';for(let et of s.rooms)et.w*T.k>60&&et.t!=="corr"&&T.text(et.x+et.w/2,-et.y,w(et),14,`${d} ${G}`,0,-10);for(let et of a)T.text(et.x+et.w/2,.62,i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),13,d,0,5);W("furn","A-5",i("\u0986\u09B8\u09AC\u09BE\u09AC\u09C7\u09B0 \u09B8\u09BE\u099C","Furniture layout"),T,[i("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u0998\u09B0\u09C7 \u0996\u09BE\u099F, \u0986\u09B2\u09AE\u09BE\u09B0\u09BF, \u09B8\u09CB\u09AB\u09BE, \u099F\u09C7\u09AC\u09BF\u09B2 \u0993 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0\u09C7\u09B0 \u09A4\u09BE\u0995 \u09AC\u09B8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB, \u09AF\u09C7\u09A8 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09CB\u099D\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","Beds, wardrobes, sofas, tables and kitchen counters are drawn so you can judge the space."),i("\u0986\u09B8\u09AC\u09BE\u09AC \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is not included in the price.")])}{let T=new Ri().fit(-f-1.4,-u-1.2,f+.6,u+1.2),G=n.roof||"garden",et=s.cz+s.st/2,j=Math.min(6.4,s.W*.55),V=et+.5,ht=u-.5,ct=s.W-1.2,ut=ht-V;T.rect(-f,-u,f,u,`fill="#fff" stroke="${yt.wall}" stroke-width="5"`),T.rect(-j/2,s.cz-s.st/2+.15,j/2,et-.15,`fill="#e3e9e5" stroke="${yt.wall}" stroke-width="3"`),T.text(0,s.cz,i("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF\u0998\u09B0","Stairs"),12,d,0,-6);for(let N of[-1,1])T.circ(N*j*.34,s.cz,ge(.6*T.k),`fill="#fff" stroke="${yt.ink}"`);T.text(0,s.cz,i("\u099F\u09CD\u09AF\u09BE\u0982\u0995","Tanks"),11.5,x,0,12);let E=Xs(s,n.roof),A={garden:"#dcebd3",pool:"#cfe8f0",hall:"#f7f1e4",seat:"#f0e2d2",bbq:"#f6e3d6",gym:"#e3e6e8",play:"#fbe6c9",pray:"#e2efe6",wash:"#f3f6f7",solar:"#d7e0ec"};for(let N of E.cells){let Q=N.x-N.w/2,K=N.x+N.w/2,rt=N.z-N.d/2,ft=N.z+N.d/2,it=i(...ss[N.k]),nt=Math.max(9,Math.min(16,N.w*T.k/(it.length*.5+1))),gt='paint-order="stroke" stroke="#fff" stroke-width="3.5"',Pt=`stroke="${yt.thin}" stroke-width=".7"`;if(T.rect(Q,rt,K,ft,`fill="${A[N.k]}" stroke="${yt.ink}"`),N.k==="pool"){let U=Math.min(N.w-1.2,9.5),ot=Math.min(N.d-1.1,5.2);T.rect(N.x-U/2,N.z-ot/2,N.x+U/2,N.z+ot/2,`fill="#8fc9dc" stroke="${yt.glass}" stroke-width="2.5"`)}if(N.k==="garden")for(let U=Q+.45;U<K-.2;U+=.85)T.circ(U,ft-.3,ge(.28*T.k),'fill="#a9cf97" stroke="#6d9a58"');if(N.k==="seat"||N.k==="pray"||N.k==="gym")for(let U=Q+.5;U<K;U+=.5)T.line(U,rt,U,ft,Pt);if(N.k==="solar")for(let U=rt+.3;U<ft-.9;U+=1.7)for(let ot=Q+.15;ot<K-1.5;ot+=1.8)T.rect(ot,U,ot+1.65,U+1.05,`fill="#8ea6c4" ${Pt}`);if(N.k==="wash")for(let U of[-.8,0,.8])Math.abs(U)<N.d/2-.2&&T.line(Q+.2,N.z+U,K-.2,N.z+U,`${Pt} stroke-dasharray="5 3"`);N.k==="hall"&&T.rect(Q+.1,rt+.1,K-.1,ft-.1,`fill="none" stroke="${yt.wall}" stroke-width="4"`),T.text(N.x,N.z,it,ge(nt),`${d} ${gt}`,0,0),T.text(N.x,N.z,`${un(N.w)} x ${un(N.d)}`,ge(Math.max(8.5,nt*.82)),`${x} fill="${yt.dim}" ${gt}`,0,nt*1.05)}E.cells.length||T.text(0,(V+ht)/2,i("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),18,d),T.dim(-f,-u,f,-u,-14),T.dim(-f,-u,-f,u,-14),W("roof","A-6",i("\u099B\u09BE\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE","Roof plan"),T,[[i("\u099B\u09BE\u09A6\u09C7\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Roof area"),D(k)],...E.cells.map(N=>[i(...ss[N.k]),D(N.w*N.d/.092903)]),i("\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u0993 \u09AC\u09C3\u09B7\u09CD\u099F\u09BF\u09B0 \u09AA\u09BE\u09A8\u09BF\u09B0 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B0\u09BE\u0996\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Leave room for solar panels and rainwater pipes.")],{north:1})}let _t=tn(s,s.floors+1),at=_t+4,[,Tt,At]=pr.col[n.col]||pr.col.white,Et=(T,G)=>{let et=[[0,i("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...Array.from({length:s.floors},(j,V)=>[tn(s,V+1),p(V+2)+i(" \u09A4\u09B2\u09BE","")]),[_t,i("\u099B\u09BE\u09A6","Roof")]];for(let[j,V]of et)T.raw(`<path d="M${T.x(G)} ${T.y(-j)}h-34" stroke="${yt.dim}" stroke-width=".8"/><path d="M${T.x(G)-34} ${T.y(-j)}l-5 -8h10z" fill="${yt.dim}"/>`),T.text(G,-j,(e&&V.match(/^\d+$/)?"L"+V:V)+"  +"+un(j),12,`text-anchor="end" fill="${yt.dim}"`,-44,1)},xt=(T,G,et)=>{T.rect(G-et/2,-_t-2.7,G+et/2,-_t,`fill="${Tt}" stroke="${yt.ink}"`);for(let j of[-1,1])T.rect(G+j*et*.25-.7,-_t-4.1,G+j*et*.25+.7,-_t-2.7,`fill="#5c6663" stroke="${yt.ink}"`)},Ut=(T,G)=>T.raw(`<circle cx="${T.x(G)}" cy="${T.y(-1.58)}" r="${ge(.12*T.k)}" fill="${yt.thin}"/><path d="M${T.x(G)} ${T.y(-1.42)}V${T.y(-.75)}L${T.x(G-.16)} ${T.y(0)}M${T.x(G)} ${T.y(-.75)}L${T.x(G+.16)} ${T.y(0)}M${T.x(G-.25)} ${T.y(-1.05)}L${T.x(G)} ${T.y(-1.32)}L${T.x(G+.25)} ${T.y(-1.05)}" stroke="${yt.thin}" stroke-width="1.6" fill="none"/>`),ae=(T,G,et,j,V)=>{T.rect(G,-et-V,G+j,-et,`fill="#bcd6df" stroke="${yt.ink}" stroke-width=".9"`);let ht=Math.max(1,Math.round(j/.95));for(let ct=1;ct<ht;ct++)T.line(G+j*ct/ht,-et-V,G+j*ct/ht,-et,`stroke="${yt.ink}" stroke-width=".7"`)};{let T=new Ri().fit(-f-3.4,-at-1,f+2.4,1.2);T.rect(-f-2,0,f+2.2,.25,`fill="${yt.thin}"`),T.rect(-f,-_t,f,-s.gh,`fill="${Tt}" stroke="${yt.ink}" stroke-width="1.6"`);let G=Ms(s).front;for(let et=1;et<=s.floors;et++){let j=tn(s,et);for(let V of s.F.filter(ht=>!ht.back)){for(let ht of G)ae(T,V.x+ht.a,j+ht.lo,ht.b-ht.a,ht.hi-ht.lo);for(let ht of a)if(T.rect(V.x+ht.x+.25,-j-1.02,V.x+ht.x+ht.w-.25,-j-.04,n.rail==="wall"?`fill="${Tt}" stroke="${yt.ink}"`:`fill="#dfeef2" fill-opacity=".75" stroke="${yt.ink}" stroke-width=".8"`),n.rail==="steel")for(let ct=.4;ct<ht.w-.3;ct+=.2)T.line(V.x+ht.x+ct,-j-1,V.x+ht.x+ct,-j-.04)}T.rect(-f-.1,-j-.02,f+.1,-j+.2,`fill="#f3efe6" stroke="${yt.ink}" stroke-width=".8"`)}for(let et of l.P.filter(j=>j.z>u-.5))T.rect(et.x-.18,-s.gh,et.x+.18,0,`fill="#c9ceca" stroke="${yt.ink}"`);if(M){let et=lo(s),j=(s.W-2.6)/et,V=-f;for(let ht=0;ht<et;ht++)ht===Math.floor(et/2)&&(V+=2.6),T.rect(V+.15,-2.75,V+j-.15,0,`fill="#fdf0d6" stroke="${yt.ink}"`),T.rect(V+.1,-3.3,V+j-.1,-2.75,`fill="${yt.green}" stroke="${yt.ink}"`),V+=j}else T.rect(-1.6,-2.6,1.6,0,`fill="#eadfd2" stroke="${yt.ink}"`);T.rect(-f,-_t-1,f,-_t,`fill="${Tt}" stroke="${yt.ink}" stroke-width="1.4"`),xt(T,0,Math.min(6.4,s.W*.55)),T.text(0,-s.gh-.1,r,Math.min(17,5.5*T.k/r.length*1.6),`${d} fill="${yt.green}" paint-order="stroke" stroke="#fff" stroke-width="4"`,0,6),Ut(T,f+1.2),Ut(T,-f-.9),Et(T,-f-.3),T.dim(-f,.25,f,.25,14),T.dim(f,-_t,f,0,30,14),W("front","A-7",i("\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Front elevation"),T,[[i("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),un(_t)],[i("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE","Each floor"),un(s.fh)],[i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),un(s.gh)],[i("\u09B0\u0982","Colour"),i(pr.col[n.col||"white"][0],{white:"White",brick:"Brick red",wood:"Wood brown",grey:"Grey",green:"Green"}[n.col||"white"]||"")],i("\u09AE\u09BE\u09AA \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B8\u09AE\u09BE\u09A8 \u0989\u099A\u09CD\u099A\u09A4\u09BE \u09A5\u09C7\u0995\u09C7 \u09A7\u09B0\u09BE\u0964","Heights are measured from road level.")])}let zt=[];for(let T of s.F.filter(G=>G.L))for(let G of Ms(s).L)zt.push([T.back?T.z+G.a:T.z-G.b,G.b-G.a,G.lo,G.hi-G.lo]);{let T=new Ri().fit(-u-4,-at-1,u+3,1.2);T.rect(-u-2.4,0,u+2.4,.25,`fill="${yt.thin}"`),T.rect(-u,-_t,u,-s.gh,`fill="${Tt}" stroke="${yt.ink}" stroke-width="1.6"`),T.rect(s.cz-s.st/2,-_t,s.cz+s.st/2,-s.gh,`fill="${n.col&&n.col!=="white"?At:"#8d9390"}" stroke="${yt.ink}"`);for(let G=1;G<=s.floors;G++){let et=tn(s,G);for(let[j,V,ht,ct]of zt)ae(T,j,et+ht,V,ct);ae(T,s.cz-.6,et+.5,1.2,1.9),T.rect(u,-et-1.02,u+1.25,-et+.16,`fill="#dfeef2" stroke="${yt.ink}" stroke-width=".8"`),s.r===2&&T.rect(-u-1.25,-et-1.02,-u,-et+.16,`fill="#dfeef2" stroke="${yt.ink}" stroke-width=".8"`),T.rect(-u-.1,-et-.02,u+.1,-et+.2,`fill="#f3efe6" stroke="${yt.ink}" stroke-width=".8"`)}for(let G of[...new Set(l.P.filter(et=>et.x<-f+.5).map(et=>et.z))])T.rect(G-.18,-s.gh,G+.18,0,`fill="#c9ceca" stroke="${yt.ink}"`);T.rect(-u,-_t-1,u,-_t,`fill="${Tt}" stroke="${yt.ink}" stroke-width="1.4"`),xt(T,s.cz,s.st),Ut(T,u+1.8),Et(T,-u-1.5),T.dim(-u,.25,u,.25,14),T.text(u,0,i("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995","Road side"),13,d,30,36),W("side","A-8",i("\u09AA\u09BE\u09B6\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Side elevation"),T,[[i("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09B2\u09AE\u09CD\u09AC\u09BE","Building depth"),un(s.D)],[i("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),un(_t)],i("\u0997\u09BE\u09A2\u09BC \u0985\u0982\u09B6\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF \u0993 \u09B2\u09BF\u09AB\u099F\u0964","The darker strip holds the stairs and lift.")])}{let T=n.base==="1"?3.3:1.1,G=new Ri().fit(-u-4,-at-.6,u+5.6,9.5);G.rect(-u-3,0,u+5.4,9.2,'fill="#efe4d2"'),G.rect(-u-3,4.5,u+5.4,9.2,'fill="#e6d3b3"'),G.text(u+3.2,2.4,i("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay"),13,x),G.text(u+3.2,7,i("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF","Dense sand"),13,x),G.line(-u-3,0,u+5.4,0,`stroke="${yt.ink}" stroke-width="2"`);let et=[...new Set(l.P.filter(j=>j.x<-f+.5).map(j=>j.z))];for(let j of et){G.rect(j-.85,T,j+.85,T+.7,`fill="#a3a9a5" stroke="${yt.ink}"`);for(let V of[-.42,.42])G.rect(j+V-.25,T+.7,j+V+.25,9,`fill="#c4c9c6" stroke="${yt.ink}" stroke-width=".8"`);G.rect(j-.18,0,j+.18,T,`fill="#a3a9a5" stroke="${yt.ink}"`),G.rect(j-.15,-_t,j+.15,0,`fill="#d8dcd9" stroke="${yt.thin}" stroke-width=".7"`)}G.rect(-u,.1,u,.55,`fill="#a3a9a5" stroke="${yt.ink}"`),n.base==="1"&&G.rect(-u,.55,u,T,`fill="#fff" stroke="${yt.wall}" stroke-width="4"`);for(let j=1;j<=s.floors+1;j++){let V=tn(s,j);if(G.rect(-u,-V,u,-V+.16,`fill="${yt.wall}"`),j<=s.floors){G.rect(u,-V,u+1.25,-V+.16,`fill="${yt.wall}"`),G.line(u+1.22,-V-1,u+1.22,-V,`stroke="${yt.ink}" stroke-width="1.6"`),s.r===2&&(G.rect(-u-1.25,-V,-u,-V+.16,`fill="${yt.wall}"`),G.line(-u-1.22,-V-1,-u-1.22,-V,`stroke="${yt.ink}" stroke-width="1.6"`));for(let ht of s.F.filter((ct,ut,E)=>E.findIndex(A=>A.back===ct.back)===ut))for(let ct of[0,...new Set(s.rooms.filter(ut=>ut.x<.1).map(ut=>ut.y+ut.h))]){let ut=ht.back?ht.z+ct:ht.z-ct;G.rect(ut-.07,-V-s.fh+.16,ut+.07,-V,`fill="#fff" stroke="${yt.ink}" stroke-width=".8"`)}}}for(let j=0;j<=s.floors;j++){let V=tn(s,j),ht=j?s.fh:s.gh,ct=s.cz-s.st*.42,ut=s.st*.84,E=`M${G.x(ct)} ${G.y(-V)}`;for(let A=1;A<=8;A++)E+=`V${G.y(-V-ht/2*A/8)}H${G.x(ct+ut*A/8)}`;for(let A=1;A<=8;A++)E+=`V${G.y(-V-ht/2-ht/2*A/8)}H${G.x(ct+ut-ut*A/8)}`;G.raw(`<path d="${E}" fill="none" stroke="${yt.ink}" stroke-width="1"/>`)}G.rect(-u,-_t-1,-u+.16,-_t,`fill="${yt.wall}"`),G.rect(u-.16,-_t-1,u,-_t,`fill="${yt.wall}"`),G.rect(s.cz-s.st/2,-_t-2.7,s.cz+s.st/2,-_t,`fill="none" stroke="${yt.wall}" stroke-width="3"`),Et(G,-u-1.5),Ut(G,u-1.4),G.dim(u,-_t,u,0,1.25*G.k+22),W("section","A-9",i("\u0995\u09BE\u099F\u09BE \u09A6\u09C3\u09B6\u09CD\u09AF","Section"),G,[[i("\u09A4\u09B2\u09BE\u09B0 \u0989\u099A\u09CD\u099A\u09A4\u09BE","Floor height"),un(s.fh)],[i("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),un(_t)],n.base==="1"&&[i("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),i("\u0986\u099B\u09C7","Yes")],i("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09A0\u09BF\u0995 \u09B9\u09AC\u09C7\u0964","Pile depth is set after the soil test.")])}let Kt=T=>{l.X.filter((G,et,j)=>!et||G-j[et-1]>.7).forEach((G,et)=>{T.line(G,-u-.8,G,u+.8,`stroke="${yt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),T.raw(`<circle cx="${T.x(G)}" cy="${T.y(-u-.8)-15}" r="14" fill="#fff" stroke="${yt.grid}"/>`),T.text(G,-u-.8,String(et+1),14,d,0,-10)}),l.Z.filter((G,et,j)=>!et||G-j[et-1]>.7).forEach((G,et,j)=>{T.line(-f-.8,G,f+.8,G,`stroke="${yt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),T.raw(`<circle cx="${T.x(-f-.8)-15}" cy="${T.y(G)}" r="14" fill="#fff" stroke="${yt.grid}"/>`),T.text(-f-.8,G,String.fromCharCode(65+et),14,d,-15,5),et&&T.dim(f+.8,j[et-1],f+.8,G,18,12)})},de=()=>new Ri().fit(-f-2,-u-2,f+2.2,u+1.2),qt=(T,G,et)=>{for(let[j,V]of[["x","z"],["z","x"]])for(let ht of l[j==="x"?"X":"Z"]){let ct=l.P.filter(ut=>ut[j]===ht).map(ut=>ut[V]).sort((ut,E)=>ut-E);for(let ut=1;ut<ct.length;ut++)ct[ut]-ct[ut-1]<9.5&&(j==="x"?T.rect(ht-G/2,ct[ut-1],ht+G/2,ct[ut],et):T.rect(ct[ut-1],ht-G/2,ct[ut],ht+G/2,et))}};{let T=de();T.rect(-f,-u,f,u,`fill="#fafbfa" stroke="${yt.thin}"`);for(let G of s.F)v(T,G,{light:1});qt(T,.26,`fill="#cfe0d6" fill-opacity=".85" stroke="${yt.green}" stroke-width=".8"`),I(T,.42),Kt(T),W("cols","S-1",i("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE","Columns and beams"),T,[[i("\u0995\u09B2\u09BE\u09AE","Columns"),p(l.P.length)+i("\u099F\u09BF","")],i("\u0995\u09B2\u09BE\u09AE\u0997\u09C1\u09B2\u09CB \u0998\u09B0\u09C7\u09B0 \u0995\u09CB\u09A8\u09BE\u09AF\u09BC \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0, \u0998\u09B0\u09C7\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u0995\u09CB\u09A8\u09CB\u099F\u09BF \u09A8\u09C7\u0987\u0964","Columns sit inside wall corners, none stands in the middle of a room."),i("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE\u09C7\u09B0 \u09AE\u09BE\u09AA \u098F\u09AC\u0982 \u09B0\u09A1\u09C7\u09B0 \u09B9\u09BF\u09B8\u09BE\u09AC \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8, \u098F\u0996\u09BE\u09A8\u09C7 \u09B6\u09C1\u09A7\u09C1 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE\u09A8\u0964","Only positions are shown. The engineer sets column, beam and steel sizes.")])}{let T=de();T.rect(-f,-u,f,u,`fill="#f7f1e6" stroke="${yt.thin}"`),qt(T,.3,`fill="#d9dedb" stroke="${yt.ink}" stroke-width=".8"`);for(let G of l.P){T.rect(G.x-.85,G.z-.55,G.x+.85,G.z+.55,`fill="#eef1ef" stroke="${yt.ink}" stroke-width="1.4"`);for(let et of[-.42,.42])T.circ(G.x+et,G.z,ge(.27*T.k),`fill="#fff" stroke="${yt.ink}" stroke-dasharray="4 2"`)}I(T,.36),Kt(T),W("found","S-2",i("\u09AD\u09BF\u09A4 \u0993 \u09AA\u09BE\u0987\u09B2","Foundation and piles"),T,[[i("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps"),p(l.P.length)+i("\u099F\u09BF","")],[i("\u09AA\u09BE\u0987\u09B2","Piles"),p(l.P.length*2)+i("\u099F\u09BF (\u09A7\u09BE\u09B0\u09A3\u09BE)"," (idea)")],i("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u09B8\u0982\u0996\u09CD\u09AF\u09BE, \u09AC\u09CD\u09AF\u09BE\u09B8 \u0993 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets pile number, diameter and depth after the soil test.")])}let Se=(T,G)=>G.map(([et,j],V)=>{let ht=500+V*30;return`<g transform="translate(975 ${ht-5})">${et}</g><text x="998" y="${ht}" font-size="13.5">${j}</text>`}).join(""),Ae='<circle r="7" fill="#fff" stroke="#b26a00" stroke-width="1.5"/><path d="M-5 -5L5 5M5 -5L-5 5" stroke="#b26a00"/>',Pe='<circle r="3" fill="#2b5878"/><path d="M0 0L12 -5M0 0L-2 13M0 0L-10 -8" stroke="#2b5878" stroke-width="2.4" stroke-linecap="round"/>',_e='<path d="M-7 0A7 7 0 0 1 7 0Z" fill="#fff" stroke="#8a1f1f" stroke-width="1.5"/><path d="M0 -7V-11" stroke="#8a1f1f" stroke-width="1.5"/>',xe='<circle r="4.5" fill="#005f2e"/><path d="M3 -3L10 -10" stroke="#005f2e" stroke-width="1.8"/>',Le='<rect x="-11" y="-5" width="22" height="10" fill="#dceaf2" stroke="#2b5878"/>',Ne='<rect x="-7" y="-7" width="14" height="14" fill="#fff" stroke="#5d6b64"/><path d="M-5 0H5M0 -5V5" stroke="#5d6b64"/>',Fe=(T,G,et,j,V=0,ht=0)=>T.raw(`<g transform="translate(${ge(T.x(G)+V)} ${ge(T.y(et)+ht)})">${j}</g>`);{let{p:T,doors:G}=bt({light:1}),et={l:0,f:0,s:0,a:0};for(let V of s.rooms){let ht=V.x+V.w/2,ct=-(V.y+V.h/2);if(/bed|master|living|dining/.test(V.t)){Fe(T,ht,ct,Pe),et.f++;for(let E of[-.28,.28])Fe(T,ht+V.w*E,ct,Ae),et.l++;for(let E of[.12,.88])Fe(T,V.x+V.w*E,-(V.y+(V.r===0?.32:V.h-.32)),_e),et.s++;/bed|master/.test(V.t)&&(Fe(T,V.x+V.w-.75,-(V.y+(V.r?V.h-.45:.5)),Le,0,V.r?14:-8),et.a++),T.text(ht,ct,w(V),13,`${m}`,0,V.h*T.k*.28)}else if(Fe(T,ht,ct,Ae),et.l++,/bath|kitchen/.test(V.t)&&Fe(T,V.x+.3,-(V.y+V.h-.3),Ne),V.t==="kitchen")for(let E of[.4,.8])Fe(T,V.x+V.w*E,-(V.y+V.h-.7),_e),et.s++}for(let V of G)if(V.k!=="open"){let ht=V.r,ct=V.ax==="u"?Math.sign(ht.y+ht.h/2-V.at):Math.sign(ht.x+ht.w/2-V.at);V.ax==="u"?Fe(T,V.b+.22,-(V.at+ct*.22),xe):Fe(T,V.at+ct*.22,-(V.b+.22),xe)}let j=s.rooms.find(V=>V.t==="foyer");j&&Fe(T,j.x+j.w-.2,-(j.y+j.h*.5),'<rect x="-7" y="-11" width="14" height="22" fill="#8a1f1f"/>'),T.raw(Se(T,[[Ae,i("\u09AC\u09BE\u09A4\u09BF","Light")],[Pe,i("\u09AA\u09BE\u0996\u09BE","Fan")],[_e,i("\u09B8\u0995\u09C7\u099F","Socket")],[xe,i("\u09B8\u09C1\u0987\u099A","Switch")],[Le,i("\u098F\u09B8\u09BF","AC")],[Ne,i("\u098F\u0997\u099C\u09B8\u09CD\u099F \u09AA\u09BE\u0996\u09BE","Exhaust fan")],['<rect x="-6" y="-9" width="12" height="18" fill="#8a1f1f"/>',i("\u09A1\u09BF\u09AC\u09BF \u09AC\u0995\u09CD\u09B8","Board")]])),W("elec","E-1",i("\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09A4\u09C7\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","Electrical points"),T,[[i("\u09AC\u09BE\u09A4\u09BF","Lights"),p(et.l)],[i("\u09AA\u09BE\u0996\u09BE","Fans"),p(et.f)],[i("\u09B8\u0995\u09C7\u099F","Sockets"),p(et.s)],[i("\u098F\u09B8\u09BF\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","AC points"),p(et.a)],i("\u09B2\u09CB\u09A1 \u0993 \u09A4\u09BE\u09B0\u09C7\u09B0 \u09AE\u09BE\u09AA \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","An electrical engineer sets loads and cables.")])}{let{p:T}=bt({light:1}),G=s.rooms.filter(ct=>/bath|kitchen/.test(ct.t)),et='stroke="#1f78a4" stroke-width="2.6" fill="none"',j='stroke="#7a4a21" stroke-width="3" fill="none" stroke-dasharray="9 5"';for(let ct of G)Uc((ut,E,A,N,Q,K)=>{K<1.2&&N>.06&&Q>.06&&ut!=="tile"&&T.rect(E-N/2,-A-Q/2,E+N/2,-A+Q/2,`fill="${vm(ut)}" stroke="${yt.thin}" stroke-width=".8"`)},ct);let V=s.fw*.5,ht=-s.fd;T.rect(V-.35,ht-.3,V+.35,ht+.12,`fill="#cfe4ef" stroke="${yt.ink}"`),T.text(V,ht,i("\u0989\u09AA\u09B0\u09C7-\u09A8\u09BF\u099A\u09C7 \u09AA\u09BE\u0987\u09AA","Riser"),12,d,0,-14);for(let ct of G){let ut=ct.x+ct.w/2,E=-(ct.y+ct.h-.22);T.raw(`<path d="M${T.x(V)} ${T.y(ht+.2)}H${T.x(ut)}V${T.y(E)}" ${et}/>`),T.raw(`<path d="M${T.x(ut)+7} ${T.y(E)+6}V${T.y(ht+.34)}H${T.x(V)}" ${j}/>`),T.circ(ut,E,4.5,'fill="#1f78a4"'),T.text(ut,-(ct.y+.3),w(ct),13,`${d} paint-order="stroke" stroke="#fff" stroke-width="4"`,0,-2)}T.raw(Se(T,[['<path d="M-10 0H12" stroke="#1f78a4" stroke-width="3"/>',i("\u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Water supply")],['<path d="M-10 0H12" stroke="#7a4a21" stroke-width="3" stroke-dasharray="7 4"/>',i("\u09AE\u09AF\u09BC\u09B2\u09BE \u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Waste line")],['<circle r="4.5" fill="#1f78a4"/>',i("\u09B8\u0982\u09AF\u09CB\u0997","Connection")]])),W("water","P-1",i("\u09AA\u09BE\u09A8\u09BF \u0993 \u09AA\u09AF\u09BC\u09CB\u09A8\u09BF\u09B7\u09CD\u0995\u09BE\u09B6\u09A8","Water and drainage"),T,[[i("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),p(G.length-1)+i("\u099F\u09BF","")],i("\u09B2\u09BE\u0987\u09A8\u09C7\u09B0 \u09AA\u09A5 \u09A7\u09BE\u09B0\u09A3\u09BE \u09AE\u09BE\u09A4\u09CD\u09B0\u0964 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u09AE\u09BE\u09AA, \u09A2\u09BE\u09B2 \u0993 \u09B8\u09C7\u09AA\u099F\u09BF\u0995 \u099F\u09CD\u09AF\u09BE\u0982\u0995 \u09AA\u09CD\u09B2\u09BE\u09AE\u09CD\u09AC\u09BF\u0982 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","Routes are only an idea. A plumbing engineer sets pipe sizes, slopes and the septic tank.")])}{let T=new Ri().fit(0,0,100,100),G=qs(s,q).doors,et=Ms(s),j=[...et.front,...q.L?et.L:[],...q.R?et.R:[]],V=(E,A,N,Q,K,rt)=>{let ft=`<text x="${E}" y="${A}" font-size="18" font-weight="600">${Q}</text>`;A+=14;let it=N/K.length,nt=(gt,Pt,U)=>gt.map((ot,mt)=>`<text x="${ge(mt?E+it*mt+it-8:E+8)}" y="${Pt}" font-size="14.5" ${mt?'text-anchor="end"':""} ${U?'font-weight="600"':""}>${Ss(ot)}</text>`).join("");ft+=`<rect x="${E}" y="${A}" width="${N}" height="28" fill="#e3ece6"/>`+nt(K,A+19,1),rt.forEach((gt,Pt)=>{let U=A+28+Pt*27;ft+=`<path d="M${E} ${U+27}h${N}" stroke="#d5ddd8"/>`+nt(gt,U+18)}),T.raw(ft)},ht=(E,A)=>Object.values(E.reduce((N,Q)=>{let K=A(Q);return(N[K.join()]||=[...K,0])[K.length]++,N},{})),ct=i("\u099F\u09BF","");V(50,60,420,i("\u098F\u0995\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u0998\u09B0","Rooms in one flat"),[i("\u0998\u09B0","Room"),i("\u09AE\u09BE\u09AA","Size"),i("\u0986\u09AF\u09BC\u09A4\u09A8","Area")],s.rooms.map(E=>[w(E),`${un(E.w-.13)} x ${un(E.h-.13)}`,D(B(E))])),V(500,60,410,i("\u09A6\u09B0\u099C\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Doors in one flat"),[i("\u09A7\u09B0\u09A8","Type"),i("\u09AE\u09BE\u09AA","Size"),i("\u0995\u09AF\u09BC\u099F\u09BF","Count")],ht(G.filter(E=>E.k!=="open"),E=>[E.k==="main"?i("\u09AE\u09C2\u09B2 \u09A6\u09B0\u099C\u09BE","Main door"):E.r.t==="bath"?i("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathroom"):i("\u0998\u09B0","Room"),`${un(E.b-E.a)} x 7'-0"`]).map(E=>[E[0],E[1],p(E[2])+ct])),V(500,250,410,i("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Windows in one flat"),[i("\u09A7\u09B0\u09A8","Type"),i("\u09AE\u09BE\u09AA","Size"),i("\u0995\u09AF\u09BC\u099F\u09BF","Count")],ht(j,E=>[E.bal?i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE\u09B0 \u09A6\u09B0\u099C\u09BE","Balcony door"):i("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Window"),`${un(E.b-E.a)} x ${un(E.hi-E.lo)}`]).slice(0,8).map(E=>[E[0],E[1],p(E[2])+ct]));let ut=k*(s.floors+1);V(500,545,410,i("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Whole building"),[i("\u09AC\u09BF\u09B7\u09AF\u09BC","Item"),i("\u09AA\u09B0\u09BF\u09AE\u09BE\u09A3","Amount")],[[i("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Total flats"),p(s.floors*s.units)+ct],[i("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u099B\u09BE\u09A6","One floor slab"),D(k)],[i("\u09B8\u09AC \u09A4\u09B2\u09BE \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7","All floors"),D(ut)],[i("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4","Floor to land ratio"),p((ut/(s.w*s.l)).toFixed(2))],[i("\u099C\u09AE\u09BF\u09B0 \u0989\u09AA\u09B0 \u09AD\u09AC\u09A8","Land covered"),p(s.cover)+"%"]]),W("list","A-10",i("\u09AE\u09BE\u09AA \u0993 \u09B8\u0982\u0996\u09CD\u09AF\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE","Schedules"),T,[i("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4 (FAR) \u098F\u09AC\u0982 \u099C\u09AE\u09BF \u09A2\u09BE\u0995\u09BE\u09B0 \u09B9\u09BE\u09B0 \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09B8\u09C0\u09AE\u09BE\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE, \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09AC\u09C7\u09A8\u0964","The architect must check the floor area ratio and land coverage against RAJUK limits.")],{noBar:1})}let en=["site","ground","floor","flat","furn","front","side","section","roof","cols","found","elec","water","list"];return F.sort((T,G)=>en.indexOf(T.id)-en.indexOf(G.id))}function bm(n,t,e){let i="http://www.w3.org/2000/svg",s=(l,h)=>{let c=document.createElementNS(i,l);for(let f in h)c.setAttribute(f,h[f]);return c},r=s("svg",{viewBox:`-.35 ${t.back?-1.5:-.35} ${n.fw+.7} ${n.fd+1.85}`}),o=s("g",t.back?{}:{transform:`translate(0 ${n.fd}) scale(1 -1)`});r.append(o),n.rooms.forEach((l,h)=>{let c=s("rect",{x:l.x,y:l.y,width:l.w,height:l.h,fill:"#f4f7f5",class:"r"});c.addEventListener("click",()=>e(h)),o.append(c)}),Ei(n).forEach((l,h)=>{let c=s("rect",{x:l.x+.25,y:-1.25,width:l.w-.5,height:1.25,fill:"#cfe3d6",class:"r"});c.addEventListener("click",()=>e("b"+h)),o.append(c)});for(let l of qs(n,t).lines){let h=l.a,c=(f,u,d)=>u-f>.02&&o.append(s("path",{d:l.ax==="u"?`M${f} ${l.at}H${u}`:`M${l.at} ${f}V${u}`,stroke:d?"#7fb3c8":"#22302a","stroke-width":l.out?.22:.15}));for(let f of[...l.holes].sort((u,d)=>u.a-d.a))c(h,f.a),f.k==="win"&&c(f.a,f.b,1),h=f.b;c(h,l.b)}let a=s("g",{});return a.append(s("path",{d:"M0 0L-1.1 -2.1A2.4 2.4 0 0 1 1.1 -2.1Z",fill:"#e79f38","fill-opacity":.45}),s("circle",{r:.36,fill:"#c2410c",stroke:"#fff","stroke-width":.12})),r.append(a),{svg:r,set:(l,h,c)=>a.setAttribute("transform",`translate(${l.toFixed(2)} ${(t.back?h:n.fd-h).toFixed(2)}) rotate(${c.toFixed(1)})`)}}var ym,uy=async n=>{let t=new Uint8Array(await(await fetch(n)).arrayBuffer()),e="";for(let i=0;i<t.length;i+=8192)e+=String.fromCharCode(...t.subarray(i,i+8192));return btoa(e)};async function Oc(n,t=2380){ym||=uy("/f/anek.woff2").then(a=>`<style>@font-face{font-family:Anek;src:url(data:font/woff2;base64,${a});font-weight:100 800}</style>`).catch(()=>"");let e=n.replace("viewBox",`width="${t}" height="${Math.round(t*di/as)}" viewBox`).replace(/(<svg[^>]*>)/,"$1"+await ym),i=URL.createObjectURL(new Blob([e],{type:"image/svg+xml"})),s=new Image;s.src=i,await s.decode(),await new Promise(a=>setTimeout(a,120));let r=document.createElement("canvas");r.width=t,r.height=Math.round(t*di/as);let o=r.getContext("2d");return o.fillStyle="#fff",o.fillRect(0,0,r.width,r.height),o.drawImage(s,0,0),URL.revokeObjectURL(i),r}async function Ou(n){let t=new TextEncoder,e=[],i=[],s=0,r=c=>{let f=typeof c=="string"?t.encode(c):c;e.push(f),s+=f.length},o=(c,f)=>{i[c]=s,r(`${c} 0 obj
${f}
endobj
`)};r(`%PDF-1.4
`);let a=n.map((c,f)=>3+f*3);o(1,"<</Type/Catalog/Pages 2 0 R>>"),o(2,`<</Type/Pages/Count ${n.length}/Kids[${a.map(c=>c+" 0 R").join(" ")}]>>`);for(let c=0;c<n.length;c++){let f=await Oc(n[c].svg,2e3),u=new Uint8Array(await(await new Promise(p=>f.toBlob(p,"image/jpeg",.9))).arrayBuffer()),d=a[c],x="q 1190.55 0 0 841.89 0 0 cm /I Do Q";o(d,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 1190.55 841.89]/Resources<</XObject<</I ${d+1} 0 R>>>>/Contents ${d+2} 0 R>>`),i[d+1]=s,r(`${d+1} 0 obj
<</Type/XObject/Subtype/Image/Width ${f.width}/Height ${f.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${u.length}>>
stream
`),r(u),r(`
endstream
endobj
`),o(d+2,`<</Length ${x.length}>>
stream
${x}
endstream`)}let l=s,h=3+n.length*3;return r(`xref
0 ${h}
0000000000 65535 f 
`+Array.from({length:h-1},(c,f)=>String(i[f+1]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer<</Size ${h}/Root 1 0 R>>
startxref
${l}
%%EOF`),new Blob(e,{type:"application/pdf"})}var ku=`.t3w{--k:#0f2530;position:relative;display:grid;grid-template-columns:minmax(330px,390px) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto auto;min-height:max(600px,min(84svh,820px));background:#0f2530;color:#fff;font:400 18px/1.5 Anek,sans-serif;text-align:left}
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

.t3st{display:grid;gap:8px}.t3st b{font-weight:600}.t3st .t3q{margin:0}.t3st p{margin:0}
`;function Mm(n,t=.5){let i=300/Math.max(n.naturalWidth||n.width,n.naturalHeight||n.height),s=Math.round((n.naturalWidth||n.width)*i),r=Math.round((n.naturalHeight||n.height)*i),o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d",{willReadFrequently:!0});a.fillStyle="#fff",a.fillRect(0,0,s,r),a.imageSmoothingQuality="high",a.drawImage(n,0,0,s,r);let l=a.getImageData(0,0,s,r).data,h=new Uint8Array(s*r),c=new Float64Array(256);for(let D=0;D<h.length;D++)h[D]=l[D*4]*.3+l[D*4+1]*.59+l[D*4+2]*.11,c[h[D]]++;let f=0;for(let D=0;D<256;D++)f+=D*c[D];let u=0,d=0,x=-1,p=128;for(let D=0;D<256;D++){if(d+=c[D],!d)continue;let B=h.length-d;if(!B)break;u+=D*c[D];let z=d*B*(u/d-(f-u)/B)**2;z>x&&(x=z,p=D)}p=Math.min(215,p*(.62+t*.8));let m=new Uint8Array(s*r);for(let D=0;D<m.length;D++)m[D]=h[D]<p?1:0;let g=Math.round(9+(1-t)*10),y=new Uint8Array(s*r),M=(D,B)=>D>=0&&B>=0&&D<s&&B<r&&m[B*s+D];for(let D=0;D<r;D++)for(let B=0;B<s;){if(!m[D*s+B]){B++;continue}let z=B;for(;z<s&&m[D*s+z];)z++;if(z-B>=g)for(let $=B;$<z;$++)(M($,D-1)||M($,D+1))&&(y[D*s+$]=1);B=z}for(let D=0;D<s;D++)for(let B=0;B<r;){if(!m[B*s+D]){B++;continue}let z=B;for(;z<r&&m[z*s+D];)z++;if(z-B>=g)for(let $=B;$<z;$++)(M(D-1,$)||M(D+1,$))&&(y[$*s+D]=1);B=z}let _=new Int32Array(s*r),b=[];for(let D=0;D<y.length;D++)if(y[D]&&!_[D]){let B=[D],z=b.length+1;_[D]=z;let $=0,pt=s,bt=r,_t=0,at=0;for(;B.length;){let Tt=B.pop(),At=Tt%s,Et=(Tt-At)/s;$++,pt=Math.min(pt,At),_t=Math.max(_t,At),bt=Math.min(bt,Et),at=Math.max(at,Et);for(let xt=-2;xt<=2;xt++)for(let Ut=-2;Ut<=2;Ut++){let ae=At+Ut,zt=Et+xt,Kt=zt*s+ae;ae>=0&&zt>=0&&ae<s&&zt<r&&y[Kt]&&!_[Kt]&&(_[Kt]=z,B.push(Kt))}}b.push({n:z,c:$,a:pt,b:bt,e:_t,f:at})}if(!b.length)return null;b.sort((D,B)=>(B.e-B.a)*(B.f-B.b)-(D.e-D.a)*(D.f-D.b));let w=b[0],v=w.a,S=w.b,I=w.e+1,R=w.f+1,O=I-v,H=R-S;if(O<50||H<50)return null;let F=new Set(b.filter(D=>D.c>=16&&D.a>=v-2&&D.e<=I+2&&D.b>=S-2&&D.f<=R+2).map(D=>D.n)),W=0;for(let D=0;D<y.length;D++)y[D]&&!F.has(_[D])?y[D]=0:W+=y[D];let q=W/(O*H);if(q<.015||q>.42)return null;let k=[];for(let D=S;D<R;D++)for(let B=v;B<I;B++){if(!y[D*s+B])continue;let z=1;for(;B+z<I&&y[D*s+B+z];)z++;let $=1;for(;D+$<R&&y[(D+$)*s+B];)$++;let pt=1,bt=1;if(z>=$)for(pt=z;D+bt<R;bt++){let _t=0;for(;_t<pt&&y[(D+bt)*s+B+_t];)_t++;if(_t<pt)break}else for(bt=$;B+pt<I;pt++){let _t=0;for(;_t<bt&&y[(D+_t)*s+B+pt];)_t++;if(_t<bt)break}for(let _t=0;_t<bt;_t++)for(let at=0;at<pt;at++)y[(D+_t)*s+B+at]=0;pt*bt>=3&&k.push([B-v,D-S,pt,bt])}return k.length<4?null:(k.sort((D,B)=>B[2]*B[3]-D[2]*D[3]),{walls:`${O},${H};`+k.slice(0,420).map(D=>D.join(",")).join(";"),crop:[v/s,S/r,O/s,H/r].map(D=>+D.toFixed(4)).join(","),n:k.length})}var wm=new Uint8Array(4097);for(let n=0;n<=4096;n++){let t=n/4096;wm[n]=Math.round(255*(t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055))}var Ts=n=>wm[n<=0?0:n>=1?4096:n*4096|0],ni=1024,kc=class{constructor(){this.soft=!0,this.domElement=document.createElement("canvas"),this.g=this.domElement.getContext("2d"),this.b=document.createElement("canvas"),this.bg=this.b.getContext("2d"),this.shadowMap={needsUpdate:!0},this.pr=1,this.w=this.h=1,this.sz=new Float32Array(ni*ni),this.vp=new ye,this.sv=new ye,this.hi=0,this.tx=new WeakMap}setPixelRatio(t){this.pr=t}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e;let i=Math.min(this.pr,1.25);this.domElement.width=Math.round(t*i),this.domElement.height=Math.round(e*i)}dispose(){clearTimeout(this.hi),this.dead=1}forceContextLoss(){}render(t,e,i){clearTimeout(this.hi);let s=performance.now(),r=this.domElement.width,o=this.domElement.height,a=i?Math.min(1,Math.sqrt(11e5/(r*o))):Math.min(1,Math.sqrt((this.last>90?6e4:13e4)/(r*o)));this.draw(t,e,Math.max(8,Math.round(r*a)),Math.max(8,Math.round(o*a)),i),i||(this.last=performance.now()-s,this.hi=setTimeout(()=>this.dead||this.render(t,e,1),140)),this.g.imageSmoothingQuality="high",this.g.drawImage(this.b,0,0,r,o)}tex(t){let e=t.map,i=e?.image;if(!i||!(i.width||i.naturalWidth))return null;let s=e.version,r=this.tx.get(e);if(r&&r.v===s)return r;let o=Math.min(1024,i.naturalWidth||i.width),a=Math.round(o*(i.naturalHeight||i.height)/(i.naturalWidth||i.width)),l=document.createElement("canvas");l.width=o,l.height=a;let h=l.getContext("2d",{willReadFrequently:!0});h.drawImage(i,0,0,o,a);let c=[{w:o,h:a,d:h.getImageData(0,0,o,a).data}],f=e.wrapS===1e3;if(f)for(let d=o>>1,x=a>>1;d>=4;d>>=1,x>>=1){let p=document.createElement("canvas");p.width=d,p.height=x;let m=p.getContext("2d",{willReadFrequently:!0});m.imageSmoothingQuality="high",m.drawImage(l,0,0,d,x),c.push({w:d,h:x,d:m.getImageData(0,0,d,x).data})}let u={v:s,w:o,h:a,d:c[0].d,lv:c,rp:f,rx:e.repeat.x,ry:e.repeat.y,ox:e.offset.x,oy:e.offset.y};return this.tx.set(e,u),u}draw(t,e,i,s,r){(this.W!==i||this.H!==s)&&(this.W=this.b.width=i,this.H=this.b.height=s,this.z=new Float32Array(i*s),this.im=this.bg.createImageData(i,s),this.px=new Uint32Array(this.im.data.buffer)),t.updateMatrixWorld(),e.updateMatrixWorld(),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let{z:o,px:a}=this,l=t.userData,h=l.sun,c=new st().subVectors(h.position,h.target.position).normalize(),f=new ee(l.top),u=new ee(l.low),d=new st(0,0,-1).applyQuaternion(e.quaternion),x=Math.asin(d.y),p=Math.tan(e.fov*Math.PI/360);for(let R=0;R<s;R++){let O=Math.sin(x+Math.atan((1-2*R/s)*p)),H=Math.pow(Math.min(1,Math.max(0,O*1.27)),.6),F=4278190080|Ts(u.b+(f.b-u.b)*H)<<16|Ts(u.g+(f.g-u.g)*H)<<8|Ts(u.r+(f.r-u.r)*H);a.fill(F,R*i,R*i+i)}o.fill(0);let m=[],g=[];if(t.traverseVisible(R=>{R.isMesh&&R.material.side!==1&&(R.material.transparent?g:m).push(R)}),this.shadowMap.needsUpdate&&(r||!this.s1)){this.s1=1,this.shadowMap.needsUpdate=!1;let R=h.shadow.camera;R.position.copy(h.position),R.lookAt(h.target.position),R.updateMatrixWorld(),this.sv.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),this.sz.fill(-9);for(let O of m)O.castShadow&&this.shade(O)}let y=t.fog,M=l.hemi,_=M.color,b=M.groundColor,w=M.intensity*(l.night?.45:1)/Math.PI,v=h.intensity/Math.PI,S=l.night?.1:t.environmentIntensity*.5,I={L:c,hi:w,si:v,sk:_,gd:b,sc:h.color,env:S,top:f,low:u,F:y};for(let R of m)this.mesh(R,i,s,I,1,e);for(let R of g)this.mesh(R,i,s,I,R.material.opacity,e);this.bg.putImageData(this.im,0,0)}shade(t){let e=t.geometry.attributes.position,i=t.geometry.index.array,s=new ye().multiplyMatrices(this.sv,t.matrixWorld).elements,r=e.count,o=e.array,a=new Float32Array(r),l=new Float32Array(r),h=new Float32Array(r),c=this.sz;for(let f=0;f<r;f++){let u=o[f*3],d=o[f*3+1],x=o[f*3+2];a[f]=(s[0]*u+s[4]*d+s[8]*x+s[12]+1)*ni/2,l[f]=(s[1]*u+s[5]*d+s[9]*x+s[13]+1)*ni/2,h[f]=-(s[2]*u+s[6]*d+s[10]*x+s[14])}for(let f=0;f<i.length;f+=3){let u=i[f],d=i[f+1],x=i[f+2],p=a[u],m=l[u],g=a[d],y=l[d],M=a[x],_=l[x],b=(g-p)*(_-m)-(M-p)*(y-m);if(b<=0)continue;let w=Math.max(0,Math.ceil(Math.min(p,g,M)-.5)),v=Math.min(ni-1,Math.floor(Math.max(p,g,M)-.5)),S=Math.max(0,Math.ceil(Math.min(m,y,_)-.5)),I=Math.min(ni-1,Math.floor(Math.max(m,y,_)-.5));for(let R=S;R<=I;R++)for(let O=w;O<=v;O++){let H=O+.5,F=R+.5,W=((g-H)*(_-F)-(M-H)*(y-F))/b,q=((M-H)*(m-F)-(p-H)*(_-F))/b,k=1-W-q;if(W<0||q<0||k<0)continue;let D=W*h[u]+q*h[d]+k*h[x],B=R*ni+O;D>c[B]&&(c[B]=D)}}}mesh(t,e,i,s,r,o){let a=t.isInstancedMesh?t.count:1,l=new ye,h=new ye,c=new ee;for(let f=0;f<a;f++)t.isInstancedMesh&&(t.getMatrixAt(f,l),h.multiplyMatrices(t.matrixWorld,l),t.getColorAt(f,c)),this.tri(t,t.isInstancedMesh?h:t.matrixWorld,t.isInstancedMesh?c:t.material.color,e,i,s,r,o)}tri(t,e,i,s,r,o,a,l){let h=t.geometry,c=h.attributes.position.array,f=h.attributes.normal.array,u=h.attributes.uv?.array,d=h.index.array,x=c.length/3,p=new ye().multiplyMatrices(this.vp,e).elements,m=e.elements,g=new ye().multiplyMatrices(this.sv,e).elements,y=t.material,M=y.isMeshBasicMaterial,_=this.tex(y),{z:b,px:w,sz:v}=this,{L:S,F:I}=o,R=y.emissive,O=y.emissiveIntensity||0,H=y.metalness||0,F=y.alphaTest>0,W=2*Math.tan(l.fov*Math.PI/360)/r,q=H>.6,k=this.vx?.length>=x*7?this.vx:this.vx=new Float32Array(x*7),D=y.side===2,B=t.receiveShadow&&!M;for(let Tt=0;Tt<x;Tt++){let At=c[Tt*3],Et=c[Tt*3+1],xt=c[Tt*3+2],Ut=Tt*7;k[Ut]=p[0]*At+p[4]*Et+p[8]*xt+p[12],k[Ut+1]=p[1]*At+p[5]*Et+p[9]*xt+p[13],k[Ut+2]=p[3]*At+p[7]*Et+p[11]*xt+p[15],k[Ut+3]=(g[0]*At+g[4]*Et+g[8]*xt+g[12]+1)*ni/2,k[Ut+4]=(g[1]*At+g[5]*Et+g[9]*xt+g[13]+1)*ni/2,k[Ut+5]=-(g[2]*At+g[6]*Et+g[10]*xt+g[14])}let z=[],$=l.near,pt=I.color.r,bt=I.color.g,_t=I.color.b,at=1/(I.far-I.near);for(let Tt=0;Tt<d.length;Tt+=3){let At=[d[Tt],d[Tt+1],d[Tt+2]],Et=k[At[0]*7+2],xt=k[At[1]*7+2],Ut=k[At[2]*7+2];if(Et<$&&xt<$&&Ut<$)continue;if(Et>=$&&xt>=$&&Ut>=$){let N=At[0]*7,Q=At[1]*7,K=At[2]*7,rt=k[N]/Et,ft=k[N+1]/Et,it=k[Q]/xt,nt=k[Q+1]/xt,gt=k[K]/Ut,Pt=k[K+1]/Ut;if(rt>1&&it>1&&gt>1||rt<-1&&it<-1&&gt<-1||ft>1&&nt>1&&Pt>1||ft<-1&&nt<-1&&Pt<-1||!D&&(it-rt)*(Pt-ft)-(gt-rt)*(nt-ft)<=0)continue}z.length=0;let ae=N=>{let Q=N*7;return[k[Q],k[Q+1],k[Q+2],k[Q+3],k[Q+4],k[Q+5],_?u[N*2]:0,_?u[N*2+1]:0]},zt=At.map(ae);for(let N=0;N<3;N++){let Q=zt[N],K=zt[(N+1)%3];if(Q[2]>=$&&z.push(Q),Q[2]>=$!=K[2]>=$){let rt=($-Q[2])/(K[2]-Q[2]);z.push(Q.map((ft,it)=>ft+(K[it]-ft)*rt))}}let Kt=At[0]*3,de=At[1]*3,qt=At[2]*3,Se=f[Kt]+f[de]+f[qt],Ae=f[Kt+1]+f[de+1]+f[qt+1],Pe=f[Kt+2]+f[de+2]+f[qt+2],_e=m[0]*Se+m[4]*Ae+m[8]*Pe,xe=m[1]*Se+m[5]*Ae+m[9]*Pe,Le=m[2]*Se+m[6]*Ae+m[10]*Pe,Ne=Math.hypot(_e,xe,Le)||1;_e/=Ne,xe/=Ne,Le/=Ne;let Fe=Math.max(0,_e*S.x+xe*S.y+Le*S.z),en=xe*.5+.5,T=i.r,G=i.g,et=i.b,j,V,ht,ct=0,ut=0,E=0;if(M)j=T,V=G,ht=et;else{let N=q?.55:1,Q=o.env*(.55+.45*en),K=o.hi;j=T*N*((o.gd.r+(o.sk.r-o.gd.r)*en)*K+Q),V=G*N*((o.gd.g+(o.sk.g-o.gd.g)*en)*K+Q),ht=et*N*((o.gd.b+(o.sk.b-o.gd.b)*en)*K+Q),q&&(j+=o.low.r*T*.35,V+=o.low.g*G*.35,ht+=o.low.b*et*.35);let rt=o.si*Fe*N;ct=T*rt*o.sc.r,ut=G*rt*o.sc.g,E=et*rt*o.sc.b,O&&(j+=R.r*O,V+=R.g*O,ht+=R.b*O)}let A=.0016+.004*(1-Fe);for(let N=1;N+1<z.length;N++){let Q=z[0],K=z[N],rt=z[N+1],ft=1/Q[2],it=(Q[0]*ft+1)*s/2,nt=(1-Q[1]*ft)*r/2,gt=1/K[2],Pt=(K[0]*gt+1)*s/2,U=(1-K[1]*gt)*r/2,ot=1/rt[2],mt=(rt[0]*ot+1)*s/2,St=(1-rt[1]*ot)*r/2,Lt=(Pt-it)*(St-nt)-(mt-it)*(U-nt);if(Lt>0){if(!D)continue;[K,rt]=[rt,K],[gt,ot]=[ot,gt],[Pt,mt]=[mt,Pt],[U,St]=[St,U],Lt=-Lt}if(Lt>-.01)continue;let Dt=Math.max(0,Math.ceil(Math.min(nt,U,St)-.5)),Qt=Math.min(r-1,Math.floor(Math.max(nt,U,St)-.5)),vt=Math.max(0,Math.ceil(Math.min(it,Pt,mt)-.5)),ne=Math.min(s-1,Math.floor(Math.max(it,Pt,mt)-.5)),$t=1/Lt,Ot=(U-St)*$t,pe=(St-nt)*$t;for(let He=Dt;He<=Qt;He++){let Ze=He+.5,xn=vt+.5,gi=((Pt-xn)*(St-Ze)-(mt-xn)*(U-Ze))*$t,Nn=((mt-xn)*(nt-Ze)-(it-xn)*(St-Ze))*$t,_n=He*s+vt;for(let fs=vt;fs<=ne;fs++,_n++,gi+=Ot,Nn+=pe){let xi=1-gi-Nn;if(gi<0||Nn<0||xi<0)continue;let zi=gi*ft+Nn*gt+xi*ot;if(zi<=b[_n])continue;let ii=1/zi,re=gi*ft*ii,Fn=Nn*gt*ii,Hn=xi*ot*ii,Un=j,On=V,Pi=ht;if(Fe>0&&!M){let Je=1;if(B){let Ln=re*Q[3]+Fn*K[3]+Hn*rt[3],kn=re*Q[4]+Fn*K[4]+Hn*rt[4];if(Ln>1&&kn>1&&Ln<ni-2&&kn<ni-2){let Zn=re*Q[5]+Fn*K[5]+Hn*rt[5]+A,Wn=(kn|0)*ni+(Ln|0);Je=((Zn>=v[Wn])+(Zn>=v[Wn+1])+(Zn>=v[Wn+ni])+(Zn>=v[Wn+ni+1]))/4}}Un+=ct*Je,On+=ut*Je,Pi+=E*Je}if(_){let Je=re*Q[6]+Fn*K[6]+Hn*rt[6],Ln=re*Q[7]+Fn*K[7]+Hn*rt[7];Je=Je*_.rx+_.ox,Ln=1-(Ln*_.ry+_.oy);let kn=_;_.rp&&(Je-=Math.floor(Je),Ln-=Math.floor(Ln),kn=_.lv[Math.min(_.lv.length-1,Math.max(0,Math.round(Math.log2(ii*_.rx*_.w*W))))|0]);let Zn=(Math.min(kn.h-1,Math.max(0,Ln*kn.h|0))*kn.w+Math.min(kn.w-1,Math.max(0,Je*kn.w|0)))*4,Wn=kn.d;if(F&&Wn[Zn+3]<110)continue;let Cs=P=>(P/=255,P*P*(.3+.7*P)+P*.02);Un*=Cs(Wn[Zn]),On*=Cs(Wn[Zn+1]),Pi*=Cs(Wn[Zn+2])}if(ii>I.near){let Je=Math.min(1,(ii-I.near)*at);Un+=(pt-Un)*Je,On+=(bt-On)*Je,Pi+=(_t-Pi)*Je}if(a<1){let Je=w[_n];w[_n]=4278190080|Ts(Pi)*a+(Je>>16&255)*(1-a)<<16|Ts(On)*a+(Je>>8&255)*(1-a)<<8|Ts(Un)*a+(Je&255)*(1-a)}else b[_n]=zi,w[_n]=4278190080|Ts(Pi)<<16|Ts(On)<<8|Ts(Un)}}}}}};var Bu="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Bc=class{constructor(t,e){this.rn=t,this.N=e,this.n=0;let i=t.getContext();this.ok=!!i.getExtension("EXT_color_buffer_float")||!!i.getExtension("EXT_color_buffer_half_float");let s=!!i.getExtension("EXT_color_buffer_float")&&!!i.getExtension("EXT_float_blend");this.cam=new ar(-1,1,1,-1,0,1),this.q=new Xe(new ci(2,2)),this.q.frustumCulled=!1,this.sc=new rr,this.sc.add(this.q);let r={type:qn,magFilter:pn,minFilter:pn};this.live=new vn(4,4,{...r,samples:4}),this.one=new vn(4,4,r),this.one.depthTexture=new ki(4,4,ui),this.one.depthTexture.minFilter=this.one.depthTexture.magFilter=$e,this.sum=new vn(4,4,{...r,type:s?Xn:qn,magFilter:$e,minFilter:$e,depthBuffer:!1}),this.add=new ti({transparent:!0,blending:Gs,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:null},a:{value:1},P:{value:new ye},I:{value:new ye},r:{value:.8},s:{value:0},k:{value:.8}},vertexShader:Bu,fragmentShader:`varying vec2 u;uniform sampler2D t,d;uniform float a,r,s,k;uniform mat4 P,I;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 V(vec2 q){float z=texture2D(d,q).r;vec4 p=I*vec4(vec3(q,z)*2.-1.,1.);return p.xyz/p.w;}
void main(){vec4 c=texture2D(t,u);float z=texture2D(d,u).r;float o=0.;if(z<.99999){vec3 p=V(u);vec2 e=1./vec2(textureSize(d,0));vec3 l=V(u-vec2(e.x,0.)),R=V(u+vec2(e.x,0.)),b=V(u-vec2(0.,e.y)),T=V(u+vec2(0.,e.y));vec3 dx=abs(l.z-p.z)<abs(R.z-p.z)?p-l:R-p,dy=abs(b.z-p.z)<abs(T.z-p.z)?p-b:T-p;vec3 n=normalize(cross(dx,dy));
for(int i=0;i<5;i++){float f=float(i)+s*5.;float x=h(u*913.+f*.137),y=h(u*571.+f*.291+3.),w=h(u*337.+f*.417+7.);float th=6.28318*x,ph=acos(2.*y-1.);vec3 q=vec3(sin(ph)*cos(th),sin(ph)*sin(th),cos(ph));q=normalize(q+n*1.02);float L=r*(.05+w*w);vec3 S=p+n*.012*max(1.,-p.z*.05)+q*L;vec4 g=P*vec4(S,1.);vec2 v=g.xy/g.w*.5+.5;if(v.x<0.||v.y<0.||v.x>1.||v.y>1.)continue;float D=V(v).z;if(D>S.z+.004*-p.z*.12+.004&&D-S.z<r*1.3)o+=1.;}}
float A=1.-k*o/5.;gl_FragColor=vec4(min(c.rgb,vec3(24.))*A,a);}`}),this.out=new ti({blending:Qi,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},v:{value:.16},b:{value:0},q:{value:null},x:{value:new le(1,1)}},vertexShader:Bu,fragmentShader:`varying vec2 u;uniform sampler2D t,q;uniform float v,b;uniform vec2 x;void main(){vec3 c=texture2D(t,u).rgb;if(b>0.)c+=min(texture2D(q,u).rgb,vec3(1.6))*b;float g=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(g),c,1.0);c*=1.05;c=mix(c,c*c*(3.-2.*min(c,vec3(1.))),.18*step(max(c.r,max(c.g,c.b)),1.));vec2 q=u-.5;c*=1.-v*smoothstep(.25,.95,dot(q,q)*2.);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}glow(t){if(!this.out.uniforms.b.value)return;let e={type:qn,magFilter:pn,minFilter:pn,depthBuffer:!1},i=Math.max(8,Math.round(this.w/5)),s=Math.max(8,Math.round(this.h/5));this.g1||(this.g1=new vn(i,s,e),this.g2=new vn(i,s,e),this.blur=new ti({blending:Qi,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new le},m:{value:0}},vertexShader:Bu,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 d;uniform float m;void main(){vec3 c=vec3(0.);if(m>.5){for(int i=0;i<4;i++)for(int j=0;j<4;j++)c+=min(max(texture2D(t,u+(vec2(float(i),float(j))-1.5)*d).rgb-.7,0.),vec3(3.));c/=16.;}else{float s=0.;for(int i=-6;i<=6;i++){float f=float(i),w=exp(-f*f/14.);c+=texture2D(t,u+d*f).rgb*w;s+=w;}c/=s;}gl_FragColor=vec4(c,1.);}"})),(this.g1.width!==i||this.g1.height!==s)&&(this.g1.setSize(i,s),this.g2.setSize(i,s));let r=this.blur.uniforms,o=(a,l,h,c,f)=>{r.t.value=a,r.d.value.set(l,h),r.m.value=c,this.pass(this.blur,f)};o(t,1.25/this.w,1.25/this.h,1,this.g1),o(this.g1.texture,1/i,0,0,this.g2),o(this.g2.texture,0,1/s,0,this.g1),o(this.g1.texture,2.2/i,0,0,this.g2),o(this.g2.texture,0,2.2/s,0,this.g1),this.out.uniforms.q.value=this.g1.texture}size(t,e){for(let i of[this.live,this.one,this.sum])i.setSize(t,e);this.w=t,this.h=e,this.n=0,this.out.uniforms.x.value.set(t,e)}pass(t,e,i=!0){let{rn:s}=this,r=s.autoClear,o=s.shadowMap.needsUpdate;s.shadowMap.needsUpdate=!1,this.q.material=t,s.autoClear=i,s.setRenderTarget(e),s.render(this.sc,this.cam),s.autoClear=r,s.shadowMap.needsUpdate=o}move(t,e){let{rn:i}=this;this.n=0,i.setRenderTarget(this.live),i.clear(),i.render(t,e),this.glow(this.live.texture),this.out.uniforms.t.value=this.live.texture,this.pass(this.out,null)}step(t,e,i,s){if(!this.ok||this.n>=this.N)return!1;let{rn:r}=this,o=this.n,a=this.add.uniforms,l=(h,c)=>{let f=1,u=0;for(;h;)f/=c,u+=f*(h%c),h=Math.floor(h/c);return u};return i(o,this.N,l),e.setViewOffset(this.w,this.h,l(o+1,2)-.5,l(o+1,3)-.5,this.w,this.h),r.shadowMap.needsUpdate=!0,r.setRenderTarget(this.one),r.clear(),r.render(t,e),a.t.value=this.one.texture,a.d.value=this.one.depthTexture,a.P.value.copy(e.projectionMatrix),a.I.value.copy(e.projectionMatrixInverse),a.a.value=1/(o+1),a.s.value=o,a.r.value=s,e.clearViewOffset(),this.pass(this.add,this.sum,!1),this.n++,this.n<this.N}show(){this.glow(this.sum.texture),this.out.uniforms.t.value=this.sum.texture,this.pass(this.out,null)}dispose(){this.g1?.dispose(),this.g2?.dispose(),this.blur?.dispose();for(let t of[this.live,this.one,this.sum])t.depthTexture?.dispose(),t.dispose();this.add.dispose(),this.out.dispose(),this.q.geometry.dispose()}};var Ju=(n,t,e)=>{if(!t.has(n))throw TypeError("Cannot "+e)},J=(n,t,e)=>(Ju(n,t,"read from private field"),e?e.call(n):t.get(n)),we=(n,t,e)=>{if(t.has(n))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(n):t.set(n,e)},In=(n,t,e,i)=>(Ju(n,t,"write to private field"),i?i.call(n,e):t.set(n,e),e),dy=(n,t,e,i)=>({set _(s){In(n,t,s,e)},get _(){return J(n,t,i)}}),Ie=(n,t,e)=>(Ju(n,t,"access private method"),e),De=new Uint8Array(8),us=new DataView(De.buffer),Mn=n=>[(n%256+256)%256],Oe=n=>(us.setUint16(0,n,!1),[De[0],De[1]]),py=n=>(us.setInt16(0,n,!1),[De[0],De[1]]),Tm=n=>(us.setUint32(0,n,!1),[De[1],De[2],De[3]]),Xt=n=>(us.setUint32(0,n,!1),[De[0],De[1],De[2],De[3]]),my=n=>(us.setInt32(0,n,!1),[De[0],De[1],De[2],De[3]]),yr=n=>(us.setUint32(0,Math.floor(n/2**32),!1),us.setUint32(4,n,!1),[De[0],De[1],De[2],De[3],De[4],De[5],De[6],De[7]]),Ku=n=>(us.setInt16(0,2**8*n,!1),[De[0],De[1]]),cs=n=>(us.setInt32(0,2**16*n,!1),[De[0],De[1],De[2],De[3]]),zu=n=>(us.setInt32(0,2**30*n,!1),[De[0],De[1],De[2],De[3]]),Ii=(n,t=!1)=>{let e=Array(n.length).fill(null).map((i,s)=>n.charCodeAt(s));return t&&e.push(0),e},$c=n=>n&&n[n.length-1],ju=n=>{let t;for(let e of n)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},hs=(n,t,e=!0)=>{let i=n*t;return e?Math.round(i):i},Am=n=>{let t=n*(Math.PI/180),e=Math.cos(t),i=Math.sin(t);return[e,i,0,-i,e,0,0,0,1]},Em=Am(0),Cm=n=>[cs(n[0]),cs(n[1]),zu(n[2]),cs(n[3]),cs(n[4]),zu(n[5]),cs(n[6]),cs(n[7]),zu(n[8])],ga=n=>!n||typeof n!="object"?n:Array.isArray(n)?n.map(ga):Object.fromEntries(Object.entries(n).map(([t,e])=>[t,ga(e)])),mo=n=>n>=0&&n<2**32,mn=(n,t,e)=>({type:n,contents:t&&new Uint8Array(t.flat(10)),children:e}),je=(n,t,e,i,s)=>mn(n,[Mn(t),Tm(e),i??[]],s),gy=n=>{let t=512;return n.fragmented?mn("ftyp",[Ii("iso5"),Xt(t),Ii("iso5"),Ii("iso6"),Ii("mp41")]):mn("ftyp",[Ii("isom"),Xt(t),Ii("isom"),n.holdsAvc?Ii("avc1"):[],Ii("mp41")])},Vu=n=>({type:"mdat",largeSize:n}),xy=n=>({type:"free",size:n}),zc=(n,t,e=!1)=>mn("moov",null,[_y(t,n),...n.map(i=>vy(i,t)),e?Jy(n):null]),_y=(n,t)=>{let e=hs(Math.max(0,...t.filter(o=>o.samples.length>0).map(o=>{let a=ju(o.samples);return a.presentationTimestamp+a.duration})),Wu),i=Math.max(...t.map(o=>o.id))+1,s=!mo(n)||!mo(e),r=s?yr:Xt;return je("mvhd",+s,0,[r(n),r(n),Xt(Wu),r(e),cs(1),Ku(1),Array(10).fill(0),Cm(Em),Array(24).fill(0),Xt(i)])},vy=(n,t)=>mn("trak",null,[yy(n,t),by(n,t)]),yy=(n,t)=>{let e=ju(n.samples),i=hs(e?e.presentationTimestamp+e.duration:0,Wu),s=!mo(t)||!mo(i),r=s?yr:Xt,o;return n.info.type==="video"?o=typeof n.info.rotation=="number"?Am(n.info.rotation):n.info.rotation:o=Em,je("tkhd",+s,3,[r(t),r(t),Xt(n.id),Xt(0),r(i),Array(8).fill(0),Oe(0),Oe(0),Ku(n.info.type==="audio"?1:0),Oe(0),Cm(o),cs(n.info.type==="video"?n.info.width:0),cs(n.info.type==="video"?n.info.height:0)])},by=(n,t)=>mn("mdia",null,[My(n,t),wy(n.info.type==="video"?"vide":"soun"),Sy(n)]),My=(n,t)=>{let e=ju(n.samples),i=hs(e?e.presentationTimestamp+e.duration:0,n.timescale),s=!mo(t)||!mo(i),r=s?yr:Xt;return je("mdhd",+s,0,[r(t),r(t),Xt(n.timescale),r(i),Oe(21956),Oe(0)])},wy=n=>je("hdlr",0,0,[Ii("mhlr"),Ii(n),Xt(0),Xt(0),Xt(0),Ii("mp4-muxer-hdlr",!0)]),Sy=n=>mn("minf",null,[n.info.type==="video"?Ty():Ay(),Ey(),Iy(n)]),Ty=()=>je("vmhd",0,1,[Oe(0),Oe(0),Oe(0),Oe(0)]),Ay=()=>je("smhd",0,0,[Oe(0),Oe(0)]),Ey=()=>mn("dinf",null,[Cy()]),Cy=()=>je("dref",0,0,[Xt(1)],[Ry()]),Ry=()=>je("url ",0,1),Iy=n=>{let t=n.compositionTimeOffsetTable.length>1||n.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return mn("stbl",null,[Py(n),Wy(n),$y(n),Xy(n),qy(n),Yy(n),t?Zy(n):null])},Py=n=>je("stsd",0,0,[Xt(1)],[n.info.type==="video"?Ly(ob[n.info.codec],n):Vy(lb[n.info.codec],n)]),Ly=(n,t)=>mn(n,[Array(6).fill(0),Oe(1),Oe(0),Oe(0),Array(12).fill(0),Oe(t.info.width),Oe(t.info.height),Xt(4718592),Xt(4718592),Xt(0),Oe(1),Array(32).fill(0),Oe(24),py(65535)],[ab[t.info.codec](t),t.info.decoderConfig.colorSpace?Uy(t):null]),Dy={bt709:1,bt470bg:5,smpte170m:6},Ny={bt709:1,smpte170m:6,"iec61966-2-1":13},Fy={rgb:0,bt709:1,bt470bg:5,smpte170m:6},Uy=n=>mn("colr",[Ii("nclx"),Oe(Dy[n.info.decoderConfig.colorSpace.primaries]),Oe(Ny[n.info.decoderConfig.colorSpace.transfer]),Oe(Fy[n.info.decoderConfig.colorSpace.matrix]),Mn((n.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),Oy=n=>n.info.decoderConfig&&mn("avcC",[...new Uint8Array(n.info.decoderConfig.description)]),ky=n=>n.info.decoderConfig&&mn("hvcC",[...new Uint8Array(n.info.decoderConfig.description)]),By=n=>{if(!n.info.decoderConfig)return null;let t=n.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),i=Number(e[1]),s=Number(e[2]),a=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return je("vpcC",1,0,[Mn(i),Mn(s),Mn(a),Mn(2),Mn(2),Mn(2),Oe(0)])},zy=()=>{let e=(1<<7)+1;return mn("av1C",[e,0,0,0])},Vy=(n,t)=>mn(n,[Array(6).fill(0),Oe(1),Oe(0),Oe(0),Xt(0),Oe(t.info.numberOfChannels),Oe(16),Oe(0),Oe(0),cs(t.info.sampleRate)],[cb[t.info.codec](t)]),Gy=n=>{let t=new Uint8Array(n.info.decoderConfig.description);return je("esds",0,0,[Xt(58753152),Mn(32+t.byteLength),Oe(1),Mn(0),Xt(75530368),Mn(18+t.byteLength),Mn(64),Mn(21),Tm(0),Xt(130071),Xt(130071),Xt(92307584),Mn(t.byteLength),...t,Xt(109084800),Mn(1),Mn(2)])},Hy=n=>{let t=3840,e=0,i=n.info.decoderConfig?.description;if(i){if(i.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(i)?new DataView(i.buffer,i.byteOffset,i.byteLength):new DataView(i);t=s.getUint16(10,!0),e=s.getInt16(14,!0)}return mn("dOps",[Mn(0),Mn(n.info.numberOfChannels),Oe(t),Xt(n.info.sampleRate),Ku(e),Mn(0)])},Wy=n=>je("stts",0,0,[Xt(n.timeToSampleTable.length),n.timeToSampleTable.map(t=>[Xt(t.sampleCount),Xt(t.sampleDelta)])]),$y=n=>{if(n.samples.every(e=>e.type==="key"))return null;let t=[...n.samples.entries()].filter(([,e])=>e.type==="key");return je("stss",0,0,[Xt(t.length),t.map(([e])=>Xt(e+1))])},Xy=n=>je("stsc",0,0,[Xt(n.compactlyCodedChunkTable.length),n.compactlyCodedChunkTable.map(t=>[Xt(t.firstChunk),Xt(t.samplesPerChunk),Xt(1)])]),qy=n=>je("stsz",0,0,[Xt(0),Xt(n.samples.length),n.samples.map(t=>Xt(t.size))]),Yy=n=>n.finalizedChunks.length>0&&$c(n.finalizedChunks).offset>=2**32?je("co64",0,0,[Xt(n.finalizedChunks.length),n.finalizedChunks.map(t=>yr(t.offset))]):je("stco",0,0,[Xt(n.finalizedChunks.length),n.finalizedChunks.map(t=>Xt(t.offset))]),Zy=n=>je("ctts",0,0,[Xt(n.compositionTimeOffsetTable.length),n.compositionTimeOffsetTable.map(t=>[Xt(t.sampleCount),Xt(t.sampleCompositionTimeOffset)])]),Jy=n=>mn("mvex",null,n.map(Ky)),Ky=n=>je("trex",0,0,[Xt(n.id),Xt(1),Xt(0),Xt(0),Xt(0)]),Sm=(n,t)=>mn("moof",null,[jy(n),...t.map(Qy)]),jy=n=>je("mfhd",0,0,[Xt(n)]),Rm=n=>{let t=0,e=0,i=0,s=0,r=n.type==="delta";return e|=+r,r?t|=1:t|=2,t<<24|e<<16|i<<8|s},Qy=n=>mn("traf",null,[tb(n),eb(n),nb(n)]),tb=n=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=n.currentChunk.samples[1]??n.currentChunk.samples[0],i={duration:e.timescaleUnitsToNextSample,size:e.size,flags:Rm(e)};return je("tfhd",0,t,[Xt(n.id),Xt(i.duration),Xt(i.size),Xt(i.flags)])},eb=n=>je("tfdt",1,0,[yr(hs(n.currentChunk.startTimestamp,n.timescale))]),nb=n=>{let t=n.currentChunk.samples.map(p=>p.timescaleUnitsToNextSample),e=n.currentChunk.samples.map(p=>p.size),i=n.currentChunk.samples.map(Rm),s=n.currentChunk.samples.map(p=>hs(p.presentationTimestamp-p.decodeTimestamp,n.timescale)),r=new Set(t),o=new Set(e),a=new Set(i),l=new Set(s),h=a.size===2&&i[0]!==i[1],c=r.size>1,f=o.size>1,u=!h&&a.size>1,d=l.size>1||[...l].some(p=>p!==0),x=0;return x|=1,x|=4*+h,x|=256*+c,x|=512*+f,x|=1024*+u,x|=2048*+d,je("trun",1,x,[Xt(n.currentChunk.samples.length),Xt(n.currentChunk.offset-n.currentChunk.moofOffset||0),h?Xt(i[0]):[],n.currentChunk.samples.map((p,m)=>[c?Xt(t[m]):[],f?Xt(e[m]):[],u?Xt(i[m]):[],d?my(s[m]):[]])])},ib=n=>mn("mfra",null,[...n.map(sb),rb()]),sb=(n,t)=>je("tfra",1,0,[Xt(n.id),Xt(63),Xt(n.finalizedChunks.length),n.finalizedChunks.map(i=>[yr(hs(i.startTimestamp,n.timescale)),yr(i.moofOffset),Xt(t+1),Xt(1),Xt(1)])]),rb=()=>je("mfro",0,0,[Xt(0)]),ob={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},ab={avc:Oy,hevc:ky,vp9:By,av1:zy},lb={aac:"mp4a",opus:"Opus"},cb={aac:Gy,opus:Hy};var Kc=class{},Qu=class extends Kc{constructor(){super(...arguments),this.buffer=null}},Im=class extends Kc{constructor(n){if(super(),this.options=n,typeof n!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(n.onData){if(typeof n.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(n.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(n.chunked!==void 0&&typeof n.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(n.chunkSize!==void 0&&(!Number.isInteger(n.chunkSize)||n.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},hb=class extends Kc{constructor(n,t){if(super(),this.stream=n,this.options=t,!(n instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},mr,uo,Pm=class{constructor(){this.pos=0,we(this,mr,new Uint8Array(8)),we(this,uo,new DataView(J(this,mr).buffer)),this.offsets=new WeakMap}seek(n){this.pos=n}writeU32(n){J(this,uo).setUint32(0,n,!1),this.write(J(this,mr).subarray(0,4))}writeU64(n){J(this,uo).setUint32(0,Math.floor(n/2**32),!1),J(this,uo).setUint32(4,n,!1),this.write(J(this,mr).subarray(0,8))}writeAscii(n){for(let t=0;t<n.length;t++)J(this,uo).setUint8(t%8,n.charCodeAt(t)),t%8===7&&this.write(J(this,mr));n.length%8!==0&&this.write(J(this,mr).subarray(0,n.length%8))}writeBox(n){if(this.offsets.set(n,this.pos),n.contents&&!n.children)this.writeBoxHeader(n,n.size??n.contents.byteLength+8),this.write(n.contents);else{let t=this.pos;if(this.writeBoxHeader(n,0),n.contents&&this.write(n.contents),n.children)for(let s of n.children)s&&this.writeBox(s);let e=this.pos,i=n.size??e-t;this.seek(t),this.writeBoxHeader(n,i),this.seek(e)}}writeBoxHeader(n,t){this.writeU32(n.largeSize?1:t),this.writeAscii(n.type),n.largeSize&&this.writeU64(t)}measureBoxHeader(n){return 8+(n.largeSize?8:0)}patchBox(n){let t=this.pos;this.seek(this.offsets.get(n)),this.writeBox(n),this.seek(t)}measureBox(n){if(n.contents&&!n.children)return this.measureBoxHeader(n)+n.contents.byteLength;{let t=this.measureBoxHeader(n);if(n.contents&&(t+=n.contents.byteLength),n.children)for(let e of n.children)e&&(t+=this.measureBox(e));return t}}};mr=new WeakMap;uo=new WeakMap;var Vc,vr,ba,pa,Gc,Gu,ub=class extends Pm{constructor(n){super(),we(this,Gc),we(this,Vc,void 0),we(this,vr,new ArrayBuffer(2**16)),we(this,ba,new Uint8Array(J(this,vr))),we(this,pa,0),In(this,Vc,n)}write(n){Ie(this,Gc,Gu).call(this,this.pos+n.byteLength),J(this,ba).set(n,this.pos),this.pos+=n.byteLength,In(this,pa,Math.max(J(this,pa),this.pos))}finalize(){Ie(this,Gc,Gu).call(this,this.pos),J(this,Vc).buffer=J(this,vr).slice(0,Math.max(J(this,pa),this.pos))}};Vc=new WeakMap;vr=new WeakMap;ba=new WeakMap;pa=new WeakMap;Gc=new WeakSet;Gu=function(n){let t=J(this,vr).byteLength;for(;t<n;)t*=2;if(t===J(this,vr).byteLength)return;let e=new ArrayBuffer(t),i=new Uint8Array(e);i.set(J(this,ba),0),In(this,vr,e),In(this,ba,i)};var fb=2**24,db=2,xa,gr,ma,Es,mi,Xc,Hu,tf,Lm,ef,Dm,_a,qc,nf=class extends Pm{constructor(n){super(),we(this,Xc),we(this,tf),we(this,ef),we(this,_a),we(this,xa,void 0),we(this,gr,[]),we(this,ma,void 0),we(this,Es,void 0),we(this,mi,[]),In(this,xa,n),In(this,ma,n.options?.chunked??!1),In(this,Es,n.options?.chunkSize??fb)}write(n){J(this,gr).push({data:n.slice(),start:this.pos}),this.pos+=n.byteLength}flush(){if(J(this,gr).length===0)return;let n=[],t=[...J(this,gr)].sort((e,i)=>e.start-i.start);n.push({start:t[0].start,size:t[0].data.byteLength});for(let e=1;e<t.length;e++){let i=n[n.length-1],s=t[e];s.start<=i.start+i.size?i.size=Math.max(i.size,s.start+s.data.byteLength-i.start):n.push({start:s.start,size:s.data.byteLength})}for(let e of n){e.data=new Uint8Array(e.size);for(let i of J(this,gr))e.start<=i.start&&i.start<e.start+e.size&&e.data.set(i.data,i.start-e.start);J(this,ma)?(Ie(this,Xc,Hu).call(this,e.data,e.start),Ie(this,_a,qc).call(this)):J(this,xa).options.onData?.(e.data,e.start)}J(this,gr).length=0}finalize(){J(this,ma)&&Ie(this,_a,qc).call(this,!0)}};xa=new WeakMap;gr=new WeakMap;ma=new WeakMap;Es=new WeakMap;mi=new WeakMap;Xc=new WeakSet;Hu=function(n,t){let e=J(this,mi).findIndex(a=>a.start<=t&&t<a.start+J(this,Es));e===-1&&(e=Ie(this,ef,Dm).call(this,t));let i=J(this,mi)[e],s=t-i.start,r=n.subarray(0,Math.min(J(this,Es)-s,n.byteLength));i.data.set(r,s);let o={start:s,end:s+r.byteLength};if(Ie(this,tf,Lm).call(this,i,o),i.written[0].start===0&&i.written[0].end===J(this,Es)&&(i.shouldFlush=!0),J(this,mi).length>db){for(let a=0;a<J(this,mi).length-1;a++)J(this,mi)[a].shouldFlush=!0;Ie(this,_a,qc).call(this)}r.byteLength<n.byteLength&&Ie(this,Xc,Hu).call(this,n.subarray(r.byteLength),t+r.byteLength)};tf=new WeakSet;Lm=function(n,t){let e=0,i=n.written.length-1,s=-1;for(;e<=i;){let r=Math.floor(e+(i-e+1)/2);n.written[r].start<=t.start?(e=r+1,s=r):i=r-1}for(n.written.splice(s+1,0,t),(s===-1||n.written[s].end<t.start)&&s++;s<n.written.length-1&&n.written[s].end>=n.written[s+1].start;)n.written[s].end=Math.max(n.written[s].end,n.written[s+1].end),n.written.splice(s+1,1)};ef=new WeakSet;Dm=function(n){let e={start:Math.floor(n/J(this,Es))*J(this,Es),data:new Uint8Array(J(this,Es)),written:[],shouldFlush:!1};return J(this,mi).push(e),J(this,mi).sort((i,s)=>i.start-s.start),J(this,mi).indexOf(e)};_a=new WeakSet;qc=function(n=!1){for(let t=0;t<J(this,mi).length;t++){let e=J(this,mi)[t];if(!(!e.shouldFlush&&!n)){for(let i of e.written)J(this,xa).options.onData?.(e.data.subarray(i.start,i.end),e.start+i.start);J(this,mi).splice(t--,1)}}};var pb=class extends nf{constructor(n){super(new Im({onData:(t,e)=>n.stream.write({type:"write",data:t,position:e}),chunked:!0,chunkSize:n.options?.chunkSize}))}},Wu=1e3,mb=["avc","hevc","vp9","av1"],gb=["aac","opus"],xb=2082844800,_b=["strict","offset","cross-track-offset"],te,he,Yc,pi,Dn,Rn,fo,po,sf,xr,_r,va,$u,Nm,Xu,Fm,rf,Um,qu,Om,of,km,Hc,Yu,ls,As,af,Bm,ya,Zc,Jc,lf,go,Ma,Wc,Zu,zm=class{constructor(n){if(we(this,$u),we(this,Xu),we(this,rf),we(this,qu),we(this,of),we(this,Hc),we(this,ls),we(this,af),we(this,ya),we(this,Jc),we(this,go),we(this,Wc),we(this,te,void 0),we(this,he,void 0),we(this,Yc,void 0),we(this,pi,void 0),we(this,Dn,null),we(this,Rn,null),we(this,fo,Math.floor(Date.now()/1e3)+xb),we(this,po,[]),we(this,sf,1),we(this,xr,[]),we(this,_r,[]),we(this,va,!1),Ie(this,$u,Nm).call(this,n),n.video=ga(n.video),n.audio=ga(n.audio),n.fastStart=ga(n.fastStart),this.target=n.target,In(this,te,{firstTimestampBehavior:"strict",...n}),n.target instanceof Qu)In(this,he,new ub(n.target));else if(n.target instanceof Im)In(this,he,new nf(n.target));else if(n.target instanceof hb)In(this,he,new pb(n.target));else throw new Error(`Invalid target: ${n.target}`);Ie(this,qu,Om).call(this),Ie(this,Xu,Fm).call(this)}addVideoChunk(n,t,e,i){if(!(n instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(i!==void 0&&!Number.isFinite(i))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(n.byteLength);n.copyTo(s),this.addVideoChunkRaw(s,n.type,e??n.timestamp,n.duration,t,i)}addVideoChunkRaw(n,t,e,i,s,r){if(!(n instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(Ie(this,Wc,Zu).call(this),!J(this,te).video)throw new Error("No video track declared.");if(typeof J(this,te).fastStart=="object"&&J(this,Dn).samples.length===J(this,te).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${J(this,te).fastStart.expectedVideoChunks}).`);let o=Ie(this,Hc,Yu).call(this,J(this,Dn),n,t,e,i,s,r);if(J(this,te).fastStart==="fragmented"&&J(this,Rn)){for(;J(this,_r).length>0&&J(this,_r)[0].decodeTimestamp<=o.decodeTimestamp;){let a=J(this,_r).shift();Ie(this,ls,As).call(this,J(this,Rn),a)}o.decodeTimestamp<=J(this,Rn).lastDecodeTimestamp?Ie(this,ls,As).call(this,J(this,Dn),o):J(this,xr).push(o)}else Ie(this,ls,As).call(this,J(this,Dn),o)}addAudioChunk(n,t,e){if(!(n instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let i=new Uint8Array(n.byteLength);n.copyTo(i),this.addAudioChunkRaw(i,n.type,e??n.timestamp,n.duration,t)}addAudioChunkRaw(n,t,e,i,s){if(!(n instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(i)||i<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(Ie(this,Wc,Zu).call(this),!J(this,te).audio)throw new Error("No audio track declared.");if(typeof J(this,te).fastStart=="object"&&J(this,Rn).samples.length===J(this,te).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${J(this,te).fastStart.expectedAudioChunks}).`);let r=Ie(this,Hc,Yu).call(this,J(this,Rn),n,t,e,i,s);if(J(this,te).fastStart==="fragmented"&&J(this,Dn)){for(;J(this,xr).length>0&&J(this,xr)[0].decodeTimestamp<=r.decodeTimestamp;){let o=J(this,xr).shift();Ie(this,ls,As).call(this,J(this,Dn),o)}r.decodeTimestamp<=J(this,Dn).lastDecodeTimestamp?Ie(this,ls,As).call(this,J(this,Rn),r):J(this,_r).push(r)}else Ie(this,ls,As).call(this,J(this,Rn),r)}finalize(){if(J(this,va))throw new Error("Cannot finalize a muxer more than once.");if(J(this,te).fastStart==="fragmented"){for(let t of J(this,xr))Ie(this,ls,As).call(this,J(this,Dn),t);for(let t of J(this,_r))Ie(this,ls,As).call(this,J(this,Rn),t);Ie(this,Jc,lf).call(this,!1)}else J(this,Dn)&&Ie(this,ya,Zc).call(this,J(this,Dn)),J(this,Rn)&&Ie(this,ya,Zc).call(this,J(this,Rn));let n=[J(this,Dn),J(this,Rn)].filter(Boolean);if(J(this,te).fastStart==="in-memory"){let t;for(let i=0;i<2;i++){let s=zc(n,J(this,fo)),r=J(this,he).measureBox(s);t=J(this,he).measureBox(J(this,pi));let o=J(this,he).pos+r+t;for(let a of J(this,po)){a.offset=o;for(let{data:l}of a.samples)o+=l.byteLength,t+=l.byteLength}if(o<2**32)break;t>=2**32&&(J(this,pi).largeSize=!0)}let e=zc(n,J(this,fo));J(this,he).writeBox(e),J(this,pi).size=t,J(this,he).writeBox(J(this,pi));for(let i of J(this,po))for(let s of i.samples)J(this,he).write(s.data),s.data=null}else if(J(this,te).fastStart==="fragmented"){let t=J(this,he).pos,e=ib(n);J(this,he).writeBox(e);let i=J(this,he).pos-t;J(this,he).seek(J(this,he).pos-4),J(this,he).writeU32(i)}else{let t=J(this,he).offsets.get(J(this,pi)),e=J(this,he).pos-t;J(this,pi).size=e,J(this,pi).largeSize=e>=2**32,J(this,he).patchBox(J(this,pi));let i=zc(n,J(this,fo));if(typeof J(this,te).fastStart=="object"){J(this,he).seek(J(this,Yc)),J(this,he).writeBox(i);let s=t-J(this,he).pos;J(this,he).writeBox(xy(s))}else J(this,he).writeBox(i)}Ie(this,go,Ma).call(this),J(this,he).finalize(),In(this,va,!0)}};te=new WeakMap;he=new WeakMap;Yc=new WeakMap;pi=new WeakMap;Dn=new WeakMap;Rn=new WeakMap;fo=new WeakMap;po=new WeakMap;sf=new WeakMap;xr=new WeakMap;_r=new WeakMap;va=new WeakMap;$u=new WeakSet;Nm=function(n){if(typeof n!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(n.target instanceof Kc))throw new TypeError("The target must be provided and an instance of Target.");if(n.video){if(!mb.includes(n.video.codec))throw new TypeError(`Unsupported video codec: ${n.video.codec}`);if(!Number.isInteger(n.video.width)||n.video.width<=0)throw new TypeError(`Invalid video width: ${n.video.width}. Must be a positive integer.`);if(!Number.isInteger(n.video.height)||n.video.height<=0)throw new TypeError(`Invalid video height: ${n.video.height}. Must be a positive integer.`);let t=n.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(n.video.frameRate!==void 0&&(!Number.isInteger(n.video.frameRate)||n.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${n.video.frameRate}. Must be a positive integer.`)}if(n.audio){if(!gb.includes(n.audio.codec))throw new TypeError(`Unsupported audio codec: ${n.audio.codec}`);if(!Number.isInteger(n.audio.numberOfChannels)||n.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${n.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(n.audio.sampleRate)||n.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${n.audio.sampleRate}. Must be a positive integer.`)}if(n.firstTimestampBehavior&&!_b.includes(n.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${n.firstTimestampBehavior}`);if(typeof n.fastStart=="object"){if(n.video){if(n.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(n.fastStart.expectedVideoChunks)||n.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(n.audio){if(n.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(n.fastStart.expectedAudioChunks)||n.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(n.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(n.minFragmentDuration!==void 0&&(!Number.isFinite(n.minFragmentDuration)||n.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Xu=new WeakSet;Fm=function(){if(J(this,he).writeBox(gy({holdsAvc:J(this,te).video?.codec==="avc",fragmented:J(this,te).fastStart==="fragmented"})),In(this,Yc,J(this,he).pos),J(this,te).fastStart==="in-memory")In(this,pi,Vu(!1));else if(J(this,te).fastStart!=="fragmented"){if(typeof J(this,te).fastStart=="object"){let n=Ie(this,rf,Um).call(this);J(this,he).seek(J(this,he).pos+n)}In(this,pi,Vu(!0)),J(this,he).writeBox(J(this,pi))}Ie(this,go,Ma).call(this)};rf=new WeakSet;Um=function(){if(typeof J(this,te).fastStart!="object")return;let n=0,t=[J(this,te).fastStart.expectedVideoChunks,J(this,te).fastStart.expectedAudioChunks];for(let e of t)e&&(n+=8*Math.ceil(2/3*e),n+=4*e,n+=12*Math.ceil(2/3*e),n+=4*e,n+=8*e);return n+=4096,n};qu=new WeakSet;Om=function(){if(J(this,te).video&&In(this,Dn,{id:1,info:{type:"video",codec:J(this,te).video.codec,width:J(this,te).video.width,height:J(this,te).video.height,rotation:J(this,te).video.rotation??0,decoderConfig:null},timescale:J(this,te).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),J(this,te).audio&&(In(this,Rn,{id:J(this,te).video?2:1,info:{type:"audio",codec:J(this,te).audio.codec,numberOfChannels:J(this,te).audio.numberOfChannels,sampleRate:J(this,te).audio.sampleRate,decoderConfig:null},timescale:J(this,te).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),J(this,te).audio.codec==="aac")){let n=Ie(this,of,km).call(this,2,J(this,te).audio.sampleRate,J(this,te).audio.numberOfChannels);J(this,Rn).info.decoderConfig={codec:J(this,te).audio.codec,description:n,numberOfChannels:J(this,te).audio.numberOfChannels,sampleRate:J(this,te).audio.sampleRate}}};of=new WeakSet;km=function(n,t,e){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),r=e,o="";o+=n.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=t.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let l=new Uint8Array(o.length/8);for(let h=0;h<o.length;h+=8)l[h/8]=parseInt(o.slice(h,h+8),2);return l};Hc=new WeakSet;Yu=function(n,t,e,i,s,r,o){let a=i/1e6,l=(i-(o??0))/1e6,h=s/1e6,c=Ie(this,af,Bm).call(this,a,l,n);return a=c.presentationTimestamp,l=c.decodeTimestamp,r?.decoderConfig&&(n.info.decoderConfig===null?n.info.decoderConfig=r.decoderConfig:Object.assign(n.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:l,duration:h,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:hs(h,n.timescale)}};ls=new WeakSet;As=function(n,t){J(this,te).fastStart!=="fragmented"&&n.samples.push(t);let e=hs(t.presentationTimestamp-t.decodeTimestamp,n.timescale);if(n.lastTimescaleUnits!==null){let s=hs(t.decodeTimestamp,n.timescale,!1),r=Math.round(s-n.lastTimescaleUnits);if(n.lastTimescaleUnits+=r,n.lastSample.timescaleUnitsToNextSample=r,J(this,te).fastStart!=="fragmented"){let o=$c(n.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,n.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let a=$c(n.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===e?a.sampleCount++:n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else n.lastTimescaleUnits=0,J(this,te).fastStart!=="fragmented"&&(n.timeToSampleTable.push({sampleCount:1,sampleDelta:hs(t.duration,n.timescale)}),n.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));n.lastSample=t;let i=!1;if(!n.currentChunk)i=!0;else{let s=t.presentationTimestamp-n.currentChunk.startTimestamp;if(J(this,te).fastStart==="fragmented"){let r=J(this,Dn)??J(this,Rn),o=J(this,te).minFragmentDuration??1;n===r&&t.type==="key"&&s>=o&&(i=!0,Ie(this,Jc,lf).call(this))}else i=s>=.5}i&&(n.currentChunk&&Ie(this,ya,Zc).call(this,n),n.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),n.currentChunk.samples.push(t)};af=new WeakSet;Bm=function(n,t,e){let i=J(this,te).firstTimestampBehavior==="strict",s=e.lastDecodeTimestamp===-1;if(i&&s&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(J(this,te).firstTimestampBehavior==="offset"||J(this,te).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let o;J(this,te).firstTimestampBehavior==="offset"?o=e.firstDecodeTimestamp:o=Math.min(J(this,Dn)?.firstDecodeTimestamp??1/0,J(this,Rn)?.firstDecodeTimestamp??1/0),t-=o,n-=o}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:n,decodeTimestamp:t}};ya=new WeakSet;Zc=function(n){if(J(this,te).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(n.currentChunk){if(n.finalizedChunks.push(n.currentChunk),J(this,po).push(n.currentChunk),(n.compactlyCodedChunkTable.length===0||$c(n.compactlyCodedChunkTable).samplesPerChunk!==n.currentChunk.samples.length)&&n.compactlyCodedChunkTable.push({firstChunk:n.finalizedChunks.length,samplesPerChunk:n.currentChunk.samples.length}),J(this,te).fastStart==="in-memory"){n.currentChunk.offset=0;return}n.currentChunk.offset=J(this,he).pos;for(let t of n.currentChunk.samples)J(this,he).write(t.data),t.data=null;Ie(this,go,Ma).call(this)}};Jc=new WeakSet;lf=function(n=!0){if(J(this,te).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[J(this,Dn),J(this,Rn)].filter(a=>a&&a.currentChunk);if(t.length===0)return;let e=dy(this,sf)._++;if(e===1){let a=zc(t,J(this,fo),!0);J(this,he).writeBox(a)}let i=J(this,he).pos,s=Sm(e,t);J(this,he).writeBox(s);{let a=Vu(!1),l=0;for(let c of t)for(let f of c.currentChunk.samples)l+=f.size;let h=J(this,he).measureBox(a)+l;h>=2**32&&(a.largeSize=!0,h=J(this,he).measureBox(a)+l),a.size=h,J(this,he).writeBox(a)}for(let a of t){a.currentChunk.offset=J(this,he).pos,a.currentChunk.moofOffset=i;for(let l of a.currentChunk.samples)J(this,he).write(l.data),l.data=null}let r=J(this,he).pos;J(this,he).seek(J(this,he).offsets.get(s));let o=Sm(e,t);J(this,he).writeBox(o),J(this,he).seek(r);for(let a of t)a.finalizedChunks.push(a.currentChunk),J(this,po).push(a.currentChunk),a.currentChunk=null;n&&Ie(this,go,Ma).call(this)};go=new WeakSet;Ma=function(){J(this,he)instanceof nf&&J(this,he).flush()};Wc=new WeakSet;Zu=function(){if(J(this,va))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Zs=+window.__t3fps||30,vb=n=>n*n*(3-2*n),Qe=(n,t,e)=>n+(t-n)*e,Vm=()=>new Promise(n=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),n()},t.port2.postMessage(0)});async function Gm(n,t){if(!window.VideoEncoder||!window.VideoFrame)return null;for(let e of["avc1.640028","avc1.4d0028","avc1.42e028","avc1.42001f"]){let i={codec:e,width:n,height:t,bitrate:n*t*4.6,framerate:Zs,avc:{format:"avc"}};try{if((await VideoEncoder.isConfigSupported(i)).supported)return i}catch{}}return null}function yb(n,t){let{T:e,s:i,d:s,dec:r,num:o,bn:a,money:l,ar:h,nm:c,steps:f,rooms:u,balcony:d,END:x}=n,p=b=>f.includes(b),m=[],g=o(i.size)+e(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft"),y=i.rooms.filter(b=>/bed|master/.test(b.t)).length,M=s.cost?.land||s.cost?.share;m.push([4.6,b=>({step:"done",a:Qe(-16,14,b),p:Qe(9,5,b),r:Qe(1.12,.98,b),hour:9.5}),c,[h,e(`\u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${a(i.floors)} \u09A4\u09B2\u09BE`,`Ground + ${i.floors} floors`)].filter(Boolean).join(", "),1]),m.push([3.6,b=>({step:"land",a:Qe(-12,16,b),p:Qe(44,34,b),r:Qe(1.12,.95,b)}),e("\u09AF\u09C7 \u099C\u09AE\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7","The land"),r(i.katha)+e(" \u0995\u09BE\u09A0\u09BE"," katha")+(s.road?e(`, \u09B8\u09BE\u09AE\u09A8\u09C7 ${r(+s.road)} \u09AB\u09C1\u099F \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`, ${s.road} ft road in front`):"")]),m.push([6.4,b=>({step:"rise",a:Qe(-10,46,b),p:Qe(20,10,b),r:Qe(1.08,1,b),day:x*Math.min(1,b*1.06)}),e("\u09A7\u09BE\u09AA\u09C7 \u09A7\u09BE\u09AA\u09C7 \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u0989\u09A0\u09AC\u09C7","How it goes up"),""]),m.push([3.8,b=>({step:"flat",a:Qe(-14,22,b),p:Qe(58,44,b),r:Qe(1.1,.96,b)*(t?1.3:1)}),e(`\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC ${a(i.units)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`${i.units} flats on each floor`),g+e(`, ${a(y)} \u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0`,`, ${y} bedrooms`)]);let _={living:e("\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0","Living room"),master:e("\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u09AC\u09C7\u09A1","Master bedroom"),dining:e("\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0","Dining"),kitchen:e("\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0","Kitchen")};return u.slice(0,2).forEach((b,w)=>m.push([4.2,v=>({step:"walk",room:b,yaw:Qe(w%2?26:-30,w%2?-26:26,v),pitch:-7,go:Qe(0,.35,v)}),_[i.rooms[b].t],""])),i.style?m.push([3.8,b=>({step:"done",a:Qe(-12,14,b),p:Qe(2,3.5,b),r:Qe(.36,.44,b),Y:3.7,hour:17.9}),e("\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6\u09AA\u09A5 \u0993 \u09B2\u09AC\u09BF","Entrance and lobby"),""]):d&&m.push([2.6,b=>({step:"walk",room:d,yaw:Qe(-30,26,b),pitch:-9}),e("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE \u09A5\u09C7\u0995\u09C7","From the balcony"),""]),m.push([3.6,b=>({step:"roof",a:Qe(-22,20,b),p:Qe(46,32,b),r:Qe(1.1,.92,b)}),e("\u099B\u09BE\u09A6","The roof"),e("\u09B8\u09AC\u09BE\u09B0 \u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Shared by every owner")]),m.push([6.2,b=>({step:"done",a:Qe(26,-8,b),p:Qe(3,6,b),r:Qe(.94,1.1,b),hour:Qe(15.5,19.4,Math.min(1,b*1.25))}),c,[M&&(s.cost.con?e("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 ","Land share "):e("\u098F\u0995\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","One flat "))+l(M),n.phone&&e("\u0995\u09B2 \u0995\u09B0\u09C1\u09A8 ","Call ")+a(n.phone)].filter(Boolean).join("  "),2]),m}function Hm(n){let{el:t,T:e,wrap:i,cv:s,sf:r}=n,o=(...h)=>{let c=t("dialog",{c:"t3x vd"},...h);return c.addEventListener("close",()=>c.remove()),i.append(c),c.showModal(),c},a=e("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close");if(r||!window.VideoEncoder){let h=o(t("h3",{},e("\u098F\u0996\u09BE\u09A8\u09C7 \u09AD\u09BF\u09A1\u09BF\u0993 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB \u09AF\u09BE\u099A\u09CD\u099B\u09C7 \u09A8\u09BE","Video is not available here")),t("p",{},e("Chrome-\u098F\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09B8\u0982\u09B8\u09CD\u0995\u09B0\u09A3\u09C7, \u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0 \u09AC\u09BE \u09AD\u09BE\u09B2\u09CB \u09AB\u09CB\u09A8 \u09A5\u09C7\u0995\u09C7 \u0996\u09C1\u09B2\u09C7 \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09AA\u09C1\u09A8\u0964","Open this page in an up-to-date Chrome on a computer or a newer phone.")),t("div",{c:"row"},t("button",{type:"button",c:"t3a p",onclick:()=>h.close()},a)));return}let l=o(t("h3",{},e("\u09AD\u09BF\u09A1\u09BF\u0993 \u09AC\u09BE\u09A8\u09BE\u09A8","Make a video")),t("p",{},e("\u099C\u09AE\u09BF \u09A5\u09C7\u0995\u09C7 \u099B\u09BE\u09A6, \u0998\u09B0\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0 \u0986\u09B0 \u09B0\u09BE\u09A4\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09EA\u09E6 \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7\u09B0 \u09AD\u09BF\u09A1\u09BF\u0993\u0964","About 40 seconds: the land, the build, the rooms, the roof and the evening.")),t("div",{c:"ch"},t("button",{type:"button",onclick:()=>{l.close(),cf(n,1)}},t("i",{style:"width:44px;height:78px"}),t("span",{},e("\u0996\u09BE\u09A1\u09BC\u09BE","Portrait")),t("small",{},e("\u09B0\u09BF\u09B2\u09B8, \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u099F\u09BE\u09B8","Reels, status"))),t("button",{type:"button",onclick:()=>{l.close(),cf(n,0)}},t("i",{style:"width:104px;height:58px;margin:10px 0"}),t("span",{},e("\u0986\u09A1\u09BC\u09BE\u0986\u09A1\u09BC\u09BF","Landscape")),t("small",{},e("\u09AB\u09C7\u09B8\u09AC\u09C1\u0995, \u0987\u0989\u099F\u09BF\u0989\u09AC","Facebook, YouTube")))),t("div",{c:"row"},t("button",{type:"button",c:"t3a",onclick:()=>l.close()},e("\u09A5\u09BE\u0995","Cancel"))))}async function cf(n,t){let{el:e,T:i,wrap:s,cv:r,bn:o}=n,a=yb(n,t),l=a.reduce((M,_)=>M+_[0],0),h=Math.round(l*Zs),c=!1,f=null,u=null,d=null,x=e("i"),p=e("b"),m=e("div",{c:"t3pg","aria-live":"off"},e("div",{},e("span",{},i("\u09AD\u09BF\u09A1\u09BF\u0993 \u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7, \u09AA\u09BE\u09A4\u09BE \u0996\u09CB\u09B2\u09BE \u09B0\u09BE\u0996\u09C1\u09A8","Making the video, keep this page open")),p),e("i",{},x),e("div",{},e("span"),e("button",{type:"button",c:"t3a",onclick:()=>{c=!0}},i("\u09AC\u09BE\u09A4\u09BF\u09B2","Cancel")))),g=r.parentNode;g.append(m),s.classList.add("flm"),g.scrollIntoView({block:"nearest"});let y=()=>r.isConnected;try{d=await navigator.wakeLock?.request("screen")}catch{}try{let[M,_]=t?[720,1280]:[1280,720];n.open(M,_),await Vm();let b=r.getContext("webgl2"),w=new Uint8Array(4),v=()=>b.readPixels(0,0,1,1,b.RGBA,b.UNSIGNED_BYTE,w);n.frame(a[0][1](0),6),v();let S=performance.now();n.frame(a[0][1](.5),6),v();let I=(performance.now()-S)/6,R=75e3/h,O=Math.floor(R/I),H=0;O>=22&&await Gm(M*1.5,_*1.5)&&(M*=1.5,_*=1.5,I*=2.25,O=Math.floor(R/I),n.close(),n.open(M,_),H=1),O=Math.max(1,Math.min(14,O)),O<4&&(O=I*4*h<2e5?4:1);let F=await Gm(M,_);if(!F)throw"codec";let W=new zm({target:new Qu,video:{codec:"avc",width:M,height:_,frameRate:Zs},fastStart:"in-memory"});f=new VideoEncoder({output:(Et,xt)=>W.addVideoChunk(Et,xt),error:Et=>{u=Et}}),f.configure(F);let q=document.createElement("canvas");q.width=M,q.height=_;let k=q.getContext("2d"),D=document.createElement("canvas");D.width=M,D.height=_;let B=D.getContext("2d"),z=Math.min(M,_)/720,$=await new Promise(Et=>{let xt=new Image;xt.onload=()=>Et(xt),xt.onerror=()=>Et(null),xt.src=n.logo});await Promise.all([document.fonts.load("60px Tiro",n.nm),document.fonts.load("600 30px Anek","\u0995\u09B2 01")]).catch(()=>{});let pt=(Et,xt)=>{let Ut=Et.split(" "),ae=[""];for(let zt of Ut){let Kt=(ae[ae.length-1]+" "+zt).trim();k.measureText(Kt).width>xt&&ae[ae.length-1]?ae.push(zt):ae[ae.length-1]=Kt}return ae},bt=(Et,xt,Ut,ae,zt)=>{k.save(),k.globalAlpha=ae;let Kt=44*z,de=k.createLinearGradient(0,_*(Ut?.5:.66),0,_);de.addColorStop(0,"rgba(8,22,30,0)"),de.addColorStop(1,"rgba(8,22,30,.86)"),k.fillStyle=de,k.fillRect(0,_*.4,M,_*.6),k.textBaseline="alphabetic",k.shadowColor="rgba(0,0,0,.45)",k.shadowBlur=10*z;let qt=(Ut?62:46)*z,Se=(Ut?32:29)*z;k.font=`600 ${Se}px Anek, sans-serif`;let Ae=xt?pt(xt.replace(/  /g," "),M-Kt*2):[],Pe=_-Kt-(t?40*z:0);k.fillStyle=Ut===2?"#f4b860":"#fff";for(let Ne of[...Ae].reverse())k.fillText(Ne,Kt,Pe),Pe-=Se*1.35;k.font=`${qt}px Tiro, serif`,k.fillStyle="#fff",Ae.length&&(Pe-=Se*.2);for(let Ne of pt(Et,M-Kt*2).reverse())k.fillText(Ne,Kt,Pe),Pe-=qt*1.22;if($&&Ut){let Ne=(zt?104:84)*z;k.shadowBlur=0,k.drawImage($,Kt,Pe-Ne+qt*.2,Ne,Ne)}k.restore(),k.save(),k.font=`600 ${22*z}px Anek, sans-serif`,k.textAlign="right",k.textBaseline="top";let _e=i("\u0995\u09BE\u09B2\u09CD\u09AA\u09A8\u09BF\u0995 \u09A8\u0995\u09B6\u09BE","Artist\u2019s idea"),xe=k.measureText(_e).width,Le=(t?60:34)*z;k.fillStyle="rgba(15,37,48,.62)",k.fillRect(M-Kt-xe-12*z,Le-9*z,xe+24*z,40*z),k.fillStyle="#fff",k.fillText(_e,M-Kt,(t?60:34)*z),k.restore()},_t=0,at=0,Tt=performance.now();for(let Et=0;Et<a.length;Et++){let[xt,Ut,ae,zt,Kt]=a[Et],de=Math.round(xt*Zs);for(let qt=0;qt<de;qt++){if(c||u||!y())throw u||"quit";n.frame(Ut(Kt===2?vb(qt/(de-1)):qt/(de-1)),O),k.globalAlpha=1,k.drawImage(r,0,0,M,_);let Se=qt/Zs,Ae=(de-qt)/Zs,Pe=Math.min(1,Math.max(0,(Se-.25)*2.4))*(Et===a.length-1?1:Math.min(1,Ae*3));bt(ae,zt,Kt,Pe,Et===a.length-1),Et&&Se<.5&&(k.globalAlpha=1-Se/.5,k.drawImage(D,0,0)),!Et&&Se<.5&&(k.globalAlpha=1-Se/.5,k.fillStyle="#0f2530",k.fillRect(0,0,M,_)),k.globalAlpha=1,qt===de-1&&B.drawImage(q,0,0);let _e=new VideoFrame(q,{timestamp:Math.round(_t*1e6/Zs),duration:Math.round(1e6/Zs)});if(f.encode(_e,{keyFrame:_t%60===0}),_e.close(),_t++,performance.now()-at>250){at=performance.now();let xe=_t/h,Le=(at-Tt)/_t*(h-_t)/1e3;x.style.width=xe*100+"%",p.textContent=o(Math.round(xe*100))+"%"+(_t>40?i(`, \u0986\u09B0 ${o(Math.max(1,Math.round(Le)))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1`,`, ${Math.max(1,Math.round(Le))} s left`):"")}for(await Vm();f.encodeQueueSize>6;)await new Promise(xe=>setTimeout(xe,8))}}if(await f.flush(),u)throw u;W.finalize();let At=new Blob([W.target.buffer],{type:"video/mp4"});bb(n,At)}catch(M){if(M!=="quit"){console.error(M);let _=e("dialog",{c:"t3x vd"},e("h3",{},i("\u09AD\u09BF\u09A1\u09BF\u0993 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB \u0997\u09C7\u09B2 \u09A8\u09BE","The video could not be made")),e("p",{},i("\u0985\u09A8\u09CD\u09AF \u0985\u09CD\u09AF\u09BE\u09AA \u0993 \u099F\u09CD\u09AF\u09BE\u09AC \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C7 \u0986\u09AC\u09BE\u09B0 \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C1\u09A8, \u09AC\u09BE \u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u0995\u09B0\u09C1\u09A8\u0964","Close other apps and tabs and try again, or use a computer.")),e("button",{type:"button",c:"t3a p",onclick:()=>_.close()},i("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close")));_.addEventListener("close",()=>_.remove()),y()&&(s.append(_),_.showModal())}}finally{try{f?.state!=="closed"&&f?.close()}catch{}d?.release?.().catch?.(()=>{}),m.remove(),s.classList.remove("flm"),y()&&n.close()}}function bb(n,t){let{el:e,T:i,wrap:s,d:r,bn:o}=n,a=URL.createObjectURL(t),l="VPD-"+((r.nameEn||"").replace(/[^\w]+/g,"-").replace(/^-|-$/g,"")||"project")+".mp4",h=new File([t],l,{type:"video/mp4"}),c=!!navigator.canShare?.({files:[h]})&&matchMedia("(pointer:coarse)").matches,f=e("dialog",{c:"t3x vd"},e("h3",{},i("\u09AD\u09BF\u09A1\u09BF\u0993 \u09A4\u09C8\u09B0\u09BF","Your video is ready")),e("video",{src:a,controls:!0,playsInline:!0,muted:!0,autoplay:!0,loop:!0}),e("div",{c:"row"},e("a",{c:"t3a p",href:a,download:l},i(`\u09A8\u09BE\u09AE\u09BE\u09A8 (${o(Math.max(1,Math.round(t.size/1e6)))} MB)`,`Download (${Math.max(1,Math.round(t.size/1e6))} MB)`)),c&&e("button",{type:"button",c:"t3a",onclick:()=>navigator.share({files:[h],title:n.nm}).catch(()=>{})},i("\u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8","Share")),e("button",{type:"button",c:"t3a",onclick:()=>f.close()},i("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close"))),e("p",{},i("\u09AD\u09BF\u09A1\u09BF\u0993\u09A4\u09C7 \u09B6\u09AC\u09CD\u09A6 \u09A8\u09C7\u0987\u0964 \u09AB\u09C7\u09B8\u09AC\u09C1\u0995\u09C7 \u09A6\u09C7\u0993\u09AF\u09BC\u09BE\u09B0 \u09B8\u09AE\u09AF\u09BC \u0997\u09BE\u09A8 \u09AF\u09CB\u0997 \u0995\u09B0\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u09A8\u0964","The video has no sound. You can add music when you post it.")));f.addEventListener("close",()=>{f.remove(),setTimeout(()=>URL.revokeObjectURL(a),6e4)}),s.append(f),f.showModal(),window.__film=t}var Wm="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Pn=(n,t,e)=>Math.min(e,Math.max(t,n)),gn=Math.PI/180,Js=matchMedia("(prefers-reduced-motion:reduce)").matches,Nt=(n,t={},...e)=>{let i=document.createElement(n);for(let s in t)t[s]!=null&&(s.startsWith("on")?i.addEventListener(s.slice(2),t[s]):s==="c"?i.className=t[s]:s in i&&s!=="list"?i[s]=t[s]:i.setAttribute(s,t[s]));return i.append(...e.flat(9).filter(s=>s!=null&&s!==!1&&s!=="")),i},Mb=()=>{try{return!!document.createElement("canvas").getContext("2d")}catch{return!1}},wb=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},Sb=n=>{if(wb())try{return new Cc(n)}catch{}return new kc};function Tb(n,t,e={}){let i=e.lang==="en",s=(C,L)=>i?L:C,r=C=>i?String(C):String(C).replace(/\d/g,L=>Wm[L]),o=C=>r(Math.round(C).toLocaleString("en-IN")),a=C=>r(Math.round(C*100)/100),l=C=>s(o(C)+" \u099F\u09BE\u0995\u09BE","Tk "+o(C)),h=C=>C>=1e7?s(a(C/1e7)+" \u0995\u09CB\u099F\u09BF \u099F\u09BE\u0995\u09BE","Tk "+a(C/1e7)+" crore"):C>=1e5?s(a(C/1e5)+" \u09B2\u09BE\u0996 \u099F\u09BE\u0995\u09BE","Tk "+a(C/1e5)+" lakh"):l(C);document.getElementById("t3css")||document.head.append(Nt("style",{id:"t3css",textContent:ku}));let c=ao(t),f=s(t.nameBn,t.nameEn||t.nameBn)||s("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),u=s(t.areaBn,t.areaEn||t.areaBn)||"",d=im[c.style],[,x,p]=d?[0,d[0],d[1]]:pr.col[t.col]||pr.col.white,m=Kp(x,d?p:t.col==="white"||!t.col?"#8b847b":p,tn(c,1),c.fh,c.style);Object.defineProperty(m,"lite",{value:innerWidth<820,enumerable:!1});let g=innerWidth<820,y=Sb({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),M=!!y.soft,_=y.domElement;y.setPixelRatio(Math.min(devicePixelRatio||1,g?1.75:1.5)),y.shadowMap.enabled=!0,y.shadowMap.type=lr,y.shadowMap.autoUpdate=!1,y.toneMapping=ea;let b=M?null:new Bc(y,g?40:64);y.info&&(y.info.autoReset=!0);let w=new rr,v=new $n(34,1,.3,400),S=new jo("#dcebf5","#8c8468",1.1),I=new Jr("#fff",3);w.fog=new Do("#dfe9ee",70,170),w.add(S,I,I.target),I.castShadow=!0,I.shadow.mapSize.set(g?1024:2048,g?1024:2048),I.shadow.bias=-6e-4,I.shadow.normalBias=.05,w.userData.sun=I,w.userData.hemi=S;let R=new Jr("#dcebf5",0);M||(R.castShadow=!0,R.shadow.mapSize.set(g?768:1024,g?768:1024),R.shadow.bias=-8e-4,R.shadow.normalBias=.07,w.add(R,R.target));let O=new Yr(190,24,24),H=new Xe(O,new Ji({vertexColors:!0,side:Tn,fog:!1,depthWrite:!1}));O.setAttribute("color",new li(new Float32Array(O.attributes.position.count*3),3)),w.add(H);let F=new Xe(new Yr(180,48,16,0,Math.PI*2,0,Math.PI/2),new Ji({map:Zp(),transparent:!0,side:Tn,fog:!1,depthWrite:!1}));F.renderOrder=-1,M||w.add(F);let W=(C,L)=>{w.userData.top=C,w.userData.low=L;let X=O.attributes.position,dt=O.attributes.color,Ct=new ee,wt=new ee(C),Mt=new ee(L);for(let Wt=0;Wt<X.count;Wt++)Ct.copy(Mt).lerp(wt,Math.pow(Pn(X.getY(Wt)/150,0,1),.6)),dt.setXYZ(Wt,Ct.r,Ct.g,Ct.b);dt.needsUpdate=!0},q=M?{dispose(){}}:new no(y),k=(...C)=>{if(M)return null;let L=Xp(...C),X=q.fromEquirectangular(L).texture;return L.dispose(),X},D=k("#5f97cf",["#b9d3e6","#f3f1ea"],"#8f8c7d"),B=k("#0b1a28",["#1d2f40","#3a4650"],"#141d22",1);for(let C of["glass","glass2","nw","nw2","pool","steel","silver","counter","solar",...d?["bronze","marbleD"]:[]])M||(m[C].envMap=D,m[C].envMapIntensity=1);let z=["glass","glass2","nw","nw2","pool","steel","silver","counter","solar"],$={},pt=(C,L)=>($[C]=L,w.add(L),L),bt=pt("b",new Sn);bt.position.z=c.bz;let _t=hm(m,c,t);for(let C in _t)pt(C,_t[C]);let at=new Ji({map:Yp(),transparent:!0,blending:ta,depthWrite:!1,opacity:0,fog:!1});if(!M){let C=new ci(12,12);for(let[L,X]of _t.lamps){let dt=new Xe(C,at);dt.rotation.x=-Math.PI/2,dt.position.set(L,.2,X),$.front.add(dt)}}let Tt=$.front.children.filter(C=>C.material===at),At=um(m,c,t);bt.add(At.pile,At.base);let Et=[],xt=[];for(let C=0;C<=c.floors+1;C++)Et[C]=fm(m,c,C),bt.add(Et[C]);for(let C=1;C<=c.floors;C++)xt[C]=pm(m,c,t,C),bt.add(xt[C]);let Ut=mm(m,c,t);bt.add(Ut);let ae=gm(m,c,t),zt=tn(c,c.floors+1);bt.add(ae),ae.position.y=zt;let Kt=zt+3,de=xm(m,zt+11);de.position.set(-c.W/2-1.6,0,-c.D/2+2),bt.add(de);let qt=Math.min(c.floors,Math.max(1,Math.ceil(c.floors/2))),Se=new Sn,Ae=c.F.map(C=>{let L=Fc(m,c,C,tn(c,qt),1.25);return Se.add(L),L});{let C=new hn(m);Nc(C,c,tn(c,qt)+.01,1.25,t.lifts,1),Se.add(C.build())}bt.add(Se);let Pe=pt("flat",new Sn),_e={...c.F[0],x:-c.fw/2,z:c.fd/2,back:!1},xe=null;if(t.walls)try{xe=_m(m,t.walls,c.size*.85*Iu*(t.pf==="1"?c.units*1.12:1),1.5),Pe.add(xe.g)}catch{xe=null}xe||Pe.add(Fc(m,c,_e,0,1.45));let Le=new Xe(new Wo(60,48),new Ti({color:"#e2e6e6",roughness:1}));Le.rotation.x=-Math.PI/2,Le.position.y=-.14,Le.receiveShadow=!0,Pe.add(Le);let Ne=(C,L)=>new Jo().load(C,X=>{X.colorSpace=ln,X.anisotropy=4,L(X),We(1)},void 0,()=>{}),Fe=C=>(t.imgs||[]).filter(L=>L.k===C),en=Fe("plan")[0];if(xe&&en){let C=new Ti({roughness:.7}),L=new Xe(new ci(xe.w,xe.h),C);L.rotation.x=-Math.PI/2,L.position.y=.02,L.receiveShadow=!0,Pe.add(L),Ne(en.src,X=>{let[,,dt]=(t.crop||"").split("|");if(C.map=X,t.crop){let[Ct,wt,Mt,Wt]=t.crop.split(",").map(Number);X.repeat.set(Mt,Wt),X.offset.set(Ct,1-wt-Wt)}C.needsUpdate=!0})}let T=Fe("top")[0],G=null;T&&(G=new Xe(new ci(c.pw,c.pl),new Ti({roughness:1})),G.rotation.x=-Math.PI/2,G.position.y=.05,G.receiveShadow=!0,G.visible=!1,w.add(G),Ne(T.src,C=>{let L=C.image.width/C.image.height,X=c.pw/c.pl;L>X?(C.repeat.set(X/L,1),C.offset.set((1-X/L)/2,0)):(C.repeat.set(1,L/X),C.offset.set(0,(1-L/X)/2)),G.material.map=C,G.material.needsUpdate=!0}));let et=jp(f,u,d),j=Math.min(5.6,c.pw*.5),V=pt("board",new Sn);{let C=new hn(m);for(let X of[-1,1])C.box("wood",X*j*.42,0,0,.16,1.9,.16);V.add(C.build());let L=new Xe(new ci(j,j*.3516),et.m);L.position.set(0,1.5+j*.176,.1),V.add(L),V.position.set(-c.pw/2+j/2+.7,0,c.pl/2-1)}let ht=new Xe(new ci(4.6,1.617),et.m);ht.position.set(0,c.gh+.28,c.D/2+1.56),ht.scale.setScalar(.86),Ut.add(ht),document.fonts?.load?.("80px Tiro",f).then(()=>document.fonts.load("600 40px Anek",u)).then(()=>{et.draw(),We(1)}).catch(()=>{});let ct=Object.fromEntries((t.flats||[]).map(C=>[C.floor+"|"+String(C.unit).toUpperCase(),C])),ut=[];for(let C=1;C<=c.floors;C++)for(let L of c.F)ut.push({k:C,f:L,r:ct[C+1+"|"+L.u],n:`${C+1}${L.u}`});let E=(t.flats||[]).length>0,A={free:"#1f9d55",hold:"#e6a02d",sold:"#8d9699",pick:"#ffd45e"},N=new zo(new ji(1,1,1),new Ti({transparent:!0,opacity:.8,roughness:.5,depthWrite:!1}),ut.length),Q=new ye,K=new wi;N.frustumCulled=!1,ut.forEach((C,L)=>{let X=C.f.back?1:-1;Q.compose(new st(C.f.x+c.fw/2+(C.f.R-C.f.L)*.07,tn(c,C.k)+c.fh/2-.1,C.f.z+X*c.fd/2-X*.05),K,new st(c.fw-.12+(+C.f.L+ +C.f.R)*.14,c.fh-.32,c.fd-.1+.3)),N.setMatrixAt(L,Q)}),bt.add(N);let rt=-1,ft=()=>{ut.forEach((C,L)=>N.setColorAt(L,new ee(L===rt?A.pick:E?C.r?A[C.r.status]||A.free:"#cfd6d2":"#7fb893"))),N.instanceColor.needsUpdate=!0};ft();let it=pt("cost",new Sn),nt=pt("pay",new Sn),gt=t.cost?[[s("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u0993 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF","Land share and registration"),t.cost.land,"#b98a4a"],[t.cost.terms?s("\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3","Construction"):s("\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3, \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995","Construction, estimated"),t.cost.con,"#2f7a57"],[s("VPD-\u098F\u09B0 \u09B8\u09C7\u09AC\u09BE","VPD service"),t.cost.fee,"#f4b860"]].filter(C=>C[1]>0):[],Pt=gt.reduce((C,L)=>C+L[1],0);it.position.z=c.bz;{let C=.3,L=zt-.3;for(let X of gt){let dt=L*X[1]/Pt,Ct=new Xe(new ji(c.W,Math.max(.2,dt-.25),c.D),new Ti({color:X[2],roughness:.35}));Ct.position.y=X[3]=C+dt/2,Ct.castShadow=Ct.receiveShadow=!0,it.add(Ct),C+=dt}}let U=t.pay||[],ot=[];if(U.length){let C=U.length,L=Math.min(1.5,30/C),X=Math.max(...U.map(dt=>dt.amount));U.forEach((dt,Ct)=>{let wt=Math.max(.15,dt.amount/X*13),Mt=new Xe(new ji(L*.72,wt,1.6),new Ti({color:dt.i?"#2f7a57":"#f4b860",roughness:.45}));Mt.position.set((Ct-(C-1)/2)*L,wt/2,0),Mt.castShadow=Mt.receiveShadow=!0,nt.add(Mt),ot.push([Mt.position.x,wt,dt])})}let mt=pt("dim",new Sn);{let C=new hn(m),L=c.pw/2,X=c.pl/2;C.span("sign",-L,L,.16,.2,X+.35,X+.47);for(let dt of[-L,L])C.box("sign",dt,.16,X+.41,.1,.04,.9);C.span("sign",-L-.75,-L-.63,.16,.2,-X,X);for(let dt of[-X,X])C.box("sign",-L-.69,.16,dt,.9,.04,.1);mt.add(C.build(!1))}let St={s:180,n:0,e:90,w:270,se:135,sw:225}[t.face],Lt=C=>{let L=(C-(St??180))*gn;return[-Math.sin(L),Math.cos(L)]},Dt=Lt(0);if(St!==void 0){let C=new hn(m),L=Math.atan2(Dt[0],Dt[1]),X=c.pw/2+4.2+(c.rd.r?c.rd.r+1.6:0),dt=c.pl/2-1;C.cyl("white",X,.02,dt,1.9,.06,1.9,28),C.box("red",X+Dt[0]*.55,.09,dt+Dt[1]*.55,.34,.06,1.5,L),C.box("frame",X-Dt[0]*.55,.09,dt-Dt[1]*.55,.34,.06,1.5,L),mt.add(C.build(!1)),mt.n=[X+Dt[0]*2.9,1,dt+Dt[1]*2.9]}let Qt=Gp(c.floors),vt=t.w&&t.l,ne=C=>a(C)+s(" \u09AB\u09C1\u099F"," ft"),$t=/^\d{4}-/.test(t.start||"")?t.start:"",Ot=i?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]:["\u099C\u09BE\u09A8\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AB\u09C7\u09AC\u09CD\u09B0\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AE\u09BE\u09B0\u09CD\u099A","\u098F\u09AA\u09CD\u09B0\u09BF\u09B2","\u09AE\u09C7","\u099C\u09C1\u09A8","\u099C\u09C1\u09B2\u09BE\u0987","\u0986\u0997\u09B8\u09CD\u099F","\u09B8\u09C7\u09AA\u09CD\u099F\u09C7\u09AE\u09CD\u09AC\u09B0","\u0985\u0995\u09CD\u099F\u09CB\u09AC\u09B0","\u09A8\u09AD\u09C7\u09AE\u09CD\u09AC\u09B0","\u09A1\u09BF\u09B8\u09C7\u09AE\u09CD\u09AC\u09B0"],pe=C=>{if(!$t)return s(`\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 ${r(Math.round(C/30.4))} \u09AE\u09BE\u09B8`,`Month ${Math.round(C/30.4)} from start`);let L=new Date(Date.parse($t)+C*864e5);return Ot[L.getUTCMonth()]+" "+r(L.getUTCFullYear())},He=C=>String(C??"").split(`
`).filter(Boolean),Ze=c.pw/2,xn=c.pl/2,gi=E?ut.filter(C=>C.r&&(C.r.status||"free")==="free").length:0,Nn={v:e.hour||10},_n=c.rd.r?-1:1,fs=Xs(c,t.roof).cells,xi=(C,L)=>[s("\u09B8\u09BE\u09AE\u09A8\u09C7","Front"),s("\u09AA\u09C7\u099B\u09A8\u09C7","Back"),s("\u09AC\u09BE\u09AE\u09C7","Left"),s("\u09A1\u09BE\u09A8\u09C7","Right")][C],zi=[[t.road&&c.rd.f,0],[c.rd.b,1],[c.rd.l,2],[c.rd.r,3]].filter(C=>C[0]).map(([C,L])=>[L,Math.round(C/Yn)]),ii=(C,L,X)=>{let dt=X.filter(wt=>wt.t===C.t).length,Ct=dt>1?" "+r(X.slice(0,L+1).filter(wt=>wt.t===C.t).length):"";return s(...oo[C.t])+Ct},re=[{id:"land",n:s("\u099C\u09AE\u09BF","Land"),h:s("\u09AF\u09C7 \u099C\u09AE\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7","The land"),t:u?s(`${u} \u098F\u09B2\u09BE\u0995\u09BE\u09AF\u09BC, ${c.road&&t.road?"\u09B8\u09BE\u09AE\u09A8\u09C7 "+ne(t.road)+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u0964":"\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09B8\u09B9 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"}`,`In ${u}${t.road?", with a "+t.road+" ft road in front.":"."}`):s("\u099C\u09AE\u09BF\u09B0 \u09AE\u09BE\u09AA \u0986\u09B0 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u0964","Its size and surroundings."),day:0,fence:1,R:Math.max(c.pw,c.pl)*.78+4,y:1,a:-32*_n,p:36,facts:[[s("\u099C\u09AE\u09BF","Land"),a(c.katha)+s(" \u0995\u09BE\u09A0\u09BE"," katha")],[s("\u09AE\u09BE\u09AA","Size"),(vt?"":s("\u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 ","about "))+a(Math.round(c.w))+" \xD7 "+ne(Math.round(c.l))],...zi.map(([C,L])=>[s(["\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0","\u09AA\u09C7\u099B\u09A8\u09C7\u09B0","\u09AC\u09BE\u09AE \u09AA\u09BE\u09B6\u09C7\u09B0","\u09A1\u09BE\u09A8 \u09AA\u09BE\u09B6\u09C7\u09B0"][C]+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE",["Front","Back","Left","Right"][C]+" road"),ne(L)]),ro[t.face]&&[s("\u09AE\u09C1\u0996","Facing"),ro[t.face][i?1:0]]],L:[[0,.5,xn+1,ne(Math.round(c.w))],[-Ze-1.3,.5,0,ne(Math.round(c.l))],[Ze*.1,.3,xn+1.4+c.road/2,t.road?s(`${ne(t.road)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${t.road} ft road`):s("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...zi.filter(C=>C[0]).map(([C,L])=>[...C===1?[0,.3,-xn-1.2-c.rd.b/2]:C===2?[-Ze-1.2-c.rd.l/2,.3,-xn*.45]:[Ze+1.2+c.rd.r/2,.3,-xn*.45],s(`${ne(L)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${L} ft road`)]),mt.n&&[...mt.n,s("\u0989\u09A4\u09CD\u09A4\u09B0","North")]],pics:["land","top"]},{id:"under",n:s("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7","Foundation"),h:s("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7 \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","Below the ground"),t:s("\u09AA\u09BE\u0987\u09B2 \u09AE\u09BE\u099F\u09BF\u09B0 \u09B6\u0995\u09CD\u09A4 \u09B8\u09CD\u09A4\u09B0\u09C7 \u09AD\u09B0 \u09A6\u09C7\u09AF\u09BC, \u09A4\u09BE\u09B0 \u0993\u09AA\u09B0 \u0995\u09CD\u09AF\u09BE\u09AA \u0986\u09B0 \u09AC\u09BF\u09AE \u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8 \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7\u0964","Piles rest on firm soil. Caps and beams on top carry the whole building."),cut:1,day:345,R:15.5+c.pw*.22,y:-4.5,a:-20*_n,p:17,facts:[t.base==="1"&&[s("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),s("\u0986\u099B\u09C7","Yes")]],fine:s("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0986\u09B8\u09B2 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets the real pile depth after the soil test."),L:[[c.W*.2,At.y-7,xn+.3,s("\u09AA\u09BE\u0987\u09B2","Piles")],[-c.W*.3,At.y-.3,xn+.2,s("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps")],[Ze+4,-10.5,xn,s("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF\u09B0 \u09B8\u09CD\u09A4\u09B0","Dense sand")],[Ze+4,-3,xn,s("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay")]]},{id:"rise",n:s("\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC","Rising"),h:s("\u09AD\u09AC\u09A8 \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u0989\u09A0\u09AC\u09C7","How the building goes up"),t:s("\u099B\u09AC\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7\u09B0 \u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u09B8\u09AE\u09AF\u09BC \u098F\u0997\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A8\u0964","Drag the slider under the picture to move through time."),day:-1,R:Kt*.62+5,y:Kt*.42,a:-34*_n,p:16,time:1,fine:s("\u09B8\u09AE\u09AF\u09BC \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995, \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8 \u0993 \u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","Times are estimates. Approval and weather can change them.")},{id:"ground",n:s("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),h:t.ground==="shop"?s("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u09A6\u09CB\u0995\u09BE\u09A8","Shops on the ground floor"):s("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking on the ground floor"),t:s("\u0989\u09AA\u09B0\u09C7\u09B0 \u09A4\u09B2\u09BE\u0997\u09C1\u09B2\u09CB \u09A4\u09C1\u09B2\u09C7 \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7, \u09AF\u09BE\u09A4\u09C7 \u09AD\u09C7\u09A4\u09B0\u099F\u09BE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","The floors above are lifted so you can see inside."),up:1,gap:26,R:Math.max(c.W,c.D)*.62+3,y:1.5,a:-28*_n,p:34,facts:[[s("\u09B2\u09BF\u09AB\u099F","Lifts"),t.lifts?r(t.lifts)+s("\u099F\u09BF",""):""]],L:[[0,2.4,c.bz+c.cz+1,s("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")],[Ze-3,2.9,xn,s("\u0997\u09C7\u099F","Gate")],[-Ze+1.1,3.1,xn-1.7,s("\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8","Guard")]]},{id:"plate",n:s("\u098F\u0995 \u09A4\u09B2\u09BE","One floor"),h:s(`\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC ${r(c.units)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`${c.units} flat${c.units>1?"s":""} on each floor`),t:s("\u098F\u0995\u099F\u09BF \u09A4\u09B2\u09BE \u0995\u09C7\u099F\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB\u0964 \u09B8\u09AC \u09A4\u09B2\u09BE \u098F\u0995\u0987 \u09B0\u0995\u09AE\u0964","One floor, cut open. Every floor is the same."),plate:1,up:qt+1,gap:22,R:Math.max(c.W,c.D)*.6+2.5,y:tn(c,qt),a:-24*_n,p:50,facts:[[s("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),o(c.size)+s(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")]],L:[...c.F.map(C=>[C.x+c.fw/2,tn(c,qt)+1.6,c.bz+C.z+(C.back?1:-1)*c.fd*.5,s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+C.u,1]),[0,tn(c,qt)+1.6,c.bz+c.cz,s("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")]],fine:s("\u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u098F\u0995\u099F\u09BF \u09A7\u09BE\u09B0\u09A3\u09BE\u0964 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u0998\u09B0 \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","One possible layout. The approved plan may differ.")},{id:"flat",n:s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0","Inside a flat"),h:s(`${o(c.size)} \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`A ${o(c.size)} sq ft flat`),t:xe?s("\u09A8\u09BF\u099C\u09C7\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE \u09A5\u09C7\u0995\u09C7 \u09A4\u09CB\u09B2\u09BE \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Walls raised from our own floor plan. Turn it to see each room."):s("\u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Turn it to see each room."),studio:1,R:(xe?Math.max(xe.w,xe.h):Math.max(c.fw,c.fd))*.62+.8,y:.4,a:-26,p:48,facts:xe?[]:[[s("\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedrooms"),r(c.rooms.filter(C=>/bed|master/.test(C.t)).length)+s("\u099F\u09BF","")],[s("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),r(c.rooms.filter(C=>C.t==="bath").length)+s("\u099F\u09BF","")],[s("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),r(Math.min(c.nb,c.rooms.filter(C=>C.r===0).length))+s("\u099F\u09BF","")]],L:xe?[]:c.rooms.map((C,L,X)=>[_e.x+C.x+C.w/2,1.2,_e.z-C.y-C.h/2,ii(C,L,X)+(C.dim?` ${r(C.dim[0])}\xD7${r(C.dim[1])}`:""),{living:3,master:3,bed:2,dining:2,kitchen:2}[C.t]||0]),pics:["plan"],fine:xe?s("\u09A8\u0995\u09B6\u09BE\u09B0 \u099B\u09AC\u09BF \u09A5\u09C7\u0995\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A4\u09CB\u09B2\u09BE, \u09AE\u09BE\u09AA \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995\u0964","Raised from the plan image. Sizes are approximate."):s("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"walk",n:s("\u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside"),h:s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09C7\u0981\u099F\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Walk through the flat"),t:s("\u0998\u09B0\u09C7\u09B0 \u09A8\u09BE\u09AE\u09C7, \u099B\u09CB\u099F \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u09AC\u09BE \u09AE\u09C7\u099D\u09C7\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u09A4\u09BE\u0995\u09BE\u09A8\u0964","Tap a room name, the small plan or the floor. Drag to look around."),walk:1,R:13,y:0,a:0,p:5,fine:s("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"roof",n:s("\u099B\u09BE\u09A6","Roof"),h:fs.length?s("\u099B\u09BE\u09A6\u09C7 \u09AF\u09BE \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","What is on the roof"):s("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),t:s("\u09B8\u09AC \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u0964","Shared by every owner."),R:Math.max(c.W,c.D)*.6+2,y:zt+.5,a:28*_n,p:40,facts:fs.map(C=>[s(...ss[C.k]),a(Math.round(C.w/Yn))+" \xD7 "+ne(Math.round(C.d/Yn))]),L:fs.map(C=>[C.x,zt+1.6,c.bz+C.z,s(...ss[C.k]),ss[C.k][2]])},{id:"done",n:s("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Finished"),h:s("\u09B6\u09C7\u09B7 \u09B9\u09B2\u09C7 \u09AF\u09C7\u09AE\u09A8 \u09B9\u09AC\u09C7","How it will look"),t:s("\u099B\u09AC\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7\u09B0 \u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u09B8\u0995\u09BE\u09B2 \u09A5\u09C7\u0995\u09C7 \u09B0\u09BE\u09A4 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Drag the slider under the picture from morning to night."),sun:1,R:Kt*.57+4.5,y:Kt*.47,a:(d?-27:-36)*_n,p:4,facts:[[s("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),s(`\u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${r(c.floors)} \u09A4\u09B2\u09BE`,`Ground + ${c.floors}`)],[s("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats"),r(c.floors*c.units)+s("\u099F\u09BF","")],t.cost?.share&&[s("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0","Land share"),h(t.cost.land)]],feat:He(s(t.featBn,t.featEn||t.featBn)),pics:["front"],fine:St===void 0?"":s("\u09B0\u09CB\u09A6 \u0986\u09B8\u09C7 \u099C\u09AE\u09BF\u09B0 \u0986\u09B8\u09B2 \u09A6\u09BF\u0995 \u09A7\u09B0\u09C7\u0964","Sunlight follows the plot\u2019s real direction.")},{id:"share",n:s("\u0995\u09CB\u09A8 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Choose a flat"),h:E?s(`${r(gi)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u0996\u09BE\u09B2\u09BF \u0986\u099B\u09C7`,`${gi} flats available`):s("\u09A8\u09BF\u099C\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8","Choose your flat"),t:s("\u09AD\u09AC\u09A8\u09C7\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7 \u09AF\u09C7 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u099A\u09BE\u09A8 \u09A4\u09BE\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09AA\u09C7\u099B\u09A8\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u0993 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Tap a flat on the building. Turn it to see the flats at the back."),share:1,R:Kt*.6+4,y:Kt*.43,a:-30*_n,p:14},gt.length&&{id:"cost",n:s("\u09B9\u09BF\u09B8\u09BE\u09AC","Costs"),h:s("\u0986\u0997\u09C7 \u099C\u09AE\u09BF, \u09AA\u09B0\u09C7 \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3","Land first, construction later"),t:s("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0\u09C7\u09B0 \u099F\u09BE\u0995\u09BE \u0986\u0997\u09C7 \u09A6\u09BF\u09A4\u09C7 \u09B9\u09AF\u09BC\u0964 \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u099F\u09BE\u0995\u09BE \u09AA\u09B0\u09C7, \u09B6\u09B0\u09CD\u09A4 \u09B8\u09AC\u09BE\u0987 \u09AE\u09BF\u09B2\u09C7 \u09A0\u09BF\u0995 \u0995\u09B0\u09C7\u09A8\u0964","The land share is paid first. Construction comes later, on terms all owners agree together."),cost:1,R:Kt*.6+6,y:Kt*.4,a:-30*_n,p:14,facts:[...gt.map(C=>[C[0],l(C[1]),C[2]]),[s("\u09AE\u09CB\u099F","Total"),l(t.cost.share)],[s("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","Per sq ft"),l(t.cost.psf)]],L:gt.map(C=>[c.W/2+.3,C[3],c.bz+c.D/2,`${C[0]} ${r(Math.round(C[1]/Pt*100))}%`,2]),fine:s("\u098F\u0996\u09A8 \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 \u09B9\u09BF\u09B8\u09BE\u09AC\u0964 \u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u0985\u0999\u09CD\u0995 \u099A\u09C1\u0995\u09CD\u09A4\u09BF\u09A4\u09C7 \u09A5\u09BE\u0995\u09AC\u09C7\u0964","An estimate so far. The contract states the final amount.")},U.length&&{id:"pay",n:s("\u099C\u09AE\u09BF\u09B0 \u0995\u09BF\u09B8\u09CD\u09A4\u09BF","Payments"),h:s(`\u099C\u09AE\u09BF\u09B0 \u099F\u09BE\u0995\u09BE ${r(U.length)} \u09AC\u09BE\u09B0\u09C7`,`The land share in ${U.length} payments`),t:s("\u098F\u0995\u09C7\u0995\u099F\u09BF \u09B8\u09CD\u09A4\u09AE\u09CD\u09AD \u098F\u0995\u09C7\u0995\u09AC\u09BE\u09B0\u09C7\u09B0 \u099F\u09BE\u0995\u09BE, \u0989\u099A\u09CD\u099A\u09A4\u09BE \u099F\u09BE\u0995\u09BE\u09B0 \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3\u0964","Each column is one payment. Its height is the amount."),pay:1,studio:2,R:Math.max(9,Math.min(17,U.length*.55)),y:5,a:-18,p:16,facts:[...U.filter(C=>!C.i).map(C=>[s(C.bn,C.en),l(C.amount)]),...U.some(C=>C.i)?[[s(`\u0995\u09BF\u09B8\u09CD\u09A4\u09BF, ${r(U.filter(C=>C.i).length)}\u099F\u09BF`,`${U.filter(C=>C.i).length} instalments`),s("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF ","")+l(U.find(C=>C.i).amount)]]:[]],L:ot.filter(C=>!C[2].i||C[2].i===1).map(C=>[C[0],C[1]+.6,0,s(C[2].bn,C[2].en)+": "+h(C[2].amount),1])}].filter(Boolean),Fn=Nt("div",{c:"t3l","aria-hidden":"true"}),Hn=Nt("div",{c:"t3z",hidden:!0}),Un=Nt("div",{c:"t3v"},_,Fn),On=Nt("h3"),Pi=Nt("p"),Je=Nt("div",{c:"t3b"}),Ln=Nt("div",{c:"t3n",role:"tablist","aria-label":s("\u09A7\u09BE\u09AA","Steps")},re.map((C,L)=>Nt("button",{type:"button",role:"tab",onclick:()=>{fn(),ri(L),g&&!vi&&Un.scrollIntoView({block:"nearest",behavior:Js?"auto":"smooth"})}},C.n))),kn=Nt("button",{type:"button",c:"t3a",onclick:()=>{fn(),ri(Z-1)}},s("\u0986\u0997\u09C7","Back")),Zn=Nt("button",{type:"button",c:"t3a p",onclick:()=>{fn(),ri(Z+1<re.length?Z+1:0)}}),Wn=Nt("button",{type:"button",c:"t3p",onclick:()=>Rt?fn():Tf()}),Cs=Nt("button",{type:"button",c:"t3d2",onclick:()=>Rf()},s("\u09AD\u09BF\u09A1\u09BF\u0993","Video")),P=Nt("button",{type:"button",c:"t3f",onclick:()=>oh()}),Y=Nt("div",{c:"t3s","aria-live":"polite"},On,Pi),lt=Nt("span",{c:"t3o"}),tt=Nt("div",{c:"t3w"+(e.compact?" cmp":"")},Un,Hn,Nt("div",{c:"t3c"},Nt("strong",{},f,lt),Y,Je),Nt("div",{c:"t3g"},kn,Zn),Ln,Nt("div",{c:"t3t"},Wn,Cs,P));n.replaceChildren(tt),_.setAttribute("role","img"),_.setAttribute("aria-label",s(`${f}-\u098F\u09B0 \u09E9\u09A1\u09BF \u099B\u09AC\u09BF, \u0986\u0999\u09C1\u09B2 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0998\u09CB\u09B0\u09BE\u09A8\u09CB \u09AF\u09BE\u09AF\u09BC`,`3D model of ${f}. Drag to turn it.`));let Z=0,It=0,Ft=0,Rt=0,kt=3,Ht=0,ie=!0,Te=!1,Yt=1,me=1,ke=Et.map(()=>[0,0]),se={a:-30,p:30,r:40,y:2,x:0,z:0},ue={...se},Ue=1,Zt=[],wn=0,be=null,We=C=>{be||(kt=Math.max(kt,C||2),!Ht&&ie&&!Te&&(Ht=requestAnimationFrame(Sa)))};function ze(C){let L=re[Z],X=Lu(C,c.floors),dt=!L.share&&!L.cost&&!L.pay&&L.studio===void 0,Ct=!L.time&&!L.cut&&!L.fence,wt=!L.fence&&!L.cost&&L.studio===void 0;bt.visible=wt,At.pile.visible=!!(L.cut||X.pile>0&&X.base<1&&wt),At.pile.scale.y=Math.max(.02,L.cut?1:X.pile),At.base.visible=!!(L.cut||X.base>0&&L.time&&X.frame<1.5);let Mt=L.cut?0:Ct?c.floors+2:X.frame,Wt=L.cut?0:Ct?c.floors+1:X.skin;Et.forEach((Jt,Vt)=>{Jt.visible=Mt>Vt&&(!L.plate||Vt<=qt||Vt>qt);let qe=L.up&&Vt>=L.up?1:0;ke[Vt][1]=qe}),xt.forEach((Jt,Vt)=>{Jt.visible=Wt>Vt-.5&&!(L.plate&&Vt===qt)&&!(L.share&&E&&!1);let qe=Ct||X.win>.5;Jt.children.forEach(Ve=>{/glass|frame|rail|lamp|leaf|steel|led|bronze|iron|soffit/.test(Ve.name)&&(Ve.visible=qe)})});let jt=Ct?1:X.paint;m.wall.color.copy(Ci("#a9674a",x,jt)),m.dark.color.copy(Ci("#a9674a",d||t.col&&t.col!=="white"?p:"#8b847b",jt)),m.trim.color.copy(Ci("#b9b8b2",d?d[2]:"#f3efe6",jt)),Ut.visible=!!(Ct&&!L.plate||L.time&&X.win>.9),d&&Ut.children.forEach(Jt=>{/^(ceil|ledc)$/.test(Jt.name)&&(Jt.visible=L.id!=="ground")}),ae.visible=Ct&&!L.plate&&L.id!=="ground"||!!L.time&&X.roof>.4,de.visible=!!L.time&&C>262&&X.paint<.3,Se.visible=!!L.plate,Rs.visible=!!L.walk,L.walk&&(xt[Bt.k].visible=Et[Bt.k].visible=!1),$.far.visible=!!L.walk,N.visible=!!L.share,$.rear.visible=L.studio===void 0,$.front.visible=L.studio===void 0&&!L.cut,$.plot.visible=L.studio===void 0&&!L.cut,$.fence.visible=!!L.fence||!!L.time&&C<240,$.yard.visible=L.studio===void 0&&!L.cut&&!L.fence&&!L.cost&&(Ct||X.win>.9),$.board.visible=!!L.fence||!!L.time&&X.paint<.5,$.dim.visible=!!L.fence,G&&(G.visible=!!L.fence),G?.visible&&G.material.map&&$.fence.children.forEach(Jt=>Jt.visible=!/leaf/.test(Jt.name)),Pe.visible=L.studio!==void 0,Pe.children.forEach(Jt=>Jt.visible=L.studio===1||Jt===Le),it.visible=!!L.cost,nt.visible=!!L.pay,y.shadowMap.needsUpdate=!0}function _i(C){let L=re[Z],X=L.studio!==void 0,dt=-23.44*Math.cos((new Date().getMonth()*30.4+25)/365*2*Math.PI),Ct=23.8*gn,wt=dt*gn,Mt=(C-12)*15*gn,Wt=Math.asin(Math.sin(Ct)*Math.sin(wt)+Math.cos(Ct)*Math.cos(wt)*Math.cos(Mt)),jt=Math.atan2(-Math.sin(Mt),Math.tan(wt)*Math.cos(Ct)-Math.sin(Ct)*Math.cos(Mt))/gn,Jt;if(L.sun){let[yi,Mr]=Lt(jt),Pa=Math.cos(Wt);Jt=[yi*Pa,Math.max(.06,Math.sin(Wt)),Mr*Pa]}else Jt=L.walk?[-.5,.42,c.F[Bt.f].back?-.75:.75]:X?[-.45,.8,.5]:[-.52,.62,.58];let Vt=L.sun?Pn(Math.sin(Wt)*5+.55,0,1):1,qe=L.sun?Pn(1-Math.sin(Wt)*2.2,0,1)*Vt:0,Ve=L.walk?tn(c,Bt.k):L.y||0,Gi=L.R*1.25+6;I.position.set(Jt[0]*90,Jt[1]*90+Ve,Jt[2]*90),I.target.position.set(0,Ve,0),I.target.updateMatrixWorld(),I.color.copy(Ci("#fff6e6","#ff9b4a",qe)),I.intensity=2.7*Vt;let jn=I.shadow.camera;if(jn.left=jn.bottom=-Gi,jn.right=jn.top=Gi,jn.near=10,jn.far=190,jn.updateProjectionMatrix(),S.intensity=.8+.4*Vt,S.color.copy(Ci("#5f83a8","#dcebf5",Vt)),w.environment=Vt>.3?D:B,w.environmentIntensity=L.walk?.75:Vt>.3?.5+.3*Vt:1.6,w.userData.night=Vt<=.3,L.walk?(S.intensity=M?2.3:d?2.1:2.45,S.color.set("#fff9f0"),S.groundColor.set("#e6ddd0")):S.groundColor.set("#8c8468"),!M){I.intensity=(L.walk?5:4.7)*Vt,L.walk||(S.intensity=X?1.15:1.1-.2*Vt,w.environmentIntensity=X?.5:Vt>.3?.42:1.9);for(let yi of z)m[yi].envMap=Vt>.3?D:B,m[yi].envMapIntensity=(Vt>.3?.45+.55*Vt:1.1)*(yi==="silver"?.8:1)}ve={hemi:S.intensity,env:w.environmentIntensity,day:Vt,low:qe,R:Gi,ty:Ve,v:Jt,st:X,walk:!!L.walk};let an=Pn(1-Vt*1.5,0,1);m.glass.emissiveIntensity=(M?1.25:.85)*an,m.glass2.emissiveIntensity=(M?.16:.85)*an;for(let yi of["glass","glass2","nw","nw2"])m[yi].userData.d&&(m[yi].userData.d.value=L.walk?.5:.02+.42*Vt);if(b&&(b.out.uniforms.b.value=L.walk||X?0:an>.02?.9*an:0),m.lamp.emissiveIntensity=.4+2.4*an,m.led){m.led.emissiveIntensity=.35+3.4*an,m.cove.emissiveIntensity=1.5,m.lobw.emissiveIntensity=.08+.75*an;let yi=L.walk||X?0:an;for(let[Mr,Pa]of[["wall",.3],["trim",.07],["stone",.3],["soffit",.8],["marble",.14],["leaf",.035],["leaf2",.045],["bronze",.22],["dark",.22],["ceil",1.1]])m[Mr].emissive.set(Mr==="leaf"||Mr==="leaf2"?"#9fd06a":"#ffc98f"),m[Mr].emissiveIntensity=Pa*yi}m.nw2.emissiveIntensity=.9*an,m.nw.emissiveIntensity=.05*an,at.opacity=.5*an,Tt.forEach(yi=>yi.visible=an>.02),m.shop.emissiveIntensity=.35+1.2*an,F.visible=!X,F.material.opacity=.15+.75*Vt,F.material.color.copy(Ci(Ci("#4a5c70","#ffffff",Vt),"#ffc9a0",qe*.8));let t0=X?"#d5dfe2":Ci(Ci("#0d2036","#4d8cc8",Vt),"#6b7fa3",qe*.5),Ia=X?"#e9eef0":Ci(Ci("#3a5268","#d3e4f0",Vt),"#f2bd8c",qe*.6);W(t0,Ia),w.fog.color.copy(Ia instanceof ee?Ia:new ee(Ia)),w.fog.near=X?60:M?62:75,w.fog.far=X?120:M?150:210,y.shadowMap.needsUpdate=!0}let si=new st,Li=new st,Ee=new st,rn=new ee,Jn=new ee,ve=null;function on(C,L,X){let{R:dt,ty:Ct,v:wt,day:Mt,low:Wt,walk:jt,st:Jt}=ve,Vt=X(C+1,5)*6.283,qe=Math.sqrt(X(C+1,7))*(jt?2.2:1.5);si.set(...wt).normalize(),Li.set(0,1,0).cross(si).normalize(),Ee.crossVectors(si,Li),I.position.copy(si).multiplyScalar(90).addScaledVector(Li,Math.cos(Vt)*qe).addScaledVector(Ee,Math.sin(Vt)*qe),I.position.y+=Ct;let Ve=jt?.04+.75*(C+.5)/L:.05+.95*(C+.5)/L,Gi=C*2.39996+.4,jn=Math.sqrt(1-Ve*Ve);R.target.position.set(0,Ct,0),R.target.updateMatrixWorld(),R.position.set(Math.cos(Gi)*jn*90,Ve*90+Ct,Math.sin(Gi)*jn*90);let an=R.shadow.camera;an.right!==dt&&(an.left=an.bottom=-dt,an.right=an.top=dt,an.near=10,an.far=190,an.updateProjectionMatrix()),rn.set(w.userData.top),Jn.set(w.userData.low),R.color.copy(Jn).lerp(rn,.35*Ve).lerp(rn.set("#fff"),Jt?.5:.25),R.intensity=jt?d?4.7:5.5:Jt?2.4:2.25*(.34+.66*Mt),S.intensity=ve.hemi*(jt?.95:.3),w.environmentIntensity=ve.env*(jt?.85:.45)}let Kn=()=>{R.intensity=0,S.intensity=ve.hemi,w.environmentIntensity=ve.env,I.position.set(ve.v[0]*90,ve.v[1]*90+ve.ty,ve.v[2]*90)},Ks=!1,hf=0;function uf(){if(M)return y.render(w,v);Ks&&(Kn(),Ks=!1,y.shadowMap.needsUpdate=!0),b.move(w,v)}function ff(C){if(M||!ve)return!1;Ks=!0;let L=performance.now();b.n||(hf=L);let X=!0,dt=0,Ct=ve.walk?.55:ve.st?.7:1.3;do X=b.step(w,v,on,Ct),dt++;while(X&&(C?performance.now()-L<2500:dt<3&&performance.now()-L<9));return b.show(),!C&&b.n>2&&performance.now()-hf>b.n*260&&(b.N=Math.min(b.N,14),X=b.n<b.N),X}function df(C){if(M||ve?.st)return;let L=Math.max(75,C+28);w.fog.near=L,w.fog.far=L+135}function js(){let C=re[Z],L=v.aspect,X=v.fov*gn/2,dt=Math.atan(Math.tan(X)*L);return C.R/Math.sin(Math.min(X,dt))*(L<1?.86:.9)}function wa(){let C=re[Z].walk;v.fov=C?Pn(76/Math.sqrt(Math.min(1.5,v.aspect)),62,80):34,v.near=C?.07:.3,v.updateProjectionMatrix()}function xo(){if(be)return;let C=Un.getBoundingClientRect();if(!(C.width<2)){if(Yt=C.width,me=C.height,y.setSize(Yt,me,!1),b){let L=y.getDrawingBufferSize(new le);b.size(L.x,L.y)}v.aspect=Yt/me,wa(),ue.r=js()*Ue,We(2)}}function Sa(){if(Ht=0,be)return;let C=0,L=Js?1:M?.4:.085;for(let Mt in se){let Wt=ue[Mt]-se[Mt];Math.abs(Wt)>.004?(se[Mt]+=Wt*L,C=1):se[Mt]=ue[Mt]}if(Math.abs(It-Ft)>.5){let Mt=It-Ft;Ft+=Js?Mt:Math.sign(Mt)*Math.min(Math.abs(Mt),Math.max(M?14:3,Math.abs(Mt)*(M?.16:.07))),ze(Ft),C=1,re[Z].time&&Qs()}else Ft!==It&&(Ft=It,ze(Ft),C=1);let X=re[Z].gap||0;ke.forEach((Mt,Wt)=>{let jt=Mt[1]*X,Jt=jt-Mt[0];Math.abs(Jt)>.01?(Mt[0]+=Js?Jt:Jt*(M?.4:.1),C=1,y.shadowMap.needsUpdate=!0):Mt[0]=jt,Et[Wt].position.y=Mt[0],xt[Wt]&&(xt[Wt].position.y=Mt[0])}),Ut.visible&&(ae.position.y=zt+ke[c.floors+1][0]),Rt&&!yo&&!M&&performance.now()-wn<3200&&(ue.a+=.1,C=1);let dt=se.a*gn,Ct=se.p*gn;v.position.set(se.x+Math.sin(dt)*Math.cos(Ct)*se.r,se.y+Math.sin(Ct)*se.r,se.z+Math.cos(dt)*Math.cos(Ct)*se.r),re[Z].cut||(v.position.y=Math.max(.7,v.position.y)),v.lookAt(se.x,se.y,se.z),re[Z].walk&&Jm(performance.now())&&(C=1),df(se.r),H.position.copy(v.position),F.position.copy(v.position);let wt=C||--kt>0;if(wt||yo)uf();else if(M)uf();else{ff()&&(Ht=requestAnimationFrame(Sa));return}$m(),(wt||!M&&!yo)&&(Ht=requestAnimationFrame(Sa))}let Ta=new st;function $m(){let C=[],L=Math.abs(se.r-ue.r)<2&&Math.abs(se.a-ue.a)<25;for(let X of Zt){Ta.set(...X.p).project(v);let dt=(Ta.x+1)/2*Yt,Ct=(1-Ta.y)/2*me;X.w||=X.e.offsetWidth;let wt=X.w/2+4,Mt=!L||Ta.z>1||dt<wt||dt>Yt-wt||Ct<18||Ct>me-14||C.some(Wt=>Math.abs(Wt[0]-dt)<Wt[2]+wt&&Math.abs(Wt[1]-Ct)<30);X.e.style.opacity=Mt?0:1,Mt||C.push([dt,Ct,wt]),X.e.style.transform=`translate(${dt.toFixed(1)}px,${Ct.toFixed(1)}px) translate(-50%,-50%)`}}let Qs=()=>{};function pf(C){let L=(C||[]).filter(X=>X&&X[1]);return L.length?Nt("dl",{},L.map(([X,dt,Ct])=>Nt("div",{},Nt("dt",{},Ct&&Nt("i",{style:"background:"+Ct}),X),Nt("dd",{},dt)))):""}let jc=(C,L,X,dt,Ct,wt)=>{let Mt=Nt("input",{type:"range",min:C,max:L,step:dt,value:X,"aria-label":wt,oninput:()=>{fn(),Wt(),Ct(+Mt.value)}}),Wt=()=>Mt.style.setProperty("--p",(Mt.value-C)/(L-C)*100+"%");return Wt(),Mt.set=jt=>{Mt.value=jt,Wt()},Mt},Xm=()=>kt>0;function ri(C,L){wn=performance.now(),Z=Pn(C,0,re.length-1);let X=re[Z];On.textContent=X.h,Pi.textContent=X.t,[...Ln.children].forEach((wt,Mt)=>{wt.setAttribute("aria-selected",Mt===Z),wt.tabIndex=Mt===Z?0:-1}),lt.textContent=s(`\u09A7\u09BE\u09AA ${r(Z+1)}/${r(re.length)}`,`Step ${Z+1} of ${re.length}`),kn.disabled=!Z,Zn.textContent=Z+1<re.length?s("\u09AA\u09B0\u09C7: ","Next: ")+re[Z+1].n:s("\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Start again"),Fn.replaceChildren(),Zt=(X.L||[]).filter(Boolean).map(wt=>{let Mt=Nt("span",{c:wt[4]?"hi":""},wt[3]);return Fn.append(Mt),{p:wt.slice(0,3),e:Mt,o:wt[4]||0}}).sort((wt,Mt)=>Mt.o-wt.o);let dt=(X.pics||[]).flatMap(Fe),Ct=[pf(X.facts)];if(Qs=()=>{},Hn.replaceChildren(),Hn.hidden=!(X.time||X.sun||X.walk&&c.floors>1),X.time){let wt=Nt("b",{c:"t3d"}),Mt=Nt("span"),Wt=jc(0,Qt,0,1,Jt=>{It=Jt,Ft=Jt,ze(Jt),Qs(),We(2)},s("\u09B8\u09AE\u09AF\u09BC","Time"));Qs=()=>{let Jt=Lu(Ft,c.floors);wt.textContent=i?Jt.t[1]:Jt.t[0],Mt.textContent=pe(Ft),(document.activeElement!==Wt||Rt)&&Wt.set(Ft)};let jt=Nt("button",{type:"button",c:"t3y",onclick:()=>{fn(),Ft=0,It=Qt,ze(0),Qs(),We(3)}},s("\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 \u099A\u09BE\u09B2\u09BE\u09A8","Play from start"));Hn.append(Nt("div",{c:"t3r"},Nt("div",{c:"t3u"},wt,Mt,jt),Wt)),Ft=0,It=(e.shot||Js,Qt)}else if(X.sun){let wt=Nt("span"),Mt=jt=>{let Jt=Math.round(jt%1*60),Vt=Math.floor(jt);return s(`${Vt<6?"\u09B0\u09BE\u09A4":Vt<12?"\u09B8\u0995\u09BE\u09B2":Vt<15?"\u09A6\u09C1\u09AA\u09C1\u09B0":Vt<18?"\u09AC\u09BF\u0995\u09BE\u09B2":Vt<20?"\u09B8\u09A8\u09CD\u09A7\u09CD\u09AF\u09BE":"\u09B0\u09BE\u09A4"} ${r(Vt%12||12)}\u099F\u09BE${Jt?" "+r(Jt):""}`,`${Vt%12||12}${Jt?":"+String(Jt).padStart(2,"0"):""} ${Vt<12?"am":"pm"}`)},Wt=jc(6,21,Nn.v,.5,jt=>{Nn.v=jt,wt.textContent=Mt(jt),_i(jt),We(2)},s("\u09A6\u09BF\u09A8\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC","Time of day"));wt.className="t3d",wt.textContent=Mt(Nn.v),Hn.append(Nt("div",{c:"t3r"},Nt("div",{c:"t3u"},wt),Wt)),Ct.unshift(mf()),X.feat.length&&Ct.push(Nt("ul",{},X.feat.map(jt=>Nt("li",{},jt))))}else X.walk?Ct.push(Zm(),mf()):X.share&&Ct.push(E?Nt("p",{c:"t3k"},[["free",s("\u0996\u09BE\u09B2\u09BF","Free")],["hold",s("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold")],["sold",s("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")]].map(([wt,Mt])=>Nt("span",{},Nt("i",{style:"background:"+A[wt]}),Mt))):"",_o);if(X.time||(Ft=It=X.day??Qt),dt.length&&Ct.push(Nt("div",{c:"t3i"},dt.map(wt=>Nt("button",{type:"button",onclick:()=>Qm(wt)},Nt("img",{src:wt.src,alt:s({land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE"}[wt.k],{land:"Photo of the land",top:"Land from above",front:"Picture of the building",plan:"Floor plan"}[wt.k]),loading:"lazy"}))))),X.id==="land"&&/^-?\d{1,2}\.\d+,\s*-?\d{1,3}\.\d+$/.test(t.map||"")&&Ct.push(Nt("a",{href:"https://www.google.com/maps?q="+t.map.replace(/\s/g,""),target:"_blank",rel:"noopener"},s("\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u099F\u09BF \u09A6\u09C7\u0996\u09C1\u09A8","See the place on a map"))),X.fine&&Ct.push(Nt("p",{c:"t3e"},X.fine)),Je.replaceChildren(...Ct.filter(Boolean)),Je.scrollTop=0,eh.hidden=!X.walk,tt.classList.toggle("wk",!!X.walk),wa(),X.walk&&(Ct.length,th<0&&Ca(Bt.f,Bt.k)),Ue=1,Object.assign(ue,{a:se.a+((X.a-se.a+540)%360-180),p:X.p,y:(X.y||0)+(g&&!X.studio&&!X.cut?X.R*.13:0),x:0,z:X.cut?c.pl/4:X.studio||X.fence?0:X.id==="roof"||X.plate?c.bz:0}),ue.r=js(),(L||Js)&&Object.assign(se,ue),ze(Ft),_i(X.sun?Nn.v:10),Qs(),X.walk){let wt=Math.max(0,c.rooms.findIndex(Mt=>Mt.t==="living"));Bt.at=wt,Bt.path=[],Is(wt,null,1),Rt&&jm()}e.onstep?.(X.id),We(3)}let Qc=C=>s($s[C][0],$s[C][1]);function mf(){return Nt("div",{c:"t3st"},Nt("b",{},s("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09A7\u09B0\u09A8","Style")),Nt("div",{c:"t3q"},Object.keys($s).map(C=>Nt("button",{type:"button",title:s($s[C][2],$s[C][3]),"aria-pressed":C===c.style,onclick:()=>{C!==c.style&&(fn(),e.onstyle?.(C,Nn.v))}},Qc(C)))),Nt("p",{c:"t3e"},c.style===e.base?s("\u0995\u09BE\u09B2\u09CD\u09AA\u09A8\u09BF\u0995 \u09A8\u0995\u09B6\u09BE, \u0986\u09B8\u09B2 \u09A8\u0995\u09B6\u09BE \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","An artist\u2019s idea. The engineer sets the final design."):s(`\u098F\u0987 \u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AC\u09BE\u099B\u09BE \u09A7\u09B0\u09A8 ${Qc(e.base)}\u0964 \u098F\u099F\u09BF \u09B6\u09C1\u09A7\u09C1 \u09A4\u09C1\u09B2\u09A8\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF, \u0996\u09B0\u099A\u0993 \u0986\u09B2\u09BE\u09A6\u09BE \u09B9\u09AC\u09C7\u0964`,`The style chosen for this project is ${Qc(e.base)}. This one is for comparison, and its cost would differ.`)))}let _o=Nt("div",{c:"t3h"});function gf(C){rt=C,ft();let L=ut[C],X=L?.r,dt=X?.status||"free";if(!L)return _o.replaceChildren(),We();let Ct=s(`${r(L.k+1)} \u09A4\u09B2\u09BE, \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ${L.f.u}`,`Level ${L.k+1}, flat ${L.f.u}`),wt=!E||X&&dt!=="sold";_o.replaceChildren(Nt("b",{c:"t3d"},Ct),pf([[s("\u09B8\u09BE\u0987\u099C","Size"),X?.size?s(X.size,String(X.size).replace(/[০-৯]/g,Mt=>Wm.indexOf(Mt)).replace("\u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","sq ft")):o(c.size)+s(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")],[s("\u09A6\u09BF\u0995","Side"),L.f.back?s("\u09AA\u09C7\u099B\u09A8\u09C7","Back"):s("\u09B8\u09BE\u09AE\u09A8\u09C7, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995\u09C7","Front, facing the road")],X?.price&&t.cost&&[s("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0","Land share"),l(+X.price)],E&&[s("\u0985\u09AC\u09B8\u09CD\u09A5\u09BE","Status"),X?{free:s("\u0996\u09BE\u09B2\u09BF","Free"),hold:s("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold"),sold:s("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")}[dt]||s("\u0996\u09BE\u09B2\u09BF","Free"):s("\u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09A8\u09C7\u0987","Not listed")]]),Nt("button",{type:"button",c:"t3a",onclick:()=>{fn(),Ca(ut[C].f.i,ut[C].k),ri(re.findIndex(Mt=>Mt.id==="walk"))}},s("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside this flat")),wt&&e.onflat?Nt("button",{type:"button",c:"t3a p",onclick:()=>e.onflat(Ct)},s("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09A8\u09BF\u09AF\u09BC\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u09C1\u09A8","Ask about this flat")):""),qm&&g&&!vi&&_o.getBoundingClientRect().bottom>innerHeight&&_o.scrollIntoView({block:"nearest",behavior:"smooth"}),We()}let qm=!Js,Bt={f:0,k:qt,x:0,z:0,a:0,p:-4,at:0,path:[],end:null},Rs=new Sn;Rs.visible=!1,bt.add(Rs);let th=-1,Aa=null,eh=Nt("div",{c:"t3m",hidden:!0});Un.append(eh);let br=Ei(c),nh=C=>typeof C=="string"?br[+C[1]]:c.rooms[C],Ea=(C,L)=>{let X=c.F[Bt.f];return[X.x+C,X.back?X.z+L:X.z-L]},xf=(C,L)=>{let X=c.F[Bt.f];return[C-X.x,X.back?L-X.z:X.z-L]},vo=[],_f=(C,L)=>Math.atan2(C,-L)/gn;{for(let C of qs(c,c.F[0]).doors)C.q&&vo.push([c.rooms.indexOf(C.r),c.rooms.indexOf(C.q),C.ax==="u"?[(C.a+C.b)/2,C.at]:[C.at,(C.a+C.b)/2]]);br.forEach((C,L)=>vo.push(["b"+L,c.rooms.indexOf(C),[C.x+C.w/2+C.w*.155,0]]))}let vf=C=>{if(typeof C=="string"){let Vt=nh(C);return{u:Vt.x+Vt.w/2,v:-.55,l:[Vt.x+Vt.w/2,-9]}}let L=nh(C),X=vo.find(Vt=>Vt[0]===C)||vo.find(Vt=>Vt[1]===C),dt=L.w*L.h<7.5&&L.t!=="foyer",Ct=dt?.12:.5,wt=(Vt,qe,Ve)=>qe+Ct>Ve-Ct?(qe+Ve)/2:Pn(Vt,qe+Ct,Ve-Ct),Mt=L.t==="foyer"?[L.x+L.w/2,L.y+L.h-.6]:X?X[2]:[L.x,L.y],Wt=wt(Mt[0],L.x,L.x+L.w),jt=wt(Mt[1],L.y,L.y+L.h),Jt=L.t==="foyer"?[L.x+L.w/2,-3]:[Wt<L.x+L.w/2?L.x+L.w:L.x,jt<L.y+L.h/2?L.y+L.h:L.y].map((Vt,qe)=>Vt*.62+(qe?L.y+L.h/2:L.x+L.w/2)*.38);return dt?{u:Pn(Mt[0],L.x+.12,L.x+L.w-.12),v:Pn(Mt[1],L.y+.12,L.y+L.h-.12),l:[L.x+L.w/2+(L.x+L.w/2-Mt[0])*.5,L.y+L.h/2+(L.y+L.h/2-Mt[1])*.5]}:{u:Wt,v:jt,l:Jt}},yf=(C,L,X)=>{let dt=Ea(C,L),Ct=Ea(...X);return _f(Ct[0]-dt[0],Ct[1]-dt[1])},ih=C=>typeof C=="string"?-17:-11;function Is(C,L,X){let dt=L||vf(C),Ct=Bt.at,wt=new Map([[Ct,null]]),Mt=[Ct];for(;Mt.length;){let Jt=Mt.shift();if(Jt===C)break;for(let Vt of vo)for(let[qe,Ve]of[[Vt[0],Vt[1]],[Vt[1],Vt[0]]])qe===Jt&&!wt.has(Ve)&&(wt.set(Ve,[Jt,Vt[2]]),Mt.push(Ve))}let Wt=[],jt=C;for(;wt.get(jt);)Wt.unshift(wt.get(jt)[1]),jt=wt.get(jt)[0];if(Bt.at=C,Bt.path=[...Wt,[dt.u,dt.v]].map(Jt=>Ea(...Jt)),Bt.end=dt.l?yf(dt.u,dt.v,dt.l):null,X||Js){let Jt=Bt.path.pop();Bt.x=Jt[0],Bt.z=Jt[1],Bt.path=[],Bt.end!==null&&(Bt.a=Bt.end),Bt.end=null,Bt.p=ih(C)}Ym(),We(3)}function Ca(C,L){if(Bt.f=Pn(C,0,c.F.length-1),Bt.k=Pn(L,1,c.floors),th!==Bt.f&&(Rs.traverse(X=>X.geometry?.dispose?.()),Rs.clear(),Rs.add(Fc(m,c,c.F[Bt.f],0,2.87,1)),th=Bt.f,Aa=bm(c,c.F[Bt.f],X=>{fn(),Is(X)}),eh.replaceChildren(Aa.svg)),Rs.position.y=tn(c,Bt.k),re[Z].walk){ze(Ft),_i(10);let X=Math.max(0,c.rooms.findIndex(dt=>dt.t==="living"));Bt.at=X,Is(X,null,1)}}let sh=Nt("div",{c:"t3r2"});function Ym(){[...sh.querySelectorAll("[data-r]")].forEach(L=>L.setAttribute("aria-pressed",L.dataset.r===String(Bt.at)));let C=nh(Bt.at);re[Z].walk&&(On.textContent=typeof Bt.at=="string"?s("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"):ii(C,Bt.at,c.rooms))}function Zm(){let C=Nt("span"),L=c.floors>1&&jc(1,c.floors,Bt.k,1,X=>{Bt.k=X,C.textContent=s(r(X+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+(X+1)),Rs.position.y=tn(c,X),ze(Ft),_i(10),We(4)},s("\u0995\u09CB\u09A8 \u09A4\u09B2\u09BE","Level"));return C.textContent=s(r(Bt.k+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+(Bt.k+1)),sh.replaceChildren(Nt("div",{c:"t3q"},c.rooms.map((X,dt)=>X.t!=="corr"&&Nt("button",{type:"button","data-r":dt,onclick:()=>{fn(),Is(dt)}},ii(X,dt,c.rooms))),br.map((X,dt)=>Nt("button",{type:"button","data-r":"b"+dt,onclick:()=>{fn(),Is("b"+dt)}},s("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony")+(br.length>1?" "+r(dt+1):"")))),c.F.length>1&&Nt("div",{c:"t3q"},c.F.map((X,dt)=>Nt("button",{type:"button","aria-pressed":dt===Bt.f,onclick:Ct=>{fn(),Ca(dt,Bt.k),[...Ct.target.parentNode.children].forEach((wt,Mt)=>wt.setAttribute("aria-pressed",Mt===dt))}},s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+X.u)))),L&&(C.className="t3d",Hn.replaceChildren(Nt("div",{c:"t3r"},Nt("div",{c:"t3u"},C),L))),sh}let bf=0;function Jm(C){let L=Math.min(.08,(C-bf)/1e3||.016);bf=C;let X=0,dt=(wt,Mt)=>{let Wt=(wt-Bt.a+540)%360-180;return Bt.a+=Math.abs(Wt)<.3?Wt:Wt*Math.min(1,L*Mt),Math.abs(Wt)>.3};if(Bt.path.length){let[wt,Mt]=Bt.path[0],Wt=wt-Bt.x,jt=Mt-Bt.z,Jt=Math.hypot(Wt,jt),Vt=2.3*L;Jt<=Vt?(Bt.x=wt,Bt.z=Mt,Bt.path.shift()):(Bt.x+=Wt/Jt*Vt,Bt.z+=jt/Jt*Vt,Jt>.25&&dt(_f(Wt,jt),5)),X=1}else Bt.end!==null&&(Bt.p+=(ih(Bt.at)-Bt.p)*.1,dt(Bt.end,5)||(Bt.end=null),X=1);v.position.set(Bt.x,tn(c,Bt.k)+1.58,Bt.z+c.bz);let Ct=Math.cos(Bt.p*gn);if(v.lookAt(Bt.x+Math.sin(Bt.a*gn)*Ct,v.position.y+Math.sin(Bt.p*gn),Bt.z+c.bz-Math.cos(Bt.a*gn)*Ct),Aa){let[wt,Mt]=xf(Bt.x,Bt.z);Aa.set(wt,Mt,Bt.a)}return X}function Km(C){let L=_.getBoundingClientRect(),X=new jr;X.setFromCamera(new le((C.clientX-L.left)/L.width*2-1,1-(C.clientY-L.top)/L.height*2),v);let dt=X.ray.origin,Ct=X.ray.direction,wt=tn(c,Bt.k);if(Ct.y>-.03)return;let Mt=(wt-dt.y)/Ct.y,[Wt,jt]=xf(dt.x+Ct.x*Mt,dt.z+Ct.z*Mt-c.bz),Jt=c.rooms.findIndex(Ve=>Wt>Ve.x&&Wt<Ve.x+Ve.w&&jt>Ve.y&&jt<Ve.y+Ve.h);if(Jt<0)return;let Vt=c.rooms[Jt],qe=(Ve,Gi,jn)=>jn-Gi<1?(Gi+jn)/2:Pn(Ve,Gi+.45,jn-.45);fn(),Is(Jt,{u:qe(Wt,Vt.x,Vt.x+Vt.w),v:qe(jt,Vt.y,Vt.y+Vt.h)})}let Vi=new Map,yo=!1,Ra=0,bo=0,vi=!1,Mf=()=>vi||!g||e.free;_.addEventListener("pointerdown",C=>{Vi.set(C.pointerId,[C.clientX,C.clientY]),bo=0,yo=!0;try{_.setPointerCapture(C.pointerId)}catch{}if(Vi.size===2){let[L,X]=[...Vi.values()];Ra=Math.hypot(L[0]-X[0],L[1]-X[1])/Ue}}),_.addEventListener("pointermove",C=>{let L=Vi.get(C.pointerId);if(!L)return;let X=C.clientX-L[0],dt=C.clientY-L[1];if(Vi.set(C.pointerId,[C.clientX,C.clientY]),bo+=Math.abs(X)+Math.abs(dt),bo>6&&Rt&&fn(),Vi.size===2){let[Ct,wt]=[...Vi.values()],Mt=Math.hypot(Ct[0]-wt[0],Ct[1]-wt[1]);Ue=Pn(Ra?Mt/Ra:1,.4,1);let Wt=Pn(1/Math.max(.01,Mt/(Ra*1)),.35,1.5);Ue=Wt,ue.r=js()*Wt}else if(re[Z].walk)Bt.a-=X*.2,Bt.path=[],Bt.end=null,Mf()&&(Bt.p=Pn(Bt.p+dt*.16,-50,40));else{ue.a-=X*.32;let Ct=re[Z];(Mf()||Math.abs(X)<Math.abs(dt)*0)&&(ue.p=Pn(ue.p+dt*.25,Ct.cut?-2:3,84)),se.a+=(ue.a-se.a)*.5}We(3)});let wf=C=>{let L=Vi.get(C.pointerId);if(Vi.delete(C.pointerId),yo=Vi.size>0,L&&bo<8&&re[Z].share&&C.type==="pointerup"){let X=_.getBoundingClientRect(),dt=new jr;dt.setFromCamera(new le((C.clientX-X.left)/X.width*2-1,1-(C.clientY-X.top)/X.height*2),v);let Ct=dt.intersectObject(N)[0];Ct&&(fn(),gf(Ct.instanceId))}else L&&bo<8&&re[Z].walk&&C.type==="pointerup"&&Km(C)};_.addEventListener("pointerup",wf),_.addEventListener("pointercancel",wf),_.addEventListener("wheel",C=>{!vi&&!e.free&&!C.ctrlKey||(C.preventDefault(),Ue=Pn(Ue*Math.exp(C.deltaY*.001),.3,1.5),ue.r=js()*Ue,We(3))},{passive:!1}),_.addEventListener("dblclick",()=>{Ue=Ue<.8?1:.55,ue.r=js()*Ue,We(3)}),Ln.addEventListener("keydown",C=>{let L={ArrowRight:1,ArrowLeft:-1}[C.key];L&&(C.preventDefault(),fn(),ri(Z+L),Ln.children[Z].focus())});function rh(){Wn.textContent=Rt?s("\u09A5\u09BE\u09AE\u09BE\u09A8","Pause"):s("\u09A8\u09BF\u099C\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8","Play the tour"),Wn.setAttribute("aria-pressed",!!Rt)}let Sf=()=>{if(Z+1>=re.length)return fn();ri(Z+1),Rt=setTimeout(Sf,re[Z].walk?34e3:re[Z].time?13e3:7500)};function jm(){let C=["dining","living","b","master","kitchen","bed"].map(dt=>dt==="b"?br.length?"b0":-1:c.rooms.findIndex(Ct=>Ct.t===dt)).filter(dt=>dt!==-1),L=0,X=()=>{!Rt||!re[Z].walk||L>=C.length||(Is(C[L++]),setTimeout(X,5400))};setTimeout(X,1200)}function Tf(){(Z===re.length-1||re[Z].id==="done")&&ri(0),Rt=setTimeout(Sf,re[Z].time?9e3:5500),rh(),We()}function fn(){Rt&&(clearTimeout(Rt),Rt=0,rh())}rh();let Af=()=>{P.textContent=vi?s("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Exit full screen"):s("\u09AA\u09C1\u09B0\u09CB \u09AA\u09B0\u09CD\u09A6\u09BE","Full screen")};function oh(){vi=!vi,tt.classList.toggle("full",vi),document.documentElement.classList.toggle("t3lock",vi),vi?tt.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{}),Af(),setTimeout(xo,60)}Af();let Ef=()=>{!document.fullscreenElement&&vi&&oh()},Cf=C=>{C.key==="Escape"&&vi&&!document.fullscreenElement&&oh()};document.addEventListener("fullscreenchange",Ef),addEventListener("keydown",Cf);function Qm(C){let L=Nt("dialog",{c:"t3x"},Nt("img",{src:C.src,alt:""}),Nt("button",{type:"button",c:"t3a p",onclick:()=>L.close()},s("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close")));L.addEventListener("close",()=>L.remove()),L.addEventListener("click",X=>{X.target===L&&L.close()}),tt.append(L),L.showModal()}let Rf=()=>{fn(),Hm({el:Nt,T:s,wrap:tt,cv:_,sf:M,nm:f,ar:u,bn:r,num:o,dec:a,money:h,s:c,d:t,phone:e.phone,steps:re.map(C=>C.id),logo:"/logo.svg",open(C,L){be={c0:Z,dp:y.getPixelRatio(),hr:Nn.v,z:Ue},cancelAnimationFrame(Ht),Ht=0,Ue=1,_.style.objectFit="contain",Fn.style.visibility="hidden",y.setPixelRatio(1),y.setSize(C,L,!1),b.size(C,L),v.aspect=C/L},frame(C,L){let X=re.findIndex(wt=>wt.id===C.step);(X!==Z||be.f)&&(be.f=0,ri(X,!0),cancelAnimationFrame(Ht),Ht=0,ke.forEach(wt=>{wt[0]=wt[1]*(re[Z].gap||0)}),re[Z].cut===void 0&&ze(C.day??re[Z].day??Qt));let dt=re[Z];C.day!==void 0&&ze(C.day),C.hour!==void 0&&_i(C.hour),wa();let Ct=js();if(ke.forEach((wt,Mt)=>{Et[Mt].position.y=wt[0],xt[Mt]&&(xt[Mt].position.y=wt[0])}),Ut.visible&&(ae.position.y=zt+ke[c.floors+1][0]),dt.walk){let wt=vf(C.room),[Mt,Wt]=Ea(wt.u,wt.v),jt=yf(wt.u,wt.v,wt.l)+(C.yaw||0),Jt=(C.pitch??ih(C.room))*gn,Vt=tn(c,Bt.k)+1.55,qe=C.go||0;v.position.set(Mt+Math.sin(jt*gn)*qe,Vt,Wt+c.bz-Math.cos(jt*gn)*qe),v.lookAt(v.position.x+Math.sin(jt*gn)*Math.cos(Jt),Vt+Math.sin(Jt),v.position.z-Math.cos(jt*gn)*Math.cos(Jt))}else{let wt=(dt.a+(C.a||0))*gn,Mt=(C.p??dt.p)*gn,Wt=Ct*(C.r||1),jt=C.Y??(dt.y||0)+(C.y||0),Jt=dt.cut?c.pl/4:dt.studio||dt.fence?0:dt.id==="roof"||dt.plate?c.bz:0;v.position.set(Math.sin(wt)*Math.cos(Mt)*Wt,Math.max(.7,jt+Math.sin(Mt)*Wt),Jt+Math.cos(wt)*Math.cos(Mt)*Wt),v.lookAt(0,jt,Jt)}if(df(v.position.length()),H.position.copy(v.position),F.position.copy(v.position),y.shadowMap.needsUpdate=!0,L<2)Kn(),b.move(w,v);else{let wt=b.N;for(b.N=L,b.n=0,Ks=!0;b.step(w,v,on,ve.walk?.55:ve.st?.7:1.3););b.show(),b.N=wt}},rooms:["living","master","dining","kitchen"].map(C=>c.rooms.findIndex(L=>L.t===C)).filter(C=>C>=0),balcony:br.length?"b0":null,END:Qt,close(){let C=be;be=null,_.style.objectFit="",Fn.style.visibility="",Ue=C.z,y.setPixelRatio(C.dp),Kn(),Nn.v=C.hr,xo(),ri(C.c0,!0),We(3)}})},If=new ResizeObserver(xo),Pf=new IntersectionObserver(C=>{ie=C[0].isIntersecting,ie?We(3):fn()});return If.observe(Un),Pf.observe(Un),xo(),ri(Math.max(0,re.findIndex(C=>C.id===e.step)),!0),{shape:c,steps:re.map(C=>C.id),go:C=>ri(typeof C=="string"?re.findIndex(L=>L.id===C):C),play:Tf,day:C=>{It=Ft=C,ze(C),Qs(),We(3)},sun:C=>{Nn.v=C,_i(C),We(3)},choose:gf,film:Rf,step:()=>re[Z].id,walk:C=>Is(C),enter:Ca,eye:Bt,ready:()=>M||b.n>=b.N&&!Xm(),shot(C,L=1200,X=800,dt){let Ct=Z,wt=y.getPixelRatio(),Mt=re.findIndex(jt=>jt.id===C);ri(Mt<0?Z:Mt,!0),dt?.hour&&_i(dt.hour),ke.forEach(jt=>{jt[0]=jt[1]*(re[Z].gap||0)}),Ft=It,ze(Ft),y.setPixelRatio(1),y.setSize(L,X,!1),v.aspect=L/X,wa(),ue.r=js()*(dt?.r||1);for(let jt of["a","p","y"])dt?.[jt]!==void 0&&(ue[jt]=dt[jt]);if(Object.assign(se,ue),cancelAnimationFrame(Ht),Ht=0,Sa(),cancelAnimationFrame(Ht),Ht=0,M)y.render(w,v,1);else{let jt=y.getDrawingBufferSize(new le);b.size(jt.x,jt.y),ff(!0)}let Wt=document.createElement("canvas");return Wt.width=L,Wt.height=X,Wt.getContext("2d").drawImage(_,0,0),y.setPixelRatio(wt),xo(),ri(Ct,!0),Wt},destroy(){Te=!0,fn(),cancelAnimationFrame(Ht),If.disconnect(),Pf.disconnect(),document.removeEventListener("fullscreenchange",Ef),removeEventListener("keydown",Cf),document.documentElement.classList.remove("t3lock"),w.traverse(C=>{C.geometry?.dispose?.()}),q.dispose(),b?.dispose(),y.dispose(),y.forceContextLoss?.(),tt.remove()}}}function Ab(n,t,e={}){let i,s=t,r=o=>{i=Tb(n,s,{...e,...o,base:t.style||"",onstyle(a,l){let h=i.step();n.style.minHeight=n.offsetHeight+"px",i.destroy(),s={...s,style:a},r({step:h,hour:l}),n.style.minHeight="",e.onstyle?.(a)}})};return r(),new Proxy({},{get:(o,a)=>typeof i[a]=="function"?(...l)=>i[a](...l):i[a]})}function Eb(n,t,e={}){document.getElementById("t3css")||document.head.append(Nt("style",{id:"t3css",textContent:ku}));let i=e.lang==="en",s=(u,d)=>i?d:u,r=(t.imgs||[]).filter(u=>u.k==="draw"||u.k==="plan"),o=t.hid==="1"?[]:Uu(t,e.lang),a=u=>{let d=Nt("div");return d.innerHTML=u.svg,d.firstChild},l=(u,d)=>{let x=Nt("a",{href:URL.createObjectURL(u),download:d});document.body.append(x),x.click(),x.remove(),setTimeout(()=>URL.revokeObjectURL(x.href),2e4)},h="VPD-"+(t.nameEn||"noksha").replace(/[^\w]+/g,"-"),c=async(u,d)=>{let x=u.textContent;u.disabled=!0,u.textContent=s("\u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7\u2026","Preparing\u2026");try{await d()}catch(p){console.error(p),u.textContent=s("\u09B9\u09B2\u09CB \u09A8\u09BE, \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09AA\u09C1\u09A8","Failed, tap again"),setTimeout(()=>{u.textContent=x},2500),u.disabled=!1;return}u.textContent=x,u.disabled=!1};function f(u){let d=[...r,...o],x=1,p=Nt("div",{c:"n3z"}),m=Nt("b"),g=()=>{let w=d[u];x=1;let v=w.svg?a(w):Nt("img",{src:w.src,alt:""});v.style.width="100%",p.replaceChildren(v),p.scrollTo(0,0),m.textContent=w.svg?`${w.no}  ${w.title}`:s("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing"),_.hidden=!w.svg},y=w=>{let v=p.firstChild,S=(p.scrollLeft+p.clientWidth/2)/p.scrollWidth,I=(p.scrollTop+p.clientHeight/2)/p.scrollHeight;x=Pn(x*w,1,5),v.style.width=x*100+"%",p.scrollLeft=S*p.scrollWidth-p.clientWidth/2,p.scrollTop=I*p.scrollHeight-p.clientHeight/2},M=(w,v,S="",I)=>Nt("button",{type:"button",c:"t3a "+S,onclick:v,"aria-label":I},w),_=M(s("\u099B\u09AC\u09BF \u09A8\u09BE\u09AE\u09BE\u09A8","Save image"),w=>c(w.target,async()=>{let v=d[u],S=await Oc(v.svg);l(await new Promise(I=>S.toBlob(I,"image/png")),`${h}-${v.no}.png`)})),b=Nt("dialog",{c:"n3d"},Nt("header",{},m,M(s("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close"),()=>b.close())),p,Nt("footer",{},M(s("\u0986\u0997\u09C7","Back"),()=>{u=(u+d.length-1)%d.length,g()}),M("\u2212",()=>y(1/1.5),"",s("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Zoom out")),M("+",()=>y(1.5),"",s("\u09AC\u09A1\u09BC \u0995\u09B0\u09C1\u09A8","Zoom in")),_,M(s("\u09AA\u09B0\u09C7","Next"),()=>{u=(u+1)%d.length,g()},"p")));b.addEventListener("close",()=>{b.remove(),document.documentElement.classList.remove("t3lock")}),document.body.append(b),b.showModal(),document.documentElement.classList.add("t3lock"),g(),innerWidth<700&&setTimeout(()=>{y(2.1),p.scrollLeft=0,p.scrollTop=0},60)}return n.replaceChildren(Nt("div",{c:"n3g"},r.map((u,d)=>Nt("button",{type:"button",onclick:()=>f(d)},Nt("img",{src:u.src,alt:"",loading:"lazy"}),Nt("span",{},s("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing")))),o.map((u,d)=>Nt("button",{type:"button",onclick:()=>f(r.length+d)},a(u),Nt("span",{},u.title)))),o.length?Nt("div",{c:"n3b"},Nt("button",{type:"button",c:"n3p",onclick:u=>c(u.target,async()=>l(await Ou(o),h+".pdf"))},s("\u09B8\u09AC \u09A8\u0995\u09B6\u09BE PDF-\u098F \u09A8\u09BE\u09AE\u09BE\u09A8","Save all drawings as PDF"))):""),{list:o}}window.VPD3D={STYLE:$s,fits:Vp,roofPlan:Xs,mount:Ab,gallery:Eb,sheets:Uu,autoRooms:Pu,toCanvas:Oc,toPdf:Ou,ok:Mb,parse:zp,pub3:Hp,shape:ao,walls:Mm,IMG:Bp,RAIL:kp,ROOM:oo};})();
