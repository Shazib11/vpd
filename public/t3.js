(()=>{var hd=0,zh=1,ud=2;var ar=1,fd=2,jr=3,zs=0,Tn=1,Ti=2,ji=0,Vs=1,Qo=2,Vh=3,Gh=4,dd=5;var lr=100,pd=101,md=102,gd=103,xd=104,_d=200,vd=201,yd=202,bd=203,Hh=204,Wh=205,Md=206,wd=207,Sd=208,Td=209,Ad=210,Ed=211,Cd=212,Rd=213,Id=214,ll=0,cl=1,hl=2,kr=3,ul=4,fl=5,dl=6,pl=7,$h=0,Pd=1,Ld=2,Qi=0,Xh=1,qh=2,Yh=3,Zh=4,Jh=5,Kh=6,ta=7;var jh=300,vs=301,Gs=302,cr=303,ea=304,Br=1e3,Wi=1001,ml=1002,$e=1003,Ol=1004;var Qh=1005;var pn=1006,Dd=1007;var hr=1008;var ei=1009,tu=1010,eu=1011,Qr=1012,kl=1013,ui=1014,Xn=1015,qn=1016,Bl=1017,zl=1018,ur=1020,nu=35902,iu=35899,su=1021,ru=1022,ki=1023,Xi=1026,ts=1027,Vl=1028,Gl=1029,Hs=1030,Hl=1031;var Wl=1033,na=33776,ia=33777,sa=33778,ra=33779,$l=35840,Xl=35841,ql=35842,Yl=35843,Zl=36196,Jl=37492,Kl=37496,jl=37488,Ql=37489,oa=37490,tc=37491,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,mc=36492,gc=36494,xc=36495,_c=36283,vc=36284,aa=36285,yc=36286;var Co=2300,gl=2301,rl=2302,Rh=2303,Ih=2400,Ph=2401,Lh=2402;var Nd=3200;var bc=0,Ud=1,ys="",ln="srgb",Ro="srgb-linear",Io="linear",Be="srgb";var ol=7680;var Fd=519,Od=512,kd=513,Bd=514,ou=515,zd=516,Vd=517,au=518,lu=519,Gd=35044;var cu="300 es",bi=2e3,zr=2001;function Zm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Jm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Jm.Float16Array=Float16Array);function Km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=Vr("canvas");return i.style.display="block",i}var If={},Gr=null;function hu(...i){let t="THREE."+i.shift();Gr?Gr("log",t,...i):console.log(t,...i)}function Wd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ce(...i){i=Wd(i);let t="THREE."+i.shift();if(Gr)Gr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function oe(...i){i=Wd(i);let t="THREE."+i.shift();if(Gr)Gr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $i(...i){let t=i.join(" ");t in If||(If[t]=!0,ce(...i))}function $d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xd={[ll]:ll,[hl]:dl,[ul]:ul,[kr]:fl,[cl]:cl,[dl]:hl,[pl]:pl,[fl]:kr},qi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rh=Math.PI/180,xl=180/Math.PI;function la(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]+"-"+Bn[t&255]+Bn[t>>8&255]+"-"+Bn[t>>16&15|64]+Bn[t>>24&255]+"-"+Bn[e&63|128]+Bn[e>>8&255]+"-"+Bn[e>>16&255]+Bn[e>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function jm(i,t){return(i%t+t)%t}function oh(i,t,e){return(1-e)*i+e*t}function Mc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function uu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function t0(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=uu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var le=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],m=r[o+3];if(f!==m||l!==u||h!==d||c!==g){let p=l*u+h*d+c*g+f*m;p<0&&(u=-u,d=-d,g=-g,m=-m,p=-p);let x=1-a;if(p<.9995){let b=Math.acos(p),w=Math.sin(b);x=Math.sin(x*b)/w,a=Math.sin(a*b)/w,l=l*x+u*a,h=h*x+d*a,c=c*x+g*a,f=f*x+m*a}else{l=l*x+u*a,h=h*x+d*a,c=c*x+g*a,f=f*x+m*a;let b=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=b,h*=b,c*=b,f*=b}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+c*f+l*d-h*u,t[e+1]=l*g+c*u+h*f-a*d,t[e+2]=h*g+c*d+a*u-l*f,t[e+3]=c*g-a*f-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*c*f+h*d*g,this._y=h*d*f-u*c*g,this._z=h*c*g+u*d*f,this._w=h*c*f-u*d*g;break;case"YXZ":this._x=u*c*f+h*d*g,this._y=h*d*f-u*c*g,this._z=h*c*g-u*d*f,this._w=h*c*f+u*d*g;break;case"ZXY":this._x=u*c*f-h*d*g,this._y=h*d*f+u*c*g,this._z=h*c*g+u*d*f,this._w=h*c*f-u*d*g;break;case"ZYX":this._x=u*c*f-h*d*g,this._y=h*d*f+u*c*g,this._z=h*c*g-u*d*f,this._w=h*c*f+u*d*g;break;case"YZX":this._x=u*c*f+h*d*g,this._y=h*d*f+u*c*g,this._z=h*c*g-u*d*f,this._w=h*c*f-u*d*g;break;case"XZY":this._x=u*c*f-h*d*g,this._y=h*d*f-u*c*g,this._z=h*c*g+u*d*f,this._w=h*c*f+u*d*g;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},st=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*h+o*f-a*c,this.y=n+l*c+a*h-r*f,this.z=s+l*f+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ah.copy(this).projectOnVector(t),this.sub(ah)}reflect(t){return this.sub(ah.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ah=new st,Pf=new Mi,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],f=n[7],u=n[2],d=n[5],g=n[8],m=s[0],p=s[3],x=s[6],b=s[1],w=s[4],v=s[7],y=s[2],M=s[5],_=s[8];return r[0]=o*m+a*b+l*y,r[3]=o*p+a*w+l*M,r[6]=o*x+a*v+l*_,r[1]=h*m+c*b+f*y,r[4]=h*p+c*w+f*M,r[7]=h*x+c*v+f*_,r[2]=u*m+d*b+g*y,r[5]=u*p+d*w+g*M,r[8]=u*x+d*v+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=c*o-a*h,u=a*l-c*r,d=h*r-o*l,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/g;return t[0]=f*m,t[1]=(s*h-c*n)*m,t[2]=(a*n-s*o)*m,t[3]=u*m,t[4]=(c*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(n*l-h*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lh.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lh.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lh=new fe,Lf=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let i={enabled:!0,workingColorSpace:Ro,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ro]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:Lf,fromXYZ:Df,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Ce=e0();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mr===void 0&&(Mr=Vr("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n0=0,Hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=la(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ch(s[o].image)):r.push(ch(s[o]))}else r=ch(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ch(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_l.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var i0=0,hh=new st,Vn=class i extends qi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Wi,s=Wi,r=pn,o=hr,a=ki,l=ei,h=i.DEFAULT_ANISOTROPY,c=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=la(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hh).x}get height(){return this.source.getSize(hh).y}get depth(){return this.source.getSize(hh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==jh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case ml:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case ml:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=jh;Vn.DEFAULT_ANISOTROPY=1;var Ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],g=l[9],m=l[2],p=l[6],x=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-m)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+m)<.1&&Math.abs(g+p)<.1&&Math.abs(h+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,v=(d+1)/2,y=(x+1)/2,M=(c+u)/4,_=(f+m)/4,S=(g+p)/4;return w>v&&w>y?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=_/n):v>y?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=S/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=_/r,s=S/r),this.set(n,s,r,e),this}let b=Math.sqrt((p-g)*(p-g)+(f-m)*(f-m)+(u-c)*(u-c));return Math.abs(b)<.001&&(b=1),this.x=(p-g)/b,this.y=(f-m)/b,this.z=(u-c)/b,this.w=Math.acos((h+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends qi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends vl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Po=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yl=class extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ye=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,h,c,f,u,d,g,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,f,u,d,g,m,p)}set(t,e,n,s,r,o,a,l,h,c,f,u,d,g,m,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=h,x[6]=c,x[10]=f,x[14]=u,x[3]=d,x[7]=g,x[11]=m,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/wr.setFromMatrixColumn(t,0).length(),r=1/wr.setFromMatrixColumn(t,1).length(),o=1/wr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*c,d=o*f,g=a*c,m=a*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+g*h,e[5]=u-m*h,e[9]=-a*l,e[2]=m-u*h,e[6]=g+d*h,e[10]=o*l}else if(t.order==="YXZ"){let u=l*c,d=l*f,g=h*c,m=h*f;e[0]=u+m*a,e[4]=g*a-d,e[8]=o*h,e[1]=o*f,e[5]=o*c,e[9]=-a,e[2]=d*a-g,e[6]=m+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*c,d=l*f,g=h*c,m=h*f;e[0]=u-m*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*c,e[9]=m-u*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*c,d=o*f,g=a*c,m=a*f;e[0]=l*c,e[4]=g*h-d,e[8]=u*h+m,e[1]=l*f,e[5]=m*h+u,e[9]=d*h-g,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*h,g=a*l,m=a*h;e[0]=l*c,e[4]=m-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*f+g,e[10]=u-m*f}else if(t.order==="XZY"){let u=o*l,d=o*h,g=a*l,m=a*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+m,e[5]=o*c,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*c,e[10]=m*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(s0,t,r0)}lookAt(t,e,n){let s=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Is.crossVectors(n,oi),Is.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Is.crossVectors(n,oi)),Is.normalize(),Pa.crossVectors(oi,Is),s[0]=Is.x,s[4]=Pa.x,s[8]=oi.x,s[1]=Is.y,s[5]=Pa.y,s[9]=oi.y,s[2]=Is.z,s[6]=Pa.z,s[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],f=n[5],u=n[9],d=n[13],g=n[2],m=n[6],p=n[10],x=n[14],b=n[3],w=n[7],v=n[11],y=n[15],M=s[0],_=s[4],S=s[8],I=s[12],R=s[1],O=s[5],H=s[9],U=s[13],W=s[2],q=s[6],k=s[10],D=s[14],B=s[3],z=s[7],$=s[11],pt=s[15];return r[0]=o*M+a*R+l*W+h*B,r[4]=o*_+a*O+l*q+h*z,r[8]=o*S+a*H+l*k+h*$,r[12]=o*I+a*U+l*D+h*pt,r[1]=c*M+f*R+u*W+d*B,r[5]=c*_+f*O+u*q+d*z,r[9]=c*S+f*H+u*k+d*$,r[13]=c*I+f*U+u*D+d*pt,r[2]=g*M+m*R+p*W+x*B,r[6]=g*_+m*O+p*q+x*z,r[10]=g*S+m*H+p*k+x*$,r[14]=g*I+m*U+p*D+x*pt,r[3]=b*M+w*R+v*W+y*B,r[7]=b*_+w*O+v*q+y*z,r[11]=b*S+w*H+v*k+y*$,r[15]=b*I+w*U+v*D+y*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],g=t[3],m=t[7],p=t[11],x=t[15],b=l*d-h*u,w=a*d-h*f,v=a*u-l*f,y=o*d-h*c,M=o*u-l*c,_=o*f-a*c;return e*(m*b-p*w+x*v)-n*(g*b-p*y+x*M)+s*(g*w-m*y+x*_)-r*(g*v-m*M+p*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],g=t[12],m=t[13],p=t[14],x=t[15],b=e*a-n*o,w=e*l-s*o,v=e*h-r*o,y=n*l-s*a,M=n*h-r*a,_=s*h-r*l,S=c*m-f*g,I=c*p-u*g,R=c*x-d*g,O=f*p-u*m,H=f*x-d*m,U=u*x-d*p,W=b*U-w*H+v*O+y*R-M*I+_*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/W;return t[0]=(a*U-l*H+h*O)*q,t[1]=(s*H-n*U-r*O)*q,t[2]=(m*_-p*M+x*y)*q,t[3]=(u*M-f*_-d*y)*q,t[4]=(l*R-o*U-h*I)*q,t[5]=(e*U-s*R+r*I)*q,t[6]=(p*v-g*_-x*w)*q,t[7]=(c*_-u*v+d*w)*q,t[8]=(o*H-a*R+h*S)*q,t[9]=(n*R-e*H-r*S)*q,t[10]=(g*M-m*v+x*b)*q,t[11]=(f*v-c*M-d*b)*q,t[12]=(a*I-o*O-l*S)*q,t[13]=(e*O-n*I+s*S)*q,t[14]=(m*w-g*y-p*b)*q,t[15]=(c*y-f*w+u*b)*q,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,f=a+a,u=r*h,d=r*c,g=r*f,m=o*c,p=o*f,x=a*f,b=l*h,w=l*c,v=l*f,y=n.x,M=n.y,_=n.z;return s[0]=(1-(m+x))*y,s[1]=(d+v)*y,s[2]=(g-w)*y,s[3]=0,s[4]=(d-v)*M,s[5]=(1-(u+x))*M,s[6]=(p+b)*M,s[7]=0,s[8]=(g+w)*_,s[9]=(p-b)*_,s[10]=(1-(u+m))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=wr.set(s[0],s[1],s[2]).length(),a=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Li.copy(this);let h=1/o,c=1/a,f=1/l;return Li.elements[0]*=h,Li.elements[1]*=h,Li.elements[2]*=h,Li.elements[4]*=c,Li.elements[5]*=c,Li.elements[6]*=c,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,e.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=bi,l=!1){let h=this.elements,c=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,m;if(l)g=r/(o-r),m=o*r/(o-r);else if(a===bi)g=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===zr)g=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=f,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=bi,l=!1){let h=this.elements,c=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,m;if(l)g=1/(o-r),m=o/(o-r);else if(a===bi)g=-2/(o-r),m=-(o+r)/(o-r);else if(a===zr)g=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=f,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=g,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wr=new st,Li=new ye,s0=new st(0,0,0),r0=new st(1,1,1),Is=new st,Pa=new st,oi=new st,Nf=new ye,Uf=new Mi,_s=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uf.setFromEuler(this),this.setFromQuaternion(Uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_s.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o0=0,Ff=new st,Sr=new Mi,fs=new ye,La=new st,bo=new st,a0=new st,l0=new Mi,Of=new st(1,0,0),kf=new st(0,1,0),Bf=new st(0,0,1),zf={type:"added"},c0={type:"removed"},Tr={type:"childadded",child:null},uh={type:"childremoved",child:null},fh=!0,dh=!0,Qn=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=la(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new _s,n=new Mi,s=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new fe}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=fh,this.matrixWorldAutoUpdate=dh,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(t,e){return Sr.setFromAxisAngle(t,e),this.quaternion.premultiply(Sr),this}rotateX(t){return this.rotateOnAxis(Of,t)}rotateY(t){return this.rotateOnAxis(kf,t)}rotateZ(t){return this.rotateOnAxis(Bf,t)}translateOnAxis(t,e){return Ff.copy(t).applyQuaternion(this.quaternion),this.position.add(Ff.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Of,t)}translateY(t){return this.translateOnAxis(kf,t)}translateZ(t){return this.translateOnAxis(Bf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?La.copy(t):La.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(bo,La,this.up):fs.lookAt(La,bo,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(fs),this.quaternion.premultiply(Sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(oe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zf),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null):oe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(c0),uh.child=t,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zf),Tr.child=t,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,t,a0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bo,l0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),dh=t}};Qn.DEFAULT_UP=new st(0,1,0);var Sn=class extends Qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let m of t.hand.values()){let p=e.getJointPose(m,n),x=this._getHandJoint(h,m);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,g=.005;h.inputState.pinching&&u>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=jm(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ph(o,r,t+1/3),this.g=ph(o,r,t),this.b=ph(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=qd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=Or(t.r),this.g=Or(t.g),this.b=Or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return Ce.workingToColorSpace(zn.copy(this),t),Math.round(Re(zn.r*255,0,255))*65536+Math.round(Re(zn.g*255,0,255))*256+Math.round(Re(zn.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(zn.copy(this),e);let n=zn.r,s=zn.g,r=zn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=c<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(zn.copy(this),e),t.r=zn.r,t.g=zn.g,t.b=zn.b,t}getStyle(t=ln){Ce.workingToColorSpace(zn.copy(this),t);let e=zn.r,n=zn.g,s=zn.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Qs),Di.s===0&&(Di.h=Qs.h),Qs.s===0&&(Qs.h=Di.h);let n=oh(Di.h,Qs.h,e),s=oh(Di.s,Qs.s,e),r=oh(Di.l,Qs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new ee;ee.NAMES=qd;var Lo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sr=class extends Qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _s,this.environmentIntensity=1,this.environmentRotation=new _s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new st,ds=new st,mh=new st,ps=new st,Ar=new st,Er=new st,Vf=new st,gh=new st,xh=new st,_h=new st,vh=new Ye,yh=new Ye,bh=new Ye,Do=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ni.subVectors(s,e),ds.subVectors(n,e),mh.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(ds),l=Ni.dot(mh),h=ds.dot(ds),c=ds.dot(mh),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(h*l-a*c)*u,g=(o*c-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(o,ps.y),l.addScaledVector(a,ps.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return vh.setScalar(0),yh.setScalar(0),bh.setScalar(0),vh.fromBufferAttribute(t,e),yh.fromBufferAttribute(t,n),bh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vh,r.x),o.addScaledVector(yh,r.y),o.addScaledVector(bh,r.z),o}static isFrontFacing(t,e,n,s){return Ni.subVectors(n,e),ds.subVectors(t,e),Ni.cross(ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ni.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ar.subVectors(s,n),Er.subVectors(r,n),gh.subVectors(t,n);let l=Ar.dot(gh),h=Er.dot(gh);if(l<=0&&h<=0)return e.copy(n);xh.subVectors(t,s);let c=Ar.dot(xh),f=Er.dot(xh);if(c>=0&&f<=c)return e.copy(s);let u=l*f-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(Ar,o);_h.subVectors(t,r);let d=Ar.dot(_h),g=Er.dot(_h);if(g>=0&&d<=g)return e.copy(r);let m=d*h-l*g;if(m<=0&&h>=0&&g<=0)return a=h/(h-g),e.copy(n).addScaledVector(Er,a);let p=c*g-d*f;if(p<=0&&f-c>=0&&d-g>=0)return Vf.subVectors(r,s),a=(f-c)/(f-c+(d-g)),e.copy(s).addScaledVector(Vf,a);let x=1/(p+m+u);return o=m*x,a=u*x,e.copy(n).addScaledVector(Ar,o).addScaledVector(Er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Da.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Da.copy(n.boundingBox)),Da.applyMatrix4(t.matrixWorld),this.union(Da)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Mo),Na.subVectors(this.max,Mo),Cr.subVectors(t.a,Mo),Rr.subVectors(t.b,Mo),Ir.subVectors(t.c,Mo),!Mh(u0,Cr,Rr,Ir,Na)))return!1;Ps.subVectors(Rr,Cr),Ls.subVectors(Ir,Rr),tr.subVectors(Cr,Ir);let e=[0,-Ps.z,Ps.y,0,-Ls.z,Ls.y,0,-tr.z,tr.y,Ps.z,0,-Ps.x,Ls.z,0,-Ls.x,tr.z,0,-tr.x,-Ps.y,Ps.x,0,-Ls.y,Ls.x,0,-tr.y,tr.x,0];return Mh(e,Cr,Rr,Ir,Na)?(Ua.crossVectors(Ps,Ls),e=[Ua.x,Ua.y,Ua.z],Mh(e,Cr,Rr,Ir,Na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new st,new st,new st,new st,new st,new st,new st,new st],Ui=new st,Da=new Yi,Cr=new st,Rr=new st,Ir=new st,Ps=new st,Ls=new st,tr=new st,Mo=new st,Na=new st,Ua=new st,er=new st,u0=[1,0,0,0,1,0,0,0,1];function Mh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){er.fromArray(i,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=t.dot(er),h=e.dot(er),c=n.dot(er);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var dn=new st,Fa=new le,f0=0,li=class extends qi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:f0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gd,this.updateRanges=[],this.gpuType=Xn,this.version=0,this._normalizationScale=t!==void 0?uu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fa.fromBufferAttribute(this,e),Fa.applyMatrix3(t),this.setXY(e,Fa.x,Fa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):t0(t,this.array)}};var No=class extends li{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Uo=class extends li{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var cn=class extends li{constructor(t,e,n){super(new Float32Array(t),e,n)}},d0=new Yi,wo=new st,wh=new st,Ns=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):d0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wo.subVectors(t,this.center);let e=wo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wo.copy(t.center).add(wh)),this.expandByPoint(wo.copy(t.center).sub(wh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},p0=0,yi=new ye,Sh=new Qn,Pr=new st,ai=new Yi,So=new Yi,Gi=new st,Oa=new st,ka=new st,wi=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=la(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zm(t)?Uo:No)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return Sh.lookAt(t),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new cn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Oa.addVectors(this.boundingBox.min,ai.min),ka.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(Oa),this.boundingBox.expandByPoint(ka)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(Oa.addVectors(ai.min,So.min),ka.addVectors(ai.max,So.max),ai.expandByPoint(Oa),ai.expandByPoint(ka)):(ai.expandByPoint(So.min),ai.expandByPoint(So.max))}ai.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Gi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Gi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Gi.fromBufferAttribute(a,h),l&&(Pr.fromBufferAttribute(t,h),Gi.add(Pr)),s=Math.max(s,n.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new li(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new st,l[I]=new st;let c=new st,f=new st,u=new st,d=new le,g=new le,m=new le,p=new st,x=new st;function b(I,R,O){h[I]=h[R]=h[O]=1,c.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,O),d.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),m.fromBufferAttribute(r,O),f.sub(c),u.sub(c),g.sub(d),m.sub(d);let H=1/(g.x*m.y-m.x*g.y);isFinite(H)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(u,-g.y).multiplyScalar(H),x.copy(u).multiplyScalar(g.x).addScaledVector(f,-m.x).multiplyScalar(H),a[I].add(p),a[R].add(p),a[O].add(p),l[I].add(x),l[R].add(x),l[O].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,R=w.length;I<R;++I){let O=w[I],H=O.start,U=O.count;for(let W=H,q=Math.min(t.count,H+U);W<q;W+=3)b(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let v=new st,y=new st,M=new st,_=new st;function S(I){M.fromBufferAttribute(s,I),_.copy(M);let R=a[I];v.copy(R),v.sub(M.multiplyScalar(M.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(_.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(_,v).normalize()),y.crossVectors(_,R);let H=y.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,H)}for(let I=0,R=n.count;I<R;++I)h[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new li(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new st,r=new st,o=new st,a=new st,l=new st,h=new st,c=new st,f=new st;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),m=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,p),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),h.fromBufferAttribute(n,p),a.add(c),l.add(c),h.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gi.fromBufferAttribute(t,e),Gi.normalize(),t.setXYZ(e,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,f=a.normalized,u=new h.constructor(l.length*c),d=0,g=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*c;for(let x=0;x<c;x++)u[g++]=h[d++]}return new li(u,c,f)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,f=h.length;c<f;c++){let u=h[c],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){let d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Th=new st,m0=new st,g0=new fe,Fi=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Th.subVectors(n,e).cross(m0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Th),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||g0.getNormalMatrix(t),s=this.coplanarPoint(Th).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},x0=0,Us=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=la(),this.name="",this.type="Material",this.blending=Vs,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Wh,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ol,this.stencilZFail=ol,this.stencilZPass=ol,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gs=new st,Ah=new st,Ba=new st,za=new st,Fo=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ah.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),za.copy(this.origin).sub(Ah);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ba),a=za.dot(this.direction),l=-za.dot(Ba),h=za.lengthSq(),c=Math.abs(1-o*o),f,u,d,g;if(c>0)if(f=o*l-a,u=o*a-l,g=r*c,f>=0)if(u>=-g)if(u<=g){let m=1/c;f*=m,u*=m,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+h}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ah).addScaledVector(Ba,u),d}intersectSphere(t,e){if(t.radius<0)return null;gs.subVectors(t.center,this.origin);let n=gs.dot(this.direction),s=gs.dot(gs)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,m=e.y-o.y,p=e.z-o.z,x=n.x-o.x,b=n.y-o.y,w=n.z-o.z,v=Math.abs(l),y=Math.abs(h),M=Math.abs(c),_,S,I,R,O,H,U,W,q,k,D,B;if(v>=y&&v>=M?(I=l,H=f,q=g,B=x,l>=0?(_=h,S=c,R=u,O=d,U=m,W=p,k=b,D=w):(_=c,S=h,R=d,O=u,U=p,W=m,k=w,D=b)):y>=M?(I=h,H=u,q=m,B=b,h>=0?(_=c,S=l,R=d,O=f,U=p,W=g,k=w,D=x):(_=l,S=c,R=f,O=d,U=g,W=p,k=x,D=w)):(I=c,H=d,q=p,B=w,c>=0?(_=l,S=h,R=f,O=u,U=g,W=m,k=x,D=b):(_=h,S=l,R=u,O=f,U=m,W=g,k=b,D=x)),I===0)return null;let z=_/I,$=S/I,pt=1/I,bt=R-z*H,_t=O-$*H,at=U-z*q,Tt=W-$*q,At=k-z*B,Et=D-$*B,xt=At*Tt-Et*at,Ft=bt*Et-_t*At,ae=at*_t-Tt*bt;if(s){if(xt<0||Ft<0||ae<0)return null}else if((xt<0||Ft<0||ae<0)&&(xt>0||Ft>0||ae>0))return null;let zt=xt+Ft+ae;if(zt===0)return null;let Kt=pt*(xt*H+Ft*q+ae*B);return(zt>0?Kt<0:Kt>0)?null:this.at(Kt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zi=class extends Us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Gf=new ye,nr=new Fo,Va=new Ns,Hf=new st,Ga=new st,Ha=new st,Wa=new st,Wf=new st,$f=new st,Xf=new st,$a=new le,Xa=new le,qa=new le,Eh=new Ye,Ya=new Ye,qf=new st,Za=new st,Xe=class extends Qn{constructor(t=new wi,e=new Zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ya.setScalar(0);for(let h=0,c=o.length;h<c;h++){let f=l[h];f!==0&&(Eh.fromBufferAttribute(o[h],e),a?Ya.addScaledVector(Eh,f):Ya.addScaledVector(Eh.sub(n),f))}n.add(Ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Va.copy(n.boundingSphere),Va.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(Va.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Va,Hf)===null||nr.origin.distanceToSquared(Hf)>(t.far-t.near)**2))&&(Gf.copy(r).invert(),nr.copy(t.ray).applyMatrix4(Gf),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=u.length;g<m;g++){let p=u[g],x=o[p.materialIndex],b=Math.max(p.start,d.start),w=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=b,y=w;v<y;v+=3){let M=a.getX(v),_=a.getX(v+1),S=a.getX(v+2);s=Ja(this,x,t,n,h,c,f,M,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let p=g,x=m;p<x;p+=3){let b=a.getX(p),w=a.getX(p+1),v=a.getX(p+2);s=Ja(this,o,t,n,h,c,f,b,w,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,m=u.length;g<m;g++){let p=u[g],x=o[p.materialIndex],b=Math.max(p.start,d.start),w=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=b,y=w;v<y;v+=3){let M=v,_=v+1,S=v+2;s=Ja(this,x,t,n,h,c,f,M,_,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let p=g,x=m;p<x;p+=3){let b=p,w=p+1,v=p+2;s=Ja(this,o,t,n,h,c,f,b,w,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function _0(i,t,e,n,s,r,o,a){let l;if(t.side===Tn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===zs,a),l===null)return null;Za.copy(a),Za.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Za);return h<e.near||h>e.far?null:{distance:h,point:Za.clone(),object:i}}function Ja(i,t,e,n,s,r,o,a,l,h){i.getVertexAttribute("position",a,Ga),i.getVertexAttribute("position",l,Ha),i.getVertexAttribute("position",h,Wa);let c=_0(i,t,e,n,Ga,Ha,Wa,qf);if(c){let f=new st;Do.getBarycoord(qf,Ga,Ha,Wa,f),s&&(i.getVertexAttribute("uv",a,$a),i.getVertexAttribute("uv",l,Xa),i.getVertexAttribute("uv",h,qa),c.uv=new le().addScaledVector($a,f.x).addScaledVector(Xa,f.y).addScaledVector(qa,f.z)),r&&(i.getVertexAttribute("uv1",a,$a),i.getVertexAttribute("uv1",l,Xa),i.getVertexAttribute("uv1",h,qa),c.uv1=new le().addScaledVector($a,f.x).addScaledVector(Xa,f.y).addScaledVector(qa,f.z)),o&&(i.getVertexAttribute("normal",a,Wf),i.getVertexAttribute("normal",l,$f),i.getVertexAttribute("normal",h,Xf),c.normal=new st().addScaledVector(Wf,f.x).addScaledVector($f,f.y).addScaledVector(Xf,f.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new st,materialIndex:0};Do.getNormal(Ga,Ha,Wa,u.normal),c.face=u,c.barycoord=f}return c}var Oo=class extends Vn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=$e,c=$e,f,u){super(null,o,a,l,h,c,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ko=class extends li{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new ye,Yf=new ye,Ka=[],Zf=new Yi,v0=new ye,To=new Xe,Ao=new Ns,Bo=class extends Xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Zf.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Zf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Ao.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Ao)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),t.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),Yf.multiplyMatrices(n,Lr),To.matrixWorld=Yf,To.raycast(t,Ka);for(let o=0,a=Ka.length;o<a;o++){let l=Ka[o];l.instanceId=r,l.object=this,e.push(l)}Ka.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oo(new Float32Array(s*this.count),s,this.count,Vl,Xn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ir=new Ns,y0=new le(.5,.5),ja=new st,Fs=class{constructor(t=new Fi,e=new Fi,n=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],f=r[5],u=r[6],d=r[7],g=r[8],m=r[9],p=r[10],x=r[11],b=r[12],w=r[13],v=r[14],y=r[15];if(s[0].setComponents(h-o,d-c,x-g,y-b).normalize(),s[1].setComponents(h+o,d+c,x+g,y+b).normalize(),s[2].setComponents(h+a,d+f,x+m,y+w).normalize(),s[3].setComponents(h-a,d-f,x-m,y-w).normalize(),n)s[4].setComponents(l,u,p,v).normalize(),s[5].setComponents(h-l,d-u,x-p,y-v).normalize();else if(s[4].setComponents(h-l,d-u,x-p,y-v).normalize(),e===bi)s[5].setComponents(h+l,d+u,x+p,y+v).normalize();else if(e===zr)s[5].setComponents(l,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=y0.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ja.x=s.normal.x>0?t.max.x:t.min.x,ja.y=s.normal.y>0?t.max.y:t.min.y,ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new ye,bl=class i{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fs),n[s].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var zo=class extends Vn{constructor(t=[],e=vs,n,s,r,o,a,l,h,c){super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ji=class extends Vn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Oi=class extends Vn{constructor(t,e,n=ui,s,r,o,a=$e,l=$e,h,c=Xi,f=1){if(c!==Xi&&c!==ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vo=class extends Oi{constructor(t,e=ui,n=vs,s,r,o=$e,a=$e,l,h=Xi){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,e,n,s,r,o,a,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Go=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ki=class i extends wi{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(h,3)),this.setAttribute("normal",new cn(c,3)),this.setAttribute("uv",new cn(f,2));function g(m,p,x,b,w,v,y,M,_,S,I){let R=v/_,O=y/S,H=v/2,U=y/2,W=M/2,q=_+1,k=S+1,D=0,B=0,z=new st;for(let $=0;$<k;$++){let pt=$*O-U;for(let bt=0;bt<q;bt++){let _t=bt*R-H;z[m]=_t*b,z[p]=pt*w,z[x]=W,h.push(z.x,z.y,z.z),z[m]=0,z[p]=0,z[x]=M>0?1:-1,c.push(z.x,z.y,z.z),f.push(bt/_),f.push(1-$/S),D+=1}}for(let $=0;$<S;$++)for(let pt=0;pt<_;pt++){let bt=u+pt+q*$,_t=u+pt+q*($+1),at=u+(pt+1)+q*($+1),Tt=u+(pt+1)+q*$;l.push(bt,_t,Tt),l.push(_t,at,Tt),B+=6}a.addGroup(d,B,I),d+=B,u+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ho=class i extends wi{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new st,c=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,l.push(c.x,c.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new cn(o,3)),this.setAttribute("normal",new cn(a,3)),this.setAttribute("uv",new cn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};function b0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Yd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=A0(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let c=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],g=i[u+1];d<a&&(a=d),g<l&&(l=g),d>c&&(c=d),g>f&&(f=g)}h=Math.max(c-a,f-l),h=h!==0?32767/h:0}return Wo(r,o,e,a,l,h,0),o}function Yd(i,t,e,n,s){let r;if(s===O0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Kf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Kf(o/n|0,i[o],i[o+1],r);return r&&Xr(r,r.next)&&(Xo(r),r=r.next),r}function rr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Xr(e,e.next)||nn(e.prev,e,e.next)===0)){if(Xo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Wo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&P0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?w0(i,n,s,r):M0(i)){t.push(l.i,i.i,h.i),Xo(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=S0(rr(i),t),Wo(i,t,e,n,s,r,2)):o===2&&T0(i,t,e,n,s,r):Wo(rr(i),t,e,n,s,r,1);break}}}function M0(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,c=Math.min(s,r,o),f=Math.min(a,l,h),u=Math.max(s,r,o),d=Math.max(a,l,h),g=n.next;for(;g!==t;){if(g.x>=c&&g.x<=u&&g.y>=f&&g.y<=d&&Eo(s,a,r,l,o,h,g.x,g.y)&&nn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function w0(i,t,e,n){let s=i.prev,r=i,o=i.next;if(nn(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,f=r.y,u=o.y,d=Math.min(a,l,h),g=Math.min(c,f,u),m=Math.max(a,l,h),p=Math.max(c,f,u),x=Dh(d,g,t,e,n),b=Dh(m,p,t,e,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=x&&v&&v.z<=b;){if(w.x>=d&&w.x<=m&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&Eo(a,c,l,f,h,u,w.x,w.y)&&nn(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=d&&v.x<=m&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Eo(a,c,l,f,h,u,v.x,v.y)&&nn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=x;){if(w.x>=d&&w.x<=m&&w.y>=g&&w.y<=p&&w!==s&&w!==o&&Eo(a,c,l,f,h,u,w.x,w.y)&&nn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=m&&v.y>=g&&v.y<=p&&v!==s&&v!==o&&Eo(a,c,l,f,h,u,v.x,v.y)&&nn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function S0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Xr(n,s)&&Jd(n,e,e.next,s)&&$o(n,s)&&$o(s,n)&&(t.push(n.i,e.i,s.i),Xo(e),Xo(e.next),e=i=s),e=e.next}while(e!==i);return rr(e)}function T0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&N0(o,a)){let l=Kd(o,a);o=rr(o,o.next),l=rr(l,l.next),Wo(o,t,e,n,s,r,0),Wo(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function A0(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=Yd(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(D0(h))}s.sort(E0);for(let r=0;r<s.length;r++)e=C0(s[r],e);return e}function E0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function C0(i,t){let e=R0(i,t);if(!e)return t;let n=Kd(e,i);return rr(n,n.next),rr(e,e.next)}function R0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Xr(i,e))return e;do{if(Xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,h=o.y,c=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Zd(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);$o(e,i)&&(f<c||f===c&&(e.x>o.x||e.x===o.x&&I0(o,e)))&&(o=e,c=f)}e=e.next}while(e!==a);return o}function I0(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function P0(i,t,e,n){let s=i;do s.z===0&&(s.z=Dh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Dh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function D0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Eo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Zd(i,t,e,n,s,r,o,a)}function N0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!U0(i,t)&&($o(i,t)&&$o(t,i)&&F0(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||Xr(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Xr(i,t){return i.x===t.x&&i.y===t.y}function Jd(i,t,e,n){let s=tl(nn(i,t,e)),r=tl(nn(i,t,n)),o=tl(nn(e,n,i)),a=tl(nn(e,n,t));return!!(s!==r&&o!==a||s===0&&Qa(i,e,t)||r===0&&Qa(i,n,t)||o===0&&Qa(e,i,n)||a===0&&Qa(e,t,n))}function Qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function tl(i){return i>0?1:i<0?-1:0}function U0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $o(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function F0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kd(i,t){let e=Nh(i.i,i.x,i.y),n=Nh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kf(i,t,e,n){let s=Nh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Xo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function O0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Uh=class{static triangulate(t,e,n=2){return b0(t,e,n)}},qo=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jf(t),Qf(n,t);let o=t.length;e.forEach(jf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Qf(n,e[l]);let a=Uh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function jf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Qf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ci=class i extends wi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,f=t/a,u=e/l,d=[],g=[],m=[],p=[];for(let x=0;x<c;x++){let b=x*u-o;for(let w=0;w<h;w++){let v=w*f-r;g.push(v,-b,0),m.push(0,0,1),p.push(w/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let b=0;b<a;b++){let w=b+h*x,v=b+h*(x+1),y=b+1+h*(x+1),M=b+1+h*x;d.push(w,v,M),d.push(v,y,M)}this.setIndex(d),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(m,3)),this.setAttribute("uv",new cn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var qr=class i extends wi{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],f=new st,u=new st,d=[],g=[],m=[],p=[];for(let x=0;x<=n;x++){let b=[],w=x/n,v=o+w*a,y=t*Math.cos(v),M=Math.sqrt(t*t-y*y),_=0;x===0&&o===0?_=.5/e:x===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let I=S/e,R=s+I*r;f.x=-M*Math.cos(R),f.y=y,f.z=M*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),m.push(u.x,u.y,u.z),p.push(I+_,1-w),b.push(h++)}c.push(b)}for(let x=0;x<n;x++)for(let b=0;b<e;b++){let w=c[x][b+1],v=c[x][b],y=c[x+1][b],M=c[x+1][b+1];(x!==0||o>0)&&d.push(w,v,M),(x!==n-1||l<Math.PI)&&d.push(v,y,M)}this.setIndex(d),this.setAttribute("position",new cn(g,3)),this.setAttribute("normal",new cn(m,3)),this.setAttribute("uv",new cn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(td(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(td(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Gn(i){let t={};for(let e=0;e<i.length;e++){let n=fr(i[e]);for(let s in n)t[s]=n[s]}return t}function td(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function k0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var jd={clone:fr,merge:Gn},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends Us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=k0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new st().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ml=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Si=class extends Us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _s,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var wl=class extends Us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sl=class extends Us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Dr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function el(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Os=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends Os{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ih,endingEnd:Ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ph:r=t,a=2*e-n;break;case Lh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ph:o=t,l=2*n-e;break;case Lh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),m=g*g,p=m*g,x=-u*p+2*u*m-u*g,b=(1+u)*p+(-1.5-2*u)*m+(-.5+u)*g+1,w=(-1-d)*p+(1.5+d)*m+.5*g,v=d*p-d*m;for(let y=0;y!==a;++y)r[y]=x*o[c+y]+b*o[h+y]+w*o[l+y]+v*o[f+y];return r}},Al=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(s-e),f=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*f+o[l+u]*c;return r}},El=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cl=class extends Os{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,f=this.outTangents;if(!c||!f){let g=(n-e)/(s-e),m=1-g;for(let p=0;p!==a;++p)r[p]=o[h+p]*m+o[l+p]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let m=o[h+g],p=o[l+g],x=d*u+g*2,b=f[x],w=f[x+1],v=t*u+g*2,y=c[v],M=c[v+1],_=G0(n,e,b,y,s);r[g]=Qd(_,m,w,M,p)}return r}};function Qd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function V0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function G0(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Qd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=V0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),el(t.settings)&&(n.settings={inTangents:Dr(t.settings.inTangents,Array),outTangents:Dr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Co:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case rl:e=this.InterpolantFactoryMethodSmooth;break;case Rh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ce("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return rl;case this.InterpolantFactoryMethodBezier:return Rh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;el(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;el(this.settings)&&(nd(this.settings.inTangents,t),nd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(oe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(oe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){oe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){oe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Km(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){oe("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let m=e[f+g];if(m!==e[u+g]||m!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,el(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ed(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=gl;var ks=class extends hi{constructor(t,e,n){super(t,e,n)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=Co;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};Rl.prototype.ValueTypeName="color";var Il=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="number";var Pl=class extends Os{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)Mi.slerpFlat(r,0,o,h-a,o,h,l);return r}},Yo=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};Yo.prototype.ValueTypeName="quaternion";Yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends hi{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=Co;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}};Ll.prototype.ValueTypeName="vector";var al={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(id(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!id(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function id(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Dl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let d=h[f],g=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tp=new Dl,Yr=class{constructor(t){this.manager=t!==void 0?t:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new WeakMap,Nl=class extends Yr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=al.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Nr.get(o);f===void 0&&(f=[],Nr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Vr("img");function l(){c(),e&&e(this);let f=Nr.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Nr.delete(this),r.manager.itemEnd(t)}function h(f){c(),s&&s(f),al.remove(`image:${t}`);let u=Nr.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),al.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Zo=class extends Yr{constructor(t){super(t)}load(t,e,n,s){let r=new Vn,o=new Nl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Jo=class extends Qn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ko=class extends Jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ch=new ye,sd=new st,rd=new st,Ul=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(sd),rd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ch,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===zr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nl=new st,il=new Mi,Hi=new st,jo=class extends Qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nl,il,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(nl,il,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nl,il,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ds=new st,od=new le,ad=new le,$n=class extends jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xl*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,od,ad),e.subVectors(ad,od)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var or=class extends jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Fh=class extends Ul{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends Jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qn.DEFAULT_UP),this.updateMatrix(),this.target=new Qn,this.shadow=new Fh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ur=-90,Fr=1,Jr=class extends Qn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $n(Ur,Fr,t,e);s.layers=this.layers,this.add(s);let r=new $n(Ur,Fr,t,e);r.layers=this.layers,this.add(r);let o=new $n(Ur,Fr,t,e);o.layers=this.layers,this.add(o);let a=new $n(Ur,Fr,t,e);a.layers=this.layers,this.add(a);let l=new $n(Ur,Fr,t,e);l.layers=this.layers,this.add(l);let h=new $n(Ur,Fr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=m,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fl=class extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var du="\\[\\]\\.:\\/",H0=new RegExp("["+du+"]","g"),pu="[^"+du+"]",W0="[^"+du.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",pu),X0=/(WCOD+)?/.source.replace("WCOD",W0),q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pu),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pu),Z0=new RegExp("^"+$0+X0+q0+Y0+"$"),J0=["material","materials","bones","map"],sl=["__proto__","constructor","prototype"],Oh=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H0,"")}static parseTrackName(t){let e=Z0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);J0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(sl.includes(n)||sl.includes(e.objectIndex)||sl.includes(s)||sl.includes(r)){oe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;oe("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){oe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=Oh;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mb=new Float32Array(1);var ld=new ye,Kr=class{constructor(t,e,n=0,s=1/0){this.ray=new Fo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):oe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(t,e=!0,n=[]){return kh(t,this,n,e),n.sort(cd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)kh(t[s],this,n,e);return n.sort(cd),n}};function cd(i,t){return i.distance-t.distance}function kh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)kh(r[o],t,e,!0)}}var Bh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mu(i,t,e,n){let s=K0(n);switch(e){case su:return i*t;case Vl:return i*t/s.components*s.byteLength;case Gl:return i*t/s.components*s.byteLength;case Hs:return i*t*2/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case ru:return i*t*3/s.components*s.byteLength;case ki:return i*t*4/s.components*s.byteLength;case Wl:return i*t*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:case Yl:return Math.max(i,16)*Math.max(t,8)/4;case $l:case ql:return Math.max(i,8)*Math.max(t,8)/2;case Zl:case Jl:case jl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kl:case oa:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mc:case gc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _c:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case aa:case yc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K0(i){switch(i){case ei:case tu:return{byteLength:1,components:1};case Qr:case eu:case qn:return{byteLength:2,components:1};case Bl:case zl:return{byteLength:2,components:4};case ui:case kl:case Xn:return{byteLength:4,components:1};case nu:case iu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Mp(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Q0(i){let t=new WeakMap;function e(l,h){let c=l.array,f=l.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,c,f),l.onUploadCallback();let g;if(c instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=i.HALF_FLOAT;else if(c instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=i.SHORT;else if(c instanceof Uint32Array)g=i.UNSIGNED_INT;else if(c instanceof Int32Array)g=i.INT;else if(c instanceof Int8Array)g=i.BYTE;else if(c instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,c){let f=h.array,u=h.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,f);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let m=u[d],p=u[g];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++d,u[d]=p)}u.length=d+1;for(let g=0,m=u.length;g<m;g++){let p=u[g];i.bufferSubData(c,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:o,update:a}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eg=`#ifdef USE_ALPHAHASH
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
#endif`,ng=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ig=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,ag=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lg=`#ifdef USE_BATCHING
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
#endif`,cg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ug=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dg=`#ifdef USE_IRIDESCENCE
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
#endif`,pg=`#ifdef USE_BUMPMAP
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
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wg=`#define PI 3.141592653589793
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
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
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
}`,Vg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$g=`#ifdef USE_ANISOTROPY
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
#endif`,Xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jg=`PhysicalMaterial material;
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
#endif`,Kg=`uniform sampler2D dfgLUT;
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
}`,jg=`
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
#endif`,Qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,hx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mx=`#ifdef USE_NORMALMAP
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
#endif`,wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kx=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n1=`uniform float backgroundBlurriness;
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
}`,i1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`#include <common>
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
}`,o1=`#if DEPTH_PACKING == 3200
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
}`,a1=`#define DISTANCE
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
}`,l1=`#define DISTANCE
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,f1=`uniform vec3 diffuse;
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
}`,d1=`#include <common>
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,_1=`#define MATCAP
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
}`,v1=`#define NORMAL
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
}`,y1=`#define NORMAL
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
}`,b1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,S1=`#define STANDARD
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
}`,T1=`#define TOON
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
}`,A1=`#define TOON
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
}`,E1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,R1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,P1=`uniform float rotation;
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
}`,L1=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:tg,alphahash_pars_fragment:eg,alphamap_fragment:ng,alphamap_pars_fragment:ig,alphatest_fragment:sg,alphatest_pars_fragment:rg,aomap_fragment:og,aomap_pars_fragment:ag,batching_pars_vertex:lg,batching_vertex:cg,begin_vertex:hg,beginnormal_vertex:ug,bsdfs:fg,iridescence_fragment:dg,bumpmap_pars_fragment:pg,clipping_planes_fragment:mg,clipping_planes_pars_fragment:gg,clipping_planes_pars_vertex:xg,clipping_planes_vertex:_g,color_fragment:vg,color_pars_fragment:yg,color_pars_vertex:bg,color_vertex:Mg,common:wg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:Tg,displacementmap_vertex:Ag,emissivemap_fragment:Eg,emissivemap_pars_fragment:Cg,colorspace_fragment:Rg,colorspace_pars_fragment:Ig,envmap_fragment:Pg,envmap_common_pars_fragment:Lg,envmap_pars_fragment:Dg,envmap_pars_vertex:Ng,envmap_physical_pars_fragment:$g,envmap_vertex:Ug,fog_vertex:Fg,fog_pars_vertex:Og,fog_fragment:kg,fog_pars_fragment:Bg,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Vg,lights_lambert_fragment:Gg,lights_lambert_pars_fragment:Hg,lights_pars_begin:Wg,lights_toon_fragment:Xg,lights_toon_pars_fragment:qg,lights_phong_fragment:Yg,lights_phong_pars_fragment:Zg,lights_physical_fragment:Jg,lights_physical_pars_fragment:Kg,lights_fragment_begin:jg,lights_fragment_maps:Qg,lights_fragment_end:tx,lightprobes_pars_fragment:ex,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ox,map_pars_fragment:ax,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:hx,metalnessmap_pars_fragment:ux,morphinstance_vertex:fx,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:xx,normal_fragment_maps:_x,normal_pars_fragment:vx,normal_pars_vertex:yx,normal_vertex:bx,normalmap_pars_fragment:Mx,clearcoat_normal_fragment_begin:wx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ax,opaque_fragment:Ex,packing:Cx,premultiplied_alpha_fragment:Rx,project_vertex:Ix,dithering_fragment:Px,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Fx,shadowmap_vertex:Ox,shadowmask_pars_fragment:kx,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:Vx,skinnormal_vertex:Gx,specularmap_fragment:Hx,specularmap_pars_fragment:Wx,tonemapping_fragment:$x,tonemapping_pars_fragment:Xx,transmission_fragment:qx,transmission_pars_fragment:Yx,uv_pars_fragment:Zx,uv_pars_vertex:Jx,uv_vertex:Kx,worldpos_vertex:jx,background_vert:Qx,background_frag:t1,backgroundCube_vert:e1,backgroundCube_frag:n1,cube_vert:i1,cube_frag:s1,depth_vert:r1,depth_frag:o1,distance_vert:a1,distance_frag:l1,equirect_vert:c1,equirect_frag:h1,linedashed_vert:u1,linedashed_frag:f1,meshbasic_vert:d1,meshbasic_frag:p1,meshlambert_vert:m1,meshlambert_frag:g1,meshmatcap_vert:x1,meshmatcap_frag:_1,meshnormal_vert:v1,meshnormal_frag:y1,meshphong_vert:b1,meshphong_frag:M1,meshphysical_vert:w1,meshphysical_frag:S1,meshtoon_vert:T1,meshtoon_frag:A1,points_vert:E1,points_frag:C1,shadow_vert:R1,shadow_frag:I1,sprite_vert:P1,sprite_frag:L1},ua=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ki(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:ji});r.uniforms.tEquirect.value=e;let o=new Xe(s,r),a=e.minFilter;return e.minFilter===hr&&(e.minFilter=pn),new Jr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Tc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Jr(1,10,null),this._boxMesh=new Xe(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===vs||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=np(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ep(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ac(i,t,e){return new ua(i,{minFilter:hr,generateMipmaps:t,type:qn,colorSpace:Ro,depthBuffer:e})}function no(i,t,e){return new ti({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:Tn,blending:ji,depthTest:!1,depthWrite:!1})}function ep(i){return no(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function np(i){return no(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var D1=256,ip=256,N1=512,_u=class{constructor(t){this._cubeMapGenerator=new Tc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Mc(6/r),16),D1),a=Math.min(2*o,ip),l=2/a,h=2/o,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ac(o,!1,!1),n.texture.minFilter=pn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=U1());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vs||t.mapping===Gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Mc(s),ip),N1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ac(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function U1(){return no("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Gt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ns={basic:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Gn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Gn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Gn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Gn([Gt.points,Gt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Gn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Gn([Gt.common,Gt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Gn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Gn([Gt.sprite,Gt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:Gn([Gt.common,Gt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:Gn([Gt.lights,Gt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};ns.physical={uniforms:Gn([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var wc={r:0,b:0,g:0},F1=new ye,wp=new fe;wp.set(-1,0,0,0,1,0,0,0,1);function O1(i,t,e,n,s,r){let o=new ee(0),a=s===!0?0:1,l,h,c=null,f=0,u=null,d=new WeakMap,g=null;function m(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let _=M.mapping;(_===vs||_===Gs||_===cr||_===ea)&&y.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(y):M=t.get(M)}return M}function p(y){let M=y.background,_=d.get(y);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},d.set(y,_));let S=y.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==S){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new _u(i)),_.renderTarget=g.fromTexture(M,S,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function x(y){let M=!1,_=m(y);_===null?w(o,a):_&&_.isColor&&(w(_,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(y,M){let _=m(M);_&&_.isCubeTexture?(h===void 0&&(h=new Xe(new Ki(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:fr(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=_,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F1.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(wp),h.material.toneMapped=Ce.getTransfer(_.colorSpace)!==Be,(c!==_||f!==_.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,c=_,f=_.version,u=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Xe(new ci(2,2),new ti({name:"BackgroundMaterial",uniforms:fr(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(_.colorSpace)!==Be,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,c=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function w(y,M){y.getRGB(wc,fu(i)),e.buffers.color.setClear(wc.r,wc.g,wc.b,M,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,w(o,a)},render:x,addToRenderList:b,dispose:v}}function k1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(O,H,U,W,q){let k=!1,D=f(O,W,U,H);r!==D&&(r=D,h(r.object)),k=d(O,W,U,q),k&&g(O,W,U,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(O,H,U,W),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function h(O){return i.bindVertexArray(O)}function c(O){return i.deleteVertexArray(O)}function f(O,H,U,W){let q=W.wireframe===!0,k=n[H.id];k===void 0&&(k={},n[H.id]=k);let D=O.isInstancedMesh===!0?O.id:0,B=k[D];B===void 0&&(B={},k[D]=B);let z=B[U.id];z===void 0&&(z={},B[U.id]=z);let $=z[q];return $===void 0&&($=u(l()),z[q]=$),$}function u(O){let H=[],U=[],W=[];for(let q=0;q<e;q++)H[q]=0,U[q]=0,W[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:U,attributeDivisors:W,object:O,attributes:{},index:null}}function d(O,H,U,W){let q=r.attributes,k=H.attributes,D=0,B=U.getAttributes();for(let z in B)if(B[z].location>=0){let pt=q[z],bt=k[z];if(bt===void 0&&(z==="instanceMatrix"&&O.instanceMatrix&&(bt=O.instanceMatrix),z==="instanceColor"&&O.instanceColor&&(bt=O.instanceColor)),pt===void 0||pt.attribute!==bt||bt&&pt.data!==bt.data)return!0;D++}return r.attributesNum!==D||r.index!==W}function g(O,H,U,W){let q={},k=H.attributes,D=0,B=U.getAttributes();for(let z in B)if(B[z].location>=0){let pt=k[z];pt===void 0&&(z==="instanceMatrix"&&O.instanceMatrix&&(pt=O.instanceMatrix),z==="instanceColor"&&O.instanceColor&&(pt=O.instanceColor));let bt={};bt.attribute=pt,pt&&pt.data&&(bt.data=pt.data),q[z]=bt,D++}r.attributes=q,r.attributesNum=D,r.index=W}function m(){let O=r.newAttributes;for(let H=0,U=O.length;H<U;H++)O[H]=0}function p(O){x(O,0)}function x(O,H){let U=r.newAttributes,W=r.enabledAttributes,q=r.attributeDivisors;U[O]=1,W[O]===0&&(i.enableVertexAttribArray(O),W[O]=1),q[O]!==H&&(i.vertexAttribDivisor(O,H),q[O]=H)}function b(){let O=r.newAttributes,H=r.enabledAttributes;for(let U=0,W=H.length;U<W;U++)H[U]!==O[U]&&(i.disableVertexAttribArray(U),H[U]=0)}function w(O,H,U,W,q,k,D){D===!0?i.vertexAttribIPointer(O,H,U,q,k):i.vertexAttribPointer(O,H,U,W,q,k)}function v(O,H,U,W){m();let q=W.attributes,k=U.getAttributes(),D=H.defaultAttributeValues;for(let B in k){let z=k[B];if(z.location>=0){let $=q[B];if($===void 0&&(B==="instanceMatrix"&&O.instanceMatrix&&($=O.instanceMatrix),B==="instanceColor"&&O.instanceColor&&($=O.instanceColor)),$!==void 0){let pt=$.normalized,bt=$.itemSize,_t=t.get($);if(_t===void 0)continue;let at=_t.buffer,Tt=_t.type,At=_t.bytesPerElement,Et=Tt===i.INT||Tt===i.UNSIGNED_INT||$.gpuType===kl;if($.isInterleavedBufferAttribute){let xt=$.data,Ft=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,ae=$.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let zt=0;zt<z.locationSize;zt++)x(z.location+zt,xt.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let zt=0;zt<z.locationSize;zt++)p(z.location+zt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let zt=0;zt<z.locationSize;zt++)w(z.location+zt,bt/z.locationSize,Tt,pt,Ft*At,(ae+bt/z.locationSize*zt)*At,Et)}else{if($.isInstancedBufferAttribute){for(let xt=0;xt<z.locationSize;xt++)x(z.location+xt,$.meshPerAttribute);O.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let xt=0;xt<z.locationSize;xt++)p(z.location+xt);i.bindBuffer(i.ARRAY_BUFFER,at);for(let xt=0;xt<z.locationSize;xt++)w(z.location+xt,bt/z.locationSize,Tt,pt,bt*At,bt/z.locationSize*xt*At,Et)}}else if(D!==void 0){let pt=D[B];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(z.location,pt);break;case 3:i.vertexAttrib3fv(z.location,pt);break;case 4:i.vertexAttrib4fv(z.location,pt);break;default:i.vertexAttrib1fv(z.location,pt)}}}}b()}function y(){I();for(let O in n){let H=n[O];for(let U in H){let W=H[U];for(let q in W){let k=W[q];for(let D in k)c(k[D].object),delete k[D];delete W[q]}}delete n[O]}}function M(O){if(n[O.id]===void 0)return;let H=n[O.id];for(let U in H){let W=H[U];for(let q in W){let k=W[q];for(let D in k)c(k[D].object),delete k[D];delete W[q]}}delete n[O.id]}function _(O){for(let H in n){let U=n[H];for(let W in U){let q=U[W];if(q[O.id]===void 0)continue;let k=q[O.id];for(let D in k)c(k[D].object),delete k[D];delete q[O.id]}}}function S(O){for(let H in n){let U=n[H],W=O.isInstancedMesh===!0?O.id:0,q=U[W];if(q!==void 0){for(let k in q){let D=q[k];for(let B in D)c(D[B].object),delete D[B];delete q[k]}delete U[W],Object.keys(U).length===0&&delete n[H]}}}function I(){R(),o=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:m,enableAttribute:p,disableUnusedAttributes:b}}function B1(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let d=0;d<c;d++)u+=h[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function z1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ki&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ei&&_!==Xn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(ce("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:v,maxSamples:y,samples:M}}function V1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Fi,a=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,m=f.clipIntersection,p=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?c(null):h();else{let b=r?0:n,w=b*4,v=x.clippingState||null;l.value=v,v=c(g,u,w,d);for(let y=0;y!==w;++y)v[y]=e[y];x.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=b}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(f,u,d,g){let m=f!==null?f.length:0,p=null;if(m!==0){if(p=l.value,g!==!0||p===null){let x=d+m*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(p===null||p.length<x)&&(p=new Float32Array(x));for(let w=0,v=d;w!==m;++w,v+=4)o.copy(f[w]).applyMatrix4(b,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}var sp=256,G1=3,H1=20,Sp=256,Tp=16,W1=3,$1=new st,X1=new ee,eo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=$1}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(X1));let p=new Jr(n,s,c);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=m,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(sp,Mc(t))}_fromTexture(t,e){t.mapping===vs||t.mapping===Gs?this._setSize(t.image.length===0?sp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ac(t,!1,!1),n=Math.log2(t)-G1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ac(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=q1(),this._integrationMaterial=Y1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Tp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-W1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Sp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Z1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function q1(){return no("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sp}u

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
	`)}function Y1(){return no("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tp}},`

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
	`)}function Z1(){return no("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H1}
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
	`)}function J1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===cr||d===ea)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let m=new ua(g.height);return m.fromEquirectangularTexture(i,u),t.set(u,m),u.addEventListener("dispose",h),a(m.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===cr||d===ea,m=d===vs||d===Gs;if(g||m){let p=e.get(u),x=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new eo(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let b=u.image;return g&&b&&b.height>0||m&&b&&l(b)?(n===null&&(n=new eo(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",c),p.texture):null}}}return u}function a(u,d){return d===cr?u.mapping=vs:d===ea&&(u.mapping=Gs),u}function l(u){let d=0,g=6;for(let m=0;m<g;m++)u[m]!==void 0&&d++;return d===g}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function K1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$i("WebGLRenderer: "+n+" extension not supported."),s}}}function j1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let m=r.get(g);m&&(t.remove(m),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function h(g,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function c(g){let m=g.attributes;for(let p in m)t.update(m[p],i.ARRAY_BUFFER)}function f(g){let m=g.index,p=g.attributes.position,x=0;if(p===void 0)return;let b=m!==null?m.count:p.count-1,w=p.count>=65535?Uo:No,v=new w(Math.ceil(b/3)*6,1),y=v.array;if(m!==null){let _=m.array;x=m.version;for(let S=0,I=0;S<b;S+=3){let R=_[S+0],O=_[S+1],H=_[S+2];y[I++]=R,y[I++]=O,y[I++]=O,y[I++]=H,y[I++]=H,y[I++]=R}}else{x=p.version;for(let _=0,S=0;_<b;_+=3){let I=_+0,R=_+1,O=_+2;y[S++]=I,y[S++]=R,y[S++]=R,y[S++]=O,y[S++]=O,y[S++]=I}}v.version=x;let M=r.get(g);M&&t.remove(M),r.set(g,v)}function u(g){let m=r.get(g);if(m){let p=g.index;p!==null&&m.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let m=s[g].deref();m!==void 0&&l(m)}}return{get:h,update:c,getWireframeAttribute:u,dispose:d}}function Q1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function h(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function c(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let m=0;for(let p=0;p<d;p++)m+=u[p];e.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function t_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:oe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function e_(i,t,e){let n=new WeakMap,s=new Ye;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==f){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),m===!0&&(w=3);let v=a.attributes.position.count*w,y=1;v>t.maxTextureSize&&(y=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*y*4*f),_=new Po(M,v,y,f);_.type=Xn,_.needsUpdate=!0;let S=w*4;for(let R=0;R<f;R++){let O=p[R],H=x[R],U=b[R],W=v*y*4*R;for(let q=0;q<O.count;q++){let k=q*S;d===!0&&(s.fromBufferAttribute(O,q),M[W+k+0]=s.x,M[W+k+1]=s.y,M[W+k+2]=s.z,M[W+k+3]=0),g===!0&&(s.fromBufferAttribute(H,q),M[W+k+4]=s.x,M[W+k+5]=s.y,M[W+k+6]=s.z,M[W+k+7]=0),m===!0&&(s.fromBufferAttribute(U,q),M[W+k+8]=s.x,M[W+k+9]=s.y,M[W+k+10]=s.z,M[W+k+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new le(v,y)},n.set(a,u),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<h.length;m++)d+=h[m];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function n_(i,t,e,n,s){let r=new WeakMap;function o(h){let c=s.render.frame,f=h.geometry,u=t.get(h,f);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var i_={[Xh]:"LINEAR_TONE_MAPPING",[qh]:"REINHARD_TONE_MAPPING",[Yh]:"CINEON_TONE_MAPPING",[Zh]:"ACES_FILMIC_TONE_MAPPING",[Kh]:"AGX_TONE_MAPPING",[ta]:"NEUTRAL_TONE_MAPPING",[Jh]:"CUSTOM_TONE_MAPPING"};function s_(i,t,e,n,s,r){let o=new vn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new wi;c.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new cn([0,2,0,0,2,0],2));let f=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xe(c,f),d=new or(-1,1,1,-1,0,1),g=null,m=null,p=!1,x,b=null,w=[],v=!1,y=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),l!==null&&l.setSize(M,_);for(let S=0;S<w.length;S++){let I=w[S];I.setSize&&I.setSize(M,_)}},this.setEffects=function(M){w=M,v=w.length>0&&w[0].isRenderPass===!0;let _=o.width,S=o.height;w.length>0&&a===null&&(a=new vn(_,S,{type:qn,depthBuffer:!1,stencilBuffer:!1}),l=new vn(_,S,{type:qn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&h===null&&(h=new Oi(_,S),r===!0&&(h.format=ts,h.type=ur)),o.dispose(),o.depthTexture=I?h:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let O=w[R];O.setSize&&O.setSize(_,S),I&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(M,_){if(p||M.toneMapping===Qi&&w.length===0)return!1;if(b=_,_!==null){let S=_.width,I=_.height;(o.width!==S||o.height!==I)&&this.setSize(S,I)}return v===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Qi,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,p=!0;let _=performance.now(),S=(_-y)/1e3;y=_;let I=o,R=a;for(let O=0;O<w.length;O++){let H=w[O];H.enabled!==!1&&(H.render(M,R,I,S),H.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(g!==M.outputColorSpace||m!==M.toneMapping){g=M.outputColorSpace,m=M.toneMapping,f.defines={},Ce.getTransfer(g)===Be&&(f.defines.SRGB_TRANSFER="");let O=i_[m];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(b),M.render(u,d),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),f.dispose()}}var Ap=new Vn,Ep=new Oi(1,1),Cp=new Vo(1),Rp=new Po,Ip=new yl,Pp=new zo,rp=[],op=[],ap=new Float32Array(16),lp=new Float32Array(9),cp=new Float32Array(4);function io(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rp[s];if(r===void 0&&(r=new Float32Array(s),rp[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Cc(i,t){let e=op[t];e===void 0&&(e=new Int32Array(t),op[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function l_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function c_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,n))return;cp.set(n),i.uniformMatrix2fv(this.addr,!1,cp),bn(e,n)}}function h_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,n))return;lp.set(n),i.uniformMatrix3fv(this.addr,!1,lp),bn(e,n)}}function u_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(yn(e,n))return;ap.set(n),i.uniformMatrix4fv(this.addr,!1,ap),bn(e,n)}}function f_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function p_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function g_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function x_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function v_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function Rc(i){return i.version===0&&(i.compareFunction=lu,i.needsUpdate=!0),i}function y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Rc(Ep):r=Ap,e.setTexture2D(t||r,s)}function b_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ip,s)}function M_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Rc(Cp):r=Pp,e.setTextureCube(t||r,s)}function w_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rp,s)}function S_(i){switch(i){case 5126:return r_;case 35664:return o_;case 35665:return a_;case 35666:return l_;case 35674:return c_;case 35675:return h_;case 35676:return u_;case 5124:case 35670:return f_;case 35667:case 35671:return d_;case 35668:case 35672:return p_;case 35669:case 35673:return m_;case 5125:return g_;case 36294:return x_;case 36295:return __;case 36296:return v_;case 35678:case 36198:case 36298:case 36306:case 35682:return y_;case 35679:case 36299:case 36307:return b_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return w_}}function T_(i,t){i.uniform1fv(this.addr,t)}function A_(i,t){let e=io(t,this.size,2);i.uniform2fv(this.addr,e)}function E_(i,t){let e=io(t,this.size,3);i.uniform3fv(this.addr,e)}function C_(i,t){let e=io(t,this.size,4);i.uniform4fv(this.addr,e)}function R_(i,t){let e=io(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function I_(i,t){let e=io(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function P_(i,t){let e=io(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function L_(i,t){i.uniform1iv(this.addr,t)}function D_(i,t){i.uniform2iv(this.addr,t)}function N_(i,t){i.uniform3iv(this.addr,t)}function U_(i,t){i.uniform4iv(this.addr,t)}function F_(i,t){i.uniform1uiv(this.addr,t)}function O_(i,t){i.uniform2uiv(this.addr,t)}function k_(i,t){i.uniform3uiv(this.addr,t)}function B_(i,t){i.uniform4uiv(this.addr,t)}function z_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Rc(Ep):o=Ap;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function V_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Ip,r[o])}function G_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rc(Cp):o=Pp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function H_(i,t,e){let n=this.cache,s=t.length,r=Cc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rp,r[o])}function W_(i){switch(i){case 5126:return T_;case 35664:return A_;case 35665:return E_;case 35666:return C_;case 35674:return R_;case 35675:return I_;case 35676:return P_;case 5124:case 35670:return L_;case 35667:case 35671:return D_;case 35668:case 35672:return N_;case 35669:case 35673:return U_;case 5125:return F_;case 36294:return O_;case 36295:return k_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return V_;case 35680:case 36300:case 36308:case 36293:return G_;case 36289:case 36303:case 36311:case 36292:return H_}}var vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=S_(e.type)}},yu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W_(e.type)}},bu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},gu=/(\w+)(\])?(\[|\.)?/g;function hp(i,t){i.seq.push(t),i.map[t.id]=t}function $_(i,t,e){let n=i.name,s=n.length;for(gu.lastIndex=0;;){let r=gu.exec(n),o=gu.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){hp(e,h===void 0?new vu(a,i,t):new yu(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new bu(a),hp(e,f)),e=f}}}var to=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);$_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function up(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var X_=37297,q_=0;function Y_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var fp=new fe;function Z_(i){Ce._getMatrix(fp,Ce.workingColorSpace,i);let t=`mat3( ${fp.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Y_(i.getShaderSource(t),a)}else return r}function J_(i,t){let e=Z_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var K_={[Xh]:"Linear",[qh]:"Reinhard",[Yh]:"Cineon",[Zh]:"ACESFilmic",[Kh]:"AgX",[ta]:"Neutral",[Jh]:"Custom"};function j_(i,t){let e=K_[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sc=new st;function Q_(){Ce.getLuminanceCoefficients(Sc);let i=Sc.x.toFixed(4),t=Sc.y.toFixed(4),e=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function ev(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ha(i){return i!==""}function pp(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function mp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mu(i){return i.replace(iv,sv)}function sv(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mu(e)}var rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gp(i){return i.replace(rv,ov)}function ov(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var av={[ar]:"SHADOWMAP_TYPE_PCF",[jr]:"SHADOWMAP_TYPE_VSM"};function lv(i){return av[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cv={[Gs]:"ENVMAP_MODE_REFRACTION"};function hv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":cv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uv={[$h]:"ENVMAP_BLENDING_MULTIPLY",[Pd]:"ENVMAP_BLENDING_MIX",[Ld]:"ENVMAP_BLENDING_ADD"};function fv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":uv[i.combine]||"ENVMAP_BLENDING_NONE"}function dv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lv(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=hv(e),f=fv(e),u=tv(e),d=ev(r),g=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ha).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(m=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?Me.tonemapping_pars_fragment:"",e.toneMapping!==Qi?j_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),Q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=Mu(o),o=pp(o,e),o=mp(o,e),a=Mu(a),a=pp(a,e),a=mp(a,e),o=gp(o),a=gp(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=x+m+o,w=x+p+a,v=up(s,s.VERTEX_SHADER,b),y=up(s,s.FRAGMENT_SHADER,w);s.attachShader(g,v),s.attachShader(g,y),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(y)||"",W=O.trim(),q=H.trim(),k=U.trim(),D=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,y);else{let z=dp(s,v,"vertex"),$=dp(s,y,"fragment");oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+W+`
`+z+`
`+$)}else W!==""?ce("WebGLProgram: Program Info Log:",W):(q===""||k==="")&&(B=!1);B&&(R.diagnostics={runnable:D,programLog:W,vertexShader:{log:q,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(v),s.deleteShader(y),_=new to(s,g),S=nv(s,g)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,X_)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=y,this}var pv=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Su(t),e.set(t,n)),n}},Su=class{constructor(t){this.id=pv++,this.code=t,this.usedTimes=0}};function mv(i){return i===Hs||i===oa||i===aa}function gv(i,t,e,n,s,r){let o=new Wr,a=new wu,l=new Set,h=[],c=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,I,R,O,H){let U=R.fog,W=O.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,D=t.get(_.envMap||q,k),B=u[_.type],z=n.precision;_.precision!==null&&(z=n.getMaxPrecision(_.precision),z!==_.precision&&ce("WebGLProgram.getParameters:",_.precision,"not supported, using",z,"instead."));let $=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=$!==void 0?$.length:0,bt=0;W.morphAttributes.position!==void 0&&(bt=1),W.morphAttributes.normal!==void 0&&(bt=2),W.morphAttributes.color!==void 0&&(bt=3);let _t,at,Tt,At;if(B){let Ot=ns[B];_t=Ot.vertexShader,at=Ot.fragmentShader}else{_t=_.vertexShader,at=_.fragmentShader;let Ot=a.getVertexShaderStage(_),pe=a.getFragmentShaderStage(_);a.update(_,Ot,pe),Tt=Ot.id,At=pe.id}let Et=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),Ft=O.isInstancedMesh===!0,ae=O.isBatchedMesh===!0,zt=!!_.map,Kt=!!_.matcap,de=!!D,qt=de&&D.isPMREMTexture===!0,Se=!!_.aoMap,Ae=!!_.lightMap,Pe=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,xe=!!_.displacementMap,Le=!!_.emissiveMap,Ne=!!_.metalnessMap,Ue=!!_.roughnessMap,en=_.anisotropy>0,T=_.clearcoat>0,G=_.diffuseRoughness>0,et=_.dispersion>0,j=_.retroreflectivity>0,V=_.iridescence>0,ht=_.sheen>0,ct=_.transmission>0,ut=en&&!!_.anisotropyMap,E=T&&!!_.clearcoatMap,A=T&&!!_.clearcoatNormalMap,N=T&&!!_.clearcoatRoughnessMap,Q=G&&!!_.diffuseRoughnessMap,K=V&&!!_.iridescenceMap,rt=V&&!!_.iridescenceThicknessMap,ft=ht&&!!_.sheenColorMap,it=ht&&!!_.sheenRoughnessMap,nt=!!_.specularMap,gt=!!_.specularColorMap,Pt=!!_.specularIntensityMap,F=ct&&!!_.transmissionMap,ot=ct&&!!_.thicknessMap,mt=!!_.gradientMap,St=!!_.alphaMap,Lt=_.alphaTest>0,Dt=!!_.alphaHash,Qt=!!_.extensions,vt=Qi;_.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(vt=i.toneMapping);let ne=qt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,$t={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:_t,fragmentShader:at,defines:_.defines,customVertexShaderID:Tt,customFragmentShaderID:At,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:z,batching:ae,batchingColor:ae&&O._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&O.instanceColor!==null,instancingMorph:Ft&&O.morphTexture!==null,outputColorSpace:Et===null?i.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:zt,matcap:Kt,envMap:de,envMapMode:de&&D.mapping,envMapPMREM:qt,envMapMaxLod:qt?ne.length-1:null,envMapSize:qt?ne[0].width:null,aoMap:Se,lightMap:Ae,bumpMap:Pe,normalMap:_e,displacementMap:xe,emissiveMap:Le,normalMapObjectSpace:_e&&_.normalMapType===Ud,normalMapTangentSpace:_e&&_.normalMapType===bc,packedNormalMap:_e&&_.normalMapType===bc&&mv(_.normalMap.format),metalnessMap:Ne,roughnessMap:Ue,anisotropy:en,anisotropyMap:ut,clearcoat:T,clearcoatMap:E,clearcoatNormalMap:A,clearcoatRoughnessMap:N,diffuseRoughness:G,diffuseRoughnessMap:Q,dispersion:et,retroreflection:j,iridescence:V,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:ht,sheenColorMap:ft,sheenRoughnessMap:it,specularMap:nt,specularColorMap:gt,specularIntensityMap:Pt,transmission:ct,transmissionMap:F,thicknessMap:ot,gradientMap:mt,opaque:_.transparent===!1&&_.blending===Vs&&_.alphaToCoverage===!1,alphaMap:St,alphaTest:Lt,alphaHash:Dt,combine:_.combine,mapUv:zt&&d(_.map.channel),aoMapUv:Se&&d(_.aoMap.channel),lightMapUv:Ae&&d(_.lightMap.channel),bumpMapUv:Pe&&d(_.bumpMap.channel),normalMapUv:_e&&d(_.normalMap.channel),displacementMapUv:xe&&d(_.displacementMap.channel),emissiveMapUv:Le&&d(_.emissiveMap.channel),metalnessMapUv:Ne&&d(_.metalnessMap.channel),roughnessMapUv:Ue&&d(_.roughnessMap.channel),anisotropyMapUv:ut&&d(_.anisotropyMap.channel),clearcoatMapUv:E&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Q&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:K&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(_.sheenRoughnessMap.channel),specularMapUv:nt&&d(_.specularMap.channel),specularColorMapUv:gt&&d(_.specularColorMap.channel),specularIntensityMapUv:Pt&&d(_.specularIntensityMap.channel),transmissionMapUv:F&&d(_.transmissionMap.channel),thicknessMapUv:ot&&d(_.thicknessMap.channel),alphaMapUv:St&&d(_.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(_e||en),vertexNormals:!!W.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!W.attributes.uv&&(zt||St),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||W.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:zt&&_.map.isVideoTexture===!0&&Ce.getTransfer(_.map.colorSpace)===Be,decodeVideoTextureEmissive:Le&&_.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(_.emissiveMap.colorSpace)===Be,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ti,flipSided:_.side===Tn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qt&&_.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)S.push(I),S.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(S,_),x(S,_)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function x(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){let S=u[_.type],I;if(S){let R=ns[S];I=jd.clone(R.uniforms)}else I=_.uniforms;return I}function w(_,S){let I=c.get(S);return I!==void 0?++I.usedTimes:(I=new dv(i,S,_,s),h.push(I),c.set(S,I)),I}function v(_){if(--_.usedTimes===0){let S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),c.delete(_.cacheKey),_.destroy()}}function y(_){a.remove(_)}function M(){a.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:w,releaseProgram:v,releaseShaderCache:y,programs:h,dispose:M}}function xv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _p(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vp(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,m,p,x){let b=i[t];return b===void 0?(b={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:m,renderOrder:u.renderOrder,z:p,group:x},i[t]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=g,b.materialVariant=o(u),b.groupOrder=m,b.renderOrder=u.renderOrder,b.z=p,b.group=x),t++,b}function l(u,d,g,m,p,x,b){b.reversedDepth===!0&&(p=-p);let w=a(u,d,g,m,p,x);g.transmission>0?n.push(w):g.transparent===!0?s.push(w):e.push(w)}function h(u,d,g,m,p,x){let b=a(u,d,g,m,p,x);g.transmission>0?n.unshift(b):g.transparent===!0?s.unshift(b):e.unshift(b)}function c(u,d){e.length>1&&e.sort(u||_v),n.length>1&&n.sort(d||_p),s.length>1&&s.sort(d||_p)}function f(){for(let u=t,d=i.length;u<d;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:f,sort:c}}function vv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vp,i.set(n,[o])):s>=r.length?(o=new vp,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function yv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new ee};break;case"SpotLight":e={position:new st,direction:new st,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function bv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mv=0;function wv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sv(i){let t=new yv,e=bv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new st,r=new ye,o=new ye;function a(h){let c=0,f=0,u=0,d=0,g=0,m=0,p=0,x=0,b=0,w=0,v=0,y=0,M=0,_=0,S=0,I=0;h.sort(wv);for(let O=0,H=h.length;O<H;O++){let U=h[O],W=U.color,q=U.intensity,k=U.distance,D=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Hs?D=U.shadow.map.texture:D=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)c+=W.r*q,f+=W.g*q,u+=W.b*q;else if(U.isSunLight){let B=t.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,$=e.get(U);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[g]=$,n.sunShadowMap[g]=D;let pt=z.getViewportCount();for(let bt=0;bt<pt;bt++)n.sunShadowMatrix[m+bt]=z.getMatrix(bt),n.sunShadowCascade[m+bt]=z._cascadeData[bt];m+=pt,g++}n.sun[d]=B,d++}else if(U.isDirectionalLight){let B=t.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,$=e.get(U);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=U.shadow.matrix,y++}n.directional[p]=B,p++}else if(U.isSpotLight){let B=t.get(U);B.position.setFromMatrixPosition(U.matrixWorld),B.color.copy(W).multiplyScalar(q),B.distance=k,B.coneCos=Math.cos(U.angle),B.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),B.decay=U.decay,n.spot[b]=B;let z=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,z.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[b]=z.matrix,U.castShadow){let $=e.get(U);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,n.spotShadow[b]=$,n.spotShadowMap[b]=D,_++}b++}else if(U.isRectAreaLight){let B=t.get(U);B.color.copy(W).multiplyScalar(q),B.halfWidth.set(U.width*.5,0,0),B.halfHeight.set(0,U.height*.5,0),n.rectArea[w]=B,w++}else if(U.isPointLight){let B=t.get(U);if(B.color.copy(U.color).multiplyScalar(U.intensity),B.distance=U.distance,B.decay=U.decay,U.castShadow){let z=U.shadow,$=e.get(U);$.shadowIntensity=z.intensity,$.shadowBias=z.bias,$.shadowNormalBias=z.normalBias,$.shadowRadius=z.radius,$.shadowMapSize=z.mapSize,$.shadowCameraNear=z.camera.near,$.shadowCameraFar=z.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=D,n.pointShadowMatrix[x]=U.shadow.matrix,M++}n.point[x]=B,x++}else if(U.isHemisphereLight){let B=t.get(U);B.skyColor.copy(U.color).multiplyScalar(q),B.groundColor.copy(U.groundColor).multiplyScalar(q),n.hemi[v]=B,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==d||R.directionalLength!==p||R.pointLength!==x||R.spotLength!==b||R.rectAreaLength!==w||R.hemiLength!==v||R.numSunShadows!==g||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==_||R.numSpotMaps!==S)&&(n.sun.length=d,n.directional.length=p,n.spot.length=b,n.rectArea.length=w,n.point.length=x,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,R.sunLength=d,R.directionalLength=p,R.pointLength=x,R.spotLength=b,R.rectAreaLength=w,R.hemiLength=v,R.numSunShadows=g,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=_,R.numSpotMaps=S,n.version=Mv++)}function l(h,c){let f=0,u=0,d=0,g=0,m=0,p=0,x=c.matrixWorldInverse;for(let b=0,w=h.length;b<w;b++){let v=h[b];if(v.isSunLight){let y=n.sun[f];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(v.isSpotLight){let y=n.spot[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),g++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:n}}function yp(i){let t=new Sv(i),e=[],n=[],s=[];function r(f){c.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function h(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Tv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new yp(i),t.set(s,[a])):r>=o.length?(a=new yp(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Av=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`,Cv=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],Rv=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],bp=new ye,ca=new st,xu=new st;function Iv(i,t,e){let n=new Fs,s=new le,r=new le,o=new Ye,a=new wl,l=new Sl,h={},c=e.maxTextureSize,f={[zs]:Tn,[Tn]:zs,[Ti]:Ti},u=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Av,fragmentShader:Ev}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new wi;g.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Xe(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let x=this.type;this.render=function(M,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===fd&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ji),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let U=x!==this.type;U&&_.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(q=>q.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,q=M.length;W<q;W++){let k=M[W],D=k.shadow;if(D===void 0){ce("WebGLShadowMap:",k,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let B=D.getFrameExtents();s.multiply(B),r.copy(D.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/B.x),s.x=r.x*B.x,D.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/B.y),s.y=r.y*B.y,D.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=z,D.map===null||U===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===jr){if(k.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new vn(s.x,s.y,{format:Hs,type:qn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),D.map.texture.name=k.name+".shadowMap",D.map.depthTexture=new Oi(s.x,s.y,Xn),D.map.depthTexture.name=k.name+".shadowMapDepth",D.map.depthTexture.format=Xi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=$e,D.map.depthTexture.magFilter=$e}else k.isPointLight?(D.map=new ua(s.x),D.map.depthTexture=new Vo(s.x,ui)):(D.map=new vn(s.x,s.y),D.map.depthTexture=new Oi(s.x,s.y,ui)),D.map.depthTexture.name=k.name+".shadowMap",D.map.depthTexture.format=Xi,this.type===ar?(D.map.depthTexture.compareFunction=z?au:ou,D.map.depthTexture.minFilter=pn,D.map.depthTexture.magFilter=pn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=$e,D.map.depthTexture.magFilter=$e);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let $=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();k.isPointLight!==!0&&D.updateMatrices(k,S);let pt=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let bt=0;bt<$;bt++){let _t=D.getCamera(bt);if(k.isPointLight){let at=D.camera,Tt=D.matrix,At=k.distance||at.far;At!==at.far&&(at.far=At,at.updateProjectionMatrix()),ca.setFromMatrixPosition(k.matrixWorld),at.position.copy(ca),xu.copy(at.position),xu.add(Cv[bt]),at.up.copy(Rv[bt]),at.lookAt(xu),at.updateMatrixWorld(),Tt.makeTranslation(-ca.x,-ca.y,-ca.z),bp.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),D._frustum.setFromProjectionMatrix(bp,at.coordinateSystem,at.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,bt),i.clear();else{bt===0&&(i.setRenderTarget(D.map),i.clear());let at=D.getViewport(bt);o.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),H.viewport(o)}n=D.getFrustum(bt),v(_,S,_t,k,pt,this.type)}D.isPointLightShadow!==!0&&this.type===jr&&b(D,S),D.needsUpdate=!1}x=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,O)};function b(M,_){let S=t.update(m);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new vn(s.x,s.y,{format:Hs,type:qn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,m,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,S,d,m,null)}function w(M,_,S,I){let R=null,O=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)R=O;else if(R=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let H=R.uuid,U=_.uuid,W=h[H];W===void 0&&(W={},h[H]=W);let q=W[U];q===void 0&&(q=R.clone(),W[U]=q,_.addEventListener("dispose",y)),R=q}if(R.visible=_.visible,R.wireframe=_.wireframe,I===jr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:f[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=i.properties.get(R);H.light=S}return R}function v(M,_,S,I,R,O){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===jr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let W=t.update(M),q=M.material;if(Array.isArray(q)){let k=W.groups;for(let D=0,B=k.length;D<B;D++){let z=k[D],$=q[z.materialIndex];if($&&$.visible){let pt=w(M,$,I,O);M.onBeforeShadow(i,M,_,S,W,pt,z),i.renderBufferDirect(S,null,W,pt,M,z),M.onAfterShadow(i,M,_,S,W,pt,z)}}}else if(q.visible){let k=w(M,q,I,O);M.onBeforeShadow(i,M,_,S,W,k,null),i.renderBufferDirect(S,null,W,k,M,null),M.onAfterShadow(i,M,_,S,W,k,null)}}let U=M.children;for(let W=0,q=U.length;W<q;W++)v(U[W],_,S,I,R,O)}function y(M){M.target.removeEventListener("dispose",y);for(let S in h){let I=h[S],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Pv(i,t){function e(){let F=!1,ot=new Ye,mt=null,St=new Ye(0,0,0,0);return{setMask:function(Lt){mt!==Lt&&!F&&(i.colorMask(Lt,Lt,Lt,Lt),mt=Lt)},setLocked:function(Lt){F=Lt},setClear:function(Lt,Dt,Qt,vt,ne){ne===!0&&(Lt*=vt,Dt*=vt,Qt*=vt),ot.set(Lt,Dt,Qt,vt),St.equals(ot)===!1&&(i.clearColor(Lt,Dt,Qt,vt),St.copy(ot))},reset:function(){F=!1,mt=null,St.set(-1,0,0,0)}}}function n(){let F=!1,ot=!1,mt=null,St=null,Lt=null;return{setReversed:function(Dt){if(ot!==Dt){let Qt=t.get("EXT_clip_control");Dt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),ot=Dt;let vt=Lt;Lt=null,this.setClear(vt)}},getReversed:function(){return ot},setTest:function(Dt){Dt?xt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(Dt){mt!==Dt&&!F&&(i.depthMask(Dt),mt=Dt)},setFunc:function(Dt){if(ot&&(Dt=Xd[Dt]),St!==Dt){switch(Dt){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case dl:i.depthFunc(i.GREATER);break;case pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=Dt}},setLocked:function(Dt){F=Dt},setClear:function(Dt){Lt!==Dt&&(Lt=Dt,ot&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){F=!1,mt=null,St=null,Lt=null,ot=!1}}}function s(){let F=!1,ot=null,mt=null,St=null,Lt=null,Dt=null,Qt=null,vt=null,ne=null;return{setTest:function($t){F||($t?xt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function($t){ot!==$t&&!F&&(i.stencilMask($t),ot=$t)},setFunc:function($t,Ot,pe){(mt!==$t||St!==Ot||Lt!==pe)&&(i.stencilFunc($t,Ot,pe),mt=$t,St=Ot,Lt=pe)},setOp:function($t,Ot,pe){(Dt!==$t||Qt!==Ot||vt!==pe)&&(i.stencilOp($t,Ot,pe),Dt=$t,Qt=Ot,vt=pe)},setLocked:function($t){F=$t},setClear:function($t){ne!==$t&&(i.clearStencil($t),ne=$t)},reset:function(){F=!1,ot=null,mt=null,St=null,Lt=null,Dt=null,Qt=null,vt=null,ne=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,c={},f={},u={},d=new WeakMap,g=[],m=null,p=!1,x=null,b=null,w=null,v=null,y=null,M=null,_=null,S=new ee(0,0,0),I=0,R=!1,O=null,H=null,U=null,W=null,q=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,B=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),D=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),D=B>=2);let $=null,pt={},bt=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),at=new Ye().fromArray(bt),Tt=new Ye().fromArray(_t);function At(F,ot,mt,St){let Lt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(F,Dt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<mt;Qt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(ot+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Dt}let Et={};Et[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),xt(i.DEPTH_TEST),o.setFunc(kr),_e(!1),xe(zh),xt(i.CULL_FACE),Ae(ji);function xt(F){c[F]!==!0&&(i.enable(F),c[F]=!0)}function Ft(F){c[F]!==!1&&(i.disable(F),c[F]=!1)}function ae(F,ot){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ot&&u[i.READ_FRAMEBUFFER]===ot?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ot),u[i.DRAW_FRAMEBUFFER]=ot,u[i.READ_FRAMEBUFFER]=ot,!0):u[F]===ot?!1:(i.bindFramebuffer(F,ot),u[F]=ot,!0)}function zt(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function Kt(F,ot){let mt=g,St=!1;if(F){mt=d.get(ot),mt===void 0&&(mt=[],d.set(ot,mt));let Lt=F.textures;if(mt.length!==Lt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,Qt=Lt.length;Dt<Qt;Dt++)mt[Dt]=i.COLOR_ATTACHMENT0+Dt;mt.length=Lt.length,St=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,St=!0);St&&i.drawBuffers(mt)}function de(F){return m!==F?(i.useProgram(F),m=F,!0):!1}let qt={[lr]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};qt[gd]=i.MIN,qt[xd]=i.MAX;let Se={[_d]:i.ZERO,[vd]:i.ONE,[yd]:i.SRC_COLOR,[Hh]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[Md]:i.DST_ALPHA,[bd]:i.ONE_MINUS_SRC_COLOR,[Wh]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Ed]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(F,ot,mt,St,Lt,Dt,Qt,vt,ne,$t){if(F===ji){p===!0&&(Ft(i.BLEND),p=!1);return}if(p===!1&&(xt(i.BLEND),p=!0),F!==dd){if(F!==x||$t!==R){if((b!==lr||y!==lr)&&(i.blendEquation(i.FUNC_ADD),b=lr,y=lr),$t)switch(F){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFunc(i.ONE,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:oe("WebGLState: Invalid blending: ",F);break}else switch(F){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vh:oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gh:oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:oe("WebGLState: Invalid blending: ",F);break}w=null,v=null,M=null,_=null,S.set(0,0,0),I=0,x=F,R=$t}return}Lt=Lt||ot,Dt=Dt||mt,Qt=Qt||St,(ot!==b||Lt!==y)&&(i.blendEquationSeparate(qt[ot],qt[Lt]),b=ot,y=Lt),(mt!==w||St!==v||Dt!==M||Qt!==_)&&(i.blendFuncSeparate(Se[mt],Se[St],Se[Dt],Se[Qt]),w=mt,v=St,M=Dt,_=Qt),(vt.equals(S)===!1||ne!==I)&&(i.blendColor(vt.r,vt.g,vt.b,ne),S.copy(vt),I=ne),x=F,R=!1}function Pe(F,ot){F.side===Ti?Ft(i.CULL_FACE):xt(i.CULL_FACE);let mt=F.side===Tn;ot&&(mt=!mt),_e(mt),F.blending===Vs&&F.transparent===!1?Ae(ji):Ae(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let St=F.stencilWrite;a.setTest(St),St&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ne(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?xt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(F){O!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),O=F)}function xe(F){F!==hd?(xt(i.CULL_FACE),F!==H&&(F===zh?i.cullFace(i.BACK):F===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),H=F}function Le(F){F!==U&&(D&&i.lineWidth(F),U=F)}function Ne(F,ot,mt){F?(xt(i.POLYGON_OFFSET_FILL),(W!==ot||q!==mt)&&(W=ot,q=mt,o.getReversed()&&(ot=-ot,mt=-mt),i.polygonOffset(ot,mt))):Ft(i.POLYGON_OFFSET_FILL)}function Ue(F){F?xt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function en(F){F===void 0&&(F=i.TEXTURE0+k-1),$!==F&&(i.activeTexture(F),$=F)}function T(F,ot,mt){mt===void 0&&($===null?mt=i.TEXTURE0+k-1:mt=$);let St=pt[mt];St===void 0&&(St={type:void 0,texture:void 0},pt[mt]=St),(St.type!==F||St.texture!==ot)&&($!==mt&&(i.activeTexture(mt),$=mt),i.bindTexture(F,ot||Et[F]),St.type=F,St.texture=ot)}function G(){let F=pt[$];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function et(){try{i.compressedTexImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function V(){try{i.texSubImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function ht(){try{i.texSubImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function ut(){try{i.compressedTexSubImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function E(){try{i.texStorage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function A(){try{i.texStorage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function N(){try{i.texImage2D(...arguments)}catch(F){oe("WebGLState:",F)}}function Q(){try{i.texImage3D(...arguments)}catch(F){oe("WebGLState:",F)}}function K(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function rt(F,ot){f[F]!==ot&&(i.pixelStorei(F,ot),f[F]=ot)}function ft(F){at.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),at.copy(F))}function it(F){Tt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Tt.copy(F))}function nt(F,ot){let mt=h.get(ot);mt===void 0&&(mt=new WeakMap,h.set(ot,mt));let St=mt.get(F);St===void 0&&(St=i.getUniformBlockIndex(ot,F.name),i.uniformBlockBinding(ot,St,St),mt.set(F,St))}function gt(F,ot,mt){let Lt=h.get(ot).get(F);l[Lt]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Lt,mt),l[Lt]=mt)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},f={},$=null,pt={},u={},l={},d=new WeakMap,g=[],m=null,p=!1,x=null,b=null,w=null,v=null,y=null,M=null,_=null,S=new ee(0,0,0),I=0,R=!1,O=null,H=null,U=null,W=null,q=null,at.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:xt,disable:Ft,bindFramebuffer:ae,getBoundFramebuffer:zt,drawBuffers:Kt,useProgram:de,setBlending:Ae,setMaterial:Pe,setFlipSided:_e,setCullFace:xe,setLineWidth:Le,setPolygonOffset:Ne,setScissorTest:Ue,activeTexture:en,bindTexture:T,unbindTexture:G,compressedTexImage2D:et,compressedTexImage3D:j,texImage2D:N,texImage3D:Q,pixelStorei:rt,getParameter:K,updateUBOMapping:nt,uniformBlockBinding:gt,texStorage2D:E,texStorage3D:A,texSubImage2D:V,texSubImage3D:ht,compressedTexSubImage2D:ct,compressedTexSubImage3D:ut,scissor:ft,viewport:it,reset:Pt}}function Lv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new le,c=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,m=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(E,A){return p?new OffscreenCanvas(E,A):Vr("canvas")}function b(E,A,N){let Q=1,K=ut(E);if((K.width>N||K.height>N)&&(Q=N/Math.max(K.width,K.height)),Q<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(Q*K.width),ft=Math.floor(Q*K.height);u===void 0&&(u=x(rt,ft));let it=A?x(rt,ft):u;return it.width=rt,it.height=ft,it.getContext("2d").drawImage(E,0,0,rt,ft),ce("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+rt+"x"+ft+")."),it}else return"data"in E&&ce("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function w(E){return E.type===Xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function v(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,A,N,Q,K,rt=!1){if(E!==null){if(i[E]!==void 0)return i[E];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ft;Q&&(ft=t.get("EXT_texture_norm16"),ft||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=A;if(A===i.RED&&(N===i.FLOAT&&(it=i.R32F),N===i.HALF_FLOAT&&(it=i.R16F),N===i.UNSIGNED_BYTE&&(it=i.R8),N===i.UNSIGNED_SHORT&&ft&&(it=ft.R16_EXT),N===i.SHORT&&ft&&(it=ft.R16_SNORM_EXT)),A===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(it=i.R8UI),N===i.UNSIGNED_SHORT&&(it=i.R16UI),N===i.UNSIGNED_INT&&(it=i.R32UI),N===i.BYTE&&(it=i.R8I),N===i.SHORT&&(it=i.R16I),N===i.INT&&(it=i.R32I)),A===i.RG&&(N===i.FLOAT&&(it=i.RG32F),N===i.HALF_FLOAT&&(it=i.RG16F),N===i.UNSIGNED_BYTE&&(it=i.RG8),N===i.UNSIGNED_SHORT&&ft&&(it=ft.RG16_EXT),N===i.SHORT&&ft&&(it=ft.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(it=i.RG8UI),N===i.UNSIGNED_SHORT&&(it=i.RG16UI),N===i.UNSIGNED_INT&&(it=i.RG32UI),N===i.BYTE&&(it=i.RG8I),N===i.SHORT&&(it=i.RG16I),N===i.INT&&(it=i.RG32I)),A===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(it=i.RGB8UI),N===i.UNSIGNED_SHORT&&(it=i.RGB16UI),N===i.UNSIGNED_INT&&(it=i.RGB32UI),N===i.BYTE&&(it=i.RGB8I),N===i.SHORT&&(it=i.RGB16I),N===i.INT&&(it=i.RGB32I)),A===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),N===i.UNSIGNED_INT&&(it=i.RGBA32UI),N===i.BYTE&&(it=i.RGBA8I),N===i.SHORT&&(it=i.RGBA16I),N===i.INT&&(it=i.RGBA32I)),A===i.RGB&&(N===i.UNSIGNED_SHORT&&ft&&(it=ft.RGB16_EXT),N===i.SHORT&&ft&&(it=ft.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),A===i.RGBA){let nt=rt?Io:Ce.getTransfer(K);N===i.FLOAT&&(it=i.RGBA32F),N===i.HALF_FLOAT&&(it=i.RGBA16F),N===i.UNSIGNED_BYTE&&(it=nt===Be?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&ft&&(it=ft.RGBA16_EXT),N===i.SHORT&&ft&&(it=ft.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(E,A){let N;return E?A===null||A===ui||A===ur?N=i.DEPTH24_STENCIL8:A===Xn?N=i.DEPTH32F_STENCIL8:A===Qr&&(N=i.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ui||A===ur?N=i.DEPTH_COMPONENT24:A===Xn?N=i.DEPTH_COMPONENT32F:A===Qr&&(N=i.DEPTH_COMPONENT16),N}function S(E,A){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==$e&&E.minFilter!==pn?Math.log2(Math.max(A.width,A.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?A.mipmaps.length:1}function I(E){let A=new WeakRef(E);n.get(E).__ref=A,g.add(A),m.register(E,A,A)}function R(E){let A=n.get(E).__ref;A!==void 0&&(g.delete(A),m.unregister(A))}function O(E){U(E.target)}function H(E){W(E.target)}function U(E){E.removeEventListener("dispose",O),R(E),k(E),E.isVideoTexture&&c.delete(E),E.isHTMLTexture&&f.delete(E)}function W(E){E.removeEventListener("dispose",H),R(E),B(E)}function q(){for(let E of g){let A=E.deref();A!==void 0&&(A.isRenderTarget===!0?W(A):U(A))}g.clear(),f.clear()}function k(E){let A=n.get(E);if(A.__webglInit===void 0)return;let N=E.source,Q=d.get(N);if(Q){let K=Q[A.__cacheKey];K.usedTimes--,K.usedTimes===0&&D(E),Object.keys(Q).length===0&&d.delete(N)}n.remove(E)}function D(E){let A=n.get(E);i.deleteTexture(A.__webglTexture);let N=E.source,Q=d.get(N);delete Q[A.__cacheKey],o.memory.textures--}function B(E){let A=n.get(E);A.__depthDisposeCallback&&A.__depthDisposeCallback();let N=E.depthTexture;if(N&&N.renderTarget===E&&U(N),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(A.__webglFramebuffer[K]))for(let rt=0;rt<A.__webglFramebuffer[K].length;rt++)i.deleteFramebuffer(A.__webglFramebuffer[K][rt]);else i.deleteFramebuffer(A.__webglFramebuffer[K]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[K])}else{if(Array.isArray(A.__webglFramebuffer))for(let K=0;K<A.__webglFramebuffer.length;K++)i.deleteFramebuffer(A.__webglFramebuffer[K]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let K=0;K<A.__webglColorRenderbuffer.length;K++)A.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[K]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Q=E.textures;for(let K=0,rt=Q.length;K<rt;K++){let ft=n.get(Q[K]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),o.memory.textures--),n.remove(Q[K])}n.remove(E)}let z=0;function $(){z=0}function pt(){return z}function bt(E){z=E}function _t(){let E=z;return E>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,E}function at(E){let A=[];return A.push(E.wrapS),A.push(E.wrapT),A.push(E.wrapR||0),A.push(E.magFilter),A.push(E.minFilter),A.push(E.anisotropy),A.push(E.internalFormat),A.push(E.format),A.push(E.type),A.push(E.generateMipmaps),A.push(E.mipmapsAutoUpdate),A.push(E.premultiplyAlpha),A.push(E.flipY),A.push(E.unpackAlignment),A.push(E.colorSpace),A.join()}function Tt(E,A){let N=n.get(E);if(E.isVideoTexture&&ht(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let Q=E.image;if(Q===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(N,E,A);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+A)}function At(E,A){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){Ae(N,E,A);return}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+A)}function Et(E,A){let N=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){Ae(N,E,A);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+A)}function xt(E,A){let N=n.get(E);if(E.version>0&&N.__version!==E.version){Pe(N,E,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+A)}let Ft={[Br]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[ml]:i.MIRRORED_REPEAT},ae={[$e]:i.NEAREST,[Ol]:i.NEAREST_MIPMAP_NEAREST,[Qh]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[Dd]:i.LINEAR_MIPMAP_NEAREST,[hr]:i.LINEAR_MIPMAP_LINEAR},zt={[Od]:i.NEVER,[lu]:i.ALWAYS,[kd]:i.LESS,[ou]:i.LEQUAL,[Bd]:i.EQUAL,[au]:i.GEQUAL,[zd]:i.GREATER,[Vd]:i.NOTEQUAL};function Kt(E,A){let N=A.magFilter,Q=A.minFilter;if(A.type===Xn&&A.format!==Xi&&A.format!==ts&&t.has("OES_texture_float_linear")===!1&&((N!==$e||Q!==$e&&Q!==Ol)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=$e,Q=Q!==$e&&Q!==pn&&A.mipmaps.length>0?Ol:$e),i.texParameteri(E,i.TEXTURE_WRAP_S,Ft[A.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Ft[A.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Ft[A.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,ae[N]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,ae[Q]),A.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,zt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$e||A.minFilter!==Qh&&A.minFilter!==hr||A.type===Xn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function de(E,A){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,A.addEventListener("dispose",O),I(A));let Q=A.source,K=d.get(Q);K===void 0&&(K={},d.set(Q,K));let rt=at(A);if(rt!==E.__cacheKey){K[rt]===void 0&&(K[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),K[rt].usedTimes++;let ft=K[E.__cacheKey];ft!==void 0&&(K[E.__cacheKey].usedTimes--,ft.usedTimes===0&&D(A)),E.__cacheKey=rt,E.__webglTexture=K[rt].texture}return N}function qt(E,A,N){return Math.floor(Math.floor(E/N)/A)}function Se(E,A,N,Q){let rt=E.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,N,Q,A.data);else{rt.sort((Pt,F)=>Pt.start-F.start);let ft=0;for(let Pt=1;Pt<rt.length;Pt++){let F=rt[ft],ot=rt[Pt],mt=F.start+F.count,St=qt(ot.start,A.width,4),Lt=qt(F.start,A.width,4);ot.start<=mt+1&&St===Lt&&qt(ot.start+ot.count-1,A.width,4)===St?F.count=Math.max(F.count,ot.start+ot.count-F.start):(++ft,rt[ft]=ot)}rt.length=ft+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Pt=0,F=rt.length;Pt<F;Pt++){let ot=rt[Pt],mt=Math.floor(ot.start/4),St=Math.ceil(ot.count/4),Lt=mt%A.width,Dt=Math.floor(mt/A.width),Qt=St,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Dt,Qt,vt,N,Q,A.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Ae(E,A,N){let Q=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Q=i.TEXTURE_3D);let K=de(E,A),rt=A.source;e.bindTexture(Q,E.__webglTexture,i.TEXTURE0+N);let ft=n.get(rt);if(rt.version!==ft.__version||K===!0){if(e.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let vt=Ce.getPrimaries(Ce.workingColorSpace),ne=A.colorSpace===ys?null:Ce.getPrimaries(A.colorSpace),$t=A.colorSpace===ys||vt===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let nt=b(A.image,!1,s.maxTextureSize);nt=ct(A,nt);let gt=r.convert(A.format,A.colorSpace),Pt=r.convert(A.type),F=M(A.internalFormat,gt,Pt,A.normalized,A.colorSpace,A.isVideoTexture);Kt(Q,A);let ot,mt=A.mipmaps,St=A.isVideoTexture!==!0,Lt=ft.__version===void 0||K===!0,Dt=rt.dataReady,Qt=S(A,nt);if(A.isDepthTexture)F=_(A.format===ts,A.type),Lt&&(St?e.texStorage2D(i.TEXTURE_2D,1,F,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,F,nt.width,nt.height,0,gt,Pt,null));else if(A.isDataTexture)if(mt.length>0){St&&Lt&&e.texStorage2D(i.TEXTURE_2D,Qt,F,mt[0].width,mt[0].height);for(let vt=0,ne=mt.length;vt<ne;vt++)ot=mt[vt],St?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ot.width,ot.height,gt,Pt,ot.data):e.texImage2D(i.TEXTURE_2D,vt,F,ot.width,ot.height,0,gt,Pt,ot.data);A.generateMipmaps=!1}else St?(Lt&&e.texStorage2D(i.TEXTURE_2D,Qt,F,nt.width,nt.height),Dt&&Se(A,nt,gt,Pt)):e.texImage2D(i.TEXTURE_2D,0,F,nt.width,nt.height,0,gt,Pt,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){St&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,F,mt[0].width,mt[0].height,nt.depth);for(let vt=0,ne=mt.length;vt<ne;vt++)if(ot=mt[vt],A.format!==ki)if(gt!==null)if(St){if(Dt)if(A.layerUpdates.size>0){let $t=mu(ot.width,ot.height,A.format,A.type);for(let Ot of A.layerUpdates){let pe=ot.data.subarray(Ot*$t/ot.data.BYTES_PER_ELEMENT,(Ot+1)*$t/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Ot,ot.width,ot.height,1,gt,pe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,ot.width,ot.height,nt.depth,gt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,F,ot.width,ot.height,nt.depth,0,ot.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,ot.width,ot.height,nt.depth,gt,Pt,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,F,ot.width,ot.height,nt.depth,0,gt,Pt,ot.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{St&&Lt&&e.texStorage2D(i.TEXTURE_2D,Qt,F,mt[0].width,mt[0].height);for(let vt=0,ne=mt.length;vt<ne;vt++)ot=mt[vt],A.format!==ki?gt!==null?St?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,ot.width,ot.height,gt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,F,ot.width,ot.height,0,ot.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ot.width,ot.height,gt,Pt,ot.data):e.texImage2D(i.TEXTURE_2D,vt,F,ot.width,ot.height,0,gt,Pt,ot.data)}else if(A.isDataArrayTexture)if(St){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Qt,F,nt.width,nt.height,nt.depth),Dt)if(A.layerUpdates.size>0){let vt=mu(nt.width,nt.height,A.format,A.type);for(let ne of A.layerUpdates){let $t=nt.data.subarray(ne*vt/nt.data.BYTES_PER_ELEMENT,(ne+1)*vt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ne,nt.width,nt.height,1,gt,Pt,$t)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,gt,Pt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,F,nt.width,nt.height,nt.depth,0,gt,Pt,nt.data);else if(A.isData3DTexture)St?(Lt&&e.texStorage3D(i.TEXTURE_3D,Qt,F,nt.width,nt.height,nt.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,gt,Pt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,F,nt.width,nt.height,nt.depth,0,gt,Pt,nt.data);else if(A.isFramebufferTexture){if(Lt)if(St)e.texStorage2D(i.TEXTURE_2D,Qt,F,nt.width,nt.height);else{let vt=nt.width,ne=nt.height;for(let $t=0;$t<Qt;$t++)e.texImage2D(i.TEXTURE_2D,$t,F,vt,ne,0,gt,Pt,null),vt>>=1,ne>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let vt=i.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==vt){vt.appendChild(nt),f.add(A),vt.onpaint=pe=>{let He=pe.changedElements;for(let Ze of f)He.includes(Ze.image)&&(Ze.needsUpdate=!0)},vt.requestPaint();return}let ne;try{ne=vt.getElementImageDefaultSize(nt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;vt.requestPaint();return}let $t=Math.ceil(ne.width),Ot=Math.ceil(ne.height);if($t===0||Ot===0)return;(Lt||E.__width!==$t||E.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$t,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=$t,E.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:$t,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(St&&Lt){let vt=ut(mt[0]);e.texStorage2D(i.TEXTURE_2D,Qt,F,vt.width,vt.height)}for(let vt=0,ne=mt.length;vt<ne;vt++)ot=mt[vt],St?Dt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,gt,Pt,ot):e.texImage2D(i.TEXTURE_2D,vt,F,gt,Pt,ot);A.generateMipmaps=!1}else if(St){if(Lt){let vt=ut(nt);e.texStorage2D(i.TEXTURE_2D,Qt,F,vt.width,vt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,Pt,nt)}else e.texImage2D(i.TEXTURE_2D,0,F,gt,Pt,nt);w(A)&&A.mipmapsAutoUpdate===!0&&v(Q),ft.__version=rt.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function Pe(E,A,N){if(A.image.length!==6)return;let Q=de(E,A),K=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+N);let rt=n.get(K);if(K.version!==rt.__version||Q===!0){e.activeTexture(i.TEXTURE0+N);let ft=Ce.getPrimaries(Ce.workingColorSpace),it=A.colorSpace===ys?null:Ce.getPrimaries(A.colorSpace),nt=A.colorSpace===ys||ft===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let gt=A.isCompressedTexture||A.image[0].isCompressedTexture,Pt=A.image[0]&&A.image[0].isDataTexture,F=[];for(let Ot=0;Ot<6;Ot++)!gt&&!Pt?F[Ot]=b(A.image[Ot],!0,s.maxCubemapSize):F[Ot]=Pt?A.image[Ot].image:A.image[Ot],F[Ot]=ct(A,F[Ot]);let ot=F[0],mt=r.convert(A.format,A.colorSpace),St=r.convert(A.type),Lt=M(A.internalFormat,mt,St,A.normalized,A.colorSpace),Dt=A.isVideoTexture!==!0,Qt=rt.__version===void 0||Q===!0,vt=K.dataReady,ne=S(A,ot);Kt(i.TEXTURE_CUBE_MAP,A);let $t;if(A.isDepthTexture){if(Lt=_(A.format===ts,A.type),Qt)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,ot.width,ot.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Lt,ot.width,ot.height,0,mt,St,null)}else if(gt){Dt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Lt,ot.width,ot.height);for(let Ot=0;Ot<6;Ot++){$t=F[Ot].mipmaps;for(let pe=0;pe<$t.length;pe++){let He=$t[pe];A.format!==ki?mt!==null?Dt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe,0,0,He.width,He.height,mt,He.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe,Lt,He.width,He.height,0,He.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe,0,0,He.width,He.height,mt,St,He.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe,Lt,He.width,He.height,0,mt,St,He.data)}}}else{if($t=A.mipmaps,Dt&&Qt){$t.length>0&&ne++;let Ot=ut(F[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ne,Lt,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Pt){Dt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,F[Ot].width,F[Ot].height,mt,St,F[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Lt,F[Ot].width,F[Ot].height,0,mt,St,F[Ot].data);for(let pe=0;pe<$t.length;pe++){let Ze=$t[pe].image[Ot].image;Dt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe+1,0,0,Ze.width,Ze.height,mt,St,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe+1,Lt,Ze.width,Ze.height,0,mt,St,Ze.data)}}else{Dt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,mt,St,F[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,Lt,mt,St,F[Ot]);for(let pe=0;pe<$t.length;pe++){let He=$t[pe];Dt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe+1,0,0,mt,St,He.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,pe+1,Lt,mt,St,He.image[Ot])}}}w(A)&&A.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),rt.__version=K.version,A.onUpdate&&A.onUpdate(A)}E.__version=A.version}function _e(E,A,N,Q,K,rt){let ft=r.convert(N.format,N.colorSpace),it=r.convert(N.type),nt=M(N.internalFormat,ft,it,N.normalized,N.colorSpace),gt=n.get(A),Pt=n.get(N);if(Pt.__renderTarget=A,!gt.__hasExternalTextures){let F=Math.max(1,A.width>>rt),ot=Math.max(1,A.height>>rt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,rt,nt,F,ot,A.depth,0,ft,it,null):e.texImage2D(K,rt,nt,F,ot,0,ft,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),V(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,K,Pt.__webglTexture,0,j(A)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,K,Pt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(E,A,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),A.depthBuffer){let Q=A.depthTexture,K=Q&&Q.isDepthTexture?Q.type:null,rt=_(A.stencilBuffer,K),ft=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;V(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(A),rt,A.width,A.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(A),rt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,rt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,E)}else{let Q=A.textures;for(let K=0;K<Q.length;K++){let rt=Q[K],ft=r.convert(rt.format,rt.colorSpace),it=r.convert(rt.type),nt=M(rt.internalFormat,ft,it,rt.normalized,rt.colorSpace);V(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j(A),nt,A.width,A.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,j(A),nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,nt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(E,A,N){let Q=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(A.depthTexture);K.__renderTarget=A;let rt=Q?A.depthTexture.image[0]:A.depthTexture.image;(!K.__webglTexture||rt.width!==A.width||rt.height!==A.height)&&(rt.width=A.width,rt.height=A.height,A.depthTexture.needsUpdate=!0),Q?xt(A.depthTexture,0):Tt(A.depthTexture,0);let ft=K.__webglTexture,it=j(A),nt=Q?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,gt=A.depthTexture.format===ts?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Xi)V(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,nt,ft,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,nt,ft,0);else if(A.depthTexture.format===ts)V(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,nt,ft,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,gt,nt,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(E){let A=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==E.depthTexture){let Q=E.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Q){let K=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Q.removeEventListener("dispose",K)};Q.addEventListener("dispose",K),A.__depthDisposeCallback=K}A.__boundDepthTexture=Q}if(E.depthTexture&&!A.__autoAllocateDepthBuffer)if(N)for(let Q=0;Q<6;Q++)Le(A.__webglFramebuffer[Q],E,Q);else E.texture.mipmaps.length>0?Le(A.__webglFramebuffer[0],E,0):Le(A.__webglFramebuffer,E,0);else if(N){A.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Q]),A.__webglDepthbuffer[Q]===void 0)A.__webglDepthbuffer[Q]=i.createRenderbuffer(),xe(A.__webglDepthbuffer[Q],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),xe(A.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(E,A,N){let Q=n.get(E);A!==void 0&&_e(Q.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ne(E)}function en(E){let A=E.texture,N=n.get(E),Q=n.get(A);E.addEventListener("dispose",H),I(E);let K=E.textures,rt=E.isWebGLCubeRenderTarget===!0,ft=K.length>1;if(ft||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=A.version,o.memory.textures++),rt){N.__webglFramebuffer=[];for(let it=0;it<6;it++)if(A.mipmaps.length>0){N.__webglFramebuffer[it]=[];for(let nt=0;nt<A.mipmaps.length;nt++)N.__webglFramebuffer[it][nt]=i.createFramebuffer()}else N.__webglFramebuffer[it]=i.createFramebuffer()}else{if(A.mipmaps.length>0){N.__webglFramebuffer=[];for(let it=0;it<A.mipmaps.length;it++)N.__webglFramebuffer[it]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ft)for(let it=0,nt=K.length;it<nt;it++){let gt=n.get(K[it]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&V(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let it=0;it<K.length;it++){let nt=K[it];N.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[it]);let gt=r.convert(nt.format,nt.colorSpace),Pt=r.convert(nt.type),F=M(nt.internalFormat,gt,Pt,nt.normalized,nt.colorSpace,E.isXRRenderTarget===!0),ot=j(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,F,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,N.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),xe(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,A);for(let it=0;it<6;it++)if(A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)_e(N.__webglFramebuffer[it][nt],E,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else _e(N.__webglFramebuffer[it],E,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);w(A)?v(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let it=0,nt=K.length;it<nt;it++){let gt=K[it],Pt=n.get(gt),F=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,Pt.__webglTexture),Kt(F,gt),_e(N.__webglFramebuffer,E,gt,i.COLOR_ATTACHMENT0+it,F,0),w(gt)&&v(F)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(it=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,Q.__webglTexture),Kt(it,A),A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)_e(N.__webglFramebuffer[nt],E,A,i.COLOR_ATTACHMENT0,it,nt);else _e(N.__webglFramebuffer,E,A,i.COLOR_ATTACHMENT0,it,0);w(A)?v(it):A.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Ne(E)}function T(E){let A=E.textures;for(let N=0,Q=A.length;N<Q;N++){let K=A[N];if(w(K)&&K.mipmapsAutoUpdate===!0){let rt=y(E),ft=n.get(K).__webglTexture;e.bindTexture(rt,ft),v(rt),e.unbindTexture()}}}let G=[];function et(E){if(E.samples>0){if(V(E)===!1){let A=E.textures,N=E.width,Q=E.height,K=i.COLOR_BUFFER_BIT,rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=n.get(E),it=A.length>1;if(it)for(let gt=0;gt<A.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let gt=0;gt<A.length;gt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let Pt=n.get(A[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,N,Q,0,0,N,Q,K,i.NEAREST),l===!0&&(G.length=0,G.push(i.COLOR_ATTACHMENT0+gt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&G.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let gt=0;gt<A.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ft.__webglColorRenderbuffer[gt]);let Pt=n.get(A[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let A=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function j(E){return Math.min(s.maxSamples,E.samples)}function V(E){let A=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ht(E){let A=o.render.frame;c.get(E)!==A&&(c.set(E,A),E.update())}function ct(E,A){let N=E.colorSpace,Q=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==Ro&&N!==ys&&(Ce.getTransfer(N)===Be?(Q!==ki||K!==ei)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):oe("WebGLTextures: Unsupported texture color space:",N)),A}function ut(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=_t,this.resetTextureUnits=$,this.getTextureUnits=pt,this.setTextureUnits=bt,this.setTexture2D=Tt,this.setTexture2DArray=At,this.setTexture3D=Et,this.setTextureCube=xt,this.rebindTextures=Ue,this.setupRenderTarget=en,this.updateRenderTargetMipmap=T,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=V,this.dispose=q}function Dv(i,t){function e(n,s=ys){let r,o=Ce.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===tu)return i.BYTE;if(n===eu)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===Xn)return i.FLOAT;if(n===qn)return i.HALF_FLOAT;if(n===su)return i.ALPHA;if(n===ru)return i.RGB;if(n===ki)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===ts)return i.DEPTH_STENCIL;if(n===Vl)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===Hs)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Wl)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$l||n===Xl||n===ql||n===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zl||n===Jl||n===Kl||n===jl||n===Ql||n===oa||n===tc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zl||n===Jl)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kl)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===jl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oa)return r.COMPRESSED_RG11_EAC;if(n===tc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ec)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ic)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ac)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mc||n===gc||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mc)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===vc||n===aa||n===yc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===_c)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`,Tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ti({vertexShader:Nv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Au=class extends qi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,g=null,m=typeof XRWebGLBinding<"u",p=new Tu,x={},b=e.getContextAttributes(),w=null,v=null,y=[],M=[],_=new le,S=null,I=null,R=new $n;R.viewport=new Ye;let O=new $n;O.viewport=new Ye;let H=[R,O],U=new Fl,W=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let Tt=y[at];return Tt===void 0&&(Tt=new $r,y[at]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(at){let Tt=y[at];return Tt===void 0&&(Tt=new $r,y[at]=Tt),Tt.getGripSpace()},this.getHand=function(at){let Tt=y[at];return Tt===void 0&&(Tt=new $r,y[at]=Tt),Tt.getHandSpace()};function k(at){let Tt=M.indexOf(at.inputSource);if(Tt===-1)return;let At=y[Tt];At!==void 0&&(At.update(at.inputSource,at.frame,h||o),At.dispatchEvent({type:at.type,data:at.inputSource}))}function D(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",B);for(let at=0;at<y.length;at++){let Tt=M[at];Tt!==null&&(M[at]=null,y[at].disconnect(Tt))}W=null,q=null,p.reset();for(let at in x)delete x[at];if(t.setRenderTarget(w),d=null,u=null,f=null,s=null,v=null,_t.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(_.width,_.height,!1),I!==null){let at=I.camera;at.fov=I.fov,at.zoom=I.zoom,at.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){a=at,n.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(at){h=at},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&m&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",D),s.addEventListener("inputsourceschange",B),b.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(_),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Et=null,xt=null;b.depth&&(xt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=b.stencil?ts:Xi,Et=b.stencil?ur:ui);let Ft={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new vn(u.textureWidth,u.textureHeight,{format:ki,type:ei,depthTexture:new Oi(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let At={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new vn(d.framebufferWidth,d.framebufferHeight,{format:ki,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),_t.setContext(s),_t.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function B(at){for(let Tt=0;Tt<at.removed.length;Tt++){let At=at.removed[Tt],Et=M.indexOf(At);Et>=0&&(M[Et]=null,y[Et].disconnect(At))}for(let Tt=0;Tt<at.added.length;Tt++){let At=at.added[Tt],Et=M.indexOf(At);if(Et===-1){for(let Ft=0;Ft<y.length;Ft++)if(Ft>=M.length){M.push(At),Et=Ft;break}else if(M[Ft]===null){M[Ft]=At,Et=Ft;break}if(Et===-1)break}let xt=y[Et];xt&&xt.connect(At)}}function z(at,Tt){Tt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(Tt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let Tt=at.near,At=at.far;p.texture!==null&&(p.depthNear>0&&(Tt=p.depthNear),p.depthFar>0&&(At=p.depthFar)),U.near=O.near=R.near=Tt,U.far=O.far=R.far=At,(W!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),W=U.near,q=U.far),U.layers.mask=at.layers.mask|6,R.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let Et=at.parent,xt=U.cameras;z(U,Et);for(let Ft=0;Ft<xt.length;Ft++)z(xt[Ft],Et);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&at.isPerspectiveCamera&&(I={camera:at,fov:at.fov,zoom:at.zoom}),$(at,U,Et)};function $(at,Tt,At){At===null?at.matrix.copy(Tt.matrixWorld):(at.matrix.copy(At.matrixWorld),at.matrix.invert(),at.matrix.multiply(Tt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(Tt.projectionMatrix),at.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=xl*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=at)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(at){return x[at]};let pt=null;function bt(at,Tt){if(c=Tt.getViewerPose(h||o),g=Tt,c!==null){let At=c.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Et=!1;At.length!==U.cameras.length&&(U.cameras.length=0,Et=!0);for(let zt=0;zt<At.length;zt++){let Kt=At[zt],de=null;if(d!==null)de=d.getViewport(Kt);else{let Se=f.getViewSubImage(u,Kt);de=Se.viewport,zt===0&&(t.setRenderTargetTextures(v,Se.colorTexture,Se.depthStencilTexture),t.setRenderTarget(v))}let qt=H[zt];qt===void 0&&(qt=new $n,qt.layers.enable(zt),qt.viewport=new Ye,H[zt]=qt),qt.matrix.fromArray(Kt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Kt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(de.x,de.y,de.width,de.height),zt===0&&(U.matrix.copy(qt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Et===!0&&U.cameras.push(qt)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){f=n.getBinding();let zt=f.getDepthInformation(At[0]);zt&&zt.isValid&&zt.texture&&p.init(zt,s.renderState)}if(xt&&xt.includes("camera-access")&&m){t.state.unbindTexture(),f=n.getBinding();for(let zt=0;zt<At.length;zt++){let Kt=At[zt].camera;if(Kt){let de=x[Kt];de||(de=new Go,x[Kt]=de);let qt=f.getCameraImage(Kt);de.sourceTexture=qt}}}}for(let At=0;At<y.length;At++){let Et=M[At],xt=y[At];Et!==null&&xt!==void 0&&xt.update(Et,Tt,h||o)}pt&&pt(at,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),g=null}let _t=new Mp;_t.setAnimationLoop(bt),this.setAnimationLoop=function(at){pt=at},this.dispose=function(){}}},Fv=new ye,Lp=new fe;Lp.set(-1,0,0,0,1,0,0,0,1);function Ov(i,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function n(p,x){x.color.getRGB(p.fogColor.value,fu(i)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,b,w,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),f(p,x)):x.isMeshPhongMaterial?(r(p,x),c(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),u(p,x),x.isMeshPhysicalMaterial&&d(p,x,v)):x.isMeshMatcapMaterial?(r(p,x),g(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),m(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,b,w):x.isSpriteMaterial?h(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===Tn&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===Tn&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let b=t.get(x),w=b.envMap,v=b.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Lp),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,b,w){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*b,p.scale.value=w*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function f(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function u(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function d(p,x,b){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Tn&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,x){x.matcap&&(p.matcap.value=x.matcap)}function m(p,x){let b=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kv(i,t,e,n){let s={},r={};function o(b,w){let v=w.program;n.uniformBlockBinding(b,v,s[b.id])}function a(b,w){let v=s[b.id];v===void 0&&(g(b),v=l(b),s[b.id]=v,b.addEventListener("dispose",p));let y=w.program;n.updateUBOMapping(b,y);let M=t.render.frame;r[b.id]!==M&&(h(b),r[b.id]=M)}function l(b){let w=i.createBuffer(),v=b.__size,y=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,y),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function h(b){let w=s[b.id],v=b.uniforms,y=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,_=v.length;M<_;M++){let S=v[M];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)c(S[I],M,I,y);else c(S,M,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(b,w,v,y){if(u(b,w,v,y)===!0){let M=b.__offset,_=b.value;if(Array.isArray(_)){let S=0;for(let I=0;I<_.length;I++){let R=_[I],O=m(R,!0);f(R,b.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,b.__data)}}function f(b,w,v){typeof b=="number"||typeof b=="boolean"?w[v]=b:b.isMatrix3?(w[v]=b.elements[0],w[v+1]=b.elements[1],w[v+2]=b.elements[2],w[v+3]=0,w[v+4]=b.elements[3],w[v+5]=b.elements[4],w[v+6]=b.elements[5],w[v+7]=0,w[v+8]=b.elements[6],w[v+9]=b.elements[7],w[v+10]=b.elements[8],w[v+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-v),v):b.toArray(w,v)}function u(b,w,v,y){let M=b.value,_=w+"_"+v;if(Array.isArray(M)){y[_]===void 0&&(y[_]=[]);let S=y[_],I=!1;for(let R=0;R<M.length;R++)d(M[R],S,R)===!0&&(I=!0);return I}return d(M,y,_)}function d(b,w,v){if(w[v]===void 0)return typeof b=="number"||typeof b=="boolean"?w[v]=b:ArrayBuffer.isView(b)?w[v]=b.slice():w[v]=b.clone(),!0;{let y=w[v];if(typeof b=="number"||typeof b=="boolean"){if(y!==b)return w[v]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(y.equals(b)===!1)return y.copy(b),!0}}return!1}function g(b){let w=b.uniforms,v=0,y=16;for(let _=0,S=w.length;_<S;_++){let I=Array.isArray(w[_])?w[_]:[w[_]];for(let R=0,O=I.length;R<O;R++){let H=I[R],U=Array.isArray(H.value)?H.value:[H.value],W=Array.isArray(w[_])||Array.isArray(H.value),q=v;for(let D=0,B=U.length;D<B;D++){let z=U[D],$=m(z,W),pt=v%y,bt=pt%$.boundary,_t=pt+bt;v+=bt,_t!==0&&y-_t<$.storage&&(v+=y-_t),D===0&&(q=v),v+=$.storage}let k=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new k((v-q)/Float32Array.BYTES_PER_ELEMENT),H.__offset=q}}let M=v%y;return M>0&&(v+=y-M),b.__size=v,b.__cache={},this}function m(b,w){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=16,v.storage=48):b.isMatrix4?(v.boundary=16,v.storage=64):b.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(v.boundary=16,v.storage=b.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(b){let w=b.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:x}}var Bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function zv(){return es===null&&(es=new Oo(Bv,16,16,Hs,qn),es.name="DFG_LUT",es.minFilter=pn,es.magFilter=pn,es.wrapS=Wi,es.wrapT=Wi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var Ec=class{constructor(t={}){let{canvas:e=Hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ei}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let m=d,p=new Set([Wl,Hl,Gl]),x=new Set([ei,ui,Qr,ur,Bl,zl]),b=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,M=null,_=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,H=null,U=null,W=null,q=null;this._outputColorSpace=ln;let k=0,D=0,B=null,z=-1,$=null,pt=new Ye,bt=new Ye,_t=null,at=new ee(0),Tt=0,At=e.width,Et=e.height,xt=1,Ft=null,ae=null,zt=new Ye(0,0,At,Et),Kt=new Ye(0,0,At,Et),de=!1,qt=new Fs,Se=new bl,Ae=!1,Pe=!1,_e=new ye,xe=new st,Le=new Ye,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function en(){return B===null?xt:1}let T=n;function G(P,Y){return e.getContext(P,Y)}let et,j,V,ht,ct,ut,E,A,N,Q,K,rt,ft,it,nt,gt,Pt,F,ot,mt,St,Lt,Dt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ne,!1),e.addEventListener("webglcontextrestored",$t,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),T===null){let Y="webgl2";if(T=G(Y,P),T===null)throw G(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qt()}catch(P){throw e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),oe("WebGLRenderer: "+P.message),P}function Qt(){et=new K1(T),et.init(),St=new Dv(T,et),j=new z1(T,et,t,St),V=new Pv(T,et),j.reversedDepthBuffer&&u&&V.buffers.depth.setReversed(!0),U=T.createFramebuffer(),W=T.createFramebuffer(),q=T.createFramebuffer(),ht=new t_(T),ct=new xv,ut=new Lv(T,et,V,ct,j,St,ht),E=new J1(R),A=new Q0(T),Lt=new k1(T,A),N=new j1(T,A,ht,Lt),Q=new n_(T,N,A,Lt,ht),F=new e_(T,j,ut),nt=new V1(ct),K=new gv(R,E,et,j,Lt,nt),rt=new Ov(R,ct),ft=new vv,it=new Tv(et),Pt=new O1(R,E,V,Q,g,l),gt=new Iv(R,Q,j),Dt=new kv(T,ht,j,V),ot=new B1(T,et,ht),mt=new Q1(T,et,ht),ht.programs=K.programs,R.capabilities=j,R.extensions=et,R.properties=ct,R.renderLists=ft,R.shadowMap=gt,R.state=V,R.info=ht}m!==ei&&(I=new s_(m,e.width,e.height,a,s,r));let vt=new Au(R,T);this.xr=vt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let P=et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(P){P===void 0||P===xt||(xt=P,this.setSize(At,Et,!1))},this.getSize=function(P){return P.set(At,Et)},this.setSize=function(P,Y,lt=!0){if(vt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}At=P,Et=Y,e.width=Math.floor(P*xt),e.height=Math.floor(Y*xt),lt===!0&&(e.style.width=P+"px",e.style.height=Y+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,P,Y)},this.getDrawingBufferSize=function(P){return P.set(At*xt,Et*xt).floor()},this.setDrawingBufferSize=function(P,Y,lt){At=P,Et=Y,xt=lt,e.width=Math.floor(P*lt),e.height=Math.floor(Y*lt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,P,Y)},this.setEffects=function(P){if(m===ei){oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let Y=0;Y<P.length;Y++)if(P[Y].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(pt)},this.getViewport=function(P){return P.copy(zt)},this.setViewport=function(P,Y,lt,tt){P.isVector4?zt.set(P.x,P.y,P.z,P.w):zt.set(P,Y,lt,tt),V.viewport(pt.copy(zt).multiplyScalar(en()).round())},this.getScissor=function(P){return P.copy(Kt)},this.setScissor=function(P,Y,lt,tt){P.isVector4?Kt.set(P.x,P.y,P.z,P.w):Kt.set(P,Y,lt,tt),V.scissor(bt.copy(Kt).multiplyScalar(en()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(P){V.setScissorTest(de=P)},this.setOpaqueSort=function(P){Ft=P},this.setTransparentSort=function(P){ae=P},this.getClearColor=function(P){return P.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(P=!0,Y=!0,lt=!0){let tt=0;if(P){let Z=!1;if(B!==null){let It=B.texture.format;Z=p.has(It)}if(Z){let It=B.texture.type,Ut=x.has(It),Rt=Pt.getClearColor(),kt=Pt.getClearAlpha(),Ht=Rt.r,ie=Rt.g,Te=Rt.b;Ut?(b[0]=Ht,b[1]=ie,b[2]=Te,b[3]=kt,T.clearBufferuiv(T.COLOR,0,b)):(w[0]=Ht,w[1]=ie,w[2]=Te,w[3]=kt,T.clearBufferiv(T.COLOR,0,w))}else tt|=T.COLOR_BUFFER_BIT}Y&&(tt|=T.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(tt|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&T.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),H=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ne,!1),e.removeEventListener("webglcontextrestored",$t,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),I!==null&&I.dispose(),Pt.dispose(),ft.dispose(),it.dispose(),ut.dispose(),ct.dispose(),E.dispose(),Q.dispose(),N.dispose(),Lt.dispose(),Dt.dispose(),K.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",_n),vt.removeEventListener("sessionend",us),gi.stop()};function ne(P){P.preventDefault(),hu("WebGLRenderer: Context Lost."),O=!0}function $t(){hu("WebGLRenderer: Context Restored."),O=!1;let P=ht.autoReset,Y=gt.enabled,lt=gt.autoUpdate,tt=gt.needsUpdate,Z=gt.type;Qt(),ht.autoReset=P,gt.enabled=Y,gt.autoUpdate=lt,gt.needsUpdate=tt,gt.type=Z}function Ot(P){oe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function pe(P){let Y=P.target;Y.removeEventListener("dispose",pe),He(Y)}function He(P){Ze(P),ct.remove(P)}function Ze(P){let Y=ct.get(P).programs;Y!==void 0&&(Y.forEach(function(lt){K.releaseProgram(lt)}),(P.isShaderMaterial||P.isNodeMaterial)&&K.releaseShaderCache(P))}this.renderBufferDirect=function(P,Y,lt,tt,Z,It){Y===null&&(Y=Ne);let Ut=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Rt=kn(P,Y,lt,tt,Z);V.setMaterial(tt,Ut);let kt=lt.index,Ht=1;if(tt.wireframe===!0){if(kt=N.getWireframeAttribute(lt),kt===void 0)return;Ht=2}let ie=lt.drawRange,Te=lt.attributes.position,Yt=ie.start*Ht,me=(ie.start+ie.count)*Ht;It!==null&&(Yt=Math.max(Yt,It.start*Ht),me=Math.min(me,(It.start+It.count)*Ht)),kt!==null?(Yt=Math.max(Yt,0),me=Math.min(me,kt.count)):Te!=null&&(Yt=Math.max(Yt,0),me=Math.min(me,Te.count));let ke=me-Yt;if(ke<0||ke===1/0)return;Lt.setup(Z,tt,Rt,lt,kt);let se,ue=ot;if(kt!==null&&(se=A.get(kt),ue=mt,ue.setIndex(se)),Z.isMesh)tt.wireframe===!0?(V.setLineWidth(tt.wireframeLinewidth*en()),ue.setMode(T.LINES)):ue.setMode(T.TRIANGLES);else if(Z.isLine){let Fe=tt.linewidth;Fe===void 0&&(Fe=1),V.setLineWidth(Fe*en()),Z.isLineSegments?ue.setMode(T.LINES):Z.isLineLoop?ue.setMode(T.LINE_LOOP):ue.setMode(T.LINE_STRIP)}else Z.isPoints?ue.setMode(T.POINTS):Z.isSprite&&ue.setMode(T.TRIANGLES);if(Z.isBatchedMesh)if(et.get("WEBGL_multi_draw"))ue.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Fe=Z._multiDrawStarts,Zt=Z._multiDrawCounts,wn=Z._multiDrawCount,be=kt?A.get(kt).bytesPerElement:1,We=ct.get(tt).currentProgram.getUniforms();for(let ze=0;ze<wn;ze++)We.setValue(T,"_gl_DrawID",ze),ue.render(Fe[ze]/be,Zt[ze])}else if(Z.isInstancedMesh)ue.renderInstances(Yt,ke,Z.count);else if(lt.isInstancedBufferGeometry){let Fe=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,Zt=Math.min(lt.instanceCount,Fe);ue.renderInstances(Yt,ke,Zt)}else ue.render(Yt,ke)};function xn(P,Y,lt,tt){H!==null&&P.isNodeMaterial&&H.setObject(tt,P),Ae===!0&&nt.setState(P,lt,!1),P.transparent===!0&&P.side===Ti&&P.forceSinglePass===!1?(P.side=Tn,P.needsUpdate=!0,On(P,Y,tt),P.side=zs,P.needsUpdate=!0,On(P,Y,tt),P.side=Ti):On(P,Y,tt)}this.compile=function(P,Y,lt=null){lt===null&&(lt=P),H!==null&&H.renderStart(P,Y,lt),M=it.get(lt),M.init(Y),S.push(M),lt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),P!==lt&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(Y.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),Pe=this.localClippingEnabled,Ae=nt.init(this.clippingPlanes,Pe),Ae===!0&&nt.setGlobalState(this.clippingPlanes,Y),H!==null&&gt.render(M.state.shadowsArray,lt,Y);let tt=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let It=Z.material;if(It)if(Array.isArray(It))for(let Ut=0;Ut<It.length;Ut++){let Rt=It[Ut];xn(Rt,lt,Y,Z),tt.add(Rt)}else xn(It,lt,Y,Z),tt.add(It)}),M=S.pop(),H!==null&&H.renderEnd(),tt},this.compileAsync=function(P,Y,lt=null){let tt=this.compile(P,Y,lt);return new Promise(Z=>{function It(){if(tt.forEach(function(Ut){let kt=ct.get(Ut).currentProgram;(kt===void 0||kt.isReady())&&tt.delete(Ut)}),tt.size===0){Z(P);return}setTimeout(It,10)}et.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let mi=null;function Nn(P){mi&&mi(P)}function _n(){gi.stop()}function us(){gi.start()}let gi=new Mp;gi.setAnimationLoop(Nn),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(P){mi=P,vt.setAnimationLoop(P),P===null?gi.stop():gi.start()},vt.addEventListener("sessionstart",_n),vt.addEventListener("sessionend",us),this.render=function(P,Y){if(Y!==void 0&&Y.isCamera!==!0){oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(P,Y);let lt=vt.enabled===!0&&vt.isPresenting===!0,tt=I!==null&&(B===null||lt)&&I.begin(R,B);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(Y),Y=vt.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,Y,B),M=it.get(P,S.length),M.init(Y),M.state.textureUnits=ut.getTextureUnits(),S.push(M),_e.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Se.setFromArrayCamera(Y):qt.setFromProjectionMatrix(_e,bi,Y.reversedDepth),Pe=this.localClippingEnabled,Ae=nt.init(this.clippingPlanes,Pe),y=ft.get(P,_.length),y.init(),_.push(y),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Ut=R.xr.getDepthSensingMesh();Ut!==null&&Bi(Ut,Y,-1/0,R.sortObjects)}Bi(P,Y,0,R.sortObjects),y.finish(),H!==null&&H.updateLights(M.state.lightsArray),R.sortObjects===!0&&y.sort(Ft,ae),Ue=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Ue&&Pt.addToRenderList(y,P),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&nt.beginShadows();let Z=M.state.shadowsArray;if(gt.render(Z,P,Y),Ae===!0&&nt.endShadows(),(tt&&I.hasRenderPass())===!1){let Ut=y.opaque,Rt=y.transmissive;if(M.setupLights(),Y.isArrayCamera){let kt=Y.cameras;if(Rt.length>0)for(let Ht=0,ie=kt.length;Ht<ie;Ht++){let Te=kt[Ht];re(Ut,Rt,P,Te)}Ue&&Pt.render(P);for(let Ht=0,ie=kt.length;Ht<ie;Ht++){let Te=kt[Ht];ii(y,P,Te,Te.viewport)}}else Rt.length>0&&re(Ut,Rt,P,Y),Ue&&Pt.render(P),ii(y,P,Y)}B!==null&&D===0&&(ut.updateMultisampleRenderTarget(B),ut.updateRenderTargetMipmap(B)),tt&&I.end(R),P.isScene===!0&&P.onAfterRender(R,P,Y),Lt.resetDefaultState(),z=-1,$=null,S.pop(),S.length>0?(M=S[S.length-1],ut.setTextureUnits(M.state.textureUnits),Ae===!0&&nt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?y=_[_.length-1]:y=null,H!==null&&H.renderEnd()};function Bi(P,Y,lt,tt){if(P.visible===!1)return;if(P.layers.test(Y.layers)){if(P.isGroup)lt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Y);else if(P.isLight)M.pushLight(P),P.castShadow&&M.pushShadow(P);else if(P.isSprite){let Ut=Y.isArrayCamera?Se:qt;if(!P.frustumCulled||P.intersectsFrustum(Ut)){tt&&Le.setFromMatrixPosition(P.matrixWorld).applyMatrix4(_e);let Rt=Q.update(P),kt=P.material;kt.visible&&y.push(P,Rt,kt,lt,Le.z,null,Y)}}else if(P.isMesh||P.isLine||P.isPoints){let Ut=Y.isArrayCamera?Se:qt;if(!P.frustumCulled||P.intersectsFrustum(Ut)){let Rt=Q.update(P),kt=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Le.copy(P.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Le.copy(Rt.boundingSphere.center)),Le.applyMatrix4(P.matrixWorld).applyMatrix4(_e)),Array.isArray(kt)){let Ht=Rt.groups;for(let ie=0,Te=Ht.length;ie<Te;ie++){let Yt=Ht[ie],me=kt[Yt.materialIndex];me&&me.visible&&y.push(P,Rt,me,lt,Le.z,Yt,Y)}}else kt.visible&&y.push(P,Rt,kt,lt,Le.z,null,Y)}}}let It=P.children;for(let Ut=0,Rt=It.length;Ut<Rt;Ut++)Bi(It[Ut],Y,lt,tt)}function ii(P,Y,lt,tt){let{opaque:Z,transmissive:It,transparent:Ut}=P;M.setupLightsView(lt),Ae===!0&&nt.setGlobalState(R.clippingPlanes,lt),tt&&V.viewport(pt.copy(tt)),Z.length>0&&Un(Z,Y,lt),It.length>0&&Un(It,Y,lt),Ut.length>0&&Un(Ut,Y,lt),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function re(P,Y,lt,tt){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[tt.id]===void 0){let Yt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[tt.id]=new vn(1,1,{generateMipmaps:!0,type:Yt?qn:ei,minFilter:hr,samples:Math.max(4,j.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let It=M.state.transmissionRenderTarget[tt.id],Ut=tt.viewport||pt;It.setSize(Ut.z*R.transmissionResolutionScale,Ut.w*R.transmissionResolutionScale);let Rt=R.getRenderTarget(),kt=R.getActiveCubeFace(),Ht=R.getActiveMipmapLevel();R.setRenderTarget(It),R.getClearColor(at),Tt=R.getClearAlpha(),Tt<1&&R.setClearColor(16777215,.5),R.clear(),Ue&&Pt.render(lt);let ie=R.toneMapping;R.toneMapping=Qi;let Te=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),M.setupLightsView(tt),Ae===!0&&nt.setGlobalState(R.clippingPlanes,tt),Un(P,lt,tt),ut.updateMultisampleRenderTarget(It),ut.updateRenderTargetMipmap(It),et.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let me=0,ke=Y.length;me<ke;me++){let se=Y[me],{object:ue,geometry:Fe,material:Zt,group:wn}=se;if(Zt.side===Ti&&ue.layers.test(tt.layers)){let be=Zt.side;Zt.side=Tn,Zt.needsUpdate=!0,Hn(ue,lt,tt,Fe,Zt,wn),Zt.side=be,Zt.needsUpdate=!0,Yt=!0}}Yt===!0&&(ut.updateMultisampleRenderTarget(It),ut.updateRenderTargetMipmap(It))}R.setRenderTarget(Rt,kt,Ht),R.setClearColor(at,Tt),Te!==void 0&&(tt.viewport=Te),R.toneMapping=ie}function Un(P,Y,lt){let tt=Y.isScene===!0?Y.overrideMaterial:null;for(let Z=0,It=P.length;Z<It;Z++){let Ut=P[Z],{object:Rt,geometry:kt,group:Ht}=Ut,ie=Ut.material;ie.allowOverride===!0&&tt!==null&&(ie=tt),Rt.layers.test(lt.layers)&&Hn(Rt,Y,lt,kt,ie,Ht)}}function Hn(P,Y,lt,tt,Z,It){H!==null&&Z.isNodeMaterial&&H.setObject(P,Z),P.onBeforeRender(R,Y,lt,tt,Z,It),P.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(R,Y,lt,tt,P,It),Z.transparent===!0&&Z.side===Ti&&Z.forceSinglePass===!1?(Z.side=Tn,Z.needsUpdate=!0,R.renderBufferDirect(lt,Y,tt,Z,P,It),Z.side=zs,Z.needsUpdate=!0,R.renderBufferDirect(lt,Y,tt,Z,P,It),Z.side=Ti):R.renderBufferDirect(lt,Y,tt,Z,P,It),P.onAfterRender(R,Y,lt,tt,Z,It)}function Fn(P){let Y=0;for(let lt of P)lt.texture!==null&&Y++;return Y}function On(P,Y,lt){Y.isScene!==!0&&(Y=Ne);let tt=ct.get(P),Z=M.state.lights,It=M.state.shadowsArray,Ut=Z.state.version,Rt=K.getParameters(P,Z.state,It,Y,lt,M.state.lightProbeGridArray),kt=K.getProgramCacheKey(Rt),Ht=tt.programs;tt.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?Y.environment:null,tt.fog=Y.fog;let ie=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;tt.envMap=E.get(P.envMap||tt.environment,ie),tt.envMapRotation=tt.environment!==null&&P.envMap===null?Y.environmentRotation:P.envMapRotation,Ht===void 0&&(P.addEventListener("dispose",pe),Ht=new Map,tt.programs=Ht,tt.programVariants=new Map);let Te=Ht.get(kt);if(Te!==void 0){if(tt.currentProgram===Te&&tt.lightsStateVersion===Ut)return Ln(P,Rt),Te}else Rt.uniforms=K.getUniforms(P),H!==null&&P.isNodeMaterial&&H.build(P,lt,Rt),P.onBeforeCompile(Rt,R),Te=K.acquireProgram(Rt,kt),Ht.set(kt,Te),tt.uniforms=Rt.uniforms;let Yt=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Yt.clippingPlanes=nt.uniform),Ln(P,Rt),tt.needsLights=Wn(P),tt.lightsStateVersion=Ut,tt.needsLights&&(Yt.ambientLightColor.value=Z.state.ambient,Yt.sunLights.value=Z.state.sun,Yt.sunLightShadows.value=Z.state.sunShadow,Yt.directionalLights.value=Z.state.directional,Yt.directionalLightShadows.value=Z.state.directionalShadow,Yt.spotLights.value=Z.state.spot,Yt.spotLightShadows.value=Z.state.spotShadow,Yt.rectAreaLights.value=Z.state.rectArea,Yt.ltc_1.value=Z.state.rectAreaLTC1,Yt.ltc_2.value=Z.state.rectAreaLTC2,Yt.pointLights.value=Z.state.point,Yt.pointLightShadows.value=Z.state.pointShadow,Yt.hemisphereLights.value=Z.state.hemi,Yt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Yt.sunShadowCascade.value=Z.state.sunShadowCascade,Yt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Yt.spotLightMatrix.value=Z.state.spotLightMatrix,Yt.spotLightMap.value=Z.state.spotLightMap,Yt.pointShadowMatrix.value=Z.state.pointShadowMatrix),tt.numLightProbeGrids=Fn(M.state.lightProbeGridArray),tt.currentProgram=Te,tt.uniformsList=null,Te}function Ii(P,Y,lt,tt,Z){let It=ct.get(P),Ut=It.currentProgram.id+","+tt+","+Z,Rt=It.programVariants.get(Ut);return Rt===void 0?(Rt=On(P,Y,lt),It.programVariants.set(Ut,Rt)):(It.currentProgram=Rt,It.uniformsList=null,It.outputColorSpace=tt,It.toneMapping=Z),Rt}function Je(P){if(P.uniformsList===null){let Y=P.currentProgram.getUniforms();P.uniformsList=to.seqWithValue(Y.seq,P.uniforms)}return P.uniformsList}function Ln(P,Y){let lt=ct.get(P);lt.outputColorSpace=Y.outputColorSpace,lt.batching=Y.batching,lt.batchingColor=Y.batchingColor,lt.instancing=Y.instancing,lt.instancingColor=Y.instancingColor,lt.instancingMorph=Y.instancingMorph,lt.skinning=Y.skinning,lt.morphTargets=Y.morphTargets,lt.morphNormals=Y.morphNormals,lt.morphColors=Y.morphColors,lt.morphTargetsCount=Y.morphTargetsCount,lt.numClippingPlanes=Y.numClippingPlanes,lt.numIntersection=Y.numClipIntersection,lt.vertexAlphas=Y.vertexAlphas,lt.vertexTangents=Y.vertexTangents,lt.toneMapping=Y.toneMapping}function kn(P,Y,lt,tt,Z){Y.isScene!==!0&&(Y=Ne),ut.resetTextureUnits();let It=Y.fog,Ut=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?Y.environment:null,Rt=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ce.workingColorSpace,kt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Ht=E.get(tt.envMap||Ut,kt),ie=tt.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Te=!!lt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Yt=!!lt.morphAttributes.position,me=!!lt.morphAttributes.normal,ke=!!lt.morphAttributes.color,se=Qi;tt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(se=R.toneMapping);let ue=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,Fe=ue!==void 0?ue.length:0,Zt=ct.get(tt),wn=M.state.lights;if(Ae===!0&&(Pe===!0||P!==$)){let ve=P===$&&tt.id===z;nt.setState(tt,P,ve)}let be=!1,We=!1;tt.version===Zt.__version?Zt.needsLights&&Zt.lightsStateVersion!==wn.state.version||Z.isBatchedMesh&&Zt.batching===!1||!Z.isBatchedMesh&&Zt.batching===!0||Z.isBatchedMesh&&Zt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Zt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Zt.instancing===!1||!Z.isInstancedMesh&&Zt.instancing===!0||Z.isSkinnedMesh&&Zt.skinning===!1||!Z.isSkinnedMesh&&Zt.skinning===!0||Z.isInstancedMesh&&Zt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Zt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Zt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Zt.instancingMorph===!1&&Z.morphTexture!==null||Zt.envMap!==Ht||tt.fog===!0&&Zt.fog!==It||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==nt.numPlanes||Zt.numIntersection!==nt.numIntersection)||Zt.vertexAlphas!==ie||Zt.vertexTangents!==Te||Zt.morphTargets!==Yt||Zt.morphNormals!==me||Zt.morphColors!==ke||Zt.morphTargetsCount!==Fe||Zt.numLightProbeGrids!==Fn(M.state.lightProbeGridArray)?be=!0:(Zt.outputColorSpace!==Rt||Zt.toneMapping!==se)&&(We=!0):(be=!0,Zt.__version=tt.version);let ze=Zt.currentProgram;(be===!0||We===!0)&&(ze=We===!0?Ii(tt,Y,Z,Rt,se):On(tt,Y,Z),H&&tt.isNodeMaterial&&H.onUpdateProgram(tt,ze,Zt));let xi=!1,si=!1,Pi=!1,Ee=ze.getUniforms(),rn=Zt.uniforms;if(V.useProgram(ze.program)&&(xi=!0,si=!0,Pi=!0),tt.id!==z&&(z=tt.id,si=!0),xi||$!==P){V.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ee.setValue(T,"projectionMatrix",P.projectionMatrix),Ee.setValue(T,"viewMatrix",P.matrixWorldInverse);let on=Ee.map.cameraPosition;on!==void 0&&on.setValue(T,xe.setFromMatrixPosition(P.matrixWorld)),j.logarithmicDepthBuffer&&Ee.setValue(T,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ee.setValue(T,"isOrthographic",P.isOrthographicCamera===!0),$!==P&&($=P,si=!0,Pi=!0)}if(Zt.needsLights&&(wn.state.sunShadowMap.length>0&&Ee.setValue(T,"sunShadowMap",wn.state.sunShadowMap,ut),wn.state.directionalShadowMap.length>0&&Ee.setValue(T,"directionalShadowMap",wn.state.directionalShadowMap,ut),wn.state.spotShadowMap.length>0&&Ee.setValue(T,"spotShadowMap",wn.state.spotShadowMap,ut),wn.state.pointShadowMap.length>0&&Ee.setValue(T,"pointShadowMap",wn.state.pointShadowMap,ut)),Z.isSkinnedMesh){Ee.setOptional(T,Z,"bindMatrix"),Ee.setOptional(T,Z,"bindMatrixInverse");let ve=Z.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),Ee.setValue(T,"boneTexture",ve.boneTexture,ut))}Z.isBatchedMesh&&(Ee.setOptional(T,Z,"batchingTexture"),Ee.setValue(T,"batchingTexture",Z._matricesTexture,ut),Ee.setOptional(T,Z,"batchingIdTexture"),Ee.setValue(T,"batchingIdTexture",Z._indirectTexture,ut),Ee.setOptional(T,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ee.setValue(T,"batchingColorTexture",Z._colorsTexture,ut));let Jn=lt.morphAttributes;if((Jn.position!==void 0||Jn.normal!==void 0||Jn.color!==void 0)&&F.update(Z,lt,ze),(si||Zt.receiveShadow!==Z.receiveShadow)&&(Zt.receiveShadow=Z.receiveShadow,Ee.setValue(T,"receiveShadow",Z.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&Y.environment!==null&&(rn.envMapIntensity.value=Y.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=zv()),si){if(Ee.setValue(T,"toneMappingExposure",R.toneMappingExposure),Zt.needsLights&&Zn(rn,Pi),It&&tt.fog===!0&&rt.refreshFogUniforms(rn,It),rt.refreshMaterialUniforms(rn,tt,xt,Et,M.state.transmissionRenderTarget[P.id]),Zt.needsLights&&Zt.numLightProbeGrids>0){let ve=v,on=0;for(let Kn of M.state.lightProbeGridArray)Kn.texture!==null&&(ve.textures[on]=Kn.texture,ve.min[on]=Kn.boundingBox.min,ve.max[on]=Kn.boundingBox.max,ve.resolution[on]=Kn.resolution,ve.intensity[on]=Kn.intensity,on++);for(let Kn in ve)ve[Kn].length=on;rn.probesSH.value=ve.textures,rn.probesMin.value=ve.min,rn.probesMax.value=ve.max,rn.probesResolution.value=ve.resolution,rn.probesIntensity.value=ve.intensity}to.upload(T,Je(Zt),rn,ut)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(to.upload(T,Je(Zt),rn,ut),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ee.setValue(T,"center",Z.center),Ee.setValue(T,"modelViewMatrix",Z.modelViewMatrix),Ee.setValue(T,"normalMatrix",Z.normalMatrix),Ee.setValue(T,"modelMatrix",Z.matrixWorld),tt.uniformsGroups!==void 0){let ve=tt.uniformsGroups;for(let on=0,Kn=ve.length;on<Kn;on++){let Js=ve[on];Dt.update(Js,ze),Dt.bind(Js,ze)}}return ze}function Zn(P,Y){P.ambientLightColor.needsUpdate=Y,P.sunLights.needsUpdate=Y,P.sunLightShadows.needsUpdate=Y,P.directionalLights.needsUpdate=Y,P.directionalLightShadows.needsUpdate=Y,P.pointLights.needsUpdate=Y,P.pointLightShadows.needsUpdate=Y,P.spotLights.needsUpdate=Y,P.spotLightShadows.needsUpdate=Y,P.rectAreaLights.needsUpdate=Y,P.hemisphereLights.needsUpdate=Y}function Wn(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(P,Y,lt){let tt=ct.get(P);tt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),ct.get(P.texture).__webglTexture=Y,ct.get(P.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:lt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Y){let lt=ct.get(P);lt.__webglFramebuffer=Y,lt.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(P,Y=0,lt=0){B=P,k=Y,D=lt;let tt=null,Z=!1,It=!1;if(P){let Rt=ct.get(P);if(Rt.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(T.FRAMEBUFFER,Rt.__webglFramebuffer),pt.copy(P.viewport),bt.copy(P.scissor),_t=P.scissorTest,V.viewport(pt),V.scissor(bt),V.setScissorTest(_t),z=-1;return}else if(Rt.__webglFramebuffer===void 0)ut.setupRenderTarget(P);else if(Rt.__hasExternalTextures)ut.rebindTextures(P,ct.get(P.texture).__webglTexture,ct.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ie=P.depthTexture;if(Rt.__boundDepthTexture!==ie){if(ie!==null&&ct.has(ie)&&(P.width!==ie.image.width||P.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(P)}}let kt=P.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(It=!0);let Ht=ct.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ht[Y])?tt=Ht[Y][lt]:tt=Ht[Y],Z=!0):P.samples>0&&ut.useMultisampledRTT(P)===!1?tt=ct.get(P).__webglMultisampledFramebuffer:Array.isArray(Ht)?tt=Ht[lt]:tt=Ht,pt.copy(P.viewport),bt.copy(P.scissor),_t=P.scissorTest}else pt.copy(zt).multiplyScalar(xt).round(),bt.copy(Kt).multiplyScalar(xt).round(),_t=de;if(lt!==0&&(tt=U),V.bindFramebuffer(T.FRAMEBUFFER,tt)&&V.drawBuffers(P,tt),V.viewport(pt),V.scissor(bt),V.setScissorTest(_t),Z){let Rt=ct.get(P.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Rt.__webglTexture,lt)}else if(It){let Rt=Y;for(let kt=0;kt<P.textures.length;kt++){let Ht=ct.get(P.textures[kt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+kt,Ht.__webglTexture,lt,Rt)}}else if(P!==null&&lt!==0){let Rt=ct.get(P.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Rt.__webglTexture,lt)}z=-1};function Es(P){let Y=ct.get(P);return(Y.__readFormat!==P.format||Y.__readType!==P.type)&&(Y.__readFormat=P.format,Y.__readType=P.type,Y.__formatReadable=j.textureFormatReadable(P.format),Y.__typeReadable=j.textureTypeReadable(P.type)),Y}this.readRenderTargetPixels=function(P,Y,lt,tt,Z,It,Ut,Rt=0){if(!(P&&P.isWebGLRenderTarget)){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),Array.isArray(kt)&&(kt=kt[0]),kt){let Ht=V.getBoundFramebuffer(T.READ_FRAMEBUFFER);V.bindFramebuffer(T.READ_FRAMEBUFFER,kt);try{let ie=P.textures[Rt],Te=ie.format,Yt=ie.type;P.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Rt);let me=Es(ie);if(me.__formatReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=P.width-tt&&lt>=0&&lt<=P.height-Z&&T.readPixels(Y,lt,tt,Z,St.convert(Te),St.convert(Yt),It)}finally{V.bindFramebuffer(T.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(P,Y,lt,tt,Z,It,Ut,Rt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(kt=kt[Ut]),Array.isArray(kt)&&(kt=kt[0]),kt)if(Y>=0&&Y<=P.width-tt&&lt>=0&&lt<=P.height-Z){let Ht=V.getBoundFramebuffer(T.READ_FRAMEBUFFER);V.bindFramebuffer(T.READ_FRAMEBUFFER,kt);let ie=P.textures[Rt],Te=ie.format,Yt=ie.type;P.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+Rt);let me=Es(ie);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,ke),T.bufferData(T.PIXEL_PACK_BUFFER,It.byteLength,T.STREAM_READ),T.readPixels(Y,lt,tt,Z,St.convert(Te),St.convert(Yt),0),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(T.READ_FRAMEBUFFER,Ht);let se=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await $d(T,se,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,ke),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,It),T.bindBuffer(T.PIXEL_PACK_BUFFER,null),T.deleteBuffer(ke),T.deleteSync(se),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Y=null,lt=0){let tt=Math.pow(2,-lt),Z=Math.floor(P.image.width*tt),It=Math.floor(P.image.height*tt),Ut=Y!==null?Y.x:0,Rt=Y!==null?Y.y:0;ut.setTexture2D(P,0),V.activeTexture(T.TEXTURE0),T.copyTexSubImage2D(T.TEXTURE_2D,lt,0,0,Ut,Rt,Z,It),V.unbindTexture()},this.copyTextureToTexture=function(P,Y,lt=null,tt=null,Z=0,It=0){let Ut,Rt,kt,Ht,ie,Te,Yt,me,ke,se=P.isCompressedTexture?P.mipmaps[It]:P.image;if(lt!==null)Ut=lt.max.x-lt.min.x,Rt=lt.max.y-lt.min.y,kt=lt.isBox3?lt.max.z-lt.min.z:1,Ht=lt.min.x,ie=lt.min.y,Te=lt.isBox3?lt.min.z:0;else{let Ee=Math.pow(2,-Z);Ut=Math.floor(P.width*Ee),Rt=Math.floor(P.height*Ee),P.isDataArrayTexture?kt=se.depth:P.isData3DTexture?kt=Math.floor(se.depth*Ee):kt=1,Ht=0,ie=0,Te=0}tt!==null?(Yt=tt.x,me=tt.y,ke=tt.z):(Yt=0,me=0,ke=0);let ue=St.convert(Y.format),Fe=St.convert(Y.type),Zt;Y.isData3DTexture?(ut.setTexture3D(Y,0),Zt=T.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ut.setTexture2DArray(Y,0),Zt=T.TEXTURE_2D_ARRAY):(ut.setTexture2D(Y,0),Zt=T.TEXTURE_2D),V.activeTexture(T.TEXTURE0),V.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(T.UNPACK_ALIGNMENT,Y.unpackAlignment);let wn=V.getParameter(T.UNPACK_ROW_LENGTH),be=V.getParameter(T.UNPACK_IMAGE_HEIGHT),We=V.getParameter(T.UNPACK_SKIP_PIXELS),ze=V.getParameter(T.UNPACK_SKIP_ROWS),xi=V.getParameter(T.UNPACK_SKIP_IMAGES);V.pixelStorei(T.UNPACK_ROW_LENGTH,se.width),V.pixelStorei(T.UNPACK_IMAGE_HEIGHT,se.height),V.pixelStorei(T.UNPACK_SKIP_PIXELS,Ht),V.pixelStorei(T.UNPACK_SKIP_ROWS,ie),V.pixelStorei(T.UNPACK_SKIP_IMAGES,Te);let si=P.isDataArrayTexture||P.isData3DTexture,Pi=Y.isDataArrayTexture||Y.isData3DTexture;if(P.isDepthTexture){let Ee=ct.get(P),rn=ct.get(Y),Jn=ct.get(Ee.__renderTarget),ve=ct.get(rn.__renderTarget);V.bindFramebuffer(T.READ_FRAMEBUFFER,Jn.__webglFramebuffer),V.bindFramebuffer(T.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let on=0;on<kt;on++)si&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.get(P).__webglTexture,Z,Te+on),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ct.get(Y).__webglTexture,It,ke+on)),T.blitFramebuffer(Ht,ie,Ht+Ut,ie+Rt,Yt,me,Yt+Ut,me+Rt,T.DEPTH_BUFFER_BIT,T.NEAREST);V.bindFramebuffer(T.READ_FRAMEBUFFER,null),V.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||ct.has(P)){let Ee=ct.get(P),rn=ct.get(Y);V.bindFramebuffer(T.READ_FRAMEBUFFER,W),V.bindFramebuffer(T.DRAW_FRAMEBUFFER,q);for(let Jn=0;Jn<kt;Jn++)si?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ee.__webglTexture,Z,Te+Jn):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ee.__webglTexture,Z),Pi?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,rn.__webglTexture,It,ke+Jn):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,rn.__webglTexture,It),Z!==0?T.blitFramebuffer(Ht,ie,Ht+Ut,ie+Rt,Yt,me,Yt+Ut,me+Rt,T.COLOR_BUFFER_BIT,T.NEAREST):Pi?T.copyTexSubImage3D(Zt,It,Yt,me,ke+Jn,Ht,ie,Ut,Rt):T.copyTexSubImage2D(Zt,It,Yt,me,Ht,ie,Ut,Rt);V.bindFramebuffer(T.READ_FRAMEBUFFER,null),V.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Pi?P.isDataTexture||P.isData3DTexture?T.texSubImage3D(Zt,It,Yt,me,ke,Ut,Rt,kt,ue,Fe,se.data):Y.isCompressedArrayTexture?T.compressedTexSubImage3D(Zt,It,Yt,me,ke,se.width,se.height,kt,ue,se.data):T.texSubImage3D(Zt,It,Yt,me,ke,Ut,Rt,kt,ue,Fe,se):P.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,It,Yt,me,Ut,Rt,ue,Fe,se.data):P.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,It,Yt,me,se.width,se.height,ue,se.data):T.texSubImage2D(T.TEXTURE_2D,It,Yt,me,Ut,Rt,ue,Fe,se);V.pixelStorei(T.UNPACK_ROW_LENGTH,wn),V.pixelStorei(T.UNPACK_IMAGE_HEIGHT,be),V.pixelStorei(T.UNPACK_SKIP_PIXELS,We),V.pixelStorei(T.UNPACK_SKIP_ROWS,ze),V.pixelStorei(T.UNPACK_SKIP_IMAGES,xi),It===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&T.generateMipmap(Zt),V.unbindTexture()},this.initRenderTarget=function(P){ct.get(P).__webglFramebuffer===void 0&&ut.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?ut.setTextureCube(P,0):P.isData3DTexture?ut.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?ut.setTexture2DArray(P,0):ut.setTexture2D(P,0),V.unbindTexture()},this.resetState=function(){k=0,D=0,B=null,V.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var Dp=[["vatara","\u09AD\u09BE\u099F\u09BE\u09B0\u09BE","Vatara",["\u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7, \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u0993 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u09B0 \u0997\u09BE \u0998\u09C7\u0981\u09B7\u09C7 \u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u0964 \u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09AE\u09CB\u09A1\u09BC \u09A5\u09C7\u0995\u09C7 \u0997\u09C1\u09B2\u09B6\u09BE\u09A8, \u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09A4\u09BF\u09A8 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09B8\u09B9\u099C\u0964","\u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AA\u09BE\u09A1\u09BC\u09BE \u0986\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u09A6\u09C1\u099F\u09CB\u0987 \u0986\u099B\u09C7\u0964 \u09AC\u09BE\u099C\u09BE\u09B0, \u09B8\u09CD\u0995\u09C1\u09B2 \u0993 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u09B9\u09BE\u0981\u099F\u09BE\u09B0 \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC \u09AC\u09B2\u09C7 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A8\u09C7\u0995\u09C7 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u09A8\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C7\u0995 \u0997\u09B2\u09BF \u09B8\u09B0\u09C1\u0964 \u09AA\u09CD\u09B2\u099F \u09A6\u09C7\u0996\u09A4\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0986\u09B8\u09B2 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A5 \u09AE\u09BE\u09AA\u09C1\u09A8 \u098F\u09AC\u0982 \u09AC\u09B0\u09CD\u09B7\u09BE\u09AF\u09BC \u09AA\u09BE\u09A8\u09BF \u099C\u09AE\u09C7 \u0995\u09BF \u09A8\u09BE, \u09AC\u09BE\u09B8\u09BF\u09A8\u09CD\u09A6\u09BE\u09A6\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Vatara sits beside Pragati Sarani, right next to Baridhara and Bashundhara. From Notun Bazar it is easy to reach Gulshan, Kuril and Badda.","It has both old neighbourhoods and new buildings. Markets, schools and hospitals are within walking distance, which many families like.","Many inner lanes are narrow. When you visit a plot, measure the real road width and ask residents whether water collects in the rainy season."]],["badda","\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE","Badda",["\u0997\u09C1\u09B2\u09B6\u09BE\u09A8\u09C7\u09B0 \u09A0\u09BF\u0995 \u09AA\u09C1\u09AC\u09C7, \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09A6\u09C1\u0987 \u09AA\u09BE\u09B6 \u099C\u09C1\u09A1\u09BC\u09C7 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u0964 \u0989\u09A4\u09CD\u09A4\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09AE\u09A7\u09CD\u09AF \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE \u0993 \u09AE\u09C7\u09B0\u09C1\u09B2, \u09A4\u09BF\u09A8 \u0985\u0982\u09B6\u09C7\u09B0 \u099A\u09B0\u09BF\u09A4\u09CD\u09B0 \u09A4\u09BF\u09A8 \u09B0\u0995\u09AE\u0964","\u0997\u09C1\u09B2\u09B6\u09BE\u09A8 \u09B2\u09BF\u0982\u0995 \u09B0\u09CB\u09A1 \u0993 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2 \u0995\u09BE\u099B\u09C7 \u09B9\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u0985\u09AB\u09BF\u09B8\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4\u09C7\u09B0 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE \u09AC\u09C7\u09B6\u09BF\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u09B2\u09BE\u0995\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7 \u09AF\u09C7\u09A4\u09C7 \u09B9\u09AF\u09BC \u09A8\u09BE\u0964","\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u0998\u09A8\u09AC\u09B8\u09A4\u09BF \u09AC\u09B2\u09C7 \u099C\u09AE\u09BF \u099B\u09CB\u099F \u099B\u09CB\u099F \u09AD\u09BE\u0997\u09C7 \u09A5\u09BE\u0995\u09C7, \u09AE\u09BE\u09B2\u09BF\u0995\u0993 \u0985\u09A8\u09C7\u0995 \u09B8\u09AE\u09AF\u09BC \u098F\u0995\u09BE\u09A7\u09BF\u0995\u0964 \u0993\u09AF\u09BC\u09BE\u09B0\u09BF\u09B6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u0995\u09BE\u0997\u099C \u09AC\u09BE\u09A1\u09BC\u09A4\u09BF \u09AF\u09A4\u09CD\u09A8 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"],["Badda lies just east of Gulshan, on both sides of Pragati Sarani. North Badda, Middle Badda and Merul each have their own character.","The Gulshan link road and Hatirjheel are close, so getting to work is convenient. You rarely need to leave the area for daily shopping.","Because it is old and dense, land is held in small pieces, often by several owners. Take extra care with inheritance and partition papers."]],["rampura","\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE","Rampura",["\u09AE\u09BE\u09B2\u09BF\u09AC\u09BE\u0997 \u0986\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE, \u09AA\u09BE\u09B6\u09C7\u0987 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2\u0964 \u09A1\u09BF\u0986\u0987\u099F\u09BF \u09B0\u09CB\u09A1 \u09A7\u09B0\u09C7 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09A6\u09C1\u0987 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","\u09AC\u09B9\u09C1 \u09AC\u099B\u09B0\u09C7\u09B0 \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B2\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09AC\u09BE\u099C\u09BE\u09B0, \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE \u0993 \u0997\u09A3\u09AA\u09B0\u09BF\u09AC\u09B9\u09A8 \u09B8\u09AC\u0987 \u0997\u09CB\u099B\u09BE\u09A8\u09CB\u0964 \u09AE\u09A7\u09CD\u09AF\u09AC\u09BF\u09A4\u09CD\u09A4 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u098F\u099F\u09BF \u09AA\u09B0\u09BF\u099A\u09BF\u09A4 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE\u0964","\u0996\u09BE\u09B2\u09BF \u099C\u09AE\u09BF \u0995\u09AE, \u09A4\u09BE\u0987 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u09BF \u09AD\u09C7\u0999\u09C7 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0995\u09B0\u09BE\u09B0 \u09B8\u09C1\u09AF\u09CB\u0997\u0987 \u09AC\u09C7\u09B6\u09BF \u0986\u09B8\u09C7\u0964 \u09AD\u09BE\u09A1\u09BC\u09BE\u099F\u09BF\u09AF\u09BC\u09BE, \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u098B\u09A3 \u0993 \u09B8\u09AC \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AE\u09A4\u09BF \u0986\u0997\u09C7 \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u0995\u09B0\u09C1\u09A8\u0964"],["Rampura is between Malibagh and Badda, beside Hatirjheel. DIT Road connects it to both sides of the city.","As a long-established residential area it has settled schools, markets, healthcare and public transport. It is a familiar address for middle-income families.","Empty land is rare, so most chances come from replacing an old house. Settle the tenants, old loans and the consent of every owner first."]],["banasree","\u09AC\u09A8\u09B6\u09CD\u09B0\u09C0","Banasree",["\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE\u09B0 \u09AA\u09C1\u09AC\u09C7, \u0996\u09BE\u09B2\u09C7\u09B0 \u09AA\u09BE\u09A1\u09BC \u09A7\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09A8\u09B6\u09CD\u09B0\u09C0\u0964 \u0993\u09AA\u09BE\u09B0\u09C7\u0987 \u0986\u09AB\u09A4\u09BE\u09AC\u09A8\u0997\u09B0\u0964","\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0986\u09B0 \u09AA\u09CD\u09B2\u099F \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0995\u09B0\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09B2\u09C7 \u09AC\u09BE\u09A1\u09BC\u09BF \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u0993 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AC\u09CD\u09B2\u0995\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE \u0986\u099B\u09C7\u0964","\u0986\u09AC\u09BE\u09B8\u09A8 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F \u09B9\u09B2\u09C7 \u09AE\u09C2\u09B2 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6\u09C7\u09B0 \u0995\u09BE\u0997\u099C, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AC\u0995\u09C7\u09AF\u09BC\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8\u0964 \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7, \u09A4\u09BE\u0987 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09BE\u09A8\u0964"],["Banasree is a residential area east of Rampura, laid out in blocks along the canal. Aftabnagar is on the other side.","Planned roads and plots make houses easy to find and reach. Each block has schools, shops and healthcare.","For a plot in a housing project, check the original allotment, transfer permission and any project dues. The land may be filled, so have the soil tested."]],["syed-nagar","\u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0","Syed Nagar",["\u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7, \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u09AF\u09BC\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0\u0964 \u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09BE\u099B\u09C7, \u0986\u09AC\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B6\u09BE\u09A8\u09CD\u09A4 \u09AA\u09BE\u09A1\u09BC\u09BE\u0964","\u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0989\u09A0\u099B\u09C7, \u09A4\u09BE\u0987 \u09AA\u099B\u09A8\u09CD\u09A6\u09AE\u09A4\u09CB \u09AE\u09BE\u09AA\u09C7\u09B0 \u099C\u09AE\u09BF \u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE \u09A4\u09C1\u09B2\u09A8\u09BE\u09AE\u09C2\u09B2\u0995 \u09AC\u09C7\u09B6\u09BF\u0964 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE \u0993 \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u09A6\u09C1\u099F\u09CB\u0987 \u0995\u09BE\u099B\u09C7\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09CB\u09A5\u09BE\u0993 \u0995\u09CB\u09A5\u09BE\u0993 \u098F\u0996\u09A8\u09CB \u09B8\u09B0\u09C1 \u09AC\u09BE \u0985\u09B8\u09AE\u09BE\u09AA\u09CD\u09A4\u0964 \u09AA\u09BE\u09A8\u09BF \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5, \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8 \u0986\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u0995\u09B0\u09BE\u09B0 \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Syed Nagar is inside Vatara, near Madani Avenue. The main road is close, yet the inner lanes stay quiet.","New buildings are going up, so the chance of finding a plot of the right size is better. Both Bashundhara and Baridhara are near.","Some inner roads are still narrow or unfinished. Find out about drainage, gas lines and any plan to widen the road."]],["satarkul","\u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2","Satarkul",["\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2, \u09AF\u09C7\u0996\u09BE\u09A8\u09C7 \u09B6\u09B9\u09B0 \u098F\u0996\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u09AD\u09BF\u09A1\u09BC \u0995\u09AE, \u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u09B6\u09BF\u0964","\u09AF\u09BE\u0981\u09B0\u09BE \u098F\u0995\u099F\u09C1 \u09B8\u09AE\u09AF\u09BC \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AC\u09BE\u09A8\u09BE\u09A4\u09C7 \u099A\u09BE\u09A8, \u09A4\u09BE\u0981\u09A6\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0996\u09BE\u09A8\u09C7 \u099C\u09AE\u09BF \u0996\u09CB\u0981\u099C\u09BE \u09B8\u09B9\u099C \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AE\u09C2\u09B2 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09B8\u0999\u09CD\u0997\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0986\u099B\u09C7\u0964","\u09A8\u09BF\u099A\u09C1 \u09AC\u09BE \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE, \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE\u09B0 \u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u099C\u09B2\u09BE\u09A7\u09BE\u09B0 \u09AC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099A\u09BF\u09B9\u09CD\u09A8, \u0986\u09B0 \u09AC\u09B0\u09CD\u09B7\u09BE\u0995\u09BE\u09B2\u09C7\u09B0 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE \u09A8\u09BE \u09A6\u09C7\u0996\u09C7 \u09B8\u09BF\u09A6\u09CD\u09A7\u09BE\u09A8\u09CD\u09A4 \u09A8\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE\u0964"],["Satarkul is east of Badda, where the city is still growing. It is less crowded and has more open space.","For those who can take their time to build, land may be easier to find here. Madani Avenue connects it to the main city.","Some land may be low or filled. Do not decide before a soil test, a look at the planning map for water bodies or roads, and a visit in the rainy season."]],["100-feet","\u09E7\u09E6\u09E6 \u09AB\u09BF\u099F","100 Feet",["\u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u099A\u09B2\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u0995\u09C7\u0987 \u09B8\u09AC\u09BE\u0987 \u09E7\u09E6\u09E6 \u09AB\u09BF\u099F \u09A8\u09BE\u09AE\u09C7 \u099A\u09C7\u09A8\u09C7\u09A8\u0964","\u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0995\u09BE\u09B0\u09A3\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u09B0\u09C7\u09B8\u09CD\u09A4\u09CB\u09B0\u09BE\u0981\u0993 \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u099A\u0993\u09A1\u09BC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09AA\u09BE\u09B6\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F\u09C7 \u09AD\u09AC\u09A8\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE\u0993 \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u09A4 \u09AD\u09BE\u09B2\u09CB\u0964","\u09AE\u09C2\u09B2 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B2\u09BE\u0997\u09CB\u09AF\u09BC\u09BE \u099C\u09AE\u09BF\u09B0 \u09A6\u09B0 \u09AC\u09C7\u09B6\u09BF\u0964 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A7\u09BF\u0997\u09CD\u09B0\u09B9\u09A3 \u09AC\u09BE \u099B\u09BE\u09A1\u09BC\u09C7\u09B0 \u09AC\u09BF\u09B7\u09AF\u09BC \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8, \u0986\u09B0 \u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u09B6\u09AC\u09CD\u09A6 \u09AE\u09BE\u09A5\u09BE\u09AF\u09BC \u09B0\u09C7\u0996\u09C7 \u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0 \u09AA\u09C7\u099B\u09A8\u09C7 \u09B0\u09BE\u0996\u09BE\u09B0 \u0995\u09A5\u09BE \u09AD\u09BE\u09AC\u09C1\u09A8\u0964"],["100 Feet is what everyone calls Madani Avenue, the wide road running east from Notun Bazar.","The wide road makes travel easy, and shops and restaurants keep opening. Plots beside a wide road usually have better building potential.","Land on the main road costs more. Check for any acquisition or road setback, and consider placing bedrooms at the back because of traffic noise."]],["bashundhara","\u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE","Bashundhara",["\u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7 \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09A1\u09BC \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u0964 \u0995\u09BE\u099B\u09C7\u0987 \u09AF\u09AE\u09C1\u09A8\u09BE \u09AB\u09BF\u0989\u099A\u09BE\u09B0 \u09AA\u09BE\u09B0\u09CD\u0995\u0964","\u09A8\u09B0\u09CD\u09A5 \u09B8\u09BE\u0989\u09A5 \u0993 \u0987\u09A8\u09CD\u09A1\u09BF\u09AA\u09C7\u09A8\u09A1\u09C7\u09A8\u09CD\u099F \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC, \u098F\u09AD\u09BE\u09B0\u0995\u09C7\u09AF\u09BC\u09BE\u09B0 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u0986\u09B0 \u0997\u09CB\u099B\u09BE\u09A8\u09CB \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u09A5\u09BE\u0995\u09BE\u09AF\u09BC \u099A\u09BE\u09B9\u09BF\u09A6\u09BE \u09B8\u09BE\u09B0\u09BE \u09AC\u099B\u09B0 \u09A5\u09BE\u0995\u09C7\u0964","\u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09A8\u09BF\u099C\u09B8\u09CD\u09AC \u09A8\u09BF\u09AF\u09BC\u09AE \u0986\u099B\u09C7\u0964 \u09AA\u09CD\u09B2\u099F\u09C7\u09B0 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u09B6\u09B0\u09CD\u09A4 \u0986\u0997\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964 \u09A6\u09C2\u09B0\u09C7\u09B0 \u09AC\u09CD\u09B2\u0995\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0993 \u09B8\u09C7\u09AC\u09BE \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09C7 \u0986\u09B8\u09C1\u09A8\u0964"],["Bashundhara is a large residential area divided into blocks, beside Kuril and Pragati Sarani. Jamuna Future Park is close by.","North South and Independent universities, Evercare Hospital and orderly roads keep demand steady all year.","The project has its own rules. Learn about allotment, transfer permission and building conditions first. For the farther blocks, see for yourself whether roads and services have reached them."]]];var so={s:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","South"],n:["\u0989\u09A4\u09CD\u09A4\u09B0","North"],e:["\u09AA\u09C2\u09B0\u09CD\u09AC","East"],w:["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","West"],se:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","South-east"],sw:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","South-west"]};var Vv={katha:5,kprice:60,reg:10,floors:8,units:2,size:1200,extra:0,rate:2600,design:5,lift:35,util:15,other:0,cont:5,fee:0,owner:0,step:0,btot:0},jS=Object.keys(Vv);var is={garden:["\u099B\u09BE\u09A6\u09AC\u09BE\u0997\u09BE\u09A8","Rooftop garden",2],pool:["\u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u09AA\u09C1\u09B2","Swimming pool",2],hall:["\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF \u09B0\u09C1\u09AE","Community room",2],seat:["\u09AC\u09B8\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Seating area",1],bbq:["\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989","Barbecue",1],gym:["\u099C\u09BF\u09AE","Gym",1.2],play:["\u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09A6\u09C7\u09B0 \u0996\u09C7\u09B2\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Children\u2019s play area",1.2],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space",1],wash:["\u0995\u09BE\u09AA\u09A1\u09BC \u09B6\u09C1\u0995\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Drying area",1],solar:["\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2","Solar panels",1]},Np=i=>[...new Set(String(i||"").split(","))].filter(t=>Object.hasOwn(is,t));var dr={col:{white:["\u09B8\u09BE\u09A6\u09BE","#e9e4d8","#c9c2b2"],brick:["\u0987\u099F\u09C7\u09B0 \u09B2\u09BE\u09B2","#a65a40","#83422d"],wood:["\u0995\u09BE\u09A0\u09C7\u09B0 \u09AC\u09BE\u09A6\u09BE\u09AE\u09BF","#9a6b42","#76502f"],grey:["\u09A7\u09C2\u09B8\u09B0","#8d979b","#6c7579"],green:["\u09B8\u09AC\u09C1\u099C\u09BE\u09AD","#7f9a83","#617a66"]},ground:{park:"\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE",shop:"\u09A6\u09CB\u0995\u09BE\u09A8"}};var Yn=.3048,Cu=.092903,Eu=720,Gv="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Up=i=>String(i??"").replace(/[০-৯]/g,t=>Gv.indexOf(t)),An=i=>{let t=parseFloat(Up(i).replace(/,/g,""));return isFinite(t)&&t>0?t:0},ro={living:["\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0","Living"],dining:["\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0","Dining"],kitchen:["\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0","Kitchen"],bed:["\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedroom"],master:["\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u09AC\u09C7\u09A1","Master bed"],bath:["\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bath"],foyer:["\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"],corr:["\u0995\u09B0\u09BF\u09A1\u09B0","Passage"],store:["\u09B8\u09CD\u099F\u09CB\u09B0","Store"],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space"]},Fp={glass:["\u0995\u09BE\u099A\u09C7\u09B0","Glass"],steel:["\u09B2\u09CB\u09B9\u09BE\u09B0","Steel"],wall:["\u09A6\u09C7\u09AF\u09BC\u09BE\u09B2","Solid"]},Op={land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF (\u09AE\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09A1\u09CD\u09B0\u09CB\u09A8)",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF \u09AC\u09BE \u09A8\u0995\u09B6\u09BE",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE",draw:"\u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0\u09B0 \u0986\u0981\u0995\u09BE \u09AA\u09BE\u09A4\u09BE",other:"\u0985\u09A8\u09CD\u09AF"},Ws={glass:["\u09AB\u09BF\u0989\u099A\u09BE\u09B0 \u0997\u09CD\u09B2\u09BE\u09B8","Future Glass","\u09A2\u09C7\u0989 \u0996\u09C7\u09B2\u09BE\u09A8\u09CB \u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE, \u09AC\u09A1\u09BC \u0995\u09BE\u099A","Flowing balconies, tall glass"],green:["\u0997\u09CD\u09B0\u09BF\u09A8 \u099F\u09BE\u0993\u09AF\u09BC\u09BE\u09B0","Green Tower","\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC \u0997\u09BE\u099B, \u09AA\u09BE\u09A5\u09B0 \u0993 \u0995\u09BE\u09A0","Planted terraces, stone and wood"],classic:["\u0995\u09CD\u09B2\u09BE\u09B8\u09BF\u0995 \u09B2\u09BE\u0995\u09CD\u09B8\u09BE\u09B0\u09BF","Classic Luxury","\u0996\u09BF\u09B2\u09BE\u09A8 \u099C\u09BE\u09A8\u09BE\u09B2\u09BE, \u09AA\u09BE\u09A5\u09B0\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE","Arched windows, carved stone"],"":["\u09B8\u09BE\u09A7\u09BE\u09B0\u09A3","Standard","\u098F\u0996\u09A8\u0995\u09BE\u09B0 \u099A\u09C7\u09A8\u09BE \u09A8\u0995\u09B6\u09BE","The usual look"]},Hv={style:7,w:6,l:6,road:6,roadB:6,roadL:6,roadR:6,corner:1,face:2,beds:2,baths:2,balc:2,base:1,rail:5,rooms:700,map:60,pf:1,hid:1};function kp(i){let t=" "+Up(i).replace(/(\d),(?=\d)/g,"$1").replace(/[×✕]|(?<=\d)\s*[*]\s*(?=\d)/g,"x").replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC")+" ",e={c:{},b:{},d3:{},sched:{}},n=(...S)=>{for(let I of S){let R=t.match(I);if(R){let O=An(R[1]);if(O)return O}}return 0},s=S=>S.test(t),r="(?!\\s*(?:\u09A8\u09BE|\u09A8\u09C7\u0987|\u09A8\u09BE\u0987|\u09B9\u09AC\u09C7 \u09A8\u09BE|\u09A5\u09BE\u0995\u09AC\u09C7 \u09A8\u09BE|lagbe na|nai|hobe na|thakbe na))",o=S=>new RegExp("(?:"+S+")(?:\u0993|\u099F\u09BE|\u099F\u09BF)?"+r,"i").test(t),a="(?:\u09AB\u09C1\u099F|\u09AB\u09BF\u099F|feet|foot|fit|fut|ft|')",l="(?:\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE|tola|tala|storey|storied|stories|story|floors?)",h="(\\d+(?:\\.\\d+)?)",c=t.match(/(?:প্রজেক্ট(?:ের|র)?\s*নাম|প্রকল্পের\s*নাম|ভবনের\s*নাম|project(?:\s*er)?\s*na(?:me|m)|name|নাম|naam|nam)\s*(?:হলো|হবে|holo|hobe|is)?\s*[:=\-–]?\s*["“']?([^\n"”।,;]{2,60})/i);c&&(e.name=c[1].split(/[.।]\s/)[0].trim().replace(/\s+(?:হবে|hobe)$/i,""));for(let S of[...Dp].sort((I,R)=>R[1].length-I[1].length))if(t.includes(S[1].replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))||t.includes(S[1])||t.toLowerCase().includes(S[2].toLowerCase())){e.areaBn=S[1],e.areaEn=S[2];break}let f="(?:\u0995\u09BE\u09A0\u09BE|\u0995\u09BE\u09A0\u09BE\u09B0|katha|kattha|kata|kahta)",u="(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)?";c=t.match(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti)?\\s*"+f+"(?:\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|\u098F\u09B0|r|er))?\\s*(?:\u09A6\u09BE\u09AE|dam|price)?\\s*[:=]?\\s*"+h+"\\s*(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)","i")),c&&(e.c.kprice=An(c[1])*(/কোটি|crore|koti/i.test(c[2])?100:1)),e.c.katha=n(new RegExp(h+"\\s*"+f,"i"),new RegExp("(?:\u099C\u09AE\u09BF|land|jomi)\\s*[:=]?\\s*"+h+"\\s*"+f,"i"));let d=[["master","\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0\\s*(?:\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0)?|master\\s*(?:bed(?:room)?)?"],["bed","\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0|bed(?:room|rum)?"],["living","\u09A1\u09CD\u09B0\u09AF\u09BC\u09BF\u0982|\u09B2\u09BF\u09AD\u09BF\u0982|\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0|drawing|living|droing"],["dining","\u09A1\u09BE\u0987\u09A8\u09BF\u0982|\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0|dining"],["kitchen","\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0|\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE \u0998\u09B0|\u0995\u09BF\u099A\u09C7\u09A8|kitchen|kichen"],["bath","\u09AC\u09BE\u09A5(?:\u09B0\u09C1\u09AE)?|\u099F\u09AF\u09BC\u09B2\u09C7\u099F|bath(?:room)?|toilet|washroom"],["store","\u09B8\u09CD\u099F\u09CB\u09B0|store"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C(?:\u09C7\u09B0)?\\s*(?:\u0998\u09B0|\u099C\u09BE\u09AF\u09BC\u0997\u09BE)?|prayer|namaz"]],g=h+"\\s*"+a+"?\\s*(?:x|by|\u09AC\u09BE\u0987|bai)\\s*"+h,m=t,p=[];for(let S of t.matchAll(new RegExp("("+d.map(I=>I[1]).join("|")+")(?:\\s*(?:room|\u09B0\u09C1\u09AE|\u0998\u09B0))?\\s*(?:-?\\s*\\d\\s*(?=[:=(\u2013-]))?\\s*[:=\\-\u2013(]?\\s*"+g,"gi"))){let I=d.find(H=>new RegExp("^(?:"+H[1]+")$","i").test(S[1].trim()))?.[0],R=An(S[2]),O=An(S[3]);I&&R>=3&&O>=3&&R<=60&&O<=60&&(p.push(`${I} ${R}x${O}`),m=m.replace(S[0]," "))}p.length>1&&(e.d3.rooms=p.join(`
`));for(let S of m.matchAll(new RegExp(g,"gi"))){let I=An(S[1]),R=An(S[2]);if(I>=18&&R>=18&&I<=400&&R<=400){e.d3.w=I,e.d3.l=R;break}}c=m.match(new RegExp("(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B8\u09CD\u09A5|\u09B8\u09BE\u09AE\u09A8\u09C7|chowra|width|front)\\s*[:=]?\\s*"+h+"\\s*"+a+"(?!\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE\\s*|wide\\s*)?(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta))","i")),c&&!e.d3.w&&An(c[1])>=18&&(e.d3.w=An(c[1])),c=m.match(new RegExp("(?:\u09B2\u09AE\u09CD\u09AC\u09BE|\u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF|\u0997\u09AD\u09C0\u09B0|lomba|length|depth)\\s*[:=]?\\s*"+h+"\\s*"+a,"i")),c&&!e.d3.l&&An(c[1])>=18&&(e.d3.l=An(c[1]));for(let[S,I]of[["roadB","\u09AA\u09BF\u099B\u09A8\u09C7|\u09AA\u09C7\u099B\u09A8\u09C7|\u09AA\u09BF\u099B\u09A8\u09C7\u09B0|\u09AA\u09C7\u099B\u09A8\u09C7\u09B0|pisone|pichone|pechone|back(?:side)?|rear"],["roadR","\u09A1\u09BE\u09A8\u09C7|\u09A1\u09BE\u09A8\\s*(?:\u09AA\u09BE\u09B6\u09C7|\u09A6\u09BF\u0995\u09C7)|dane|dan\\s*(?:pashe|dike)|right(?:\\s*side)?"],["roadL","\u09AC\u09BE\u09AE\u09C7|\u09AC\u09BE\u09AE\\s*(?:\u09AA\u09BE\u09B6\u09C7|\u09A6\u09BF\u0995\u09C7)|\u09AC\u09BE\u0981\u09AF\u09BC\u09C7|bame|bam\\s*(?:pashe|dike)|left(?:\\s*side)?"]]){let R=m.match(new RegExp("(?:"+I+")(?:\u0993|o)?\\s*[:=]?\\s*"+h+"\\s*"+a+"?(?:\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|wide|er|\u098F\u09B0))?(?:\\s*(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta))?","i"));R&&An(R[1])>=4&&An(R[1])<=200&&(e.d3[S]=An(R[1]),m=m.replace(R[0]," "))}{let S=m.match(new RegExp("(?:\u09B8\u09BE\u09AE\u09A8\u09C7|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0|samne|front)\\s*[:=]?\\s*"+h+"\\s*"+a+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|wide)?\\s*(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta)","i"));S&&(e.d3.road=An(S[1]))}let x=t;t=m;let b="(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta|rastar)";e.d3.road||=n(new RegExp(h+"\\s*"+a+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B6\u09B8\u09CD\u09A4|wide|chowra|er)?\\s*(?:\u09AE\u09C7\u0987\u09A8|main|\u09AA\u09BE\u0995\u09BE|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0)?\\s*"+b,"i"),new RegExp(b+"\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|width)?\\s*[:=]?\\s*"+h+"\\s*"+a,"i")),e.d3.road>200&&(e.d3.road=0),t=x,o("\u0995\u09B0\u09CD\u09A8\u09BE\u09B0|\u0995\u09B0\u09CD\u09A3\u09BE\u09B0|corner|korner")&&!e.d3.roadL&&!e.d3.roadR&&(e.d3.roadR=e.d3.road?Math.round(e.d3.road*.8):16);for(let[S,I]of[["se","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09C2\u09B0\u09CD\u09AC|south[\\s-]*east"],["sw","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|south[\\s-]*west"],["s","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3|south|dokkhin|dokhin"],["n","\u0989\u09A4\u09CD\u09A4\u09B0|north|uttor"],["e","\u09AA\u09C2\u09B0\u09CD\u09AC|east|purbo"],["w","\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|west|poschim"]])if(new RegExp("(?:"+I+")\\s*(?:\u09AE\u09C1\u0996\u09C0|\u09AE\u09C1\u0996\u09BF|\u09AE\u09C1\u0996\u09CB|\u09AE\u09C1\u0996|\u09A6\u09BF\u0995|facing|face|mukhi|muki)","i").test(t)){e.d3.face=S;break}let w=n(/(?:g|জি)\s*\+\s*(\d+)/i,new RegExp("\u09A8\u09BF\u099A\\s*\u09A4\u09B2\u09BE\\s*(?:\\+|\u0993|\u098F\u09AC\u0982|\u09AC\u09BE\u09A6\u09C7)\\s*(\\d+)","i")),v=n(new RegExp("(\\d+)\\s*(?:\u099F\u09BF\\s*)?"+l+"(?!\\s*(?:\u0989\u09AA\u09B0\u09C7|\u0993\\s*\\d))","i"));w?e.c.floors=w:v>1&&(e.c.floors=v-1),e.c.units=n(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE\u09AF\u09BC|\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE\u09AF\u09BC|floor(?:\\s*e)?|tolay?|tola\\s*(?:te|y)?)\\s*(?:\u098F|e)?\\s*(\\d+)","i"),/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:ইউনিট|unit)s?/i,new RegExp("(\\d+)\\s*(?:\u099F\u09BF|\u099F\u09BE|ta|ti)?\\s*(?:\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F|flat)s?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE|floor|tola)","i")),e.c.units>12&&(e.c.units=0),e.c.size=n(/(\d{3,5})\s*(?:-\s*\d+\s*)?(?:বর্গ\s*ফুট|বর্গফিট|স্কয়ার\s*(?:ফুট|ফিট)|স্কয়ার\s*(?:ফুট|ফিট)|sq\.?\s*f(?:ee)?t|sqft|sft|square\s*f(?:ee|oo)?t|skf|borgo\s*fut)/i),e.c.size>9e3&&(e.c.size=0),e.d3.beds=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বেড|শোবার ঘর|bed)/i),e.d3.baths=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বাথ|টয়লেট|bath|toilet)/i),e.d3.balc=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বারান্দা|ব্যালকনি|balcon|baranda|verandah?)/i),e.b.lifts=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:লিফট|lift|elevator)/i)||(o("\u09B2\u09BF\u09AB\u099F|lift")?1:0),o("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F|\u09AC\u09C7\u09B8\u09AE\u09C7\u09A8\u09CD\u099F|basement")&&(e.d3.base="1"),o("\u09A6\u09CB\u0995\u09BE\u09A8|\u09B6\u09AA|shops?\\b|dokan|\u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F")?e.b.ground="shop":o("\u09AA\u09BE\u09B0\u09CD\u0995\u09BF\u0982|\u0997\u09CD\u09AF\u09BE\u09B0\u09C7\u099C|\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0|parking|garage")&&(e.b.ground="park");let y=[["garden","(?:\u099B\u09BE\u09A6|\u099B\u09BE\u09A6\u09C7)\\s*\u09AC\u09BE\u0997\u09BE\u09A8|\u09AC\u09BE\u0997\u09BE\u09A8|garden|bagan"],["pool","\u09B8\u09C1\u0987\u09AE\u09BF\u0982|swimming|swiming|\\bpool"],["hall","\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF|community|\u09B9\u09B2\\s*\u09B0\u09C1\u09AE"],["seat","\u09AC\u09B8\u09BE\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|seating|sitting"],["bbq","\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989|bbq|barbe[cq]ue"],["gym","\u099C\u09BF\u09AE|\\bgym"],["play","\u0996\u09C7\u09B2\u09BE\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|play\\s*(?:area|zone|ground)|khelar"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|prayer\\s*(?:space|area)|namaz"],["wash","\u0995\u09BE\u09AA\u09A1\u09BC\\s*\u09B6\u09C1\u0995\u09BE|drying"],["solar","\u09B8\u09CB\u09B2\u09BE\u09B0|solar"]].filter(([,S])=>o(S.replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))).map(S=>S[0]);y.length&&(e.b.roof=y.join(",")),s(/লাল\s*ইট|ইটের|brick|lal\s*it/i)?e.b.col="brick":s(/কাঠের|বাদামি|wood|badami|brown/i)?e.b.col="wood":s(/ধূসর|ছাই|gr[ae]y/i)?e.b.col="grey":s(/সবুজ(?:াভ)?\s*(?:রং|রঙ)|green\s*colou?r/i)?e.b.col="green":s(/সাদা|white|shada|sada/i)&&(e.b.col="white"),s(/(?:কাচ|কাঁচ|গ্লাস|glass|kach)(?:ের|er)?\s*(?:বারান্দা|রেলিং|ব্যালকনি|railing|balcon|baranda)/i)&&(e.d3.rail="glass");let M=(S,I=1)=>{let R=t.match(new RegExp(S+"\\s*(?:\u09AE\u09BE\u09A8\u09BF|money|\u09AE\u09C2\u09B2\u09CD\u09AF)?\\s*[:=]?\\s*"+h+"\\s*"+u,"i"));return R?An(R[1])*(/কোটি|crore|koti/i.test(R[2]||"")?100:1)/I:0};e.sched.book=M("(?:\u09AC\u09C1\u0995\u09BF\u0982|booking)"),e.sched.book>500&&(e.sched.book/=1e5),e.c.fee=M("(?:\u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8(?:\\s*\u099A\u09BE\u09B0\u09CD\u099C)?|\u09B8\u09C7\u09AC\u09BE|service(?:\\s*charge)?)"),e.c.fee>500&&(e.c.fee/=1e5),e.c.rate=n(new RegExp("(?:\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3|\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3 \u0996\u09B0\u099A|construction(?:\\s*cost)?|nirman)\\s*(?:\u0996\u09B0\u099A|khoroch|cost)?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF\\s*(?:\u09AC\u09B0\u09CD\u0997\\s*\u09AB\u09C1\u099F|\u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0\\s*\u09AB\u09BF\u099F)|per\\s*(?:sqft|sft))?\\s*[:=]?\\s*(\\d{4,5})","i")),e.sched.down=n(/(?:ডাউন\s*পেমেন্ট|down\s*payment|প্রথম\s*কিস্তি)\s*[:=]?\s*(\d+)\s*(?:%|শতাংশ|ভাগ|percent)/i),e.sched.months=n(/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:মাস(?:ে|ের)?|mas(?:er|e)?|months?|মাসিক)\s*(?:কিস্তি|kisti|instal)?/i,/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:কিস্তি|kisti|instal)/i),e.sched.months>12&&(e.sched.months=0);let _=[];for(let[S,I,R]of[["\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0|generator","\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0","Generator"],["\u09B8\u09BF\u09B8\u09BF\\s*(?:\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE|\u099F\u09BF\u09AD\u09BF)|cc\\s*(?:tv|camera)","\u09B8\u09BF\u09B8\u09BF \u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","CCTV"],["\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE|intercom","\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE","Intercom"],["\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8|\u0997\u09BE\u09B0\u09CD\u09A1|guard|security","\u09B8\u09BE\u09B0\u09CD\u09AC\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A4\u09CD\u09A4\u09BE","Security guard"],["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0|\u0985\u0997\u09CD\u09A8\u09BF|fire","\u0986\u0997\u09C1\u09A8 \u09A8\u09C7\u09AD\u09BE\u09A8\u09CB\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE","Fire safety"]])o(S.replace(/য়/g,"\u09AF\u09BC"))&&_.push([I,R]);_.length&&(e.featBn=_.map(S=>S[0]).join(`
`),e.featEn=_.map(S=>S[1]).join(`
`));for(let S of["c","b","d3","sched"])for(let I in e[S])e[S][I]?e[S][I]=String(e[S][I]):delete e[S][I];return e}var En=(i,t,e)=>Math.min(e,Math.max(t,i)),Ru=i=>i<620?[1,1,1]:i<900?[2,2,1]:i<1150?[3,2,2]:i<1750?[3,3,2]:i<2500?[4,4,3]:[5,5,3];function Wv(i,t,e){let n=String(i.rooms||"").split(`
`).map(B=>B.trim().match(/^(\w+)\s+([\d.]+)x([\d.]+)$/)).filter(B=>B&&ro[B[1]]).map(B=>({t:B[1],a:+B[2],b:+B[3]})),s=+i.size||1200,r=Ru(s),o=En(+i.beds||n.filter(B=>/bed|master/.test(B.t)).length||r[0],1,6),a=En(+i.baths||n.filter(B=>B.t==="bath").length||r[1],1,6),l={living:1.3,master:1.3,bed:1,dining:1.25,kitchen:.5,bath:.3,foyer:0,store:.2,pray:.3},h={living:3,master:3,bed:2.65,dining:2.6,kitchen:1.95,bath:1.35,foyer:1.2,store:1.2,pray:1.4},c=B=>{let z=n.findIndex(pt=>pt.t===B);z<0&&B==="master"&&(z=n.findIndex(pt=>pt.t==="bed"));let $=z<0?{}:n.splice(z,1)[0];return{a:$.a,b:$.b,t:B,s:$.a&&l[B]?En($.a*$.b/120,.2,3):l[B]}},f=B=>{let z=B.reduce((_t,at)=>_t+h[at.t],0),$=t-z,pt=B.reduce((_t,at)=>_t+at.s,0)||1,bt=0;for(let _t of B)_t.w=$>=0?h[_t.t]+$*_t.s/pt:h[_t.t]*t/z,_t.x=bt,bt+=_t.w;return $},u=[c("living")],d=o-1,g=o>=4&&t>=8.7?1:0;for(let B=0;B<g;B++)u.push(c("bed"));u.push(c("master")),f(u);let m=u[u.length-1],p=t-(m.x+1.05),x=a,b=En(e*.25,2.2,3.4),w=0,v=c("kitchen"),y=[v,c("foyer")];for(let B=0;B<d-g;B++)y.push(c("bed"));a>1&&(w=1,x--);let M=(e-b)*.51,_=0;for(x&&M>=3.3&&(_=1,x--),x&&p>=2.75&&(w++,x--);x-- >0;)y.splice(Math.max(2,y.length-1),0,c("bath"));f(y);let S=["store","pray"].filter(B=>n.some(z=>z.t===B)).map(c),I=Math.min(1.8,p/Math.max(1,w)),R=t-w*I-S.reduce((B,z)=>B+h[z.t],0),O=y.some(B=>B.t!=="foyer"&&Math.min(B.x+B.w,R)-B.x<1),H=(w||S.length)&&(O||w>1||S.length)?1.1:0;H&&(b=Math.max(b,2.5)),M=(e-b)*.51;let U=e-b-M,W=[],q=(B,z,$,pt,bt,_t)=>W.push({t:B.t,dim:B.a?[B.a,B.b]:null,x:z,y:$,w:pt,h:bt,r:_t});for(let B of u)q(B,B.x,0,B.w,U,0);q(c("dining"),0,U,R,b,1);let k=R;for(let B of S)q(B,k,U,h[B.t],b-H,1),k+=h[B.t];for(let B=0;B<w;B++)q(c("bath"),k,U,I,b-H,1),k+=I;H&&q({t:"corr"},R,U+b-H,t-R,H,1);let D=U+b;for(let B of y)if(B===v&&_){let z=M-En(M*.4,1.35,1.7);q(B,B.x,D,B.w,z,2),q(c("bath"),B.x,D+z,B.w,M-z,2)}else q(B,B.x,D,B.w,M,2);return W}function oo(i){let t=U=>An(i[U]),e=En(Math.round(t("floors"))||8,1,20),n=En(Math.round(t("units"))||2,1,8),s=t("size")||1200,r=t("w"),o=t("l"),a=t("katha"),l=(a||(r&&o?r*o/Eu:5))*Eu;r&&!o?o=l/r:o&&!r?r=l/o:r||(r=Math.round(Math.sqrt(l*.68)),o=l/r);let h=r*Yn,c=o*Yn,f=En(t("road")||20,8,100)*Yn,u=s*.85*Cu,d=2.7,g=Math.min(1,h*.07),m=h-2*g,p=c-2.9,x=null;for(let[U,W]of n===1?[[1,1]]:n===2?[[2,1],[1,2]]:[[Math.ceil(n/2),2]]){let q=En(U*Math.sqrt(u*.95),Math.min(m,5),m),k=U*W*u/q+d;k>p&&(q=Math.min(m,U*W*u/Math.max(3,p-d)),k=U*W*u/q+d);let D=k>p+.25||q>m+.1,B=q/U,z=(k-d)/W,$=Math.abs(Math.log(B/z))+(D?5:0);(!x||$<x.q)&&(x={c:U,r:W,W:q,D:Math.min(k,p),over:D,q:$,need:k*q})}let{c:b,r:w,W:v,D:y,over:M}=x,_=v/b,S=(y-d)/w,I=[];for(let U=0;U<n;U++){let W=w===2&&U>=b,q=W?U-b:U,k=W&&n%2&&b>1;I.push({i:U,u:String.fromCharCode(65+U),x:-v/2+q*_+(k?_/2*(b-(n-b)):0),z:W?-y/2:y/2,back:W,w:_,d:S,L:!k&&q===0,R:!k&&q===b-1})}let R=w===1?-y/2+d/2:0,O=t("roadR")||(i.corner==="1"&&!t("roadL")?f/Yn*.8:0),H={f,b:En(t("roadB"),0,100)*Yn,l:En(t("roadL"),0,100)*Yn,r:En(O,0,100)*Yn};return{style:Ws[i.style]?i.style:"",rd:H,w:r,l:o,katha:a||Math.round(r*o/Eu*10)/10,pw:h,pl:c,road:f,floors:e,units:n,size:s,c:b,r:w,W:v,D:y,fw:_,fd:S,st:d,cz:R,F:I,over:M,cover:Math.round(v*y/(h*c)*100),bz:(1.7-1.2)/-2,fh:3.05,gh:3.6,nb:i.balc===void 0||i.balc===""?2:En(+i.balc||0,0,4),rooms:Wv(i,_,S)}}var $v=i=>i.rooms.some(t=>/bed|master|living/.test(t.t)&&Math.min(t.w,t.h)<2.35);function Bp(i){let t=(a,l=i.units)=>oo({...i,size:a,units:l}),e=a=>{let l=0,h=0;for(let c=300;c<=6e3;c+=10){let f=t(c,a);if(f.over){if(c-l>200)break;continue}l=c,f.cover<=62&&(h=c)}return{max:l,good:h}},n=En(Math.round(An(i.units))||2,1,8),s=An(i.size),r=e(n),o=s?t(s):null;return{...r,u:n,size:s,ok:!o||!o.over,cover:o?.cover||0,tight:o?$v(o):!1,less:s&&o.over&&[...Array(n-1)].map((a,l)=>n-1-l).find(a=>!t(s,a).over)||0}}function $s(i,t){let e=Np(t).map(c=>({k:c,w:is[c][2]})).sort((c,f)=>f.w-c.w),n=.45,s=i.D/2-n,r=i.W/2-n,o=[{z0:i.cz+i.st/2+n,z1:s,L:[]}],a=[],l=[];i.r===2&&o.push({z0:-s,z1:i.cz-i.st/2-n,L:[]});for(let c of e)(c.k==="solar"||c.k==="wash"?o.at(-1):o.reduce((u,d)=>d.L.reduce((g,m)=>g+m.w,0)<u.L.reduce((g,m)=>g+m.w,0)?d:u)).L.push(c);let h=(c,f,u,d,g)=>{if(!c.length)return;if(c.length===1){let w={k:c[0].k,x:(f+u)/2,z:(d+g)/2,w:u-f-.3,d:g-d-.3};return void(Math.min(w.w,w.d)<1.9?l:a).push(w)}let m=c.reduce((w,v)=>w+v.w,0),p=0,x=0;for(;x<c.length-1&&(x===0||p+c[x].w<=m/2+.01);)p+=c[x++].w;let b=p/m;if(u-f>=g-d){let w=f+(u-f)*b;h(c.slice(0,x),f,w,d,g),h(c.slice(x),w,u,d,g)}else{let w=g-(g-d)*b;h(c.slice(0,x),f,u,w,g),h(c.slice(x),f,u,d,w)}};for(let c of o)h(c.L,-r,r,c.z0,c.z1);return{cells:a,small:l.map(c=>c.k)}}var Ai=i=>i.rooms.filter(t=>t.r===0).sort((t,e)=>(e.t==="living")-(t.t==="living")||(e.t==="master")-(t.t==="master")).slice(0,i.nb);function bs(i){let t=Ai(i),e=i.rooms.filter(s=>s.r===0).map(s=>{let r=t.includes(s),o=i.style==="glass"?.82:i.style==="green"?.74:0,a=s.w*(o||(r?.62:.5)),l=s.x+s.w/2-(i.style==="glass"?s.w*.03:0);return{a:l-a/2,b:l+a/2,lo:o||r?.06:i.style?.4:.85,hi:o?2.62:r?2.35:2.3,k:"win",bal:r,r:s}}),n=s=>i.rooms.filter(r=>s?r.x+r.w>i.fw-.05:r.x<.05).map(r=>{let o=r.t==="bath"?.55:r.t==="kitchen"?1:r.t==="corr"?.6:i.style&&i.style!=="classic"?Math.min(2.7,r.h*.68):Math.min(1.6,r.h*.46),a=r.y+r.h/2,l=i.style&&i.style!=="classic";return{a:a-o/2,b:a+o/2,lo:r.t==="bath"?1.55:r.t==="kitchen"?1.1:l?.06:i.style?.4:.85,hi:l?2.62:2.3,k:"win",r}});return{front:e,L:n(0),R:n(1)}}function Xs(i,t){let e=i.rooms,n=.02,s=e.find(m=>m.t==="dining"),r=bs(i),o=[],a=(m,p)=>{let x=Math.min(m.x+m.w,p.x+p.w)-Math.max(m.x,p.x),b=Math.min(m.y+m.h,p.y+p.h)-Math.max(m.y,p.y);if(x>.92&&(Math.abs(m.y+m.h-p.y)<n||Math.abs(p.y+p.h-m.y)<n))return{ax:"u",at:Math.abs(m.y+m.h-p.y)<n?p.y:m.y,a:Math.max(m.x,p.x),b:Math.max(m.x,p.x)+x};if(b>.92&&(Math.abs(m.x+m.w-p.x)<n||Math.abs(p.x+p.w-m.x)<n))return{ax:"v",at:Math.abs(m.x+m.w-p.x)<n?p.x:m.x,a:Math.max(m.y,p.y),b:Math.max(m.y,p.y)+b}},l=(...m)=>e.filter(p=>m.includes(p.t)),h=e.find(m=>m.t==="master"),c=e.filter(m=>m.t==="bath").length,f=0;for(let m of e){if(m===s)continue;let p=m.t==="bath"&&c>1&&m.r===1&&!f&&h&&m.x+m.w>i.fw-.1,x=p?(f=1,[h]):m.t==="bath"?[...l("corr","foyer","dining"),...l("bed"),...e]:[s,...l("corr","foyer","living"),...e.filter(b=>b.t!=="bath"),...e];for(let b of x){if(!b||b===m)continue;let w=a(m,b);if(w){let v=w.b-w.a,y=m.t==="corr"?v:m.t==="living"?En(v-2.8,1.1,2.4):m.t==="foyer"?v-.12:0,M=Math.min(v-.1,y||(m.t==="bath"?.76:.9)),_=m.t==="living"?w.b-.2-M/2:y||m.t==="bath"?(w.a+w.b)/2:w.a+.22+M/2;o.push({ax:w.ax,at:w.at,a:_-M/2,b:_+M/2,k:y?"open":"door",r:m,q:b,full:m.t==="corr"});break}}}let u=e.find(m=>m.t==="foyer")||e.filter(m=>m.r===2)[0]||s;o.push({ax:"u",at:i.fd,a:u.x+u.w/2-.5,b:u.x+u.w/2+.5,k:"main",r:u});let d=[],g=(m,p,x,b,w)=>{let v=d.find(y=>y.ax===m&&Math.abs(y.at-p)<n&&Math.min(y.b,b)-Math.max(y.a,x)>-.01);v?(v.a=Math.min(v.a,x),v.b=Math.max(v.b,b)):d.push({ax:m,at:p,a:x,b,out:w})};g("u",0,0,i.fw,1),g("u",i.fd,0,i.fw,1),g("v",0,0,i.fd,1),g("v",i.fw,0,i.fd,1);for(let m of e)m.y>n&&g("u",m.y,m.x,m.x+m.w),m.x>n&&g("v",m.x,m.y,m.y+m.h);for(let m of d)m.holes=o.filter(p=>p.ax===m.ax&&Math.abs(p.at-m.at)<n&&p.a>=m.a-n&&p.b<=m.b+n).map(p=>({a:p.a,b:p.b,lo:0,hi:p.full?2.87:p.k==="open"?2.35:2.13,k:"gap",d:p})),m.out&&m.holes.push(...m.ax==="u"?m.at===0?r.front:[]:m.at===0?t.L?r.L:[]:t.R?r.R:[]);return{lines:d,doors:o}}function qs(i){let t=[],e=i.W/2-.2,n=i.D/2-.2,s=(h,c)=>Math.min(c,Math.max(-c,h)),r=(h,c)=>{h=s(h,e),c=s(c,n),t.some(f=>Math.abs(f.x-h)<1.7&&Math.abs(f.z-c)<1.7)||t.push({x:+h.toFixed(2),z:+c.toFixed(2)})},o=i.rooms.find(h=>h.t==="dining").y,a=i.rooms.find(h=>h.r===2).y;for(let h of[-e,e])for(let c of[-n,n,i.cz+i.st/2,i.cz-i.st/2])r(h,c);for(let h of i.F){let c=d=>h.back?h.z+d:h.z-d,f=d=>[...new Set([0,...i.rooms.filter(g=>g.r===d).map(g=>+(g.x+g.w).toFixed(3))])].sort((g,m)=>g-m),u=d=>f(d).filter((g,m,p)=>!m||m===p.length-1||g>2.3&&i.fw-g>2.3);for(let d of u(0))r(h.x+d,c(0)),r(h.x+d,c(o));for(let d of u(2))r(h.x+d,c(i.fd)),i.fd>8.5&&r(h.x+d,c(a))}let l=h=>[...new Set(t.map(c=>c[h]))].sort((c,f)=>c-f);return{P:t,X:l("x"),Z:l("z")}}var ao=i=>2*Math.max(1,Math.round((i.W-2.6)/6.8));function lo(i,t){let e=qs(i).P,n=i.W/2,s=i.D/2,r=[],o=t.ground==="shop",a=(l,h)=>!e.some(c=>Math.abs(c.x-l)<1.16&&Math.abs(c.z-h)<2.4)&&!r.some(c=>Math.abs(c.x-l)<2.35&&Math.abs(c.z-h)<4.7)&&!(Math.abs(l)<2.5&&h>i.cz)&&Math.abs(h-i.cz)>i.st/2+2.25;for(let l of[s-2.5,s-7.4,-s+2.5,-s+7.4])if(!(o&&l>s-7.3))for(let h=-n+1.15;h<=n-1.1;h+=.15)Math.abs(l)<s-2&&a(h,l)&&r.push({x:+h.toFixed(2),z:l,back:l<0});return r}var zp=i=>350+24*i+235;function Iu(i,t){let e=350+24*t,n=(o,a)=>En((i-o)/(a-o),0,1),s=[[0,"\u099C\u09AE\u09BF \u09A6\u09C7\u0996\u09BE \u0993 \u0995\u09BE\u0997\u099C \u09AF\u09BE\u099A\u09BE\u0987","Seeing the land, checking papers"],[35,"\u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09A6\u09C7\u09B0 \u099A\u09C1\u0995\u09CD\u09A4\u09BF","Agreement between share owners"],[90,"\u099C\u09AE\u09BF \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF, \u09B8\u09AC\u09BE\u09B0 \u09A8\u09BE\u09AE\u09C7","Land registered in every owner\u2019s name"],[105,"\u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0993 \u09A8\u0995\u09B6\u09BE","Soil test and design"],[150,"\u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","Waiting for RAJUK approval"],[240,"\u09A0\u09BF\u0995\u09BE\u09A6\u09BE\u09B0 \u0993 \u09B8\u09BE\u0987\u099F \u09A4\u09C8\u09B0\u09BF","Contractor and site set-up"],[260,"\u09AA\u09BE\u0987\u09B2\u09BF\u0982","Piling"],[310,"\u09AD\u09BF\u09A4 \u0993 \u0997\u09CD\u09B0\u09C7\u09A1 \u09AC\u09BF\u09AE","Foundation and grade beams"],[350,"\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC \u099B\u09BE\u09A6 \u09A2\u09BE\u09B2\u09BE\u0987","Casting floor by floor"],[e,"\u0987\u099F\u09C7\u09B0 \u0997\u09BE\u0981\u09A5\u09C1\u09A8\u09BF \u09B6\u09C7\u09B7 \u0995\u09B0\u09BE","Finishing the brickwork"],[e+20,"\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE, \u09AA\u09BE\u09A8\u09BF \u0993 \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8, \u09AA\u09CD\u09B2\u09BE\u09B8\u09CD\u099F\u09BE\u09B0","Wiring, plumbing and plaster"],[e+80,"\u099F\u09BE\u0987\u09B2\u09B8, \u09A6\u09B0\u099C\u09BE, \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Tiles, doors and windows"],[e+130,"\u09B0\u0982, \u09AB\u09BF\u099F\u09BF\u0982\u09B8 \u0993 \u09B2\u09BF\u09AB\u099F","Paint, fittings and lift"],[e+185,"\u09AC\u09B8\u09AC\u09BE\u09B8 \u09B8\u09A8\u09A6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u09A6\u09B2\u09BF\u09B2","Occupancy certificate and flat deeds"],[e+235,"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C1\u099D\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0993\u09AF\u09BC\u09BE","Handover"]],r=0;for(;r<s.length-1&&i>=s[r+1][0];)r++;return{t:s[r].slice(1),pile:n(255,310),base:n(305,345),frame:i<335?0:En((i-326)/24,0,t+1),skin:En((i-430)/Math.max(24,e+20-430),0,1)*(t+1),win:n(e+85,e+125),paint:n(e+130,e+172),roof:n(e+150,e+200)}}function Vp(i,t){let e={};for(let n in Hv)i.d3?.[n]&&(e[n]=i.d3[n]);for(let n of["katha","floors","units","size"])e[n]=i.c?.[n]||i.b?.[n]||"";for(let n of["col","ground","roof","lifts"])e[n]=i.b?.[n]||"";return e.imgs=i.d3?.imgs||[],e.walls=i.d3?.walls||"",e.crop=i.d3?.crop||"",e.start=i.sched?.start||"",Object.assign(e,t)}var Ge=256,Ic=i=>()=>(i=i*16807%2147483647)/2147483647,fa=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},sn=(i,t)=>(i%t+t)%t;function Pu(i,t,e){let n=new Float32Array(Ge*Ge),s=1,r=0;for(let o=0;o<t;o++){let a=i<<o,l=Ic(e+o*77),h=new Float32Array(a*a);for(let f=0;f<h.length;f++)h[f]=l();let c=Ge/a;for(let f=0;f<Ge;f++){let u=f/c,d=u|0,g=u-d,m=g*g*(3-2*g),p=d%a*a,x=(d+1)%a*a;for(let b=0;b<Ge;b++){let w=b/c,v=w|0,y=w-v,M=y*y*(3-2*y),_=v%a,S=(v+1)%a;n[f*Ge+b]+=s*((h[p+_]*(1-M)+h[p+S]*M)*(1-m)+(h[x+_]*(1-M)+h[x+S]*M)*m)}}r+=s,s*=.55}for(let o=0;o<n.length;o++)n[o]/=r;return n}var Xv=null,Gp=()=>Xv||={a:Pu(4,5,11),b:Pu(32,3,23),c:Pu(8,4,37),w:Ic(5)};function Cn(i){let t=fa(Ge),e=t.getContext("2d"),n=e.createImageData(Ge,Ge),s=n.data,{a:r,b:o,c:a}=Gp(),l=(h,c)=>{let f=Math.sin(h*127.1+c*311.7)*43758.5;return f-Math.floor(f)};for(let h=0;h<Ge;h++)for(let c=0;c<Ge;c++){let f=h*Ge+c,u=i(c/Ge,h/Ge,r[f],o[f],a[f],l,r,f),d=f*4;typeof u=="number"?s[d]=s[d+1]=s[d+2]=u:(s[d]=u[0],s[d+1]=u[1],s[d+2]=u[2]),s[d+3]=255}return e.putImageData(n,0,0),t}var qv={plaster:()=>Cn((i,t,e,n,s)=>216+e*34+(n-.5)*22),clean:()=>Cn((i,t,e,n,s)=>232+e*14+(n-.5)*12),stain:()=>Cn((i,t,e,n,s)=>{let r=Math.max(0,e-.5)*2;return 218+s*30-r*42+(n-.5)*16}),conc:()=>Cn((i,t,e,n,s)=>{let r=Math.abs(sn(t*2,1)-.5)>.492?34:0;return 182+e*62+(n-.5)*34-r}),clad:()=>Cn((i,t,e,n,s,r)=>{let a=Math.floor(t*8),l=a%2*.25,h=2,c=Math.floor((i+l)*h),f=sn((i+l)*h,1);return sn(t*8,1)<.07||f<.012?96:186+r(c%h,a)*52+(n-.5)*40+(s-.5)*24}),asphalt:()=>Cn((i,t,e,n,s,r)=>{let o=r(Math.floor(i*256),Math.floor(t*256));return 178+e*40+(n-.5)*46+(o>.93?38:o<.08?-40:0)}),paver:()=>Cn((i,t,e,n,s,r)=>{let a=Math.floor(t*8),l=4,h=a%2*.125,c=Math.floor((i+h)*l),f=sn((i+h)*l,1);return sn(t*8,1)<.09||f<.045?128:192+r(c%l,a)*48+(n-.5)*34}),grass:()=>Cn((i,t,e,n,s,r)=>{let o=r(Math.floor(i*256),Math.floor(t*256)),a=.62+e*.4+(n-.5)*.7+(o-.5)*.34;return[230*a+e*16,236*a,205*a]}),soil:()=>Cn((i,t,e,n,s,r)=>{let o=r(Math.floor(i*200),Math.floor(t*200)),a=150+e*70+(n-.5)*60+(o>.96?40:o<.05?-44:0);return[a,a*.97,a*.92]}),marble:()=>Cn((i,t,e,n,s,r,o,a)=>{let h=sn(i*2,1),c=sn(t*2,1),f=h<.012||c<.012,u=Math.abs(Math.sin((e*5+s*2+r(Math.floor(i*2),Math.floor(t*2))*3)*3.14));return f?186:236+(s-.5)*16-Math.pow(1-u,9)*34}),stone2:()=>Cn((i,t,e,n,s)=>{let r=Math.min(sn(i,1),sn(t,1)),o=(e-.5)*1.7+(s-.5)*.35,a=Math.abs(Math.sin((i*1+t*2)*Math.PI+o*5)),l=Math.pow(1-a,26)*(.35+s*.5);return r<.004?200:236+(e-.5)*20+(n-.5)*5-l*46}),tiles:()=>Cn((i,t,e,n,s,r)=>{let a=sn(i*4,1),l=sn(t*4,1);return a<.03||l<.03?176:232+r(Math.floor(i*4),Math.floor(t*4))*16+(n-.5)*8}),planks:()=>Cn((i,t,e,n,s,r,o,a)=>{let h=Math.floor(t*8),c=r(h,3),f=2,u=Math.floor(sn(i+c,1)*f),d=sn((i+c)*f,1),g=sn(t*8,1),m=o[Math.floor(sn(t*5+h*.13,1)*Ge)*Ge+Math.floor(sn(i*.7+h*.3,1)*Ge)];return g<.035||d<.006?120:186+r(u,h)*42+(m-.5)*64+(n-.5)*14}),wood:()=>Cn((i,t,e,n,s,r,o)=>{let a=o[Math.floor(sn(t*6,1)*Ge)*Ge+Math.floor(i*Ge)],l=.5+.5*Math.sin((t*22+e*5)*6.283);return 178+a*52+l*18+(n-.5)*12}),cloth:()=>Cn((i,t,e,n)=>220+Math.sin(i*32*6.283)*Math.sin(t*32*6.283)*16+(e-.5)*26+(n-.5)*14),water:()=>Cn((i,t,e,n,s)=>{let r=Math.pow(1-Math.abs(s-.5)*2,7);return[196+r*59,214+r*41,222+r*33]}),cell:()=>Cn((i,t,e,n,s)=>{let r=sn(i*6,1),o=sn(t*6,1);return r<.05||o<.05?255:120+s*26}),rug:()=>Cn((i,t,e,n,s,r)=>{let o=Math.abs(sn(i*4,1)-.5)+Math.abs(sn(t*4,1)-.5);return(o<.2?252:o<.3?150:205)+(n-.5)*34})};function Yv(){let i=fa(256),t=i.getContext("2d"),e=Ic(91);for(let n=0;n<120;n++){let s=e()*6.283,r=Math.sqrt(e())*100,o=128+Math.cos(s)*r,a=128+Math.sin(s)*r,l=13+e()*13,h=120+e()*110+n/120*25;t.save(),t.translate(o,a),t.rotate(e()*6.283),t.fillStyle=`rgb(${h*.95|0},${Math.min(255,h*1.03)|0},${h*.82|0})`,t.beginPath(),t.moveTo(-l,0),t.quadraticCurveTo(0,-l*.62,l,0),t.quadraticCurveTo(0,l*.62,-l,0),t.fill(),t.strokeStyle="rgba(255,255,220,.25)",t.lineWidth=1,t.beginPath(),t.moveTo(-l,0),t.lineTo(l,0),t.stroke(),t.restore()}return i}var Zv={};function Hp(i,t,e=t){let n=new Ji(Zv[i]||=i==="leaf"?Yv():qv[i]());return n.colorSpace=ln,n.wrapS=n.wrapT=Br,n.repeat.set(1/t,1/e),n.anisotropy=8,n}function Wp(i,t,e,n){let o=fa(1024,512),a=o.getContext("2d"),l=a.createLinearGradient(0,0,0,512/2);l.addColorStop(0,i),l.addColorStop(.55,t[0]),l.addColorStop(1,t[1]),a.fillStyle=l,a.fillRect(0,0,1024,512/2),n||a.drawImage($p(),0,0,1024,512/2),a.fillStyle=e,a.fillRect(0,512/2,1024,512/2);let h=Ic(8);for(let f=0;f<1024;){let u=16+h()*34,d=8+h()*46,g=n?26+h()*14:126+h()*60;if(a.fillStyle=`rgb(${g|0},${g*1.01|0},${g*1.02|0})`,a.fillRect(f,512/2-d,u,d+3),n)for(let m=0;m<7;m++)h()<.6&&(a.fillStyle="#ffcf87",a.fillRect(f+h()*u,512/2-h()*d,2,3));f+=u+h()*5}let c=new Ji(o);return c.colorSpace=ln,c.mapping=cr,c}var Lu=null;function $p(){if(Lu)return Lu;let{a:i,c:t}=Gp(),e=1024,n=256,s=fa(e,n),r=s.getContext("2d"),o=r.createImageData(e,n),a=(l,h,c)=>{let f=sn(h,1)*Ge,u=sn(c,1)*Ge,d=f|0,g=u|0,m=f-d,p=u-g,x=(d+1)%Ge,b=(g+1)%Ge;return(l[g*Ge+d]*(1-m)+l[g*Ge+x]*m)*(1-p)+(l[b*Ge+d]*(1-m)+l[b*Ge+x]*m)*p};for(let l=0;l<n;l++){let h=1-l/n,c=1/Math.max(.12,h);for(let f=0;f<e;f++){let u=f/e,d=a(i,u*2,l/n*1.6*Math.min(3,c)*.6)*.68+a(t,u*4,l/n*3)*.32,g=Math.min(1,Math.max(0,(d-.49)*5))*Math.min(1,h*9)*Math.min(1,(1-h)*5),m=(l*e+f)*4;o.data[m]=o.data[m+1]=o.data[m+2]=255-Math.max(0,d-.62)*160,o.data[m+3]=g*215}}return r.putImageData(o,0,0),Lu=s}var Xp=()=>{let i=fa(128),t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,222,170,.8)"),e.addColorStop(.4,"rgba(255,205,145,.24)"),e.addColorStop(1,"rgba(255,180,100,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Ji(i);return n.colorSpace=ln,n},qp=()=>{let i=new Ji($p());return i.colorSpace=ln,i};var Jv={wood:1,wood2:1,trunk:1},Kv={sofa:1,bed:1,quilt:1,cloth:1},jv={leaf:1,leaf2:1},ss=(()=>{let i=4242;return()=>(i=i*16807%2147483647)/2147483647})(),Qv=[[0,1,0,[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[0,-1,0,[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[0,0,1,[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[0,0,-1,[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],[1,0,0,[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[-1,0,0,[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]]],hn=class{constructor(t){this.M=t,this.q={}}k(t){return this.q[t]||={p:[],n:[],t:[],i:[]}}box(t,e,n,s,r,o,a,l=0){if(r<.004||o<.004||a<.004)return this;if(jv[t])return this.puff(t,e,n+o/2,s,r*.62,o*.6,a*.62,Math.round(Yp(r*o*60,10,40)),Math.min(r,o)*.55);if(Kv[t]&&Math.min(r,o,a)>.055)return this.rbox(t,e,n,s,r,o,a,Math.min(.09,Math.min(r,o,a)*.42),l);let h=this.k(t),c=Math.cos(l),f=Math.sin(l),u=e*c-s*f,d=e*f+s*c,g=Jv[t];for(let[m,p,x,b]of Qv){let w=h.p.length/3,v=g&&(p?a>r:o>(m?a:r));for(let[y,M,_]of b){let S=(y-.5)*r,I=(_-.5)*a,R=m?d+I:u+S,O=p?d+I:n+M*o;h.p.push(e+S*c+I*f,n+M*o,s-S*f+I*c),h.n.push(m*c+x*f,p,-m*f+x*c),v?h.t.push(O,R):h.t.push(R,O)}h.i.push(w,w+1,w+2,w,w+2,w+3)}return this}rbox(t,e,n,s,r,o,a,l,h=0){let c=this.k(t),f=Math.cos(h),u=Math.sin(h),d=[r/2,o/2,a/2],g=n+o/2;for(let m=0;m<3;m++)for(let p of[-1,1]){let x=(m+1)%3,b=(m+2)%3,w=c.p.length/3,v=[-d[x],-d[x]+l,d[x]-l,d[x]],y=[-d[b],-d[b]+l,d[b]-l,d[b]];for(let M=0;M<4;M++)for(let _=0;_<4;_++){let S=[0,0,0];S[m]=p*d[m],S[x]=v[_],S[b]=y[M];let I=S.map((k,D)=>Yp(k,-d[D]+l,d[D]-l)),R=S.map((k,D)=>k-I[D]),O=Math.hypot(...R)||1,H=R.map(k=>k/O),U=I[0]+H[0]*l,W=I[1]+H[1]*l,q=I[2]+H[2]*l;c.p.push(e+U*f+q*u,g+W,s-U*u+q*f),c.n.push(H[0]*f+H[2]*u,H[1],-H[0]*u+H[2]*f),c.t.push(S[x],S[b])}for(let M=0;M<3;M++)for(let _=0;_<3;_++){let S=w+M*4+_;p>0?c.i.push(S,S+1,S+5,S,S+5,S+4):c.i.push(S,S+5,S+1,S,S+4,S+5)}}return this}puff(t,e,n,s,r,o,a,l,h){let c=this.k(t);this.M.lite&&(l=Math.max(6,Math.round(l*.55)),h*=1.25);for(let f=0;f<l;f++){let u=ss()*6.283,d=Math.acos(1-2*ss()),g=.45+.55*Math.sqrt(ss()),m=Math.sin(d)*Math.cos(u),p=Math.cos(d),x=Math.sin(d)*Math.sin(u),b=e+m*r*g,w=n+p*o*g,v=s+x*a*g,y=ss()-.5,M=ss()-.5,_=ss()-.5,S=Math.hypot(y,M,_)||1;y/=S,M/=S,_/=S;let I=m+(ss()-.5)*1.3,R=p+(ss()-.5)*1.3,O=x+(ss()-.5)*1.3,H=M*O-_*R,U=_*I-y*O,W=y*R-M*I;S=Math.hypot(H,U,W)||1,H/=S,U/=S,W/=S;let q=h*(.75+ss()*.5),k=m,D=p*.8+.45,B=x;S=Math.hypot(k,D,B)||1;let z=c.p.length/3;for(let[$,pt]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.p.push(b+(y*$+H*pt)*q,w+(M*$+U*pt)*q,v+(_*$+W*pt)*q),c.n.push(k/S,D/S,B/S),c.t.push(($+1)/2,(pt+1)/2);c.i.push(z,z+1,z+2,z,z+2,z+3,z,z+2,z+1,z,z+3,z+2)}return this}loft(t,e,n,s,r,o=0){let a=this.k(t),l=Math.cos(o),h=Math.sin(o),c=a.p.length/3,f=[],u=12,d=([M,_,S,I,R=.86])=>{let O=I-S,H=Math.min(.16,O*.3),U=_*R;return[[-_+H,S],[_-H,S],[_,S+H],[_,S+O*.5],[U+.02,I-H],[U-H,I],[H-U,I],[-U-.02,I-H],[-_,S+O*.5],[-_,S+H]].map(W=>[...W,M])},g=[[e[0][0],e[0][1]*.02,(e[0][2]+e[0][3])/2,(e[0][2]+e[0][3])/2+.01],...e,[e[e.length-1][0],.01,(e[e.length-1][2]+e[e.length-1][3])/2,(e[e.length-1][2]+e[e.length-1][3])/2+.01]].map(d),m=10,p=g.flat(),x=p.map(()=>[0,0,0]),b=[];for(let M=0;M+1<g.length;M++)for(let _=0;_<m;_++){let S=M*m+_,I=M*m+(_+1)%m,R=S+m,O=I+m;b.push([S,R,I],[I,R,O])}let w=(M,_,S)=>{let I=_.map((O,H)=>O-M[H]),R=S.map((O,H)=>O-M[H]);return[I[1]*R[2]-I[2]*R[1],I[2]*R[0]-I[0]*R[2],I[0]*R[1]-I[1]*R[0]]};for(let M of b){let _=w(p[M[0]],p[M[1]],p[M[2]]);for(let S of M)for(let I=0;I<3;I++)x[S][I]+=_[I]}let v=x[m+3],y=v[0]>=0?1:-1;p.forEach((M,_)=>{let S=x[_],I=(Math.hypot(...S)||1)*y;a.p.push(n+M[0]*l+M[2]*h,s+M[1],r-M[0]*h+M[2]*l),a.n.push((S[0]*l+S[2]*h)/I,S[1]/I,(-S[0]*h+S[2]*l)/I),a.t.push(M[2],M[0])});for(let M of b)y>0?a.i.push(c+M[0],c+M[1],c+M[2]):a.i.push(c+M[0],c+M[2],c+M[1]);return this}poly(t,e,n,s,r="y"){let o=this.k(t),a=e.length,l=0;for(let m=0;m<a;m++){let[p,x]=e[m],[b,w]=e[(m+1)%a];l+=p*w-b*x}let h=l<0?[...e].reverse():e,c=(m,p,x,b,w,v)=>{r==="y"?(o.p.push(m,x,p),o.n.push(b,v,w)):(o.p.push(m,p,x),o.n.push(b,w,v)),o.t.push(v?m:m+p,v?p:x)},f=(m,p,x,b)=>r==="y"===b?o.i.push(m,x,p):o.i.push(m,p,x),u=qo.triangulateShape(h.map(([m,p])=>new le(m,p)),[]);for(let[m,p]of[[n+s,1],[n,-1]]){let x=o.p.length/3;for(let[b,w]of h)c(b,w,m,0,0,p);for(let[b,w,v]of u)f(x+b,x+w,x+v,p>0)}let d=h.map((m,p)=>{let x=h[(p+1)%a],b=Math.hypot(x[0]-m[0],x[1]-m[1])||1;return[(x[1]-m[1])/b,-(x[0]-m[0])/b]}),g=(m,p)=>m[0]*p[0]+m[1]*p[1]>.75?[(m[0]+p[0])/2,(m[1]+p[1])/2]:m;for(let m=0;m<a;m++){let p=d[m],x=g(p,d[(m+a-1)%a]),b=g(p,d[(m+1)%a]),w=h[m],v=h[(m+1)%a],y=o.p.length/3;c(w[0],w[1],n,...x,0),c(v[0],v[1],n,...b,0),c(v[0],v[1],n+s,...b,0),c(w[0],w[1],n+s,...x,0),f(y,y+1,y+2,!0),f(y,y+2,y+3,!0)}return this}strip(t,e,n,s,r){let o=this.k(t),a=e.length,l=r?a:a-1,h=0;for(let c=0;c<l;c++){let[f,u]=e[c],[d,g]=e[(c+1)%a],m=Math.hypot(d-f,g-u)||1,p=(g-u)/m,x=-(d-f)/m;for(let b of[1,-1]){let w=o.p.length/3;for(let[v,y,M,_]of[[f,u,n,h],[d,g,n,h+m],[d,g,n+s,h+m],[f,u,n+s,h]])o.p.push(v,M,y),o.n.push(p*b,0,x*b),o.t.push(_,M);b>0?o.i.push(w,w+2,w+1,w,w+3,w+2):o.i.push(w,w+1,w+2,w,w+2,w+3)}h+=m}return this}ring(t,e,n,s,r,o=.05){let a=f=>Array.from({length:36},(u,d)=>[e+Math.cos(d/18*Math.PI)*f,s+Math.sin(d/18*Math.PI)*f]);this.strip(t,a(r),n,o,!0),this.strip(t,a(r-o),n,o,!0);let l=this.k(t),h=a(r),c=a(r-o);for(let f of[1,-1])for(let u=0;u<36;u++){let d=l.p.length/3,g=(u+1)%36;for(let m of[h[u],h[g],c[g],c[u]])l.p.push(m[0],n+(f>0?o:0),m[1]),l.n.push(0,f,0),l.t.push(0,0);l.i.push(d,d+1,d+2,d,d+2,d+3,d,d+2,d+1,d,d+3,d+2)}return this}palm(t,e,n=1,s=0){let r=4.6*n;for(let l=0;l<7;l++)this.cyl("trunk",t+.05*l*l*.12*n,s+r*l/7,e,(.17-l*.011)*n,r/7+.02,(.15-l*.011)*n,9);let o=t+.05*49*.12*n,a=this.k("leaf2");for(let l=0;l<15;l++){let h=l*2.4+t,c=.3+l%3*.38,f=(1.9+l%2*.3)*n,u=Math.cos(h),d=Math.sin(h),g=null;for(let m=0;m<=5;m++){let p=m/5,x=f*p,b=s+r+(c*p*1.5-1.55*p*p)*n,w=.34*n*Math.sin(Math.PI*Math.min(1,p*.85+.12)),v=a.p.length/3;for(let y of[-1,0,1])a.p.push(o+u*x-d*w*y,b-Math.abs(y)*w*.45,e+d*x+u*w*y),a.n.push(u*.2-d*y*.4,.85,d*.2+u*y*.4),a.t.push(y*.5+.5,p*2.2);if(g!==null)for(let y of[0,1])a.i.push(g+y,g+y+1,v+y+1,g+y,v+y+1,v+y,g+y,v+y+1,g+y+1,g+y,v+y,v+y+1);g=v}}return this}cable(t,e,n,s,r=.02){let a=this.k(t),l=null;for(let h=0;h<=9;h++){let c=h/9,f=[e[0]+(n[0]-e[0])*c,e[1]+(n[1]-e[1])*c-s*4*c*(1-c),e[2]+(n[2]-e[2])*c],u=a.p.length/3;for(let[d,g]of[[0,r],[r,-r*.6],[-r,-r*.6]])a.p.push(f[0],f[1]+g,f[2]+d),a.n.push(0,Math.sign(g),d?Math.sign(d):0),a.t.push(0,0);if(l!==null)for(let d=0;d<3;d++){let g=(d+1)%3;a.i.push(l+d,u+d,l+g,l+g,u+d,u+g,l+d,l+g,u+d,l+g,u+g,u+d)}l=u}return this}wheel(t,e,n,s,r,o=0){let a=Math.cos(o),l=Math.sin(o);for(let[h,c,f]of[["black",s,r],["silver",s*.58,r+.02]]){let u=this.k(h),d=u.p.length/3,g=16,m=(p,x,b,w,v,y)=>{u.p.push(t+p*a+b*l,e+x,n-p*l+b*a),u.n.push(w*a+y*l,v,-w*l+y*a),u.t.push(x,b)};for(let p=0;p<=g;p++){let x=p/g*6.28319,b=Math.cos(x),w=Math.sin(x);if(m(-f/2,b*c,w*c,0,b,w),m(f/2,b*c,w*c,0,b,w),m(-f/2,b*c,w*c,-1,0,0),m(f/2,b*c,w*c,1,0,0),p){let v=d+p*4;u.i.push(v-4,v-3,v,v,v-3,v+1),p<g&&u.i.push(d+2,v+2-4,v+2,d+3,v+3,v+3-4)}}}return this}span(t,e,n,s,r,o,a){return this.box(t,(e+n)/2,Math.min(s,r),(o+a)/2,Math.abs(n-e),Math.abs(r-s),Math.abs(a-o))}cyl(t,e,n,s,r,o,a=r,l=12){let h=this.k(t),c=h.p.length/3;for(let u=0;u<=l;u++){let d=u/l*6.28319,g=Math.cos(d),m=Math.sin(d);if(h.p.push(e+g*r,n,s+m*r,e+g*a,n+o,s+m*a),h.n.push(g,0,m,g,0,m),h.t.push(n,d*r,n+o,d*r),u){let p=c+u*2;h.i.push(p-2,p-1,p,p,p-1,p+1)}}let f=h.p.length/3;h.p.push(e,n+o,s),h.n.push(0,1,0),h.t.push(e,s);for(let u=0;u<=l;u++){let d=u/l*6.28319;h.p.push(e+Math.cos(d)*a,n+o,s+Math.sin(d)*a),h.n.push(0,1,0),h.t.push(e+Math.cos(d)*a,s+Math.sin(d)*a),u&&h.i.push(f,f+u+1,f+u)}return this}tree(t,e,n=1,s=0){this.cyl("trunk",t,s,e,.15*n,2.5*n,.09*n,9);for(let o=0;o<4;o++){let a=o*1.7+t,l=Math.cos(a)*.55*n,h=Math.sin(a)*.55*n;for(let c=0;c<3;c++)this.box("trunk",t+l*(c+.5)/3,s+(2.1+c*.32)*n,e+h*(c+.5)/3,.07*n,.36*n,.07*n)}let r=n<.7?.6:1;for(let[o,a,l,h,c]of[[0,3.7,0,1.35,"leaf"],[.95,3.1,.45,.95,"leaf2"],[-.9,3.2,-.5,1,"leaf"],[.2,3,-1,.85,"leaf"],[-.35,3.05,1,.85,"leaf2"],[.1,4.5,.1,.8,"leaf2"]])this.puff(c,t+o*n,s+a*n,e+l*n,h*n,h*.82*n,h*n,Math.round((26+h*14)*r),.52*n);return this}bush(t,e,n=1,s=0){return this.puff("leaf2",t,s+.3*n,e,.36*n,.3*n,.36*n,22,.2*n)}car(t,e,n,s=0,r=0){let o=Math.cos(s),a=Math.sin(s),l=(h,c,f,u,d,g,m)=>this.box(h,t+c*o+u*a,r+f,e-c*a+u*o,d,g,m,s);this.loft(n,[[-2.16,.74,.4,.8],[-2.02,.84,.27,.93],[-1.3,.88,.2,.95],[0,.89,.2,.93],[.95,.88,.2,.9],[1.75,.84,.25,.78],[2.13,.72,.33,.62]],t,r,e,s),this.loft("cglass",[[-1.72,.7,.84,.95,.9],[-1.05,.74,.84,1.4,.8],[.12,.74,.84,1.43,.8],[1.02,.74,.82,.92,.9]],t,r,e,s),this.loft(n,[[-1.12,.58,1.375,1.425,.92],[-.5,.61,1.41,1.46,.92],[.14,.59,1.4,1.45,.92]],t,r,e,s);for(let h of[-1,1]){for(let c of[-1.38,1.32])this.wheel(t+h*.8*o+c*a,r+.32,e-h*.8*a+c*o,.32,.22,s);l("lamp",h*.55,.56,2.02,.3,.11,.1),l("red",h*.62,.72,-2.08,.26,.12,.08),l(n,h*.72,.9,-.42,.05,.46,.07),l("black",h*.93,.86,.72,.14,.1,.1)}return l("frame",0,.36,2.08,.9,.12,.08),l("white",0,.5,-2.15,.42,.12,.03),this}cng(t,e,n=0,s=0){let r=Math.cos(n),o=Math.sin(n),a=(l,h,c,f,u,d,g)=>this.box(l,t+h*r+f*o,s+c,e-h*o+f*r,u,d,g,n);this.loft("cng",[[-1.25,.56,.35,.95],[-1.1,.64,.28,1.02],[.1,.64,.28,.8],[.75,.5,.3,.9],[1.25,.3,.34,.86]],t,s,e,n),this.loft("cng",[[-1.24,.56,1.5,1.62,.9],[-.6,.64,1.6,1.74,.88],[.5,.6,1.58,1.7,.88],[.72,.5,1.52,1.6,.9]],t,s,e,n),a("black",0,.95,-1.12,1.16,.62,.06),a("pane",0,.9,.72,.92,.66,.03);for(let l of[-1,1])a("frame",l*.56,.8,-.1,.04,.82,.04),a("frame",l*.5,.86,.72,.05,.74,.05),this.wheel(t+l*.58*r-.8*o,s+.24,e-l*.58*o-.8*r,.24,.14,n);return a("black",0,.8,-.62,1.05,.16,.5),this.wheel(t+1.02*o,s+.24,e+1.02*r,.24,.14,n),a("lamp",0,.66,1.24,.18,.16,.06),this}man(t,e,n="quilt",s=0,r=0){let o=Math.cos(s),a=Math.sin(s),l=(h,c,f,u,d,g,m,p)=>this.rbox(h,t+c*o+u*a,r+f,e-c*a+u*o,d,g,m,p,s);return l("frame",-.09,0,.07,.15,.84,.17,.06),l("frame",.09,0,-.07,.15,.84,.17,.06),l(n,0,.78,0,.42,.64,.25,.1),l(n,-.25,.84,-.05,.11,.56,.13,.05),l(n,.25,.84,.05,.11,.56,.13,.05),l("skin",0,1.44,.01,.18,.24,.2,.085),l("black",0,1.58,-.02,.195,.12,.215,.055),this}build(t=!0){let e=new Sn;for(let n in this.q){let{p:s,n:r,t:o,i:a}=this.q[n],l=new wi;l.setAttribute("position",new cn(s,3)),l.setAttribute("normal",new cn(r,3)),l.setAttribute("uv",new cn(o,2)),l.setIndex(a);let h=new Xe(l,this.M[n]);h.name=n,h.castShadow=t&&!this.M[n].transparent&&n!=="mark",h.receiveShadow=!0,e.add(h)}return this.q={},e}wall(t,e,n,s,r,o,a,l=[],h=.2,c=null,f=0){let u=Math.hypot(s-e,r-n),d=(s-e)/u,g=(r-n)/u,m=Math.atan2(-g,d),p=(b,w,v,y,M,_=h,S=0)=>this.box(b,e+d*(w+v)/2-g*S,o+y,n+g*(w+v)/2+d*S,v-w,M-y,_,m),x=0;for(let b of[...l].sort((w,v)=>w.a-v.a)){let w=Math.max(x,b.a),v=Math.min(u,b.b);if(v-w<.15)continue;p(t,x,w,0,a);let y=Math.min(b.hi,a);if(b.lo>0&&p(t,w,v,0,Math.min(b.lo,a)),y<a&&p(t,w,v,y,a),b.k==="win"||b.k==="glass"){let M=(f+Math.round(w*7))%3?"glass":"glass2",_=Math.max(1,Math.round((v-w)/.95));if(p(c?M:"pane",w,v,b.lo,y,.03),y-b.lo>.3)for(let S=0;S<=_;S++)p("frame",w+(v-w)*S/_-(S?S===_?.06:.03:0),w+(v-w)*S/_+(S?S===_?0:.03:.06),b.lo,y,.09);p("frame",w,v,y-.06,y,.09),p("frame",w,v,b.lo,b.lo+.06,.09),c&&b.lo>.3&&p("trim",w-.08,v+.08,b.lo-.08,b.lo,h+.16)}x=v}return p(t,x,u,0,a),this}},Yp=(i,t,e)=>Math.min(e,Math.max(t,i)),Pc=(i,t,e,n=1.9)=>(i.onBeforeCompile=s=>{s.uniforms.rD=i.userData.d||={value:.5},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP,vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=mat3(modelMatrix)*normal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP,vWN;uniform float rD;float rh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}`).replace("#include <emissivemap_fragment>",`
{vec3 n=normalize(vWN),r=normalize(vWP-cameraPosition);bool z=abs(n.z)>.5;vec2 P=vec2(z?vWP.x:vWP.z,vWP.y-(${t.toFixed(3)})),C=vec2(${n.toFixed(2)},${e.toFixed(3)});vec3 d=z?vec3(r.x,r.y,-r.z*sign(n.z)):vec3(r.z,r.y,-r.x*sign(n.x));d.z=max(d.z,.02);vec2 id=floor(P/C),q=P-id*C;float k=rh(id+(z?0.:41.)+sign(n.x+n.z)*7.),k2=rh(id*1.7+3.),D=3.2;
float tx=d.x>0.?(C.x-q.x)/d.x:-q.x/min(d.x,-1e-4),ty=d.y>0.?(C.y-q.y)/d.y:-q.y/min(d.y,-1e-4),tz=D/d.z,t=min(min(tx,ty),tz);vec3 h=vec3(q,0.)+d*t;
vec3 w=mix(vec3(.72,.66,.56),vec3(.55,.62,.62),step(.6,k2)),c=t==ty?(d.y>0.?vec3(.8):vec3(.34,.22,.14)):w;if(t==tz){vec2 e=abs(h.xy-vec2(C.x*(.3+.4*k),1.5));if(e.x<.45&&e.y<.32)c=mix(vec3(.2,.3,.34),vec3(.5,.28,.16),k2);if(h.y<.85&&h.x>C.x*.15&&h.x<C.x*.85)c=mix(vec3(.24,.3,.28),vec3(.3,.18,.1),k);}
c*=mix(1.,.3,h.z/D);float cv=k<.3?.22:k<.62?.42:k<.72?1.02:.12;float x=(q.x+d.x*.14/d.z)/C.x;if(x<cv*.5||x>1.-cv*.5){float f=.72+.28*sin(x*C.x*46.);c=mix(vec3(.78,.7,.58),vec3(.6,.66,.7),step(.5,k2))*f*.8;}
float nk=emissive.r,lit=step(.38,rh(id*2.3+9.));totalEmissiveRadiance=c*rD+c*vec3(1.,.74,.42)*nk*(.12+2.2*lit);}`)},i);function Zp(i,t,e=3,n=3.05,s=""){let r=(u,d=.85,g=0,m={})=>new Si({color:u,roughness:d,metalness:g,...m}),o=(u,d,g={})=>r(u,.12,0,{transparent:!0,opacity:d,depthWrite:!1,...g}),a=(u,d,g,m=.85,p=0,x={})=>{let b=Hp(d,g,x.ry||g);return delete x.ry,r(u,m,0,{map:b,...p?{bumpMap:b,bumpScale:p}:{},...x})},l=u=>a(u,"leaf",1,.8,0,{alphaTest:.42}),h=s?{stone:a(s==="classic"?"#e4dccb":"#d8cfbf","clad",2.4,.78,1.2),marble:a("#efe9dd","stone2",2.6,.12),marbleD:a("#3a3c40","stone2",2.2,.12),bronze:r("#6b5b4b",.38,.6),iron:r("#1b1c1e",.42,.55),soffit:a("#a98260","wood",1.4,.5,.5),led:r("#fff1d6",.5,0,{emissive:"#ffce85",emissiveIntensity:.5}),cove:r("#fff3dc",.6,0,{emissive:"#ffd9a0",emissiveIntensity:1.5}),ceil:r("#fbf8f2",.9),lobw:a("#a98260","wood",1.2,.45,.5,{emissive:"#ffbf7d",emissiveIntensity:.08}),jet:o("#f4fbff",.62,{roughness:.2})}:{},c=s?{tile:a("#e6ddcf","stone2",1.8,.1),tile3:a(s==="glass"?"#c9b18f":"#b98f63","planks",2.2,.3,.6),sofa:a(s==="glass"?"#cfc8bb":s==="green"?"#75806a":"#9d7f63","cloth",.5,.97,1.5),quilt:a(s==="glass"?"#8f8a83":s==="green"?"#8c9a83":"#a98a6c","cloth",.5,.95,1.6),rug:a("#d9d0c2","rug",1,1,1),wood:a("#7d6350","wood",1.1,.42,.6),wood2:a(s==="classic"?"#8a6c55":"#b89d80","wood",1.3,.42,.5),counter:a("#2c2e32","stone2",1.4,.1)}:{};s&&(h.ledc=h.led,Du(h.stone,e,n),Du(h.bronze,e,n));let f=s?u=>Du(u,e,n):u=>u;return{wall:f(a(i,"clean",3.2,.86,.5)),dark:f(a(t,"clad",1.6,.8,3)),trim:a("#fffcf5","clean",2.6,.75,.3),slab:a("#cfcdc6","conc",3,.92,1),conc:a("#bdbbb4","conc",2.4,.95,1),glass:Pc(r("#93a4aa",.03,1,{emissive:"#ffffff",emissiveIntensity:0}),e,n),glass2:Pc(r("#93a4aa",.03,1,{emissive:"#ffffff",emissiveIntensity:0}),e,n),cglass:r("#4d626b",.04,.85),pane:o("#a9d3de",.32),rail:o("#b7dce2",.3),frame:r("#20292d",.45,.5),steel:r("#a3adb1",.32,.85),wood:a("#9c6d48","wood",1.1,.55,.8),wood2:a("#cdab82","wood",1.3,.5,.6),grass:a("#7c9d63","grass",7,1,2),lawn:a("#78ac4b","grass",3,1,3),ground:a("#a3b089","grass",11,1,2),s1:a("#a5815a","soil",4,1,2),s2:a("#bd8d5d","soil",5,1,2),s3:a("#d0a970","soil",5,1,2),s4:a("#a69c87","soil",4,1,2),road:a("#676b6d","asphalt",3.4,.93,1.5),mark:r("#ece9dd",.75),path:a("#d3cabb","paver",1.6,.9,2),plot:a("#c4a581","soil",6,1,3),nb:a("#f3ead6","stain",8,.95),nb2:a("#e4e3dc","stain",7,.95),nb3:a("#efd6b8","stain",8,.95),nb4:a("#cddcda","stain",9,.95),nb5:a("#c4826b","stain",6,.95),nw:Pc(r("#7f8f95",.1,1,{emissive:"#ffffff",emissiveIntensity:0}),0,3,1.5),nw2:Pc(r("#7f8f95",.1,1,{emissive:"#ffffff",emissiveIntensity:0}),0,3,1.5),trunk:a("#7d5c41","wood",.7,1,3),leaf:l("#6d9a45"),leaf2:l("#8db653"),black:r("#1b2023",.6),white:r("#f6f4ef",.38),red:r("#a5281f",.22,.25),blue:r("#24577d",.2,.35),silver:r("#c9ced0",.22,.6),cng:r("#1f7a3f",.35,.1),skin:r("#9a6a4b",.8),lamp:r("#fff2cc",.4,0,{emissive:"#ffdf9a",emissiveIntensity:.4}),tile:a("#f1ebdf","marble",1.2,.22),tile2:a("#dce5e6","tiles",1.2,.25,.8),tile3:a("#cdac88","planks",1.7,.42,.8),part:a("#fdfaf4","clean",3,.9),cap:r("#46555a",.8),sofa:a("#5c827a","cloth",.5,.97,1.5),cloth:a("#e3d2b2","cloth",.4,.97,1.2),bed:a("#ffffff","cloth",.6,.95,.8),quilt:a("#8ba6b6","cloth",.5,.95,1.6),rug:a("#a9735c","rug",1,1,1),counter:r("#30393b",.16,.1),pool:a("#36b4cb","water",2.4,.04,.6),shop:r("#ffe1a6",.5,0,{emissive:"#ffcf80",emissiveIntensity:.35}),sign:r("#005f2e",.5),raw:a("#b9715a","clad",1,.95,2),crane:r("#e2a52c",.5),solar:a("#2c4f7e","cell",1,.16,0,{metalness:.4}),core:a("#b4c2c3","plaster",2,.85),...h,...c,...s?{nb:a("#efede8","stain",8,.95),nb2:a("#dfe1e0","stain",7,.95),nb3:a("#e6e0d6","stain",8,.95),nb4:a("#d3dadb","stain",9,.95),nb5:a("#cfc6bc","stain",6,.95)}:{},...s==="green"?{wall:f(a(i,"clean",2.6,.8,.6))}:{}}}var Du=(i,t,e)=>(i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWy;`).replace("#include <project_vertex>",`#include <project_vertex>
vWy=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWy;`).replace("#include <emissivemap_fragment>",`{float f=fract((vWy.y-(${(t-.3).toFixed(3)}))/${e.toFixed(3)});totalEmissiveRadiance*=.1+1.5*f*f*f+.35*pow(1.-f,6.);totalEmissiveRadiance*=.75+.25*sin(vWy.x*1.9+vWy.z*1.9);}`)},i);function Jp(i,t,e,n=1024,s=360){let[r,o,a,l]=e?["#17191b","#e9c98d","#17191b","#d8d3c8"]:["#005f2e","#fff","#f4b860","#dcefdf"],h=document.createElement("canvas");h.width=n,h.height=s;let c=h.getContext("2d"),f=new Ji(h);f.colorSpace=ln,f.anisotropy=4;let u=()=>{c.fillStyle=r,c.fillRect(0,0,n,s),c.fillStyle=a,c.fillRect(0,s-14,n,14),c.fillStyle=o,c.textAlign="center",c.textBaseline="middle";let d=150;do c.font=`${d-=6}px Tiro, serif`;while(c.measureText(i).width>n-90&&d>40);c.fillText(i,n/2,t?s*.42:s/2),t&&(c.font="600 46px Anek, sans-serif",c.fillStyle=l,c.fillText(t,n/2,s*.78,n-80)),f.needsUpdate=!0};return u(),{t:f,draw:u,m:new Zi({map:f,side:Ti})}}var Ei=(i,t,e)=>new ee(i).lerp(new ee(t),e);var ty=i=>()=>(i=i*16807%2147483647)/2147483647;var ey=(i,t)=>t?i.gh+(t-1)*i.fh:0,Kp={glass:["#eeedea","#39434a","#fbfbf9"],green:["#dbd3c5","#75695c","#eee8dd"],classic:["#e9e1d2","#cfc4b1","#f7f2e8"]};function rs(i,t,e=0){let n=i.W/2+.34-e,s=i.D/2,r=m=>s+1.12+.4*Math.sin(m*.5+t*.62)-e,o=m=>i.r===2?-s-1.12-.3*Math.sin(m*.5+t*.62+2)+e:-s-.3+e,a=1.25,l=[],h=Math.max(10,Math.round(i.W*1.3)),c=(m,p,x)=>{for(let b=1;b<6;b++){let w=b/6,v=1-w;l.push([v*v*m[0]+2*v*w*p[0]+w*w*x[0],v*v*m[1]+2*v*w*p[1]+w*w*x[1]])}};for(let m=0;m<=h;m++){let p=-n+a+(2*n-2*a)*m/h;l.push([p,r(p)])}let f=r(n-a);c([n-a,f],[n,f],[n,f-a]),l.push([n,f-a]);let u=o(n-a);l.push([n,u+a]),c([n,u+a],[n,u],[n-a,u]);for(let m=0;m<=h;m++){let p=n-a-(2*n-2*a)*m/h;l.push([p,o(p)])}let d=o(-n+a);c([-n+a,d],[-n,d],[-n,d+a]),l.push([-n,d+a]);let g=r(-n+a);return l.push([-n,g-a]),c([-n,g-a],[-n,g],[-n+a,g]),l}var ny=(i,t)=>{let e=i.length,n=i.findIndex((r,o)=>t(r)&&!t(i[(o+e-1)%e]));if(n<0)return[];let s=[];for(let r=0;r<e&&t(i[(n+r)%e]);r++)s.push(i[(n+r)%e]);return s};function jp(i,t,e,n){let s=t.style,r=new hn(i),o=ey(t,n),a=t.fh-.18,l=t.W/2,h=t.D/2,c=bs(t),f=ty(31+n*77),u=Ai(t),d=t.r===2;if(f(),s==="glass"){r.poly("trim",rs(t,n),o-.17,.19),r.poly("soffit",rs(t,n,.14),o-.185,.01),r.strip("trim",rs(t,n),o-.32,.16,!0),r.strip("trim",rs(t,n,.07),o-.32,.16,!0),r.strip("led",rs(t,n,.085),o-.24,.05,!0);let x=rs(t,n,.09);for(let[b,w]of[[1,v=>v[1]>h-.1],[d,v=>v[1]<-h+.1]])if(b){let v=ny(x,w);r.strip("rail",v,o+.04,.98),r.strip("steel",v,o+1.02,.05);for(let y=0;y<v.length;y+=3)r.box("steel",v[y][0],o+.02,v[y][1],.035,1,.035)}}if(s==="green"){let x=[[-l-.1,l+.1,h,1]];d&&x.push([-l-.1,l+.1,-h,-1]);for(let[b,w,v,y]of x){r.span("stone",b,w,o-.3,o+.02,v,v+y*1.4),r.span("soffit",b+.1,w-.1,o-.33,o-.3,v,v+y*(1.4-.12)),r.span("led",b+.15,w-.15,o-.35,o-.33,v+y*(1.4-.2),v+y*(1.4-.16));let _=Math.max(4,Math.round((w-b)/1.55)),S=(w-b)/_;for(let I=0;I<_;I++){let R=b+(I+.5)*S,O=(I+n*2+(y<0?1:0))%5;if(O<3?(r.box("stone",R,o,v+y*(1.4-.22),S,.56,.44),r.puff(O?"leaf2":"leaf",R,o+.74,v+y*(1.4-.22),S*.52,.3,.3,26,.2),r.puff("leaf",R,o+.22,v+y*(1.4+.04),S*.48,.42,.12,20,.17),O===1&&r.puff("leaf2",R+S*.2,o-.3,v+y*(1.4+.06),S*.22,.5,.1,11,.16)):(r.box("rail",R,o+.04,v+y*(1.4-.06),S,.95,.03),r.box("bronze",R,o+.98,v+y*(1.4-.06),S,.05,.06)),O===4)for(let H=-S/2+.09;H<S/2;H+=.17)r.box("wood",R+H,o+.02,v+y*(1.4-.16),.06,a+.1,.1)}if((n+(y>0?0:1))%2){let I=(n%4<2?-1:1)*(l-1.1);r.box("bronze",I,o+.02,v+y*.72,.6,.5,.6),r.tree(I,v+y*.72,.42,o+.4)}}}if(s==="classic"){for(let[x,b]of d?[[h,1],[-h,-1]]:[[h,1]])r.span("trim",-l-.22,l+.22,o-.3,o-.06,x,x+b*.24),r.span("trim",-l-.3,l+.3,o-.06,o+.04,x,x+b*.32),r.span("trim",-l-.12,l+.12,o+a-.62,o+a-.5,x,x+b*.12),n%3===1&&r.span("led",-l,l,o+.04,o+.07,x+b*.2,x+b*.26);for(let x of[-l,l])r.span("trim",x-Math.sign(x)*.02,x+Math.sign(x)*.26,o-.28,o+.04,-h,h)}for(let x of t.F){let b=x.back?-1:1,w=(S,I)=>[x.x+S,x.z-b*I],[v,y]=w(0,.1),[M]=w(t.fw,.1);if(r.wall("wall",v,y,M,y,o,a,c.front,.2,1,n*5+x.i),s==="glass"){for(let S of[0,t.fw])r.box("bronze",x.x+S,o-.3,x.z+b*.55,.12,t.fh,1.05);for(let S of t.rooms)if(S.r===0)for(let I=0;I<4;I++)r.box("bronze",x.x+S.x+S.w*.94-I*.13,o,x.z+b*.06,.05,a,.16);for(let S of u)r.box("led",x.x+S.x+S.w/2,o+a-.03,x.z+b*.5,S.w*.5,.03,.05)}if(s==="green"){for(let S of t.rooms)S.r===0&&r.box("lamp",x.x+S.x+.2,o+1.9,x.z+b*.12,.12,.3,.1);r.box("stone",x.x,o,x.z+b*.5,.16,a,.98)}if(s==="classic"){let S=I=>{r.box("trim",x.x+I,o+.04,x.z+b*.09,.5,a-.54,.2),r.box("trim",x.x+I,o+.04,x.z+b*.12,.6,.3,.26),r.box("trim",x.x+I,o+a-.72,x.z+b*.13,.62,.2,.3)};S(.02),S(t.fw-.02);for(let I of t.rooms)I.r===0&&I.x>.1&&S(I.x);for(let I of c.front){let R=x.x+(I.a+I.b)/2,O=I.b-I.a,H=x.z+b*.1;for(let k of[-1,1])r.box("trim",R+k*(O/2+.1),o+I.lo-.02,H,.2,I.hi-I.lo+.02,.16);let U=9,W=[],q=[];for(let k=0;k<=U;k++){let D=Math.PI*k/U;W.push([R+Math.cos(D)*(O/2+.22),o+I.hi-.02+Math.sin(D)*.42]),q.push([R+Math.cos(D)*(O/2-.02),o+I.hi-.02+Math.sin(D)*.2])}if(r.poly("trim",[...W,...q.reverse()],H-.09,.18,"z"),r.box("dark",R,o+I.hi+.14,H+b*.08,.2,.3,.1),I.bal){let k=Math.min(I.r.w-.7,O+1),D=x.z+b*.62,B=x.z+b*1.08;r.box("trim",R,o-.1,D,k+.2,.16,1.24),r.box("trim",R,o-.2,D,k,.1,1.05);for(let $ of[-1,1])r.box("trim",R+$*k*.36,o-.62,x.z+b*.3,.22,.44,.5),r.box("trim",R+$*k*.36,o-.4,x.z+b*.62,.22,.22,.4);let z=($,pt)=>{r.box("iron",$,o+.06,pt,.026,.92,.026)};for(let $=-k/2;$<=k/2+.01;$+=.13)z(R+$,B);for(let $ of[-1,1])for(let pt=.2;pt<1;pt+=.16)z(R+$*k/2,x.z+b*pt);for(let[$,pt]of[[.1,.04],[.8,.03],[.98,.06]]){r.box("iron",R,o+$,B,k,pt,.05);for(let bt of[-1,1])r.box("iron",R+bt*k/2,o+$,D,.05,pt,.95)}for(let $ of[-1,1])r.bush(R+$*(k/2-.35),B-b*.3,.9,o+.06)}else r.box("trim",R,o+I.lo-.16,H+b*.06,O+.5,.14,.3);r.box("lamp",R+O/2+.42,o+1.75,H+b*.06,.14,.32,.14)}}for(let[S,I]of[[x.L,0],[x.R,t.fw]])if(S){let R=I?-1:1,O=I?c.R:c.L,H=x.x+I+R*.1,[,U]=w(0,0),[,W]=w(0,t.fd);r.wall("wall",H,U,H,W,o,a,O,.2,1,n*3+x.i);for(let q of O){let k=w(0,(q.a+q.b)/2)[1],D=q.b-q.a,B=x.x+I-R*.06;if(s==="classic"){for(let z of[-1,1])r.box("trim",B,o+q.lo,k+z*(D/2+.08),.16,q.hi-q.lo,.16);r.box("trim",B,o+q.hi,k,.24,.2,D+.5),r.box("trim",B,o+q.lo-.14,k,.24,.14,D+.4)}else if(D>.8){r.box("bronze",B-R*.1,o+q.hi,k,.36,.05,D+.2);for(let z of[-1,1])r.box("bronze",B-R*.1,o+q.lo,k+z*(D/2+.08),.36,q.hi-q.lo+.05,.05)}}if(s==="green"){let q=w(0,t.fd*.5)[1];r.box("bronze",x.x+I-R*.06,o-.18,q,.08,t.fh,.9),r.puff("leaf",x.x+I-R*.16,o+a/2,q,.1,a*.56,.42,34,.2)}if(s!=="classic"&&c.L){let q=w(0,.35)[1];r.box(s==="glass"?"dark":"wood",x.x+I-R*.05,o-.18,q,.1,t.fh,.7)}}if(t.F.length%2&&x.back&&t.c>1){let[,S]=w(0,t.fd);r.wall("wall",x.x,S,x.x+t.fw,S,o,a,[])}}let g=t.cz-t.st/2,m=t.cz+t.st/2,p=[{a:.5,b:t.st-.5,lo:.06,hi:2.6,k:"win"}];for(let x of[-l+.1,l-.1])r.wall("dark",x,g,x,m,o,a,p,.2,1,n);if(d||r.wall("wall",-l,g+.1,l,g+.1,o,a,[.2,.5,.8].map(x=>({a:t.W*x-.8,b:t.W*x+.8,lo:.5,hi:2.5,k:"win"})),.2,1,n),s!=="classic")for(let x of[-l,l])r.box(s==="green"?"stone":"trim",x,o-.2,0,.16,.18,t.D);return r.build()}function Qp(i,t,e,n){let s=t.style,r=new hn(i),o=t.W/2,a=t.D/2,l=t.gh-.18,h=e.ground==="shop",c=["black","silver","white","blue"],f=t.pl/2-t.bz-a,u=s==="classic"?"iron":"bronze";n(r,t,.12,l-.12,e.lifts),r.span("marble",-o+.1,o-.1,.11,.13,-a+.1,a-.1),lo(t,e).forEach((v,y)=>{if(r.span("led",v.x-1.2,v.x-1.16,.13,.145,v.z-2.3,v.z+2.3),r.span("led",v.x+1.16,v.x+1.2,.13,.145,v.z-2.3,v.z+2.3),y%5!==3&&r.car(v.x,v.z,c[y%4],v.back?Math.PI:0,.13),y%2===0){let M=v.z+(v.back?-2.45:2.45)*-1,_=v.x+1.02;r.box("white",_,.13,M,.26,1.35,.2),r.box("led",_,1.2,M+.11,.16,.1,.02),r.box("black",_,.75,M+.12,.12,.22,.06)}});for(let{x:v,z:y}of qs(t).P)(Math.abs(v)>2.6||y<t.cz)&&(r.box(s==="classic"?"stone":"marbleD",v,.13,y,.5,l-.1,.5),s==="classic"&&(r.box("trim",v,.13,y,.66,.4,.66),r.box("trim",v,l-.4,y,.66,.4,.66)));for(let v=-a+1.6;v<a-.8;v+=2.4)Math.abs(v-t.cz)>t.st/2&&r.span("ledc",-o+.8,o-.8,l-.05,l-.02,v,v+.07);let d=2.45,g=Math.max(t.cz+t.st/2+.1,a-5.4),m=a-.15,p=(g+m)/2;if(h){let v=a-5,y=2*Math.max(1,Math.round((t.W-2.6)/6.8)),M=(t.W-2.6)/y,_=-o;for(let S=0;S<y;S++)S===y/2&&(_+=2.6),r.span("stone",_,_+.25,.1,l,v,a-.1),r.span("stone",_+M-.25,_+M,.1,l,v,a-.1),r.span("shop",_+.25,_+M-.25,.1,l-.7,a-.5,a-.45),r.span(u,_+.1,_+M-.1,l-.7,l-.2,a-.3,a+.1),r.span("led",_+.3,_+M-.3,l-.72,l-.7,a-.1,a+.05),_+=M;r.span("stone",-o,o,.1,l,v-.1,v+.1)}else{r.span("marble",-d,d,.13,.17,g,a+.4);for(let v of[-1,1]){r.box("pane",v*d,.17,p,.04,l-.2,m-g);for(let y=g;y<=m+.01;y+=(m-g)/3)r.box(u,v*d,.17,y,.08,l-.2,.07)}for(let v of[-1,1])r.box("pane",v*(d/2+.45),.17,m,d-.9,l-.2,.04),r.box(u,v*.9,.17,m,.08,l-.2,.1),r.box(u,v*d,.17,m,.1,l-.2,.1);r.span(u,-d,d,2.7,2.8,m-.05,m+.05),r.span("lobw",-d,-1,.17,l,g,g+.12),r.span("lobw",1,d,.17,l,g,g+.12),r.span("lobw",-1,1,2.4,l,g,g+.12),r.span("led",-d+.1,-1.1,l-.2,l-.16,g+.13,g+.16),r.span("led",1.1,d-.1,l-.2,l-.16,g+.13,g+.16),r.box("marbleD",-1.55,.17,g+1.15,1.5,1.05,.6),r.box("led",-1.55,.24,g+1.47,1.4,.05,.03),r.box("sofa",1.75,.3,p+.3,.8,.3,1.7),r.box("sofa",2.1,.5,p+.3,.2,.5,1.7),r.box(u,.95,.17,p+.3,.5,.3,.7);for(let[v,y,M]of[[0,.75,0],[.3,.5,.3],[.6,.3,-.2]])r.ring("led",M,l-.95+v,p+.2,y,.06);r.span("ceil",-d,d,l-.04,l,g,m)}let x=Math.min(f-.35,2.6),b=3.1,w=l-.5;if(s==="classic"){r.span("trim",-b,b,w,w+.3,a,a+x),r.span("trim",-b-.1,b+.1,w+.3,w+.42,a,a+x+.1);for(let v of[-1,1])for(let y of[.72,1]){let M=v*b*.88*y,_=a+x-.3;r.cyl("trim",M,.4,_,.17,w-.55,.14,18),r.box("trim",M,.12,_,.46,.28,.46),r.box("trim",M,w-.18,_,.44,.18,.44)}}else{let v=[];for(let y=0;y<=14;y++){let M=Math.PI*y/14;v.push([Math.cos(Math.PI-M)*b,a+x*(.45+.55*Math.sin(M))])}v.push([b,a-.2],[-b,a-.2]),r.poly(s==="green"?"stone":"trim",v,w,.26),r.strip("led",v.slice(0,15).map(([y,M])=>[y*.95,M-.1]),w-.04,.04);for(let y of[-1,1])r.cyl(u,y*b*.82,.1,a+x*.72,.07,w-.1,.07,12);if(s==="green")for(let y=1;y<14;y++)r.puff("leaf2",v[y][0]*.94,w+.4,v[y][1]-.15,.3,.24,.22,12,.18)}r.span("led",-b*.6,b*.6,w-.03,w,a+.5,a+.58);for(let v of[-1,1])r.box(u,v*3.35,.1,a+.55,.62,.62,.62),r.puff("leaf",v*3.35,1.15,a+.55,.42,.46,.42,40,.17);return r.build()}function tm(i,t){let e=t.style,n=new hn(i),s=t.pw/2,r=t.pl/2,o=Math.min(4.2,t.pw*.36),a=s-o-.7,l=e==="classic"?"iron":"bronze",h=t.bz+t.D/2,c=r-h,f=e==="glass"?"trim":"stone";n.span("marble",-s,s,.02,.08,-r,r);for(let g of[-1,1])n.span(f,g*s,g*(s-.18),0,1.9,-r,r),n.span("led",g*(s-.19),g*(s-.2),1.6,1.64,-r+.3,r-.3);if(n.span(f,-s,s,0,1.9,-r,-r+.18),n.span(f,-s,a,0,.95,r-.2,r),n.span("led",-s+.1,a-.1,.1,.14,r,r+.012),e==="classic"){for(let g=-s+.2;g<a;g+=.15)n.box("iron",g,.95,r-.1,.03,.9,.03);n.span("iron",-s,a,1.8,1.86,r-.13,r-.07)}else if(e==="glass")n.box("rail",(a-s)/2,.95,r-.1,a+s,.85,.04);else for(let g=-s+.5;g<a;g+=.75)n.bush(g,r-.1,.95,.85);for(let g of[a,a+o])n.box(e==="classic"?"trim":"marbleD",g,0,r-.1,.5,2.5,.5),n.box("led",g,2.5,r-.1,.34,.22,.34),e==="classic"&&n.box("trim",g,2.72,r-.1,.62,.12,.62);n.span(f,a+o,s,0,1.9,r-.2,r);for(let g=.2;g<2;g+=.2)n.span(l,a+.28,a+o-.28,g,g+.13,r-.13,r-.07);if(e==="classic")for(let g=a+.4;g<a+o-.3;g+=.2)n.box(l,g,.1,r-.1,.03,2.1,.03);let u=Math.min(a+s-1.2,t.pw*.42),d=Math.min(1.1,c-.75);if(d>.5&&u>1.6){let g=-s+.55+u/2,m=r-.5-d/2;n.box("marbleD",g,.04,m,u,.34,d),n.box("pool",g,.3,m,u-.2,.1,d-.2),n.box("led",g,.12,m+d/2+.005,u-.1,.03,.02);let p=Math.max(3,Math.round(u/.7));for(let x=0;x<p;x++){let b=g+(x-(p-1)/2)*(u-.7)/Math.max(1,p-1),w=.75+.45*Math.sin(Math.PI*(x+.5)/p);n.cyl("jet",b,.38,m,.035,w,.012,7),n.cyl("jet",b,.38+w*.55,m,.012,w*.45,.075,7)}}for(let[g,m,p]of[[-s+.75,h-t.D*.22,1],[s-.7,h-t.D*.55,.9],[-s+.7,h-t.D*.72,.95]])t.pw-t.W>1.5&&n.palm(g,m,p*1.1,.08);if(n.palm(-s+.5,r-.62,1,.1),c>1.6)for(let g=-s+.6;g<s-.4;g+=.62)Math.abs(g)>3.7&&!(g>a-s*.02)&&n.bush(g,h+.32,.7,.08);return n.span("led",a-.05,a-.01,.08,.1,h+.3,r-.3),n.span("led",s-.72,s-.68,.08,.1,h+.3,r-.3),n.build()}function em(i,t,e,n){let s=t.style,r=t.W/2,o=t.D/2,a=t.cz+t.st/2,l=t.cz-t.st/2,h=Math.min(6.4,t.W*.55),c=t.floors+1;if(n.span("tile",-r+.16,r-.16,0,.03,-o+.16,o-.16),s==="glass"){let f=rs(t,c);n.poly("trim",f,-.3,.32),n.strip("led",rs(t,c,.1),-.34,.04,!0),n.strip("rail",rs(t,c,.1),.02,1.05,!0),n.strip("steel",rs(t,c,.1),1.07,.05,!0)}if(s==="green"){n.span("stone",-r-.1,r+.1,-.3,.02,o,o+1.4),t.r===2&&n.span("stone",-r-.1,r+.1,-.3,.02,-o-1.4,-o);for(let[f,u,d,g]of[[0,o+1.1,t.W+.2,.5],[0,-o+(t.r===2?-1.1:.3),t.W+.2,.5],[-r+.1,0,.45,t.D],[r-.1,0,.45,t.D]]){n.box("stone",f,0,u,d,.7,g);let m=Math.max(d,g);for(let p=-m/2+.4;p<m/2;p+=.72)n.puff(p*7%2>1?"leaf":"leaf2",f+(d>g?p:0),.95,u+(d>g?0:p),.42,.36,.42,22,.22),d>g&&n.puff("leaf",f+p,.3,u+Math.sign(u)*.3,.34,.46,.1,13,.17)}}if(s==="classic")for(let[f,u,d,g]of[[0,o,t.W,0],[0,-o,t.W,0],[-r,0,0,t.D],[r,0,0,t.D]]){let m=d?1:0,p=d||g,x=Math.sign(m?u:f),b=y=>m?f:f+x*y,w=y=>m?u+x*y:u;for(let[y,M,_,S]of[[-.62,.24,.14,.28],[-.38,.14,.26,.52],[-.24,.26,.36,.72]])n.box("trim",b(_),y,w(_),m?p+S*2:S,M,m?S:p+S*2);for(let y=-p/2+.15;y<p/2;y+=.42)n.box("trim",m?y:b(.42),-.5,m?w(.42):y,m?.2:.34,.16,m?.34:.2);n.box("trim",m?0:b(-.02),.02,m?w(-.02):0,m?p:.3,.16,m?.3:p),n.box("trim",m?0:b(-.02),.92,m?w(-.02):0,m?p:.32,.14,m?.32:p);for(let y=-p/2+.3;y<p/2;y+=.3){let M=m?y:b(-.02),_=m?w(-.02):y;n.cyl("trim",M,.18,_,.045,.3,.085,8),n.cyl("trim",M,.48,_,.085,.44,.045,8)}let v=Math.max(2,Math.round(p/3.2));for(let y=0;y<=v;y++){let M=-p/2+p*y/v,_=m?M:b(0),S=m?w(0):M;n.box("trim",_,.02,S,.46,1.2,.46),m&&(n.cyl("trim",_,1.22,S,.1,.16,.2,10),n.cyl("trim",_,1.38,S,.22,.2,.08,10))}}n.box(s==="glass"?"dark":"wall",0,0,t.cz,h,2.7,t.st-.3),n.box(s==="classic"?"trim":"dark",0,2.7,t.cz,h+.5,.18,t.st+.2),n.box("led",0,2.66,t.cz+t.st/2-.05,h-.2,.04,.05),n.box("frame",-h*.25,0,a-.14,.95,2.1,.06);for(let f=-h/2+.15;f<h/2;f+=.2)s!=="classic"&&f>h*.02&&n.box(s==="green"?"wood":"bronze",f,0,a-.1,.06,2.7,.1);for(let f of[-1,1])n.box(s==="classic"?"trim":"soffit",f*h*.22,2.88,t.cz,1.9,1.35,t.st*.72);if(s!=="classic"){let f=Math.min(t.W*.62,9),u=-r+.5+f/2,d=o-.1,g=1.9,m=2.75,p=s==="green"?"wood":"trim";for(let x of[-1,1])for(let b of[-1,1])n.box(p,u+x*(f/2-.1),0,d-g/2+b*(g/2-.1),.14,m,.14);for(let x of[-1,1])n.box(p,u,m,d-g/2+x*g/2,f+.5,.2,.16);for(let x=-f/2;x<=f/2+.01;x+=.34)n.box(p,u+x,m+.14,d-g/2,.07,.16,g+.7);n.box("led",u,m-.02,d-g/2-g/2+.1,f-.2,.03,.04),n.box("led",u,m-.02,d-.1,f-.2,.03,.04)}}function nm(i,t,e,n,s,r){let o=t.x+t.w/2,a=t.y+t.h/2;if(/bed|living|dining|master/.test(t.t)&&t.w>2.2&&t.h>1.8){let h=Math.min(.5,t.w*.14,t.h*.16),c=e-.2;i("ceil",o,t.y+h/2,t.w,h,c,.12),i("ceil",o,t.y+t.h-h/2,t.w,h,c,.12),i("ceil",t.x+h/2,a,h,t.h,c,.12),i("ceil",t.x+t.w-h/2,a,h,t.h,c,.12),i("cove",o,t.y+h-.05,t.w-h*2,.05,c+.125,.03),i("cove",o,t.y+t.h-h+.05,t.w-h*2,.05,c+.125,.03),i("cove",t.x+h-.05,a,.05,t.h-h*2,c+.125,.03),i("cove",t.x+t.w-h+.05,a,.05,t.h-h*2,c+.125,.03);for(let f of[-1,1])for(let u of[-1,1])i("lamp",o+f*(t.w/2-h/2),a+u*(t.h*.28),.1,.1,c-.012,.014)}else i("lamp",o,a,.3,.3,e-.05,.04);if(t.t==="living"){let[h,c]=s(o,a);n.ring("cove",h,r+e-.75,c,.52,.05),n.ring("cove",h+.1,r+e-.5,c,.32,.05);for(let[f,u]of[[0,0],[.1,.24]])n.box("bronze",h+f,r+e-.72+u,c,.012,.7-u,.012);for(let f of[-1,1])i("cove",t.x+t.w-.12,t.y+t.h*.42+f*(Math.min(1.8,t.h*.5)/2+.18),.03,.03,.16,2.35);for(let f=t.x+.25;f<t.x+t.w*.55;f+=.11)i("wood",f,t.y+t.h-.075,.045,.03,.04,e-.24)}if(t.t==="dining"){let h=t.x+t.w*.55;for(let c of[-.42,0,.42])i("bronze",h+c,a,.012,.012,2,e-2.05),i("bronze",h+c,a,.1,.1,1.9,.14),i("cove",h+c,a,.1,.1,1.86,.03)}if(/bed|master/.test(t.t)){for(let h=t.x+.2;h<t.x+t.w-.15;h+=.16)i(t.t==="master"?"wood2":"cloth",h+.04,t.y+t.h-.075,.13,.03,.04,1.5);i("cove",o,t.y+t.h-.09,t.w-.35,.035,1.55,.03)}t.t==="kitchen"&&(i("marbleD",o,t.y+t.h-.075,t.w-.3,.025,.93,.68),i("cove",o,t.y+t.h-.3,t.w-.4,.03,1.59,.02)),t.t==="bath"&&(i("marble",o,t.y+t.h-.075,t.w-.12,.025,.04,e-.3),i("cove",t.x+t.w-.1,t.y+t.h*.45,.02,.62,1.94,.03))}var co=i=>()=>(i=i*16807%2147483647)/2147483647,iy=(i,t,e)=>Math.min(e,Math.max(t,i)),tn=(i,t)=>t?i.gh+(t-1)*i.fh:0;function sm(i,t,e){let n=()=>new hn(i),s={},r=[],a=t.pw/2,l=t.pl/2,h=[["s4",-15,-9],["s3",-9,-4.5],["s2",-4.5,-1.2],["s1",-1.2,-.25],["ground",-.25,0]],c=t.road,f=t.rd,u=-l-(f.b?f.b+2.6:0),d=v=>v?v+2.6:0,g=(v,y,M,_,S)=>{for(let[I,R,O]of h)v.span(I,y,M,R,O,_,S)},m=n();g(m,-62,62,-62,-l),g(m,-62,-a,-l,l),g(m,a,62,-l,l),m.span("s4",-a,a,-15,-13.2,-l,l);for(let[v,y]of[[-1,f.l],[1,f.r]])if(y){let M=v*(a+1.2),_=v*(a+1.2+y);m.span("road",M,_,.01,.055,-62,l),m.span("path",v*a,M,0,.14,-62,l),m.span("path",_,_+v*1.2,0,.14,-62,l);for(let S=-59;S<l;S+=6)m.box("mark",(M+_)/2,.055,S+1.3,.14,.02,2.6)}if(f.b){let v=-l-1.2,y=v-f.b;m.span("road",-62,62,.01,.05,y,v);for(let[M,_]of[[-62,-a-(f.l?1.2:0)],[-a,a],[a+(f.r?1.2:0),62]])m.span("path",M,_,0,.13,v,-l);for(let M of[[-62,-a-d(f.l)],[-a,a],[a+d(f.r),62]])m.span("path",M[0],M[1],0,.13,y-1.2,y);for(let M=-62;M<62;M+=6)m.box("mark",M+1.3,.05,(v+y)/2,2.6,.02,.14);m.car(-a-5,(v+y)/2+f.b*.22,"blue",Math.PI/2,.05)}f.r&&m.car(a+1.2+f.r*.72,-l*.5,"white",0,.05),f.l&&m.car(-a-1.2-f.l*.72,-l*.3,"silver",Math.PI,.05);let p=co(71),x=co(11),b=(v,y,M,_,S,I=1)=>{let R=S*3,O=["nb","nb2","nb3","nb","nb4","nb5"][Math.floor(x()*6)],H="nb2";m.box(O,v,0,y,M,R,_);for(let U=1;U<=S;U++)m.box(H,v,U*3-.12,y,M+.16,.14,_+.16);for(let U=0;U<S;U++)for(let W of[-1,1]){let q=x()<.5;for(let k=-M/2+1.5,D=0;k<M/2-1;k+=2.7,D++)if(W===I&&U&&D%2===0===q&&M>7){m.box(H,v+k,U*3-.02,y+W*(_/2+.55),2.3,.12,1.1),m.box(O,v+k,U*3+.1,y+W*(_/2+1.05),2.3,.85,.08);for(let B of[-1.12,1.12])m.box(O,v+k+B,U*3+.1,y+W*(_/2+.55),.08,.85,1);m.box(p()<.4?"nw2":"nw",v+k,U*3+.1,y+W*(_/2+.02),1.5,2.1,.06)}else m.box(p()<.4?"nw2":"nw",v+k,U*3+.95,y+W*(_/2+.01),1.35,1.3,.05),m.box("trim",v+k,U*3+.95,y+W*(_/2+.03),.05,1.3,.06),m.box(H,v+k,U*3+2.32,y+W*(_/2+.2),1.7,.08,.45);for(let k=-_/2+1.5;k<_/2-1;k+=3)m.box(p()<.4?"nw2":"nw",v+W*(M/2+.01),U*3+.95,y+k,.05,1.3,1.25),m.box(H,v+W*(M/2+.18),U*3+2.32,y+k,.4,.08,1.6)}for(let U of[-1,1])m.box(O,v,R,y+U*(_/2-.06),M,.8,.12),m.box(O,v+U*(M/2-.06),R,y,.12,.8,_);if(m.box(O,v+M*.2,R,y,2.4,2.3,2.8),m.box(H,v+M*.2,R+2.3,y,2.8,.12,3.2),x()<.8&&m.cyl("black",v+M*.2,R+2.42,y,.55,1.1,.55,12),x()<.45)for(let U=0;U<4;U++)m.bush(v-M*.34+U*.8,y+I*(_/2-.5),.8+x()*.5,R+.1);if(x()<.3)for(let U of[-1,0,1])for(let W of[-1,1]){m.box("conc",v+U*M*.38,R,y+W*_*.36,.28,1,.28);for(let q of[-.08,.08])m.box("trunk",v+U*M*.38+q,R+1,y+W*_*.36,.03,.8,.03)}};for(let v of[-1,1]){let y=a+2+d(v>0?f.r:f.l);for(let M=0;y<44;M++){let _=9+x()*5;for(let[S,I]of[[0,t.pl*.72],[f.b?u-l:-t.pl*.95,t.pl*.7]])b(v*(y+_/2),S+l-I/2-1.5,_,I,M||S?2+Math.floor(x()*3):1+Math.floor(x()*2));y+=_+1.6+x()*2}}for(let v=-a-2;v<a+3;){let y=8+x()*4;b(v+y/2,u-3-t.pl*.3,y,t.pl*.55,3+Math.floor(x()*3)),v+=y+1.4}for(let v=0;v<22;v++){let y=(x()-.5)*110,M=u-t.pl-4-x()*22;m.tree(y,M,1+x()*.7)}s.rear=m.build(),m=n(),g(m,-62,62,l,62),m.span("path",-62,62,0,.14,l,l+1.2),m.span("road",-62,62,.01,.05,l+1.2,l+1.2+c),m.span("path",-62,62,0,.14,l+1.2+c,l+2.6+c);for(let v=-62;v<62;v+=6)m.span("mark",v,v+2.6,.05,.07,l+1.2+c/2-.07,l+1.2+c/2+.07);m.car(-a-8,l+1.2+c*.27,"silver",Math.PI/2,.05),m.car(a+13,l+1.2+c*.74,"red",-Math.PI/2,.05),m.cng(-a-1.5,l+1.2+c*.74,-Math.PI/2,.05),m.cng(a+5+(f.r||0),l+1.2+c*.3,Math.PI/2,.05);{let v=l+2.25+c,y=8.2,M=[-52,-28,-a-6.5,a+9,a+32,58];t.style||M.forEach((_,S)=>{m.cyl("conc",_,0,v,.16,y+.8,.11,9);for(let I of[0,-.7])m.box("steel",_,y+I,v,.07,.07,1.5);if(S%3===1&&(m.cyl("steel",_+.42,y-2.4,v,.3,.95,.3,12),m.box("steel",_+.2,y-1.9,v,.4,.06,.06)),S)for(let[I,R]of[[.07,-.65],[.07,0],[.07,.65],[-.63,-.55],[-.63,.55],[-1.5,.05],[-1.75,0]])m.cable("black",[M[S-1],y+I,v+R],[_,y+I,v+R],.5+Math.abs(R)*.3-I*.15,I<-1?.035:.018)});for(let _=-40;_<40;_+=1.1)x()<.8&&m.bush(_,l+3.3+c+x()*.5,1+x()*1.1);for(let _=0;_<16;_++)m.tree((x()-.5)*90,l+8+c+x()*18,.8+x()*.7)}for(let v of[l+1.12,l+1.2+c])m.span("conc",-62,62,.05,.17,v,v+.1);if(c>4)for(let v=l+1.7;v<l+.9+c;v+=.95)m.span("mark",-a-5.4,-a-2.6,.05,.066,v,v+.5);[[-a*.4,.6,"red",1.5],[a*.55,.55,"cloth",-1.6],[-a-4.2,.6,"blue",1.4],[a*.2,2+c,"quilt",1.7],[-a*.9,2.1+c,"white",-1.5]].forEach(([v,y,M,_])=>m.man(v,l+y,M,_,.14));for(let v=-58;v<62;v+=8.5)if(Math.abs(v)>a+9&&m.tree(v,l+4.6+c,.8+x()*.5),Math.abs(v)>5){let y=v+4,M=l+1.9+c;m.cyl("steel",y,0,M,.08,5.6,.05,10),m.box("steel",y,5.55,M-.6,.07,.07,1.3),m.box("lamp",y,5.45,M-1.1,.24,.1,.5),r.push([y,M-1.1])}s.front=m.build(),m=n();{let v=l+3+c;for(let y=-40;y<40;){let M=9+x()*5,_=9+x()*3;b(y+M/2,v+3.5+_/2,M,_,2+Math.floor(x()*4),-1),y+=M+1.4+x()*2}for(let y=-44;y<44;){let M=10+x()*6;b(y+M/2,v+24,M,11,4+Math.floor(x()*4)),y+=M+3}}s.far=m.build(),m=n(),m.span("plot",-a,a,-.25,.02,-l,l),s.plot=m.build(!1),m=n();for(let[v,y,M,_]of[[-a,-l,a,-l],[-a,-l,-a,l],[a,-l,a,l],[-a,l,a,l]]){let S=Math.hypot(M-v,_-y),I=Math.max(2,Math.round(S/2.6));for(let R=0;R<=I;R++)m.box("wood",v+(M-v)*R/I,0,y+(_-y)*R/I,.12,1.25,.12);for(let R of[.45,1.02])m.box("trim",(v+M)/2,R,(y+_)/2,v===M?.05:S,.07,v===M?S:.05)}let w=co(5);for(let v=0;v<26;v++)m.bush((w()-.5)*(t.pw-1),(w()-.5)*(t.pl-1),.35+w()*.5);if(s.fence=m.build(),t.style)s.yard=tm(i,t);else{m=n();let v=Math.min(4.2,t.pw*.36),y=a-v-.9;m.span("path",-a,a,.02,.08,-l,l),m.span("trim",-a,-a+.16,0,1.9,-l,l),m.span("trim",a-.16,a,0,1.9,-l,l),m.span("trim",-a,a,0,1.9,-l,-l+.16),m.span("trim",-a,y,0,1.5,l-.16,l),m.span("dark",-a,y,1.5,1.62,l-.2,l+.04),m.span("trim",y+v,a,0,1.5,l-.16,l);for(let M of[y,y+v])m.box("dark",M,0,l-.1,.42,2.5,.42),m.box("lamp",M,2.5,l-.1,.26,.3,.26);for(let M=y+.3;M<y+v-.15;M+=.24)m.box("frame",M,.12,l-.1,.05,1.75,.05);m.span("frame",y+.2,y+v-.2,.3,.38,l-.13,l-.07),m.span("frame",y+.2,y+v-.2,1.6,1.7,l-.13,l-.07);for(let M=-a+.9;M<y-.4;M+=.8)m.bush(M,l-.62,.95,.08);s.yard=m.build()}return Object.defineProperty(s,"lamps",{value:r,enumerable:!1}),s}function rm(i,t,e){let n=qs(t),s=e.base==="1"?-3.3:-1.1,r={pile:[],y:s},o=new hn(i);for(let{x:a,z:l}of n.P)for(let h of[-.42,.42])o.cyl("slab",a+h,-11.5,l,.27,11.5,.27,10);r.pile=o.build(),r.pile.position.y=s-.3,o=new hn(i);for(let{x:a,z:l}of n.P)o.box("conc",a,s-.7,l,1.7,.75,1.1),o.box("conc",a,s,l,.42,-s,.42);for(let a of n.Z)o.box("slab",0,-.62,a,t.W,.5,.3);for(let a of n.X){let l=n.P.filter(f=>f.x===a).map(f=>f.z),h=Math.min(...l),c=Math.max(...l);c>h&&o.box("slab",a,-.62,(h+c)/2,.3,.5,c-h)}if(e.base==="1"){let a=t.W/2,l=t.D/2;o.span("conc",-a,a,s-.1,s+.12,-l,l),o.span("conc",-a,a,s,0,-l,-l+.25),o.span("conc",-a,-a+.25,s,0,-l,l),o.span("conc",a-.25,a,s,0,-l,l);let h=0;for(let c=-a+2;c<a-1.2;c+=2.7)o.car(c,l-3.2,["silver","blue","red","white"][h++%4],0,s+.12)}return r.base=o.build(),r}function om(i,t,e){let n=new hn(i),s=tn(t,e),r=e?t.fh:t.gh,o=qs(t),a=t.W/2,l=t.D/2;if(n.span("slab",-a,a,s-(e?.18:-.02),s+(e?0:.12),-l,l),e<=t.floors){for(let{x:h,z:c}of o.P)n.box("conc",h,s,c,.36,r-.18,.36);for(let h of[-l+.15,l-.15])n.box("slab",0,s+r-.5,h,t.W,.32,.28);for(let h of[-a+.15,a-.15])n.box("slab",h,s+r-.5,0,.28,.32,t.D)}return n.build()}var am=i=>(t,e)=>[i.x+t,i.back?i.z+e:i.z-e];function lm(i,t,e,n){if(t.style)return jp(i,t,e,n);let s=new hn(i),r=tn(t,n),o=t.fh-.18,a=e.rail||"glass",l=co(31+n*77);l();for(let d of t.F){let g=am(d),m=d.back?-1:1,p=t.rooms.filter(I=>I.r===0),x=Ai(t),b=bs(t),w=b.front,[v,y]=g(0,.1),[M]=g(t.fw,.1);s.wall("wall",v,y,M,y,r,o,w,.2,1,n*5+d.i);for(let I of x){let R=I.w-.5,O=d.x+I.x+I.w/2,H=d.z+m*.62,U=d.z+m*1.2;if(s.box("trim",O,r-.16,H,R+.1,.2,1.24),a==="wall")s.box("wall",O,r+.04,U,R,1,.12);else if(a==="steel"){for(let W=-R/2;W<=R/2+.01;W+=.14)s.box("frame",O+W,r+.04,U,.03,.95,.03);s.box("frame",O,r+.98,U,R,.06,.06)}else s.box("rail",O,r+.06,U,R,.92,.03),s.box("steel",O,r+.98,U,R,.05,.07);for(let W of[-1,1])a==="wall"?s.box("wall",O+W*R/2,r+.04,H,.12,1,1.2):(s.box(a==="steel"?"frame":"rail",O+W*R/2,r+.06,H,.03,.92,1.16),s.box("steel",O+W*R/2,r+.98,H,.05,.05,1.2));if(l()<.75&&s.bush(O-R/2+.5,U-m*.35,.9,r+.04),l()<.45&&s.bush(O+R/2-.5,U-m*.35,1.1,r+.04),s.box("lamp",O,r+o-.06,H,.3,.05,.3),I.t==="living")for(let W of[-1,1])s.box("dark",O+W*(I.w/2-.1),r-.18,d.z+m*.68,.2,t.fh,1.42)}for(let I of p)if(I.x>.1){let R=d.x+I.x;for(let O=-3;O<=3;O++)s.box("wood",R+O*.15,r-.18,d.z+m*.05,.075,t.fh,.12)}s.box("trim",d.x+t.fw/2,r+o-.1,d.z+m*.02,t.fw,.1,.1);let _=p.find(I=>I.t==="master");if(_&&!x.includes(_))for(let I=0;I<5;I++)s.box("wood",d.x+_.x+_.w*.82+I*.16,r,d.z+m*.06,.07,o,.12);for(let[I,R]of[[d.L,0],[d.R,t.fw]])if(I){let O=R?-1:1,H=R?b.R:b.L,U=d.x+R+O*.1,[,W]=g(0,0),[,q]=g(0,t.fd);s.wall("wall",U,W,U,q,r,o,H,.2,1,n*3+d.i),H.forEach((k,D)=>{let B=g(0,(k.a+k.b)/2)[1],z=d.x+R-O*.24;k.b-k.a>.8&&(D+n)%3!==1&&(s.box("white",z,r+.18,B,.32,.56,.82),s.wheel(z-O*.17,r+.46,B-.08,.22,.03),s.box("steel",z,r+.12,B,.3,.05,.7))});{let k=g(0,t.fd*.47)[1];for(let D of[0,.16])s.cyl("white",d.x+R-O*.1,r-.2,k+D,.055,t.fh,.055,8)}for(let k of H)k.b-k.a>.8&&s.box("trim",d.x+R+O*-.22,r+2.36,g(0,(k.a+k.b)/2)[1],.5,.07,k.b-k.a+.5)}let S=t.F.length%2&&d.back&&t.c>1;if(S||t.r===1){let[,I]=g(0,t.fd);S&&s.wall("wall",d.x,I,d.x+t.fw,I,r,o,[])}}let h=t.W/2,c=t.cz-t.st/2,f=t.cz+t.st/2,u=[{a:t.st/2-.6,b:t.st/2+.6,lo:.5,hi:2.4,k:"win"}];for(let d of[-h+.1,h-.1])s.wall("dark",d,c,d,f,r,o,u,.2,1,n);t.r===1&&s.wall("wall",-h,c+.1,h,c+.1,r,o,[.2,.5,.8].map(d=>({a:t.W*d-.6,b:t.W*d+.6,lo:.85,hi:2.2,k:"win"})),.2,1,n),s.span("trim",-h-.06,h+.06,r-.2,r-.02,-t.D/2-.06,-t.D/2+.1),s.span("trim",-h-.06,h+.06,r-.2,r-.02,t.D/2-.1,t.D/2+.06);for(let d of[-h,h])s.box("trim",d,r-.2,0,.14,.18,t.D);return s.build()}function Lc(i,t,e,n,s,r){let o=iy(+s||(t.floors>5?1:0),0,4),a=t.cz,l=t.st,h=1.9*o+3.1,c=-h/2;i.span("tile2",-t.W/2+.1,t.W/2-.1,e,e+.03,a-l/2,a+l/2);for(let u=0;u<o;u++){let d=c+.95+u*1.9;i.span("core",d-.9,d+.9,e,e+n,a-l/2+.05,a-l/2+.2),i.span("core",d-.9,d-.8,e,e+n,a-l/2,a+l*.16),i.span("core",d+.8,d+.9,e,e+n,a-l/2,a+l*.16),i.span("steel",d-.8,d+.8,e,e+Math.min(n,2.1),a+l*.1,a+l*.16),r&&i.box("silver",d,e+.04,a-l*.15,1.4,.1,l*.4)}let f=c+1.9*o+.25;for(let u=0;u<9;u++){let d=Math.min(n,.17*(u+1));i.box("conc",f+.15+u*.27,e,a-l*.27,.27,d,l*.4),.17*(18-u)<n+.2&&i.box("conc",f+.15+u*.27,e,a+l*.17,.27,Math.min(n,.17*(18-u)),l*.4)}}function cm(i,t,e,n){if(t.style)return Qp(i,t,e,Lc);let s=new hn(i),r=t.W/2,o=t.D/2,a=t.gh-.18,l=e.ground==="shop";Lc(s,t,.12,a-.12,e.lifts),s.span("tile",-2.6,2.6,.12,.16,t.cz+t.st/2,(t.r===1,o));let h=o;if(l){h=o-5;let f=ao(t),u=(t.W-2.6)/f,d=-r;for(let g=0;g<f;g++)g===Math.floor(f/2)&&(d+=2.6),s.span("wall",d,d+.2,.1,a,h,o-.1),s.span("wall",d+u-.2,d+u,.1,a,h,o-.1),s.span("shop",d+.2,d+u-.2,.1,a-.8,o-.5,o-.45),s.span(["sign","blue","red","wood"][g%4],d+.1,d+u-.1,a-.8,a-.15,o-.2,o+.1),s.span("frame",d+u/2-.04,d+u/2+.04,.1,a-.8,o-.52,o-.38),s.span("tile",d,d+u,.1,.14,h,o),d+=u;s.span("wall",-r,r,.1,a,h-.1,h+.1)}let c=["silver","blue","white","red"];lo(t,e).forEach((f,u)=>{for(let d of[-1.17,1.17])s.span("mark",f.x+d-.04,f.x+d+.04,.12,.14,f.z-2.3,f.z+2.3);u%5!==3&&s.car(f.x,f.z,c[u%4],f.back?Math.PI:0,.12)}),s.span("dark",-2.6,2.6,a-.55,a-.3,h-.2,o+1.5);for(let f of[-2.4,2.4])s.box("wood",f,.1,o+1.3,.2,a-.6,.2);return l||s.box("wood",r-1.1,.12,o+.1-1.1,0,0,0),s.box("wall",-t.pw/2+1.1,.08,t.pl/2-1.7-t.bz,1.5,2.3,1.5),s.box("dark",-t.pw/2+1.1,2.38,t.pl/2-1.7-t.bz,1.8,.12,1.8),s.box("glass",-t.pw/2+1.86,1.05,t.pl/2-1.7-t.bz,.05,.8,.9),s.box("steel",r-1.6,.12,-o-.1+1.2,0,0,0),s.build()}function hm(i,t,e){let n=new hn(i),s=t.W/2,r=t.D/2,o=0,a=e.roof||"garden",l=t.cz+t.st/2,h=t.cz-t.st/2;if(t.style){em(i,t,e,n);let u=co(17);for(let d of $s(t,e.roof).cells)im(n,d,u);return n.build()}for(let u of[-r+.08,r-.08])n.box("wall",0,o,u,t.W,1,.16);for(let u of[-s+.08,s-.08])n.box("wall",u,o,0,.16,1,t.D);for(let u of[-r+.08,r-.08])n.box("trim",0,o+1,u,t.W+.1,.08,.28);for(let u of[-s+.08,s-.08])n.box("trim",u,o+1,0,.28,.08,t.D+.1);n.span("tile",-s+.16,s-.16,0,.03,-r+.16,r-.16);let c=Math.min(6.4,t.W*.55);n.box("wall",0,0,t.cz,c,2.7,t.st-.3),n.box("dark",0,2.7,t.cz,c+.4,.16,t.st+.1),n.box("frame",-c*.25,0,l-.14,.95,2.1,.06),n.cyl("black",c*.22,2.86,t.cz,.75,1.5,.75,14),n.cyl("black",-c*.2,2.86,t.cz,.75,1.5,.75,14);let f=co(17);for(let u of $s(t,e.roof).cells)im(n,u,f);return n.build()}function im(i,t,e){let{x:n,z:s,w:r,d:o}=t,a=u=>n+u*r,l=u=>s+u*o,h=u=>i.box(u,n,.03,s,r,.06,o),c=(u,d,g=2.5)=>{for(let m of[-1,1])for(let p of[-1,1])i.box("wood",n+m*(u/2-.1),0,s+p*(d/2-.1),.16,g,.16);for(let m=-u/2;m<=u/2+.01;m+=.42)i.box("wood",n+m,g,s,.1,.16,d+.4)},f=(u,d,g,m)=>{i.box("sofa",u,.09,d,g,.42,.75),i.box("sofa",u,.5,d+m*.3,g,.4,.18)};if(t.k==="garden"){h("lawn");for(let u=-r/2+.45;u<r/2-.2;u+=.85)i.box("wood2",n+u,0,s+o/2-.22,.75,.42,.45),i.bush(n+u,s+o/2-.22,.8+e()*.5,.4);for(let u=-o/2+.5;u<o/2-.7;u+=.85)i.box("wood2",n-r/2+.22,0,s+u,.45,.42,.75),i.bush(n-r/2+.22,s+u,.8+e()*.6,.4);i.tree(a(-.12),l(-.18),.6,.08),r>4&&i.tree(a(.28),l(.12),.5,.08),o>5&&i.tree(a(.05),l(.28),.45,.08),i.span("tile",a(.1),a(.5),.09,.11,l(-.5),l(-.5)+.9),i.box("wood",a(.3),.09,l(-.32),1.5,.42,.42)}if(t.k==="pool"){let u=Math.min(r-1.2,9.5),d=Math.min(o-1.1,5.2);if(i.box("wood2",n,.03,s,r,.3,o),i.box("tile2",n,.33,s,u+.5,.09,d+.5),i.box("pool",n,.36,s,u,.08,d),o-d>1.9){for(let g=-u/2+.8;g<u/2;g+=1.5)i.box("white",n+g,.36,s-d/2-.95,.62,.22,1.5),i.box("white",n+g,.55,s-d/2-1.5,.62,.3,.45);i.cyl("wood",n+u/2-.3,.33,s-d/2-.9,.05,2.2,.05,8),i.cyl("rug",n+u/2-.3,2.35,s-d/2-.9,1.2,.45,.05,14)}for(let g of[-.18,.18])i.cyl("silver",n+u/2-.1,.4,s+g*1.6,.03,.85,.03,6)}if(t.k==="hall"){let u=r-.2,d=o-.2,g=3;h("tile");for(let[m,p,x,b]of[[-u/2,d/2,u/2,d/2],[-u/2,-d/2,u/2,-d/2],[-u/2,-d/2,-u/2,d/2],[u/2,-d/2,u/2,d/2]]){let w=Math.hypot(x-m,b-p);i.wall("wall",n+m,s+p,n+x,s+b,0,g,[{a:.35,b:w-.35,lo:.1,hi:2.6,k:"win"}],.18,1,1)}i.box("dark",n,g,s,r+.3,.18,o+.3)}if(t.k==="seat"&&(h("wood2"),c(r-.3,o-.3),f(n,s-o/2+.75,Math.min(r-1,3),-1),o>3&&f(n,s+o/2-.75,Math.min(r-1,3),1),i.box("wood",n,.09,s,Math.min(1.1,r*.4),.36,.6)),t.k==="bbq"){h("tile");let u=Math.min(r-.5,3.2);if(i.box("dark",n,.09,s-o/2+.5,u,.85,.7),i.box("steel",n,.94,s-o/2+.5,u+.08,.06,.76),i.box("black",n-u*.22,1,s-o/2+.5,.9,.1,.55),i.box("lamp",n-u*.22,1.1,s-o/2+.5,.7,.03,.4),o>2.6){i.cyl("wood2",n,.09,s+o*.16,.1,.7,.1,8),i.cyl("wood",n,.78,s+o*.16,.65,.06,.65,18);for(let d=0;d<4;d++)i.cyl("sofa",n+Math.cos(d*1.571+.7)*1.05,.09,s+o*.16+Math.sin(d*1.571+.7)*Math.min(1.05,o*.3),.22,.45,.22,10)}}if(t.k==="gym"){h("black"),c(r-.3,o-.3,2.7),i.box("pane",n,2.86,s,r,.04,o);for(let u=0;u<Math.min(3,Math.floor(r/1.3));u++){let d=n-r/2+.9+u*1.25;i.box("silver",d,.12,s-o*.12,.75,.16,1.7),i.box("steel",d,.28,s-o*.12-.75,.7,1.05,.08),i.box("black",d,1.3,s-o*.12-.75,.6,.35,.06)}i.box("red",a(.2),.3,l(.36),1.2,.14,.35),i.box("steel",a(-.25),.1,l(.38),1.2,.8,.3)}if(t.k==="play"){h("rug"),i.box("blue",a(-.2),.09,s,1,1.25,1);for(let u of[-1,1])for(let d of[-1,1])i.box("crane",a(-.2)+u*.5,.09,s+d*.5,.1,2.2,.1);i.box("red",a(-.2),2.25,s,1.3,.12,1.3);for(let u=0;u<6;u++)i.box("crane",a(-.2)+.6+u*.28,1.15-u*.19,s,.32,.07,.6);if(r>3.6){let u=a(.3);for(let d of[-.9,.9])i.box("red",u,.09,s+d,.09,2.1,.09);i.box("red",u,2.1,s,.09,.09,1.9);for(let d of[-.35,.35]){for(let g of[-.16,.16])i.box("steel",u,.6,s+d+g,.02,1.5,.02);i.box("wood2",u,.55,s+d,.28,.05,.4)}}}if(t.k==="pray"){h("tile3"),c(r-.2,o-.2,2.6),i.box("white",n,2.78,s,r,.06,o);for(let u=-r/2+.6;u<r/2-.35;u+=.85)for(let d=-o/2+.8;d<o/2-.5;d+=1.4)i.box("sign",n+u,.09,s+d,.68,.02,1.15);i.box("wall",n,.09,s-o/2+.1,r-.4,2.2,.1)}if(t.k==="wash"){for(let d of[-1,1])i.box("steel",n+d*(r/2-.25),.03,s,.08,1.9,.08),i.box("steel",n+d*(r/2-.25),1.85,s,.06,.06,Math.min(o-.4,2.2));let u=["white","blue","cloth","red","quilt"];for(let d of[-.8,0,.8])if(Math.abs(d)<o/2-.3){i.box("steel",n,1.88,s+d,r-.5,.015,.015);for(let g=-r/2+.8,m=0;g<r/2-.7;g+=.95,m++)e()<.75&&i.box(u[Math.floor(e()*5)],n+g,1.88-.8,s+d,.7,.8,.03)}}if(t.k==="solar")for(let u=-o/2+.8;u<o/2-.4;u+=1.7)for(let d=-r/2+.95;d<r/2-.7;d+=1.8)i.box("solar",n+d,.75,s+u,1.65,.06,1.05),i.box("steel",n+d,.03,s+u,.08,.72,.08)}function Dc(i,t,e,n,s,r){let o=new hn(i),a=am(e),l=t.rooms,h={bath:"tile2",kitchen:"tile2",foyer:"tile",corr:"tile",dining:"tile",living:t.style?"tile":"tile3",master:"tile3",bed:"tile3",store:"tile",pray:"rug"},c=(f,u,d,g,m,p,x)=>{let[b,w]=a(u,d);o.box(f,b,n+p,w,g,x,m)};for(let f of l)c(h[f.t],f.x+f.w/2,f.y+f.h/2,f.w,f.h,0,.04);for(let f of Xs(t,e).lines){let u=f.out?.2:.11,d=f.ax==="u"?a(f.a,f.at):a(f.at,f.a),g=f.ax==="u"?a(f.b,f.at):a(f.at,f.b),m=f.holes.map(p=>({...p,a:p.a-f.a,b:p.b-f.a,hi:r?p.hi:p.k==="gap"?9:p.hi,k:r&&p.bal?"gap":p.k}));if(o.wall("part",...d,...g,n,s,m,u),!r)o.wall("cap",...d,...g,n+s,.035,m.filter(p=>p.k==="gap").map(p=>({...p,hi:1})),u+.01);else for(let p of f.holes){let x=(b,w,v,y,M,_,S=0)=>{let I=f.ax==="u"?(w+v)/2:f.at+S,R=f.ax==="u"?f.at+S:(w+v)/2;c(b,I,R,f.ax==="u"?v-w:_,f.ax==="u"?_:v-w,y,M-y)};if(p.d){if(x("wood",p.a-.03,p.a+.04,.04,p.hi,u+.05),x("wood",p.b-.04,p.b+.03,.04,p.hi,u+.05),x("wood",p.a,p.b,p.hi-.05,p.hi+.02,u+.05),p.d.k==="main")x("wood",p.a+.04,p.b-.04,.04,p.hi-.05,.05),x("steel",p.b-.16,p.b-.1,1,1.16,.16);else if(p.d.k==="door"){let b=p.d.r,w=p.b-p.a-.08,v=f.ax==="u"?b.y+b.h/2:b.x+b.w/2,y=Math.sign(v-f.at),M=f.ax==="u"?[p.a+.05,f.at+y*(w/2+.06),.045,w]:[f.at+y*(w/2+.06),p.a+.05,w,.045];c("wood2",...M,.04,2.03);let _=f.ax==="u"?[p.a+.05,f.at+y*(w-.02),.12,.1]:[f.at+y*(w-.02),p.a+.05,.1,.12];c("steel",..._,1,.04)}}else if(p.bal){let b=(p.a+p.b)/2;x("pane",p.a,b,.06,p.hi,.03,.03);for(let w of[p.a,b-.05,p.b-.05])x("frame",w,w+.05,.04,p.hi,.1);x("frame",p.a,p.b,p.hi-.06,p.hi,.1)}}}for(let f of l)Nc(c,f,t.style);if(r){c("white",t.fw/2,t.fd/2,t.fw,t.fd,s-.03,.04);for(let f of l)sy(c,f,t,o,a,n)}for(let f of Ai(t)){c("tile",f.x+f.w/2,-.62,f.w-.5,1.24,-.12,.14),c("rail",f.x+f.w/2,-1.2,f.w-.5,.04,.02,.9),c("steel",f.x+f.w/2,-1.2,f.w-.5,.07,.92,.05);let[u,d]=a(f.x+.7,-.9);o.bush(u,d,1,n);let[g,m]=a(f.x+f.w-.7,-.9);if(o.bush(g,m,.8,n),f.w>3.4){let p=f.x+f.w/2;c("wood",p,-.65,.46,.46,.42,.03),c("frame",p,-.65,.05,.05,.02,.4),c("white",p,-.62,.08,.08,.45,.09);for(let x of[-1,1]){let b=p+x*.68;c("wood2",b,-.65,.5,.5,.36,.05),c("cloth",b,-.65,.44,.44,.4,.07),c("wood2",b+x*.24,-.65,.04,.5,.4,.45);for(let w of[-1,1])for(let v of[-1,1])c("wood2",b+w*.21,-.65+v*.21,.04,.04,.02,.36)}}}return o.build()}function sy(i,t,e,n,s,r){let o=t.x+t.w/2,a=t.y+t.h/2,l=2.87,h=Ai(e).includes(t),c=e.style;if(c?nm(i,t,l,n,s,r):i("lamp",o+(/bed|living|dining|master/.test(t.t)?Math.min(1,t.w*.28):0),a,.34,.34,l-.05,.05),!c&&/bed|living|dining|master/.test(t.t)&&(i("white",o,a,.05,.05,l-.32,.32),i("white",o,a,.2,.2,l-.4,.1),i("wood2",o,a,1.3,.12,l-.36,.02),i("wood2",o,a,.12,1.3,l-.36,.02),i("lamp",o-Math.min(1,t.w*.28),a,.34,.34,l-.05,.05)),t.r===0){let f=Math.min(t.w-1.05,t.w*(c==="glass"?.82:c==="green"?.74:h?.62:.5));for(let u of[-1,1])for(let d=0;d<7;d++)i("bed",o+u*(f/2-.02+d*.062),.17+d%2*.035,.075,.075,.07,2.44);i("wood",o,.17,f+.75,.05,2.52,.05),/bed|master/.test(t.t)&&i("white",t.x+t.w-.8,.24,.85,.22,2.45,.27)}if(/bed|master/.test(t.t)&&!c)for(let f of[-.42,.42])i("wood",o+f,t.y+t.h-.08,.5,.03,1.5,.62),i(f<0?"leaf2":"rug",o+f,t.y+t.h-.1,.42,.03,1.54,.54);if(t.t==="living"){let f=t.x+(c?t.w*.3:1.3);i("wood",f,t.y+t.h-.08,1.3,.03,1.45,.75),i("quilt",f,t.y+t.h-.1,1.2,.03,1.5,.65),i("leaf",t.x+t.w-.4,.75,.35,.35,.4,.9),i("white",t.x+t.w-.4,.75,.36,.36,.04,.38)}t.t==="kitchen"&&(i("wood2",o,t.y+t.h-.26,t.w-.3,.36,1.62,.66),i("steel",t.x+t.w*.4,t.y+t.h-.3,.62,.46,1.5,.12)),t.t==="bath"&&(i("pane",t.x+t.w-.09,t.y+t.h*.45,.03,.5,1.15,.75),i("steel",o,t.y+.12,.22,.22,2.05,.03)),t.t==="dining"&&!c&&(i("frame",t.x+t.w*.55,a,.02,.02,2.1,.7),i("lamp",t.x+t.w*.55,a,.5,.3,1.95,.16))}function Nc(i,t,e){let{x:n,y:s,w:r,h:o,t:a}=t,l=d=>n+d,h=d=>s+d,c=.16,f=(d,g,m,p,x,b="wood",w=.05)=>{for(let v of[-1,1])for(let y of[-1,1])i(b,d+v*(m/2-w),g+y*(p/2-w),w,w,.04,x)},u=(d,g,m,p,x,b)=>{let w=(M,_,S,I,R,O,H)=>b?i(M,d+S*x,g+_,R,I,O,H):i(M,d+_,g+S*x,I,R,O,H),v=m>1.9?3:m>1.3?2:1,y=m-.36;w("sofa",0,0,m,p,.14,.2),w("sofa",0,p/2-.1,m,.2,.14,.66);for(let M of[-1,1])w("sofa",M*(m/2-.09),0,.18,p,.14,.46);for(let M=0;M<v;M++){let _=(M+.5)/v*y-y/2;w("sofa",_,-.06,y/v-.02,p-.3,.33,.15),w("sofa",_,p/2-.26,y/v-.03,.17,.46,.38)}for(let M of[-1,1])for(let _ of[-1,1])w("wood",M*(m/2-.1),_*(p/2-.1),.05,.05,.04,.11);v>1&&(w("cloth",-y/2+.22,p/2-.42,.4,.13,.5,.36),w("quilt",y/2-.22,p/2-.42,.38,.13,.5,.34))};if(a==="bed"||a==="master"){let d=Math.min(a==="master"?1.8:1.5,r-.7),g=Math.min(2.05,o-.7),m=l(r/2),p=h(o-c-g/2),x=h(o-c+.02);i("wood",m,p,d+.08,g,.12,.16),f(m,p,d,g,.1),i("bed",m,p,d,g-.05,.27,.22),i("quilt",m,p-g*.16,d+.09,g*.64,.33,.2),i("bed",m,p+g*.13,d+.1,.26,.45,.1);for(let b of[-.25,.25])i("bed",m+b*d,p+g/2-.3,d*.43,.4,.5,.15),i("cloth",m+b*d*.8,p+g/2-.5,.36,.14,.52,.3);for(let b=0;b<5;b++)i("sofa",m+(b-2)*(d+.3)/5,x,(d+.3)/5-.01,.1,.3,.82);for(let b of[-1,1])if(d+1.2<r){let w=m+b*(d/2+.32);i("wood",w,h(o-c-.25),.42,.4,.16,.34),i("steel",w,h(o-c-.46),.12,.02,.32,.02),f(w,h(o-c-.25),.42,.4,.14),i("steel",w,h(o-c-.25),.03,.03,.5,.2),i("lamp",w,h(o-c-.25),.2,.2,.7,.2)}if(o>3.2&&r>2.7){let b=Math.min(1.7,o*.42),w=h(o*.28),v=b>1.3?3:2;i("wood2",l(r-c-.3),w,.55,b,.04,2.1);for(let y=0;y<v;y++){let M=w-b/2+(y+.5)*b/v;i("wood2",l(r-c-.585),M,.02,b/v-.015,.1,1.98),i("steel",l(r-c-.605),M+(y%2?-1:1)*(b/v/2-.06),.02,.02,.9,.34)}}r>3&&i("rug",m,p-g*.42,d+.9,1.1,.04,.015)}if(a==="living"){let d=Math.min(2.3,r-1.75),g=.3+d/2,m=Math.min(1.8,o*.5);i("rug",l(r/2),h(o*.5),Math.min(3,r-.8),Math.min(2.2,o-.7),.04,.015),u(l(g),h(o-.6),d,.88,1),u(l(.62),h(o*.4),.86,.84,-1,1);{let p=l(r/2+.1),x=h(o*.46);i("wood",p,x,1.05,.6,.36,.045),i("wood2",p,x,.85,.42,.14,.03),f(p,x,1.05,.6,.34,"frame",.04),i("white",p-.2,x,.26,.2,.405,.03),i("counter",p-.2,x,.22,.16,.435,.025),i("leaf2",p+.28,x,.16,.16,.4,.2)}i("wood",l(r-.3),h(o*.42),.38,m,.16,.3),i("white",l(r-.3),h(o*.42),.4,m+.02,.46,.02),f(l(r-.3),h(o*.42),.36,m,.14),i("black",l(r-.16),h(o*.42),.04,Math.min(1.4,o*.4),.78,.78),i(e?"marbleD":"wood2",l(r-.135),h(o*.42),.02,m+.3,.16,e?2.4:2.1)}if(a==="dining"){let d=Math.min(1.8,Math.max(1.2,r*.3)),g=Math.min(.95,o-1.3),m=l(Math.max(d/2+.5,r*.55)),p=h(o/2);i("wood",m,p,d,g,.73,.04),i("frame",m,p,d-.3,.06,.66,.07),f(m,p,d-.1,g-.1,.7,"frame",.05);for(let x of[-1,1])for(let b=0;b<2+(d>1.5);b++){let w=2+(d>1.5),v=m+(b-(w-1)/2)*d/w,y=p+x*(g/2+.2);i("cloth",v,y,.43,.42,.43,.07),i("cloth",v,y+x*.2,.42,.06,.52,.42),f(v,y,.42,.4,.42,"frame",.03)}if(r>4.5){i("silver",l(.45),h(.45),.66,.66,.06,1.72),i("frame",l(.45),h(.79),.66,.012,1.12,.015);for(let x of[.7,1.25])i("steel",l(.2),h(.8),.025,.03,x,.3)}i("white",m,p,.16,.16,.77,.13),i("leaf2",m,p,.22,.22,.88,.24)}if(a==="kitchen"){i("white",l(r/2),h(o-.34),r-.24,.58,.12,.76);{let d=Math.max(2,Math.round((r-.24)/.5));for(let g=0;g<d;g++){let m=l(.12+(g+.5)*(r-.24)/d);i("frame",m+(r-.24)/d/2,h(o-.635),.008,.012,.14,.72),i("steel",m,h(o-.645),.18,.015,.8,.015)}}i("counter",l(r/2),h(o-.35),r-.22,.62,.88,.05),i("white",l(r-.36),h(o*.45),.58,o*.55,.04,.84),i("counter",l(r-.37),h(o*.45),.62,o*.55,.88,.05),i("black",l(r*.4),h(o-.34),.6,.42,.93,.04),i("steel",l(r-.37),h(o*.4),.42,.55,.91,.03),o>2.6&&i("silver",l(.42),h(o*.3),.62,.62,.04,1.42)}if(a==="bath"&&(i("white",l(r*.5),h(o-.42),.38,.55,.04,.4),i("white",l(r*.5),h(o-.2),.42,.18,.04,.78),i("white",l(r-.32),h(o*.45),.4,.5,.7,.14),i("counter",l(r-.32),h(o*.45),.3,.3,.04,.66),i("pane",l(r/2),h(Math.min(o*.3,1)),r-.2,.04,.04,1.4),i("tile",l(r/2),h(Math.min(o*.15,.5)),r-.24,Math.min(o*.28,.9),.04,.03)),a==="foyer"&&(i("wood",l(r-.28),h(o*.45),.3,Math.min(1.1,o*.35),.04,.85),i("rug",l(r*.42),h(o-.6),Math.min(.8,r-.4),.5,.04,.015)),a==="store")for(let d of[.2,.75,1.3])i("wood2",l(r/2),h(o-.3),r-.3,.4,d,.05);a==="pray"&&i("sofa",l(r/2),h(o/2),.7,1.15,.04,.02)}function um(i,t){let e=new hn(i);for(let[n,s]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])e.box("crane",n,0,s,.12,t,.12);for(let n=0;n<t;n+=1.6)for(let s of[-.5,.5])e.box("crane",0,n,s,1,.07,.07),e.box("crane",s,n,0,.07,.07,1);return e.box("crane",5.5,t,0,17,.5,.5),e.box("conc",-3,t-.9,0,1.6,1.3,1.1),e.box("crane",0,t,0,1.1,2.6,1.1),e.box("black",10.5,t-7,0,.04,7,.04),e.box("conc",10.5,t-7.6,0,1.1,.6,1.1),e.build()}function fm(i,t,e,n){let[s,...r]=t.split(";"),[o,a]=s.split(",").map(Number),l=Math.sqrt(e/(o*a)),h=new hn(i);for(let c of r){let[f,u,d,g]=c.split(",").map(Number),m=(f+d/2-o/2)*l,p=(u+g/2-a/2)*l;h.box("part",m,0,p,d*l,n,g*l),h.box("cap",m,n,p,d*l+.01,.04,g*l+.01)}return{g:h.build(),w:o*l,h:a*l}}var os=1190,fi=842,Ms=940,ws=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ge=i=>Math.round(i*10)/10,un=i=>{let t=Math.round(i/Yn*12);return`${Math.floor(t/12)}'-${t%12}"`},yt={ink:"#16211c",wall:"#22302a",thin:"#5d6b64",dim:"#8a3b12",fur:"#7d8a83",glass:"#2b7a9b",green:"#005f2e",grid:"#b0482f"},Ci=class{constructor(){this.o=[]}fit(t,e,n,s,r=70,o=70,a=Ms-140,l=fi-150){let h=Math.min(a/(n-t),l/(s-e));return this.k=h,this.ox=r+(a-h*(n-t))/2-t*h,this.oy=o+(l-h*(s-e))/2-e*h,this}x(t){return ge(this.ox+t*this.k)}y(t){return ge(this.oy+t*this.k)}raw(t){return this.o.push(t),this}rect(t,e,n,s,r=""){let o=this.x(Math.min(t,n)),a=this.y(Math.min(e,s));return this.raw(`<rect x="${o}" y="${a}" width="${ge(Math.abs(n-t)*this.k)}" height="${ge(Math.abs(s-e)*this.k)}" ${r}/>`)}line(t,e,n,s,r=`stroke="${yt.thin}"`){return this.raw(`<path d="M${this.x(t)} ${this.y(e)}L${this.x(n)} ${this.y(s)}" ${r}/>`)}circ(t,e,n,s){return this.raw(`<circle cx="${this.x(t)}" cy="${this.y(e)}" r="${n}" ${s}/>`)}text(t,e,n,s=14,r="",o=0,a=0){return this.raw(`<text x="${ge(this.x(t)+o)}" y="${ge(this.y(e)+a)}" font-size="${s}" ${r}>${ws(n)}</text>`)}dim(t,e,n,s,r,o=13,a){let l=Math.abs(n-t)<1e-6,h=this.x(t)+(l?r:0),c=this.y(e)+(l?0:r),f=this.x(n)+(l?r:0),u=this.y(s)+(l?0:r),d=Math.hypot(f-h,u-c);if(d<8)return this;let g=`stroke="${yt.dim}" stroke-width=".8"`,m=a||un(Math.hypot(n-t,s-e)),p=(h+f)/2,x=(c+u)/2,b=d<m.length*o*.5?Math.max(9,d/(m.length*.52)):o;return this.raw(`<path d="M${ge(h)} ${ge(c)}L${ge(f)} ${ge(u)}${l?`M${this.x(t)+Math.sign(r)*5} ${c}H${ge(h+Math.sign(r)*5)}M${this.x(t)+Math.sign(r)*5} ${u}H${ge(h+Math.sign(r)*5)}`:`M${h} ${this.y(e)+Math.sign(r)*5}V${ge(c+Math.sign(r)*5)}M${f} ${this.y(e)+Math.sign(r)*5}V${ge(c+Math.sign(r)*5)}`}M${ge(h-4)} ${ge(c+4)}l8 -8M${ge(f-4)} ${ge(u+4)}l8 -8" ${g} fill="none"/>`),this.raw(`<text x="${ge(p)}" y="${ge(x-5)}" font-size="${ge(b)}" fill="${yt.dim}" paint-order="stroke" stroke="#fff" stroke-width="3" ${l?`transform="rotate(-90 ${ge(p)} ${ge(x)})"`:""}>${m}</text>`)}end(){return this.o.join("")}},dm=i=>({bed:"#fff",quilt:"#dfe9ee",sofa:"#dbe7e2",cloth:"#efe7d8",rug:"none",white:"#fff",counter:"#e3e7e5",wood:"#efe4d6",wood2:"#f3eadf",steel:"#e8ecec",silver:"#eef0f0",black:"#c9cfcc",leaf2:"#d5e6cd",lamp:"none",pane:"none",tile:"none"})[i]||"#fff";function Nu(i,t="bn"){let e=t==="en",n=(T,G)=>e?G:T,s=oo(i),r=n(i.nameBn,i.nameEn||i.nameBn)||n("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),o=n(i.areaBn,i.areaEn||i.areaBn)||"",a=Ai(s),l=qs(s),h=lo(s,i),c=T=>n(...ro[T.t]),f=s.W/2,u=s.D/2,d='text-anchor="middle" font-weight="600"',g='text-anchor="middle"',m=T=>e?String(T):String(T).replace(/\d/g,G=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF"[G]),p=`fill="${yt.thin}" text-anchor="middle"`,x=T=>(G,et)=>[T.x+G,T.back?T.z+et:T.z-et],b=`stroke="${yt.ink}" stroke-width="1" fill="none"`,w=i.ground==="shop",v=Math.min(4,+i.lifts||(s.floors>5?1:0)),y={},M=(T,G)=>{let et=s.rooms.filter(j=>j.t===T.t);return c(T)+(et.length>1?" "+m(et.indexOf(T)+1):"")};function _(T,G,et={}){let j=x(G),V=(E,A,N,Q,K)=>{let[rt,ft]=j(E,A),[it,nt]=j(E+N,A+Q);return T.rect(rt,ft,it,nt,K)},ht=E=>E.out?.25:.127;if(et.furn){let E=(A,N,Q,K,rt,ft,it)=>{ft>1.2||K<.06||rt<.06||A==="rug"||V(N-K/2,Q-rt/2,K,rt,`fill="${dm(A)}" stroke="${yt.fur}" stroke-width=".7"`)};for(let A of s.rooms)Nc(E,A)}for(let E of a)V(E.x+.25,-1.25,E.w-.5,1.25,`fill="#f4f7f5" stroke="${yt.ink}" stroke-width="1"`),V(E.x+.33,-1.17,E.w-.66,1.17,`fill="none" stroke="${yt.thin}" stroke-width=".6"`);let{lines:ct,doors:ut}=Xs(s,G);for(let E of ct){let A=ht(E),N=(K,rt)=>{rt-K>.01&&(E.ax==="u"?V(K,E.at-A/2,rt-K,A,`fill="${et.light?"#9aa6a0":yt.wall}"`):V(E.at-A/2,K,A,rt-K,`fill="${et.light?"#9aa6a0":yt.wall}"`))},Q=E.a-(E.ax==="u",0);for(let K of[...E.holes].sort((rt,ft)=>rt.a-ft.a))if(N(Q,K.a),Q=K.b,K.k==="win")for(let rt of[-A/2,0,A/2]){let[ft,it]=E.ax==="u"?j(K.a,E.at+rt):j(E.at+rt,K.a),[nt,gt]=E.ax==="u"?j(K.b,E.at+rt):j(E.at+rt,K.b);T.line(ft,it,nt,gt,`stroke="${yt.glass}" stroke-width="1"`)}N(Q,E.b)}for(let E of ut){if(E.k==="open")continue;let A=E.b-E.a,N=E.r,Q=E.ax==="u"?N.y+N.h/2:N.x+N.w/2,K=Math.sign(Q-E.at)||1,rt=E.ax==="u"?j(E.a,E.at):j(E.at,E.a),ft=E.ax==="u"?j(E.a,E.at+K*A):j(E.at+K*A,E.a),it=E.ax==="u"?j(E.b,E.at):j(E.at,E.b),nt=(ft[0]-rt[0])*(it[1]-rt[1])-(ft[1]-rt[1])*(it[0]-rt[0])>0?1:0;T.raw(`<path d="M${T.x(rt[0])} ${T.y(rt[1])}L${T.x(ft[0])} ${T.y(ft[1])}A${ge(A*T.k)} ${ge(A*T.k)} 0 0 ${nt} ${T.x(it[0])} ${T.y(it[1])}" fill="none" stroke="${yt.ink}" stroke-width="1"/>`)}if(et.names)for(let E of s.rooms){let[A,N]=j(E.x+E.w/2,E.y+E.h/2),Q=E.w*T.k,K=E.h*T.k,rt=et.names===2?M(E):c(E),ft=Math.max(8.5,Math.min(et.names===2?17:13,Q/(rt.length*.52+1),K/3)),it=`${un(E.w-.13)} x ${un(E.h-.13)}`,nt=K>ft*2.6&&Q>34,gt='paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"';Q<16||(T.text(A,N,rt,ge(ft),`${d} ${gt}`,0,nt?-1:ft*.35),nt&&Q>58&&T.text(A,N,it,ge(Math.max(8,Math.min(ft*.86,Q/9.2))),`${g} fill="${yt.dim}" ${gt}`,0,ft*1.02))}return{P:j,lines:ct,doors:ut,q:V}}function S(T,G=1){let et=v,j=s.cz,V=s.st,ht=1.9*et+3.1,ct=-ht/2;T.rect(-f,j-V/2,f,j+V/2,'fill="#f6f8f6" stroke="none"');for(let E=0;E<et;E++){let A=ct+.95+E*1.9;T.rect(A-.9,j-V/2,A+.9,j+V*.16,`fill="#fff" stroke="${yt.wall}" stroke-width="3"`),T.line(A-.8,j-V/2+.1,A+.8,j+V*.1),T.line(A+.8,j-V/2+.1,A-.8,j+V*.1),T.text(A,j-V*.15,n("\u09B2\u09BF\u09AB\u099F","Lift"),11,`${d} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,4)}let ut=ct+1.9*et+.15;T.rect(ut,j-V*.47,ut+2.6,j+V*.37,`fill="#fff" stroke="${yt.wall}" stroke-width="1.5"`);for(let E=1;E<10;E++)T.line(ut+E*.26,j-V*.47,ut+E*.26,j+V*.37);T.line(ut,j-V*.05,ut+2.6,j-V*.05,`stroke="${yt.ink}" stroke-width="2"`),G&&T.text(ut+1.3,j,n("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Stairs"),11,`${d} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,13);for(let E of[-1,1])T.rect(E*f-.125,j-V/2,E*f+.125,j+V/2,`fill="${yt.wall}"`),T.rect(E*f-.13,j-.6,E*f+.13,j+.6,`fill="#fff" stroke="${yt.glass}"`);s.r===1&&T.rect(-f,j-V/2-.125,f,j-V/2+.125,`fill="${yt.wall}"`)}let I=(T,G=.36,et=`fill="${yt.ink}"`)=>{for(let j of l.P)T.rect(j.x-G/2,j.z-G/2,j.x+G/2,j.z+G/2,et)},R={s:180,n:0,e:90,w:270,se:135,sw:225}[i.face],O=(T,G)=>R===void 0?"":`<g transform="translate(${T} ${G}) rotate(${(180-R+360)%360})"><circle r="21" fill="#fff" stroke="${yt.ink}"/><path d="M0 -19L7 11L0 6L-7 11Z" fill="${yt.ink}"/></g><text x="${T}" y="${G+40}" font-size="13" ${g}>${n("\u0989\u09A4\u09CD\u09A4\u09B0","North")} </text>`,H=T=>{let G=T.k*Yn*10,et=70,j=fi-34;return`<path d="M${et} ${j}h${ge(G)}m0 -5v10M${et} ${j-5}v10M${ge(et+G/2)} ${j-3}v6" stroke="${yt.ink}" fill="none"/><text x="${ge(et+G+10)}" y="${j+5}" font-size="13">${n("\u09E7\u09E6 \u09AB\u09C1\u099F","10 ft")}</text>`},U=[],W=(T,G,et,j,V=[],ht={})=>{let ct=214,ut=0,E=V.filter(Boolean).map(A=>{if(typeof A=="string"){ut&&(ct+=12),ut=0;let N=[],Q="";for(let rt of A.split(" "))(Q+rt).length>30&&(N.push(Q.trim()),Q=""),Q+=rt+" ";N.push(Q.trim());let K=N.map(rt=>`<text x="962" y="${ct+=19}" font-size="13.5" fill="#33413a">${ws(rt)}</text>`).join("");return ct+=8,K}return ut=1,ct+=23,`<text x="962" y="${ct}" font-size="14">${ws(A[0])}</text><text x="1166" y="${ct}" font-size="14" font-weight="600" text-anchor="end">${ws(A[1])}</text><path d="M962 ${ct+6}H1166" stroke="#d5ddd8"/>`}).join("");U.push({id:T,no:G,title:et,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${os} ${fi}" font-family="Anek,sans-serif" fill="${yt.ink}" role="img" aria-label="${ws(et+", "+r)}"><rect width="${os}" height="${fi}" fill="#fff"/><path d="M14 14H${os-14}V${fi-14}H14ZM${Ms} 14V${fi-14}" fill="none" stroke="${yt.ink}" stroke-width="1.6"/><g>${j.end()}</g>${ht.noBar?"":H(j)}${ht.north?O(Ms-48,52):""}<rect x="${Ms}" y="14" width="${os-Ms-14}" height="74" fill="${yt.green}"/><text x="962" y="46" font-size="20" font-weight="600" fill="#fff">VPD Properties</text><text x="962" y="70" font-size="14" fill="#dcefdf">&amp; Development</text><text x="962" y="118" font-size="${Math.min(23,340/r.length)}" font-weight="600">${ws(r)}</text><text x="962" y="140" font-size="14.5" fill="#33413a">${ws(o)}</text><path d="M${Ms} 154H${os-14}M${Ms} 206H${os-14}M${Ms} ${fi-118}H${os-14}M${Ms} ${fi-62}H${os-14}" stroke="${yt.ink}"/><text x="962" y="187" font-size="${Math.min(20,330/et.length)}" font-weight="600">${ws(et)}</text>${E}${[n("\u09A7\u09BE\u09B0\u09A3\u09BE \u09A8\u0995\u09B6\u09BE, \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09AF\u09BC\u0964","Concept drawing, not for"),n("\u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u09AE\u09BE\u09AA, \u09B0\u09A1 \u0993 \u09AD\u09BF\u09A4 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8","construction. A licensed engineer"),n("\u09A8\u09BF\u09AC\u09A8\u09CD\u09A7\u09BF\u09A4 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u0993 \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF\u0964","and architect set the final design.")].map((A,N)=>`<text x="962" y="${fi-97+N*16}" font-size="12.5" fill="#8a3b12">${A}</text>`).join("")}<text x="962" y="${fi-30}" font-size="15">${n("\u09AA\u09BE\u09A4\u09BE","Sheet")}</text><text x="1166" y="${fi-28}" font-size="24" font-weight="600" text-anchor="end">${G}</text></svg>`})},q=s.F[0],k=Math.round(s.W*s.D/.092903),D=T=>m(Math.round(T).toLocaleString("en-IN"))+n(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft"),B=T=>(T.w-.13)*(T.h-.13)/.092903,z=s.pw/2,$=s.pl/2,pt=Math.min(s.road,9);{let T=nt=>nt?Math.min(nt,9):0,G=T(s.rd.f),et=T(s.rd.b),j=T(s.rd.l),V=T(s.rd.r),ht=.6,ct=-z-(j?j+ht+1:2),ut=z+(V?V+ht+1:2),E=-$-(et?et+ht+1:1.5),A=$+G+ht+1,N=new Ci().fit(ct-.8,E-.4,ut+.6,A+.4),Q=s.bz,K=`fill="#e9ecea" stroke="${yt.thin}"`,rt='stroke="#fff" stroke-width="2" stroke-dasharray="14 9"',ft=nt=>m(Math.round(nt/Yn))+n(" \u09AB\u09C1\u099F \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE"," ft road"),it=(nt,gt)=>N.raw(`<text transform="translate(${N.x(nt)+5} ${N.y(-$*.35)}) rotate(-90)" font-size="15" ${d}>${gt}</text>`);j&&N.rect(-z-ht-j,E,-z-ht,$+ht,K),V&&N.rect(z+ht,E,z+ht+V,$+ht,K),et&&N.rect(ct,-$-ht-et,ut,-$-ht,K),N.rect(ct,$+ht,ut,$+ht+G,K),N.line(ct,$+ht+G/2,ut,$+ht+G/2,rt),et&&(N.line(ct,-$-ht-et/2,ut,-$-ht-et/2,rt),N.text(0,-$-ht-et/2,ft(s.rd.b),15,d,0,6)),j&&it(-z-ht-j/2,ft(s.rd.l)),V&&it(z+ht+V/2,ft(s.rd.r)),N.text(0,$+ht+G/2,i.road?ft(s.rd.f):n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),16,d,0,6),N.rect(-z,-$,z,$,`fill="#f1f5ec" stroke="${yt.ink}" stroke-width="2.4" stroke-dasharray="16 5 3 5"`),N.rect(-f,Q-u,f,Q+u,`fill="#d3ded7" stroke="${yt.ink}" stroke-width="2"`);for(let nt of s.F)for(let gt of a){let Pt=nt.back?-1:1;N.rect(nt.x+gt.x+.25,Q+nt.z,nt.x+gt.x+gt.w-.25,Q+nt.z+Pt*1.25,`fill="#e6eee9" stroke="${yt.ink}" stroke-width="1"`)}N.text(0,Q,n(`\u09AD\u09AC\u09A8, \u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${m(s.floors)} \u09A4\u09B2\u09BE`,`Building, ground + ${s.floors}`),17,d,0,-4),N.text(0,Q,`${un(s.W)} x ${un(s.D)}`,15,`${g} fill="${yt.dim}"`,0,18),N.dim(-z,$,z,$,14),N.dim(-z,-$,-z,$,j?14:-20),N.dim(-z,Q,-f,Q,0,12),N.dim(f,Q,z,Q,0,12),N.dim(0,-$,0,Q-u,0,12),N.dim(0,Q+u,0,$,0,12),W("site","A-1",n("\u099C\u09AE\u09BF\u09B0 \u09A8\u0995\u09B6\u09BE","Site plan"),N,[[n("\u099C\u09AE\u09BF","Land"),m(s.katha)+n(" \u0995\u09BE\u09A0\u09BE"," katha")],[n("\u099C\u09AE\u09BF\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Plot area"),D(s.w*s.l)],so[i.face]&&[n("\u09AE\u09C1\u0996","Facing"),so[i.face][e?1:0]],[n("\u09AD\u09AC\u09A8 \u099C\u09AE\u09BF\u09B0","Building covers"),m(s.cover)+"%"],[n("\u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Open space"),m(100-s.cover)+"%"],i.w&&i.l?"":n("\u099C\u09AE\u09BF\u09B0 \u099A\u0993\u09A1\u09BC\u09BE \u0993 \u09B2\u09AE\u09CD\u09AC\u09BE \u0986\u09A8\u09CD\u09A6\u09BE\u099C\u09C7 \u09A7\u09B0\u09BE\u0964","Plot width and depth are assumed."),n("\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u0995\u09A4 \u099B\u09BE\u09A1\u09BC\u09A4\u09C7 \u09B9\u09AC\u09C7 \u09A4\u09BE \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09A8\u09BF\u09AF\u09BC\u09AE\u09C7 \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Setbacks must be checked against RAJUK rules.")],{north:1})}{let T=s.bz,G=new Ci().fit(-z-1,-$-T-.6,z+1,$-T+1.2),et=-$-T,j=$-T,V=Math.min(4.2,s.pw*.36),ht=z-V-.9;G.rect(-z,et,z,j,`fill="#f7faf6" stroke="${yt.wall}" stroke-width="4"`),G.rect(ht,j-.15,ht+V,j+.15,`fill="#fff" stroke="${yt.ink}"`),G.text(ht+V/2,j,n("\u0997\u09C7\u099F","Gate"),14,d,0,20),G.rect(-f,-u,f,u,`fill="#fff" stroke="${yt.thin}" stroke-dasharray="7 5"`),S(G);for(let ct of h)G.rect(ct.x-1.17,ct.z-2.35,ct.x+1.17,ct.z+2.35,`fill="none" stroke="${yt.thin}" stroke-width=".8"`),G.raw(`<rect x="${G.x(ct.x-.88)}" y="${G.y(ct.z-2.1)}" width="${ge(1.76*G.k)}" height="${ge(4.2*G.k)}" rx="${ge(.4*G.k)}" fill="#e7eef1" stroke="${yt.thin}"/><rect x="${G.x(ct.x-.7)}" y="${G.y(ct.z-1)}" width="${ge(1.4*G.k)}" height="${ge(1.9*G.k)}" rx="4" fill="#fff" stroke="${yt.thin}"/>`);if(w){let ct=ao(s),ut=(s.W-2.6)/ct,E=-f;for(let A=0;A<ct;A++)A===Math.floor(ct/2)&&(E+=2.6),G.rect(E,u-5,E+ut,u,`fill="#fdf5e6" stroke="${yt.wall}" stroke-width="3"`),G.text(E+ut/2,u-2.5,n("\u09A6\u09CB\u0995\u09BE\u09A8 ","Shop ")+m(A+1),13,d,0,0),G.text(E+ut/2,u-2.5,`${un(ut)} x ${un(5)}`,11,`${g} fill="${yt.dim}"`,0,17),E+=ut}G.text(0,w?u-2.5:u-1,n("\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"),14,d,0,5),G.rect(-z+.35,j-2.45,-z+1.85,j-.95,`fill="#fff" stroke="${yt.wall}" stroke-width="3"`),G.text(-z+1.1,j-1.7,n("\u0997\u09BE\u09B0\u09CD\u09A1","Guard"),11,d,0,4),I(G),G.dim(-f,-u,f,-u,-14),G.dim(-f,-u,-f,u,-12),W("ground","A-2",n("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Ground floor plan"),G,[[n("\u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking"),m(h.length)+n("\u099F\u09BF","")],w&&[n("\u09A6\u09CB\u0995\u09BE\u09A8","Shops"),m(ao(s))+n("\u099F\u09BF","")],[n("\u09B2\u09BF\u09AB\u099F","Lifts"),m(v)+n("\u099F\u09BF","")],n("\u0995\u09BE\u09B2\u09CB \u099A\u09BE\u09B0\u0995\u09CB\u09A8\u09BE \u09A6\u09BE\u0997\u0997\u09C1\u09B2\u09CB \u0995\u09B2\u09BE\u09AE\u0964","Black squares are columns."),n("\u0997\u09BE\u09A1\u09BC\u09BF \u0998\u09CB\u09B0\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","The architect must check turning space.")],{north:1})}{let T=new Ci().fit(-f-1.2,-u-2.6,f+.6,u+2.6);S(T);for(let G of s.F)_(T,G,{names:1});I(T,.34);for(let G of s.F){let et=x(G),j=G.back?-1:1;for(let ut of s.rooms.filter(E=>E.r===0)){let[E,A]=et(ut.x,0);T.dim(E,A,E+ut.w,A,j*(1.25*T.k+13),12)}let V=s.rooms.find(ut=>ut.t==="dining"),[ht,ct]=et(V.x+V.w*.8,V.y+V.h*.5);if(G.L||!G.L&&!G.R)for(let ut of[s.rooms[0],V,s.rooms.find(E=>E.t==="kitchen")]);T.raw(`<circle cx="${T.x(ht)}" cy="${T.y(ct)}" r="14" fill="${yt.green}"/><text x="${T.x(ht)}" y="${T.y(ct)+6}" font-size="17" font-weight="600" fill="#fff" ${g}>${G.u}</text>`)}T.dim(-f,-u,-f,u,-26),T.dim(-f,u,f,u,1.25*T.k+36),W("floor","A-3",n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Typical floor plan"),T,[[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats per floor"),m(s.units)+n("\u099F\u09BF","")],[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),D(s.size)],[n("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Floor area"),D(k)],[n("\u098F\u0995\u0987 \u09B0\u0995\u09AE \u09A4\u09B2\u09BE","Same floors"),m(s.floors)+n("\u099F\u09BF","")],n("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AE\u09BE\u09AA\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF, \u09B2\u09BF\u09AB\u099F \u0993 \u0995\u09B0\u09BF\u09A1\u09B0\u09C7\u09B0 \u09AD\u09BE\u0997 \u09A7\u09B0\u09BE \u0986\u099B\u09C7\u0964","Flat size includes a share of stairs, lift and lobby.")],{north:1})}let bt=T=>{let G=new Ci().fit(-.9,-s.fd-.5,s.fw+.5,1.9),et={...q,x:0,z:0,back:!1,L:!0},j=_(G,et,T);return{p:G,...j,f:et}};{let{p:T}=bt({names:2});for(let G of s.rooms.filter(et=>et.r===0))T.dim(G.x,0,G.x+G.w,0,1.25*T.k+16,13);T.dim(0,0,s.fw,0,1.25*T.k+40,14),T.dim(0,-s.fd,0,0,-26,14);for(let G of a)T.text(G.x+G.w/2,.62,n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),14,d,0,5);W("flat","A-4",n("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE, \u09AE\u09BE\u09AA\u09B8\u09B9","Flat plan with sizes"),T,[...s.rooms.filter(G=>G.t!=="corr").map(G=>[M(G),D(B(G))]),[n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),m(a.length)+n("\u099F\u09BF","")]])}{let{p:T}=bt({furn:1,names:0}),G='paint-order="stroke" stroke="#fff" stroke-width="4"';for(let et of s.rooms)et.w*T.k>60&&et.t!=="corr"&&T.text(et.x+et.w/2,-et.y,M(et),14,`${d} ${G}`,0,-10);for(let et of a)T.text(et.x+et.w/2,.62,n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),13,d,0,5);W("furn","A-5",n("\u0986\u09B8\u09AC\u09BE\u09AC\u09C7\u09B0 \u09B8\u09BE\u099C","Furniture layout"),T,[n("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u0998\u09B0\u09C7 \u0996\u09BE\u099F, \u0986\u09B2\u09AE\u09BE\u09B0\u09BF, \u09B8\u09CB\u09AB\u09BE, \u099F\u09C7\u09AC\u09BF\u09B2 \u0993 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0\u09C7\u09B0 \u09A4\u09BE\u0995 \u09AC\u09B8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB, \u09AF\u09C7\u09A8 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09CB\u099D\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","Beds, wardrobes, sofas, tables and kitchen counters are drawn so you can judge the space."),n("\u0986\u09B8\u09AC\u09BE\u09AC \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is not included in the price.")])}{let T=new Ci().fit(-f-1.4,-u-1.2,f+.6,u+1.2),G=i.roof||"garden",et=s.cz+s.st/2,j=Math.min(6.4,s.W*.55),V=et+.5,ht=u-.5,ct=s.W-1.2,ut=ht-V;T.rect(-f,-u,f,u,`fill="#fff" stroke="${yt.wall}" stroke-width="5"`),T.rect(-j/2,s.cz-s.st/2+.15,j/2,et-.15,`fill="#e3e9e5" stroke="${yt.wall}" stroke-width="3"`),T.text(0,s.cz,n("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF\u0998\u09B0","Stairs"),12,d,0,-6);for(let N of[-1,1])T.circ(N*j*.34,s.cz,ge(.6*T.k),`fill="#fff" stroke="${yt.ink}"`);T.text(0,s.cz,n("\u099F\u09CD\u09AF\u09BE\u0982\u0995","Tanks"),11.5,g,0,12);let E=$s(s,i.roof),A={garden:"#dcebd3",pool:"#cfe8f0",hall:"#f7f1e4",seat:"#f0e2d2",bbq:"#f6e3d6",gym:"#e3e6e8",play:"#fbe6c9",pray:"#e2efe6",wash:"#f3f6f7",solar:"#d7e0ec"};for(let N of E.cells){let Q=N.x-N.w/2,K=N.x+N.w/2,rt=N.z-N.d/2,ft=N.z+N.d/2,it=n(...is[N.k]),nt=Math.max(9,Math.min(16,N.w*T.k/(it.length*.5+1))),gt='paint-order="stroke" stroke="#fff" stroke-width="3.5"',Pt=`stroke="${yt.thin}" stroke-width=".7"`;if(T.rect(Q,rt,K,ft,`fill="${A[N.k]}" stroke="${yt.ink}"`),N.k==="pool"){let F=Math.min(N.w-1.2,9.5),ot=Math.min(N.d-1.1,5.2);T.rect(N.x-F/2,N.z-ot/2,N.x+F/2,N.z+ot/2,`fill="#8fc9dc" stroke="${yt.glass}" stroke-width="2.5"`)}if(N.k==="garden")for(let F=Q+.45;F<K-.2;F+=.85)T.circ(F,ft-.3,ge(.28*T.k),'fill="#a9cf97" stroke="#6d9a58"');if(N.k==="seat"||N.k==="pray"||N.k==="gym")for(let F=Q+.5;F<K;F+=.5)T.line(F,rt,F,ft,Pt);if(N.k==="solar")for(let F=rt+.3;F<ft-.9;F+=1.7)for(let ot=Q+.15;ot<K-1.5;ot+=1.8)T.rect(ot,F,ot+1.65,F+1.05,`fill="#8ea6c4" ${Pt}`);if(N.k==="wash")for(let F of[-.8,0,.8])Math.abs(F)<N.d/2-.2&&T.line(Q+.2,N.z+F,K-.2,N.z+F,`${Pt} stroke-dasharray="5 3"`);N.k==="hall"&&T.rect(Q+.1,rt+.1,K-.1,ft-.1,`fill="none" stroke="${yt.wall}" stroke-width="4"`),T.text(N.x,N.z,it,ge(nt),`${d} ${gt}`,0,0),T.text(N.x,N.z,`${un(N.w)} x ${un(N.d)}`,ge(Math.max(8.5,nt*.82)),`${g} fill="${yt.dim}" ${gt}`,0,nt*1.05)}E.cells.length||T.text(0,(V+ht)/2,n("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),18,d),T.dim(-f,-u,f,-u,-14),T.dim(-f,-u,-f,u,-14),W("roof","A-6",n("\u099B\u09BE\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE","Roof plan"),T,[[n("\u099B\u09BE\u09A6\u09C7\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Roof area"),D(k)],...E.cells.map(N=>[n(...is[N.k]),D(N.w*N.d/.092903)]),n("\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u0993 \u09AC\u09C3\u09B7\u09CD\u099F\u09BF\u09B0 \u09AA\u09BE\u09A8\u09BF\u09B0 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B0\u09BE\u0996\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Leave room for solar panels and rainwater pipes.")],{north:1})}let _t=tn(s,s.floors+1),at=_t+4,[,Tt,At]=dr.col[i.col]||dr.col.white,Et=(T,G)=>{let et=[[0,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...Array.from({length:s.floors},(j,V)=>[tn(s,V+1),m(V+2)+n(" \u09A4\u09B2\u09BE","")]),[_t,n("\u099B\u09BE\u09A6","Roof")]];for(let[j,V]of et)T.raw(`<path d="M${T.x(G)} ${T.y(-j)}h-34" stroke="${yt.dim}" stroke-width=".8"/><path d="M${T.x(G)-34} ${T.y(-j)}l-5 -8h10z" fill="${yt.dim}"/>`),T.text(G,-j,(e&&V.match(/^\d+$/)?"L"+V:V)+"  +"+un(j),12,`text-anchor="end" fill="${yt.dim}"`,-44,1)},xt=(T,G,et)=>{T.rect(G-et/2,-_t-2.7,G+et/2,-_t,`fill="${Tt}" stroke="${yt.ink}"`);for(let j of[-1,1])T.rect(G+j*et*.25-.7,-_t-4.1,G+j*et*.25+.7,-_t-2.7,`fill="#5c6663" stroke="${yt.ink}"`)},Ft=(T,G)=>T.raw(`<circle cx="${T.x(G)}" cy="${T.y(-1.58)}" r="${ge(.12*T.k)}" fill="${yt.thin}"/><path d="M${T.x(G)} ${T.y(-1.42)}V${T.y(-.75)}L${T.x(G-.16)} ${T.y(0)}M${T.x(G)} ${T.y(-.75)}L${T.x(G+.16)} ${T.y(0)}M${T.x(G-.25)} ${T.y(-1.05)}L${T.x(G)} ${T.y(-1.32)}L${T.x(G+.25)} ${T.y(-1.05)}" stroke="${yt.thin}" stroke-width="1.6" fill="none"/>`),ae=(T,G,et,j,V)=>{T.rect(G,-et-V,G+j,-et,`fill="#bcd6df" stroke="${yt.ink}" stroke-width=".9"`);let ht=Math.max(1,Math.round(j/.95));for(let ct=1;ct<ht;ct++)T.line(G+j*ct/ht,-et-V,G+j*ct/ht,-et,`stroke="${yt.ink}" stroke-width=".7"`)};{let T=new Ci().fit(-f-3.4,-at-1,f+2.4,1.2);T.rect(-f-2,0,f+2.2,.25,`fill="${yt.thin}"`),T.rect(-f,-_t,f,-s.gh,`fill="${Tt}" stroke="${yt.ink}" stroke-width="1.6"`);let G=bs(s).front;for(let et=1;et<=s.floors;et++){let j=tn(s,et);for(let V of s.F.filter(ht=>!ht.back)){for(let ht of G)ae(T,V.x+ht.a,j+ht.lo,ht.b-ht.a,ht.hi-ht.lo);for(let ht of a)if(T.rect(V.x+ht.x+.25,-j-1.02,V.x+ht.x+ht.w-.25,-j-.04,i.rail==="wall"?`fill="${Tt}" stroke="${yt.ink}"`:`fill="#dfeef2" fill-opacity=".75" stroke="${yt.ink}" stroke-width=".8"`),i.rail==="steel")for(let ct=.4;ct<ht.w-.3;ct+=.2)T.line(V.x+ht.x+ct,-j-1,V.x+ht.x+ct,-j-.04)}T.rect(-f-.1,-j-.02,f+.1,-j+.2,`fill="#f3efe6" stroke="${yt.ink}" stroke-width=".8"`)}for(let et of l.P.filter(j=>j.z>u-.5))T.rect(et.x-.18,-s.gh,et.x+.18,0,`fill="#c9ceca" stroke="${yt.ink}"`);if(w){let et=ao(s),j=(s.W-2.6)/et,V=-f;for(let ht=0;ht<et;ht++)ht===Math.floor(et/2)&&(V+=2.6),T.rect(V+.15,-2.75,V+j-.15,0,`fill="#fdf0d6" stroke="${yt.ink}"`),T.rect(V+.1,-3.3,V+j-.1,-2.75,`fill="${yt.green}" stroke="${yt.ink}"`),V+=j}else T.rect(-1.6,-2.6,1.6,0,`fill="#eadfd2" stroke="${yt.ink}"`);T.rect(-f,-_t-1,f,-_t,`fill="${Tt}" stroke="${yt.ink}" stroke-width="1.4"`),xt(T,0,Math.min(6.4,s.W*.55)),T.text(0,-s.gh-.1,r,Math.min(17,5.5*T.k/r.length*1.6),`${d} fill="${yt.green}" paint-order="stroke" stroke="#fff" stroke-width="4"`,0,6),Ft(T,f+1.2),Ft(T,-f-.9),Et(T,-f-.3),T.dim(-f,.25,f,.25,14),T.dim(f,-_t,f,0,30,14),W("front","A-7",n("\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Front elevation"),T,[[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),un(_t)],[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE","Each floor"),un(s.fh)],[n("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),un(s.gh)],[n("\u09B0\u0982","Colour"),n(dr.col[i.col||"white"][0],{white:"White",brick:"Brick red",wood:"Wood brown",grey:"Grey",green:"Green"}[i.col||"white"]||"")],n("\u09AE\u09BE\u09AA \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B8\u09AE\u09BE\u09A8 \u0989\u099A\u09CD\u099A\u09A4\u09BE \u09A5\u09C7\u0995\u09C7 \u09A7\u09B0\u09BE\u0964","Heights are measured from road level.")])}let zt=[];for(let T of s.F.filter(G=>G.L))for(let G of bs(s).L)zt.push([T.back?T.z+G.a:T.z-G.b,G.b-G.a,G.lo,G.hi-G.lo]);{let T=new Ci().fit(-u-4,-at-1,u+3,1.2);T.rect(-u-2.4,0,u+2.4,.25,`fill="${yt.thin}"`),T.rect(-u,-_t,u,-s.gh,`fill="${Tt}" stroke="${yt.ink}" stroke-width="1.6"`),T.rect(s.cz-s.st/2,-_t,s.cz+s.st/2,-s.gh,`fill="${i.col&&i.col!=="white"?At:"#8d9390"}" stroke="${yt.ink}"`);for(let G=1;G<=s.floors;G++){let et=tn(s,G);for(let[j,V,ht,ct]of zt)ae(T,j,et+ht,V,ct);ae(T,s.cz-.6,et+.5,1.2,1.9),T.rect(u,-et-1.02,u+1.25,-et+.16,`fill="#dfeef2" stroke="${yt.ink}" stroke-width=".8"`),s.r===2&&T.rect(-u-1.25,-et-1.02,-u,-et+.16,`fill="#dfeef2" stroke="${yt.ink}" stroke-width=".8"`),T.rect(-u-.1,-et-.02,u+.1,-et+.2,`fill="#f3efe6" stroke="${yt.ink}" stroke-width=".8"`)}for(let G of[...new Set(l.P.filter(et=>et.x<-f+.5).map(et=>et.z))])T.rect(G-.18,-s.gh,G+.18,0,`fill="#c9ceca" stroke="${yt.ink}"`);T.rect(-u,-_t-1,u,-_t,`fill="${Tt}" stroke="${yt.ink}" stroke-width="1.4"`),xt(T,s.cz,s.st),Ft(T,u+1.8),Et(T,-u-1.5),T.dim(-u,.25,u,.25,14),T.text(u,0,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995","Road side"),13,d,30,36),W("side","A-8",n("\u09AA\u09BE\u09B6\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Side elevation"),T,[[n("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09B2\u09AE\u09CD\u09AC\u09BE","Building depth"),un(s.D)],[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),un(_t)],n("\u0997\u09BE\u09A2\u09BC \u0985\u0982\u09B6\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF \u0993 \u09B2\u09BF\u09AB\u099F\u0964","The darker strip holds the stairs and lift.")])}{let T=i.base==="1"?3.3:1.1,G=new Ci().fit(-u-4,-at-.6,u+5.6,9.5);G.rect(-u-3,0,u+5.4,9.2,'fill="#efe4d2"'),G.rect(-u-3,4.5,u+5.4,9.2,'fill="#e6d3b3"'),G.text(u+3.2,2.4,n("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay"),13,g),G.text(u+3.2,7,n("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF","Dense sand"),13,g),G.line(-u-3,0,u+5.4,0,`stroke="${yt.ink}" stroke-width="2"`);let et=[...new Set(l.P.filter(j=>j.x<-f+.5).map(j=>j.z))];for(let j of et){G.rect(j-.85,T,j+.85,T+.7,`fill="#a3a9a5" stroke="${yt.ink}"`);for(let V of[-.42,.42])G.rect(j+V-.25,T+.7,j+V+.25,9,`fill="#c4c9c6" stroke="${yt.ink}" stroke-width=".8"`);G.rect(j-.18,0,j+.18,T,`fill="#a3a9a5" stroke="${yt.ink}"`),G.rect(j-.15,-_t,j+.15,0,`fill="#d8dcd9" stroke="${yt.thin}" stroke-width=".7"`)}G.rect(-u,.1,u,.55,`fill="#a3a9a5" stroke="${yt.ink}"`),i.base==="1"&&G.rect(-u,.55,u,T,`fill="#fff" stroke="${yt.wall}" stroke-width="4"`);for(let j=1;j<=s.floors+1;j++){let V=tn(s,j);if(G.rect(-u,-V,u,-V+.16,`fill="${yt.wall}"`),j<=s.floors){G.rect(u,-V,u+1.25,-V+.16,`fill="${yt.wall}"`),G.line(u+1.22,-V-1,u+1.22,-V,`stroke="${yt.ink}" stroke-width="1.6"`),s.r===2&&(G.rect(-u-1.25,-V,-u,-V+.16,`fill="${yt.wall}"`),G.line(-u-1.22,-V-1,-u-1.22,-V,`stroke="${yt.ink}" stroke-width="1.6"`));for(let ht of s.F.filter((ct,ut,E)=>E.findIndex(A=>A.back===ct.back)===ut))for(let ct of[0,...new Set(s.rooms.filter(ut=>ut.x<.1).map(ut=>ut.y+ut.h))]){let ut=ht.back?ht.z+ct:ht.z-ct;G.rect(ut-.07,-V-s.fh+.16,ut+.07,-V,`fill="#fff" stroke="${yt.ink}" stroke-width=".8"`)}}}for(let j=0;j<=s.floors;j++){let V=tn(s,j),ht=j?s.fh:s.gh,ct=s.cz-s.st*.42,ut=s.st*.84,E=`M${G.x(ct)} ${G.y(-V)}`;for(let A=1;A<=8;A++)E+=`V${G.y(-V-ht/2*A/8)}H${G.x(ct+ut*A/8)}`;for(let A=1;A<=8;A++)E+=`V${G.y(-V-ht/2-ht/2*A/8)}H${G.x(ct+ut-ut*A/8)}`;G.raw(`<path d="${E}" fill="none" stroke="${yt.ink}" stroke-width="1"/>`)}G.rect(-u,-_t-1,-u+.16,-_t,`fill="${yt.wall}"`),G.rect(u-.16,-_t-1,u,-_t,`fill="${yt.wall}"`),G.rect(s.cz-s.st/2,-_t-2.7,s.cz+s.st/2,-_t,`fill="none" stroke="${yt.wall}" stroke-width="3"`),Et(G,-u-1.5),Ft(G,u-1.4),G.dim(u,-_t,u,0,1.25*G.k+22),W("section","A-9",n("\u0995\u09BE\u099F\u09BE \u09A6\u09C3\u09B6\u09CD\u09AF","Section"),G,[[n("\u09A4\u09B2\u09BE\u09B0 \u0989\u099A\u09CD\u099A\u09A4\u09BE","Floor height"),un(s.fh)],[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),un(_t)],i.base==="1"&&[n("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),n("\u0986\u099B\u09C7","Yes")],n("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09A0\u09BF\u0995 \u09B9\u09AC\u09C7\u0964","Pile depth is set after the soil test.")])}let Kt=T=>{l.X.filter((G,et,j)=>!et||G-j[et-1]>.7).forEach((G,et)=>{T.line(G,-u-.8,G,u+.8,`stroke="${yt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),T.raw(`<circle cx="${T.x(G)}" cy="${T.y(-u-.8)-15}" r="14" fill="#fff" stroke="${yt.grid}"/>`),T.text(G,-u-.8,String(et+1),14,d,0,-10)}),l.Z.filter((G,et,j)=>!et||G-j[et-1]>.7).forEach((G,et,j)=>{T.line(-f-.8,G,f+.8,G,`stroke="${yt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),T.raw(`<circle cx="${T.x(-f-.8)-15}" cy="${T.y(G)}" r="14" fill="#fff" stroke="${yt.grid}"/>`),T.text(-f-.8,G,String.fromCharCode(65+et),14,d,-15,5),et&&T.dim(f+.8,j[et-1],f+.8,G,18,12)})},de=()=>new Ci().fit(-f-2,-u-2,f+2.2,u+1.2),qt=(T,G,et)=>{for(let[j,V]of[["x","z"],["z","x"]])for(let ht of l[j==="x"?"X":"Z"]){let ct=l.P.filter(ut=>ut[j]===ht).map(ut=>ut[V]).sort((ut,E)=>ut-E);for(let ut=1;ut<ct.length;ut++)ct[ut]-ct[ut-1]<9.5&&(j==="x"?T.rect(ht-G/2,ct[ut-1],ht+G/2,ct[ut],et):T.rect(ct[ut-1],ht-G/2,ct[ut],ht+G/2,et))}};{let T=de();T.rect(-f,-u,f,u,`fill="#fafbfa" stroke="${yt.thin}"`);for(let G of s.F)_(T,G,{light:1});qt(T,.26,`fill="#cfe0d6" fill-opacity=".85" stroke="${yt.green}" stroke-width=".8"`),I(T,.42),Kt(T),W("cols","S-1",n("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE","Columns and beams"),T,[[n("\u0995\u09B2\u09BE\u09AE","Columns"),m(l.P.length)+n("\u099F\u09BF","")],n("\u0995\u09B2\u09BE\u09AE\u0997\u09C1\u09B2\u09CB \u0998\u09B0\u09C7\u09B0 \u0995\u09CB\u09A8\u09BE\u09AF\u09BC \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0, \u0998\u09B0\u09C7\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u0995\u09CB\u09A8\u09CB\u099F\u09BF \u09A8\u09C7\u0987\u0964","Columns sit inside wall corners, none stands in the middle of a room."),n("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE\u09C7\u09B0 \u09AE\u09BE\u09AA \u098F\u09AC\u0982 \u09B0\u09A1\u09C7\u09B0 \u09B9\u09BF\u09B8\u09BE\u09AC \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8, \u098F\u0996\u09BE\u09A8\u09C7 \u09B6\u09C1\u09A7\u09C1 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE\u09A8\u0964","Only positions are shown. The engineer sets column, beam and steel sizes.")])}{let T=de();T.rect(-f,-u,f,u,`fill="#f7f1e6" stroke="${yt.thin}"`),qt(T,.3,`fill="#d9dedb" stroke="${yt.ink}" stroke-width=".8"`);for(let G of l.P){T.rect(G.x-.85,G.z-.55,G.x+.85,G.z+.55,`fill="#eef1ef" stroke="${yt.ink}" stroke-width="1.4"`);for(let et of[-.42,.42])T.circ(G.x+et,G.z,ge(.27*T.k),`fill="#fff" stroke="${yt.ink}" stroke-dasharray="4 2"`)}I(T,.36),Kt(T),W("found","S-2",n("\u09AD\u09BF\u09A4 \u0993 \u09AA\u09BE\u0987\u09B2","Foundation and piles"),T,[[n("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps"),m(l.P.length)+n("\u099F\u09BF","")],[n("\u09AA\u09BE\u0987\u09B2","Piles"),m(l.P.length*2)+n("\u099F\u09BF (\u09A7\u09BE\u09B0\u09A3\u09BE)"," (idea)")],n("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u09B8\u0982\u0996\u09CD\u09AF\u09BE, \u09AC\u09CD\u09AF\u09BE\u09B8 \u0993 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets pile number, diameter and depth after the soil test.")])}let Se=(T,G)=>G.map(([et,j],V)=>{let ht=500+V*30;return`<g transform="translate(975 ${ht-5})">${et}</g><text x="998" y="${ht}" font-size="13.5">${j}</text>`}).join(""),Ae='<circle r="7" fill="#fff" stroke="#b26a00" stroke-width="1.5"/><path d="M-5 -5L5 5M5 -5L-5 5" stroke="#b26a00"/>',Pe='<circle r="3" fill="#2b5878"/><path d="M0 0L12 -5M0 0L-2 13M0 0L-10 -8" stroke="#2b5878" stroke-width="2.4" stroke-linecap="round"/>',_e='<path d="M-7 0A7 7 0 0 1 7 0Z" fill="#fff" stroke="#8a1f1f" stroke-width="1.5"/><path d="M0 -7V-11" stroke="#8a1f1f" stroke-width="1.5"/>',xe='<circle r="4.5" fill="#005f2e"/><path d="M3 -3L10 -10" stroke="#005f2e" stroke-width="1.8"/>',Le='<rect x="-11" y="-5" width="22" height="10" fill="#dceaf2" stroke="#2b5878"/>',Ne='<rect x="-7" y="-7" width="14" height="14" fill="#fff" stroke="#5d6b64"/><path d="M-5 0H5M0 -5V5" stroke="#5d6b64"/>',Ue=(T,G,et,j,V=0,ht=0)=>T.raw(`<g transform="translate(${ge(T.x(G)+V)} ${ge(T.y(et)+ht)})">${j}</g>`);{let{p:T,doors:G}=bt({light:1}),et={l:0,f:0,s:0,a:0};for(let V of s.rooms){let ht=V.x+V.w/2,ct=-(V.y+V.h/2);if(/bed|master|living|dining/.test(V.t)){Ue(T,ht,ct,Pe),et.f++;for(let E of[-.28,.28])Ue(T,ht+V.w*E,ct,Ae),et.l++;for(let E of[.12,.88])Ue(T,V.x+V.w*E,-(V.y+(V.r===0?.32:V.h-.32)),_e),et.s++;/bed|master/.test(V.t)&&(Ue(T,V.x+V.w-.75,-(V.y+(V.r?V.h-.45:.5)),Le,0,V.r?14:-8),et.a++),T.text(ht,ct,M(V),13,`${p}`,0,V.h*T.k*.28)}else if(Ue(T,ht,ct,Ae),et.l++,/bath|kitchen/.test(V.t)&&Ue(T,V.x+.3,-(V.y+V.h-.3),Ne),V.t==="kitchen")for(let E of[.4,.8])Ue(T,V.x+V.w*E,-(V.y+V.h-.7),_e),et.s++}for(let V of G)if(V.k!=="open"){let ht=V.r,ct=V.ax==="u"?Math.sign(ht.y+ht.h/2-V.at):Math.sign(ht.x+ht.w/2-V.at);V.ax==="u"?Ue(T,V.b+.22,-(V.at+ct*.22),xe):Ue(T,V.at+ct*.22,-(V.b+.22),xe)}let j=s.rooms.find(V=>V.t==="foyer");j&&Ue(T,j.x+j.w-.2,-(j.y+j.h*.5),'<rect x="-7" y="-11" width="14" height="22" fill="#8a1f1f"/>'),T.raw(Se(T,[[Ae,n("\u09AC\u09BE\u09A4\u09BF","Light")],[Pe,n("\u09AA\u09BE\u0996\u09BE","Fan")],[_e,n("\u09B8\u0995\u09C7\u099F","Socket")],[xe,n("\u09B8\u09C1\u0987\u099A","Switch")],[Le,n("\u098F\u09B8\u09BF","AC")],[Ne,n("\u098F\u0997\u099C\u09B8\u09CD\u099F \u09AA\u09BE\u0996\u09BE","Exhaust fan")],['<rect x="-6" y="-9" width="12" height="18" fill="#8a1f1f"/>',n("\u09A1\u09BF\u09AC\u09BF \u09AC\u0995\u09CD\u09B8","Board")]])),W("elec","E-1",n("\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09A4\u09C7\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","Electrical points"),T,[[n("\u09AC\u09BE\u09A4\u09BF","Lights"),m(et.l)],[n("\u09AA\u09BE\u0996\u09BE","Fans"),m(et.f)],[n("\u09B8\u0995\u09C7\u099F","Sockets"),m(et.s)],[n("\u098F\u09B8\u09BF\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","AC points"),m(et.a)],n("\u09B2\u09CB\u09A1 \u0993 \u09A4\u09BE\u09B0\u09C7\u09B0 \u09AE\u09BE\u09AA \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","An electrical engineer sets loads and cables.")])}{let{p:T}=bt({light:1}),G=s.rooms.filter(ct=>/bath|kitchen/.test(ct.t)),et='stroke="#1f78a4" stroke-width="2.6" fill="none"',j='stroke="#7a4a21" stroke-width="3" fill="none" stroke-dasharray="9 5"';for(let ct of G)Nc((ut,E,A,N,Q,K)=>{K<1.2&&N>.06&&Q>.06&&ut!=="tile"&&T.rect(E-N/2,-A-Q/2,E+N/2,-A+Q/2,`fill="${dm(ut)}" stroke="${yt.thin}" stroke-width=".8"`)},ct);let V=s.fw*.5,ht=-s.fd;T.rect(V-.35,ht-.3,V+.35,ht+.12,`fill="#cfe4ef" stroke="${yt.ink}"`),T.text(V,ht,n("\u0989\u09AA\u09B0\u09C7-\u09A8\u09BF\u099A\u09C7 \u09AA\u09BE\u0987\u09AA","Riser"),12,d,0,-14);for(let ct of G){let ut=ct.x+ct.w/2,E=-(ct.y+ct.h-.22);T.raw(`<path d="M${T.x(V)} ${T.y(ht+.2)}H${T.x(ut)}V${T.y(E)}" ${et}/>`),T.raw(`<path d="M${T.x(ut)+7} ${T.y(E)+6}V${T.y(ht+.34)}H${T.x(V)}" ${j}/>`),T.circ(ut,E,4.5,'fill="#1f78a4"'),T.text(ut,-(ct.y+.3),M(ct),13,`${d} paint-order="stroke" stroke="#fff" stroke-width="4"`,0,-2)}T.raw(Se(T,[['<path d="M-10 0H12" stroke="#1f78a4" stroke-width="3"/>',n("\u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Water supply")],['<path d="M-10 0H12" stroke="#7a4a21" stroke-width="3" stroke-dasharray="7 4"/>',n("\u09AE\u09AF\u09BC\u09B2\u09BE \u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Waste line")],['<circle r="4.5" fill="#1f78a4"/>',n("\u09B8\u0982\u09AF\u09CB\u0997","Connection")]])),W("water","P-1",n("\u09AA\u09BE\u09A8\u09BF \u0993 \u09AA\u09AF\u09BC\u09CB\u09A8\u09BF\u09B7\u09CD\u0995\u09BE\u09B6\u09A8","Water and drainage"),T,[[n("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),m(G.length-1)+n("\u099F\u09BF","")],n("\u09B2\u09BE\u0987\u09A8\u09C7\u09B0 \u09AA\u09A5 \u09A7\u09BE\u09B0\u09A3\u09BE \u09AE\u09BE\u09A4\u09CD\u09B0\u0964 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u09AE\u09BE\u09AA, \u09A2\u09BE\u09B2 \u0993 \u09B8\u09C7\u09AA\u099F\u09BF\u0995 \u099F\u09CD\u09AF\u09BE\u0982\u0995 \u09AA\u09CD\u09B2\u09BE\u09AE\u09CD\u09AC\u09BF\u0982 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","Routes are only an idea. A plumbing engineer sets pipe sizes, slopes and the septic tank.")])}{let T=new Ci().fit(0,0,100,100),G=Xs(s,q).doors,et=bs(s),j=[...et.front,...q.L?et.L:[],...q.R?et.R:[]],V=(E,A,N,Q,K,rt)=>{let ft=`<text x="${E}" y="${A}" font-size="18" font-weight="600">${Q}</text>`;A+=14;let it=N/K.length,nt=(gt,Pt,F)=>gt.map((ot,mt)=>`<text x="${ge(mt?E+it*mt+it-8:E+8)}" y="${Pt}" font-size="14.5" ${mt?'text-anchor="end"':""} ${F?'font-weight="600"':""}>${ws(ot)}</text>`).join("");ft+=`<rect x="${E}" y="${A}" width="${N}" height="28" fill="#e3ece6"/>`+nt(K,A+19,1),rt.forEach((gt,Pt)=>{let F=A+28+Pt*27;ft+=`<path d="M${E} ${F+27}h${N}" stroke="#d5ddd8"/>`+nt(gt,F+18)}),T.raw(ft)},ht=(E,A)=>Object.values(E.reduce((N,Q)=>{let K=A(Q);return(N[K.join()]||=[...K,0])[K.length]++,N},{})),ct=n("\u099F\u09BF","");V(50,60,420,n("\u098F\u0995\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u0998\u09B0","Rooms in one flat"),[n("\u0998\u09B0","Room"),n("\u09AE\u09BE\u09AA","Size"),n("\u0986\u09AF\u09BC\u09A4\u09A8","Area")],s.rooms.map(E=>[M(E),`${un(E.w-.13)} x ${un(E.h-.13)}`,D(B(E))])),V(500,60,410,n("\u09A6\u09B0\u099C\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Doors in one flat"),[n("\u09A7\u09B0\u09A8","Type"),n("\u09AE\u09BE\u09AA","Size"),n("\u0995\u09AF\u09BC\u099F\u09BF","Count")],ht(G.filter(E=>E.k!=="open"),E=>[E.k==="main"?n("\u09AE\u09C2\u09B2 \u09A6\u09B0\u099C\u09BE","Main door"):E.r.t==="bath"?n("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathroom"):n("\u0998\u09B0","Room"),`${un(E.b-E.a)} x 7'-0"`]).map(E=>[E[0],E[1],m(E[2])+ct])),V(500,250,410,n("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Windows in one flat"),[n("\u09A7\u09B0\u09A8","Type"),n("\u09AE\u09BE\u09AA","Size"),n("\u0995\u09AF\u09BC\u099F\u09BF","Count")],ht(j,E=>[E.bal?n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE\u09B0 \u09A6\u09B0\u099C\u09BE","Balcony door"):n("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Window"),`${un(E.b-E.a)} x ${un(E.hi-E.lo)}`]).slice(0,8).map(E=>[E[0],E[1],m(E[2])+ct]));let ut=k*(s.floors+1);V(500,545,410,n("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Whole building"),[n("\u09AC\u09BF\u09B7\u09AF\u09BC","Item"),n("\u09AA\u09B0\u09BF\u09AE\u09BE\u09A3","Amount")],[[n("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Total flats"),m(s.floors*s.units)+ct],[n("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u099B\u09BE\u09A6","One floor slab"),D(k)],[n("\u09B8\u09AC \u09A4\u09B2\u09BE \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7","All floors"),D(ut)],[n("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4","Floor to land ratio"),m((ut/(s.w*s.l)).toFixed(2))],[n("\u099C\u09AE\u09BF\u09B0 \u0989\u09AA\u09B0 \u09AD\u09AC\u09A8","Land covered"),m(s.cover)+"%"]]),W("list","A-10",n("\u09AE\u09BE\u09AA \u0993 \u09B8\u0982\u0996\u09CD\u09AF\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE","Schedules"),T,[n("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4 (FAR) \u098F\u09AC\u0982 \u099C\u09AE\u09BF \u09A2\u09BE\u0995\u09BE\u09B0 \u09B9\u09BE\u09B0 \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09B8\u09C0\u09AE\u09BE\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE, \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09AC\u09C7\u09A8\u0964","The architect must check the floor area ratio and land coverage against RAJUK limits.")],{noBar:1})}let en=["site","ground","floor","flat","furn","front","side","section","roof","cols","found","elec","water","list"];return U.sort((T,G)=>en.indexOf(T.id)-en.indexOf(G.id))}function mm(i,t,e){let n="http://www.w3.org/2000/svg",s=(l,h)=>{let c=document.createElementNS(n,l);for(let f in h)c.setAttribute(f,h[f]);return c},r=s("svg",{viewBox:`-.35 ${t.back?-1.5:-.35} ${i.fw+.7} ${i.fd+1.85}`}),o=s("g",t.back?{}:{transform:`translate(0 ${i.fd}) scale(1 -1)`});r.append(o),i.rooms.forEach((l,h)=>{let c=s("rect",{x:l.x,y:l.y,width:l.w,height:l.h,fill:"#f4f7f5",class:"r"});c.addEventListener("click",()=>e(h)),o.append(c)}),Ai(i).forEach((l,h)=>{let c=s("rect",{x:l.x+.25,y:-1.25,width:l.w-.5,height:1.25,fill:"#cfe3d6",class:"r"});c.addEventListener("click",()=>e("b"+h)),o.append(c)});for(let l of Xs(i,t).lines){let h=l.a,c=(f,u,d)=>u-f>.02&&o.append(s("path",{d:l.ax==="u"?`M${f} ${l.at}H${u}`:`M${l.at} ${f}V${u}`,stroke:d?"#7fb3c8":"#22302a","stroke-width":l.out?.22:.15}));for(let f of[...l.holes].sort((u,d)=>u.a-d.a))c(h,f.a),f.k==="win"&&c(f.a,f.b,1),h=f.b;c(h,l.b)}let a=s("g",{});return a.append(s("path",{d:"M0 0L-1.1 -2.1A2.4 2.4 0 0 1 1.1 -2.1Z",fill:"#e79f38","fill-opacity":.45}),s("circle",{r:.36,fill:"#c2410c",stroke:"#fff","stroke-width":.12})),r.append(a),{svg:r,set:(l,h,c)=>a.setAttribute("transform",`translate(${l.toFixed(2)} ${(t.back?h:i.fd-h).toFixed(2)}) rotate(${c.toFixed(1)})`)}}var pm,ry=async i=>{let t=new Uint8Array(await(await fetch(i)).arrayBuffer()),e="";for(let n=0;n<t.length;n+=8192)e+=String.fromCharCode(...t.subarray(n,n+8192));return btoa(e)};async function Uc(i,t=2380){pm||=ry("/f/anek.woff2").then(a=>`<style>@font-face{font-family:Anek;src:url(data:font/woff2;base64,${a});font-weight:100 800}</style>`).catch(()=>"");let e=i.replace("viewBox",`width="${t}" height="${Math.round(t*fi/os)}" viewBox`).replace(/(<svg[^>]*>)/,"$1"+await pm),n=URL.createObjectURL(new Blob([e],{type:"image/svg+xml"})),s=new Image;s.src=n,await s.decode(),await new Promise(a=>setTimeout(a,120));let r=document.createElement("canvas");r.width=t,r.height=Math.round(t*fi/os);let o=r.getContext("2d");return o.fillStyle="#fff",o.fillRect(0,0,r.width,r.height),o.drawImage(s,0,0),URL.revokeObjectURL(n),r}async function Uu(i){let t=new TextEncoder,e=[],n=[],s=0,r=c=>{let f=typeof c=="string"?t.encode(c):c;e.push(f),s+=f.length},o=(c,f)=>{n[c]=s,r(`${c} 0 obj
${f}
endobj
`)};r(`%PDF-1.4
`);let a=i.map((c,f)=>3+f*3);o(1,"<</Type/Catalog/Pages 2 0 R>>"),o(2,`<</Type/Pages/Count ${i.length}/Kids[${a.map(c=>c+" 0 R").join(" ")}]>>`);for(let c=0;c<i.length;c++){let f=await Uc(i[c].svg,2e3),u=new Uint8Array(await(await new Promise(m=>f.toBlob(m,"image/jpeg",.9))).arrayBuffer()),d=a[c],g="q 1190.55 0 0 841.89 0 0 cm /I Do Q";o(d,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 1190.55 841.89]/Resources<</XObject<</I ${d+1} 0 R>>>>/Contents ${d+2} 0 R>>`),n[d+1]=s,r(`${d+1} 0 obj
<</Type/XObject/Subtype/Image/Width ${f.width}/Height ${f.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${u.length}>>
stream
`),r(u),r(`
endstream
endobj
`),o(d+2,`<</Length ${g.length}>>
stream
${g}
endstream`)}let l=s,h=3+i.length*3;return r(`xref
0 ${h}
0000000000 65535 f 
`+Array.from({length:h-1},(c,f)=>String(n[f+1]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer<</Size ${h}/Root 1 0 R>>
startxref
${l}
%%EOF`),new Blob(e,{type:"application/pdf"})}var Fu=`.t3w{--k:#0f2530;position:relative;display:grid;grid-template-columns:minmax(330px,390px) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto auto;min-height:max(600px,min(84svh,820px));background:#0f2530;color:#fff;font:400 18px/1.5 Anek,sans-serif;text-align:left}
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
`;function gm(i,t=.5){let n=300/Math.max(i.naturalWidth||i.width,i.naturalHeight||i.height),s=Math.round((i.naturalWidth||i.width)*n),r=Math.round((i.naturalHeight||i.height)*n),o=document.createElement("canvas");o.width=s,o.height=r;let a=o.getContext("2d",{willReadFrequently:!0});a.fillStyle="#fff",a.fillRect(0,0,s,r),a.imageSmoothingQuality="high",a.drawImage(i,0,0,s,r);let l=a.getImageData(0,0,s,r).data,h=new Uint8Array(s*r),c=new Float64Array(256);for(let D=0;D<h.length;D++)h[D]=l[D*4]*.3+l[D*4+1]*.59+l[D*4+2]*.11,c[h[D]]++;let f=0;for(let D=0;D<256;D++)f+=D*c[D];let u=0,d=0,g=-1,m=128;for(let D=0;D<256;D++){if(d+=c[D],!d)continue;let B=h.length-d;if(!B)break;u+=D*c[D];let z=d*B*(u/d-(f-u)/B)**2;z>g&&(g=z,m=D)}m=Math.min(215,m*(.62+t*.8));let p=new Uint8Array(s*r);for(let D=0;D<p.length;D++)p[D]=h[D]<m?1:0;let x=Math.round(9+(1-t)*10),b=new Uint8Array(s*r),w=(D,B)=>D>=0&&B>=0&&D<s&&B<r&&p[B*s+D];for(let D=0;D<r;D++)for(let B=0;B<s;){if(!p[D*s+B]){B++;continue}let z=B;for(;z<s&&p[D*s+z];)z++;if(z-B>=x)for(let $=B;$<z;$++)(w($,D-1)||w($,D+1))&&(b[D*s+$]=1);B=z}for(let D=0;D<s;D++)for(let B=0;B<r;){if(!p[B*s+D]){B++;continue}let z=B;for(;z<r&&p[z*s+D];)z++;if(z-B>=x)for(let $=B;$<z;$++)(w(D-1,$)||w(D+1,$))&&(b[$*s+D]=1);B=z}let v=new Int32Array(s*r),y=[];for(let D=0;D<b.length;D++)if(b[D]&&!v[D]){let B=[D],z=y.length+1;v[D]=z;let $=0,pt=s,bt=r,_t=0,at=0;for(;B.length;){let Tt=B.pop(),At=Tt%s,Et=(Tt-At)/s;$++,pt=Math.min(pt,At),_t=Math.max(_t,At),bt=Math.min(bt,Et),at=Math.max(at,Et);for(let xt=-2;xt<=2;xt++)for(let Ft=-2;Ft<=2;Ft++){let ae=At+Ft,zt=Et+xt,Kt=zt*s+ae;ae>=0&&zt>=0&&ae<s&&zt<r&&b[Kt]&&!v[Kt]&&(v[Kt]=z,B.push(Kt))}}y.push({n:z,c:$,a:pt,b:bt,e:_t,f:at})}if(!y.length)return null;y.sort((D,B)=>(B.e-B.a)*(B.f-B.b)-(D.e-D.a)*(D.f-D.b));let M=y[0],_=M.a,S=M.b,I=M.e+1,R=M.f+1,O=I-_,H=R-S;if(O<50||H<50)return null;let U=new Set(y.filter(D=>D.c>=16&&D.a>=_-2&&D.e<=I+2&&D.b>=S-2&&D.f<=R+2).map(D=>D.n)),W=0;for(let D=0;D<b.length;D++)b[D]&&!U.has(v[D])?b[D]=0:W+=b[D];let q=W/(O*H);if(q<.015||q>.42)return null;let k=[];for(let D=S;D<R;D++)for(let B=_;B<I;B++){if(!b[D*s+B])continue;let z=1;for(;B+z<I&&b[D*s+B+z];)z++;let $=1;for(;D+$<R&&b[(D+$)*s+B];)$++;let pt=1,bt=1;if(z>=$)for(pt=z;D+bt<R;bt++){let _t=0;for(;_t<pt&&b[(D+bt)*s+B+_t];)_t++;if(_t<pt)break}else for(bt=$;B+pt<I;pt++){let _t=0;for(;_t<bt&&b[(D+_t)*s+B+pt];)_t++;if(_t<bt)break}for(let _t=0;_t<bt;_t++)for(let at=0;at<pt;at++)b[(D+_t)*s+B+at]=0;pt*bt>=3&&k.push([B-_,D-S,pt,bt])}return k.length<4?null:(k.sort((D,B)=>B[2]*B[3]-D[2]*D[3]),{walls:`${O},${H};`+k.slice(0,420).map(D=>D.join(",")).join(";"),crop:[_/s,S/r,O/s,H/r].map(D=>+D.toFixed(4)).join(","),n:k.length})}var xm=new Uint8Array(4097);for(let i=0;i<=4096;i++){let t=i/4096;xm[i]=Math.round(255*(t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055))}var Ss=i=>xm[i<=0?0:i>=1?4096:i*4096|0],ni=1024,Fc=class{constructor(){this.soft=!0,this.domElement=document.createElement("canvas"),this.g=this.domElement.getContext("2d"),this.b=document.createElement("canvas"),this.bg=this.b.getContext("2d"),this.shadowMap={needsUpdate:!0},this.pr=1,this.w=this.h=1,this.sz=new Float32Array(ni*ni),this.vp=new ye,this.sv=new ye,this.hi=0,this.tx=new WeakMap}setPixelRatio(t){this.pr=t}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e;let n=Math.min(this.pr,1.25);this.domElement.width=Math.round(t*n),this.domElement.height=Math.round(e*n)}dispose(){clearTimeout(this.hi),this.dead=1}forceContextLoss(){}render(t,e,n){clearTimeout(this.hi);let s=performance.now(),r=this.domElement.width,o=this.domElement.height,a=n?Math.min(1,Math.sqrt(11e5/(r*o))):Math.min(1,Math.sqrt((this.last>90?6e4:13e4)/(r*o)));this.draw(t,e,Math.max(8,Math.round(r*a)),Math.max(8,Math.round(o*a)),n),n||(this.last=performance.now()-s,this.hi=setTimeout(()=>this.dead||this.render(t,e,1),140)),this.g.imageSmoothingQuality="high",this.g.drawImage(this.b,0,0,r,o)}tex(t){let e=t.map,n=e?.image;if(!n||!(n.width||n.naturalWidth))return null;let s=e.version,r=this.tx.get(e);if(r&&r.v===s)return r;let o=Math.min(1024,n.naturalWidth||n.width),a=Math.round(o*(n.naturalHeight||n.height)/(n.naturalWidth||n.width)),l=document.createElement("canvas");l.width=o,l.height=a;let h=l.getContext("2d",{willReadFrequently:!0});h.drawImage(n,0,0,o,a);let c=[{w:o,h:a,d:h.getImageData(0,0,o,a).data}],f=e.wrapS===1e3;if(f)for(let d=o>>1,g=a>>1;d>=4;d>>=1,g>>=1){let m=document.createElement("canvas");m.width=d,m.height=g;let p=m.getContext("2d",{willReadFrequently:!0});p.imageSmoothingQuality="high",p.drawImage(l,0,0,d,g),c.push({w:d,h:g,d:p.getImageData(0,0,d,g).data})}let u={v:s,w:o,h:a,d:c[0].d,lv:c,rp:f,rx:e.repeat.x,ry:e.repeat.y,ox:e.offset.x,oy:e.offset.y};return this.tx.set(e,u),u}draw(t,e,n,s,r){(this.W!==n||this.H!==s)&&(this.W=this.b.width=n,this.H=this.b.height=s,this.z=new Float32Array(n*s),this.im=this.bg.createImageData(n,s),this.px=new Uint32Array(this.im.data.buffer)),t.updateMatrixWorld(),e.updateMatrixWorld(),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let{z:o,px:a}=this,l=t.userData,h=l.sun,c=new st().subVectors(h.position,h.target.position).normalize(),f=new ee(l.top),u=new ee(l.low),d=new st(0,0,-1).applyQuaternion(e.quaternion),g=Math.asin(d.y),m=Math.tan(e.fov*Math.PI/360);for(let R=0;R<s;R++){let O=Math.sin(g+Math.atan((1-2*R/s)*m)),H=Math.pow(Math.min(1,Math.max(0,O*1.27)),.6),U=4278190080|Ss(u.b+(f.b-u.b)*H)<<16|Ss(u.g+(f.g-u.g)*H)<<8|Ss(u.r+(f.r-u.r)*H);a.fill(U,R*n,R*n+n)}o.fill(0);let p=[],x=[];if(t.traverseVisible(R=>{R.isMesh&&R.material.side!==1&&(R.material.transparent?x:p).push(R)}),this.shadowMap.needsUpdate&&(r||!this.s1)){this.s1=1,this.shadowMap.needsUpdate=!1;let R=h.shadow.camera;R.position.copy(h.position),R.lookAt(h.target.position),R.updateMatrixWorld(),this.sv.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),this.sz.fill(-9);for(let O of p)O.castShadow&&this.shade(O)}let b=t.fog,w=l.hemi,v=w.color,y=w.groundColor,M=w.intensity*(l.night?.45:1)/Math.PI,_=h.intensity/Math.PI,S=l.night?.1:t.environmentIntensity*.5,I={L:c,hi:M,si:_,sk:v,gd:y,sc:h.color,env:S,top:f,low:u,F:b};for(let R of p)this.mesh(R,n,s,I,1,e);for(let R of x)this.mesh(R,n,s,I,R.material.opacity,e);this.bg.putImageData(this.im,0,0)}shade(t){let e=t.geometry.attributes.position,n=t.geometry.index.array,s=new ye().multiplyMatrices(this.sv,t.matrixWorld).elements,r=e.count,o=e.array,a=new Float32Array(r),l=new Float32Array(r),h=new Float32Array(r),c=this.sz;for(let f=0;f<r;f++){let u=o[f*3],d=o[f*3+1],g=o[f*3+2];a[f]=(s[0]*u+s[4]*d+s[8]*g+s[12]+1)*ni/2,l[f]=(s[1]*u+s[5]*d+s[9]*g+s[13]+1)*ni/2,h[f]=-(s[2]*u+s[6]*d+s[10]*g+s[14])}for(let f=0;f<n.length;f+=3){let u=n[f],d=n[f+1],g=n[f+2],m=a[u],p=l[u],x=a[d],b=l[d],w=a[g],v=l[g],y=(x-m)*(v-p)-(w-m)*(b-p);if(y<=0)continue;let M=Math.max(0,Math.ceil(Math.min(m,x,w)-.5)),_=Math.min(ni-1,Math.floor(Math.max(m,x,w)-.5)),S=Math.max(0,Math.ceil(Math.min(p,b,v)-.5)),I=Math.min(ni-1,Math.floor(Math.max(p,b,v)-.5));for(let R=S;R<=I;R++)for(let O=M;O<=_;O++){let H=O+.5,U=R+.5,W=((x-H)*(v-U)-(w-H)*(b-U))/y,q=((w-H)*(p-U)-(m-H)*(v-U))/y,k=1-W-q;if(W<0||q<0||k<0)continue;let D=W*h[u]+q*h[d]+k*h[g],B=R*ni+O;D>c[B]&&(c[B]=D)}}}mesh(t,e,n,s,r,o){let a=t.isInstancedMesh?t.count:1,l=new ye,h=new ye,c=new ee;for(let f=0;f<a;f++)t.isInstancedMesh&&(t.getMatrixAt(f,l),h.multiplyMatrices(t.matrixWorld,l),t.getColorAt(f,c)),this.tri(t,t.isInstancedMesh?h:t.matrixWorld,t.isInstancedMesh?c:t.material.color,e,n,s,r,o)}tri(t,e,n,s,r,o,a,l){let h=t.geometry,c=h.attributes.position.array,f=h.attributes.normal.array,u=h.attributes.uv?.array,d=h.index.array,g=c.length/3,m=new ye().multiplyMatrices(this.vp,e).elements,p=e.elements,x=new ye().multiplyMatrices(this.sv,e).elements,b=t.material,w=b.isMeshBasicMaterial,v=this.tex(b),{z:y,px:M,sz:_}=this,{L:S,F:I}=o,R=b.emissive,O=b.emissiveIntensity||0,H=b.metalness||0,U=b.alphaTest>0,W=2*Math.tan(l.fov*Math.PI/360)/r,q=H>.6,k=this.vx?.length>=g*7?this.vx:this.vx=new Float32Array(g*7),D=b.side===2,B=t.receiveShadow&&!w;for(let Tt=0;Tt<g;Tt++){let At=c[Tt*3],Et=c[Tt*3+1],xt=c[Tt*3+2],Ft=Tt*7;k[Ft]=m[0]*At+m[4]*Et+m[8]*xt+m[12],k[Ft+1]=m[1]*At+m[5]*Et+m[9]*xt+m[13],k[Ft+2]=m[3]*At+m[7]*Et+m[11]*xt+m[15],k[Ft+3]=(x[0]*At+x[4]*Et+x[8]*xt+x[12]+1)*ni/2,k[Ft+4]=(x[1]*At+x[5]*Et+x[9]*xt+x[13]+1)*ni/2,k[Ft+5]=-(x[2]*At+x[6]*Et+x[10]*xt+x[14])}let z=[],$=l.near,pt=I.color.r,bt=I.color.g,_t=I.color.b,at=1/(I.far-I.near);for(let Tt=0;Tt<d.length;Tt+=3){let At=[d[Tt],d[Tt+1],d[Tt+2]],Et=k[At[0]*7+2],xt=k[At[1]*7+2],Ft=k[At[2]*7+2];if(Et<$&&xt<$&&Ft<$)continue;if(Et>=$&&xt>=$&&Ft>=$){let N=At[0]*7,Q=At[1]*7,K=At[2]*7,rt=k[N]/Et,ft=k[N+1]/Et,it=k[Q]/xt,nt=k[Q+1]/xt,gt=k[K]/Ft,Pt=k[K+1]/Ft;if(rt>1&&it>1&&gt>1||rt<-1&&it<-1&&gt<-1||ft>1&&nt>1&&Pt>1||ft<-1&&nt<-1&&Pt<-1||!D&&(it-rt)*(Pt-ft)-(gt-rt)*(nt-ft)<=0)continue}z.length=0;let ae=N=>{let Q=N*7;return[k[Q],k[Q+1],k[Q+2],k[Q+3],k[Q+4],k[Q+5],v?u[N*2]:0,v?u[N*2+1]:0]},zt=At.map(ae);for(let N=0;N<3;N++){let Q=zt[N],K=zt[(N+1)%3];if(Q[2]>=$&&z.push(Q),Q[2]>=$!=K[2]>=$){let rt=($-Q[2])/(K[2]-Q[2]);z.push(Q.map((ft,it)=>ft+(K[it]-ft)*rt))}}let Kt=At[0]*3,de=At[1]*3,qt=At[2]*3,Se=f[Kt]+f[de]+f[qt],Ae=f[Kt+1]+f[de+1]+f[qt+1],Pe=f[Kt+2]+f[de+2]+f[qt+2],_e=p[0]*Se+p[4]*Ae+p[8]*Pe,xe=p[1]*Se+p[5]*Ae+p[9]*Pe,Le=p[2]*Se+p[6]*Ae+p[10]*Pe,Ne=Math.hypot(_e,xe,Le)||1;_e/=Ne,xe/=Ne,Le/=Ne;let Ue=Math.max(0,_e*S.x+xe*S.y+Le*S.z),en=xe*.5+.5,T=n.r,G=n.g,et=n.b,j,V,ht,ct=0,ut=0,E=0;if(w)j=T,V=G,ht=et;else{let N=q?.55:1,Q=o.env*(.55+.45*en),K=o.hi;j=T*N*((o.gd.r+(o.sk.r-o.gd.r)*en)*K+Q),V=G*N*((o.gd.g+(o.sk.g-o.gd.g)*en)*K+Q),ht=et*N*((o.gd.b+(o.sk.b-o.gd.b)*en)*K+Q),q&&(j+=o.low.r*T*.35,V+=o.low.g*G*.35,ht+=o.low.b*et*.35);let rt=o.si*Ue*N;ct=T*rt*o.sc.r,ut=G*rt*o.sc.g,E=et*rt*o.sc.b,O&&(j+=R.r*O,V+=R.g*O,ht+=R.b*O)}let A=.0016+.004*(1-Ue);for(let N=1;N+1<z.length;N++){let Q=z[0],K=z[N],rt=z[N+1],ft=1/Q[2],it=(Q[0]*ft+1)*s/2,nt=(1-Q[1]*ft)*r/2,gt=1/K[2],Pt=(K[0]*gt+1)*s/2,F=(1-K[1]*gt)*r/2,ot=1/rt[2],mt=(rt[0]*ot+1)*s/2,St=(1-rt[1]*ot)*r/2,Lt=(Pt-it)*(St-nt)-(mt-it)*(F-nt);if(Lt>0){if(!D)continue;[K,rt]=[rt,K],[gt,ot]=[ot,gt],[Pt,mt]=[mt,Pt],[F,St]=[St,F],Lt=-Lt}if(Lt>-.01)continue;let Dt=Math.max(0,Math.ceil(Math.min(nt,F,St)-.5)),Qt=Math.min(r-1,Math.floor(Math.max(nt,F,St)-.5)),vt=Math.max(0,Math.ceil(Math.min(it,Pt,mt)-.5)),ne=Math.min(s-1,Math.floor(Math.max(it,Pt,mt)-.5)),$t=1/Lt,Ot=(F-St)*$t,pe=(St-nt)*$t;for(let He=Dt;He<=Qt;He++){let Ze=He+.5,xn=vt+.5,mi=((Pt-xn)*(St-Ze)-(mt-xn)*(F-Ze))*$t,Nn=((mt-xn)*(nt-Ze)-(it-xn)*(St-Ze))*$t,_n=He*s+vt;for(let us=vt;us<=ne;us++,_n++,mi+=Ot,Nn+=pe){let gi=1-mi-Nn;if(mi<0||Nn<0||gi<0)continue;let Bi=mi*ft+Nn*gt+gi*ot;if(Bi<=y[_n])continue;let ii=1/Bi,re=mi*ft*ii,Un=Nn*gt*ii,Hn=gi*ot*ii,Fn=j,On=V,Ii=ht;if(Ue>0&&!w){let Je=1;if(B){let Ln=re*Q[3]+Un*K[3]+Hn*rt[3],kn=re*Q[4]+Un*K[4]+Hn*rt[4];if(Ln>1&&kn>1&&Ln<ni-2&&kn<ni-2){let Zn=re*Q[5]+Un*K[5]+Hn*rt[5]+A,Wn=(kn|0)*ni+(Ln|0);Je=((Zn>=_[Wn])+(Zn>=_[Wn+1])+(Zn>=_[Wn+ni])+(Zn>=_[Wn+ni+1]))/4}}Fn+=ct*Je,On+=ut*Je,Ii+=E*Je}if(v){let Je=re*Q[6]+Un*K[6]+Hn*rt[6],Ln=re*Q[7]+Un*K[7]+Hn*rt[7];Je=Je*v.rx+v.ox,Ln=1-(Ln*v.ry+v.oy);let kn=v;v.rp&&(Je-=Math.floor(Je),Ln-=Math.floor(Ln),kn=v.lv[Math.min(v.lv.length-1,Math.max(0,Math.round(Math.log2(ii*v.rx*v.w*W))))|0]);let Zn=(Math.min(kn.h-1,Math.max(0,Ln*kn.h|0))*kn.w+Math.min(kn.w-1,Math.max(0,Je*kn.w|0)))*4,Wn=kn.d;if(U&&Wn[Zn+3]<110)continue;let Es=P=>(P/=255,P*P*(.3+.7*P)+P*.02);Fn*=Es(Wn[Zn]),On*=Es(Wn[Zn+1]),Ii*=Es(Wn[Zn+2])}if(ii>I.near){let Je=Math.min(1,(ii-I.near)*at);Fn+=(pt-Fn)*Je,On+=(bt-On)*Je,Ii+=(_t-Ii)*Je}if(a<1){let Je=M[_n];M[_n]=4278190080|Ss(Ii)*a+(Je>>16&255)*(1-a)<<16|Ss(On)*a+(Je>>8&255)*(1-a)<<8|Ss(Fn)*a+(Je&255)*(1-a)}else y[_n]=Bi,M[_n]=4278190080|Ss(Ii)<<16|Ss(On)<<8|Ss(Fn)}}}}}};var Ou="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Oc=class{constructor(t,e){this.rn=t,this.N=e,this.n=0;let n=t.getContext();this.ok=!!n.getExtension("EXT_color_buffer_float")||!!n.getExtension("EXT_color_buffer_half_float");let s=!!n.getExtension("EXT_color_buffer_float")&&!!n.getExtension("EXT_float_blend");this.cam=new or(-1,1,1,-1,0,1),this.q=new Xe(new ci(2,2)),this.q.frustumCulled=!1,this.sc=new sr,this.sc.add(this.q);let r={type:qn,magFilter:pn,minFilter:pn};this.live=new vn(4,4,{...r,samples:4}),this.one=new vn(4,4,r),this.one.depthTexture=new Oi(4,4,ui),this.one.depthTexture.minFilter=this.one.depthTexture.magFilter=$e,this.sum=new vn(4,4,{...r,type:s?Xn:qn,magFilter:$e,minFilter:$e,depthBuffer:!1}),this.add=new ti({transparent:!0,blending:Vs,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:null},a:{value:1},P:{value:new ye},I:{value:new ye},r:{value:.8},s:{value:0},k:{value:.8}},vertexShader:Ou,fragmentShader:`varying vec2 u;uniform sampler2D t,d;uniform float a,r,s,k;uniform mat4 P,I;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 V(vec2 q){float z=texture2D(d,q).r;vec4 p=I*vec4(vec3(q,z)*2.-1.,1.);return p.xyz/p.w;}
void main(){vec4 c=texture2D(t,u);float z=texture2D(d,u).r;float o=0.;if(z<.99999){vec3 p=V(u);vec2 e=1./vec2(textureSize(d,0));vec3 l=V(u-vec2(e.x,0.)),R=V(u+vec2(e.x,0.)),b=V(u-vec2(0.,e.y)),T=V(u+vec2(0.,e.y));vec3 dx=abs(l.z-p.z)<abs(R.z-p.z)?p-l:R-p,dy=abs(b.z-p.z)<abs(T.z-p.z)?p-b:T-p;vec3 n=normalize(cross(dx,dy));
for(int i=0;i<5;i++){float f=float(i)+s*5.;float x=h(u*913.+f*.137),y=h(u*571.+f*.291+3.),w=h(u*337.+f*.417+7.);float th=6.28318*x,ph=acos(2.*y-1.);vec3 q=vec3(sin(ph)*cos(th),sin(ph)*sin(th),cos(ph));q=normalize(q+n*1.02);float L=r*(.05+w*w);vec3 S=p+n*.012*max(1.,-p.z*.05)+q*L;vec4 g=P*vec4(S,1.);vec2 v=g.xy/g.w*.5+.5;if(v.x<0.||v.y<0.||v.x>1.||v.y>1.)continue;float D=V(v).z;if(D>S.z+.004*-p.z*.12+.004&&D-S.z<r*1.3)o+=1.;}}
float A=1.-k*o/5.;gl_FragColor=vec4(min(c.rgb,vec3(24.))*A,a);}`}),this.out=new ti({blending:ji,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},v:{value:.16},b:{value:0},q:{value:null},x:{value:new le(1,1)}},vertexShader:Ou,fragmentShader:`varying vec2 u;uniform sampler2D t,q;uniform float v,b;uniform vec2 x;void main(){vec3 c=texture2D(t,u).rgb;if(b>0.)c+=min(texture2D(q,u).rgb,vec3(1.6))*b;float g=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(g),c,1.0);c*=1.05;c=mix(c,c*c*(3.-2.*min(c,vec3(1.))),.18*step(max(c.r,max(c.g,c.b)),1.));vec2 q=u-.5;c*=1.-v*smoothstep(.25,.95,dot(q,q)*2.);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}glow(t){if(!this.out.uniforms.b.value)return;let e={type:qn,magFilter:pn,minFilter:pn,depthBuffer:!1},n=Math.max(8,Math.round(this.w/5)),s=Math.max(8,Math.round(this.h/5));this.g1||(this.g1=new vn(n,s,e),this.g2=new vn(n,s,e),this.blur=new ti({blending:ji,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:new le},m:{value:0}},vertexShader:Ou,fragmentShader:"varying vec2 u;uniform sampler2D t;uniform vec2 d;uniform float m;void main(){vec3 c=vec3(0.);if(m>.5){for(int i=0;i<4;i++)for(int j=0;j<4;j++)c+=min(max(texture2D(t,u+(vec2(float(i),float(j))-1.5)*d).rgb-.7,0.),vec3(3.));c/=16.;}else{float s=0.;for(int i=-6;i<=6;i++){float f=float(i),w=exp(-f*f/14.);c+=texture2D(t,u+d*f).rgb*w;s+=w;}c/=s;}gl_FragColor=vec4(c,1.);}"})),(this.g1.width!==n||this.g1.height!==s)&&(this.g1.setSize(n,s),this.g2.setSize(n,s));let r=this.blur.uniforms,o=(a,l,h,c,f)=>{r.t.value=a,r.d.value.set(l,h),r.m.value=c,this.pass(this.blur,f)};o(t,1.25/this.w,1.25/this.h,1,this.g1),o(this.g1.texture,1/n,0,0,this.g2),o(this.g2.texture,0,1/s,0,this.g1),o(this.g1.texture,2.2/n,0,0,this.g2),o(this.g2.texture,0,2.2/s,0,this.g1),this.out.uniforms.q.value=this.g1.texture}size(t,e){for(let n of[this.live,this.one,this.sum])n.setSize(t,e);this.w=t,this.h=e,this.n=0,this.out.uniforms.x.value.set(t,e)}pass(t,e,n=!0){let{rn:s}=this,r=s.autoClear,o=s.shadowMap.needsUpdate;s.shadowMap.needsUpdate=!1,this.q.material=t,s.autoClear=n,s.setRenderTarget(e),s.render(this.sc,this.cam),s.autoClear=r,s.shadowMap.needsUpdate=o}move(t,e){let{rn:n}=this;this.n=0,n.setRenderTarget(this.live),n.clear(),n.render(t,e),this.glow(this.live.texture),this.out.uniforms.t.value=this.live.texture,this.pass(this.out,null)}step(t,e,n,s){if(!this.ok||this.n>=this.N)return!1;let{rn:r}=this,o=this.n,a=this.add.uniforms,l=(h,c)=>{let f=1,u=0;for(;h;)f/=c,u+=f*(h%c),h=Math.floor(h/c);return u};return n(o,this.N,l),e.setViewOffset(this.w,this.h,l(o+1,2)-.5,l(o+1,3)-.5,this.w,this.h),r.shadowMap.needsUpdate=!0,r.setRenderTarget(this.one),r.clear(),r.render(t,e),a.t.value=this.one.texture,a.d.value=this.one.depthTexture,a.P.value.copy(e.projectionMatrix),a.I.value.copy(e.projectionMatrixInverse),a.a.value=1/(o+1),a.s.value=o,a.r.value=s,e.clearViewOffset(),this.pass(this.add,this.sum,!1),this.n++,this.n<this.N}show(){this.glow(this.sum.texture),this.out.uniforms.t.value=this.sum.texture,this.pass(this.out,null)}dispose(){this.g1?.dispose(),this.g2?.dispose(),this.blur?.dispose();for(let t of[this.live,this.one,this.sum])t.depthTexture?.dispose(),t.dispose();this.add.dispose(),this.out.dispose(),this.q.geometry.dispose()}};var Yu=(i,t,e)=>{if(!t.has(i))throw TypeError("Cannot "+e)},J=(i,t,e)=>(Yu(i,t,"read from private field"),e?e.call(i):t.get(i)),we=(i,t,e)=>{if(t.has(i))throw TypeError("Cannot add the same private member more than once");t instanceof WeakSet?t.add(i):t.set(i,e)},In=(i,t,e,n)=>(Yu(i,t,"write to private field"),n?n.call(i,e):t.set(i,e),e),ay=(i,t,e,n)=>({set _(s){In(i,t,s,e)},get _(){return J(i,t,n)}}),Ie=(i,t,e)=>(Yu(i,t,"access private method"),e),De=new Uint8Array(8),hs=new DataView(De.buffer),Mn=i=>[(i%256+256)%256],Oe=i=>(hs.setUint16(0,i,!1),[De[0],De[1]]),ly=i=>(hs.setInt16(0,i,!1),[De[0],De[1]]),vm=i=>(hs.setUint32(0,i,!1),[De[1],De[2],De[3]]),Xt=i=>(hs.setUint32(0,i,!1),[De[0],De[1],De[2],De[3]]),cy=i=>(hs.setInt32(0,i,!1),[De[0],De[1],De[2],De[3]]),vr=i=>(hs.setUint32(0,Math.floor(i/2**32),!1),hs.setUint32(4,i,!1),[De[0],De[1],De[2],De[3],De[4],De[5],De[6],De[7]]),Zu=i=>(hs.setInt16(0,2**8*i,!1),[De[0],De[1]]),ls=i=>(hs.setInt32(0,2**16*i,!1),[De[0],De[1],De[2],De[3]]),ku=i=>(hs.setInt32(0,2**30*i,!1),[De[0],De[1],De[2],De[3]]),Ri=(i,t=!1)=>{let e=Array(i.length).fill(null).map((n,s)=>i.charCodeAt(s));return t&&e.push(0),e},Hc=i=>i&&i[i.length-1],Ju=i=>{let t;for(let e of i)(!t||e.presentationTimestamp>t.presentationTimestamp)&&(t=e);return t},cs=(i,t,e=!0)=>{let n=i*t;return e?Math.round(n):n},ym=i=>{let t=i*(Math.PI/180),e=Math.cos(t),n=Math.sin(t);return[e,n,0,-n,e,0,0,0,1]},bm=ym(0),Mm=i=>[ls(i[0]),ls(i[1]),ku(i[2]),ls(i[3]),ls(i[4]),ku(i[5]),ls(i[6]),ls(i[7]),ku(i[8])],ma=i=>!i||typeof i!="object"?i:Array.isArray(i)?i.map(ma):Object.fromEntries(Object.entries(i).map(([t,e])=>[t,ma(e)])),po=i=>i>=0&&i<2**32,mn=(i,t,e)=>({type:i,contents:t&&new Uint8Array(t.flat(10)),children:e}),je=(i,t,e,n,s)=>mn(i,[Mn(t),vm(e),n??[]],s),hy=i=>{let t=512;return i.fragmented?mn("ftyp",[Ri("iso5"),Xt(t),Ri("iso5"),Ri("iso6"),Ri("mp41")]):mn("ftyp",[Ri("isom"),Xt(t),Ri("isom"),i.holdsAvc?Ri("avc1"):[],Ri("mp41")])},Bu=i=>({type:"mdat",largeSize:i}),uy=i=>({type:"free",size:i}),kc=(i,t,e=!1)=>mn("moov",null,[fy(t,i),...i.map(n=>dy(n,t)),e?Wy(i):null]),fy=(i,t)=>{let e=cs(Math.max(0,...t.filter(o=>o.samples.length>0).map(o=>{let a=Ju(o.samples);return a.presentationTimestamp+a.duration})),Gu),n=Math.max(...t.map(o=>o.id))+1,s=!po(i)||!po(e),r=s?vr:Xt;return je("mvhd",+s,0,[r(i),r(i),Xt(Gu),r(e),ls(1),Zu(1),Array(10).fill(0),Mm(bm),Array(24).fill(0),Xt(n)])},dy=(i,t)=>mn("trak",null,[py(i,t),my(i,t)]),py=(i,t)=>{let e=Ju(i.samples),n=cs(e?e.presentationTimestamp+e.duration:0,Gu),s=!po(t)||!po(n),r=s?vr:Xt,o;return i.info.type==="video"?o=typeof i.info.rotation=="number"?ym(i.info.rotation):i.info.rotation:o=bm,je("tkhd",+s,3,[r(t),r(t),Xt(i.id),Xt(0),r(n),Array(8).fill(0),Oe(0),Oe(0),Zu(i.info.type==="audio"?1:0),Oe(0),Mm(o),ls(i.info.type==="video"?i.info.width:0),ls(i.info.type==="video"?i.info.height:0)])},my=(i,t)=>mn("mdia",null,[gy(i,t),xy(i.info.type==="video"?"vide":"soun"),_y(i)]),gy=(i,t)=>{let e=Ju(i.samples),n=cs(e?e.presentationTimestamp+e.duration:0,i.timescale),s=!po(t)||!po(n),r=s?vr:Xt;return je("mdhd",+s,0,[r(t),r(t),Xt(i.timescale),r(n),Oe(21956),Oe(0)])},xy=i=>je("hdlr",0,0,[Ri("mhlr"),Ri(i),Xt(0),Xt(0),Xt(0),Ri("mp4-muxer-hdlr",!0)]),_y=i=>mn("minf",null,[i.info.type==="video"?vy():yy(),by(),Sy(i)]),vy=()=>je("vmhd",0,1,[Oe(0),Oe(0),Oe(0),Oe(0)]),yy=()=>je("smhd",0,0,[Oe(0),Oe(0)]),by=()=>mn("dinf",null,[My()]),My=()=>je("dref",0,0,[Xt(1)],[wy()]),wy=()=>je("url ",0,1),Sy=i=>{let t=i.compositionTimeOffsetTable.length>1||i.compositionTimeOffsetTable.some(e=>e.sampleCompositionTimeOffset!==0);return mn("stbl",null,[Ty(i),ky(i),By(i),zy(i),Vy(i),Gy(i),t?Hy(i):null])},Ty=i=>je("stsd",0,0,[Xt(1)],[i.info.type==="video"?Ay(tb[i.info.codec],i):Uy(nb[i.info.codec],i)]),Ay=(i,t)=>mn(i,[Array(6).fill(0),Oe(1),Oe(0),Oe(0),Array(12).fill(0),Oe(t.info.width),Oe(t.info.height),Xt(4718592),Xt(4718592),Xt(0),Oe(1),Array(32).fill(0),Oe(24),ly(65535)],[eb[t.info.codec](t),t.info.decoderConfig.colorSpace?Iy(t):null]),Ey={bt709:1,bt470bg:5,smpte170m:6},Cy={bt709:1,smpte170m:6,"iec61966-2-1":13},Ry={rgb:0,bt709:1,bt470bg:5,smpte170m:6},Iy=i=>mn("colr",[Ri("nclx"),Oe(Ey[i.info.decoderConfig.colorSpace.primaries]),Oe(Cy[i.info.decoderConfig.colorSpace.transfer]),Oe(Ry[i.info.decoderConfig.colorSpace.matrix]),Mn((i.info.decoderConfig.colorSpace.fullRange?1:0)<<7)]),Py=i=>i.info.decoderConfig&&mn("avcC",[...new Uint8Array(i.info.decoderConfig.description)]),Ly=i=>i.info.decoderConfig&&mn("hvcC",[...new Uint8Array(i.info.decoderConfig.description)]),Dy=i=>{if(!i.info.decoderConfig)return null;let t=i.info.decoderConfig;if(!t.colorSpace)throw new Error("'colorSpace' is required in the decoder config for VP9.");let e=t.codec.split("."),n=Number(e[1]),s=Number(e[2]),a=(Number(e[3])<<4)+(0<<1)+Number(t.colorSpace.fullRange);return je("vpcC",1,0,[Mn(n),Mn(s),Mn(a),Mn(2),Mn(2),Mn(2),Oe(0)])},Ny=()=>{let e=(1<<7)+1;return mn("av1C",[e,0,0,0])},Uy=(i,t)=>mn(i,[Array(6).fill(0),Oe(1),Oe(0),Oe(0),Xt(0),Oe(t.info.numberOfChannels),Oe(16),Oe(0),Oe(0),ls(t.info.sampleRate)],[ib[t.info.codec](t)]),Fy=i=>{let t=new Uint8Array(i.info.decoderConfig.description);return je("esds",0,0,[Xt(58753152),Mn(32+t.byteLength),Oe(1),Mn(0),Xt(75530368),Mn(18+t.byteLength),Mn(64),Mn(21),vm(0),Xt(130071),Xt(130071),Xt(92307584),Mn(t.byteLength),...t,Xt(109084800),Mn(1),Mn(2)])},Oy=i=>{let t=3840,e=0,n=i.info.decoderConfig?.description;if(n){if(n.byteLength<18)throw new TypeError("Invalid decoder description provided for Opus; must be at least 18 bytes long.");let s=ArrayBuffer.isView(n)?new DataView(n.buffer,n.byteOffset,n.byteLength):new DataView(n);t=s.getUint16(10,!0),e=s.getInt16(14,!0)}return mn("dOps",[Mn(0),Mn(i.info.numberOfChannels),Oe(t),Xt(i.info.sampleRate),Zu(e),Mn(0)])},ky=i=>je("stts",0,0,[Xt(i.timeToSampleTable.length),i.timeToSampleTable.map(t=>[Xt(t.sampleCount),Xt(t.sampleDelta)])]),By=i=>{if(i.samples.every(e=>e.type==="key"))return null;let t=[...i.samples.entries()].filter(([,e])=>e.type==="key");return je("stss",0,0,[Xt(t.length),t.map(([e])=>Xt(e+1))])},zy=i=>je("stsc",0,0,[Xt(i.compactlyCodedChunkTable.length),i.compactlyCodedChunkTable.map(t=>[Xt(t.firstChunk),Xt(t.samplesPerChunk),Xt(1)])]),Vy=i=>je("stsz",0,0,[Xt(0),Xt(i.samples.length),i.samples.map(t=>Xt(t.size))]),Gy=i=>i.finalizedChunks.length>0&&Hc(i.finalizedChunks).offset>=2**32?je("co64",0,0,[Xt(i.finalizedChunks.length),i.finalizedChunks.map(t=>vr(t.offset))]):je("stco",0,0,[Xt(i.finalizedChunks.length),i.finalizedChunks.map(t=>Xt(t.offset))]),Hy=i=>je("ctts",0,0,[Xt(i.compositionTimeOffsetTable.length),i.compositionTimeOffsetTable.map(t=>[Xt(t.sampleCount),Xt(t.sampleCompositionTimeOffset)])]),Wy=i=>mn("mvex",null,i.map($y)),$y=i=>je("trex",0,0,[Xt(i.id),Xt(1),Xt(0),Xt(0),Xt(0)]),_m=(i,t)=>mn("moof",null,[Xy(i),...t.map(qy)]),Xy=i=>je("mfhd",0,0,[Xt(i)]),wm=i=>{let t=0,e=0,n=0,s=0,r=i.type==="delta";return e|=+r,r?t|=1:t|=2,t<<24|e<<16|n<<8|s},qy=i=>mn("traf",null,[Yy(i),Zy(i),Jy(i)]),Yy=i=>{let t=0;t|=8,t|=16,t|=32,t|=131072;let e=i.currentChunk.samples[1]??i.currentChunk.samples[0],n={duration:e.timescaleUnitsToNextSample,size:e.size,flags:wm(e)};return je("tfhd",0,t,[Xt(i.id),Xt(n.duration),Xt(n.size),Xt(n.flags)])},Zy=i=>je("tfdt",1,0,[vr(cs(i.currentChunk.startTimestamp,i.timescale))]),Jy=i=>{let t=i.currentChunk.samples.map(m=>m.timescaleUnitsToNextSample),e=i.currentChunk.samples.map(m=>m.size),n=i.currentChunk.samples.map(wm),s=i.currentChunk.samples.map(m=>cs(m.presentationTimestamp-m.decodeTimestamp,i.timescale)),r=new Set(t),o=new Set(e),a=new Set(n),l=new Set(s),h=a.size===2&&n[0]!==n[1],c=r.size>1,f=o.size>1,u=!h&&a.size>1,d=l.size>1||[...l].some(m=>m!==0),g=0;return g|=1,g|=4*+h,g|=256*+c,g|=512*+f,g|=1024*+u,g|=2048*+d,je("trun",1,g,[Xt(i.currentChunk.samples.length),Xt(i.currentChunk.offset-i.currentChunk.moofOffset||0),h?Xt(n[0]):[],i.currentChunk.samples.map((m,p)=>[c?Xt(t[p]):[],f?Xt(e[p]):[],u?Xt(n[p]):[],d?cy(s[p]):[]])])},Ky=i=>mn("mfra",null,[...i.map(jy),Qy()]),jy=(i,t)=>je("tfra",1,0,[Xt(i.id),Xt(63),Xt(i.finalizedChunks.length),i.finalizedChunks.map(n=>[vr(cs(n.startTimestamp,i.timescale)),vr(n.moofOffset),Xt(t+1),Xt(1),Xt(1)])]),Qy=()=>je("mfro",0,0,[Xt(0)]),tb={avc:"avc1",hevc:"hvc1",vp9:"vp09",av1:"av01"},eb={avc:Py,hevc:Ly,vp9:Dy,av1:Ny},nb={aac:"mp4a",opus:"Opus"},ib={aac:Fy,opus:Oy};var Zc=class{},Ku=class extends Zc{constructor(){super(...arguments),this.buffer=null}},Sm=class extends Zc{constructor(i){if(super(),this.options=i,typeof i!="object")throw new TypeError("StreamTarget requires an options object to be passed to its constructor.");if(i.onData){if(typeof i.onData!="function")throw new TypeError("options.onData, when provided, must be a function.");if(i.onData.length<2)throw new TypeError("options.onData, when provided, must be a function that takes in at least two arguments (data and position). Ignoring the position argument, which specifies the byte offset at which the data is to be written, can lead to broken outputs.")}if(i.chunked!==void 0&&typeof i.chunked!="boolean")throw new TypeError("options.chunked, when provided, must be a boolean.");if(i.chunkSize!==void 0&&(!Number.isInteger(i.chunkSize)||i.chunkSize<1024))throw new TypeError("options.chunkSize, when provided, must be an integer and not smaller than 1024.")}},sb=class extends Zc{constructor(i,t){if(super(),this.stream=i,this.options=t,!(i instanceof FileSystemWritableFileStream))throw new TypeError("FileSystemWritableFileStreamTarget requires a FileSystemWritableFileStream instance.");if(t!==void 0&&typeof t!="object")throw new TypeError("FileSystemWritableFileStreamTarget's options, when provided, must be an object.");if(t&&t.chunkSize!==void 0&&(!Number.isInteger(t.chunkSize)||t.chunkSize<=0))throw new TypeError("options.chunkSize, when provided, must be a positive integer")}},pr,ho,Tm=class{constructor(){this.pos=0,we(this,pr,new Uint8Array(8)),we(this,ho,new DataView(J(this,pr).buffer)),this.offsets=new WeakMap}seek(i){this.pos=i}writeU32(i){J(this,ho).setUint32(0,i,!1),this.write(J(this,pr).subarray(0,4))}writeU64(i){J(this,ho).setUint32(0,Math.floor(i/2**32),!1),J(this,ho).setUint32(4,i,!1),this.write(J(this,pr).subarray(0,8))}writeAscii(i){for(let t=0;t<i.length;t++)J(this,ho).setUint8(t%8,i.charCodeAt(t)),t%8===7&&this.write(J(this,pr));i.length%8!==0&&this.write(J(this,pr).subarray(0,i.length%8))}writeBox(i){if(this.offsets.set(i,this.pos),i.contents&&!i.children)this.writeBoxHeader(i,i.size??i.contents.byteLength+8),this.write(i.contents);else{let t=this.pos;if(this.writeBoxHeader(i,0),i.contents&&this.write(i.contents),i.children)for(let s of i.children)s&&this.writeBox(s);let e=this.pos,n=i.size??e-t;this.seek(t),this.writeBoxHeader(i,n),this.seek(e)}}writeBoxHeader(i,t){this.writeU32(i.largeSize?1:t),this.writeAscii(i.type),i.largeSize&&this.writeU64(t)}measureBoxHeader(i){return 8+(i.largeSize?8:0)}patchBox(i){let t=this.pos;this.seek(this.offsets.get(i)),this.writeBox(i),this.seek(t)}measureBox(i){if(i.contents&&!i.children)return this.measureBoxHeader(i)+i.contents.byteLength;{let t=this.measureBoxHeader(i);if(i.contents&&(t+=i.contents.byteLength),i.children)for(let e of i.children)e&&(t+=this.measureBox(e));return t}}};pr=new WeakMap;ho=new WeakMap;var Bc,_r,ya,da,zc,zu,rb=class extends Tm{constructor(i){super(),we(this,zc),we(this,Bc,void 0),we(this,_r,new ArrayBuffer(2**16)),we(this,ya,new Uint8Array(J(this,_r))),we(this,da,0),In(this,Bc,i)}write(i){Ie(this,zc,zu).call(this,this.pos+i.byteLength),J(this,ya).set(i,this.pos),this.pos+=i.byteLength,In(this,da,Math.max(J(this,da),this.pos))}finalize(){Ie(this,zc,zu).call(this,this.pos),J(this,Bc).buffer=J(this,_r).slice(0,Math.max(J(this,da),this.pos))}};Bc=new WeakMap;_r=new WeakMap;ya=new WeakMap;da=new WeakMap;zc=new WeakSet;zu=function(i){let t=J(this,_r).byteLength;for(;t<i;)t*=2;if(t===J(this,_r).byteLength)return;let e=new ArrayBuffer(t),n=new Uint8Array(e);n.set(J(this,ya),0),In(this,_r,e),In(this,ya,n)};var ob=2**24,ab=2,ga,mr,pa,As,pi,Wc,Vu,ju,Am,Qu,Em,xa,$c,tf=class extends Tm{constructor(i){super(),we(this,Wc),we(this,ju),we(this,Qu),we(this,xa),we(this,ga,void 0),we(this,mr,[]),we(this,pa,void 0),we(this,As,void 0),we(this,pi,[]),In(this,ga,i),In(this,pa,i.options?.chunked??!1),In(this,As,i.options?.chunkSize??ob)}write(i){J(this,mr).push({data:i.slice(),start:this.pos}),this.pos+=i.byteLength}flush(){if(J(this,mr).length===0)return;let i=[],t=[...J(this,mr)].sort((e,n)=>e.start-n.start);i.push({start:t[0].start,size:t[0].data.byteLength});for(let e=1;e<t.length;e++){let n=i[i.length-1],s=t[e];s.start<=n.start+n.size?n.size=Math.max(n.size,s.start+s.data.byteLength-n.start):i.push({start:s.start,size:s.data.byteLength})}for(let e of i){e.data=new Uint8Array(e.size);for(let n of J(this,mr))e.start<=n.start&&n.start<e.start+e.size&&e.data.set(n.data,n.start-e.start);J(this,pa)?(Ie(this,Wc,Vu).call(this,e.data,e.start),Ie(this,xa,$c).call(this)):J(this,ga).options.onData?.(e.data,e.start)}J(this,mr).length=0}finalize(){J(this,pa)&&Ie(this,xa,$c).call(this,!0)}};ga=new WeakMap;mr=new WeakMap;pa=new WeakMap;As=new WeakMap;pi=new WeakMap;Wc=new WeakSet;Vu=function(i,t){let e=J(this,pi).findIndex(a=>a.start<=t&&t<a.start+J(this,As));e===-1&&(e=Ie(this,Qu,Em).call(this,t));let n=J(this,pi)[e],s=t-n.start,r=i.subarray(0,Math.min(J(this,As)-s,i.byteLength));n.data.set(r,s);let o={start:s,end:s+r.byteLength};if(Ie(this,ju,Am).call(this,n,o),n.written[0].start===0&&n.written[0].end===J(this,As)&&(n.shouldFlush=!0),J(this,pi).length>ab){for(let a=0;a<J(this,pi).length-1;a++)J(this,pi)[a].shouldFlush=!0;Ie(this,xa,$c).call(this)}r.byteLength<i.byteLength&&Ie(this,Wc,Vu).call(this,i.subarray(r.byteLength),t+r.byteLength)};ju=new WeakSet;Am=function(i,t){let e=0,n=i.written.length-1,s=-1;for(;e<=n;){let r=Math.floor(e+(n-e+1)/2);i.written[r].start<=t.start?(e=r+1,s=r):n=r-1}for(i.written.splice(s+1,0,t),(s===-1||i.written[s].end<t.start)&&s++;s<i.written.length-1&&i.written[s].end>=i.written[s+1].start;)i.written[s].end=Math.max(i.written[s].end,i.written[s+1].end),i.written.splice(s+1,1)};Qu=new WeakSet;Em=function(i){let e={start:Math.floor(i/J(this,As))*J(this,As),data:new Uint8Array(J(this,As)),written:[],shouldFlush:!1};return J(this,pi).push(e),J(this,pi).sort((n,s)=>n.start-s.start),J(this,pi).indexOf(e)};xa=new WeakSet;$c=function(i=!1){for(let t=0;t<J(this,pi).length;t++){let e=J(this,pi)[t];if(!(!e.shouldFlush&&!i)){for(let n of e.written)J(this,ga).options.onData?.(e.data.subarray(n.start,n.end),e.start+n.start);J(this,pi).splice(t--,1)}}};var lb=class extends tf{constructor(i){super(new Sm({onData:(t,e)=>i.stream.write({type:"write",data:t,position:e}),chunked:!0,chunkSize:i.options?.chunkSize}))}},Gu=1e3,cb=["avc","hevc","vp9","av1"],hb=["aac","opus"],ub=2082844800,fb=["strict","offset","cross-track-offset"],te,he,Xc,di,Dn,Rn,uo,fo,ef,gr,xr,_a,Hu,Cm,Wu,Rm,nf,Im,$u,Pm,sf,Lm,Vc,Xu,as,Ts,rf,Dm,va,qc,Yc,of,mo,ba,Gc,qu,Nm=class{constructor(i){if(we(this,Hu),we(this,Wu),we(this,nf),we(this,$u),we(this,sf),we(this,Vc),we(this,as),we(this,rf),we(this,va),we(this,Yc),we(this,mo),we(this,Gc),we(this,te,void 0),we(this,he,void 0),we(this,Xc,void 0),we(this,di,void 0),we(this,Dn,null),we(this,Rn,null),we(this,uo,Math.floor(Date.now()/1e3)+ub),we(this,fo,[]),we(this,ef,1),we(this,gr,[]),we(this,xr,[]),we(this,_a,!1),Ie(this,Hu,Cm).call(this,i),i.video=ma(i.video),i.audio=ma(i.audio),i.fastStart=ma(i.fastStart),this.target=i.target,In(this,te,{firstTimestampBehavior:"strict",...i}),i.target instanceof Ku)In(this,he,new rb(i.target));else if(i.target instanceof Sm)In(this,he,new tf(i.target));else if(i.target instanceof sb)In(this,he,new lb(i.target));else throw new Error(`Invalid target: ${i.target}`);Ie(this,$u,Pm).call(this),Ie(this,Wu,Rm).call(this)}addVideoChunk(i,t,e,n){if(!(i instanceof EncodedVideoChunk))throw new TypeError("addVideoChunk's first argument (sample) must be of type EncodedVideoChunk.");if(t&&typeof t!="object")throw new TypeError("addVideoChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addVideoChunk's third argument (timestamp), when provided, must be a non-negative real number.");if(n!==void 0&&!Number.isFinite(n))throw new TypeError("addVideoChunk's fourth argument (compositionTimeOffset), when provided, must be a real number.");let s=new Uint8Array(i.byteLength);i.copyTo(s),this.addVideoChunkRaw(s,i.type,e??i.timestamp,i.duration,t,n)}addVideoChunkRaw(i,t,e,n,s,r){if(!(i instanceof Uint8Array))throw new TypeError("addVideoChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addVideoChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addVideoChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(n)||n<0)throw new TypeError("addVideoChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addVideoChunkRaw's fifth argument (meta), when provided, must be an object.");if(r!==void 0&&!Number.isFinite(r))throw new TypeError("addVideoChunkRaw's sixth argument (compositionTimeOffset), when provided, must be a real number.");if(Ie(this,Gc,qu).call(this),!J(this,te).video)throw new Error("No video track declared.");if(typeof J(this,te).fastStart=="object"&&J(this,Dn).samples.length===J(this,te).fastStart.expectedVideoChunks)throw new Error(`Cannot add more video chunks than specified in 'fastStart' (${J(this,te).fastStart.expectedVideoChunks}).`);let o=Ie(this,Vc,Xu).call(this,J(this,Dn),i,t,e,n,s,r);if(J(this,te).fastStart==="fragmented"&&J(this,Rn)){for(;J(this,xr).length>0&&J(this,xr)[0].decodeTimestamp<=o.decodeTimestamp;){let a=J(this,xr).shift();Ie(this,as,Ts).call(this,J(this,Rn),a)}o.decodeTimestamp<=J(this,Rn).lastDecodeTimestamp?Ie(this,as,Ts).call(this,J(this,Dn),o):J(this,gr).push(o)}else Ie(this,as,Ts).call(this,J(this,Dn),o)}addAudioChunk(i,t,e){if(!(i instanceof EncodedAudioChunk))throw new TypeError("addAudioChunk's first argument (sample) must be of type EncodedAudioChunk.");if(t&&typeof t!="object")throw new TypeError("addAudioChunk's second argument (meta), when provided, must be an object.");if(e!==void 0&&(!Number.isFinite(e)||e<0))throw new TypeError("addAudioChunk's third argument (timestamp), when provided, must be a non-negative real number.");let n=new Uint8Array(i.byteLength);i.copyTo(n),this.addAudioChunkRaw(n,i.type,e??i.timestamp,i.duration,t)}addAudioChunkRaw(i,t,e,n,s){if(!(i instanceof Uint8Array))throw new TypeError("addAudioChunkRaw's first argument (data) must be an instance of Uint8Array.");if(t!=="key"&&t!=="delta")throw new TypeError("addAudioChunkRaw's second argument (type) must be either 'key' or 'delta'.");if(!Number.isFinite(e)||e<0)throw new TypeError("addAudioChunkRaw's third argument (timestamp) must be a non-negative real number.");if(!Number.isFinite(n)||n<0)throw new TypeError("addAudioChunkRaw's fourth argument (duration) must be a non-negative real number.");if(s&&typeof s!="object")throw new TypeError("addAudioChunkRaw's fifth argument (meta), when provided, must be an object.");if(Ie(this,Gc,qu).call(this),!J(this,te).audio)throw new Error("No audio track declared.");if(typeof J(this,te).fastStart=="object"&&J(this,Rn).samples.length===J(this,te).fastStart.expectedAudioChunks)throw new Error(`Cannot add more audio chunks than specified in 'fastStart' (${J(this,te).fastStart.expectedAudioChunks}).`);let r=Ie(this,Vc,Xu).call(this,J(this,Rn),i,t,e,n,s);if(J(this,te).fastStart==="fragmented"&&J(this,Dn)){for(;J(this,gr).length>0&&J(this,gr)[0].decodeTimestamp<=r.decodeTimestamp;){let o=J(this,gr).shift();Ie(this,as,Ts).call(this,J(this,Dn),o)}r.decodeTimestamp<=J(this,Dn).lastDecodeTimestamp?Ie(this,as,Ts).call(this,J(this,Rn),r):J(this,xr).push(r)}else Ie(this,as,Ts).call(this,J(this,Rn),r)}finalize(){if(J(this,_a))throw new Error("Cannot finalize a muxer more than once.");if(J(this,te).fastStart==="fragmented"){for(let t of J(this,gr))Ie(this,as,Ts).call(this,J(this,Dn),t);for(let t of J(this,xr))Ie(this,as,Ts).call(this,J(this,Rn),t);Ie(this,Yc,of).call(this,!1)}else J(this,Dn)&&Ie(this,va,qc).call(this,J(this,Dn)),J(this,Rn)&&Ie(this,va,qc).call(this,J(this,Rn));let i=[J(this,Dn),J(this,Rn)].filter(Boolean);if(J(this,te).fastStart==="in-memory"){let t;for(let n=0;n<2;n++){let s=kc(i,J(this,uo)),r=J(this,he).measureBox(s);t=J(this,he).measureBox(J(this,di));let o=J(this,he).pos+r+t;for(let a of J(this,fo)){a.offset=o;for(let{data:l}of a.samples)o+=l.byteLength,t+=l.byteLength}if(o<2**32)break;t>=2**32&&(J(this,di).largeSize=!0)}let e=kc(i,J(this,uo));J(this,he).writeBox(e),J(this,di).size=t,J(this,he).writeBox(J(this,di));for(let n of J(this,fo))for(let s of n.samples)J(this,he).write(s.data),s.data=null}else if(J(this,te).fastStart==="fragmented"){let t=J(this,he).pos,e=Ky(i);J(this,he).writeBox(e);let n=J(this,he).pos-t;J(this,he).seek(J(this,he).pos-4),J(this,he).writeU32(n)}else{let t=J(this,he).offsets.get(J(this,di)),e=J(this,he).pos-t;J(this,di).size=e,J(this,di).largeSize=e>=2**32,J(this,he).patchBox(J(this,di));let n=kc(i,J(this,uo));if(typeof J(this,te).fastStart=="object"){J(this,he).seek(J(this,Xc)),J(this,he).writeBox(n);let s=t-J(this,he).pos;J(this,he).writeBox(uy(s))}else J(this,he).writeBox(n)}Ie(this,mo,ba).call(this),J(this,he).finalize(),In(this,_a,!0)}};te=new WeakMap;he=new WeakMap;Xc=new WeakMap;di=new WeakMap;Dn=new WeakMap;Rn=new WeakMap;uo=new WeakMap;fo=new WeakMap;ef=new WeakMap;gr=new WeakMap;xr=new WeakMap;_a=new WeakMap;Hu=new WeakSet;Cm=function(i){if(typeof i!="object")throw new TypeError("The muxer requires an options object to be passed to its constructor.");if(!(i.target instanceof Zc))throw new TypeError("The target must be provided and an instance of Target.");if(i.video){if(!cb.includes(i.video.codec))throw new TypeError(`Unsupported video codec: ${i.video.codec}`);if(!Number.isInteger(i.video.width)||i.video.width<=0)throw new TypeError(`Invalid video width: ${i.video.width}. Must be a positive integer.`);if(!Number.isInteger(i.video.height)||i.video.height<=0)throw new TypeError(`Invalid video height: ${i.video.height}. Must be a positive integer.`);let t=i.video.rotation;if(typeof t=="number"&&![0,90,180,270].includes(t))throw new TypeError(`Invalid video rotation: ${t}. Has to be 0, 90, 180 or 270.`);if(Array.isArray(t)&&(t.length!==9||t.some(e=>typeof e!="number")))throw new TypeError(`Invalid video transformation matrix: ${t.join()}`);if(i.video.frameRate!==void 0&&(!Number.isInteger(i.video.frameRate)||i.video.frameRate<=0))throw new TypeError(`Invalid video frame rate: ${i.video.frameRate}. Must be a positive integer.`)}if(i.audio){if(!hb.includes(i.audio.codec))throw new TypeError(`Unsupported audio codec: ${i.audio.codec}`);if(!Number.isInteger(i.audio.numberOfChannels)||i.audio.numberOfChannels<=0)throw new TypeError(`Invalid number of audio channels: ${i.audio.numberOfChannels}. Must be a positive integer.`);if(!Number.isInteger(i.audio.sampleRate)||i.audio.sampleRate<=0)throw new TypeError(`Invalid audio sample rate: ${i.audio.sampleRate}. Must be a positive integer.`)}if(i.firstTimestampBehavior&&!fb.includes(i.firstTimestampBehavior))throw new TypeError(`Invalid first timestamp behavior: ${i.firstTimestampBehavior}`);if(typeof i.fastStart=="object"){if(i.video){if(i.fastStart.expectedVideoChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedVideoChunks'.");if(!Number.isInteger(i.fastStart.expectedVideoChunks)||i.fastStart.expectedVideoChunks<0)throw new TypeError("'expectedVideoChunks' must be a non-negative integer.")}if(i.audio){if(i.fastStart.expectedAudioChunks===void 0)throw new TypeError("'fastStart' is an object but is missing property 'expectedAudioChunks'.");if(!Number.isInteger(i.fastStart.expectedAudioChunks)||i.fastStart.expectedAudioChunks<0)throw new TypeError("'expectedAudioChunks' must be a non-negative integer.")}}else if(![!1,"in-memory","fragmented"].includes(i.fastStart))throw new TypeError("'fastStart' option must be false, 'in-memory', 'fragmented' or an object.");if(i.minFragmentDuration!==void 0&&(!Number.isFinite(i.minFragmentDuration)||i.minFragmentDuration<0))throw new TypeError("'minFragmentDuration' must be a non-negative number.")};Wu=new WeakSet;Rm=function(){if(J(this,he).writeBox(hy({holdsAvc:J(this,te).video?.codec==="avc",fragmented:J(this,te).fastStart==="fragmented"})),In(this,Xc,J(this,he).pos),J(this,te).fastStart==="in-memory")In(this,di,Bu(!1));else if(J(this,te).fastStart!=="fragmented"){if(typeof J(this,te).fastStart=="object"){let i=Ie(this,nf,Im).call(this);J(this,he).seek(J(this,he).pos+i)}In(this,di,Bu(!0)),J(this,he).writeBox(J(this,di))}Ie(this,mo,ba).call(this)};nf=new WeakSet;Im=function(){if(typeof J(this,te).fastStart!="object")return;let i=0,t=[J(this,te).fastStart.expectedVideoChunks,J(this,te).fastStart.expectedAudioChunks];for(let e of t)e&&(i+=8*Math.ceil(2/3*e),i+=4*e,i+=12*Math.ceil(2/3*e),i+=4*e,i+=8*e);return i+=4096,i};$u=new WeakSet;Pm=function(){if(J(this,te).video&&In(this,Dn,{id:1,info:{type:"video",codec:J(this,te).video.codec,width:J(this,te).video.width,height:J(this,te).video.height,rotation:J(this,te).video.rotation??0,decoderConfig:null},timescale:J(this,te).video.frameRate??57600,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),J(this,te).audio&&(In(this,Rn,{id:J(this,te).video?2:1,info:{type:"audio",codec:J(this,te).audio.codec,numberOfChannels:J(this,te).audio.numberOfChannels,sampleRate:J(this,te).audio.sampleRate,decoderConfig:null},timescale:J(this,te).audio.sampleRate,samples:[],finalizedChunks:[],currentChunk:null,firstDecodeTimestamp:void 0,lastDecodeTimestamp:-1,timeToSampleTable:[],compositionTimeOffsetTable:[],lastTimescaleUnits:null,lastSample:null,compactlyCodedChunkTable:[]}),J(this,te).audio.codec==="aac")){let i=Ie(this,sf,Lm).call(this,2,J(this,te).audio.sampleRate,J(this,te).audio.numberOfChannels);J(this,Rn).info.decoderConfig={codec:J(this,te).audio.codec,description:i,numberOfChannels:J(this,te).audio.numberOfChannels,sampleRate:J(this,te).audio.sampleRate}}};sf=new WeakSet;Lm=function(i,t,e){let s=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350].indexOf(t),r=e,o="";o+=i.toString(2).padStart(5,"0"),o+=s.toString(2).padStart(4,"0"),s===15&&(o+=t.toString(2).padStart(24,"0")),o+=r.toString(2).padStart(4,"0");let a=Math.ceil(o.length/8)*8;o=o.padEnd(a,"0");let l=new Uint8Array(o.length/8);for(let h=0;h<o.length;h+=8)l[h/8]=parseInt(o.slice(h,h+8),2);return l};Vc=new WeakSet;Xu=function(i,t,e,n,s,r,o){let a=n/1e6,l=(n-(o??0))/1e6,h=s/1e6,c=Ie(this,rf,Dm).call(this,a,l,i);return a=c.presentationTimestamp,l=c.decodeTimestamp,r?.decoderConfig&&(i.info.decoderConfig===null?i.info.decoderConfig=r.decoderConfig:Object.assign(i.info.decoderConfig,r.decoderConfig)),{presentationTimestamp:a,decodeTimestamp:l,duration:h,data:t,size:t.byteLength,type:e,timescaleUnitsToNextSample:cs(h,i.timescale)}};as=new WeakSet;Ts=function(i,t){J(this,te).fastStart!=="fragmented"&&i.samples.push(t);let e=cs(t.presentationTimestamp-t.decodeTimestamp,i.timescale);if(i.lastTimescaleUnits!==null){let s=cs(t.decodeTimestamp,i.timescale,!1),r=Math.round(s-i.lastTimescaleUnits);if(i.lastTimescaleUnits+=r,i.lastSample.timescaleUnitsToNextSample=r,J(this,te).fastStart!=="fragmented"){let o=Hc(i.timeToSampleTable);o.sampleCount===1?(o.sampleDelta=r,o.sampleCount++):o.sampleDelta===r?o.sampleCount++:(o.sampleCount--,i.timeToSampleTable.push({sampleCount:2,sampleDelta:r}));let a=Hc(i.compositionTimeOffsetTable);a.sampleCompositionTimeOffset===e?a.sampleCount++:i.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e})}}else i.lastTimescaleUnits=0,J(this,te).fastStart!=="fragmented"&&(i.timeToSampleTable.push({sampleCount:1,sampleDelta:cs(t.duration,i.timescale)}),i.compositionTimeOffsetTable.push({sampleCount:1,sampleCompositionTimeOffset:e}));i.lastSample=t;let n=!1;if(!i.currentChunk)n=!0;else{let s=t.presentationTimestamp-i.currentChunk.startTimestamp;if(J(this,te).fastStart==="fragmented"){let r=J(this,Dn)??J(this,Rn),o=J(this,te).minFragmentDuration??1;i===r&&t.type==="key"&&s>=o&&(n=!0,Ie(this,Yc,of).call(this))}else n=s>=.5}n&&(i.currentChunk&&Ie(this,va,qc).call(this,i),i.currentChunk={startTimestamp:t.presentationTimestamp,samples:[]}),i.currentChunk.samples.push(t)};rf=new WeakSet;Dm=function(i,t,e){let n=J(this,te).firstTimestampBehavior==="strict",s=e.lastDecodeTimestamp===-1;if(n&&s&&t!==0)throw new Error(`The first chunk for your media track must have a timestamp of 0 (received DTS=${t}).Non-zero first timestamps are often caused by directly piping frames or audio data from a MediaStreamTrack into the encoder. Their timestamps are typically relative to the age of thedocument, which is probably what you want.

If you want to offset all timestamps of a track such that the first one is zero, set firstTimestampBehavior: 'offset' in the options.
`);if(J(this,te).firstTimestampBehavior==="offset"||J(this,te).firstTimestampBehavior==="cross-track-offset"){e.firstDecodeTimestamp===void 0&&(e.firstDecodeTimestamp=t);let o;J(this,te).firstTimestampBehavior==="offset"?o=e.firstDecodeTimestamp:o=Math.min(J(this,Dn)?.firstDecodeTimestamp??1/0,J(this,Rn)?.firstDecodeTimestamp??1/0),t-=o,i-=o}if(t<e.lastDecodeTimestamp)throw new Error(`Timestamps must be monotonically increasing (DTS went from ${e.lastDecodeTimestamp*1e6} to ${t*1e6}).`);return e.lastDecodeTimestamp=t,{presentationTimestamp:i,decodeTimestamp:t}};va=new WeakSet;qc=function(i){if(J(this,te).fastStart==="fragmented")throw new Error("Can't finalize individual chunks if 'fastStart' is set to 'fragmented'.");if(i.currentChunk){if(i.finalizedChunks.push(i.currentChunk),J(this,fo).push(i.currentChunk),(i.compactlyCodedChunkTable.length===0||Hc(i.compactlyCodedChunkTable).samplesPerChunk!==i.currentChunk.samples.length)&&i.compactlyCodedChunkTable.push({firstChunk:i.finalizedChunks.length,samplesPerChunk:i.currentChunk.samples.length}),J(this,te).fastStart==="in-memory"){i.currentChunk.offset=0;return}i.currentChunk.offset=J(this,he).pos;for(let t of i.currentChunk.samples)J(this,he).write(t.data),t.data=null;Ie(this,mo,ba).call(this)}};Yc=new WeakSet;of=function(i=!0){if(J(this,te).fastStart!=="fragmented")throw new Error("Can't finalize a fragment unless 'fastStart' is set to 'fragmented'.");let t=[J(this,Dn),J(this,Rn)].filter(a=>a&&a.currentChunk);if(t.length===0)return;let e=ay(this,ef)._++;if(e===1){let a=kc(t,J(this,uo),!0);J(this,he).writeBox(a)}let n=J(this,he).pos,s=_m(e,t);J(this,he).writeBox(s);{let a=Bu(!1),l=0;for(let c of t)for(let f of c.currentChunk.samples)l+=f.size;let h=J(this,he).measureBox(a)+l;h>=2**32&&(a.largeSize=!0,h=J(this,he).measureBox(a)+l),a.size=h,J(this,he).writeBox(a)}for(let a of t){a.currentChunk.offset=J(this,he).pos,a.currentChunk.moofOffset=n;for(let l of a.currentChunk.samples)J(this,he).write(l.data),l.data=null}let r=J(this,he).pos;J(this,he).seek(J(this,he).offsets.get(s));let o=_m(e,t);J(this,he).writeBox(o),J(this,he).seek(r);for(let a of t)a.finalizedChunks.push(a.currentChunk),J(this,fo).push(a.currentChunk),a.currentChunk=null;i&&Ie(this,mo,ba).call(this)};mo=new WeakSet;ba=function(){J(this,he)instanceof tf&&J(this,he).flush()};Gc=new WeakSet;qu=function(){if(J(this,_a))throw new Error("Cannot add new video or audio chunks after the file has been finalized.")};var Ys=+window.__t3fps||30,db=i=>i*i*(3-2*i),Qe=(i,t,e)=>i+(t-i)*e,Um=()=>new Promise(i=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),i()},t.port2.postMessage(0)});async function Fm(i,t){if(!window.VideoEncoder||!window.VideoFrame)return null;for(let e of["avc1.640028","avc1.4d0028","avc1.42e028","avc1.42001f"]){let n={codec:e,width:i,height:t,bitrate:i*t*4.6,framerate:Ys,avc:{format:"avc"}};try{if((await VideoEncoder.isConfigSupported(n)).supported)return n}catch{}}return null}function pb(i,t){let{T:e,s:n,d:s,dec:r,num:o,bn:a,money:l,ar:h,nm:c,steps:f,rooms:u,balcony:d,END:g}=i,m=y=>f.includes(y),p=[],x=o(n.size)+e(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft"),b=n.rooms.filter(y=>/bed|master/.test(y.t)).length,w=s.cost?.land||s.cost?.share;p.push([4.6,y=>({step:"done",a:Qe(-16,14,y),p:Qe(9,5,y),r:Qe(1.12,.98,y),hour:9.5}),c,[h,e(`\u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${a(n.floors)} \u09A4\u09B2\u09BE`,`Ground + ${n.floors} floors`)].filter(Boolean).join(", "),1]),p.push([3.6,y=>({step:"land",a:Qe(-12,16,y),p:Qe(44,34,y),r:Qe(1.12,.95,y)}),e("\u09AF\u09C7 \u099C\u09AE\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7","The land"),r(n.katha)+e(" \u0995\u09BE\u09A0\u09BE"," katha")+(s.road?e(`, \u09B8\u09BE\u09AE\u09A8\u09C7 ${r(+s.road)} \u09AB\u09C1\u099F \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`, ${s.road} ft road in front`):"")]),p.push([6.4,y=>({step:"rise",a:Qe(-10,46,y),p:Qe(20,10,y),r:Qe(1.08,1,y),day:g*Math.min(1,y*1.06)}),e("\u09A7\u09BE\u09AA\u09C7 \u09A7\u09BE\u09AA\u09C7 \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u0989\u09A0\u09AC\u09C7","How it goes up"),""]),p.push([3.8,y=>({step:"flat",a:Qe(-14,22,y),p:Qe(58,44,y),r:Qe(1.1,.96,y)*(t?1.3:1)}),e(`\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC ${a(n.units)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`${n.units} flats on each floor`),x+e(`, ${a(b)} \u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0`,`, ${b} bedrooms`)]);let v={living:e("\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0","Living room"),master:e("\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u09AC\u09C7\u09A1","Master bedroom"),dining:e("\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0","Dining"),kitchen:e("\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0","Kitchen")};return u.slice(0,2).forEach((y,M)=>p.push([4.2,_=>({step:"walk",room:y,yaw:Qe(M%2?26:-30,M%2?-26:26,_),pitch:-7,go:Qe(0,.35,_)}),v[n.rooms[y].t],""])),n.style?p.push([3.8,y=>({step:"done",a:Qe(-12,14,y),p:Qe(2,3.5,y),r:Qe(.36,.44,y),Y:3.7,hour:17.9}),e("\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6\u09AA\u09A5 \u0993 \u09B2\u09AC\u09BF","Entrance and lobby"),""]):d&&p.push([2.6,y=>({step:"walk",room:d,yaw:Qe(-30,26,y),pitch:-9}),e("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE \u09A5\u09C7\u0995\u09C7","From the balcony"),""]),p.push([3.6,y=>({step:"roof",a:Qe(-22,20,y),p:Qe(46,32,y),r:Qe(1.1,.92,y)}),e("\u099B\u09BE\u09A6","The roof"),e("\u09B8\u09AC\u09BE\u09B0 \u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Shared by every owner")]),p.push([6.2,y=>({step:"done",a:Qe(26,-8,y),p:Qe(3,6,y),r:Qe(.94,1.1,y),hour:Qe(15.5,19.4,Math.min(1,y*1.25))}),c,[w&&(s.cost.con?e("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 ","Land share "):e("\u098F\u0995\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","One flat "))+l(w),i.phone&&e("\u0995\u09B2 \u0995\u09B0\u09C1\u09A8 ","Call ")+a(i.phone)].filter(Boolean).join("  "),2]),p}function Om(i){let{el:t,T:e,wrap:n,cv:s,sf:r}=i,o=(...h)=>{let c=t("dialog",{c:"t3x vd"},...h);return c.addEventListener("close",()=>c.remove()),n.append(c),c.showModal(),c},a=e("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close");if(r||!window.VideoEncoder){let h=o(t("h3",{},e("\u098F\u0996\u09BE\u09A8\u09C7 \u09AD\u09BF\u09A1\u09BF\u0993 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB \u09AF\u09BE\u099A\u09CD\u099B\u09C7 \u09A8\u09BE","Video is not available here")),t("p",{},e("Chrome-\u098F\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09B8\u0982\u09B8\u09CD\u0995\u09B0\u09A3\u09C7, \u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0 \u09AC\u09BE \u09AD\u09BE\u09B2\u09CB \u09AB\u09CB\u09A8 \u09A5\u09C7\u0995\u09C7 \u0996\u09C1\u09B2\u09C7 \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09AA\u09C1\u09A8\u0964","Open this page in an up-to-date Chrome on a computer or a newer phone.")),t("div",{c:"row"},t("button",{type:"button",c:"t3a p",onclick:()=>h.close()},a)));return}let l=o(t("h3",{},e("\u09AD\u09BF\u09A1\u09BF\u0993 \u09AC\u09BE\u09A8\u09BE\u09A8","Make a video")),t("p",{},e("\u099C\u09AE\u09BF \u09A5\u09C7\u0995\u09C7 \u099B\u09BE\u09A6, \u0998\u09B0\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0 \u0986\u09B0 \u09B0\u09BE\u09A4\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AA\u09CD\u09B0\u09BE\u09AF\u09BC \u09EA\u09E6 \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1\u09C7\u09B0 \u09AD\u09BF\u09A1\u09BF\u0993\u0964","About 40 seconds: the land, the build, the rooms, the roof and the evening.")),t("div",{c:"ch"},t("button",{type:"button",onclick:()=>{l.close(),af(i,1)}},t("i",{style:"width:44px;height:78px"}),t("span",{},e("\u0996\u09BE\u09A1\u09BC\u09BE","Portrait")),t("small",{},e("\u09B0\u09BF\u09B2\u09B8, \u09B8\u09CD\u099F\u09CD\u09AF\u09BE\u099F\u09BE\u09B8","Reels, status"))),t("button",{type:"button",onclick:()=>{l.close(),af(i,0)}},t("i",{style:"width:104px;height:58px;margin:10px 0"}),t("span",{},e("\u0986\u09A1\u09BC\u09BE\u0986\u09A1\u09BC\u09BF","Landscape")),t("small",{},e("\u09AB\u09C7\u09B8\u09AC\u09C1\u0995, \u0987\u0989\u099F\u09BF\u0989\u09AC","Facebook, YouTube")))),t("div",{c:"row"},t("button",{type:"button",c:"t3a",onclick:()=>l.close()},e("\u09A5\u09BE\u0995","Cancel"))))}async function af(i,t){let{el:e,T:n,wrap:s,cv:r,bn:o}=i,a=pb(i,t),l=a.reduce((w,v)=>w+v[0],0),h=Math.round(l*Ys),c=!1,f=null,u=null,d=null,g=e("i"),m=e("b"),p=e("div",{c:"t3pg","aria-live":"off"},e("div",{},e("span",{},n("\u09AD\u09BF\u09A1\u09BF\u0993 \u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7, \u09AA\u09BE\u09A4\u09BE \u0996\u09CB\u09B2\u09BE \u09B0\u09BE\u0996\u09C1\u09A8","Making the video, keep this page open")),m),e("i",{},g),e("div",{},e("span"),e("button",{type:"button",c:"t3a",onclick:()=>{c=!0}},n("\u09AC\u09BE\u09A4\u09BF\u09B2","Cancel")))),x=r.parentNode;x.append(p),s.classList.add("flm"),x.scrollIntoView({block:"nearest"});let b=()=>r.isConnected;try{d=await navigator.wakeLock?.request("screen")}catch{}try{let[w,v]=t?[720,1280]:[1280,720];i.open(w,v),await Um();let y=r.getContext("webgl2"),M=new Uint8Array(4),_=()=>y.readPixels(0,0,1,1,y.RGBA,y.UNSIGNED_BYTE,M);i.frame(a[0][1](0),6),_();let S=performance.now();i.frame(a[0][1](.5),6),_();let I=(performance.now()-S)/6,R=75e3/h,O=Math.floor(R/I),H=0;O>=22&&await Fm(w*1.5,v*1.5)&&(w*=1.5,v*=1.5,I*=2.25,O=Math.floor(R/I),i.close(),i.open(w,v),H=1),O=Math.max(1,Math.min(14,O)),O<4&&(O=I*4*h<2e5?4:1);let U=await Fm(w,v);if(!U)throw"codec";let W=new Nm({target:new Ku,video:{codec:"avc",width:w,height:v,frameRate:Ys},fastStart:"in-memory"});f=new VideoEncoder({output:(Et,xt)=>W.addVideoChunk(Et,xt),error:Et=>{u=Et}}),f.configure(U);let q=document.createElement("canvas");q.width=w,q.height=v;let k=q.getContext("2d"),D=document.createElement("canvas");D.width=w,D.height=v;let B=D.getContext("2d"),z=Math.min(w,v)/720,$=await new Promise(Et=>{let xt=new Image;xt.onload=()=>Et(xt),xt.onerror=()=>Et(null),xt.src=i.logo});await Promise.all([document.fonts.load("60px Tiro",i.nm),document.fonts.load("600 30px Anek","\u0995\u09B2 01")]).catch(()=>{});let pt=(Et,xt)=>{let Ft=Et.split(" "),ae=[""];for(let zt of Ft){let Kt=(ae[ae.length-1]+" "+zt).trim();k.measureText(Kt).width>xt&&ae[ae.length-1]?ae.push(zt):ae[ae.length-1]=Kt}return ae},bt=(Et,xt,Ft,ae,zt)=>{k.save(),k.globalAlpha=ae;let Kt=44*z,de=k.createLinearGradient(0,v*(Ft?.5:.66),0,v);de.addColorStop(0,"rgba(8,22,30,0)"),de.addColorStop(1,"rgba(8,22,30,.86)"),k.fillStyle=de,k.fillRect(0,v*.4,w,v*.6),k.textBaseline="alphabetic",k.shadowColor="rgba(0,0,0,.45)",k.shadowBlur=10*z;let qt=(Ft?62:46)*z,Se=(Ft?32:29)*z;k.font=`600 ${Se}px Anek, sans-serif`;let Ae=xt?pt(xt.replace(/  /g," "),w-Kt*2):[],Pe=v-Kt-(t?40*z:0);k.fillStyle=Ft===2?"#f4b860":"#fff";for(let Ne of[...Ae].reverse())k.fillText(Ne,Kt,Pe),Pe-=Se*1.35;k.font=`${qt}px Tiro, serif`,k.fillStyle="#fff",Ae.length&&(Pe-=Se*.2);for(let Ne of pt(Et,w-Kt*2).reverse())k.fillText(Ne,Kt,Pe),Pe-=qt*1.22;if($&&Ft){let Ne=(zt?104:84)*z;k.shadowBlur=0,k.drawImage($,Kt,Pe-Ne+qt*.2,Ne,Ne)}k.restore(),k.save(),k.font=`600 ${22*z}px Anek, sans-serif`,k.textAlign="right",k.textBaseline="top";let _e=n("\u0995\u09BE\u09B2\u09CD\u09AA\u09A8\u09BF\u0995 \u09A8\u0995\u09B6\u09BE","Artist\u2019s idea"),xe=k.measureText(_e).width,Le=(t?60:34)*z;k.fillStyle="rgba(15,37,48,.62)",k.fillRect(w-Kt-xe-12*z,Le-9*z,xe+24*z,40*z),k.fillStyle="#fff",k.fillText(_e,w-Kt,(t?60:34)*z),k.restore()},_t=0,at=0,Tt=performance.now();for(let Et=0;Et<a.length;Et++){let[xt,Ft,ae,zt,Kt]=a[Et],de=Math.round(xt*Ys);for(let qt=0;qt<de;qt++){if(c||u||!b())throw u||"quit";i.frame(Ft(Kt===2?db(qt/(de-1)):qt/(de-1)),O),k.globalAlpha=1,k.drawImage(r,0,0,w,v);let Se=qt/Ys,Ae=(de-qt)/Ys,Pe=Math.min(1,Math.max(0,(Se-.25)*2.4))*(Et===a.length-1?1:Math.min(1,Ae*3));bt(ae,zt,Kt,Pe,Et===a.length-1),Et&&Se<.5&&(k.globalAlpha=1-Se/.5,k.drawImage(D,0,0)),!Et&&Se<.5&&(k.globalAlpha=1-Se/.5,k.fillStyle="#0f2530",k.fillRect(0,0,w,v)),k.globalAlpha=1,qt===de-1&&B.drawImage(q,0,0);let _e=new VideoFrame(q,{timestamp:Math.round(_t*1e6/Ys),duration:Math.round(1e6/Ys)});if(f.encode(_e,{keyFrame:_t%60===0}),_e.close(),_t++,performance.now()-at>250){at=performance.now();let xe=_t/h,Le=(at-Tt)/_t*(h-_t)/1e3;g.style.width=xe*100+"%",m.textContent=o(Math.round(xe*100))+"%"+(_t>40?n(`, \u0986\u09B0 ${o(Math.max(1,Math.round(Le)))} \u09B8\u09C7\u0995\u09C7\u09A8\u09CD\u09A1`,`, ${Math.max(1,Math.round(Le))} s left`):"")}for(await Um();f.encodeQueueSize>6;)await new Promise(xe=>setTimeout(xe,8))}}if(await f.flush(),u)throw u;W.finalize();let At=new Blob([W.target.buffer],{type:"video/mp4"});mb(i,At)}catch(w){if(w!=="quit"){console.error(w);let v=e("dialog",{c:"t3x vd"},e("h3",{},n("\u09AD\u09BF\u09A1\u09BF\u0993 \u09AC\u09BE\u09A8\u09BE\u09A8\u09CB \u0997\u09C7\u09B2 \u09A8\u09BE","The video could not be made")),e("p",{},n("\u0985\u09A8\u09CD\u09AF \u0985\u09CD\u09AF\u09BE\u09AA \u0993 \u099F\u09CD\u09AF\u09BE\u09AC \u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C7 \u0986\u09AC\u09BE\u09B0 \u099A\u09C7\u09B7\u09CD\u099F\u09BE \u0995\u09B0\u09C1\u09A8, \u09AC\u09BE \u0995\u09AE\u09CD\u09AA\u09BF\u0989\u099F\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u0995\u09B0\u09C1\u09A8\u0964","Close other apps and tabs and try again, or use a computer.")),e("button",{type:"button",c:"t3a p",onclick:()=>v.close()},n("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close")));v.addEventListener("close",()=>v.remove()),b()&&(s.append(v),v.showModal())}}finally{try{f?.state!=="closed"&&f?.close()}catch{}d?.release?.().catch?.(()=>{}),p.remove(),s.classList.remove("flm"),b()&&i.close()}}function mb(i,t){let{el:e,T:n,wrap:s,d:r,bn:o}=i,a=URL.createObjectURL(t),l="VPD-"+((r.nameEn||"").replace(/[^\w]+/g,"-").replace(/^-|-$/g,"")||"project")+".mp4",h=new File([t],l,{type:"video/mp4"}),c=!!navigator.canShare?.({files:[h]})&&matchMedia("(pointer:coarse)").matches,f=e("dialog",{c:"t3x vd"},e("h3",{},n("\u09AD\u09BF\u09A1\u09BF\u0993 \u09A4\u09C8\u09B0\u09BF","Your video is ready")),e("video",{src:a,controls:!0,playsInline:!0,muted:!0,autoplay:!0,loop:!0}),e("div",{c:"row"},e("a",{c:"t3a p",href:a,download:l},n(`\u09A8\u09BE\u09AE\u09BE\u09A8 (${o(Math.max(1,Math.round(t.size/1e6)))} MB)`,`Download (${Math.max(1,Math.round(t.size/1e6))} MB)`)),c&&e("button",{type:"button",c:"t3a",onclick:()=>navigator.share({files:[h],title:i.nm}).catch(()=>{})},n("\u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u0995\u09B0\u09C1\u09A8","Share")),e("button",{type:"button",c:"t3a",onclick:()=>f.close()},n("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close"))),e("p",{},n("\u09AD\u09BF\u09A1\u09BF\u0993\u09A4\u09C7 \u09B6\u09AC\u09CD\u09A6 \u09A8\u09C7\u0987\u0964 \u09AB\u09C7\u09B8\u09AC\u09C1\u0995\u09C7 \u09A6\u09C7\u0993\u09AF\u09BC\u09BE\u09B0 \u09B8\u09AE\u09AF\u09BC \u0997\u09BE\u09A8 \u09AF\u09CB\u0997 \u0995\u09B0\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u09A8\u0964","The video has no sound. You can add music when you post it.")));f.addEventListener("close",()=>{f.remove(),setTimeout(()=>URL.revokeObjectURL(a),6e4)}),s.append(f),f.showModal(),window.__film=t}var km="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Pn=(i,t,e)=>Math.min(e,Math.max(t,i)),gn=Math.PI/180,Zs=matchMedia("(prefers-reduced-motion:reduce)").matches,Nt=(i,t={},...e)=>{let n=document.createElement(i);for(let s in t)t[s]!=null&&(s.startsWith("on")?n.addEventListener(s.slice(2),t[s]):s==="c"?n.className=t[s]:s in n&&s!=="list"?n[s]=t[s]:n.setAttribute(s,t[s]));return n.append(...e.flat(9).filter(s=>s!=null&&s!==!1&&s!=="")),n},gb=()=>{try{return!!document.createElement("canvas").getContext("2d")}catch{return!1}},xb=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},_b=i=>{if(xb())try{return new Ec(i)}catch{}return new Fc};function vb(i,t,e={}){let n=e.lang==="en",s=(C,L)=>n?L:C,r=C=>n?String(C):String(C).replace(/\d/g,L=>km[L]),o=C=>r(Math.round(C).toLocaleString("en-IN")),a=C=>r(Math.round(C*100)/100),l=C=>s(o(C)+" \u099F\u09BE\u0995\u09BE","Tk "+o(C)),h=C=>C>=1e7?s(a(C/1e7)+" \u0995\u09CB\u099F\u09BF \u099F\u09BE\u0995\u09BE","Tk "+a(C/1e7)+" crore"):C>=1e5?s(a(C/1e5)+" \u09B2\u09BE\u0996 \u099F\u09BE\u0995\u09BE","Tk "+a(C/1e5)+" lakh"):l(C);document.getElementById("t3css")||document.head.append(Nt("style",{id:"t3css",textContent:Fu}));let c=oo(t),f=s(t.nameBn,t.nameEn||t.nameBn)||s("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),u=s(t.areaBn,t.areaEn||t.areaBn)||"",d=Kp[c.style],[,g,m]=d?[0,d[0],d[1]]:dr.col[t.col]||dr.col.white,p=Zp(g,d?m:t.col==="white"||!t.col?"#8b847b":m,tn(c,1),c.fh,c.style);Object.defineProperty(p,"lite",{value:innerWidth<820,enumerable:!1});let x=innerWidth<820,b=_b({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),w=!!b.soft,v=b.domElement;b.setPixelRatio(Math.min(devicePixelRatio||1,x?1.75:1.5)),b.shadowMap.enabled=!0,b.shadowMap.type=ar,b.shadowMap.autoUpdate=!1,b.toneMapping=ta;let y=w?null:new Oc(b,x?40:64);b.info&&(b.info.autoReset=!0);let M=new sr,_=new $n(34,1,.3,400),S=new Ko("#dcebf5","#8c8468",1.1),I=new Zr("#fff",3);M.fog=new Lo("#dfe9ee",70,170),M.add(S,I,I.target),I.castShadow=!0,I.shadow.mapSize.set(x?1024:2048,x?1024:2048),I.shadow.bias=-6e-4,I.shadow.normalBias=.05,M.userData.sun=I,M.userData.hemi=S;let R=new Zr("#dcebf5",0);w||(R.castShadow=!0,R.shadow.mapSize.set(x?768:1024,x?768:1024),R.shadow.bias=-8e-4,R.shadow.normalBias=.07,M.add(R,R.target));let O=new qr(190,24,24),H=new Xe(O,new Zi({vertexColors:!0,side:Tn,fog:!1,depthWrite:!1}));O.setAttribute("color",new li(new Float32Array(O.attributes.position.count*3),3)),M.add(H);let U=new Xe(new qr(180,48,16,0,Math.PI*2,0,Math.PI/2),new Zi({map:qp(),transparent:!0,side:Tn,fog:!1,depthWrite:!1}));U.renderOrder=-1,w||M.add(U);let W=(C,L)=>{M.userData.top=C,M.userData.low=L;let X=O.attributes.position,dt=O.attributes.color,Ct=new ee,wt=new ee(C),Mt=new ee(L);for(let Wt=0;Wt<X.count;Wt++)Ct.copy(Mt).lerp(wt,Math.pow(Pn(X.getY(Wt)/150,0,1),.6)),dt.setXYZ(Wt,Ct.r,Ct.g,Ct.b);dt.needsUpdate=!0},q=w?{dispose(){}}:new eo(b),k=(...C)=>{if(w)return null;let L=Wp(...C),X=q.fromEquirectangular(L).texture;return L.dispose(),X},D=k("#5f97cf",["#b9d3e6","#f3f1ea"],"#8f8c7d"),B=k("#0b1a28",["#1d2f40","#3a4650"],"#141d22",1);for(let C of["glass","glass2","nw","nw2","pool","steel","silver","counter","solar",...d?["bronze","marbleD"]:[]])w||(p[C].envMap=D,p[C].envMapIntensity=1);let z=["glass","glass2","nw","nw2","pool","steel","silver","counter","solar"],$={},pt=(C,L)=>($[C]=L,M.add(L),L),bt=pt("b",new Sn);bt.position.z=c.bz;let _t=sm(p,c,t);for(let C in _t)pt(C,_t[C]);let at=new Zi({map:Xp(),transparent:!0,blending:Qo,depthWrite:!1,opacity:0,fog:!1});if(!w){let C=new ci(12,12);for(let[L,X]of _t.lamps){let dt=new Xe(C,at);dt.rotation.x=-Math.PI/2,dt.position.set(L,.2,X),$.front.add(dt)}}let Tt=$.front.children.filter(C=>C.material===at),At=rm(p,c,t);bt.add(At.pile,At.base);let Et=[],xt=[];for(let C=0;C<=c.floors+1;C++)Et[C]=om(p,c,C),bt.add(Et[C]);for(let C=1;C<=c.floors;C++)xt[C]=lm(p,c,t,C),bt.add(xt[C]);let Ft=cm(p,c,t);bt.add(Ft);let ae=hm(p,c,t),zt=tn(c,c.floors+1);bt.add(ae),ae.position.y=zt;let Kt=zt+3,de=um(p,zt+11);de.position.set(-c.W/2-1.6,0,-c.D/2+2),bt.add(de);let qt=Math.min(c.floors,Math.max(1,Math.ceil(c.floors/2))),Se=new Sn,Ae=c.F.map(C=>{let L=Dc(p,c,C,tn(c,qt),1.25);return Se.add(L),L});{let C=new hn(p);Lc(C,c,tn(c,qt)+.01,1.25,t.lifts,1),Se.add(C.build())}bt.add(Se);let Pe=pt("flat",new Sn),_e={...c.F[0],x:-c.fw/2,z:c.fd/2,back:!1},xe=null;if(t.walls)try{xe=fm(p,t.walls,c.size*.85*Cu*(t.pf==="1"?c.units*1.12:1),1.5),Pe.add(xe.g)}catch{xe=null}xe||Pe.add(Dc(p,c,_e,0,1.45));let Le=new Xe(new Ho(60,48),new Si({color:"#e2e6e6",roughness:1}));Le.rotation.x=-Math.PI/2,Le.position.y=-.14,Le.receiveShadow=!0,Pe.add(Le);let Ne=(C,L)=>new Zo().load(C,X=>{X.colorSpace=ln,X.anisotropy=4,L(X),We(1)},void 0,()=>{}),Ue=C=>(t.imgs||[]).filter(L=>L.k===C),en=Ue("plan")[0];if(xe&&en){let C=new Si({roughness:.7}),L=new Xe(new ci(xe.w,xe.h),C);L.rotation.x=-Math.PI/2,L.position.y=.02,L.receiveShadow=!0,Pe.add(L),Ne(en.src,X=>{let[,,dt]=(t.crop||"").split("|");if(C.map=X,t.crop){let[Ct,wt,Mt,Wt]=t.crop.split(",").map(Number);X.repeat.set(Mt,Wt),X.offset.set(Ct,1-wt-Wt)}C.needsUpdate=!0})}let T=Ue("top")[0],G=null;T&&(G=new Xe(new ci(c.pw,c.pl),new Si({roughness:1})),G.rotation.x=-Math.PI/2,G.position.y=.05,G.receiveShadow=!0,G.visible=!1,M.add(G),Ne(T.src,C=>{let L=C.image.width/C.image.height,X=c.pw/c.pl;L>X?(C.repeat.set(X/L,1),C.offset.set((1-X/L)/2,0)):(C.repeat.set(1,L/X),C.offset.set(0,(1-L/X)/2)),G.material.map=C,G.material.needsUpdate=!0}));let et=Jp(f,u,d),j=Math.min(5.6,c.pw*.5),V=pt("board",new Sn);{let C=new hn(p);for(let X of[-1,1])C.box("wood",X*j*.42,0,0,.16,1.9,.16);V.add(C.build());let L=new Xe(new ci(j,j*.3516),et.m);L.position.set(0,1.5+j*.176,.1),V.add(L),V.position.set(-c.pw/2+j/2+.7,0,c.pl/2-1)}let ht=new Xe(new ci(4.6,1.617),et.m);ht.position.set(0,c.gh+.28,c.D/2+1.56),ht.scale.setScalar(.86),Ft.add(ht),document.fonts?.load?.("80px Tiro",f).then(()=>document.fonts.load("600 40px Anek",u)).then(()=>{et.draw(),We(1)}).catch(()=>{});let ct=Object.fromEntries((t.flats||[]).map(C=>[C.floor+"|"+String(C.unit).toUpperCase(),C])),ut=[];for(let C=1;C<=c.floors;C++)for(let L of c.F)ut.push({k:C,f:L,r:ct[C+1+"|"+L.u],n:`${C+1}${L.u}`});let E=(t.flats||[]).length>0,A={free:"#1f9d55",hold:"#e6a02d",sold:"#8d9699",pick:"#ffd45e"},N=new Bo(new Ki(1,1,1),new Si({transparent:!0,opacity:.8,roughness:.5,depthWrite:!1}),ut.length),Q=new ye,K=new Mi;N.frustumCulled=!1,ut.forEach((C,L)=>{let X=C.f.back?1:-1;Q.compose(new st(C.f.x+c.fw/2+(C.f.R-C.f.L)*.07,tn(c,C.k)+c.fh/2-.1,C.f.z+X*c.fd/2-X*.05),K,new st(c.fw-.12+(+C.f.L+ +C.f.R)*.14,c.fh-.32,c.fd-.1+.3)),N.setMatrixAt(L,Q)}),bt.add(N);let rt=-1,ft=()=>{ut.forEach((C,L)=>N.setColorAt(L,new ee(L===rt?A.pick:E?C.r?A[C.r.status]||A.free:"#cfd6d2":"#7fb893"))),N.instanceColor.needsUpdate=!0};ft();let it=pt("cost",new Sn),nt=pt("pay",new Sn),gt=t.cost?[[s("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u0993 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF","Land share and registration"),t.cost.land,"#b98a4a"],[t.cost.terms?s("\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3","Construction"):s("\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3, \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995","Construction, estimated"),t.cost.con,"#2f7a57"],[s("VPD-\u098F\u09B0 \u09B8\u09C7\u09AC\u09BE","VPD service"),t.cost.fee,"#f4b860"]].filter(C=>C[1]>0):[],Pt=gt.reduce((C,L)=>C+L[1],0);it.position.z=c.bz;{let C=.3,L=zt-.3;for(let X of gt){let dt=L*X[1]/Pt,Ct=new Xe(new Ki(c.W,Math.max(.2,dt-.25),c.D),new Si({color:X[2],roughness:.35}));Ct.position.y=X[3]=C+dt/2,Ct.castShadow=Ct.receiveShadow=!0,it.add(Ct),C+=dt}}let F=t.pay||[],ot=[];if(F.length){let C=F.length,L=Math.min(1.5,30/C),X=Math.max(...F.map(dt=>dt.amount));F.forEach((dt,Ct)=>{let wt=Math.max(.15,dt.amount/X*13),Mt=new Xe(new Ki(L*.72,wt,1.6),new Si({color:dt.i?"#2f7a57":"#f4b860",roughness:.45}));Mt.position.set((Ct-(C-1)/2)*L,wt/2,0),Mt.castShadow=Mt.receiveShadow=!0,nt.add(Mt),ot.push([Mt.position.x,wt,dt])})}let mt=pt("dim",new Sn);{let C=new hn(p),L=c.pw/2,X=c.pl/2;C.span("sign",-L,L,.16,.2,X+.35,X+.47);for(let dt of[-L,L])C.box("sign",dt,.16,X+.41,.1,.04,.9);C.span("sign",-L-.75,-L-.63,.16,.2,-X,X);for(let dt of[-X,X])C.box("sign",-L-.69,.16,dt,.9,.04,.1);mt.add(C.build(!1))}let St={s:180,n:0,e:90,w:270,se:135,sw:225}[t.face],Lt=C=>{let L=(C-(St??180))*gn;return[-Math.sin(L),Math.cos(L)]},Dt=Lt(0);if(St!==void 0){let C=new hn(p),L=Math.atan2(Dt[0],Dt[1]),X=c.pw/2+4.2+(c.rd.r?c.rd.r+1.6:0),dt=c.pl/2-1;C.cyl("white",X,.02,dt,1.9,.06,1.9,28),C.box("red",X+Dt[0]*.55,.09,dt+Dt[1]*.55,.34,.06,1.5,L),C.box("frame",X-Dt[0]*.55,.09,dt-Dt[1]*.55,.34,.06,1.5,L),mt.add(C.build(!1)),mt.n=[X+Dt[0]*2.9,1,dt+Dt[1]*2.9]}let Qt=zp(c.floors),vt=t.w&&t.l,ne=C=>a(C)+s(" \u09AB\u09C1\u099F"," ft"),$t=/^\d{4}-/.test(t.start||"")?t.start:"",Ot=n?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]:["\u099C\u09BE\u09A8\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AB\u09C7\u09AC\u09CD\u09B0\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AE\u09BE\u09B0\u09CD\u099A","\u098F\u09AA\u09CD\u09B0\u09BF\u09B2","\u09AE\u09C7","\u099C\u09C1\u09A8","\u099C\u09C1\u09B2\u09BE\u0987","\u0986\u0997\u09B8\u09CD\u099F","\u09B8\u09C7\u09AA\u09CD\u099F\u09C7\u09AE\u09CD\u09AC\u09B0","\u0985\u0995\u09CD\u099F\u09CB\u09AC\u09B0","\u09A8\u09AD\u09C7\u09AE\u09CD\u09AC\u09B0","\u09A1\u09BF\u09B8\u09C7\u09AE\u09CD\u09AC\u09B0"],pe=C=>{if(!$t)return s(`\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 ${r(Math.round(C/30.4))} \u09AE\u09BE\u09B8`,`Month ${Math.round(C/30.4)} from start`);let L=new Date(Date.parse($t)+C*864e5);return Ot[L.getUTCMonth()]+" "+r(L.getUTCFullYear())},He=C=>String(C??"").split(`
`).filter(Boolean),Ze=c.pw/2,xn=c.pl/2,mi=E?ut.filter(C=>C.r&&(C.r.status||"free")==="free").length:0,Nn={v:e.hour||10},_n=c.rd.r?-1:1,us=$s(c,t.roof).cells,gi=(C,L)=>[s("\u09B8\u09BE\u09AE\u09A8\u09C7","Front"),s("\u09AA\u09C7\u099B\u09A8\u09C7","Back"),s("\u09AC\u09BE\u09AE\u09C7","Left"),s("\u09A1\u09BE\u09A8\u09C7","Right")][C],Bi=[[t.road&&c.rd.f,0],[c.rd.b,1],[c.rd.l,2],[c.rd.r,3]].filter(C=>C[0]).map(([C,L])=>[L,Math.round(C/Yn)]),ii=(C,L,X)=>{let dt=X.filter(wt=>wt.t===C.t).length,Ct=dt>1?" "+r(X.slice(0,L+1).filter(wt=>wt.t===C.t).length):"";return s(...ro[C.t])+Ct},re=[{id:"land",n:s("\u099C\u09AE\u09BF","Land"),h:s("\u09AF\u09C7 \u099C\u09AE\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7","The land"),t:u?s(`${u} \u098F\u09B2\u09BE\u0995\u09BE\u09AF\u09BC, ${c.road&&t.road?"\u09B8\u09BE\u09AE\u09A8\u09C7 "+ne(t.road)+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u0964":"\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09B8\u09B9 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"}`,`In ${u}${t.road?", with a "+t.road+" ft road in front.":"."}`):s("\u099C\u09AE\u09BF\u09B0 \u09AE\u09BE\u09AA \u0986\u09B0 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u0964","Its size and surroundings."),day:0,fence:1,R:Math.max(c.pw,c.pl)*.78+4,y:1,a:-32*_n,p:36,facts:[[s("\u099C\u09AE\u09BF","Land"),a(c.katha)+s(" \u0995\u09BE\u09A0\u09BE"," katha")],[s("\u09AE\u09BE\u09AA","Size"),(vt?"":s("\u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 ","about "))+a(Math.round(c.w))+" \xD7 "+ne(Math.round(c.l))],...Bi.map(([C,L])=>[s(["\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0","\u09AA\u09C7\u099B\u09A8\u09C7\u09B0","\u09AC\u09BE\u09AE \u09AA\u09BE\u09B6\u09C7\u09B0","\u09A1\u09BE\u09A8 \u09AA\u09BE\u09B6\u09C7\u09B0"][C]+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE",["Front","Back","Left","Right"][C]+" road"),ne(L)]),so[t.face]&&[s("\u09AE\u09C1\u0996","Facing"),so[t.face][n?1:0]]],L:[[0,.5,xn+1,ne(Math.round(c.w))],[-Ze-1.3,.5,0,ne(Math.round(c.l))],[Ze*.1,.3,xn+1.4+c.road/2,t.road?s(`${ne(t.road)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${t.road} ft road`):s("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...Bi.filter(C=>C[0]).map(([C,L])=>[...C===1?[0,.3,-xn-1.2-c.rd.b/2]:C===2?[-Ze-1.2-c.rd.l/2,.3,-xn*.45]:[Ze+1.2+c.rd.r/2,.3,-xn*.45],s(`${ne(L)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${L} ft road`)]),mt.n&&[...mt.n,s("\u0989\u09A4\u09CD\u09A4\u09B0","North")]],pics:["land","top"]},{id:"under",n:s("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7","Foundation"),h:s("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7 \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","Below the ground"),t:s("\u09AA\u09BE\u0987\u09B2 \u09AE\u09BE\u099F\u09BF\u09B0 \u09B6\u0995\u09CD\u09A4 \u09B8\u09CD\u09A4\u09B0\u09C7 \u09AD\u09B0 \u09A6\u09C7\u09AF\u09BC, \u09A4\u09BE\u09B0 \u0993\u09AA\u09B0 \u0995\u09CD\u09AF\u09BE\u09AA \u0986\u09B0 \u09AC\u09BF\u09AE \u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8 \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7\u0964","Piles rest on firm soil. Caps and beams on top carry the whole building."),cut:1,day:345,R:15.5+c.pw*.22,y:-4.5,a:-20*_n,p:17,facts:[t.base==="1"&&[s("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),s("\u0986\u099B\u09C7","Yes")]],fine:s("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0986\u09B8\u09B2 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets the real pile depth after the soil test."),L:[[c.W*.2,At.y-7,xn+.3,s("\u09AA\u09BE\u0987\u09B2","Piles")],[-c.W*.3,At.y-.3,xn+.2,s("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps")],[Ze+4,-10.5,xn,s("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF\u09B0 \u09B8\u09CD\u09A4\u09B0","Dense sand")],[Ze+4,-3,xn,s("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay")]]},{id:"rise",n:s("\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC","Rising"),h:s("\u09AD\u09AC\u09A8 \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u0989\u09A0\u09AC\u09C7","How the building goes up"),t:s("\u099B\u09AC\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7\u09B0 \u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u09B8\u09AE\u09AF\u09BC \u098F\u0997\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A8\u0964","Drag the slider under the picture to move through time."),day:-1,R:Kt*.62+5,y:Kt*.42,a:-34*_n,p:16,time:1,fine:s("\u09B8\u09AE\u09AF\u09BC \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995, \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8 \u0993 \u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","Times are estimates. Approval and weather can change them.")},{id:"ground",n:s("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),h:t.ground==="shop"?s("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u09A6\u09CB\u0995\u09BE\u09A8","Shops on the ground floor"):s("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking on the ground floor"),t:s("\u0989\u09AA\u09B0\u09C7\u09B0 \u09A4\u09B2\u09BE\u0997\u09C1\u09B2\u09CB \u09A4\u09C1\u09B2\u09C7 \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7, \u09AF\u09BE\u09A4\u09C7 \u09AD\u09C7\u09A4\u09B0\u099F\u09BE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","The floors above are lifted so you can see inside."),up:1,gap:26,R:Math.max(c.W,c.D)*.62+3,y:1.5,a:-28*_n,p:34,facts:[[s("\u09B2\u09BF\u09AB\u099F","Lifts"),t.lifts?r(t.lifts)+s("\u099F\u09BF",""):""]],L:[[0,2.4,c.bz+c.cz+1,s("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")],[Ze-3,2.9,xn,s("\u0997\u09C7\u099F","Gate")],[-Ze+1.1,3.1,xn-1.7,s("\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8","Guard")]]},{id:"plate",n:s("\u098F\u0995 \u09A4\u09B2\u09BE","One floor"),h:s(`\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC ${r(c.units)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`${c.units} flat${c.units>1?"s":""} on each floor`),t:s("\u098F\u0995\u099F\u09BF \u09A4\u09B2\u09BE \u0995\u09C7\u099F\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB\u0964 \u09B8\u09AC \u09A4\u09B2\u09BE \u098F\u0995\u0987 \u09B0\u0995\u09AE\u0964","One floor, cut open. Every floor is the same."),plate:1,up:qt+1,gap:22,R:Math.max(c.W,c.D)*.6+2.5,y:tn(c,qt),a:-24*_n,p:50,facts:[[s("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),o(c.size)+s(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")]],L:[...c.F.map(C=>[C.x+c.fw/2,tn(c,qt)+1.6,c.bz+C.z+(C.back?1:-1)*c.fd*.5,s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+C.u,1]),[0,tn(c,qt)+1.6,c.bz+c.cz,s("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")]],fine:s("\u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u098F\u0995\u099F\u09BF \u09A7\u09BE\u09B0\u09A3\u09BE\u0964 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u0998\u09B0 \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","One possible layout. The approved plan may differ.")},{id:"flat",n:s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0","Inside a flat"),h:s(`${o(c.size)} \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`A ${o(c.size)} sq ft flat`),t:xe?s("\u09A8\u09BF\u099C\u09C7\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE \u09A5\u09C7\u0995\u09C7 \u09A4\u09CB\u09B2\u09BE \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Walls raised from our own floor plan. Turn it to see each room."):s("\u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Turn it to see each room."),studio:1,R:(xe?Math.max(xe.w,xe.h):Math.max(c.fw,c.fd))*.62+.8,y:.4,a:-26,p:48,facts:xe?[]:[[s("\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedrooms"),r(c.rooms.filter(C=>/bed|master/.test(C.t)).length)+s("\u099F\u09BF","")],[s("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),r(c.rooms.filter(C=>C.t==="bath").length)+s("\u099F\u09BF","")],[s("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),r(Math.min(c.nb,c.rooms.filter(C=>C.r===0).length))+s("\u099F\u09BF","")]],L:xe?[]:c.rooms.map((C,L,X)=>[_e.x+C.x+C.w/2,1.2,_e.z-C.y-C.h/2,ii(C,L,X)+(C.dim?` ${r(C.dim[0])}\xD7${r(C.dim[1])}`:""),{living:3,master:3,bed:2,dining:2,kitchen:2}[C.t]||0]),pics:["plan"],fine:xe?s("\u09A8\u0995\u09B6\u09BE\u09B0 \u099B\u09AC\u09BF \u09A5\u09C7\u0995\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A4\u09CB\u09B2\u09BE, \u09AE\u09BE\u09AA \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995\u0964","Raised from the plan image. Sizes are approximate."):s("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"walk",n:s("\u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside"),h:s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09C7\u0981\u099F\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Walk through the flat"),t:s("\u0998\u09B0\u09C7\u09B0 \u09A8\u09BE\u09AE\u09C7, \u099B\u09CB\u099F \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u09AC\u09BE \u09AE\u09C7\u099D\u09C7\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u09A4\u09BE\u0995\u09BE\u09A8\u0964","Tap a room name, the small plan or the floor. Drag to look around."),walk:1,R:13,y:0,a:0,p:5,fine:s("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"roof",n:s("\u099B\u09BE\u09A6","Roof"),h:us.length?s("\u099B\u09BE\u09A6\u09C7 \u09AF\u09BE \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","What is on the roof"):s("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),t:s("\u09B8\u09AC \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u0964","Shared by every owner."),R:Math.max(c.W,c.D)*.6+2,y:zt+.5,a:28*_n,p:40,facts:us.map(C=>[s(...is[C.k]),a(Math.round(C.w/Yn))+" \xD7 "+ne(Math.round(C.d/Yn))]),L:us.map(C=>[C.x,zt+1.6,c.bz+C.z,s(...is[C.k]),is[C.k][2]])},{id:"done",n:s("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Finished"),h:s("\u09B6\u09C7\u09B7 \u09B9\u09B2\u09C7 \u09AF\u09C7\u09AE\u09A8 \u09B9\u09AC\u09C7","How it will look"),t:s("\u099B\u09AC\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7\u09B0 \u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u09B8\u0995\u09BE\u09B2 \u09A5\u09C7\u0995\u09C7 \u09B0\u09BE\u09A4 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Drag the slider under the picture from morning to night."),sun:1,R:Kt*.57+4.5,y:Kt*.47,a:(d?-27:-36)*_n,p:4,facts:[[s("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),s(`\u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${r(c.floors)} \u09A4\u09B2\u09BE`,`Ground + ${c.floors}`)],[s("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats"),r(c.floors*c.units)+s("\u099F\u09BF","")],t.cost?.share&&[s("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0","Land share"),h(t.cost.land)]],feat:He(s(t.featBn,t.featEn||t.featBn)),pics:["front"],fine:St===void 0?"":s("\u09B0\u09CB\u09A6 \u0986\u09B8\u09C7 \u099C\u09AE\u09BF\u09B0 \u0986\u09B8\u09B2 \u09A6\u09BF\u0995 \u09A7\u09B0\u09C7\u0964","Sunlight follows the plot\u2019s real direction.")},{id:"share",n:s("\u0995\u09CB\u09A8 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Choose a flat"),h:E?s(`${r(mi)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u0996\u09BE\u09B2\u09BF \u0986\u099B\u09C7`,`${mi} flats available`):s("\u09A8\u09BF\u099C\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8","Choose your flat"),t:s("\u09AD\u09AC\u09A8\u09C7\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7 \u09AF\u09C7 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u099A\u09BE\u09A8 \u09A4\u09BE\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09AA\u09C7\u099B\u09A8\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u0993 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Tap a flat on the building. Turn it to see the flats at the back."),share:1,R:Kt*.6+4,y:Kt*.43,a:-30*_n,p:14},gt.length&&{id:"cost",n:s("\u09B9\u09BF\u09B8\u09BE\u09AC","Costs"),h:s("\u0986\u0997\u09C7 \u099C\u09AE\u09BF, \u09AA\u09B0\u09C7 \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3","Land first, construction later"),t:s("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0\u09C7\u09B0 \u099F\u09BE\u0995\u09BE \u0986\u0997\u09C7 \u09A6\u09BF\u09A4\u09C7 \u09B9\u09AF\u09BC\u0964 \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u099F\u09BE\u0995\u09BE \u09AA\u09B0\u09C7, \u09B6\u09B0\u09CD\u09A4 \u09B8\u09AC\u09BE\u0987 \u09AE\u09BF\u09B2\u09C7 \u09A0\u09BF\u0995 \u0995\u09B0\u09C7\u09A8\u0964","The land share is paid first. Construction comes later, on terms all owners agree together."),cost:1,R:Kt*.6+6,y:Kt*.4,a:-30*_n,p:14,facts:[...gt.map(C=>[C[0],l(C[1]),C[2]]),[s("\u09AE\u09CB\u099F","Total"),l(t.cost.share)],[s("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","Per sq ft"),l(t.cost.psf)]],L:gt.map(C=>[c.W/2+.3,C[3],c.bz+c.D/2,`${C[0]} ${r(Math.round(C[1]/Pt*100))}%`,2]),fine:s("\u098F\u0996\u09A8 \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 \u09B9\u09BF\u09B8\u09BE\u09AC\u0964 \u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u0985\u0999\u09CD\u0995 \u099A\u09C1\u0995\u09CD\u09A4\u09BF\u09A4\u09C7 \u09A5\u09BE\u0995\u09AC\u09C7\u0964","An estimate so far. The contract states the final amount.")},F.length&&{id:"pay",n:s("\u099C\u09AE\u09BF\u09B0 \u0995\u09BF\u09B8\u09CD\u09A4\u09BF","Payments"),h:s(`\u099C\u09AE\u09BF\u09B0 \u099F\u09BE\u0995\u09BE ${r(F.length)} \u09AC\u09BE\u09B0\u09C7`,`The land share in ${F.length} payments`),t:s("\u098F\u0995\u09C7\u0995\u099F\u09BF \u09B8\u09CD\u09A4\u09AE\u09CD\u09AD \u098F\u0995\u09C7\u0995\u09AC\u09BE\u09B0\u09C7\u09B0 \u099F\u09BE\u0995\u09BE, \u0989\u099A\u09CD\u099A\u09A4\u09BE \u099F\u09BE\u0995\u09BE\u09B0 \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3\u0964","Each column is one payment. Its height is the amount."),pay:1,studio:2,R:Math.max(9,Math.min(17,F.length*.55)),y:5,a:-18,p:16,facts:[...F.filter(C=>!C.i).map(C=>[s(C.bn,C.en),l(C.amount)]),...F.some(C=>C.i)?[[s(`\u0995\u09BF\u09B8\u09CD\u09A4\u09BF, ${r(F.filter(C=>C.i).length)}\u099F\u09BF`,`${F.filter(C=>C.i).length} instalments`),s("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF ","")+l(F.find(C=>C.i).amount)]]:[]],L:ot.filter(C=>!C[2].i||C[2].i===1).map(C=>[C[0],C[1]+.6,0,s(C[2].bn,C[2].en)+": "+h(C[2].amount),1])}].filter(Boolean),Un=Nt("div",{c:"t3l","aria-hidden":"true"}),Hn=Nt("div",{c:"t3z",hidden:!0}),Fn=Nt("div",{c:"t3v"},v,Un),On=Nt("h3"),Ii=Nt("p"),Je=Nt("div",{c:"t3b"}),Ln=Nt("div",{c:"t3n",role:"tablist","aria-label":s("\u09A7\u09BE\u09AA","Steps")},re.map((C,L)=>Nt("button",{type:"button",role:"tab",onclick:()=>{fn(),ri(L),x&&!_i&&Fn.scrollIntoView({block:"nearest",behavior:Zs?"auto":"smooth"})}},C.n))),kn=Nt("button",{type:"button",c:"t3a",onclick:()=>{fn(),ri(Z-1)}},s("\u0986\u0997\u09C7","Back")),Zn=Nt("button",{type:"button",c:"t3a p",onclick:()=>{fn(),ri(Z+1<re.length?Z+1:0)}}),Wn=Nt("button",{type:"button",c:"t3p",onclick:()=>Rt?fn():wf()}),Es=Nt("button",{type:"button",c:"t3d2",onclick:()=>Ef()},s("\u09AD\u09BF\u09A1\u09BF\u0993","Video")),P=Nt("button",{type:"button",c:"t3f",onclick:()=>sh()}),Y=Nt("div",{c:"t3s","aria-live":"polite"},On,Ii),lt=Nt("span",{c:"t3o"}),tt=Nt("div",{c:"t3w"+(e.compact?" cmp":"")},Fn,Hn,Nt("div",{c:"t3c"},Nt("strong",{},f,lt),Y,Je),Nt("div",{c:"t3g"},kn,Zn),Ln,Nt("div",{c:"t3t"},Wn,Es,P));i.replaceChildren(tt),v.setAttribute("role","img"),v.setAttribute("aria-label",s(`${f}-\u098F\u09B0 \u09E9\u09A1\u09BF \u099B\u09AC\u09BF, \u0986\u0999\u09C1\u09B2 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0998\u09CB\u09B0\u09BE\u09A8\u09CB \u09AF\u09BE\u09AF\u09BC`,`3D model of ${f}. Drag to turn it.`));let Z=0,It=0,Ut=0,Rt=0,kt=3,Ht=0,ie=!0,Te=!1,Yt=1,me=1,ke=Et.map(()=>[0,0]),se={a:-30,p:30,r:40,y:2,x:0,z:0},ue={...se},Fe=1,Zt=[],wn=0,be=null,We=C=>{be||(kt=Math.max(kt,C||2),!Ht&&ie&&!Te&&(Ht=requestAnimationFrame(wa)))};function ze(C){let L=re[Z],X=Iu(C,c.floors),dt=!L.share&&!L.cost&&!L.pay&&L.studio===void 0,Ct=!L.time&&!L.cut&&!L.fence,wt=!L.fence&&!L.cost&&L.studio===void 0;bt.visible=wt,At.pile.visible=!!(L.cut||X.pile>0&&X.base<1&&wt),At.pile.scale.y=Math.max(.02,L.cut?1:X.pile),At.base.visible=!!(L.cut||X.base>0&&L.time&&X.frame<1.5);let Mt=L.cut?0:Ct?c.floors+2:X.frame,Wt=L.cut?0:Ct?c.floors+1:X.skin;Et.forEach((Jt,Vt)=>{Jt.visible=Mt>Vt&&(!L.plate||Vt<=qt||Vt>qt);let qe=L.up&&Vt>=L.up?1:0;ke[Vt][1]=qe}),xt.forEach((Jt,Vt)=>{Jt.visible=Wt>Vt-.5&&!(L.plate&&Vt===qt)&&!(L.share&&E&&!1);let qe=Ct||X.win>.5;Jt.children.forEach(Ve=>{/glass|frame|rail|lamp|leaf|steel|led|bronze|iron|soffit/.test(Ve.name)&&(Ve.visible=qe)})});let jt=Ct?1:X.paint;p.wall.color.copy(Ei("#a9674a",g,jt)),p.dark.color.copy(Ei("#a9674a",d||t.col&&t.col!=="white"?m:"#8b847b",jt)),p.trim.color.copy(Ei("#b9b8b2",d?d[2]:"#f3efe6",jt)),Ft.visible=!!(Ct&&!L.plate||L.time&&X.win>.9),d&&Ft.children.forEach(Jt=>{/^(ceil|ledc)$/.test(Jt.name)&&(Jt.visible=L.id!=="ground")}),ae.visible=Ct&&!L.plate&&L.id!=="ground"||!!L.time&&X.roof>.4,de.visible=!!L.time&&C>262&&X.paint<.3,Se.visible=!!L.plate,Cs.visible=!!L.walk,L.walk&&(xt[Bt.k].visible=Et[Bt.k].visible=!1),$.far.visible=!!L.walk,N.visible=!!L.share,$.rear.visible=L.studio===void 0,$.front.visible=L.studio===void 0&&!L.cut,$.plot.visible=L.studio===void 0&&!L.cut,$.fence.visible=!!L.fence||!!L.time&&C<240,$.yard.visible=L.studio===void 0&&!L.cut&&!L.fence&&!L.cost&&(Ct||X.win>.9),$.board.visible=!!L.fence||!!L.time&&X.paint<.5,$.dim.visible=!!L.fence,G&&(G.visible=!!L.fence),G?.visible&&G.material.map&&$.fence.children.forEach(Jt=>Jt.visible=!/leaf/.test(Jt.name)),Pe.visible=L.studio!==void 0,Pe.children.forEach(Jt=>Jt.visible=L.studio===1||Jt===Le),it.visible=!!L.cost,nt.visible=!!L.pay,b.shadowMap.needsUpdate=!0}function xi(C){let L=re[Z],X=L.studio!==void 0,dt=-23.44*Math.cos((new Date().getMonth()*30.4+25)/365*2*Math.PI),Ct=23.8*gn,wt=dt*gn,Mt=(C-12)*15*gn,Wt=Math.asin(Math.sin(Ct)*Math.sin(wt)+Math.cos(Ct)*Math.cos(wt)*Math.cos(Mt)),jt=Math.atan2(-Math.sin(Mt),Math.tan(wt)*Math.cos(Ct)-Math.sin(Ct)*Math.cos(Mt))/gn,Jt;if(L.sun){let[vi,br]=Lt(jt),Ia=Math.cos(Wt);Jt=[vi*Ia,Math.max(.06,Math.sin(Wt)),br*Ia]}else Jt=L.walk?[-.5,.42,c.F[Bt.f].back?-.75:.75]:X?[-.45,.8,.5]:[-.52,.62,.58];let Vt=L.sun?Pn(Math.sin(Wt)*5+.55,0,1):1,qe=L.sun?Pn(1-Math.sin(Wt)*2.2,0,1)*Vt:0,Ve=L.walk?tn(c,Bt.k):L.y||0,Vi=L.R*1.25+6;I.position.set(Jt[0]*90,Jt[1]*90+Ve,Jt[2]*90),I.target.position.set(0,Ve,0),I.target.updateMatrixWorld(),I.color.copy(Ei("#fff6e6","#ff9b4a",qe)),I.intensity=2.7*Vt;let jn=I.shadow.camera;if(jn.left=jn.bottom=-Vi,jn.right=jn.top=Vi,jn.near=10,jn.far=190,jn.updateProjectionMatrix(),S.intensity=.8+.4*Vt,S.color.copy(Ei("#5f83a8","#dcebf5",Vt)),M.environment=Vt>.3?D:B,M.environmentIntensity=L.walk?.75:Vt>.3?.5+.3*Vt:1.6,M.userData.night=Vt<=.3,L.walk?(S.intensity=w?2.3:d?2.1:2.45,S.color.set("#fff9f0"),S.groundColor.set("#e6ddd0")):S.groundColor.set("#8c8468"),!w){I.intensity=(L.walk?5:4.7)*Vt,L.walk||(S.intensity=X?1.15:1.1-.2*Vt,M.environmentIntensity=X?.5:Vt>.3?.42:1.9);for(let vi of z)p[vi].envMap=Vt>.3?D:B,p[vi].envMapIntensity=(Vt>.3?.45+.55*Vt:1.1)*(vi==="silver"?.8:1)}ve={hemi:S.intensity,env:M.environmentIntensity,day:Vt,low:qe,R:Vi,ty:Ve,v:Jt,st:X,walk:!!L.walk};let an=Pn(1-Vt*1.5,0,1);p.glass.emissiveIntensity=(w?1.25:.85)*an,p.glass2.emissiveIntensity=(w?.16:.85)*an;for(let vi of["glass","glass2","nw","nw2"])p[vi].userData.d&&(p[vi].userData.d.value=L.walk?.5:.02+.42*Vt);if(y&&(y.out.uniforms.b.value=L.walk||X?0:an>.02?.9*an:0),p.lamp.emissiveIntensity=.4+2.4*an,p.led){p.led.emissiveIntensity=.35+3.4*an,p.cove.emissiveIntensity=1.5,p.lobw.emissiveIntensity=.08+.75*an;let vi=L.walk||X?0:an;for(let[br,Ia]of[["wall",.3],["trim",.07],["stone",.3],["soffit",.8],["marble",.14],["leaf",.035],["leaf2",.045],["bronze",.22],["dark",.22],["ceil",1.1]])p[br].emissive.set(br==="leaf"||br==="leaf2"?"#9fd06a":"#ffc98f"),p[br].emissiveIntensity=Ia*vi}p.nw2.emissiveIntensity=.9*an,p.nw.emissiveIntensity=.05*an,at.opacity=.5*an,Tt.forEach(vi=>vi.visible=an>.02),p.shop.emissiveIntensity=.35+1.2*an,U.visible=!X,U.material.opacity=.15+.75*Vt,U.material.color.copy(Ei(Ei("#4a5c70","#ffffff",Vt),"#ffc9a0",qe*.8));let Ym=X?"#d5dfe2":Ei(Ei("#0d2036","#4d8cc8",Vt),"#6b7fa3",qe*.5),Ra=X?"#e9eef0":Ei(Ei("#3a5268","#d3e4f0",Vt),"#f2bd8c",qe*.6);W(Ym,Ra),M.fog.color.copy(Ra instanceof ee?Ra:new ee(Ra)),M.fog.near=X?60:w?62:75,M.fog.far=X?120:w?150:210,b.shadowMap.needsUpdate=!0}let si=new st,Pi=new st,Ee=new st,rn=new ee,Jn=new ee,ve=null;function on(C,L,X){let{R:dt,ty:Ct,v:wt,day:Mt,low:Wt,walk:jt,st:Jt}=ve,Vt=X(C+1,5)*6.283,qe=Math.sqrt(X(C+1,7))*(jt?2.2:1.5);si.set(...wt).normalize(),Pi.set(0,1,0).cross(si).normalize(),Ee.crossVectors(si,Pi),I.position.copy(si).multiplyScalar(90).addScaledVector(Pi,Math.cos(Vt)*qe).addScaledVector(Ee,Math.sin(Vt)*qe),I.position.y+=Ct;let Ve=jt?.04+.75*(C+.5)/L:.05+.95*(C+.5)/L,Vi=C*2.39996+.4,jn=Math.sqrt(1-Ve*Ve);R.target.position.set(0,Ct,0),R.target.updateMatrixWorld(),R.position.set(Math.cos(Vi)*jn*90,Ve*90+Ct,Math.sin(Vi)*jn*90);let an=R.shadow.camera;an.right!==dt&&(an.left=an.bottom=-dt,an.right=an.top=dt,an.near=10,an.far=190,an.updateProjectionMatrix()),rn.set(M.userData.top),Jn.set(M.userData.low),R.color.copy(Jn).lerp(rn,.35*Ve).lerp(rn.set("#fff"),Jt?.5:.25),R.intensity=jt?d?4.7:5.5:Jt?2.4:2.25*(.34+.66*Mt),S.intensity=ve.hemi*(jt?.95:.3),M.environmentIntensity=ve.env*(jt?.85:.45)}let Kn=()=>{R.intensity=0,S.intensity=ve.hemi,M.environmentIntensity=ve.env,I.position.set(ve.v[0]*90,ve.v[1]*90+ve.ty,ve.v[2]*90)},Js=!1,lf=0;function cf(){if(w)return b.render(M,_);Js&&(Kn(),Js=!1,b.shadowMap.needsUpdate=!0),y.move(M,_)}function hf(C){if(w||!ve)return!1;Js=!0;let L=performance.now();y.n||(lf=L);let X=!0,dt=0,Ct=ve.walk?.55:ve.st?.7:1.3;do X=y.step(M,_,on,Ct),dt++;while(X&&(C?performance.now()-L<2500:dt<3&&performance.now()-L<9));return y.show(),!C&&y.n>2&&performance.now()-lf>y.n*260&&(y.N=Math.min(y.N,14),X=y.n<y.N),X}function uf(C){if(w||ve?.st)return;let L=Math.max(75,C+28);M.fog.near=L,M.fog.far=L+135}function Ks(){let C=re[Z],L=_.aspect,X=_.fov*gn/2,dt=Math.atan(Math.tan(X)*L);return C.R/Math.sin(Math.min(X,dt))*(L<1?.86:.9)}function Ma(){let C=re[Z].walk;_.fov=C?Pn(76/Math.sqrt(Math.min(1.5,_.aspect)),62,80):34,_.near=C?.07:.3,_.updateProjectionMatrix()}function go(){if(be)return;let C=Fn.getBoundingClientRect();if(!(C.width<2)){if(Yt=C.width,me=C.height,b.setSize(Yt,me,!1),y){let L=b.getDrawingBufferSize(new le);y.size(L.x,L.y)}_.aspect=Yt/me,Ma(),ue.r=Ks()*Fe,We(2)}}function wa(){if(Ht=0,be)return;let C=0,L=Zs?1:w?.4:.085;for(let Mt in se){let Wt=ue[Mt]-se[Mt];Math.abs(Wt)>.004?(se[Mt]+=Wt*L,C=1):se[Mt]=ue[Mt]}if(Math.abs(It-Ut)>.5){let Mt=It-Ut;Ut+=Zs?Mt:Math.sign(Mt)*Math.min(Math.abs(Mt),Math.max(w?14:3,Math.abs(Mt)*(w?.16:.07))),ze(Ut),C=1,re[Z].time&&js()}else Ut!==It&&(Ut=It,ze(Ut),C=1);let X=re[Z].gap||0;ke.forEach((Mt,Wt)=>{let jt=Mt[1]*X,Jt=jt-Mt[0];Math.abs(Jt)>.01?(Mt[0]+=Zs?Jt:Jt*(w?.4:.1),C=1,b.shadowMap.needsUpdate=!0):Mt[0]=jt,Et[Wt].position.y=Mt[0],xt[Wt]&&(xt[Wt].position.y=Mt[0])}),Ft.visible&&(ae.position.y=zt+ke[c.floors+1][0]),Rt&&!vo&&!w&&performance.now()-wn<3200&&(ue.a+=.1,C=1);let dt=se.a*gn,Ct=se.p*gn;_.position.set(se.x+Math.sin(dt)*Math.cos(Ct)*se.r,se.y+Math.sin(Ct)*se.r,se.z+Math.cos(dt)*Math.cos(Ct)*se.r),re[Z].cut||(_.position.y=Math.max(.7,_.position.y)),_.lookAt(se.x,se.y,se.z),re[Z].walk&&Wm(performance.now())&&(C=1),uf(se.r),H.position.copy(_.position),U.position.copy(_.position);let wt=C||--kt>0;if(wt||vo)cf();else if(w)cf();else{hf()&&(Ht=requestAnimationFrame(wa));return}Bm(),(wt||!w&&!vo)&&(Ht=requestAnimationFrame(wa))}let Sa=new st;function Bm(){let C=[],L=Math.abs(se.r-ue.r)<2&&Math.abs(se.a-ue.a)<25;for(let X of Zt){Sa.set(...X.p).project(_);let dt=(Sa.x+1)/2*Yt,Ct=(1-Sa.y)/2*me;X.w||=X.e.offsetWidth;let wt=X.w/2+4,Mt=!L||Sa.z>1||dt<wt||dt>Yt-wt||Ct<18||Ct>me-14||C.some(Wt=>Math.abs(Wt[0]-dt)<Wt[2]+wt&&Math.abs(Wt[1]-Ct)<30);X.e.style.opacity=Mt?0:1,Mt||C.push([dt,Ct,wt]),X.e.style.transform=`translate(${dt.toFixed(1)}px,${Ct.toFixed(1)}px) translate(-50%,-50%)`}}let js=()=>{};function ff(C){let L=(C||[]).filter(X=>X&&X[1]);return L.length?Nt("dl",{},L.map(([X,dt,Ct])=>Nt("div",{},Nt("dt",{},Ct&&Nt("i",{style:"background:"+Ct}),X),Nt("dd",{},dt)))):""}let Jc=(C,L,X,dt,Ct,wt)=>{let Mt=Nt("input",{type:"range",min:C,max:L,step:dt,value:X,"aria-label":wt,oninput:()=>{fn(),Wt(),Ct(+Mt.value)}}),Wt=()=>Mt.style.setProperty("--p",(Mt.value-C)/(L-C)*100+"%");return Wt(),Mt.set=jt=>{Mt.value=jt,Wt()},Mt},zm=()=>kt>0;function ri(C,L){wn=performance.now(),Z=Pn(C,0,re.length-1);let X=re[Z];On.textContent=X.h,Ii.textContent=X.t,[...Ln.children].forEach((wt,Mt)=>{wt.setAttribute("aria-selected",Mt===Z),wt.tabIndex=Mt===Z?0:-1}),lt.textContent=s(`\u09A7\u09BE\u09AA ${r(Z+1)}/${r(re.length)}`,`Step ${Z+1} of ${re.length}`),kn.disabled=!Z,Zn.textContent=Z+1<re.length?s("\u09AA\u09B0\u09C7: ","Next: ")+re[Z+1].n:s("\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Start again"),Un.replaceChildren(),Zt=(X.L||[]).filter(Boolean).map(wt=>{let Mt=Nt("span",{c:wt[4]?"hi":""},wt[3]);return Un.append(Mt),{p:wt.slice(0,3),e:Mt,o:wt[4]||0}}).sort((wt,Mt)=>Mt.o-wt.o);let dt=(X.pics||[]).flatMap(Ue),Ct=[ff(X.facts)];if(js=()=>{},Hn.replaceChildren(),Hn.hidden=!(X.time||X.sun||X.walk&&c.floors>1),X.time){let wt=Nt("b",{c:"t3d"}),Mt=Nt("span"),Wt=Jc(0,Qt,0,1,Jt=>{It=Jt,Ut=Jt,ze(Jt),js(),We(2)},s("\u09B8\u09AE\u09AF\u09BC","Time"));js=()=>{let Jt=Iu(Ut,c.floors);wt.textContent=n?Jt.t[1]:Jt.t[0],Mt.textContent=pe(Ut),(document.activeElement!==Wt||Rt)&&Wt.set(Ut)};let jt=Nt("button",{type:"button",c:"t3y",onclick:()=>{fn(),Ut=0,It=Qt,ze(0),js(),We(3)}},s("\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 \u099A\u09BE\u09B2\u09BE\u09A8","Play from start"));Hn.append(Nt("div",{c:"t3r"},Nt("div",{c:"t3u"},wt,Mt,jt),Wt)),Ut=0,It=(e.shot||Zs,Qt)}else if(X.sun){let wt=Nt("span"),Mt=jt=>{let Jt=Math.round(jt%1*60),Vt=Math.floor(jt);return s(`${Vt<6?"\u09B0\u09BE\u09A4":Vt<12?"\u09B8\u0995\u09BE\u09B2":Vt<15?"\u09A6\u09C1\u09AA\u09C1\u09B0":Vt<18?"\u09AC\u09BF\u0995\u09BE\u09B2":Vt<20?"\u09B8\u09A8\u09CD\u09A7\u09CD\u09AF\u09BE":"\u09B0\u09BE\u09A4"} ${r(Vt%12||12)}\u099F\u09BE${Jt?" "+r(Jt):""}`,`${Vt%12||12}${Jt?":"+String(Jt).padStart(2,"0"):""} ${Vt<12?"am":"pm"}`)},Wt=Jc(6,21,Nn.v,.5,jt=>{Nn.v=jt,wt.textContent=Mt(jt),xi(jt),We(2)},s("\u09A6\u09BF\u09A8\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC","Time of day"));wt.className="t3d",wt.textContent=Mt(Nn.v),Hn.append(Nt("div",{c:"t3r"},Nt("div",{c:"t3u"},wt),Wt)),Ct.unshift(df()),X.feat.length&&Ct.push(Nt("ul",{},X.feat.map(jt=>Nt("li",{},jt))))}else X.walk?Ct.push(Hm(),df()):X.share&&Ct.push(E?Nt("p",{c:"t3k"},[["free",s("\u0996\u09BE\u09B2\u09BF","Free")],["hold",s("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold")],["sold",s("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")]].map(([wt,Mt])=>Nt("span",{},Nt("i",{style:"background:"+A[wt]}),Mt))):"",xo);if(X.time||(Ut=It=X.day??Qt),dt.length&&Ct.push(Nt("div",{c:"t3i"},dt.map(wt=>Nt("button",{type:"button",onclick:()=>qm(wt)},Nt("img",{src:wt.src,alt:s({land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE"}[wt.k],{land:"Photo of the land",top:"Land from above",front:"Picture of the building",plan:"Floor plan"}[wt.k]),loading:"lazy"}))))),X.id==="land"&&/^-?\d{1,2}\.\d+,\s*-?\d{1,3}\.\d+$/.test(t.map||"")&&Ct.push(Nt("a",{href:"https://www.google.com/maps?q="+t.map.replace(/\s/g,""),target:"_blank",rel:"noopener"},s("\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u099F\u09BF \u09A6\u09C7\u0996\u09C1\u09A8","See the place on a map"))),X.fine&&Ct.push(Nt("p",{c:"t3e"},X.fine)),Je.replaceChildren(...Ct.filter(Boolean)),Je.scrollTop=0,Qc.hidden=!X.walk,tt.classList.toggle("wk",!!X.walk),Ma(),X.walk&&(Ct.length,jc<0&&Ea(Bt.f,Bt.k)),Fe=1,Object.assign(ue,{a:se.a+((X.a-se.a+540)%360-180),p:X.p,y:(X.y||0)+(x&&!X.studio&&!X.cut?X.R*.13:0),x:0,z:X.cut?c.pl/4:X.studio||X.fence?0:X.id==="roof"||X.plate?c.bz:0}),ue.r=Ks(),(L||Zs)&&Object.assign(se,ue),ze(Ut),xi(X.sun?Nn.v:10),js(),X.walk){let wt=Math.max(0,c.rooms.findIndex(Mt=>Mt.t==="living"));Bt.at=wt,Bt.path=[],Rs(wt,null,1),Rt&&Xm()}e.onstep?.(X.id),We(3)}let Kc=C=>s(Ws[C][0],Ws[C][1]);function df(){return Nt("div",{c:"t3st"},Nt("b",{},s("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09A7\u09B0\u09A8","Style")),Nt("div",{c:"t3q"},Object.keys(Ws).map(C=>Nt("button",{type:"button",title:s(Ws[C][2],Ws[C][3]),"aria-pressed":C===c.style,onclick:()=>{C!==c.style&&(fn(),e.onstyle?.(C,Nn.v))}},Kc(C)))),Nt("p",{c:"t3e"},c.style===e.base?s("\u0995\u09BE\u09B2\u09CD\u09AA\u09A8\u09BF\u0995 \u09A8\u0995\u09B6\u09BE, \u0986\u09B8\u09B2 \u09A8\u0995\u09B6\u09BE \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","An artist\u2019s idea. The engineer sets the final design."):s(`\u098F\u0987 \u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09AC\u09BE\u099B\u09BE \u09A7\u09B0\u09A8 ${Kc(e.base)}\u0964 \u098F\u099F\u09BF \u09B6\u09C1\u09A7\u09C1 \u09A4\u09C1\u09B2\u09A8\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF, \u0996\u09B0\u099A\u0993 \u0986\u09B2\u09BE\u09A6\u09BE \u09B9\u09AC\u09C7\u0964`,`The style chosen for this project is ${Kc(e.base)}. This one is for comparison, and its cost would differ.`)))}let xo=Nt("div",{c:"t3h"});function pf(C){rt=C,ft();let L=ut[C],X=L?.r,dt=X?.status||"free";if(!L)return xo.replaceChildren(),We();let Ct=s(`${r(L.k+1)} \u09A4\u09B2\u09BE, \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ${L.f.u}`,`Level ${L.k+1}, flat ${L.f.u}`),wt=!E||X&&dt!=="sold";xo.replaceChildren(Nt("b",{c:"t3d"},Ct),ff([[s("\u09B8\u09BE\u0987\u099C","Size"),X?.size?s(X.size,String(X.size).replace(/[০-৯]/g,Mt=>km.indexOf(Mt)).replace("\u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","sq ft")):o(c.size)+s(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")],[s("\u09A6\u09BF\u0995","Side"),L.f.back?s("\u09AA\u09C7\u099B\u09A8\u09C7","Back"):s("\u09B8\u09BE\u09AE\u09A8\u09C7, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995\u09C7","Front, facing the road")],X?.price&&t.cost&&[s("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0","Land share"),l(+X.price)],E&&[s("\u0985\u09AC\u09B8\u09CD\u09A5\u09BE","Status"),X?{free:s("\u0996\u09BE\u09B2\u09BF","Free"),hold:s("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold"),sold:s("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")}[dt]||s("\u0996\u09BE\u09B2\u09BF","Free"):s("\u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09A8\u09C7\u0987","Not listed")]]),Nt("button",{type:"button",c:"t3a",onclick:()=>{fn(),Ea(ut[C].f.i,ut[C].k),ri(re.findIndex(Mt=>Mt.id==="walk"))}},s("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside this flat")),wt&&e.onflat?Nt("button",{type:"button",c:"t3a p",onclick:()=>e.onflat(Ct)},s("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09A8\u09BF\u09AF\u09BC\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u09C1\u09A8","Ask about this flat")):""),Vm&&x&&!_i&&xo.getBoundingClientRect().bottom>innerHeight&&xo.scrollIntoView({block:"nearest",behavior:"smooth"}),We()}let Vm=!Zs,Bt={f:0,k:qt,x:0,z:0,a:0,p:-4,at:0,path:[],end:null},Cs=new Sn;Cs.visible=!1,bt.add(Cs);let jc=-1,Ta=null,Qc=Nt("div",{c:"t3m",hidden:!0});Fn.append(Qc);let yr=Ai(c),th=C=>typeof C=="string"?yr[+C[1]]:c.rooms[C],Aa=(C,L)=>{let X=c.F[Bt.f];return[X.x+C,X.back?X.z+L:X.z-L]},mf=(C,L)=>{let X=c.F[Bt.f];return[C-X.x,X.back?L-X.z:X.z-L]},_o=[],gf=(C,L)=>Math.atan2(C,-L)/gn;{for(let C of Xs(c,c.F[0]).doors)C.q&&_o.push([c.rooms.indexOf(C.r),c.rooms.indexOf(C.q),C.ax==="u"?[(C.a+C.b)/2,C.at]:[C.at,(C.a+C.b)/2]]);yr.forEach((C,L)=>_o.push(["b"+L,c.rooms.indexOf(C),[C.x+C.w/2+C.w*.155,0]]))}let xf=C=>{if(typeof C=="string"){let Vt=th(C);return{u:Vt.x+Vt.w/2,v:-.55,l:[Vt.x+Vt.w/2,-9]}}let L=th(C),X=_o.find(Vt=>Vt[0]===C)||_o.find(Vt=>Vt[1]===C),dt=L.w*L.h<7.5&&L.t!=="foyer",Ct=dt?.12:.5,wt=(Vt,qe,Ve)=>qe+Ct>Ve-Ct?(qe+Ve)/2:Pn(Vt,qe+Ct,Ve-Ct),Mt=L.t==="foyer"?[L.x+L.w/2,L.y+L.h-.6]:X?X[2]:[L.x,L.y],Wt=wt(Mt[0],L.x,L.x+L.w),jt=wt(Mt[1],L.y,L.y+L.h),Jt=L.t==="foyer"?[L.x+L.w/2,-3]:[Wt<L.x+L.w/2?L.x+L.w:L.x,jt<L.y+L.h/2?L.y+L.h:L.y].map((Vt,qe)=>Vt*.62+(qe?L.y+L.h/2:L.x+L.w/2)*.38);return dt?{u:Pn(Mt[0],L.x+.12,L.x+L.w-.12),v:Pn(Mt[1],L.y+.12,L.y+L.h-.12),l:[L.x+L.w/2+(L.x+L.w/2-Mt[0])*.5,L.y+L.h/2+(L.y+L.h/2-Mt[1])*.5]}:{u:Wt,v:jt,l:Jt}},_f=(C,L,X)=>{let dt=Aa(C,L),Ct=Aa(...X);return gf(Ct[0]-dt[0],Ct[1]-dt[1])},eh=C=>typeof C=="string"?-17:-11;function Rs(C,L,X){let dt=L||xf(C),Ct=Bt.at,wt=new Map([[Ct,null]]),Mt=[Ct];for(;Mt.length;){let Jt=Mt.shift();if(Jt===C)break;for(let Vt of _o)for(let[qe,Ve]of[[Vt[0],Vt[1]],[Vt[1],Vt[0]]])qe===Jt&&!wt.has(Ve)&&(wt.set(Ve,[Jt,Vt[2]]),Mt.push(Ve))}let Wt=[],jt=C;for(;wt.get(jt);)Wt.unshift(wt.get(jt)[1]),jt=wt.get(jt)[0];if(Bt.at=C,Bt.path=[...Wt,[dt.u,dt.v]].map(Jt=>Aa(...Jt)),Bt.end=dt.l?_f(dt.u,dt.v,dt.l):null,X||Zs){let Jt=Bt.path.pop();Bt.x=Jt[0],Bt.z=Jt[1],Bt.path=[],Bt.end!==null&&(Bt.a=Bt.end),Bt.end=null,Bt.p=eh(C)}Gm(),We(3)}function Ea(C,L){if(Bt.f=Pn(C,0,c.F.length-1),Bt.k=Pn(L,1,c.floors),jc!==Bt.f&&(Cs.traverse(X=>X.geometry?.dispose?.()),Cs.clear(),Cs.add(Dc(p,c,c.F[Bt.f],0,2.87,1)),jc=Bt.f,Ta=mm(c,c.F[Bt.f],X=>{fn(),Rs(X)}),Qc.replaceChildren(Ta.svg)),Cs.position.y=tn(c,Bt.k),re[Z].walk){ze(Ut),xi(10);let X=Math.max(0,c.rooms.findIndex(dt=>dt.t==="living"));Bt.at=X,Rs(X,null,1)}}let nh=Nt("div",{c:"t3r2"});function Gm(){[...nh.querySelectorAll("[data-r]")].forEach(L=>L.setAttribute("aria-pressed",L.dataset.r===String(Bt.at)));let C=th(Bt.at);re[Z].walk&&(On.textContent=typeof Bt.at=="string"?s("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"):ii(C,Bt.at,c.rooms))}function Hm(){let C=Nt("span"),L=c.floors>1&&Jc(1,c.floors,Bt.k,1,X=>{Bt.k=X,C.textContent=s(r(X+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+(X+1)),Cs.position.y=tn(c,X),ze(Ut),xi(10),We(4)},s("\u0995\u09CB\u09A8 \u09A4\u09B2\u09BE","Level"));return C.textContent=s(r(Bt.k+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+(Bt.k+1)),nh.replaceChildren(Nt("div",{c:"t3q"},c.rooms.map((X,dt)=>X.t!=="corr"&&Nt("button",{type:"button","data-r":dt,onclick:()=>{fn(),Rs(dt)}},ii(X,dt,c.rooms))),yr.map((X,dt)=>Nt("button",{type:"button","data-r":"b"+dt,onclick:()=>{fn(),Rs("b"+dt)}},s("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony")+(yr.length>1?" "+r(dt+1):"")))),c.F.length>1&&Nt("div",{c:"t3q"},c.F.map((X,dt)=>Nt("button",{type:"button","aria-pressed":dt===Bt.f,onclick:Ct=>{fn(),Ea(dt,Bt.k),[...Ct.target.parentNode.children].forEach((wt,Mt)=>wt.setAttribute("aria-pressed",Mt===dt))}},s("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+X.u)))),L&&(C.className="t3d",Hn.replaceChildren(Nt("div",{c:"t3r"},Nt("div",{c:"t3u"},C),L))),nh}let vf=0;function Wm(C){let L=Math.min(.08,(C-vf)/1e3||.016);vf=C;let X=0,dt=(wt,Mt)=>{let Wt=(wt-Bt.a+540)%360-180;return Bt.a+=Math.abs(Wt)<.3?Wt:Wt*Math.min(1,L*Mt),Math.abs(Wt)>.3};if(Bt.path.length){let[wt,Mt]=Bt.path[0],Wt=wt-Bt.x,jt=Mt-Bt.z,Jt=Math.hypot(Wt,jt),Vt=2.3*L;Jt<=Vt?(Bt.x=wt,Bt.z=Mt,Bt.path.shift()):(Bt.x+=Wt/Jt*Vt,Bt.z+=jt/Jt*Vt,Jt>.25&&dt(gf(Wt,jt),5)),X=1}else Bt.end!==null&&(Bt.p+=(eh(Bt.at)-Bt.p)*.1,dt(Bt.end,5)||(Bt.end=null),X=1);_.position.set(Bt.x,tn(c,Bt.k)+1.58,Bt.z+c.bz);let Ct=Math.cos(Bt.p*gn);if(_.lookAt(Bt.x+Math.sin(Bt.a*gn)*Ct,_.position.y+Math.sin(Bt.p*gn),Bt.z+c.bz-Math.cos(Bt.a*gn)*Ct),Ta){let[wt,Mt]=mf(Bt.x,Bt.z);Ta.set(wt,Mt,Bt.a)}return X}function $m(C){let L=v.getBoundingClientRect(),X=new Kr;X.setFromCamera(new le((C.clientX-L.left)/L.width*2-1,1-(C.clientY-L.top)/L.height*2),_);let dt=X.ray.origin,Ct=X.ray.direction,wt=tn(c,Bt.k);if(Ct.y>-.03)return;let Mt=(wt-dt.y)/Ct.y,[Wt,jt]=mf(dt.x+Ct.x*Mt,dt.z+Ct.z*Mt-c.bz),Jt=c.rooms.findIndex(Ve=>Wt>Ve.x&&Wt<Ve.x+Ve.w&&jt>Ve.y&&jt<Ve.y+Ve.h);if(Jt<0)return;let Vt=c.rooms[Jt],qe=(Ve,Vi,jn)=>jn-Vi<1?(Vi+jn)/2:Pn(Ve,Vi+.45,jn-.45);fn(),Rs(Jt,{u:qe(Wt,Vt.x,Vt.x+Vt.w),v:qe(jt,Vt.y,Vt.y+Vt.h)})}let zi=new Map,vo=!1,Ca=0,yo=0,_i=!1,yf=()=>_i||!x||e.free;v.addEventListener("pointerdown",C=>{zi.set(C.pointerId,[C.clientX,C.clientY]),yo=0,vo=!0;try{v.setPointerCapture(C.pointerId)}catch{}if(zi.size===2){let[L,X]=[...zi.values()];Ca=Math.hypot(L[0]-X[0],L[1]-X[1])/Fe}}),v.addEventListener("pointermove",C=>{let L=zi.get(C.pointerId);if(!L)return;let X=C.clientX-L[0],dt=C.clientY-L[1];if(zi.set(C.pointerId,[C.clientX,C.clientY]),yo+=Math.abs(X)+Math.abs(dt),yo>6&&Rt&&fn(),zi.size===2){let[Ct,wt]=[...zi.values()],Mt=Math.hypot(Ct[0]-wt[0],Ct[1]-wt[1]);Fe=Pn(Ca?Mt/Ca:1,.4,1);let Wt=Pn(1/Math.max(.01,Mt/(Ca*1)),.35,1.5);Fe=Wt,ue.r=Ks()*Wt}else if(re[Z].walk)Bt.a-=X*.2,Bt.path=[],Bt.end=null,yf()&&(Bt.p=Pn(Bt.p+dt*.16,-50,40));else{ue.a-=X*.32;let Ct=re[Z];(yf()||Math.abs(X)<Math.abs(dt)*0)&&(ue.p=Pn(ue.p+dt*.25,Ct.cut?-2:3,84)),se.a+=(ue.a-se.a)*.5}We(3)});let bf=C=>{let L=zi.get(C.pointerId);if(zi.delete(C.pointerId),vo=zi.size>0,L&&yo<8&&re[Z].share&&C.type==="pointerup"){let X=v.getBoundingClientRect(),dt=new Kr;dt.setFromCamera(new le((C.clientX-X.left)/X.width*2-1,1-(C.clientY-X.top)/X.height*2),_);let Ct=dt.intersectObject(N)[0];Ct&&(fn(),pf(Ct.instanceId))}else L&&yo<8&&re[Z].walk&&C.type==="pointerup"&&$m(C)};v.addEventListener("pointerup",bf),v.addEventListener("pointercancel",bf),v.addEventListener("wheel",C=>{!_i&&!e.free&&!C.ctrlKey||(C.preventDefault(),Fe=Pn(Fe*Math.exp(C.deltaY*.001),.3,1.5),ue.r=Ks()*Fe,We(3))},{passive:!1}),v.addEventListener("dblclick",()=>{Fe=Fe<.8?1:.55,ue.r=Ks()*Fe,We(3)}),Ln.addEventListener("keydown",C=>{let L={ArrowRight:1,ArrowLeft:-1}[C.key];L&&(C.preventDefault(),fn(),ri(Z+L),Ln.children[Z].focus())});function ih(){Wn.textContent=Rt?s("\u09A5\u09BE\u09AE\u09BE\u09A8","Pause"):s("\u09A8\u09BF\u099C\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8","Play the tour"),Wn.setAttribute("aria-pressed",!!Rt)}let Mf=()=>{if(Z+1>=re.length)return fn();ri(Z+1),Rt=setTimeout(Mf,re[Z].walk?34e3:re[Z].time?13e3:7500)};function Xm(){let C=["dining","living","b","master","kitchen","bed"].map(dt=>dt==="b"?yr.length?"b0":-1:c.rooms.findIndex(Ct=>Ct.t===dt)).filter(dt=>dt!==-1),L=0,X=()=>{!Rt||!re[Z].walk||L>=C.length||(Rs(C[L++]),setTimeout(X,5400))};setTimeout(X,1200)}function wf(){(Z===re.length-1||re[Z].id==="done")&&ri(0),Rt=setTimeout(Mf,re[Z].time?9e3:5500),ih(),We()}function fn(){Rt&&(clearTimeout(Rt),Rt=0,ih())}ih();let Sf=()=>{P.textContent=_i?s("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Exit full screen"):s("\u09AA\u09C1\u09B0\u09CB \u09AA\u09B0\u09CD\u09A6\u09BE","Full screen")};function sh(){_i=!_i,tt.classList.toggle("full",_i),document.documentElement.classList.toggle("t3lock",_i),_i?tt.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{}),Sf(),setTimeout(go,60)}Sf();let Tf=()=>{!document.fullscreenElement&&_i&&sh()},Af=C=>{C.key==="Escape"&&_i&&!document.fullscreenElement&&sh()};document.addEventListener("fullscreenchange",Tf),addEventListener("keydown",Af);function qm(C){let L=Nt("dialog",{c:"t3x"},Nt("img",{src:C.src,alt:""}),Nt("button",{type:"button",c:"t3a p",onclick:()=>L.close()},s("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close")));L.addEventListener("close",()=>L.remove()),L.addEventListener("click",X=>{X.target===L&&L.close()}),tt.append(L),L.showModal()}let Ef=()=>{fn(),Om({el:Nt,T:s,wrap:tt,cv:v,sf:w,nm:f,ar:u,bn:r,num:o,dec:a,money:h,s:c,d:t,phone:e.phone,steps:re.map(C=>C.id),logo:"/logo.svg",open(C,L){be={c0:Z,dp:b.getPixelRatio(),hr:Nn.v,z:Fe},cancelAnimationFrame(Ht),Ht=0,Fe=1,v.style.objectFit="contain",Un.style.visibility="hidden",b.setPixelRatio(1),b.setSize(C,L,!1),y.size(C,L),_.aspect=C/L},frame(C,L){let X=re.findIndex(wt=>wt.id===C.step);(X!==Z||be.f)&&(be.f=0,ri(X,!0),cancelAnimationFrame(Ht),Ht=0,ke.forEach(wt=>{wt[0]=wt[1]*(re[Z].gap||0)}),re[Z].cut===void 0&&ze(C.day??re[Z].day??Qt));let dt=re[Z];C.day!==void 0&&ze(C.day),C.hour!==void 0&&xi(C.hour),Ma();let Ct=Ks();if(ke.forEach((wt,Mt)=>{Et[Mt].position.y=wt[0],xt[Mt]&&(xt[Mt].position.y=wt[0])}),Ft.visible&&(ae.position.y=zt+ke[c.floors+1][0]),dt.walk){let wt=xf(C.room),[Mt,Wt]=Aa(wt.u,wt.v),jt=_f(wt.u,wt.v,wt.l)+(C.yaw||0),Jt=(C.pitch??eh(C.room))*gn,Vt=tn(c,Bt.k)+1.55,qe=C.go||0;_.position.set(Mt+Math.sin(jt*gn)*qe,Vt,Wt+c.bz-Math.cos(jt*gn)*qe),_.lookAt(_.position.x+Math.sin(jt*gn)*Math.cos(Jt),Vt+Math.sin(Jt),_.position.z-Math.cos(jt*gn)*Math.cos(Jt))}else{let wt=(dt.a+(C.a||0))*gn,Mt=(C.p??dt.p)*gn,Wt=Ct*(C.r||1),jt=C.Y??(dt.y||0)+(C.y||0),Jt=dt.cut?c.pl/4:dt.studio||dt.fence?0:dt.id==="roof"||dt.plate?c.bz:0;_.position.set(Math.sin(wt)*Math.cos(Mt)*Wt,Math.max(.7,jt+Math.sin(Mt)*Wt),Jt+Math.cos(wt)*Math.cos(Mt)*Wt),_.lookAt(0,jt,Jt)}if(uf(_.position.length()),H.position.copy(_.position),U.position.copy(_.position),b.shadowMap.needsUpdate=!0,L<2)Kn(),y.move(M,_);else{let wt=y.N;for(y.N=L,y.n=0,Js=!0;y.step(M,_,on,ve.walk?.55:ve.st?.7:1.3););y.show(),y.N=wt}},rooms:["living","master","dining","kitchen"].map(C=>c.rooms.findIndex(L=>L.t===C)).filter(C=>C>=0),balcony:yr.length?"b0":null,END:Qt,close(){let C=be;be=null,v.style.objectFit="",Un.style.visibility="",Fe=C.z,b.setPixelRatio(C.dp),Kn(),Nn.v=C.hr,go(),ri(C.c0,!0),We(3)}})},Cf=new ResizeObserver(go),Rf=new IntersectionObserver(C=>{ie=C[0].isIntersecting,ie?We(3):fn()});return Cf.observe(Fn),Rf.observe(Fn),go(),ri(Math.max(0,re.findIndex(C=>C.id===e.step)),!0),{shape:c,steps:re.map(C=>C.id),go:C=>ri(typeof C=="string"?re.findIndex(L=>L.id===C):C),play:wf,day:C=>{It=Ut=C,ze(C),js(),We(3)},sun:C=>{Nn.v=C,xi(C),We(3)},choose:pf,film:Ef,step:()=>re[Z].id,walk:C=>Rs(C),enter:Ea,eye:Bt,ready:()=>w||y.n>=y.N&&!zm(),shot(C,L=1200,X=800,dt){let Ct=Z,wt=b.getPixelRatio(),Mt=re.findIndex(jt=>jt.id===C);ri(Mt<0?Z:Mt,!0),dt?.hour&&xi(dt.hour),ke.forEach(jt=>{jt[0]=jt[1]*(re[Z].gap||0)}),Ut=It,ze(Ut),b.setPixelRatio(1),b.setSize(L,X,!1),_.aspect=L/X,Ma(),ue.r=Ks()*(dt?.r||1);for(let jt of["a","p","y"])dt?.[jt]!==void 0&&(ue[jt]=dt[jt]);if(Object.assign(se,ue),cancelAnimationFrame(Ht),Ht=0,wa(),cancelAnimationFrame(Ht),Ht=0,w)b.render(M,_,1);else{let jt=b.getDrawingBufferSize(new le);y.size(jt.x,jt.y),hf(!0)}let Wt=document.createElement("canvas");return Wt.width=L,Wt.height=X,Wt.getContext("2d").drawImage(v,0,0),b.setPixelRatio(wt),go(),ri(Ct,!0),Wt},destroy(){Te=!0,fn(),cancelAnimationFrame(Ht),Cf.disconnect(),Rf.disconnect(),document.removeEventListener("fullscreenchange",Tf),removeEventListener("keydown",Af),document.documentElement.classList.remove("t3lock"),M.traverse(C=>{C.geometry?.dispose?.()}),q.dispose(),y?.dispose(),b.dispose(),b.forceContextLoss?.(),tt.remove()}}}function yb(i,t,e={}){let n,s=t,r=o=>{n=vb(i,s,{...e,...o,base:t.style||"",onstyle(a,l){let h=n.step();i.style.minHeight=i.offsetHeight+"px",n.destroy(),s={...s,style:a},r({step:h,hour:l}),i.style.minHeight="",e.onstyle?.(a)}})};return r(),new Proxy({},{get:(o,a)=>typeof n[a]=="function"?(...l)=>n[a](...l):n[a]})}function bb(i,t,e={}){document.getElementById("t3css")||document.head.append(Nt("style",{id:"t3css",textContent:Fu}));let n=e.lang==="en",s=(u,d)=>n?d:u,r=(t.imgs||[]).filter(u=>u.k==="draw"||u.k==="plan"),o=t.hid==="1"?[]:Nu(t,e.lang),a=u=>{let d=Nt("div");return d.innerHTML=u.svg,d.firstChild},l=(u,d)=>{let g=Nt("a",{href:URL.createObjectURL(u),download:d});document.body.append(g),g.click(),g.remove(),setTimeout(()=>URL.revokeObjectURL(g.href),2e4)},h="VPD-"+(t.nameEn||"noksha").replace(/[^\w]+/g,"-"),c=async(u,d)=>{let g=u.textContent;u.disabled=!0,u.textContent=s("\u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7\u2026","Preparing\u2026");try{await d()}catch(m){console.error(m),u.textContent=s("\u09B9\u09B2\u09CB \u09A8\u09BE, \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09AA\u09C1\u09A8","Failed, tap again"),setTimeout(()=>{u.textContent=g},2500),u.disabled=!1;return}u.textContent=g,u.disabled=!1};function f(u){let d=[...r,...o],g=1,m=Nt("div",{c:"n3z"}),p=Nt("b"),x=()=>{let M=d[u];g=1;let _=M.svg?a(M):Nt("img",{src:M.src,alt:""});_.style.width="100%",m.replaceChildren(_),m.scrollTo(0,0),p.textContent=M.svg?`${M.no}  ${M.title}`:s("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing"),v.hidden=!M.svg},b=M=>{let _=m.firstChild,S=(m.scrollLeft+m.clientWidth/2)/m.scrollWidth,I=(m.scrollTop+m.clientHeight/2)/m.scrollHeight;g=Pn(g*M,1,5),_.style.width=g*100+"%",m.scrollLeft=S*m.scrollWidth-m.clientWidth/2,m.scrollTop=I*m.scrollHeight-m.clientHeight/2},w=(M,_,S="",I)=>Nt("button",{type:"button",c:"t3a "+S,onclick:_,"aria-label":I},M),v=w(s("\u099B\u09AC\u09BF \u09A8\u09BE\u09AE\u09BE\u09A8","Save image"),M=>c(M.target,async()=>{let _=d[u],S=await Uc(_.svg);l(await new Promise(I=>S.toBlob(I,"image/png")),`${h}-${_.no}.png`)})),y=Nt("dialog",{c:"n3d"},Nt("header",{},p,w(s("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close"),()=>y.close())),m,Nt("footer",{},w(s("\u0986\u0997\u09C7","Back"),()=>{u=(u+d.length-1)%d.length,x()}),w("\u2212",()=>b(1/1.5),"",s("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Zoom out")),w("+",()=>b(1.5),"",s("\u09AC\u09A1\u09BC \u0995\u09B0\u09C1\u09A8","Zoom in")),v,w(s("\u09AA\u09B0\u09C7","Next"),()=>{u=(u+1)%d.length,x()},"p")));y.addEventListener("close",()=>{y.remove(),document.documentElement.classList.remove("t3lock")}),document.body.append(y),y.showModal(),document.documentElement.classList.add("t3lock"),x(),innerWidth<700&&setTimeout(()=>{b(2.1),m.scrollLeft=0,m.scrollTop=0},60)}return i.replaceChildren(Nt("div",{c:"n3g"},r.map((u,d)=>Nt("button",{type:"button",onclick:()=>f(d)},Nt("img",{src:u.src,alt:"",loading:"lazy"}),Nt("span",{},s("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing")))),o.map((u,d)=>Nt("button",{type:"button",onclick:()=>f(r.length+d)},a(u),Nt("span",{},u.title)))),o.length?Nt("div",{c:"n3b"},Nt("button",{type:"button",c:"n3p",onclick:u=>c(u.target,async()=>l(await Uu(o),h+".pdf"))},s("\u09B8\u09AC \u09A8\u0995\u09B6\u09BE PDF-\u098F \u09A8\u09BE\u09AE\u09BE\u09A8","Save all drawings as PDF"))):""),{list:o}}window.VPD3D={STYLE:Ws,fits:Bp,roofPlan:$s,mount:yb,gallery:bb,sheets:Nu,autoRooms:Ru,toCanvas:Uc,toPdf:Uu,ok:gb,parse:kp,pub3:Vp,shape:oo,walls:gm,IMG:Op,RAIL:Fp,ROOM:ro};})();
