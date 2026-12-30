(()=>{var ou=0,gc=1,au=2;var As=1,lu=2,dr=3,hs=0,rn=1,si=2,$i=0,us=1,no=2,xc=3,_c=4,cu=5;var Es=100,hu=101,uu=102,du=103,fu=104,pu=200,mu=201,gu=202,xu=203,vc=204,yc=205,_u=206,vu=207,yu=208,Mu=209,bu=210,Su=211,wu=212,Tu=213,Au=214,ta=0,ea=1,na=2,Qs=3,ia=4,sa=5,ra=6,oa=7,Mc=0,Eu=1,Ru=2,Ii=0,bc=1,Sc=2,wc=3,Tc=4,Ac=5,Ec=6,io=7;var Rc=300,Xi=301,ds=302,Rs=303,so=304,tr=1e3,bi=1001,aa=1002,Pe=1003,Ca=1004;var Cc=1005;var sn=1006,Cu=1007;var Cs=1008;var Ln=1009,Ic=1010,Pc=1011,fr=1012,Ia=1013,$n=1014,An=1015,Dn=1016,Pa=1017,La=1018,Is=1020,Lc=35902,Dc=35899,Nc=1021,Uc=1022,mi=1023,wi=1026,Pi=1027,Da=1028,Na=1029,fs=1030,Ua=1031;var Fa=1033,ro=33776,oo=33777,ao=33778,lo=33779,Oa=35840,ka=35841,Ba=35842,za=35843,Va=36196,Ga=37492,Ha=37496,Wa=37488,$a=37489,co=37490,Xa=37491,qa=37808,Ya=37809,Za=37810,Ja=37811,Ka=37812,ja=37813,Qa=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,ol=37821,al=36492,ll=36494,cl=36495,hl=36283,ul=36284,ho=36285,dl=36286;var Ur=2300,la=2301,Ko=2302,lc=2303,cc=2400,hc=2401,uc=2402;var Iu=3200;var fl=0,Pu=1,qi="",We="srgb",Fr="srgb-linear",Or="linear",Te="srgb";var jo=7680;var Lu=519,Du=512,Nu=513,Uu=514,Fc=515,Fu=516,Ou=517,Oc=518,kc=519,ku=35044;var Bc="300 es",ti=2e3,er=2001;function vf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var yf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(yf.Float16Array=Float16Array);function Mf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Bu(){let s=nr("canvas");return s.style.display="block",s}var Ch={},ir=null;function zc(...s){let t="THREE."+s.shift();ir?ir("log",t,...s):console.log(t,...s)}function zu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ee(...s){s=zu(s);let t="THREE."+s.shift();if(ir)ir("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=zu(s);let t="THREE."+s.shift();if(ir)ir("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Si(...s){let t=s.join(" ");t in Ch||(Ch[t]=!0,ee(...s))}function Vu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gu={[ta]:ta,[na]:ra,[ia]:ia,[Qs]:sa,[ea]:ea,[ra]:na,[oa]:oa,[sa]:Qs},Ti=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kl=Math.PI/180,ca=180/Math.PI;function uo(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[s&255]+gn[s>>8&255]+gn[s>>16&255]+gn[s>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Me(s,t,e){return Math.max(t,Math.min(e,s))}function bf(s,t){return(s%t+t)%t}function Bl(s,t,e){return(1-e)*s+e*t}function pl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Vc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function wf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Vc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ce=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ei=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],h=n[i+1],c=n[i+2],d=n[i+3],u=r[o+0],f=r[o+1],_=r[o+2],p=r[o+3];if(d!==p||l!==u||h!==f||c!==_){let m=l*u+h*f+c*_+d*p;m<0&&(u=-u,f=-f,_=-_,p=-p,m=-m);let x=1-a;if(m<.9995){let S=Math.acos(m),R=Math.sin(S);x=Math.sin(x*S)/R,a=Math.sin(a*S)/R,l=l*x+u*a,h=h*x+f*a,c=c*x+_*a,d=d*x+p*a}else{l=l*x+u*a,h=h*x+f*a,c=c*x+_*a,d=d*x+p*a;let S=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=S,h*=S,c*=S,d*=S}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],h=n[i+2],c=n[i+3],d=r[o],u=r[o+1],f=r[o+2],_=r[o+3];return t[e]=a*_+c*d+l*f-h*u,t[e+1]=l*_+c*u+h*d-a*f,t[e+2]=h*_+c*f+a*u-l*d,t[e+3]=c*_-a*d-l*u-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(i/2),d=a(r/2),u=l(n/2),f=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=u*c*d+h*f*_,this._y=h*f*d-u*c*_,this._z=h*c*_+u*f*d,this._w=h*c*d-u*f*_;break;case"YXZ":this._x=u*c*d+h*f*_,this._y=h*f*d-u*c*_,this._z=h*c*_-u*f*d,this._w=h*c*d+u*f*_;break;case"ZXY":this._x=u*c*d-h*f*_,this._y=h*f*d+u*c*_,this._z=h*c*_+u*f*d,this._w=h*c*d-u*f*_;break;case"ZYX":this._x=u*c*d-h*f*_,this._y=h*f*d+u*c*_,this._z=h*c*_-u*f*d,this._w=h*c*d+u*f*_;break;case"YZX":this._x=u*c*d+h*f*_,this._y=h*f*d+u*c*_,this._z=h*c*_-u*f*d,this._w=h*c*d-u*f*_;break;case"XZY":this._x=u*c*d-h*f*_,this._y=h*f*d-u*c*_,this._z=h*c*_+u*f*d,this._w=h*c*d+u*f*_;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],d=e[10],u=n+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(c-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+h)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-h)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+i*h-r*l,this._y=i*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-i*a,this._w=o*c-n*a-i*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},st=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ih.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ih.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*i-a*n),c=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+l*h+o*d-a*c,this.y=n+l*c+a*h-r*d,this.z=i+l*d+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zl.copy(this).projectOnVector(t),this.sub(zl)}reflect(t){return this.sub(zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zl=new st,Ih=new ei,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,h)}set(t,e,n,i,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],d=n[7],u=n[2],f=n[5],_=n[8],p=i[0],m=i[3],x=i[6],S=i[1],R=i[4],T=i[7],C=i[2],y=i[5],g=i[8];return r[0]=o*p+a*S+l*C,r[3]=o*m+a*R+l*y,r[6]=o*x+a*T+l*g,r[1]=h*p+c*S+d*C,r[4]=h*m+c*R+d*y,r[7]=h*x+c*T+d*g,r[2]=u*p+f*S+_*C,r[5]=u*m+f*R+_*y,r[8]=u*x+f*T+_*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+i*r*h-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],d=c*o-a*h,u=a*l-c*r,f=h*r-o*l,_=e*d+n*u+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/_;return t[0]=d*p,t[1]=(i*h-c*n)*p,t[2]=(a*n-i*o)*p,t[3]=u*p,t[4]=(c*e-i*l)*p,t[5]=(i*r-a*e)*p,t[6]=f*p,t[7]=(n*l-h*e)*p,t[8]=(o*e-n*r)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-i*h,i*l,-i*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vl.makeScale(t,e)),this}rotate(t){return Si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vl.makeRotation(-t)),this}translate(t,e){return Si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vl=new re,Ph=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tf(){let s={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===qi?Or:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Fr]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Ph,fromXYZ:Lh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),s}var ye=Tf();function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Os,ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Os===void 0&&(Os=nr("canvas")),Os.width=t.width,Os.height=t.height;let i=Os.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Hi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Af=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=uo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Gl(i[o].image)):r.push(Gl(i[o]))}else r=Gl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Gl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ha.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var Ef=0,Hl=new st,_n=class s extends Ti{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=bi,i=bi,r=sn,o=Cs,a=mi,l=Ln,h=s.DEFAULT_ANISOTROPY,c=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=uo(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Rc;_n.DEFAULT_ANISOTROPY=1;var Ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,h=l[0],c=l[4],d=l[8],u=l[1],f=l[5],_=l[9],p=l[2],m=l[6],x=l[10];if(Math.abs(c-u)<.01&&Math.abs(d-p)<.01&&Math.abs(_-m)<.01){if(Math.abs(c+u)<.1&&Math.abs(d+p)<.1&&Math.abs(_+m)<.1&&Math.abs(h+f+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(h+1)/2,T=(f+1)/2,C=(x+1)/2,y=(c+u)/4,g=(d+p)/4,v=(_+m)/4;return R>T&&R>C?R<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(R),i=y/n,r=g/n):T>C?T<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(T),n=y/i,r=v/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=g/r,i=v/r),this.set(n,i,r,e),this}let S=Math.sqrt((m-_)*(m-_)+(d-p)*(d-p)+(u-c)*(u-c));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(d-p)/S,this.z=(u-c)/S,this.w=Math.acos((h+f+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ua=class extends Ti{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new _n({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends ua{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},kr=class extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var da=class extends _n{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,o,a,l,h,c,d,u,f,_,p,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,h,c,d,u,f,_,p,m)}set(t,e,n,i,r,o,a,l,h,c,d,u,f,_,p,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=h,x[6]=c,x[10]=d,x[14]=u,x[3]=f,x[7]=_,x[11]=p,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ks.setFromMatrixColumn(t,0).length(),r=1/ks.setFromMatrixColumn(t,1).length(),o=1/ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),h=Math.sin(i),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=o*c,f=o*d,_=a*c,p=a*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=f+_*h,e[5]=u-p*h,e[9]=-a*l,e[2]=p-u*h,e[6]=_+f*h,e[10]=o*l}else if(t.order==="YXZ"){let u=l*c,f=l*d,_=h*c,p=h*d;e[0]=u+p*a,e[4]=_*a-f,e[8]=o*h,e[1]=o*d,e[5]=o*c,e[9]=-a,e[2]=f*a-_,e[6]=p+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*c,f=l*d,_=h*c,p=h*d;e[0]=u-p*a,e[4]=-o*d,e[8]=_+f*a,e[1]=f+_*a,e[5]=o*c,e[9]=p-u*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*c,f=o*d,_=a*c,p=a*d;e[0]=l*c,e[4]=_*h-f,e[8]=u*h+p,e[1]=l*d,e[5]=p*h+u,e[9]=f*h-_,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*h,_=a*l,p=a*h;e[0]=l*c,e[4]=p-u*d,e[8]=_*d+f,e[1]=d,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=f*d+_,e[10]=u-p*d}else if(t.order==="XZY"){let u=o*l,f=o*h,_=a*l,p=a*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=u*d+p,e[5]=o*c,e[9]=f*d-_,e[2]=_*d-f,e[6]=a*c,e[10]=p*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rf,t,Cf)}lookAt(t,e,n){let i=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ts.crossVectors(n,Bn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ts.crossVectors(n,Bn)),ts.normalize(),To.crossVectors(Bn,ts),i[0]=ts.x,i[4]=To.x,i[8]=Bn.x,i[1]=ts.y,i[5]=To.y,i[9]=Bn.y,i[2]=ts.z,i[6]=To.z,i[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],d=n[5],u=n[9],f=n[13],_=n[2],p=n[6],m=n[10],x=n[14],S=n[3],R=n[7],T=n[11],C=n[15],y=i[0],g=i[4],v=i[8],P=i[12],I=i[1],k=i[5],V=i[9],F=i[13],H=i[2],X=i[6],q=i[10],N=i[14],O=i[3],z=i[7],Y=i[11],mt=i[15];return r[0]=o*y+a*I+l*H+h*O,r[4]=o*g+a*k+l*X+h*z,r[8]=o*v+a*V+l*q+h*Y,r[12]=o*P+a*F+l*N+h*mt,r[1]=c*y+d*I+u*H+f*O,r[5]=c*g+d*k+u*X+f*z,r[9]=c*v+d*V+u*q+f*Y,r[13]=c*P+d*F+u*N+f*mt,r[2]=_*y+p*I+m*H+x*O,r[6]=_*g+p*k+m*X+x*z,r[10]=_*v+p*V+m*q+x*Y,r[14]=_*P+p*F+m*N+x*mt,r[3]=S*y+R*I+T*H+C*O,r[7]=S*g+R*k+T*X+C*z,r[11]=S*v+R*V+T*q+C*Y,r[15]=S*P+R*F+T*N+C*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],d=t[6],u=t[10],f=t[14],_=t[3],p=t[7],m=t[11],x=t[15],S=l*f-h*u,R=a*f-h*d,T=a*u-l*d,C=o*f-h*c,y=o*u-l*c,g=o*d-a*c;return e*(p*S-m*R+x*T)-n*(_*S-m*C+x*y)+i*(_*R-p*C+x*g)-r*(_*T-p*y+m*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],c=t[10];return e*(o*c-a*h)-n*(r*c-a*l)+i*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],d=t[9],u=t[10],f=t[11],_=t[12],p=t[13],m=t[14],x=t[15],S=e*a-n*o,R=e*l-i*o,T=e*h-r*o,C=n*l-i*a,y=n*h-r*a,g=i*h-r*l,v=c*p-d*_,P=c*m-u*_,I=c*x-f*_,k=d*m-u*p,V=d*x-f*p,F=u*x-f*m,H=S*F-R*V+T*k+C*I-y*P+g*v;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/H;return t[0]=(a*F-l*V+h*k)*X,t[1]=(i*V-n*F-r*k)*X,t[2]=(p*g-m*y+x*C)*X,t[3]=(u*y-d*g-f*C)*X,t[4]=(l*I-o*F-h*P)*X,t[5]=(e*F-i*I+r*P)*X,t[6]=(m*T-_*g-x*R)*X,t[7]=(c*g-u*T+f*R)*X,t[8]=(o*V-a*I+h*v)*X,t[9]=(n*I-e*V-r*v)*X,t[10]=(_*y-p*T+x*S)*X,t[11]=(d*T-c*y-f*S)*X,t[12]=(a*P-o*k-l*v)*X,t[13]=(e*k-n*P+i*v)*X,t[14]=(p*R-_*C-m*S)*X,t[15]=(c*C-d*R+u*S)*X,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-i*l,h*l+i*a,0,h*a+i*l,c*a+n,c*l-i*o,0,h*l-i*a,c*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,d=a+a,u=r*h,f=r*c,_=r*d,p=o*c,m=o*d,x=a*d,S=l*h,R=l*c,T=l*d,C=n.x,y=n.y,g=n.z;return i[0]=(1-(p+x))*C,i[1]=(f+T)*C,i[2]=(_-R)*C,i[3]=0,i[4]=(f-T)*y,i[5]=(1-(u+x))*y,i[6]=(m+S)*y,i[7]=0,i[8]=(_+R)*g,i[9]=(m-S)*g,i[10]=(1-(u+p))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=ks.set(i[0],i[1],i[2]).length(),a=ks.set(i[4],i[5],i[6]).length(),l=ks.set(i[8],i[9],i[10]).length();r<0&&(o=-o),ci.copy(this);let h=1/o,c=1/a,d=1/l;return ci.elements[0]*=h,ci.elements[1]*=h,ci.elements[2]*=h,ci.elements[4]*=c,ci.elements[5]*=c,ci.elements[6]*=c,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,e.setFromRotationMatrix(ci),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=ti,l=!1){let h=this.elements,c=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),_,p;if(l)_=r/(o-r),p=o*r/(o-r);else if(a===ti)_=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===er)_=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=_,h[14]=p,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ti,l=!1){let h=this.elements,c=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),_,p;if(l)_=1/(o-r),p=o/(o-r);else if(a===ti)_=-2/(o-r),p=-(o+r)/(o-r);else if(a===er)_=-1/(o-r),p=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=c,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=_,h[14]=p,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ks=new st,ci=new pe,Rf=new st(0,0,0),Cf=new st(1,1,1),ts=new st,To=new st,Bn=new st,Dh=new pe,Nh=new ei,Wi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],h=i[5],c=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},If=0,Uh=new st,Bs=new ei,ki=new pe,Ao=new st,Cr=new st,Pf=new st,Lf=new ei,Fh=new st(1,0,0),Oh=new st(0,1,0),kh=new st(0,0,1),Bh={type:"added"},Df={type:"removed"},zs={type:"childadded",child:null},Wl={type:"childremoved",child:null},$l=!0,Xl=!0,Pn=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new st,e=new Wi,n=new ei,i=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new re}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=$l,this.matrixWorldAutoUpdate=Xl,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Fh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Uh.copy(t).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Cr,Ao,this.up):ki.lookAt(Ao,Cr,this.up),this.quaternion.setFromRotationMatrix(ki),i&&(ki.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(ki),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),zs.child=t,this.dispatchEvent(zs),zs.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Df),Wl.child=t,this.dispatchEvent(Wl),Wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Pf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Lf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$l=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xl=t}};Pn.DEFAULT_UP=new st(0,1,0);var nn=class extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Nf={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let p of t.hand.values()){let m=e.getJointPose(p,n),x=this._getHandJoint(h,p);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=c.position.distanceTo(d.position),f=.02,_=.005;h.inputState.pinching&&u>f+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=f-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Nf)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},vs={h:0,s:0,l:0};function ql(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ye.workingColorSpace){if(t=bf(t,1),e=Me(e,0,1),n=Me(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ql(o,r,t+1/3),this.g=ql(o,r,t),this.b=ql(o,r,t-1/3)}return ye.colorSpaceToWorking(this,i),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ye.workingToColorSpace(xn.copy(this),t),Math.round(Me(xn.r*255,0,255))*65536+Math.round(Me(xn.g*255,0,255))*256+Math.round(Me(xn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(xn.copy(this),e);let n=xn.r,i=xn.g,r=xn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let d=o-a;switch(h=c<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=We){ye.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,i=xn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(vs),hi.s===0&&(hi.h=vs.h),vs.s===0&&(vs.h=hi.h);let n=Bl(hi.h,vs.h,e),i=Bl(hi.s,vs.s,e),r=Bl(hi.l,vs.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Jt;Jt.NAMES=Hu;var Br=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ws=class extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ui=new st,Bi=new st,Yl=new st,zi=new st,Vs=new st,Gs=new st,zh=new st,Zl=new st,Jl=new st,Kl=new st,jl=new Ue,Ql=new Ue,tc=new Ue,zr=class s{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ui.subVectors(t,e),i.cross(ui);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ui.subVectors(i,e),Bi.subVectors(n,e),Yl.subVectors(t,e);let o=ui.dot(ui),a=ui.dot(Bi),l=ui.dot(Yl),h=Bi.dot(Bi),c=Bi.dot(Yl),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(h*l-a*c)*u,_=(o*c-a*l)*u;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,zi)===null?!1:zi.x>=0&&zi.y>=0&&zi.x+zi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,zi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zi.x),l.addScaledVector(o,zi.y),l.addScaledVector(a,zi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return jl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,n),tc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(jl,r.x),o.addScaledVector(Ql,r.y),o.addScaledVector(tc,r.z),o}static isFrontFacing(t,e,n,i){return ui.subVectors(n,e),Bi.subVectors(t,e),ui.cross(Bi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ui.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ui.cross(Bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Vs.subVectors(i,n),Gs.subVectors(r,n),Zl.subVectors(t,n);let l=Vs.dot(Zl),h=Gs.dot(Zl);if(l<=0&&h<=0)return e.copy(n);Jl.subVectors(t,i);let c=Vs.dot(Jl),d=Gs.dot(Jl);if(c>=0&&d<=c)return e.copy(i);let u=l*d-c*h;if(u<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),e.copy(n).addScaledVector(Vs,o);Kl.subVectors(t,r);let f=Vs.dot(Kl),_=Gs.dot(Kl);if(_>=0&&f<=_)return e.copy(r);let p=f*h-l*_;if(p<=0&&h>=0&&_<=0)return a=h/(h-_),e.copy(n).addScaledVector(Gs,a);let m=c*_-f*d;if(m<=0&&d-c>=0&&f-_>=0)return zh.subVectors(r,i),a=(d-c)/(d-c+(f-_)),e.copy(i).addScaledVector(zh,a);let x=1/(m+p+u);return o=p*x,a=u*x,e.copy(n).addScaledVector(Vs,o).addScaledVector(Gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,di):di.fromBufferAttribute(r,o),di.applyMatrix4(t.matrixWorld),this.expandByPoint(di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,di),di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ir),Ro.subVectors(this.max,Ir),Hs.subVectors(t.a,Ir),Ws.subVectors(t.b,Ir),$s.subVectors(t.c,Ir),!ec(Uf,Hs,Ws,$s,Ro)))return!1;es.subVectors(Ws,Hs),ns.subVectors($s,Ws),ys.subVectors(Hs,$s);let e=[0,-es.z,es.y,0,-ns.z,ns.y,0,-ys.z,ys.y,es.z,0,-es.x,ns.z,0,-ns.x,ys.z,0,-ys.x,-es.y,es.x,0,-ns.y,ns.x,0,-ys.y,ys.x,0];return ec(e,Hs,Ws,$s,Ro)?(Co.crossVectors(es,ns),e=[Co.x,Co.y,Co.z],ec(e,Hs,Ws,$s,Ro)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new st,new st,new st,new st,new st,new st,new st,new st],di=new st,Eo=new Ai,Hs=new st,Ws=new st,$s=new st,es=new st,ns=new st,ys=new st,Ir=new st,Ro=new st,Co=new st,Ms=new st,Uf=[1,0,0,0,1,0,0,0,1];function ec(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ms.fromArray(s,r);let a=i.x*Math.abs(Ms.x)+i.y*Math.abs(Ms.y)+i.z*Math.abs(Ms.z),l=t.dot(Ms),h=e.dot(Ms),c=n.dot(Ms);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Ke=new st,Io=new ce,Ff=0,Vn=class extends Ti{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ff++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ku,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=t!==void 0?Vc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):wf(t,this.array)}};var Vr=class extends Vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Gr=class extends Vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $e=class extends Vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Of=new Ai,Pr=new st,nc=new st,ss=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Of.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Pr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(nc)),this.expandByPoint(Pr.copy(t.center).sub(nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},kf=0,Qn=new pe,ic=new Pn,Xs=new st,zn=new Ai,Lr=new Ai,yi=new st,Po=new st,Lo=new st,ni=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vf(t)?Gr:Vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return ic.lookAt(t),ic.updateMatrix(),this.applyMatrix4(ic.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $e(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,zn.min),Lo.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Lo)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Po.addVectors(zn.min,Lr.min),Lo.addVectors(zn.max,Lr.max),zn.expandByPoint(Po),zn.expandByPoint(Lo)):(zn.expandByPoint(Lr.min),zn.expandByPoint(Lr.max))}zn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)yi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(yi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)yi.fromBufferAttribute(a,h),l&&(Xs.fromBufferAttribute(t,h),yi.add(Xs)),i=Math.max(i,n.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new st,l[P]=new st;let c=new st,d=new st,u=new st,f=new ce,_=new ce,p=new ce,m=new st,x=new st;function S(P,I,k){h[P]=h[I]=h[k]=1,c.fromBufferAttribute(n,P),d.fromBufferAttribute(n,I),u.fromBufferAttribute(n,k),f.fromBufferAttribute(r,P),_.fromBufferAttribute(r,I),p.fromBufferAttribute(r,k),d.sub(c),u.sub(c),_.sub(f),p.sub(f);let V=1/(_.x*p.y-p.x*_.y);isFinite(V)&&(m.copy(d).multiplyScalar(p.y).addScaledVector(u,-_.y).multiplyScalar(V),x.copy(u).multiplyScalar(_.x).addScaledVector(d,-p.x).multiplyScalar(V),a[P].add(m),a[I].add(m),a[k].add(m),l[P].add(x),l[I].add(x),l[k].add(x))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let P=0,I=R.length;P<I;++P){let k=R[P],V=k.start,F=k.count;for(let H=V,X=Math.min(t.count,V+F);H<X;H+=3)S(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let T=new st,C=new st,y=new st,g=new st;function v(P){y.fromBufferAttribute(i,P),g.copy(y);let I=a[P];T.copy(I),T.sub(y.multiplyScalar(y.dot(I))).normalize(),T.lengthSq()===0&&(Math.abs(g.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(g,T).normalize()),C.crossVectors(g,I);let V=C.dot(l[P])<0?-1:1;o.setXYZW(P,T.x,T.y,T.z,V)}for(let P=0,I=n.count;P<I;++P)h[P]&&v(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new st,r=new st,o=new st,a=new st,l=new st,h=new st,c=new st,d=new st;if(t)for(let u=0,f=t.count;u<f;u+=3){let _=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),o.fromBufferAttribute(e,m),c.subVectors(o,r),d.subVectors(i,r),c.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),h.fromBufferAttribute(n,m),a.add(c),l.add(c),h.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(p,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),d.subVectors(i,r),c.cross(d),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yi.fromBufferAttribute(t,e),yi.normalize(),t.setXYZ(e,yi.x,yi.y,yi.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,d=a.normalized,u=new h.constructor(l.length*c),f=0,_=0;for(let p=0,m=l.length;p<m;p++){a.isInterleavedBufferAttribute?f=l[p]*a.data.stride+a.offset:f=l[p]*c;for(let x=0;x<c;x++)u[_++]=h[f++]}return new Vn(u,c,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,d=h.length;c<d;c++){let u=h[c],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,u=h.length;d<u;d++){let f=h[d];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let h in i){let c=i[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],d=r[h];for(let u=0,f=d.length;u<f;u++)c.push(d[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sc=new st,Bf=new st,zf=new re,fi=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=sc.subVectors(n,e).cross(Bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(sc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zf.getNormalMatrix(t),i=this.coplanarPoint(sc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Vf=0,rs=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=us,this.side=hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=yc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jo,this.stencilZFail=jo,this.stencilZPass=jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gi=new st,rc=new st,Do=new st,No=new st,Hr=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gi.copy(this.origin).addScaledVector(this.direction,e),Gi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){rc.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),No.copy(this.origin).sub(rc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Do),a=No.dot(this.direction),l=-No.dot(Do),h=No.lengthSq(),c=Math.abs(1-o*o),d,u,f,_;if(c>0)if(d=o*l-a,u=o*a-l,_=r*c,d>=0)if(u>=-_)if(u<=_){let p=1/c;d*=p,u*=p,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+h}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;else u<=-_?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h):u<=_?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+h):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+h);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(rc).addScaledVector(Do,u),f}intersectSphere(t,e){if(t.radius<0)return null;Gi.subVectors(t.center,this.origin);let n=Gi.dot(this.direction),i=Gi.dot(Gi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(n=(t.min.x-u.x)*h,i=(t.max.x-u.x)*h):(n=(t.max.x-u.x)*h,i=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,c=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,_=e.x-o.x,p=e.y-o.y,m=e.z-o.z,x=n.x-o.x,S=n.y-o.y,R=n.z-o.z,T=Math.abs(l),C=Math.abs(h),y=Math.abs(c),g,v,P,I,k,V,F,H,X,q,N,O;if(T>=C&&T>=y?(P=l,V=d,X=_,O=x,l>=0?(g=h,v=c,I=u,k=f,F=p,H=m,q=S,N=R):(g=c,v=h,I=f,k=u,F=m,H=p,q=R,N=S)):C>=y?(P=h,V=u,X=p,O=S,h>=0?(g=c,v=l,I=f,k=d,F=m,H=_,q=R,N=x):(g=l,v=c,I=d,k=f,F=_,H=m,q=x,N=R)):(P=c,V=f,X=m,O=R,c>=0?(g=l,v=h,I=d,k=u,F=_,H=p,q=x,N=S):(g=h,v=l,I=u,k=d,F=p,H=_,q=S,N=x)),P===0)return null;let z=g/P,Y=v/P,mt=1/P,At=I-z*V,yt=k-Y*V,lt=F-z*X,_t=H-Y*X,wt=q-z*O,Ut=N-Y*O,bt=wt*_t-Ut*lt,zt=At*Ut-yt*wt,ge=lt*yt-_t*At;if(i){if(bt<0||zt<0||ge<0)return null}else if((bt<0||zt<0||ge<0)&&(bt>0||zt>0||ge>0))return null;let Vt=bt+zt+ge;if(Vt===0)return null;let oe=mt*(bt*V+zt*X+ge*O);return(Vt>0?oe<0:oe>0)?null:this.at(oe/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ei=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vh=new pe,bs=new Hr,Uo=new ss,Gh=new st,Fo=new st,Oo=new st,ko=new st,Hh=new st,Wh=new st,$h=new st,Bo=new ce,zo=new ce,Vo=new ce,oc=new Ue,Go=new Ue,Xh=new st,Ho=new st,Le=class extends Pn{constructor(t=new ni,e=new Ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Go.setScalar(0);for(let h=0,c=o.length;h<c;h++){let d=l[h];d!==0&&(oc.fromBufferAttribute(o[h],e),a?Go.addScaledVector(oc,d):Go.addScaledVector(oc.sub(n),d))}n.add(Go)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Uo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Uo,Gh)===null||bs.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(Vh.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Vh),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,p=u.length;_<p;_++){let m=u[_],x=o[m.materialIndex],S=Math.max(m.start,f.start),R=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let T=S,C=R;T<C;T+=3){let y=a.getX(T),g=a.getX(T+1),v=a.getX(T+2);i=Wo(this,x,t,n,h,c,d,y,g,v),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let _=Math.max(0,f.start),p=Math.min(a.count,f.start+f.count);for(let m=_,x=p;m<x;m+=3){let S=a.getX(m),R=a.getX(m+1),T=a.getX(m+2);i=Wo(this,o,t,n,h,c,d,S,R,T),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,p=u.length;_<p;_++){let m=u[_],x=o[m.materialIndex],S=Math.max(m.start,f.start),R=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=S,C=R;T<C;T+=3){let y=T,g=T+1,v=T+2;i=Wo(this,x,t,n,h,c,d,y,g,v),i&&(i.faceIndex=Math.floor(T/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let _=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let m=_,x=p;m<x;m+=3){let S=m,R=m+1,T=m+2;i=Wo(this,o,t,n,h,c,d,S,R,T),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Gf(s,t,e,n,i,r,o,a){let l;if(t.side===rn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===hs,a),l===null)return null;Ho.copy(a),Ho.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Ho);return h<e.near||h>e.far?null:{distance:h,point:Ho.clone(),object:s}}function Wo(s,t,e,n,i,r,o,a,l,h){s.getVertexAttribute("position",a,Fo),s.getVertexAttribute("position",l,Oo),s.getVertexAttribute("position",h,ko);let c=Gf(s,t,e,n,Fo,Oo,ko,Xh);if(c){let d=new st;zr.getBarycoord(Xh,Fo,Oo,ko,d),i&&(s.getVertexAttribute("uv",a,Bo),s.getVertexAttribute("uv",l,zo),s.getVertexAttribute("uv",h,Vo),c.uv=new ce().addScaledVector(Bo,d.x).addScaledVector(zo,d.y).addScaledVector(Vo,d.z)),r&&(s.getVertexAttribute("uv1",a,Bo),s.getVertexAttribute("uv1",l,zo),s.getVertexAttribute("uv1",h,Vo),c.uv1=new ce().addScaledVector(Bo,d.x).addScaledVector(zo,d.y).addScaledVector(Vo,d.z)),o&&(s.getVertexAttribute("normal",a,Hh),s.getVertexAttribute("normal",l,Wh),s.getVertexAttribute("normal",h,$h),c.normal=new st().addScaledVector(Hh,d.x).addScaledVector(Wh,d.y).addScaledVector($h,d.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new st,materialIndex:0};zr.getNormal(Fo,Oo,ko,u.normal),c.face=u,c.barycoord=d}return c}var Wr=class extends _n{constructor(t=null,e=1,n=1,i,r,o,a,l,h=Pe,c=Pe,d,u){super(null,o,a,l,h,c,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends Vn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new pe,qh=new pe,$o=[],Yh=new Ai,Hf=new pe,Dr=new Le,Nr=new ss,Xr=class extends Le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Yh.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(Yh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Nr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),t.ray.intersectsSphere(Nr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,qs),qh.multiplyMatrices(n,qs),Dr.matrixWorld=qh,Dr.raycast(t,$o);for(let o=0,a=$o.length;o<a;o++){let l=$o[o];l.instanceId=r,l.object=this,e.push(l)}$o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(i*this.count),i,this.count,Da,An));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ss=new ss,Wf=new ce(.5,.5),Xo=new st,os=class{constructor(t=new fi,e=new fi,n=new fi,i=new fi,r=new fi,o=new fi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],c=r[4],d=r[5],u=r[6],f=r[7],_=r[8],p=r[9],m=r[10],x=r[11],S=r[12],R=r[13],T=r[14],C=r[15];if(i[0].setComponents(h-o,f-c,x-_,C-S).normalize(),i[1].setComponents(h+o,f+c,x+_,C+S).normalize(),i[2].setComponents(h+a,f+d,x+p,C+R).normalize(),i[3].setComponents(h-a,f-d,x-p,C-R).normalize(),n)i[4].setComponents(l,u,m,T).normalize(),i[5].setComponents(h-l,f-u,x-m,C-T).normalize();else if(i[4].setComponents(h-l,f-u,x-m,C-T).normalize(),e===ti)i[5].setComponents(h+l,f+u,x+m,C+T).normalize();else if(e===er)i[5].setComponents(l,u,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(t){Ss.center.set(0,0,0);let e=Wf.distanceTo(t.center);return Ss.radius=.7071067811865476+e,Ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Xo.x=i.normal.x>0?t.max.x:t.min.x,Xo.y=i.normal.y>0?t.max.y:t.min.y,Xo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zh=new pe,fa=class s{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Zh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new os),n[i].setFromProjectionMatrix(Zh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new os),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var qr=class extends _n{constructor(t=[],e=Xi,n,i,r,o,a,l,h,c){super(t,e,n,i,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ri=class extends _n{constructor(t,e,n,i,r,o,a,l,h){super(t,e,n,i,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pi=class extends _n{constructor(t,e,n=$n,i,r,o,a=Pe,l=Pe,h,c=wi,d=1){if(c!==wi&&c!==Pi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Yr=class extends pi{constructor(t,e=$n,n=Xi,i,r,o=Pe,a=Pe,l,h=wi){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,n,i,r,o,a,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Zr=class extends _n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class s extends ni{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],d=[],u=0,f=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,i,o,2),_("x","z","y",1,-1,t,n,-e,i,o,3),_("x","y","z",1,-1,t,e,n,i,r,4),_("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(d,2));function _(p,m,x,S,R,T,C,y,g,v,P){let I=T/g,k=C/v,V=T/2,F=C/2,H=y/2,X=g+1,q=v+1,N=0,O=0,z=new st;for(let Y=0;Y<q;Y++){let mt=Y*k-F;for(let At=0;At<X;At++){let yt=At*I-V;z[p]=yt*S,z[m]=mt*R,z[x]=H,h.push(z.x,z.y,z.z),z[p]=0,z[m]=0,z[x]=y>0?1:-1,c.push(z.x,z.y,z.z),d.push(At/g),d.push(1-Y/v),N+=1}}for(let Y=0;Y<v;Y++)for(let mt=0;mt<g;mt++){let At=u+mt+X*Y,yt=u+mt+X*(Y+1),lt=u+(mt+1)+X*(Y+1),_t=u+(mt+1)+X*Y;l.push(At,yt,_t),l.push(yt,lt,_t),O+=6}a.addGroup(f,O,P),f+=O,u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Jr=class s extends ni{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new st,c=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;h.x=t*Math.cos(f),h.y=t*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Gn=class s extends ni{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),h=a+1,c=l+1,d=t/a,u=e/l,f=[],_=[],p=[],m=[];for(let x=0;x<c;x++){let S=x*u-o;for(let R=0;R<h;R++){let T=R*d-r;_.push(T,-S,0),p.push(0,0,1),m.push(R/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let S=0;S<a;S++){let R=S+h*x,T=S+h*(x+1),C=S+1+h*(x+1),y=S+1+h*x;f.push(R,T,y),f.push(T,C,y)}this.setIndex(f),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(p,3)),this.setAttribute("uv",new $e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ar=class s extends ni{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,c=[],d=new st,u=new st,f=[],_=[],p=[],m=[];for(let x=0;x<=n;x++){let S=[],R=x/n,T=o+R*a,C=t*Math.cos(T),y=Math.sqrt(t*t-C*C),g=0;x===0&&o===0?g=.5/e:x===n&&l===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let P=v/e,I=i+P*r;d.x=-y*Math.cos(I),d.y=C,d.z=y*Math.sin(I),_.push(d.x,d.y,d.z),u.copy(d).normalize(),p.push(u.x,u.y,u.z),m.push(P+g,1-R),S.push(h++)}c.push(S)}for(let x=0;x<n;x++)for(let S=0;S<e;S++){let R=c[x][S+1],T=c[x][S],C=c[x+1][S],y=c[x+1][S+1];(x!==0||o>0)&&f.push(R,T,y),(x!==n-1||l<Math.PI)&&f.push(T,C,y)}this.setIndex(f),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(p,3)),this.setAttribute("uv",new $e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ps(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Jh(i))i.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Jh(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function vn(s){let t={};for(let e=0;e<s.length;e++){let n=Ps(s[e]);for(let i in n)t[i]=n[i]}return t}function Jh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function $f(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Gc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Wu={clone:Ps,merge:vn},Xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hn=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xf,this.fragmentShader=qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=$f(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new st().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ue().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pa=class extends Hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ii=class extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ma=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ga=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ys(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function qo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var as=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xa=class extends as{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cc,endingEnd:cc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case hc:r=t,a=2*e-n;break;case uc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hc:o=t,l=2*n-e;break;case uc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,_=(n-e)/(i-e),p=_*_,m=p*_,x=-u*m+2*u*p-u*_,S=(1+u)*m+(-1.5-2*u)*p+(-.5+u)*_+1,R=(-1-f)*m+(1.5+f)*p+.5*_,T=f*m-f*p;for(let C=0;C!==a;++C)r[C]=x*o[c+C]+S*o[h+C]+R*o[l+C]+T*o[d+C];return r}},_a=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(n-e)/(i-e),d=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*d+o[l+u]*c;return r}},va=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ya=class extends as{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this.inTangents,d=this.outTangents;if(!c||!d){let _=(n-e)/(i-e),p=1-_;for(let m=0;m!==a;++m)r[m]=o[h+m]*p+o[l+m]*_;return r}let u=a*2,f=t-1;for(let _=0;_!==a;++_){let p=o[h+_],m=o[l+_],x=f*u+_*2,S=d[x],R=d[x+1],T=t*u+_*2,C=c[T],y=c[T+1],g=Zf(n,e,S,C,i);r[_]=$u(g,p,R,y,m)}return r}};function $u(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Yf(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Zf(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=$u(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Yf(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),qo(t.settings)&&(n.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case la:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break;case lc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return la;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return lc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;qo(this.settings)&&(Kh(this.settings.inTangents,t),Kh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;qo(this.settings)&&(jh(this.settings.inTangents,t),jh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Mf(i))for(let a=0,l=i.length;a!==l;++a){let h=i[a];if(isNaN(h)){Qt("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ko,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(i)l=!0;else{let d=a*n,u=d-n,f=d+n;for(let _=0;_!==n;++_){let p=e[d+_];if(p!==e[u+_]||p!==e[f+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,u=o*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,qo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Kh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function jh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=la;var ls=class extends Wn{constructor(t,e,n){super(t,e,n)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Ur;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Ma=class extends Wn{constructor(t,e,n,i){super(t,e,n,i)}};Ma.prototype.ValueTypeName="color";var ba=class extends Wn{constructor(t,e,n,i){super(t,e,n,i)}};ba.prototype.ValueTypeName="number";var Sa=class extends as{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),h=t*a;for(let c=h+a;h!==c;h+=4)ei.slerpFlat(r,0,o,h-a,o,h,l);return r}},Kr=class extends Wn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Wn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Ur;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var wa=class extends Wn{constructor(t,e,n,i){super(t,e,n,i)}};wa.prototype.ValueTypeName="vector";var Qo={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Qh(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Qh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Qh(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ta=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){a++,r===!1&&i.onStart!==void 0&&i.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,i.onProgress!==void 0&&i.onProgress(c,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){let d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,u=h.length;d<u;d+=2){let f=h[d],_=h[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xu=new Ta,lr=class{constructor(t){this.manager=t!==void 0?t:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=new WeakMap,Aa=class extends lr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Qo.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let d=Zs.get(o);d===void 0&&(d=[],Zs.set(o,d)),d.push({onLoad:e,onError:i})}return o}let a=nr("img");function l(){c(),e&&e(this);let d=Zs.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onLoad&&f.onLoad(this)}Zs.delete(this),r.manager.itemEnd(t)}function h(d){c(),i&&i(d),Qo.remove(`image:${t}`);let u=Zs.get(this)||[];for(let f=0;f<u.length;f++){let _=u[f];_.onError&&_.onError(d)}Zs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qo.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var jr=class extends lr{constructor(t){super(t)}load(t,e,n,i){let r=new _n,o=new Aa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Qr=class extends Pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},to=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ac=new pe,tu=new st,eu=new st,Ea=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tu.setFromMatrixPosition(t.matrixWorld),e.position.copy(tu),eu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(eu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(ac,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,h=i?i.y/r.y:0;t.coordinateSystem===er||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yo=new st,Zo=new ei,Mi=new st,eo=class extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yo,Zo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Yo,Zo,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,Zo,Mi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},is=new st,nu=new ce,iu=new ce,Tn=class extends eo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(is.x,is.y).multiplyScalar(-t/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-t/is.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/h,i*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ts=class extends eo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dc=class extends Ea{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cr=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new dc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Js=-90,Ks=1,hr=class extends Pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Tn(Js,Ks,t,e);i.layers=this.layers,this.add(i);let r=new Tn(Js,Ks,t,e);r.layers=this.layers,this.add(r);let o=new Tn(Js,Ks,t,e);o.layers=this.layers,this.add(o);let a=new Tn(Js,Ks,t,e);a.layers=this.layers,this.add(a);let l=new Tn(Js,Ks,t,e);l.layers=this.layers,this.add(l);let h=new Tn(Js,Ks,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=p,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,u,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ra=class extends Tn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Hc="\\[\\]\\.:\\/",Jf=new RegExp("["+Hc+"]","g"),Wc="[^"+Hc+"]",Kf="[^"+Hc.replace("\\.","")+"]",jf=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Qf=/(WCOD+)?/.source.replace("WCOD",Kf),tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),ep=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),np=new RegExp("^"+jf+Qf+tp+ep+"$"),ip=["material","materials","bones","map"],Jo=["__proto__","constructor","prototype"],fc=class{constructor(t,e,n){let i=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ke=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jf,"")}static parseTrackName(t){let e=np.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ip.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jo.includes(n)||Jo.includes(e.objectIndex)||Jo.includes(i)||Jo.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[i];if(o===void 0){let h=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+h+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=fc;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x_=new Float32Array(1);var su=new pe,ur=class{constructor(t,e,n=0,i=1/0){this.ray=new Hr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return su.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(su),this}intersectObject(t,e=!0,n=[]){return pc(t,this,n,e),n.sort(ru),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)pc(t[i],this,n,e);return n.sort(ru),n}};function ru(s,t){return s.distance-t.distance}function pc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)pc(r[o],t,e,!0)}}var mc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function $c(s,t,e,n){let i=sp(n);switch(e){case Nc:return s*t;case Da:return s*t/i.components*i.byteLength;case Na:return s*t/i.components*i.byteLength;case fs:return s*t*2/i.components*i.byteLength;case Ua:return s*t*2/i.components*i.byteLength;case Uc:return s*t*3/i.components*i.byteLength;case mi:return s*t*4/i.components*i.byteLength;case Fa:return s*t*4/i.components*i.byteLength;case ro:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ao:case lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ka:case za:return Math.max(s,16)*Math.max(t,8)/4;case Oa:case Ba:return Math.max(s,8)*Math.max(t,8)/2;case Va:case Ga:case Wa:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ha:case co:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Za:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case tl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case el:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case nl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case il:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case sl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case rl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ol:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case al:case ll:case cl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hl:case ul:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ho:case dl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sp(s){switch(s){case Ln:case Ic:return{byteLength:1,components:1};case fr:case Pc:case Dn:return{byteLength:2,components:1};case Pa:case La:return{byteLength:2,components:4};case $n:case Ia:case An:return{byteLength:4,components:1};case Lc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pd(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function op(s){let t=new WeakMap;function e(l,h){let c=l.array,d=l.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(h,f),s.bufferData(h,c,d),l.onUploadCallback();let _;if(c instanceof Float32Array)_=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)_=s.HALF_FLOAT;else if(c instanceof Uint16Array)_=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)_=s.SHORT;else if(c instanceof Uint32Array)_=s.UNSIGNED_INT;else if(c instanceof Int32Array)_=s.INT;else if(c instanceof Int8Array)_=s.BYTE;else if(c instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:_,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,h,c){let d=h.array,u=h.updateRanges;if(s.bindBuffer(c,l),u.length===0)s.bufferSubData(c,0,d);else{u.sort(i);let f=0;for(let _=1;_<u.length;_++){let p=u[f],m=u[_];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++f,u[f]=m)}u.length=f+1;for(let _=0,p=u.length;_<p;_++){let m=u[_];s.bufferSubData(c,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}h.clearUpdateRanges()}h.onUploadCallback()}function i(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(s.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:o,update:a}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lp=`#ifdef USE_ALPHAHASH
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
#endif`,cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fp=`#ifdef USE_AOMAP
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
#endif`,pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mp=`#ifdef USE_BATCHING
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
#endif`,gp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ip=`#define PI 3.141592653589793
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
} // validated`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Op=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jp=`#ifdef USE_ANISOTROPY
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,sm=`uniform sampler2D dfgLUT;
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
}`,rm=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Im=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$m=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zm=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform float backgroundBlurriness;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:ap,alphahash_pars_fragment:lp,alphamap_fragment:cp,alphamap_pars_fragment:hp,alphatest_fragment:up,alphatest_pars_fragment:dp,aomap_fragment:fp,aomap_pars_fragment:pp,batching_pars_vertex:mp,batching_vertex:gp,begin_vertex:xp,beginnormal_vertex:_p,bsdfs:vp,iridescence_fragment:yp,bumpmap_pars_fragment:Mp,clipping_planes_fragment:bp,clipping_planes_pars_fragment:Sp,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Tp,color_fragment:Ap,color_pars_fragment:Ep,color_pars_vertex:Rp,color_vertex:Cp,common:Ip,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Dp,emissivemap_fragment:Np,emissivemap_pars_fragment:Up,colorspace_fragment:Fp,colorspace_pars_fragment:Op,envmap_fragment:kp,envmap_common_pars_fragment:Bp,envmap_pars_fragment:zp,envmap_pars_vertex:Vp,envmap_physical_pars_fragment:jp,envmap_vertex:Gp,fog_vertex:Hp,fog_pars_vertex:Wp,fog_fragment:$p,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:Jp,lights_pars_begin:Kp,lights_toon_fragment:Qp,lights_toon_pars_fragment:tm,lights_phong_fragment:em,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:om,lights_fragment_end:am,lightprobes_pars_fragment:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:xm,metalnessmap_pars_fragment:_m,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:bm,morphtarget_vertex:Sm,normal_fragment_begin:wm,normal_fragment_maps:Tm,normal_pars_fragment:Am,normal_pars_vertex:Em,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Im,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Nm,packing:Um,premultiplied_alpha_fragment:Fm,project_vertex:Om,dithering_fragment:km,dithering_pars_fragment:Bm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Vm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Wm,shadowmask_pars_fragment:$m,skinbase_vertex:Xm,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:Zm,specularmap_fragment:Jm,specularmap_pars_fragment:Km,tonemapping_fragment:jm,tonemapping_pars_fragment:Qm,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:og,background_frag:ag,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:dg,depth_frag:fg,distance_vert:pg,distance_frag:mg,equirect_vert:gg,equirect_frag:xg,linedashed_vert:_g,linedashed_frag:vg,meshbasic_vert:yg,meshbasic_frag:Mg,meshlambert_vert:bg,meshlambert_frag:Sg,meshmatcap_vert:wg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Eg,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Ig,meshphysical_frag:Pg,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ng,points_frag:Ug,shadow_vert:Fg,shadow_frag:Og,sprite_vert:kg,sprite_frag:Bg},mo=class extends dn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new qr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ci(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:$i});r.uniforms.tEquirect.value=e;let o=new Le(i,r),a=e.minFilter;return e.minFilter===Cs&&(e.minFilter=sn),new hr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},xl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new Le(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Xi||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function _l(s,t,e){return new mo(s,{minFilter:Cs,generateMipmaps:t,type:Dn,colorSpace:Fr,depthBuffer:e})}function gr(s,t,e){return new Hn({name:s,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:rn,blending:$i,depthTest:!1,depthWrite:!1})}function qu(s){return gr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yu(s){return gr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zg=256,Zu=256,Vg=512,Yc=class{constructor(t){this._cubeMapGenerator=new xl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(pl(6/r),16),zg),a=Math.min(2*o,Zu),l=2/a,h=2/o,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=_l(o,!1,!1),n.texture.minFilter=sn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Gg());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(d.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Xi||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(pl(i),Zu),Vg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=_l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Gg(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Di={basic:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:vn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:vn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:vn([kt.points,kt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:vn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:vn([kt.common,kt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:vn([kt.sprite,kt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:vn([kt.common,kt.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:vn([kt.lights,kt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Di.physical={uniforms:vn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var ml={r:0,b:0,g:0},Hg=new pe,md=new re;md.set(-1,0,0,0,1,0,0,0,1);function Wg(s,t,e,n,i,r){let o=new Jt(0),a=i===!0?0:1,l,h,c=null,d=0,u=null,f=new WeakMap,_=null;function p(C){let y=C.isScene===!0?C.background:null;if(y&&y.isTexture){let g=y.mapping;(g===Xi||g===ds||g===Rs||g===so)&&C.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(C):y=t.get(y)}return y}function m(C){let y=C.background,g=f.get(C);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(C,g));let v=C.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==v){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;_===null&&(_=new Yc(s)),g.renderTarget=_.fromTexture(y,v,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function x(C){let y=!1,g=p(C);g===null?R(o,a):g&&g.isColor&&(R(g,1),y=!0);let v=s.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(C,y){let g=p(y);g&&g.isCubeTexture?(h===void 0&&(h=new Le(new Ci(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:Ps(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(md),h.material.toneMapped=ye.getTransfer(g.colorSpace)!==Te,(c!==g||d!==g.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,c=g,d=g.version,u=s.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Le(new Gn(2,2),new Hn({name:"BackgroundMaterial",uniforms:Ps(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:hs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ye.getTransfer(g.colorSpace)!==Te,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||d!==g.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,c=g,d=g.version,u=s.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,y){C.getRGB(ml,Gc(s)),e.buffers.color.setClear(ml.r,ml.g,ml.b,y,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return o},setClearColor:function(C,y=1){o.set(C),a=y,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,R(o,a)},render:x,addToRenderList:S,dispose:T}}function $g(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,o=!1;function a(k,V,F,H,X){let q=!1,N=d(k,H,F,V);r!==N&&(r=N,h(r.object)),q=f(k,H,F,X),q&&_(k,H,F,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,T(k,V,F,H),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return s.createVertexArray()}function h(k){return s.bindVertexArray(k)}function c(k){return s.deleteVertexArray(k)}function d(k,V,F,H){let X=H.wireframe===!0,q=n[V.id];q===void 0&&(q={},n[V.id]=q);let N=k.isInstancedMesh===!0?k.id:0,O=q[N];O===void 0&&(O={},q[N]=O);let z=O[F.id];z===void 0&&(z={},O[F.id]=z);let Y=z[X];return Y===void 0&&(Y=u(l()),z[X]=Y),Y}function u(k){let V=[],F=[],H=[];for(let X=0;X<e;X++)V[X]=0,F[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:F,attributeDivisors:H,object:k,attributes:{},index:null}}function f(k,V,F,H){let X=r.attributes,q=V.attributes,N=0,O=F.getAttributes();for(let z in O)if(O[z].location>=0){let mt=X[z],At=q[z];if(At===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(At=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(At=k.instanceColor)),mt===void 0||mt.attribute!==At||At&&mt.data!==At.data)return!0;N++}return r.attributesNum!==N||r.index!==H}function _(k,V,F,H){let X={},q=V.attributes,N=0,O=F.getAttributes();for(let z in O)if(O[z].location>=0){let mt=q[z];mt===void 0&&(z==="instanceMatrix"&&k.instanceMatrix&&(mt=k.instanceMatrix),z==="instanceColor"&&k.instanceColor&&(mt=k.instanceColor));let At={};At.attribute=mt,mt&&mt.data&&(At.data=mt.data),X[z]=At,N++}r.attributes=X,r.attributesNum=N,r.index=H}function p(){let k=r.newAttributes;for(let V=0,F=k.length;V<F;V++)k[V]=0}function m(k){x(k,0)}function x(k,V){let F=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;F[k]=1,H[k]===0&&(s.enableVertexAttribArray(k),H[k]=1),X[k]!==V&&(s.vertexAttribDivisor(k,V),X[k]=V)}function S(){let k=r.newAttributes,V=r.enabledAttributes;for(let F=0,H=V.length;F<H;F++)V[F]!==k[F]&&(s.disableVertexAttribArray(F),V[F]=0)}function R(k,V,F,H,X,q,N){N===!0?s.vertexAttribIPointer(k,V,F,X,q):s.vertexAttribPointer(k,V,F,H,X,q)}function T(k,V,F,H){p();let X=H.attributes,q=F.getAttributes(),N=V.defaultAttributeValues;for(let O in q){let z=q[O];if(z.location>=0){let Y=X[O];if(Y===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(Y=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(Y=k.instanceColor)),Y!==void 0){let mt=Y.normalized,At=Y.itemSize,yt=t.get(Y);if(yt===void 0)continue;let lt=yt.buffer,_t=yt.type,wt=yt.bytesPerElement,Ut=_t===s.INT||_t===s.UNSIGNED_INT||Y.gpuType===Ia;if(Y.isInterleavedBufferAttribute){let bt=Y.data,zt=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,ge=Y.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Vt=0;Vt<z.locationSize;Vt++)x(z.location+Vt,bt.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Vt=0;Vt<z.locationSize;Vt++)m(z.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let Vt=0;Vt<z.locationSize;Vt++)R(z.location+Vt,At/z.locationSize,_t,mt,zt*wt,(ge+At/z.locationSize*Vt)*wt,Ut)}else{if(Y.isInstancedBufferAttribute){for(let bt=0;bt<z.locationSize;bt++)x(z.location+bt,Y.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let bt=0;bt<z.locationSize;bt++)m(z.location+bt);s.bindBuffer(s.ARRAY_BUFFER,lt);for(let bt=0;bt<z.locationSize;bt++)R(z.location+bt,At/z.locationSize,_t,mt,At*wt,At/z.locationSize*bt*wt,Ut)}}else if(N!==void 0){let mt=N[O];if(mt!==void 0)switch(mt.length){case 2:s.vertexAttrib2fv(z.location,mt);break;case 3:s.vertexAttrib3fv(z.location,mt);break;case 4:s.vertexAttrib4fv(z.location,mt);break;default:s.vertexAttrib1fv(z.location,mt)}}}}S()}function C(){P();for(let k in n){let V=n[k];for(let F in V){let H=V[F];for(let X in H){let q=H[X];for(let N in q)c(q[N].object),delete q[N];delete H[X]}}delete n[k]}}function y(k){if(n[k.id]===void 0)return;let V=n[k.id];for(let F in V){let H=V[F];for(let X in H){let q=H[X];for(let N in q)c(q[N].object),delete q[N];delete H[X]}}delete n[k.id]}function g(k){for(let V in n){let F=n[V];for(let H in F){let X=F[H];if(X[k.id]===void 0)continue;let q=X[k.id];for(let N in q)c(q[N].object),delete q[N];delete X[k.id]}}}function v(k){for(let V in n){let F=n[V],H=k.isInstancedMesh===!0?k.id:0,X=F[H];if(X!==void 0){for(let q in X){let N=X[q];for(let O in N)c(N[O].object),delete N[O];delete X[q]}delete F[H],Object.keys(F).length===0&&delete n[V]}}}function P(){I(),o=!0,r!==i&&(r=i,h(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:p,enableAttribute:m,disableUnusedAttributes:S}}function Xg(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,c){c!==0&&(s.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function a(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let u=0;for(let f=0;f<c;f++)u+=h[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function qg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(g){return!(g!==mi&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Ln&&g!==An&&!v&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(ee("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),R=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:p,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:S,maxVaryings:R,maxFragmentUniforms:T,maxSamples:C,samples:y}}function Yg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new fi,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=c(d,u,0)},this.setState=function(d,u,f){let _=d.clippingPlanes,p=d.clipIntersection,m=d.clipShadows,x=s.get(d);if(!i||_===null||_.length===0||r&&!m)r?c(null):h();else{let S=r?0:n,R=S*4,T=x.clippingState||null;l.value=T,T=c(_,u,R,f);for(let C=0;C!==R;++C)T[C]=e[C];x.clippingState=T,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,u,f,_){let p=d!==null?d.length:0,m=null;if(p!==0){if(m=l.value,_!==!0||m===null){let x=f+p*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<x)&&(m=new Float32Array(x));for(let R=0,T=f;R!==p;++R,T+=4)o.copy(d[R]).applyMatrix4(S,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=p,t.numIntersection=0,m}}var Ju=256,Zg=3,Jg=20,gd=256,xd=16,Kg=3,jg=new st,Qg=new Jt,mr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new xl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=jg}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,p=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,p===null&&(t.background=l.getClearColor(Qg));let m=new hr(n,i,c);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=_,t.background=p,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ju,pl(t))}_fromTexture(t,e){t.mapping===Xi||t.mapping===ds?this._setSize(t.image.length===0?Ju:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=_l(t,!1,!1),n=Math.log2(t)-Zg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=_l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t0(),this._integrationMaterial=e0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/xd);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Kg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(gd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n0());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function t0(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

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
	`)}function e0(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xd}},`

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
	`)}function n0(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jg}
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
	`)}function i0(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?o(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Rs||f===so)if(t.has(u)){let _=t.get(u).texture;return a(_,u.mapping)}else{let _=u.image;if(_&&_.height>0){let p=new mo(_.height);return p.fromEquirectangularTexture(s,u),t.set(u,p),u.addEventListener("dispose",h),a(p.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,_=f===Rs||f===so,p=f===Xi||f===ds;if(_||p){let m=e.get(u),x=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new mr(s)),m=_?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return _&&S&&S.height>0||p&&S&&l(S)?(n===null&&(n=new mr(s)),m=_?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",c),m.texture):null}}}return u}function a(u,f){return f===Rs?u.mapping=Xi:f===so&&(u.mapping=ds),u}function l(u){let f=0,_=6;for(let p=0;p<_;p++)u[p]!==void 0&&f++;return f===_}function h(u){let f=u.target;f.removeEventListener("dispose",h);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function c(u){let f=u.target;f.removeEventListener("dispose",c);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function s0(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Si("WebGLRenderer: "+n+" extension not supported."),i}}}function r0(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(_=>delete i[_]);function a(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",a),delete i[_.id],o.unregister(_);let p=r.get(_);p&&(t.remove(p),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function h(_,p){return i[p.id]!==void 0||(p.addEventListener("dispose",a),i[p.id]=new WeakRef(p),o.register(p,p.id,p),e.memory.geometries++),p}function c(_){let p=_.attributes;for(let m in p)t.update(p[m],s.ARRAY_BUFFER)}function d(_){let p=_.index,m=_.attributes.position,x=0;if(m===void 0)return;let S=p!==null?p.count:m.count-1,R=m.count>=65535?Gr:Vr,T=new R(Math.ceil(S/3)*6,1),C=T.array;if(p!==null){let g=p.array;x=p.version;for(let v=0,P=0;v<S;v+=3){let I=g[v+0],k=g[v+1],V=g[v+2];C[P++]=I,C[P++]=k,C[P++]=k,C[P++]=V,C[P++]=V,C[P++]=I}}else{x=m.version;for(let g=0,v=0;g<S;g+=3){let P=g+0,I=g+1,k=g+2;C[v++]=P,C[v++]=I,C[v++]=I,C[v++]=k,C[v++]=k,C[v++]=P}}T.version=x;let y=r.get(_);y&&t.remove(y),r.set(_,T)}function u(_){let p=r.get(_);if(p){let m=_.index;m!==null&&p.version<m.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in i){let p=i[_].deref();p!==void 0&&l(p)}}return{get:h,update:c,getWireframeAttribute:u,dispose:f}}function o0(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function h(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*o,f),e.update(u,n,f))}function c(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let p=0;for(let m=0;m<f;m++)p+=u[m];e.update(p,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function a0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function l0(s,t,e){let n=new WeakMap,i=new Ue;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==d){let P=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],R=0;f===!0&&(R=1),_===!0&&(R=2),p===!0&&(R=3);let T=a.attributes.position.count*R,C=1;T>t.maxTextureSize&&(C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let y=new Float32Array(T*C*4*d),g=new kr(y,T,C,d);g.type=An,g.needsUpdate=!0;let v=R*4;for(let I=0;I<d;I++){let k=m[I],V=x[I],F=S[I],H=T*C*4*I;for(let X=0;X<k.count;X++){let q=X*v;f===!0&&(i.fromBufferAttribute(k,X),y[H+q+0]=i.x,y[H+q+1]=i.y,y[H+q+2]=i.z,y[H+q+3]=0),_===!0&&(i.fromBufferAttribute(V,X),y[H+q+4]=i.x,y[H+q+5]=i.y,y[H+q+6]=i.z,y[H+q+7]=0),p===!0&&(i.fromBufferAttribute(F,X),y[H+q+8]=i.x,y[H+q+9]=i.y,y[H+q+10]=i.z,y[H+q+11]=F.itemSize===4?i.w:1)}}u={count:d,texture:g,size:new ce(T,C)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let p=0;p<h.length;p++)f+=h[p];let _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function c0(s,t,e,n,i){let r=new WeakMap;function o(h){let c=i.render.frame,d=h.geometry,u=t.get(h,d);if(r.get(u)!==c&&(t.update(u),r.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return u}function a(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:a}}var h0={[bc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[wc]:"CINEON_TONE_MAPPING",[Tc]:"ACES_FILMIC_TONE_MAPPING",[Ec]:"AGX_TONE_MAPPING",[io]:"NEUTRAL_TONE_MAPPING",[Ac]:"CUSTOM_TONE_MAPPING"};function u0(s,t,e,n,i,r){let o=new dn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,c=new ni;c.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new $e([0,2,0,0,2,0],2));let d=new pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Le(c,d),f=new Ts(-1,1,1,-1,0,1),_=null,p=null,m=!1,x,S=null,R=[],T=!1,C=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let v=0;v<R.length;v++){let P=R[v];P.setSize&&P.setSize(y,g)}},this.setEffects=function(y){R=y,T=R.length>0&&R[0].isRenderPass===!0;let g=o.width,v=o.height;R.length>0&&a===null&&(a=new dn(g,v,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),l=new dn(g,v,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&R.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&h===null&&(h=new pi(g,v),r===!0&&(h.format=Pi,h.type=Is)),o.dispose(),o.depthTexture=P?h:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<R.length;I++){let k=R[I];k.setSize&&k.setSize(g,v),P&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(h)}},this.begin=function(y,g){if(m||y.toneMapping===Ii&&R.length===0)return!1;if(S=g,g!==null){let v=g.width,P=g.height;(o.width!==v||o.height!==P)&&this.setSize(v,P)}return T===!1&&y.setRenderTarget(o),x=y.toneMapping,y.toneMapping=Ii,!0},this.hasRenderPass=function(){return T},this.end=function(y){y.toneMapping=x,m=!0;let g=performance.now(),v=(g-C)/1e3;C=g;let P=o,I=a;for(let k=0;k<R.length;k++){let V=R[k];V.enabled!==!1&&(V.render(y,I,P,v),V.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(_!==y.outputColorSpace||p!==y.toneMapping){_=y.outputColorSpace,p=y.toneMapping,d.defines={},ye.getTransfer(_)===Te&&(d.defines.SRGB_TRANSFER="");let k=h0[p];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(S),y.render(u,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}var _d=new _n,vd=new pi(1,1),yd=new Yr(1),Md=new kr,bd=new da,Sd=new qr,Ku=[],ju=[],Qu=new Float32Array(16),td=new Float32Array(9),ed=new Float32Array(4);function xr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ku[i];if(r===void 0&&(r=new Float32Array(i),Ku[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Qe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function tn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function yl(s,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function d0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function f0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2fv(this.addr,t),tn(e,t)}}function p0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;s.uniform3fv(this.addr,t),tn(e,t)}}function m0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4fv(this.addr,t),tn(e,t)}}function g0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;ed.set(n),s.uniformMatrix2fv(this.addr,!1,ed),tn(e,n)}}function x0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;td.set(n),s.uniformMatrix3fv(this.addr,!1,td),tn(e,n)}}function _0(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;Qu.set(n),s.uniformMatrix4fv(this.addr,!1,Qu),tn(e,n)}}function v0(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2iv(this.addr,t),tn(e,t)}}function M0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3iv(this.addr,t),tn(e,t)}}function b0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4iv(this.addr,t),tn(e,t)}}function S0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function w0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;s.uniform2uiv(this.addr,t),tn(e,t)}}function T0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;s.uniform3uiv(this.addr,t),tn(e,t)}}function A0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;s.uniform4uiv(this.addr,t),tn(e,t)}}function Ml(s){return s.version===0&&(s.compareFunction=kc,s.needsUpdate=!0),s}function E0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Ml(vd):r=_d,e.setTexture2D(t||r,i)}function R0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||bd,i)}function C0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Ml(yd):r=Sd,e.setTextureCube(t||r,i)}function I0(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Md,i)}function P0(s){switch(s){case 5126:return d0;case 35664:return f0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return x0;case 35676:return _0;case 5124:case 35670:return v0;case 35667:case 35671:return y0;case 35668:case 35672:return M0;case 35669:case 35673:return b0;case 5125:return S0;case 36294:return w0;case 36295:return T0;case 36296:return A0;case 35678:case 36198:case 36298:case 36306:case 35682:return E0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return I0}}function L0(s,t){s.uniform1fv(this.addr,t)}function D0(s,t){let e=xr(t,this.size,2);s.uniform2fv(this.addr,e)}function N0(s,t){let e=xr(t,this.size,3);s.uniform3fv(this.addr,e)}function U0(s,t){let e=xr(t,this.size,4);s.uniform4fv(this.addr,e)}function F0(s,t){let e=xr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function O0(s,t){let e=xr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function k0(s,t){let e=xr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function B0(s,t){s.uniform1iv(this.addr,t)}function z0(s,t){s.uniform2iv(this.addr,t)}function V0(s,t){s.uniform3iv(this.addr,t)}function G0(s,t){s.uniform4iv(this.addr,t)}function H0(s,t){s.uniform1uiv(this.addr,t)}function W0(s,t){s.uniform2uiv(this.addr,t)}function $0(s,t){s.uniform3uiv(this.addr,t)}function X0(s,t){s.uniform4uiv(this.addr,t)}function q0(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Ml(vd):o=_d;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Y0(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||bd,r[o])}function Z0(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Ml(yd):o=Sd;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function J0(s,t,e){let n=this.cache,i=t.length,r=yl(e,i);Qe(n,r)||(s.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Md,r[o])}function K0(s){switch(s){case 5126:return L0;case 35664:return D0;case 35665:return N0;case 35666:return U0;case 35674:return F0;case 35675:return O0;case 35676:return k0;case 5124:case 35670:return B0;case 35667:case 35671:return z0;case 35668:case 35672:return V0;case 35669:case 35673:return G0;case 5125:return H0;case 36294:return W0;case 36295:return $0;case 36296:return X0;case 35678:case 36198:case 36298:case 36306:case 35682:return q0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return J0}}var Zc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=P0(e.type)}},Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K0(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Xc=/(\w+)(\])?(\[|\.)?/g;function nd(s,t){s.seq.push(t),s.map[t.id]=t}function j0(s,t,e){let n=s.name,i=n.length;for(Xc.lastIndex=0;;){let r=Xc.exec(n),o=Xc.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===i){nd(e,h===void 0?new Zc(a,s,t):new Jc(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new Kc(a),nd(e,d)),e=d}}}var pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);j0(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function id(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Q0=37297,tx=0;function ex(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sd=new re;function nx(s){ye._getMatrix(sd,ye.workingColorSpace,s);let t=`mat3( ${sd.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(s)){case Or:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function rd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ex(s.getShaderSource(t),a)}else return r}function ix(s,t){let e=nx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sx={[bc]:"Linear",[Sc]:"Reinhard",[wc]:"Cineon",[Tc]:"ACESFilmic",[Ec]:"AgX",[io]:"Neutral",[Ac]:"Custom"};function rx(s,t){let e=sx[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gl=new st;function ox(){ye.getLuminanceCoefficients(gl);let s=gl.x.toFixed(4),t=gl.y.toFixed(4),e=gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function lx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function cx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function po(s){return s!==""}function od(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ad(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function jc(s){return s.replace(hx,ux)}function ux(s,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return jc(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(s){return s.replace(dx,fx)}function fx(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function cd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var px={[As]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};function mx(s){return px[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gx={[ds]:"ENVMAP_MODE_REFRACTION"};function xx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":gx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _x={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[Eu]:"ENVMAP_BLENDING_MIX",[Ru]:"ENVMAP_BLENDING_ADD"};function vx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":_x[s.combine]||"ENVMAP_BLENDING_NONE"}function yx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=mx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=xx(e),d=vx(e),u=ax(e),f=lx(r),_=i.createProgram(),p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(po).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(po).join(`
`),m.length>0&&(m+=`
`)):(p=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),m=[cd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?me.tonemapping_pars_fragment:"",e.toneMapping!==Ii?rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),ox(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(po).join(`
`)),o=jc(o),o=od(o,e),o=ad(o,e),a=jc(a),a=od(a,e),a=ad(a,e),o=ld(o),a=ld(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=x+p+o,R=x+m+a,T=id(i,i.VERTEX_SHADER,S),C=id(i,i.FRAGMENT_SHADER,R);i.attachShader(_,T),i.attachShader(_,C),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function y(I){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(_)||"",V=i.getShaderInfoLog(T)||"",F=i.getShaderInfoLog(C)||"",H=k.trim(),X=V.trim(),q=F.trim(),N=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,C);else{let z=rd(i,T,"vertex"),Y=rd(i,C,"fragment");Qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+z+`
`+Y)}else H!==""?ee("WebGLProgram: Program Info Log:",H):(X===""||q==="")&&(O=!1);O&&(I.diagnostics={runnable:N,programLog:H,vertexShader:{log:X,prefix:p},fragmentShader:{log:q,prefix:m}})}i.deleteShader(T),i.deleteShader(C),g=new pr(i,_),v=cx(i,_)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let v;this.getAttributes=function(){return v===void 0&&y(this),v};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(_,Q0)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=C,this}var Mx=0,Qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new th(t),e.set(t,n)),n}},th=class{constructor(t){this.id=Mx++,this.code=t,this.usedTimes=0}};function bx(s){return s===fs||s===co||s===ho}function Sx(s,t,e,n,i,r){let o=new rr,a=new Qc,l=new Set,h=[],c=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function _(g,v,P,I,k,V){let F=I.fog,H=k.geometry,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,N=t.get(g.envMap||X,q),O=u[g.type],z=n.precision;g.precision!==null&&(z=n.getMaxPrecision(g.precision),z!==g.precision&&ee("WebGLProgram.getParameters:",g.precision,"not supported, using",z,"instead."));let Y=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,mt=Y!==void 0?Y.length:0,At=0;H.morphAttributes.position!==void 0&&(At=1),H.morphAttributes.normal!==void 0&&(At=2),H.morphAttributes.color!==void 0&&(At=3);let yt,lt,_t,wt;if(O){let Dt=Di[O];yt=Dt.vertexShader,lt=Dt.fragmentShader}else{yt=g.vertexShader,lt=g.fragmentShader;let Dt=a.getVertexShaderStage(g),le=a.getFragmentShaderStage(g);a.update(g,Dt,le),_t=Dt.id,wt=le.id}let Ut=s.getRenderTarget(),bt=s.state.buffers.depth.getReversed(),zt=k.isInstancedMesh===!0,ge=k.isBatchedMesh===!0,Vt=!!g.map,oe=!!g.matcap,ue=!!N,te=ue&&N.isPMREMTexture===!0,Fe=!!g.aoMap,ve=!!g.lightMap,ze=!!g.bumpMap&&g.wireframe===!1,ne=!!g.normalMap,De=!!g.displacementMap,Ie=!!g.emissiveMap,Be=!!g.metalnessMap,Se=!!g.roughnessMap,Ve=g.anisotropy>0,M=g.clearcoat>0,G=g.diffuseRoughness>0,et=g.dispersion>0,J=g.retroreflectivity>0,B=g.iridescence>0,ut=g.sheen>0,at=g.transmission>0,ct=Ve&&!!g.anisotropyMap,w=M&&!!g.clearcoatMap,b=M&&!!g.clearcoatNormalMap,D=M&&!!g.clearcoatRoughnessMap,j=G&&!!g.diffuseRoughnessMap,Z=B&&!!g.iridescenceMap,ot=B&&!!g.iridescenceThicknessMap,ht=ut&&!!g.sheenColorMap,it=ut&&!!g.sheenRoughnessMap,nt=!!g.specularMap,ft=!!g.specularColorMap,Mt=!!g.specularIntensityMap,U=at&&!!g.transmissionMap,rt=at&&!!g.thicknessMap,dt=!!g.gradientMap,vt=!!g.alphaMap,Et=g.alphaTest>0,Pt=!!g.alphaHash,Kt=!!g.extensions,pt=Ii;g.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(pt=s.toneMapping);let se=te?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ht={shaderID:O,shaderType:g.type,shaderName:g.name,vertexShader:yt,fragmentShader:lt,defines:g.defines,customVertexShaderID:_t,customFragmentShaderID:wt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:z,batching:ge,batchingColor:ge&&k._colorsTexture!==null,instancing:zt,instancingColor:zt&&k.instanceColor!==null,instancingMorph:zt&&k.morphTexture!==null,outputColorSpace:Ut===null?s.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Vt,matcap:oe,envMap:ue,envMapMode:ue&&N.mapping,envMapPMREM:te,envMapMaxLod:te?se.length-1:null,envMapSize:te?se[0].width:null,aoMap:Fe,lightMap:ve,bumpMap:ze,normalMap:ne,displacementMap:De,emissiveMap:Ie,normalMapObjectSpace:ne&&g.normalMapType===Pu,normalMapTangentSpace:ne&&g.normalMapType===fl,packedNormalMap:ne&&g.normalMapType===fl&&bx(g.normalMap.format),metalnessMap:Be,roughnessMap:Se,anisotropy:Ve,anisotropyMap:ct,clearcoat:M,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:D,diffuseRoughness:G,diffuseRoughnessMap:j,dispersion:et,retroreflection:J,iridescence:B,iridescenceMap:Z,iridescenceThicknessMap:ot,sheen:ut,sheenColorMap:ht,sheenRoughnessMap:it,specularMap:nt,specularColorMap:ft,specularIntensityMap:Mt,transmission:at,transmissionMap:U,thicknessMap:rt,gradientMap:dt,opaque:g.transparent===!1&&g.blending===us&&g.alphaToCoverage===!1,alphaMap:vt,alphaTest:Et,alphaHash:Pt,combine:g.combine,mapUv:Vt&&f(g.map.channel),aoMapUv:Fe&&f(g.aoMap.channel),lightMapUv:ve&&f(g.lightMap.channel),bumpMapUv:ze&&f(g.bumpMap.channel),normalMapUv:ne&&f(g.normalMap.channel),displacementMapUv:De&&f(g.displacementMap.channel),emissiveMapUv:Ie&&f(g.emissiveMap.channel),metalnessMapUv:Be&&f(g.metalnessMap.channel),roughnessMapUv:Se&&f(g.roughnessMap.channel),anisotropyMapUv:ct&&f(g.anisotropyMap.channel),clearcoatMapUv:w&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:D&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(g.sheenRoughnessMap.channel),specularMapUv:nt&&f(g.specularMap.channel),specularColorMapUv:ft&&f(g.specularColorMap.channel),specularIntensityMapUv:Mt&&f(g.specularIntensityMap.channel),transmissionMapUv:U&&f(g.transmissionMap.channel),thicknessMapUv:rt&&f(g.thicknessMap.channel),alphaMapUv:vt&&f(g.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ne||Ve),vertexNormals:!!H.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(Vt||vt),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||H.attributes.normal===void 0&&ne===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:bt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:At,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:pt,decodeVideoTexture:Vt&&g.map.isVideoTexture===!0&&ye.getTransfer(g.map.colorSpace)===Te,decodeVideoTextureEmissive:Ie&&g.emissiveMap.isVideoTexture===!0&&ye.getTransfer(g.emissiveMap.colorSpace)===Te,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===si,flipSided:g.side===rn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&g.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function p(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)v.push(P),v.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(v,g),x(v,g)),v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function x(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function S(g){let v=u[g.type],P;if(v){let I=Di[v];P=Wu.clone(I.uniforms)}else P=g.uniforms;return P}function R(g,v){let P=c.get(v);return P!==void 0?++P.usedTimes:(P=new yx(s,v,g,i),h.push(P),c.set(v,P)),P}function T(g){if(--g.usedTimes===0){let v=h.indexOf(g);h[v]=h[h.length-1],h.pop(),c.delete(g.cacheKey),g.destroy()}}function C(g){a.remove(g)}function y(){a.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:S,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:y}}function wx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Tx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function hd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ud(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,_,p,m,x){let S=s[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:_,materialVariant:o(u),groupOrder:p,renderOrder:u.renderOrder,z:m,group:x},s[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=_,S.materialVariant=o(u),S.groupOrder=p,S.renderOrder=u.renderOrder,S.z=m,S.group=x),t++,S}function l(u,f,_,p,m,x,S){S.reversedDepth===!0&&(m=-m);let R=a(u,f,_,p,m,x);_.transmission>0?n.push(R):_.transparent===!0?i.push(R):e.push(R)}function h(u,f,_,p,m,x){let S=a(u,f,_,p,m,x);_.transmission>0?n.unshift(S):_.transparent===!0?i.unshift(S):e.unshift(S)}function c(u,f){e.length>1&&e.sort(u||Tx),n.length>1&&n.sort(f||hd),i.length>1&&i.sort(f||hd)}function d(){for(let u=t,f=s.length;u<f;u++){let _=s[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:h,finish:d,sort:c}}function Ax(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new ud,s.set(n,[o])):i>=r.length?(o=new ud,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ex(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new st,color:new Jt};break;case"SpotLight":e={position:new st,direction:new st,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new st,halfWidth:new st,halfHeight:new st};break}return s[t.id]=e,e}}}function Rx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Cx=0;function Ix(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Px(s){let t=new Ex,e=Rx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new st,r=new pe,o=new pe;function a(h){let c=0,d=0,u=0,f=0,_=0,p=0,m=0,x=0,S=0,R=0,T=0,C=0,y=0,g=0,v=0,P=0;h.sort(Ix);for(let k=0,V=h.length;k<V;k++){let F=h[k],H=F.color,X=F.intensity,q=F.distance,N=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===fs?N=F.shadow.map.texture:N=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)c+=H.r*X,d+=H.g*X,u+=H.b*X;else if(F.isSunLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let z=F.shadow,Y=e.get(F);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[_]=Y,n.sunShadowMap[_]=N;let mt=z.getViewportCount();for(let At=0;At<mt;At++)n.sunShadowMatrix[p+At]=z.getMatrix(At),n.sunShadowCascade[p+At]=z._cascadeData[At];p+=mt,_++}n.sun[f]=O,f++}else if(F.isDirectionalLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let z=F.shadow,Y=e.get(F);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=F.shadow.matrix,C++}n.directional[m]=O,m++}else if(F.isSpotLight){let O=t.get(F);O.position.setFromMatrixPosition(F.matrixWorld),O.color.copy(H).multiplyScalar(X),O.distance=q,O.coneCos=Math.cos(F.angle),O.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),O.decay=F.decay,n.spot[S]=O;let z=F.shadow;if(F.map&&(n.spotLightMap[v]=F.map,v++,z.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[S]=z.matrix,F.castShadow){let Y=e.get(F);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,n.spotShadow[S]=Y,n.spotShadowMap[S]=N,g++}S++}else if(F.isRectAreaLight){let O=t.get(F);O.color.copy(H).multiplyScalar(X),O.halfWidth.set(F.width*.5,0,0),O.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=O,R++}else if(F.isPointLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),O.distance=F.distance,O.decay=F.decay,F.castShadow){let z=F.shadow,Y=e.get(F);Y.shadowIntensity=z.intensity,Y.shadowBias=z.bias,Y.shadowNormalBias=z.normalBias,Y.shadowRadius=z.radius,Y.shadowMapSize=z.mapSize,Y.shadowCameraNear=z.camera.near,Y.shadowCameraFar=z.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=F.shadow.matrix,y++}n.point[x]=O,x++}else if(F.isHemisphereLight){let O=t.get(F);O.skyColor.copy(F.color).multiplyScalar(X),O.groundColor.copy(F.groundColor).multiplyScalar(X),n.hemi[T]=O,T++}}R>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==x||I.spotLength!==S||I.rectAreaLength!==R||I.hemiLength!==T||I.numSunShadows!==_||I.numDirectionalShadows!==C||I.numPointShadows!==y||I.numSpotShadows!==g||I.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=m,n.spot.length=S,n.rectArea.length=R,n.point.length=x,n.hemi.length=T,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+v-P,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=P,I.sunLength=f,I.directionalLength=m,I.pointLength=x,I.spotLength=S,I.rectAreaLength=R,I.hemiLength=T,I.numSunShadows=_,I.numDirectionalShadows=C,I.numPointShadows=y,I.numSpotShadows=g,I.numSpotMaps=v,n.version=Cx++)}function l(h,c){let d=0,u=0,f=0,_=0,p=0,m=0,x=c.matrixWorldInverse;for(let S=0,R=h.length;S<R;S++){let T=h[S];if(T.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(x),d++}else if(T.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(x),u++}else if(T.isSpotLight){let C=n.spot[_];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(i),C.direction.transformDirection(x),_++}else if(T.isRectAreaLight){let C=n.rectArea[p];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(x),o.identity(),r.copy(T.matrixWorld),r.premultiply(x),o.extractRotation(r),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),p++}else if(T.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(x),f++}else if(T.isHemisphereLight){let C=n.hemi[m];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function dd(s){let t=new Px(s),e=[],n=[],i=[];function r(d){c.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Lx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new dd(s),t.set(i,[a])):r>=o.length?(a=new dd(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
}`,Ux=[new st(1,0,0),new st(-1,0,0),new st(0,1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1)],Fx=[new st(0,-1,0),new st(0,-1,0),new st(0,0,1),new st(0,0,-1),new st(0,-1,0),new st(0,-1,0)],fd=new pe,fo=new st,qc=new st;function Ox(s,t,e){let n=new os,i=new ce,r=new ce,o=new Ue,a=new ma,l=new ga,h={},c=e.maxTextureSize,d={[hs]:rn,[rn]:hs,[si]:si},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Dx,fragmentShader:Nx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let _=new ni;_.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let p=new Le(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let x=this.type;this.render=function(y,g,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===lu&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let P=s.getRenderTarget(),I=s.getActiveCubeFace(),k=s.getActiveMipmapLevel(),V=s.state;V.setBlending($i),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let F=x!==this.type;F&&g.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(X=>X.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,X=y.length;H<X;H++){let q=y[H],N=q.shadow;if(N===void 0){ee("WebGLShadowMap:",q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);let O=N.getFrameExtents();i.multiply(O),r.copy(N.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/O.x),i.x=r.x*O.x,N.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/O.y),i.y=r.y*O.y,N.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(N.camera._reversedDepth=z,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===dr){if(q.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new dn(i.x,i.y,{format:fs,type:Dn,minFilter:sn,magFilter:sn,generateMipmaps:!1}),N.map.texture.name=q.name+".shadowMap",N.map.depthTexture=new pi(i.x,i.y,An),N.map.depthTexture.name=q.name+".shadowMapDepth",N.map.depthTexture.format=wi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Pe,N.map.depthTexture.magFilter=Pe}else q.isPointLight?(N.map=new mo(i.x),N.map.depthTexture=new Yr(i.x,$n)):(N.map=new dn(i.x,i.y),N.map.depthTexture=new pi(i.x,i.y,$n)),N.map.depthTexture.name=q.name+".shadowMap",N.map.depthTexture.format=wi,this.type===As?(N.map.depthTexture.compareFunction=z?Oc:Fc,N.map.depthTexture.minFilter=sn,N.map.depthTexture.magFilter=sn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Pe,N.map.depthTexture.magFilter=Pe);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==i.x||N.map.height!==i.y)&&N.map.setSize(i.x,i.y);let Y=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();q.isPointLight!==!0&&N.updateMatrices(q,v);let mt=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:v.layers;for(let At=0;At<Y;At++){let yt=N.getCamera(At);if(q.isPointLight){let lt=N.camera,_t=N.matrix,wt=q.distance||lt.far;wt!==lt.far&&(lt.far=wt,lt.updateProjectionMatrix()),fo.setFromMatrixPosition(q.matrixWorld),lt.position.copy(fo),qc.copy(lt.position),qc.add(Ux[At]),lt.up.copy(Fx[At]),lt.lookAt(qc),lt.updateMatrixWorld(),_t.makeTranslation(-fo.x,-fo.y,-fo.z),fd.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),N._frustum.setFromProjectionMatrix(fd,lt.coordinateSystem,lt.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)s.setRenderTarget(N.map,At),s.clear();else{At===0&&(s.setRenderTarget(N.map),s.clear());let lt=N.getViewport(At);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),V.viewport(o)}n=N.getFrustum(At),T(g,v,yt,q,mt,this.type)}N.isPointLightShadow!==!0&&this.type===dr&&S(N,v),N.needsUpdate=!1}x=this.type,m.needsUpdate=!1,s.setRenderTarget(P,I,k)};function S(y,g){let v=t.update(p);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null?y.mapPass=new dn(i.x,i.y,{format:fs,type:Dn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(g,null,v,u,p,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(g,null,v,f,p,null)}function R(y,g,v,P){let I=null,k=v.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(k!==void 0)I=k;else if(I=v.isPointLight===!0?l:a,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let V=I.uuid,F=g.uuid,H=h[V];H===void 0&&(H={},h[V]=H);let X=H[F];X===void 0&&(X=I.clone(),H[F]=X,g.addEventListener("dispose",C)),I=X}if(I.visible=g.visible,I.wireframe=g.wireframe,P===dr?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:d[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=s.properties.get(I);V.light=v}return I}function T(y,g,v,P,I,k){if(y.visible===!1)return;if(y.layers.test(I)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&k===dr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,y.matrixWorld);let H=t.update(y),X=y.material;if(Array.isArray(X)){let q=H.groups;for(let N=0,O=q.length;N<O;N++){let z=q[N],Y=X[z.materialIndex];if(Y&&Y.visible){let mt=R(y,Y,P,k);y.onBeforeShadow(s,y,g,v,H,mt,z),s.renderBufferDirect(v,null,H,mt,y,z),y.onAfterShadow(s,y,g,v,H,mt,z)}}}else if(X.visible){let q=R(y,X,P,k);y.onBeforeShadow(s,y,g,v,H,q,null),s.renderBufferDirect(v,null,H,q,y,null),y.onAfterShadow(s,y,g,v,H,q,null)}}let F=y.children;for(let H=0,X=F.length;H<X;H++)T(F[H],g,v,P,I,k)}function C(y){y.target.removeEventListener("dispose",C);for(let v in h){let P=h[v],I=y.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function kx(s,t){function e(){let U=!1,rt=new Ue,dt=null,vt=new Ue(0,0,0,0);return{setMask:function(Et){dt!==Et&&!U&&(s.colorMask(Et,Et,Et,Et),dt=Et)},setLocked:function(Et){U=Et},setClear:function(Et,Pt,Kt,pt,se){se===!0&&(Et*=pt,Pt*=pt,Kt*=pt),rt.set(Et,Pt,Kt,pt),vt.equals(rt)===!1&&(s.clearColor(Et,Pt,Kt,pt),vt.copy(rt))},reset:function(){U=!1,dt=null,vt.set(-1,0,0,0)}}}function n(){let U=!1,rt=!1,dt=null,vt=null,Et=null;return{setReversed:function(Pt){if(rt!==Pt){let Kt=t.get("EXT_clip_control");Pt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),rt=Pt;let pt=Et;Et=null,this.setClear(pt)}},getReversed:function(){return rt},setTest:function(Pt){Pt?bt(s.DEPTH_TEST):zt(s.DEPTH_TEST)},setMask:function(Pt){dt!==Pt&&!U&&(s.depthMask(Pt),dt=Pt)},setFunc:function(Pt){if(rt&&(Pt=Gu[Pt]),vt!==Pt){switch(Pt){case ta:s.depthFunc(s.NEVER);break;case ea:s.depthFunc(s.ALWAYS);break;case na:s.depthFunc(s.LESS);break;case Qs:s.depthFunc(s.LEQUAL);break;case ia:s.depthFunc(s.EQUAL);break;case sa:s.depthFunc(s.GEQUAL);break;case ra:s.depthFunc(s.GREATER);break;case oa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}vt=Pt}},setLocked:function(Pt){U=Pt},setClear:function(Pt){Et!==Pt&&(Et=Pt,rt&&(Pt=1-Pt),s.clearDepth(Pt))},reset:function(){U=!1,dt=null,vt=null,Et=null,rt=!1}}}function i(){let U=!1,rt=null,dt=null,vt=null,Et=null,Pt=null,Kt=null,pt=null,se=null;return{setTest:function(Ht){U||(Ht?bt(s.STENCIL_TEST):zt(s.STENCIL_TEST))},setMask:function(Ht){rt!==Ht&&!U&&(s.stencilMask(Ht),rt=Ht)},setFunc:function(Ht,Dt,le){(dt!==Ht||vt!==Dt||Et!==le)&&(s.stencilFunc(Ht,Dt,le),dt=Ht,vt=Dt,Et=le)},setOp:function(Ht,Dt,le){(Pt!==Ht||Kt!==Dt||pt!==le)&&(s.stencilOp(Ht,Dt,le),Pt=Ht,Kt=Dt,pt=le)},setLocked:function(Ht){U=Ht},setClear:function(Ht){se!==Ht&&(s.clearStencil(Ht),se=Ht)},reset:function(){U=!1,rt=null,dt=null,vt=null,Et=null,Pt=null,Kt=null,pt=null,se=null}}}let r=new e,o=new n,a=new i,l={},h=new WeakMap,c={},d={},u={},f=new WeakMap,_=[],p=null,m=!1,x=null,S=null,R=null,T=null,C=null,y=null,g=null,v=new Jt(0,0,0),P=0,I=!1,k=null,V=null,F=null,H=null,X=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=O>=2);let Y=null,mt={},At=s.getParameter(s.SCISSOR_BOX),yt=s.getParameter(s.VIEWPORT),lt=new Ue().fromArray(At),_t=new Ue().fromArray(yt);function wt(U,rt,dt,vt){let Et=new Uint8Array(4),Pt=s.createTexture();s.bindTexture(U,Pt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<dt;Kt++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,vt,0,s.RGBA,s.UNSIGNED_BYTE,Et):s.texImage2D(rt+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Et);return Pt}let Ut={};Ut[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),Ut[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ut[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),bt(s.DEPTH_TEST),o.setFunc(Qs),ne(!1),De(gc),bt(s.CULL_FACE),ve($i);function bt(U){c[U]!==!0&&(s.enable(U),c[U]=!0)}function zt(U){c[U]!==!1&&(s.disable(U),c[U]=!1)}function ge(U,rt){return U===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===rt&&u[s.READ_FRAMEBUFFER]===rt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,rt),u[s.DRAW_FRAMEBUFFER]=rt,u[s.READ_FRAMEBUFFER]=rt,!0):u[U]===rt?!1:(s.bindFramebuffer(U,rt),u[U]=rt,!0)}function Vt(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),u[U]||null}function oe(U,rt){let dt=_,vt=!1;if(U){dt=f.get(rt),dt===void 0&&(dt=[],f.set(rt,dt));let Et=U.textures;if(dt.length!==Et.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let Pt=0,Kt=Et.length;Pt<Kt;Pt++)dt[Pt]=s.COLOR_ATTACHMENT0+Pt;dt.length=Et.length,vt=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,vt=!0);vt&&s.drawBuffers(dt)}function ue(U){return p!==U?(s.useProgram(U),p=U,!0):!1}let te={[Es]:s.FUNC_ADD,[hu]:s.FUNC_SUBTRACT,[uu]:s.FUNC_REVERSE_SUBTRACT};te[du]=s.MIN,te[fu]=s.MAX;let Fe={[pu]:s.ZERO,[mu]:s.ONE,[gu]:s.SRC_COLOR,[vc]:s.SRC_ALPHA,[bu]:s.SRC_ALPHA_SATURATE,[yu]:s.DST_COLOR,[_u]:s.DST_ALPHA,[xu]:s.ONE_MINUS_SRC_COLOR,[yc]:s.ONE_MINUS_SRC_ALPHA,[Mu]:s.ONE_MINUS_DST_COLOR,[vu]:s.ONE_MINUS_DST_ALPHA,[Su]:s.CONSTANT_COLOR,[wu]:s.ONE_MINUS_CONSTANT_COLOR,[Tu]:s.CONSTANT_ALPHA,[Au]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(U,rt,dt,vt,Et,Pt,Kt,pt,se,Ht){if(U===$i){m===!0&&(zt(s.BLEND),m=!1);return}if(m===!1&&(bt(s.BLEND),m=!0),U!==cu){if(U!==x||Ht!==I){if((S!==Es||C!==Es)&&(s.blendEquation(s.FUNC_ADD),S=Es,C=Es),Ht)switch(U){case us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case no:s.blendFunc(s.ONE,s.ONE);break;case xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _c:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",U);break}else switch(U){case us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case no:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xc:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",U);break}R=null,T=null,y=null,g=null,v.set(0,0,0),P=0,x=U,I=Ht}return}Et=Et||rt,Pt=Pt||dt,Kt=Kt||vt,(rt!==S||Et!==C)&&(s.blendEquationSeparate(te[rt],te[Et]),S=rt,C=Et),(dt!==R||vt!==T||Pt!==y||Kt!==g)&&(s.blendFuncSeparate(Fe[dt],Fe[vt],Fe[Pt],Fe[Kt]),R=dt,T=vt,y=Pt,g=Kt),(pt.equals(v)===!1||se!==P)&&(s.blendColor(pt.r,pt.g,pt.b,se),v.copy(pt),P=se),x=U,I=!1}function ze(U,rt){U.side===si?zt(s.CULL_FACE):bt(s.CULL_FACE);let dt=U.side===rn;rt&&(dt=!dt),ne(dt),U.blending===us&&U.transparent===!1?ve($i):ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let vt=U.stencilWrite;a.setTest(vt),vt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?bt(s.SAMPLE_ALPHA_TO_COVERAGE):zt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){k!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),k=U)}function De(U){U!==ou?(bt(s.CULL_FACE),U!==V&&(U===gc?s.cullFace(s.BACK):U===au?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):zt(s.CULL_FACE),V=U}function Ie(U){U!==F&&(N&&s.lineWidth(U),F=U)}function Be(U,rt,dt){U?(bt(s.POLYGON_OFFSET_FILL),(H!==rt||X!==dt)&&(H=rt,X=dt,o.getReversed()&&(rt=-rt,dt=-dt),s.polygonOffset(rt,dt))):zt(s.POLYGON_OFFSET_FILL)}function Se(U){U?bt(s.SCISSOR_TEST):zt(s.SCISSOR_TEST)}function Ve(U){U===void 0&&(U=s.TEXTURE0+q-1),Y!==U&&(s.activeTexture(U),Y=U)}function M(U,rt,dt){dt===void 0&&(Y===null?dt=s.TEXTURE0+q-1:dt=Y);let vt=mt[dt];vt===void 0&&(vt={type:void 0,texture:void 0},mt[dt]=vt),(vt.type!==U||vt.texture!==rt)&&(Y!==dt&&(s.activeTexture(dt),Y=dt),s.bindTexture(U,rt||Ut[U]),vt.type=U,vt.texture=rt)}function G(){let U=mt[Y];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function et(){try{s.compressedTexImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function J(){try{s.compressedTexImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function B(){try{s.texSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ut(){try{s.texSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function at(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ct(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function w(){try{s.texStorage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function b(){try{s.texStorage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function D(){try{s.texImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function j(){try{s.texImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Z(U){return d[U]!==void 0?d[U]:s.getParameter(U)}function ot(U,rt){d[U]!==rt&&(s.pixelStorei(U,rt),d[U]=rt)}function ht(U){lt.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),lt.copy(U))}function it(U){_t.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),_t.copy(U))}function nt(U,rt){let dt=h.get(rt);dt===void 0&&(dt=new WeakMap,h.set(rt,dt));let vt=dt.get(U);vt===void 0&&(vt=s.getUniformBlockIndex(rt,U.name),s.uniformBlockBinding(rt,vt,vt),dt.set(U,vt))}function ft(U,rt,dt){let Et=h.get(rt).get(U);l[Et]!==dt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Et,dt),l[Et]=dt)}function Mt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},d={},Y=null,mt={},u={},l={},f=new WeakMap,_=[],p=null,m=!1,x=null,S=null,R=null,T=null,C=null,y=null,g=null,v=new Jt(0,0,0),P=0,I=!1,k=null,V=null,F=null,H=null,X=null,lt.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:bt,disable:zt,bindFramebuffer:ge,getBoundFramebuffer:Vt,drawBuffers:oe,useProgram:ue,setBlending:ve,setMaterial:ze,setFlipSided:ne,setCullFace:De,setLineWidth:Ie,setPolygonOffset:Be,setScissorTest:Se,activeTexture:Ve,bindTexture:M,unbindTexture:G,compressedTexImage2D:et,compressedTexImage3D:J,texImage2D:D,texImage3D:j,pixelStorei:ot,getParameter:Z,updateUBOMapping:nt,uniformBlockBinding:ft,texStorage2D:w,texStorage3D:b,texSubImage2D:B,texSubImage3D:ut,compressedTexSubImage2D:at,compressedTexSubImage3D:ct,scissor:ht,viewport:it,reset:Mt}}function Bx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ce,c=new WeakMap,d=new Set,u,f=new WeakMap,_=new Set,p=new FinalizationRegistry(w=>_.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(w,b){return m?new OffscreenCanvas(w,b):nr("canvas")}function S(w,b,D){let j=1,Z=ct(w);if((Z.width>D||Z.height>D)&&(j=D/Math.max(Z.width,Z.height)),j<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ot=Math.floor(j*Z.width),ht=Math.floor(j*Z.height);u===void 0&&(u=x(ot,ht));let it=b?x(ot,ht):u;return it.width=ot,it.height=ht,it.getContext("2d").drawImage(w,0,0,ot,ht),ee("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+ot+"x"+ht+")."),it}else return"data"in w&&ee("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),w;return w}function R(w){return w.type===An&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function T(w){s.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(w,b,D,j,Z,ot=!1){if(w!==null){if(s[w]!==void 0)return s[w];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ht;j&&(ht=t.get("EXT_texture_norm16"),ht||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=b;if(b===s.RED&&(D===s.FLOAT&&(it=s.R32F),D===s.HALF_FLOAT&&(it=s.R16F),D===s.UNSIGNED_BYTE&&(it=s.R8),D===s.UNSIGNED_SHORT&&ht&&(it=ht.R16_EXT),D===s.SHORT&&ht&&(it=ht.R16_SNORM_EXT)),b===s.RED_INTEGER&&(D===s.UNSIGNED_BYTE&&(it=s.R8UI),D===s.UNSIGNED_SHORT&&(it=s.R16UI),D===s.UNSIGNED_INT&&(it=s.R32UI),D===s.BYTE&&(it=s.R8I),D===s.SHORT&&(it=s.R16I),D===s.INT&&(it=s.R32I)),b===s.RG&&(D===s.FLOAT&&(it=s.RG32F),D===s.HALF_FLOAT&&(it=s.RG16F),D===s.UNSIGNED_BYTE&&(it=s.RG8),D===s.UNSIGNED_SHORT&&ht&&(it=ht.RG16_EXT),D===s.SHORT&&ht&&(it=ht.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(D===s.UNSIGNED_BYTE&&(it=s.RG8UI),D===s.UNSIGNED_SHORT&&(it=s.RG16UI),D===s.UNSIGNED_INT&&(it=s.RG32UI),D===s.BYTE&&(it=s.RG8I),D===s.SHORT&&(it=s.RG16I),D===s.INT&&(it=s.RG32I)),b===s.RGB_INTEGER&&(D===s.UNSIGNED_BYTE&&(it=s.RGB8UI),D===s.UNSIGNED_SHORT&&(it=s.RGB16UI),D===s.UNSIGNED_INT&&(it=s.RGB32UI),D===s.BYTE&&(it=s.RGB8I),D===s.SHORT&&(it=s.RGB16I),D===s.INT&&(it=s.RGB32I)),b===s.RGBA_INTEGER&&(D===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),D===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),D===s.UNSIGNED_INT&&(it=s.RGBA32UI),D===s.BYTE&&(it=s.RGBA8I),D===s.SHORT&&(it=s.RGBA16I),D===s.INT&&(it=s.RGBA32I)),b===s.RGB&&(D===s.UNSIGNED_SHORT&&ht&&(it=ht.RGB16_EXT),D===s.SHORT&&ht&&(it=ht.RGB16_SNORM_EXT),D===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),D===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),b===s.RGBA){let nt=ot?Or:ye.getTransfer(Z);D===s.FLOAT&&(it=s.RGBA32F),D===s.HALF_FLOAT&&(it=s.RGBA16F),D===s.UNSIGNED_BYTE&&(it=nt===Te?s.SRGB8_ALPHA8:s.RGBA8),D===s.UNSIGNED_SHORT&&ht&&(it=ht.RGBA16_EXT),D===s.SHORT&&ht&&(it=ht.RGBA16_SNORM_EXT),D===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),D===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function g(w,b){let D;return w?b===null||b===$n||b===Is?D=s.DEPTH24_STENCIL8:b===An?D=s.DEPTH32F_STENCIL8:b===fr&&(D=s.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$n||b===Is?D=s.DEPTH_COMPONENT24:b===An?D=s.DEPTH_COMPONENT32F:b===fr&&(D=s.DEPTH_COMPONENT16),D}function v(w,b){return R(w)===!0||w.isFramebufferTexture&&w.minFilter!==Pe&&w.minFilter!==sn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function P(w){let b=new WeakRef(w);n.get(w).__ref=b,_.add(b),p.register(w,b,b)}function I(w){let b=n.get(w).__ref;b!==void 0&&(_.delete(b),p.unregister(b))}function k(w){F(w.target)}function V(w){H(w.target)}function F(w){w.removeEventListener("dispose",k),I(w),q(w),w.isVideoTexture&&c.delete(w),w.isHTMLTexture&&d.delete(w)}function H(w){w.removeEventListener("dispose",V),I(w),O(w)}function X(){for(let w of _){let b=w.deref();b!==void 0&&(b.isRenderTarget===!0?H(b):F(b))}_.clear(),d.clear()}function q(w){let b=n.get(w);if(b.__webglInit===void 0)return;let D=w.source,j=f.get(D);if(j){let Z=j[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&N(w),Object.keys(j).length===0&&f.delete(D)}n.remove(w)}function N(w){let b=n.get(w);s.deleteTexture(b.__webglTexture);let D=w.source,j=f.get(D);delete j[b.__cacheKey],o.memory.textures--}function O(w){let b=n.get(w);b.__depthDisposeCallback&&b.__depthDisposeCallback();let D=w.depthTexture;if(D&&D.renderTarget===w&&F(D),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let ot=0;ot<b.__webglFramebuffer[Z].length;ot++)s.deleteFramebuffer(b.__webglFramebuffer[Z][ot]);else s.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)s.deleteFramebuffer(b.__webglFramebuffer[Z]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let j=w.textures;for(let Z=0,ot=j.length;Z<ot;Z++){let ht=n.get(j[Z]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),o.memory.textures--),n.remove(j[Z])}n.remove(w)}let z=0;function Y(){z=0}function mt(){return z}function At(w){z=w}function yt(){let w=z;return w>=i.maxTextures&&ee("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+i.maxTextures),z+=1,w}function lt(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function _t(w,b){let D=n.get(w);if(w.isVideoTexture&&ut(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&D.__version!==w.version){let j=w.image;if(j===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(D,w,b);return}}else w.isExternalTexture&&(D.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,D.__webglTexture,s.TEXTURE0+b)}function wt(w,b){let D=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){ve(D,w,b);return}else w.isExternalTexture&&(D.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,D.__webglTexture,s.TEXTURE0+b)}function Ut(w,b){let D=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&D.__version!==w.version){ve(D,w,b);return}e.bindTexture(s.TEXTURE_3D,D.__webglTexture,s.TEXTURE0+b)}function bt(w,b){let D=n.get(w);if(w.version>0&&D.__version!==w.version){ze(D,w,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+b)}let zt={[tr]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[aa]:s.MIRRORED_REPEAT},ge={[Pe]:s.NEAREST,[Ca]:s.NEAREST_MIPMAP_NEAREST,[Cc]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[Cu]:s.LINEAR_MIPMAP_NEAREST,[Cs]:s.LINEAR_MIPMAP_LINEAR},Vt={[Du]:s.NEVER,[kc]:s.ALWAYS,[Nu]:s.LESS,[Fc]:s.LEQUAL,[Uu]:s.EQUAL,[Oc]:s.GEQUAL,[Fu]:s.GREATER,[Ou]:s.NOTEQUAL};function oe(w,b){let D=b.magFilter,j=b.minFilter;if(b.type===An&&b.format!==wi&&b.format!==Pi&&t.has("OES_texture_float_linear")===!1&&((D!==Pe||j!==Pe&&j!==Ca)&&Si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),D=Pe,j=j!==Pe&&j!==sn&&b.mipmaps.length>0?Ca:Pe),s.texParameteri(w,s.TEXTURE_WRAP_S,zt[b.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,zt[b.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,zt[b.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,ge[D]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,ge[j]),b.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,Vt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Pe||b.minFilter!==Cc&&b.minFilter!==Cs||b.type===An&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ue(w,b){let D=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",k),P(b));let j=b.source,Z=f.get(j);Z===void 0&&(Z={},f.set(j,Z));let ot=lt(b);if(ot!==w.__cacheKey){Z[ot]===void 0&&(Z[ot]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,D=!0),Z[ot].usedTimes++;let ht=Z[w.__cacheKey];ht!==void 0&&(Z[w.__cacheKey].usedTimes--,ht.usedTimes===0&&N(b)),w.__cacheKey=ot,w.__webglTexture=Z[ot].texture}return D}function te(w,b,D){return Math.floor(Math.floor(w/D)/b)}function Fe(w,b,D,j){let ot=w.updateRanges;if(ot.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,D,j,b.data);else{ot.sort((Mt,U)=>Mt.start-U.start);let ht=0;for(let Mt=1;Mt<ot.length;Mt++){let U=ot[ht],rt=ot[Mt],dt=U.start+U.count,vt=te(rt.start,b.width,4),Et=te(U.start,b.width,4);rt.start<=dt+1&&vt===Et&&te(rt.start+rt.count-1,b.width,4)===vt?U.count=Math.max(U.count,rt.start+rt.count-U.start):(++ht,ot[ht]=rt)}ot.length=ht+1;let it=e.getParameter(s.UNPACK_ROW_LENGTH),nt=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let Mt=0,U=ot.length;Mt<U;Mt++){let rt=ot[Mt],dt=Math.floor(rt.start/4),vt=Math.ceil(rt.count/4),Et=dt%b.width,Pt=Math.floor(dt/b.width),Kt=vt,pt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Et),e.pixelStorei(s.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(s.TEXTURE_2D,0,Et,Pt,Kt,pt,D,j,b.data)}w.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function ve(w,b,D){let j=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=s.TEXTURE_3D);let Z=ue(w,b),ot=b.source;e.bindTexture(j,w.__webglTexture,s.TEXTURE0+D);let ht=n.get(ot);if(ot.version!==ht.__version||Z===!0){if(e.activeTexture(s.TEXTURE0+D),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let pt=ye.getPrimaries(ye.workingColorSpace),se=b.colorSpace===qi?null:ye.getPrimaries(b.colorSpace),Ht=b.colorSpace===qi||pt===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let nt=S(b.image,!1,i.maxTextureSize);nt=at(b,nt);let ft=r.convert(b.format,b.colorSpace),Mt=r.convert(b.type),U=y(b.internalFormat,ft,Mt,b.normalized,b.colorSpace,b.isVideoTexture);oe(j,b);let rt,dt=b.mipmaps,vt=b.isVideoTexture!==!0,Et=ht.__version===void 0||Z===!0,Pt=ot.dataReady,Kt=v(b,nt);if(b.isDepthTexture)U=g(b.format===Pi,b.type),Et&&(vt?e.texStorage2D(s.TEXTURE_2D,1,U,nt.width,nt.height):e.texImage2D(s.TEXTURE_2D,0,U,nt.width,nt.height,0,ft,Mt,null));else if(b.isDataTexture)if(dt.length>0){vt&&Et&&e.texStorage2D(s.TEXTURE_2D,Kt,U,dt[0].width,dt[0].height);for(let pt=0,se=dt.length;pt<se;pt++)rt=dt[pt],vt?Pt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,rt.width,rt.height,ft,Mt,rt.data):e.texImage2D(s.TEXTURE_2D,pt,U,rt.width,rt.height,0,ft,Mt,rt.data);b.generateMipmaps=!1}else vt?(Et&&e.texStorage2D(s.TEXTURE_2D,Kt,U,nt.width,nt.height),Pt&&Fe(b,nt,ft,Mt)):e.texImage2D(s.TEXTURE_2D,0,U,nt.width,nt.height,0,ft,Mt,nt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){vt&&Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,U,dt[0].width,dt[0].height,nt.depth);for(let pt=0,se=dt.length;pt<se;pt++)if(rt=dt[pt],b.format!==mi)if(ft!==null)if(vt){if(Pt)if(b.layerUpdates.size>0){let Ht=$c(rt.width,rt.height,b.format,b.type);for(let Dt of b.layerUpdates){let le=rt.data.subarray(Dt*Ht/rt.data.BYTES_PER_ELEMENT,(Dt+1)*Ht/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,Dt,rt.width,rt.height,1,ft,le)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,rt.width,rt.height,nt.depth,ft,rt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,pt,U,rt.width,rt.height,nt.depth,0,rt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Pt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,pt,0,0,0,rt.width,rt.height,nt.depth,ft,Mt,rt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,pt,U,rt.width,rt.height,nt.depth,0,ft,Mt,rt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{vt&&Et&&e.texStorage2D(s.TEXTURE_2D,Kt,U,dt[0].width,dt[0].height);for(let pt=0,se=dt.length;pt<se;pt++)rt=dt[pt],b.format!==mi?ft!==null?vt?Pt&&e.compressedTexSubImage2D(s.TEXTURE_2D,pt,0,0,rt.width,rt.height,ft,rt.data):e.compressedTexImage2D(s.TEXTURE_2D,pt,U,rt.width,rt.height,0,rt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Pt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,rt.width,rt.height,ft,Mt,rt.data):e.texImage2D(s.TEXTURE_2D,pt,U,rt.width,rt.height,0,ft,Mt,rt.data)}else if(b.isDataArrayTexture)if(vt){if(Et&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,U,nt.width,nt.height,nt.depth),Pt)if(b.layerUpdates.size>0){let pt=$c(nt.width,nt.height,b.format,b.type);for(let se of b.layerUpdates){let Ht=nt.data.subarray(se*pt/nt.data.BYTES_PER_ELEMENT,(se+1)*pt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,nt.width,nt.height,1,ft,Mt,Ht)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,ft,Mt,nt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,U,nt.width,nt.height,nt.depth,0,ft,Mt,nt.data);else if(b.isData3DTexture)vt?(Et&&e.texStorage3D(s.TEXTURE_3D,Kt,U,nt.width,nt.height,nt.depth),Pt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,ft,Mt,nt.data)):e.texImage3D(s.TEXTURE_3D,0,U,nt.width,nt.height,nt.depth,0,ft,Mt,nt.data);else if(b.isFramebufferTexture){if(Et)if(vt)e.texStorage2D(s.TEXTURE_2D,Kt,U,nt.width,nt.height);else{let pt=nt.width,se=nt.height;for(let Ht=0;Ht<Kt;Ht++)e.texImage2D(s.TEXTURE_2D,Ht,U,pt,se,0,ft,Mt,null),pt>>=1,se>>=1}}else if(b.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let pt=s.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==pt){pt.appendChild(nt),d.add(b),pt.onpaint=le=>{let be=le.changedElements;for(let Ee of d)be.includes(Ee.image)&&(Ee.needsUpdate=!0)},pt.requestPaint();return}let se;try{se=pt.getElementImageDefaultSize(nt)}catch(le){if(le.name!=="InvalidStateError")throw le;pt.requestPaint();return}let Ht=Math.ceil(se.width),Dt=Math.ceil(se.height);if(Ht===0||Dt===0)return;(Et||w.__width!==Ht||w.__height!==Dt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ht,Dt,0,s.RGBA,s.UNSIGNED_BYTE,null),w.__width=Ht,w.__height=Dt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,nt,{width:Ht,height:Dt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(dt.length>0){if(vt&&Et){let pt=ct(dt[0]);e.texStorage2D(s.TEXTURE_2D,Kt,U,pt.width,pt.height)}for(let pt=0,se=dt.length;pt<se;pt++)rt=dt[pt],vt?Pt&&e.texSubImage2D(s.TEXTURE_2D,pt,0,0,ft,Mt,rt):e.texImage2D(s.TEXTURE_2D,pt,U,ft,Mt,rt);b.generateMipmaps=!1}else if(vt){if(Et){let pt=ct(nt);e.texStorage2D(s.TEXTURE_2D,Kt,U,pt.width,pt.height)}Pt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,Mt,nt)}else e.texImage2D(s.TEXTURE_2D,0,U,ft,Mt,nt);R(b)&&b.mipmapsAutoUpdate===!0&&T(j),ht.__version=ot.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ze(w,b,D){if(b.image.length!==6)return;let j=ue(w,b),Z=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+D);let ot=n.get(Z);if(Z.version!==ot.__version||j===!0){e.activeTexture(s.TEXTURE0+D);let ht=ye.getPrimaries(ye.workingColorSpace),it=b.colorSpace===qi?null:ye.getPrimaries(b.colorSpace),nt=b.colorSpace===qi||ht===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ft=b.isCompressedTexture||b.image[0].isCompressedTexture,Mt=b.image[0]&&b.image[0].isDataTexture,U=[];for(let Dt=0;Dt<6;Dt++)!ft&&!Mt?U[Dt]=S(b.image[Dt],!0,i.maxCubemapSize):U[Dt]=Mt?b.image[Dt].image:b.image[Dt],U[Dt]=at(b,U[Dt]);let rt=U[0],dt=r.convert(b.format,b.colorSpace),vt=r.convert(b.type),Et=y(b.internalFormat,dt,vt,b.normalized,b.colorSpace),Pt=b.isVideoTexture!==!0,Kt=ot.__version===void 0||j===!0,pt=Z.dataReady,se=v(b,rt);oe(s.TEXTURE_CUBE_MAP,b);let Ht;if(b.isDepthTexture){if(Et=g(b.format===Pi,b.type),Kt)if(Pt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Et,rt.width,rt.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,rt.width,rt.height,0,dt,vt,null)}else if(ft){Pt&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,se,Et,rt.width,rt.height);for(let Dt=0;Dt<6;Dt++){Ht=U[Dt].mipmaps;for(let le=0;le<Ht.length;le++){let be=Ht[le];b.format!==mi?dt!==null?Pt?pt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le,0,0,be.width,be.height,dt,be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le,Et,be.width,be.height,0,be.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le,0,0,be.width,be.height,dt,vt,be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le,Et,be.width,be.height,0,dt,vt,be.data)}}}else{if(Ht=b.mipmaps,Pt&&Kt){Ht.length>0&&se++;let Dt=ct(U[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,se,Et,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Mt){Pt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,U[Dt].width,U[Dt].height,dt,vt,U[Dt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,U[Dt].width,U[Dt].height,0,dt,vt,U[Dt].data);for(let le=0;le<Ht.length;le++){let Ee=Ht[le].image[Dt].image;Pt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le+1,0,0,Ee.width,Ee.height,dt,vt,Ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le+1,Et,Ee.width,Ee.height,0,dt,vt,Ee.data)}}else{Pt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,dt,vt,U[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Et,dt,vt,U[Dt]);for(let le=0;le<Ht.length;le++){let be=Ht[le];Pt?pt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le+1,0,0,dt,vt,be.image[Dt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,le+1,Et,dt,vt,be.image[Dt])}}}R(b)&&b.mipmapsAutoUpdate===!0&&T(s.TEXTURE_CUBE_MAP),ot.__version=Z.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function ne(w,b,D,j,Z,ot){let ht=r.convert(D.format,D.colorSpace),it=r.convert(D.type),nt=y(D.internalFormat,ht,it,D.normalized,D.colorSpace),ft=n.get(b),Mt=n.get(D);if(Mt.__renderTarget=b,!ft.__hasExternalTextures){let U=Math.max(1,b.width>>ot),rt=Math.max(1,b.height>>ot);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,ot,nt,U,rt,b.depth,0,ht,it,null):e.texImage2D(Z,ot,nt,U,rt,0,ht,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),B(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Z,Mt.__webglTexture,0,J(b)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Z,Mt.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function De(w,b,D){if(s.bindRenderbuffer(s.RENDERBUFFER,w),b.depthBuffer){let j=b.depthTexture,Z=j&&j.isDepthTexture?j.type:null,ot=g(b.stencilBuffer,Z),ht=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;B(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J(b),ot,b.width,b.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,J(b),ot,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ot,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,w)}else{let j=b.textures;for(let Z=0;Z<j.length;Z++){let ot=j[Z],ht=r.convert(ot.format,ot.colorSpace),it=r.convert(ot.type),nt=y(ot.internalFormat,ht,it,ot.normalized,ot.colorSpace);B(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J(b),nt,b.width,b.height):D?s.renderbufferStorageMultisample(s.RENDERBUFFER,J(b),nt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,nt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(w,b,D){let j=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(b.depthTexture);Z.__renderTarget=b;let ot=j?b.depthTexture.image[0]:b.depthTexture.image;(!Z.__webglTexture||ot.width!==b.width||ot.height!==b.height)&&(ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0),j?bt(b.depthTexture,0):_t(b.depthTexture,0);let ht=Z.__webglTexture,it=J(b),nt=j?s.TEXTURE_CUBE_MAP_POSITIVE_X+D:s.TEXTURE_2D,ft=b.depthTexture.format===Pi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===wi)B(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,nt,ht,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,ft,nt,ht,0);else if(b.depthTexture.format===Pi)B(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,nt,ht,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,ft,nt,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(w){let b=n.get(w),D=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let j=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",Z)};j.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=j}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(D)for(let j=0;j<6;j++)Ie(b.__webglFramebuffer[j],w,j);else w.texture.mipmaps.length>0?Ie(b.__webglFramebuffer[0],w,0):Ie(b.__webglFramebuffer,w,0);else if(D){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=s.createRenderbuffer(),De(b.__webglDepthbuffer[j],w,!1);else{let Z=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ot)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),De(b.__webglDepthbuffer,w,!1);else{let Z=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(w,b,D){let j=n.get(w);b!==void 0&&ne(j.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),D!==void 0&&Be(w)}function Ve(w){let b=w.texture,D=n.get(w),j=n.get(b);w.addEventListener("dispose",V),P(w);let Z=w.textures,ot=w.isWebGLCubeRenderTarget===!0,ht=Z.length>1;if(ht||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=b.version,o.memory.textures++),ot){D.__webglFramebuffer=[];for(let it=0;it<6;it++)if(b.mipmaps.length>0){D.__webglFramebuffer[it]=[];for(let nt=0;nt<b.mipmaps.length;nt++)D.__webglFramebuffer[it][nt]=s.createFramebuffer()}else D.__webglFramebuffer[it]=s.createFramebuffer()}else{if(b.mipmaps.length>0){D.__webglFramebuffer=[];for(let it=0;it<b.mipmaps.length;it++)D.__webglFramebuffer[it]=s.createFramebuffer()}else D.__webglFramebuffer=s.createFramebuffer();if(ht)for(let it=0,nt=Z.length;it<nt;it++){let ft=n.get(Z[it]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),o.memory.textures++)}if(w.samples>0&&B(w)===!1){D.__webglMultisampledFramebuffer=s.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let it=0;it<Z.length;it++){let nt=Z[it];D.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,D.__webglColorRenderbuffer[it]);let ft=r.convert(nt.format,nt.colorSpace),Mt=r.convert(nt.type),U=y(nt.internalFormat,ft,Mt,nt.normalized,nt.colorSpace,w.isXRRenderTarget===!0),rt=J(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,U,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,D.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(D.__webglDepthRenderbuffer=s.createRenderbuffer(),De(D.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),oe(s.TEXTURE_CUBE_MAP,b);for(let it=0;it<6;it++)if(b.mipmaps.length>0)for(let nt=0;nt<b.mipmaps.length;nt++)ne(D.__webglFramebuffer[it][nt],w,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else ne(D.__webglFramebuffer[it],w,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);R(b)?T(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let it=0,nt=Z.length;it<nt;it++){let ft=Z[it],Mt=n.get(ft),U=s.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(U=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(U,Mt.__webglTexture),oe(U,ft),ne(D.__webglFramebuffer,w,ft,s.COLOR_ATTACHMENT0+it,U,0),R(ft)&&T(U)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(it=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,j.__webglTexture),oe(it,b),b.mipmaps.length>0)for(let nt=0;nt<b.mipmaps.length;nt++)ne(D.__webglFramebuffer[nt],w,b,s.COLOR_ATTACHMENT0,it,nt);else ne(D.__webglFramebuffer,w,b,s.COLOR_ATTACHMENT0,it,0);R(b)?T(it):b.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Be(w)}function M(w){let b=w.textures;for(let D=0,j=b.length;D<j;D++){let Z=b[D];if(R(Z)&&Z.mipmapsAutoUpdate===!0){let ot=C(w),ht=n.get(Z).__webglTexture;e.bindTexture(ot,ht),T(ot),e.unbindTexture()}}}let G=[];function et(w){if(w.samples>0){if(B(w)===!1){let b=w.textures,D=w.width,j=w.height,Z=s.COLOR_BUFFER_BIT,ot=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=n.get(w),it=b.length>1;if(it)for(let ft=0;ft<b.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ft=0;ft<b.length;ft++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[ft]);let Mt=n.get(b[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Mt,0)}s.blitFramebuffer(0,0,D,j,0,0,D,j,Z,s.NEAREST),l===!0&&(G.length=0,G.push(s.COLOR_ATTACHMENT0+ft),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&G.push(ot),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,G))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let ft=0;ft<b.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,ht.__webglColorRenderbuffer[ft]);let Mt=n.get(b[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,Mt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let b=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function J(w){return Math.min(i.maxSamples,w.samples)}function B(w){let b=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ut(w){let b=o.render.frame;c.get(w)!==b&&(c.set(w,b),w.update())}function at(w,b){let D=w.colorSpace,j=w.format,Z=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||D!==Fr&&D!==qi&&(ye.getTransfer(D)===Te?(j!==mi||Z!==Ln)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",D)),b}function ct(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=yt,this.resetTextureUnits=Y,this.getTextureUnits=mt,this.setTextureUnits=At,this.setTexture2D=_t,this.setTexture2DArray=wt,this.setTexture3D=Ut,this.setTextureCube=bt,this.rebindTextures=Se,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=M,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=B,this.dispose=X}function zx(s,t){function e(n,i=qi){let r,o=ye.getTransfer(i);if(n===Ln)return s.UNSIGNED_BYTE;if(n===Pa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===La)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return s.BYTE;if(n===Pc)return s.SHORT;if(n===fr)return s.UNSIGNED_SHORT;if(n===Ia)return s.INT;if(n===$n)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===Dn)return s.HALF_FLOAT;if(n===Nc)return s.ALPHA;if(n===Uc)return s.RGB;if(n===mi)return s.RGBA;if(n===wi)return s.DEPTH_COMPONENT;if(n===Pi)return s.DEPTH_STENCIL;if(n===Da)return s.RED;if(n===Na)return s.RED_INTEGER;if(n===fs)return s.RG;if(n===Ua)return s.RG_INTEGER;if(n===Fa)return s.RGBA_INTEGER;if(n===ro||n===oo||n===ao||n===lo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===ka||n===Ba||n===za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ba)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Ga||n===Ha||n===Wa||n===$a||n===co||n===Xa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Va||n===Ga)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ha)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Wa)return r.COMPRESSED_R11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===co)return r.COMPRESSED_RG11_EAC;if(n===Xa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qa||n===Ya||n===Za||n===Ja||n===Ka||n===ja||n===Qa||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ya)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Za)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ka)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qa)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===el)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===il)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===sl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===rl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ol)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===al||n===ll||n===cl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===al)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hl||n===ul||n===ho||n===dl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gx=`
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

}`,eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hn({vertexShader:Vx,fragmentShader:Gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends Ti{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,d=null,u=null,f=null,_=null,p=typeof XRWebGLBinding<"u",m=new eh,x={},S=e.getContextAttributes(),R=null,T=null,C=[],y=[],g=new ce,v=null,P=null,I=new Tn;I.viewport=new Ue;let k=new Tn;k.viewport=new Ue;let V=[I,k],F=new Ra,H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let _t=C[lt];return _t===void 0&&(_t=new or,C[lt]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(lt){let _t=C[lt];return _t===void 0&&(_t=new or,C[lt]=_t),_t.getGripSpace()},this.getHand=function(lt){let _t=C[lt];return _t===void 0&&(_t=new or,C[lt]=_t),_t.getHandSpace()};function q(lt){let _t=y.indexOf(lt.inputSource);if(_t===-1)return;let wt=C[_t];wt!==void 0&&(wt.update(lt.inputSource,lt.frame,h||o),wt.dispatchEvent({type:lt.type,data:lt.inputSource}))}function N(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",O);for(let lt=0;lt<C.length;lt++){let _t=y[lt];_t!==null&&(y[lt]=null,C[lt].disconnect(_t))}H=null,X=null,m.reset();for(let lt in x)delete x[lt];if(t.setRenderTarget(R),f=null,u=null,d=null,i=null,T=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),P!==null){let lt=P.camera;lt.fov=P.fov,lt.zoom=P.zoom,lt.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){a=lt,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(lt){h=lt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&p&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(lt){if(i=lt,i!==null){if(R=t.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",N),i.addEventListener("inputsourceschange",O),S.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),p&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Ut=null,bt=null;S.depth&&(bt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=S.stencil?Pi:wi,Ut=S.stencil?Is:$n);let zt={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(zt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new dn(u.textureWidth,u.textureHeight,{format:mi,type:Ln,depthTexture:new pi(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let wt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,wt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new dn(f.framebufferWidth,f.framebufferHeight,{format:mi,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await i.requestReferenceSpace(a),yt.setContext(i),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(lt){for(let _t=0;_t<lt.removed.length;_t++){let wt=lt.removed[_t],Ut=y.indexOf(wt);Ut>=0&&(y[Ut]=null,C[Ut].disconnect(wt))}for(let _t=0;_t<lt.added.length;_t++){let wt=lt.added[_t],Ut=y.indexOf(wt);if(Ut===-1){for(let zt=0;zt<C.length;zt++)if(zt>=y.length){y.push(wt),Ut=zt;break}else if(y[zt]===null){y[zt]=wt,Ut=zt;break}if(Ut===-1)break}let bt=C[Ut];bt&&bt.connect(wt)}}function z(lt,_t){_t===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(_t.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(i===null)return;let _t=lt.near,wt=lt.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),F.near=k.near=I.near=_t,F.far=k.far=I.far=wt,(H!==F.near||X!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),H=F.near,X=F.far),F.layers.mask=lt.layers.mask|6,I.layers.mask=F.layers.mask&-5,k.layers.mask=F.layers.mask&-3;let Ut=lt.parent,bt=F.cameras;z(F,Ut);for(let zt=0;zt<bt.length;zt++)z(bt[zt],Ut);F.projectionMatrix.copy(I.projectionMatrix),F.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&lt.isPerspectiveCamera&&(P={camera:lt,fov:lt.fov,zoom:lt.zoom}),Y(lt,F,Ut)};function Y(lt,_t,wt){wt===null?lt.matrix.copy(_t.matrixWorld):(lt.matrix.copy(wt.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(_t.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(_t.projectionMatrix),lt.projectionMatrixInverse.copy(_t.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=ca*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(lt){l=lt,u!==null&&(u.fixedFoveation=lt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=lt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(lt){return x[lt]};let mt=null;function At(lt,_t){if(c=_t.getViewerPose(h||o),_=_t,c!==null){let wt=c.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let Ut=!1;wt.length!==F.cameras.length&&(F.cameras.length=0,Ut=!0);for(let Vt=0;Vt<wt.length;Vt++){let oe=wt[Vt],ue=null;if(f!==null)ue=f.getViewport(oe);else{let Fe=d.getViewSubImage(u,oe);ue=Fe.viewport,Vt===0&&(t.setRenderTargetTextures(T,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(T))}let te=V[Vt];te===void 0&&(te=new Tn,te.layers.enable(Vt),te.viewport=new Ue,V[Vt]=te),te.matrix.fromArray(oe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(oe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ue.x,ue.y,ue.width,ue.height),Vt===0&&(F.matrix.copy(te.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ut===!0&&F.cameras.push(te)}let bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){d=n.getBinding();let Vt=d.getDepthInformation(wt[0]);Vt&&Vt.isValid&&Vt.texture&&m.init(Vt,i.renderState)}if(bt&&bt.includes("camera-access")&&p){t.state.unbindTexture(),d=n.getBinding();for(let Vt=0;Vt<wt.length;Vt++){let oe=wt[Vt].camera;if(oe){let ue=x[oe];ue||(ue=new Zr,x[oe]=ue);let te=d.getCameraImage(oe);ue.sourceTexture=te}}}}for(let wt=0;wt<C.length;wt++){let Ut=y[wt],bt=C[wt];Ut!==null&&bt!==void 0&&bt.update(Ut,_t,h||o)}mt&&mt(lt,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),_=null}let yt=new pd;yt.setAnimationLoop(At),this.setAnimationLoop=function(lt){mt=lt},this.dispose=function(){}}},Hx=new pe,wd=new re;wd.set(-1,0,0,0,1,0,0,0,1);function Wx(s,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Gc(s)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function i(m,x,S,R,T){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),c(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),u(m,x),x.isMeshPhysicalMaterial&&f(m,x,T)):x.isMeshMatcapMaterial?(r(m,x),_(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),p(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,S,R):x.isSpriteMaterial?h(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===rn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===rn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let S=t.get(x),R=S.envMap,T=S.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(wd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,S,R){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*S,m.scale.value=R*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function u(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function f(m,x,S){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===rn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,x){x.matcap&&(m.matcap.value=x.matcap)}function p(m,x){let S=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function $x(s,t,e,n){let i={},r={};function o(S,R){let T=R.program;n.uniformBlockBinding(S,T,i[S.id])}function a(S,R){let T=i[S.id];T===void 0&&(_(S),T=l(S),i[S.id]=T,S.addEventListener("dispose",m));let C=R.program;n.updateUBOMapping(S,C);let y=t.render.frame;r[S.id]!==y&&(h(S),r[S.id]=y)}function l(S){let R=s.createBuffer(),T=S.__size,C=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,T,C),s.bindBuffer(s.UNIFORM_BUFFER,null),R}function h(S){let R=i[S.id],T=S.uniforms,C=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,R);for(let y=0,g=T.length;y<g;y++){let v=T[y];if(Array.isArray(v))for(let P=0,I=v.length;P<I;P++)c(v[P],y,P,C);else c(v,y,0,C)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(S,R,T,C){if(u(S,R,T,C)===!0){let y=S.__offset,g=S.value;if(Array.isArray(g)){let v=0;for(let P=0;P<g.length;P++){let I=g[P],k=p(I,!0);d(I,S.__data,v),v+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,S.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,S.__data)}}function d(S,R,T){typeof S=="number"||typeof S=="boolean"?R[T]=S:S.isMatrix3?(R[T]=S.elements[0],R[T+1]=S.elements[1],R[T+2]=S.elements[2],R[T+3]=0,R[T+4]=S.elements[3],R[T+5]=S.elements[4],R[T+6]=S.elements[5],R[T+7]=0,R[T+8]=S.elements[6],R[T+9]=S.elements[7],R[T+10]=S.elements[8],R[T+11]=0):ArrayBuffer.isView(S)?R.set(S.subarray(0,R.length-T),T):S.toArray(R,T)}function u(S,R,T,C){let y=S.value,g=R+"_"+T;if(Array.isArray(y)){C[g]===void 0&&(C[g]=[]);let v=C[g],P=!1;for(let I=0;I<y.length;I++)f(y[I],v,I)===!0&&(P=!0);return P}return f(y,C,g)}function f(S,R,T){if(R[T]===void 0)return typeof S=="number"||typeof S=="boolean"?R[T]=S:ArrayBuffer.isView(S)?R[T]=S.slice():R[T]=S.clone(),!0;{let C=R[T];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return R[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function _(S){let R=S.uniforms,T=0,C=16;for(let g=0,v=R.length;g<v;g++){let P=Array.isArray(R[g])?R[g]:[R[g]];for(let I=0,k=P.length;I<k;I++){let V=P[I],F=Array.isArray(V.value)?V.value:[V.value],H=Array.isArray(R[g])||Array.isArray(V.value),X=T;for(let N=0,O=F.length;N<O;N++){let z=F[N],Y=p(z,H),mt=T%C,At=mt%Y.boundary,yt=mt+At;T+=At,yt!==0&&C-yt<Y.storage&&(T+=C-yt),N===0&&(X=T),T+=Y.storage}let q=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new q((T-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}let y=T%C;return y>0&&(T+=C-y),S.__size=T,S.__cache={},this}function p(S,R){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",S),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(S){let R=S.target;R.removeEventListener("dispose",m),s.deleteBuffer(i[R.id]),delete i[R.id],delete r[R.id]}function x(){for(let S in i)s.deleteBuffer(i[S]);i={},r={}}return{bind:o,update:a,dispose:x}}var Xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function qx(){return Li===null&&(Li=new Wr(Xx,16,16,fs,Dn),Li.name="DFG_LUT",Li.minFilter=sn,Li.magFilter=sn,Li.wrapS=bi,Li.wrapT=bi,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var vl=class{constructor(t={}){let{canvas:e=Bu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;let p=f,m=new Set([Fa,Ua,Na]),x=new Set([Ln,$n,fr,Is,Pa,La]),S=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,y=null,g=[],v=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,k=!1,V=null,F=null,H=null,X=null;this._outputColorSpace=We;let q=0,N=0,O=null,z=-1,Y=null,mt=new Ue,At=new Ue,yt=null,lt=new Jt(0),_t=0,wt=e.width,Ut=e.height,bt=1,zt=null,ge=null,Vt=new Ue(0,0,wt,Ut),oe=new Ue(0,0,wt,Ut),ue=!1,te=new os,Fe=new fa,ve=!1,ze=!1,ne=new pe,De=new st,Ie=new Ue,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ve(){return O===null?bt:1}let M=n;function G(A,W){return e.getContext(A,W)}let et,J,B,ut,at,ct,w,b,D,j,Z,ot,ht,it,nt,ft,Mt,U,rt,dt,vt,Et,Pt;try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),M===null){let W="webgl2";if(M=G(W,A),M===null)throw G(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(A){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),Qt("WebGLRenderer: "+A.message),A}function Kt(){et=new s0(M),et.init(),vt=new zx(M,et),J=new qg(M,et,t,vt),B=new kx(M,et),J.reversedDepthBuffer&&u&&B.buffers.depth.setReversed(!0),F=M.createFramebuffer(),H=M.createFramebuffer(),X=M.createFramebuffer(),ut=new a0(M),at=new wx,ct=new Bx(M,et,B,at,J,vt,ut),w=new i0(I),b=new op(M),Et=new $g(M,b),D=new r0(M,b,ut,Et),j=new c0(M,D,b,Et,ut),U=new l0(M,J,ct),nt=new Yg(at),Z=new Sx(I,w,et,J,Et,nt),ot=new Wx(I,at),ht=new Ax,it=new Lx(et),Mt=new Wg(I,w,B,j,_,l),ft=new Ox(I,j,J),Pt=new $x(M,ut,J,B),rt=new Xg(M,et,ut),dt=new o0(M,et,ut),ut.programs=Z.programs,I.capabilities=J,I.extensions=et,I.properties=at,I.renderLists=ht,I.shadowMap=ft,I.state=B,I.info=ut}p!==Ln&&(P=new u0(p,e.width,e.height,a,i,r));let pt=new nh(I,M);this.xr=pt,this.getContext=function(){return M},this.getContextAttributes=function(){return M.getContextAttributes()},this.forceContextLoss=function(){let A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(A){A===void 0||A===bt||(bt=A,this.setSize(wt,Ut,!1))},this.getSize=function(A){return A.set(wt,Ut)},this.setSize=function(A,W,K=!0){if(pt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Ut=W,e.width=Math.floor(A*bt),e.height=Math.floor(W*bt),K===!0&&(e.style.width=A+"px",e.style.height=W+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(wt*bt,Ut*bt).floor()},this.setDrawingBufferSize=function(A,W,K){wt=A,Ut=W,bt=K,e.width=Math.floor(A*K),e.height=Math.floor(W*K),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(p===Ln){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(mt)},this.getViewport=function(A){return A.copy(Vt)},this.setViewport=function(A,W,K,tt){A.isVector4?Vt.set(A.x,A.y,A.z,A.w):Vt.set(A,W,K,tt),B.viewport(mt.copy(Vt).multiplyScalar(Ve()).round())},this.getScissor=function(A){return A.copy(oe)},this.setScissor=function(A,W,K,tt){A.isVector4?oe.set(A.x,A.y,A.z,A.w):oe.set(A,W,K,tt),B.scissor(At.copy(oe).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(A){B.setScissorTest(ue=A)},this.setOpaqueSort=function(A){zt=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,K=!0){let tt=0;if(A){let Q=!1;if(O!==null){let Tt=O.texture.format;Q=m.has(Tt)}if(Q){let Tt=O.texture.type,Gt=x.has(Tt),Ct=Mt.getClearColor(),Ft=Mt.getClearAlpha(),qt=Ct.r,Zt=Ct.g,de=Ct.b;Gt?(S[0]=qt,S[1]=Zt,S[2]=de,S[3]=Ft,M.clearBufferuiv(M.COLOR,0,S)):(R[0]=qt,R[1]=Zt,R[2]=de,R[3]=Ft,M.clearBufferiv(M.COLOR,0,R))}else tt|=M.COLOR_BUFFER_BIT}W&&(tt|=M.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(tt|=M.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&M.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),P!==null&&P.dispose(),Mt.dispose(),ht.dispose(),it.dispose(),ct.dispose(),at.dispose(),w.dispose(),j.dispose(),D.dispose(),Et.dispose(),Pt.dispose(),Z.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",Un),pt.removeEventListener("sessionend",Us),Rn.stop()};function se(A){A.preventDefault(),zc("WebGLRenderer: Context Lost."),k=!0}function Ht(){zc("WebGLRenderer: Context Restored."),k=!1;let A=ut.autoReset,W=ft.enabled,K=ft.autoUpdate,tt=ft.needsUpdate,Q=ft.type;Kt(),ut.autoReset=A,ft.enabled=W,ft.autoUpdate=K,ft.needsUpdate=tt,ft.type=Q}function Dt(A){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function le(A){let W=A.target;W.removeEventListener("dispose",le),be(W)}function be(A){Ee(A),at.remove(A)}function Ee(A){let W=at.get(A).programs;W!==void 0&&(W.forEach(function(K){Z.releaseProgram(K)}),(A.isShaderMaterial||A.isNodeMaterial)&&Z.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,K,tt,Q,Tt){W===null&&(W=Be);let Gt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ct=pn(A,W,K,tt,Q);B.setMaterial(tt,Gt);let Ft=K.index,qt=1;if(tt.wireframe===!0){if(Ft=D.getWireframeAttribute(K),Ft===void 0)return;qt=2}let Zt=K.drawRange,de=K.attributes.position,Wt=Zt.start*qt,$t=(Zt.start+Zt.count)*qt;Tt!==null&&(Wt=Math.max(Wt,Tt.start*qt),$t=Math.min($t,(Tt.start+Tt.count)*qt)),Ft!==null?(Wt=Math.max(Wt,0),$t=Math.min($t,Ft.count)):de!=null&&(Wt=Math.max(Wt,0),$t=Math.min($t,de.count));let fe=$t-Wt;if(fe<0||fe===1/0)return;Et.setup(Q,tt,Ct,K,Ft);let xe,we=rt;if(Ft!==null&&(xe=b.get(Ft),we=dt,we.setIndex(xe)),Q.isMesh)tt.wireframe===!0?(B.setLineWidth(tt.wireframeLinewidth*Ve()),we.setMode(M.LINES)):we.setMode(M.TRIANGLES);else if(Q.isLine){let je=tt.linewidth;je===void 0&&(je=1),B.setLineWidth(je*Ve()),Q.isLineSegments?we.setMode(M.LINES):Q.isLineLoop?we.setMode(M.LINE_LOOP):we.setMode(M.LINE_STRIP)}else Q.isPoints?we.setMode(M.POINTS):Q.isSprite&&we.setMode(M.TRIANGLES);if(Q.isBatchedMesh)if(et.get("WEBGL_multi_draw"))we.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let je=Q._multiDrawStarts,Lt=Q._multiDrawCounts,Oe=Q._multiDrawCount,_e=Ft?b.get(Ft).bytesPerElement:1,Jn=at.get(tt).currentProgram.getUniforms();for(let Ze=0;Ze<Oe;Ze++)Jn.setValue(M,"_gl_DrawID",Ze),we.render(je[Ze]/_e,Lt[Ze])}else if(Q.isInstancedMesh)we.renderInstances(Wt,fe,Q.count);else if(K.isInstancedBufferGeometry){let je=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Lt=Math.min(K.instanceCount,je);we.renderInstances(Wt,fe,Lt)}else we.render(Wt,fe)};function gi(A,W,K,tt){V!==null&&A.isNodeMaterial&&V.setObject(tt,A),ve===!0&&nt.setState(A,K,!1),A.transparent===!0&&A.side===si&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,bn(A,W,tt),A.side=hs,A.needsUpdate=!0,bn(A,W,tt),A.side=si):bn(A,W,tt)}this.compile=function(A,W,K=null){K===null&&(K=A),V!==null&&V.renderStart(A,W,K),y=it.get(K),y.init(W),v.push(y),K.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),A!==K&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(y.pushLight(Q),Q.castShadow&&y.pushShadow(Q))}),y.setupLights(),V!==null&&V.updateLights(y.state.lightsArray),ze=this.localClippingEnabled,ve=nt.init(this.clippingPlanes,ze),ve===!0&&nt.setGlobalState(this.clippingPlanes,W),V!==null&&ft.render(y.state.shadowsArray,K,W);let tt=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Tt=Q.material;if(Tt)if(Array.isArray(Tt))for(let Gt=0;Gt<Tt.length;Gt++){let Ct=Tt[Gt];gi(Ct,K,W,Q),tt.add(Ct)}else gi(Tt,K,W,Q),tt.add(Tt)}),y=v.pop(),V!==null&&V.renderEnd(),tt},this.compileAsync=function(A,W,K=null){let tt=this.compile(A,W,K);return new Promise(Q=>{function Tt(){if(tt.forEach(function(Gt){let Ft=at.get(Gt).currentProgram;(Ft===void 0||Ft.isReady())&&tt.delete(Gt)}),tt.size===0){Q(A);return}setTimeout(Tt,10)}et.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let yn=null;function hn(A){yn&&yn(A)}function Un(){Rn.stop()}function Us(){Rn.start()}let Rn=new pd;Rn.setAnimationLoop(hn),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(A){yn=A,pt.setAnimationLoop(A),A===null?Rn.stop():Rn.start()},pt.addEventListener("sessionstart",Un),pt.addEventListener("sessionend",Us),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;V!==null&&V.renderStart(A,W);let K=pt.enabled===!0&&pt.isPresenting===!0,tt=P!==null&&(O===null||K)&&P.begin(I,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(W),W=pt.getCamera()),A.isScene===!0&&A.onBeforeRender(I,A,W,O),y=it.get(A,v.length),y.init(W),y.state.textureUnits=ct.getTextureUnits(),v.push(y),ne.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Fe.setFromArrayCamera(W):te.setFromProjectionMatrix(ne,ti,W.reversedDepth),ze=this.localClippingEnabled,ve=nt.init(this.clippingPlanes,ze),C=ht.get(A,g.length),C.init(),g.push(C),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Gt=I.xr.getDepthSensingMesh();Gt!==null&&ai(Gt,W,-1/0,I.sortObjects)}ai(A,W,0,I.sortObjects),C.finish(),V!==null&&V.updateLights(y.state.lightsArray),I.sortObjects===!0&&C.sort(zt,ge),Se=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Se&&Mt.addToRenderList(C,A),this.info.autoReset===!0&&this.info.reset(),ve===!0&&nt.beginShadows();let Q=y.state.shadowsArray;if(ft.render(Q,A,W),ve===!0&&nt.endShadows(),(tt&&P.hasRenderPass())===!1){let Gt=C.opaque,Ct=C.transmissive;if(y.setupLights(),W.isArrayCamera){let Ft=W.cameras;if(Ct.length>0)for(let qt=0,Zt=Ft.length;qt<Zt;qt++){let de=Ft[qt];Yn(Gt,Ct,A,de)}Se&&Mt.render(A);for(let qt=0,Zt=Ft.length;qt<Zt;qt++){let de=Ft[qt];ae(C,A,de,de.viewport)}}else Ct.length>0&&Yn(Gt,Ct,A,W),Se&&Mt.render(A),ae(C,A,W)}O!==null&&N===0&&(ct.updateMultisampleRenderTarget(O),ct.updateRenderTargetMipmap(O)),tt&&P.end(I),A.isScene===!0&&A.onAfterRender(I,A,W),Et.resetDefaultState(),z=-1,Y=null,v.pop(),v.length>0?(y=v[v.length-1],ct.setTextureUnits(y.state.textureUnits),ve===!0&&nt.setGlobalState(I.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?C=g[g.length-1]:C=null,V!==null&&V.renderEnd()};function ai(A,W,K,tt){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)y.pushLight(A),A.castShadow&&y.pushShadow(A);else if(A.isSprite){let Gt=W.isArrayCamera?Fe:te;if(!A.frustumCulled||A.intersectsFrustum(Gt)){tt&&Ie.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ne);let Ct=j.update(A),Ft=A.material;Ft.visible&&C.push(A,Ct,Ft,K,Ie.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let Gt=W.isArrayCamera?Fe:te;if(!A.frustumCulled||A.intersectsFrustum(Gt)){let Ct=j.update(A),Ft=A.material;if(tt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ie.copy(A.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ie.copy(Ct.boundingSphere.center)),Ie.applyMatrix4(A.matrixWorld).applyMatrix4(ne)),Array.isArray(Ft)){let qt=Ct.groups;for(let Zt=0,de=qt.length;Zt<de;Zt++){let Wt=qt[Zt],$t=Ft[Wt.materialIndex];$t&&$t.visible&&C.push(A,Ct,$t,K,Ie.z,Wt,W)}}else Ft.visible&&C.push(A,Ct,Ft,K,Ie.z,null,W)}}}let Tt=A.children;for(let Gt=0,Ct=Tt.length;Gt<Ct;Gt++)ai(Tt[Gt],W,K,tt)}function ae(A,W,K,tt){let{opaque:Q,transmissive:Tt,transparent:Gt}=A;y.setupLightsView(K),ve===!0&&nt.setGlobalState(I.clippingPlanes,K),tt&&B.viewport(mt.copy(tt)),Q.length>0&&un(Q,W,K),Tt.length>0&&un(Tt,W,K),Gt.length>0&&un(Gt,W,K),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function Yn(A,W,K,tt){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[tt.id]===void 0){let Wt=et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[tt.id]=new dn(1,1,{generateMipmaps:!0,type:Wt?Dn:Ln,minFilter:Cs,samples:Math.max(4,J.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let Tt=y.state.transmissionRenderTarget[tt.id],Gt=tt.viewport||mt;Tt.setSize(Gt.z*I.transmissionResolutionScale,Gt.w*I.transmissionResolutionScale);let Ct=I.getRenderTarget(),Ft=I.getActiveCubeFace(),qt=I.getActiveMipmapLevel();I.setRenderTarget(Tt),I.getClearColor(lt),_t=I.getClearAlpha(),_t<1&&I.setClearColor(16777215,.5),I.clear(),Se&&Mt.render(K);let Zt=I.toneMapping;I.toneMapping=Ii;let de=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),y.setupLightsView(tt),ve===!0&&nt.setGlobalState(I.clippingPlanes,tt),un(A,K,tt),ct.updateMultisampleRenderTarget(Tt),ct.updateRenderTargetMipmap(Tt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let $t=0,fe=W.length;$t<fe;$t++){let xe=W[$t],{object:we,geometry:je,material:Lt,group:Oe}=xe;if(Lt.side===si&&we.layers.test(tt.layers)){let _e=Lt.side;Lt.side=rn,Lt.needsUpdate=!0,Mn(we,K,tt,je,Lt,Oe),Lt.side=_e,Lt.needsUpdate=!0,Wt=!0}}Wt===!0&&(ct.updateMultisampleRenderTarget(Tt),ct.updateRenderTargetMipmap(Tt))}I.setRenderTarget(Ct,Ft,qt),I.setClearColor(lt,_t),de!==void 0&&(tt.viewport=de),I.toneMapping=Zt}function un(A,W,K){let tt=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,Tt=A.length;Q<Tt;Q++){let Gt=A[Q],{object:Ct,geometry:Ft,group:qt}=Gt,Zt=Gt.material;Zt.allowOverride===!0&&tt!==null&&(Zt=tt),Ct.layers.test(K.layers)&&Mn(Ct,W,K,Ft,Zt,qt)}}function Mn(A,W,K,tt,Q,Tt){V!==null&&Q.isNodeMaterial&&V.setObject(A,Q),A.onBeforeRender(I,W,K,tt,Q,Tt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(I,W,K,tt,A,Tt),Q.transparent===!0&&Q.side===si&&Q.forceSinglePass===!1?(Q.side=rn,Q.needsUpdate=!0,I.renderBufferDirect(K,W,tt,Q,A,Tt),Q.side=hs,Q.needsUpdate=!0,I.renderBufferDirect(K,W,tt,Q,A,Tt),Q.side=si):I.renderBufferDirect(K,W,tt,Q,A,Tt),A.onAfterRender(I,W,K,tt,Q,Tt)}function Fn(A){let W=0;for(let K of A)K.texture!==null&&W++;return W}function bn(A,W,K){W.isScene!==!0&&(W=Be);let tt=at.get(A),Q=y.state.lights,Tt=y.state.shadowsArray,Gt=Q.state.version,Ct=Z.getParameters(A,Q.state,Tt,W,K,y.state.lightProbeGridArray),Ft=Z.getProgramCacheKey(Ct),qt=tt.programs;tt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,tt.fog=W.fog;let Zt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;tt.envMap=w.get(A.envMap||tt.environment,Zt),tt.envMapRotation=tt.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",le),qt=new Map,tt.programs=qt,tt.programVariants=new Map);let de=qt.get(Ft);if(de!==void 0){if(tt.currentProgram===de&&tt.lightsStateVersion===Gt)return Sn(A,Ct),de}else Ct.uniforms=Z.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,K,Ct),A.onBeforeCompile(Ct,I),de=Z.acquireProgram(Ct,Ft),qt.set(Ft,de),tt.uniforms=Ct.uniforms;let Wt=tt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=nt.uniform),Sn(A,Ct),tt.needsLights=Cn(A),tt.lightsStateVersion=Gt,tt.needsLights&&(Wt.ambientLightColor.value=Q.state.ambient,Wt.sunLights.value=Q.state.sun,Wt.sunLightShadows.value=Q.state.sunShadow,Wt.directionalLights.value=Q.state.directional,Wt.directionalLightShadows.value=Q.state.directionalShadow,Wt.spotLights.value=Q.state.spot,Wt.spotLightShadows.value=Q.state.spotShadow,Wt.rectAreaLights.value=Q.state.rectArea,Wt.ltc_1.value=Q.state.rectAreaLTC1,Wt.ltc_2.value=Q.state.rectAreaLTC2,Wt.pointLights.value=Q.state.point,Wt.pointLightShadows.value=Q.state.pointShadow,Wt.hemisphereLights.value=Q.state.hemi,Wt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Wt.sunShadowCascade.value=Q.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Q.state.spotLightMatrix,Wt.spotLightMap.value=Q.state.spotLightMap,Wt.pointShadowMatrix.value=Q.state.pointShadowMatrix),tt.numLightProbeGrids=Fn(y.state.lightProbeGridArray),tt.currentProgram=de,tt.uniformsList=null,de}function Zn(A,W,K,tt,Q){let Tt=at.get(A),Gt=Tt.currentProgram.id+","+tt+","+Q,Ct=Tt.programVariants.get(Gt);return Ct===void 0?(Ct=bn(A,W,K),Tt.programVariants.set(Gt,Ct)):(Tt.currentProgram=Ct,Tt.uniformsList=null,Tt.outputColorSpace=tt,Tt.toneMapping=Q),Ct}function Ne(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=pr.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Sn(A,W){let K=at.get(A);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function pn(A,W,K,tt,Q){W.isScene!==!0&&(W=Be),ct.resetTextureUnits();let Tt=W.fog,Gt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?W.environment:null,Ct=O===null?I.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ye.workingColorSpace,Ft=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,qt=w.get(tt.envMap||Gt,Ft),Zt=tt.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,de=!!K.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Wt=!!K.morphAttributes.position,$t=!!K.morphAttributes.normal,fe=!!K.morphAttributes.color,xe=Ii;tt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(xe=I.toneMapping);let we=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,je=we!==void 0?we.length:0,Lt=at.get(tt),Oe=y.state.lights;if(ve===!0&&(ze===!0||A!==Y)){let Ae=A===Y&&tt.id===z;nt.setState(tt,A,Ae)}let _e=!1,Jn=!1;tt.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Oe.state.version||Q.isBatchedMesh&&Lt.batching===!1||!Q.isBatchedMesh&&Lt.batching===!0||Q.isBatchedMesh&&Lt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Lt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Lt.instancing===!1||!Q.isInstancedMesh&&Lt.instancing===!0||Q.isSkinnedMesh&&Lt.skinning===!1||!Q.isSkinnedMesh&&Lt.skinning===!0||Q.isInstancedMesh&&Lt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Lt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Lt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Lt.instancingMorph===!1&&Q.morphTexture!==null||Lt.envMap!==qt||tt.fog===!0&&Lt.fog!==Tt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==nt.numPlanes||Lt.numIntersection!==nt.numIntersection)||Lt.vertexAlphas!==Zt||Lt.vertexTangents!==de||Lt.morphTargets!==Wt||Lt.morphNormals!==$t||Lt.morphColors!==fe||Lt.morphTargetsCount!==je||Lt.numLightProbeGrids!==Fn(y.state.lightProbeGridArray)?_e=!0:(Lt.outputColorSpace!==Ct||Lt.toneMapping!==xe)&&(Jn=!0):(_e=!0,Lt.__version=tt.version);let Ze=Lt.currentProgram;(_e===!0||Jn===!0)&&(Ze=Jn===!0?Zn(tt,W,Q,Ct,xe):bn(tt,W,Q),V&&tt.isNodeMaterial&&V.onUpdateProgram(tt,Ze,Lt));let gs=!1,Kn=!1,xi=!1,ie=Ze.getUniforms(),Je=Lt.uniforms;if(B.useProgram(Ze.program)&&(gs=!0,Kn=!0,xi=!0),tt.id!==z&&(z=tt.id,Kn=!0),gs||Y!==A){B.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ie.setValue(M,"projectionMatrix",A.projectionMatrix),ie.setValue(M,"viewMatrix",A.matrixWorldInverse);let He=ie.map.cameraPosition;He!==void 0&&He.setValue(M,De.setFromMatrixPosition(A.matrixWorld)),J.logarithmicDepthBuffer&&ie.setValue(M,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ie.setValue(M,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,Kn=!0,xi=!0)}if(Lt.needsLights&&(Oe.state.sunShadowMap.length>0&&ie.setValue(M,"sunShadowMap",Oe.state.sunShadowMap,ct),Oe.state.directionalShadowMap.length>0&&ie.setValue(M,"directionalShadowMap",Oe.state.directionalShadowMap,ct),Oe.state.spotShadowMap.length>0&&ie.setValue(M,"spotShadowMap",Oe.state.spotShadowMap,ct),Oe.state.pointShadowMap.length>0&&ie.setValue(M,"pointShadowMap",Oe.state.pointShadowMap,ct)),Q.isSkinnedMesh){ie.setOptional(M,Q,"bindMatrix"),ie.setOptional(M,Q,"bindMatrixInverse");let Ae=Q.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ie.setValue(M,"boneTexture",Ae.boneTexture,ct))}Q.isBatchedMesh&&(ie.setOptional(M,Q,"batchingTexture"),ie.setValue(M,"batchingTexture",Q._matricesTexture,ct),ie.setOptional(M,Q,"batchingIdTexture"),ie.setValue(M,"batchingIdTexture",Q._indirectTexture,ct),ie.setOptional(M,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ie.setValue(M,"batchingColorTexture",Q._colorsTexture,ct));let On=K.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&U.update(Q,K,Ze),(Kn||Lt.receiveShadow!==Q.receiveShadow)&&(Lt.receiveShadow=Q.receiveShadow,ie.setValue(M,"receiveShadow",Q.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&W.environment!==null&&(Je.envMapIntensity.value=W.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=qx()),Kn){if(ie.setValue(M,"toneMappingExposure",I.toneMappingExposure),Lt.needsLights&&wn(Je,xi),Tt&&tt.fog===!0&&ot.refreshFogUniforms(Je,Tt),ot.refreshMaterialUniforms(Je,tt,bt,Ut,y.state.transmissionRenderTarget[A.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Ae=T,He=0;for(let kn of y.state.lightProbeGridArray)kn.texture!==null&&(Ae.textures[He]=kn.texture,Ae.min[He]=kn.boundingBox.min,Ae.max[He]=kn.boundingBox.max,Ae.resolution[He]=kn.resolution,Ae.intensity[He]=kn.intensity,He++);for(let kn in Ae)Ae[kn].length=He;Je.probesSH.value=Ae.textures,Je.probesMin.value=Ae.min,Je.probesMax.value=Ae.max,Je.probesResolution.value=Ae.resolution,Je.probesIntensity.value=Ae.intensity}pr.upload(M,Ne(Lt),Je,ct)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(pr.upload(M,Ne(Lt),Je,ct),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ie.setValue(M,"center",Q.center),ie.setValue(M,"modelViewMatrix",Q.modelViewMatrix),ie.setValue(M,"normalMatrix",Q.normalMatrix),ie.setValue(M,"modelMatrix",Q.matrixWorld),tt.uniformsGroups!==void 0){let Ae=tt.uniformsGroups;for(let He=0,kn=Ae.length;He<kn;He++){let Sr=Ae[He];Pt.update(Sr,Ze),Pt.bind(Sr,Ze)}}return Ze}function wn(A,W){A.ambientLightColor.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Cn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,W,K){let tt=at.get(A);tt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),at.get(A.texture).__webglTexture=W,at.get(A.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:K,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let K=at.get(A);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,K=0){O=A,q=W,N=K;let tt=null,Q=!1,Tt=!1;if(A){let Ct=at.get(A);if(Ct.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(M.FRAMEBUFFER,Ct.__webglFramebuffer),mt.copy(A.viewport),At.copy(A.scissor),yt=A.scissorTest,B.viewport(mt),B.scissor(At),B.setScissorTest(yt),z=-1;return}else if(Ct.__webglFramebuffer===void 0)ct.setupRenderTarget(A);else if(Ct.__hasExternalTextures)ct.rebindTextures(A,at.get(A.texture).__webglTexture,at.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Zt=A.depthTexture;if(Ct.__boundDepthTexture!==Zt){if(Zt!==null&&at.has(Zt)&&(A.width!==Zt.image.width||A.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(A)}}let Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Tt=!0);let qt=at.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[W])?tt=qt[W][K]:tt=qt[W],Q=!0):A.samples>0&&ct.useMultisampledRTT(A)===!1?tt=at.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?tt=qt[K]:tt=qt,mt.copy(A.viewport),At.copy(A.scissor),yt=A.scissorTest}else mt.copy(Vt).multiplyScalar(bt).round(),At.copy(oe).multiplyScalar(bt).round(),yt=ue;if(K!==0&&(tt=F),B.bindFramebuffer(M.FRAMEBUFFER,tt)&&B.drawBuffers(A,tt),B.viewport(mt),B.scissor(At),B.setScissorTest(yt),Q){let Ct=at.get(A.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ct.__webglTexture,K)}else if(Tt){let Ct=W;for(let Ft=0;Ft<A.textures.length;Ft++){let qt=at.get(A.textures[Ft]);M.framebufferTextureLayer(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0+Ft,qt.__webglTexture,K,Ct)}}else if(A!==null&&K!==0){let Ct=at.get(A.texture);M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ct.__webglTexture,K)}z=-1};function Ki(A){let W=at.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=J.textureFormatReadable(A.format),W.__typeReadable=J.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,K,tt,Q,Tt,Gt,Ct=0){if(!(A&&A.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let qt=B.getBoundFramebuffer(M.READ_FRAMEBUFFER);B.bindFramebuffer(M.READ_FRAMEBUFFER,Ft);try{let Zt=A.textures[Ct],de=Zt.format,Wt=Zt.type;A.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Ct);let $t=Ki(Zt);if($t.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-tt&&K>=0&&K<=A.height-Q&&M.readPixels(W,K,tt,Q,vt.convert(de),vt.convert(Wt),Tt)}finally{B.bindFramebuffer(M.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(A,W,K,tt,Q,Tt,Gt,Ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=at.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Gt!==void 0&&(Ft=Ft[Gt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(W>=0&&W<=A.width-tt&&K>=0&&K<=A.height-Q){let qt=B.getBoundFramebuffer(M.READ_FRAMEBUFFER);B.bindFramebuffer(M.READ_FRAMEBUFFER,Ft);let Zt=A.textures[Ct],de=Zt.format,Wt=Zt.type;A.textures.length>1&&M.readBuffer(M.COLOR_ATTACHMENT0+Ct);let $t=Ki(Zt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fe=M.createBuffer();M.bindBuffer(M.PIXEL_PACK_BUFFER,fe),M.bufferData(M.PIXEL_PACK_BUFFER,Tt.byteLength,M.STREAM_READ),M.readPixels(W,K,tt,Q,vt.convert(de),vt.convert(Wt),0),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),B.bindFramebuffer(M.READ_FRAMEBUFFER,qt);let xe=M.fenceSync(M.SYNC_GPU_COMMANDS_COMPLETE,0);return M.flush(),await Vu(M,xe,4),M.bindBuffer(M.PIXEL_PACK_BUFFER,fe),M.getBufferSubData(M.PIXEL_PACK_BUFFER,0,Tt),M.bindBuffer(M.PIXEL_PACK_BUFFER,null),M.deleteBuffer(fe),M.deleteSync(xe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,K=0){let tt=Math.pow(2,-K),Q=Math.floor(A.image.width*tt),Tt=Math.floor(A.image.height*tt),Gt=W!==null?W.x:0,Ct=W!==null?W.y:0;ct.setTexture2D(A,0),B.activeTexture(M.TEXTURE0),M.copyTexSubImage2D(M.TEXTURE_2D,K,0,0,Gt,Ct,Q,Tt),B.unbindTexture()},this.copyTextureToTexture=function(A,W,K=null,tt=null,Q=0,Tt=0){let Gt,Ct,Ft,qt,Zt,de,Wt,$t,fe,xe=A.isCompressedTexture?A.mipmaps[Tt]:A.image;if(K!==null)Gt=K.max.x-K.min.x,Ct=K.max.y-K.min.y,Ft=K.isBox3?K.max.z-K.min.z:1,qt=K.min.x,Zt=K.min.y,de=K.isBox3?K.min.z:0;else{let ie=Math.pow(2,-Q);Gt=Math.floor(A.width*ie),Ct=Math.floor(A.height*ie),A.isDataArrayTexture?Ft=xe.depth:A.isData3DTexture?Ft=Math.floor(xe.depth*ie):Ft=1,qt=0,Zt=0,de=0}tt!==null?(Wt=tt.x,$t=tt.y,fe=tt.z):(Wt=0,$t=0,fe=0);let we=vt.convert(W.format),je=vt.convert(W.type),Lt;W.isData3DTexture?(ct.setTexture3D(W,0),Lt=M.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(ct.setTexture2DArray(W,0),Lt=M.TEXTURE_2D_ARRAY):(ct.setTexture2D(W,0),Lt=M.TEXTURE_2D),B.activeTexture(M.TEXTURE0),B.pixelStorei(M.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(M.UNPACK_ALIGNMENT,W.unpackAlignment);let Oe=B.getParameter(M.UNPACK_ROW_LENGTH),_e=B.getParameter(M.UNPACK_IMAGE_HEIGHT),Jn=B.getParameter(M.UNPACK_SKIP_PIXELS),Ze=B.getParameter(M.UNPACK_SKIP_ROWS),gs=B.getParameter(M.UNPACK_SKIP_IMAGES);B.pixelStorei(M.UNPACK_ROW_LENGTH,xe.width),B.pixelStorei(M.UNPACK_IMAGE_HEIGHT,xe.height),B.pixelStorei(M.UNPACK_SKIP_PIXELS,qt),B.pixelStorei(M.UNPACK_SKIP_ROWS,Zt),B.pixelStorei(M.UNPACK_SKIP_IMAGES,de);let Kn=A.isDataArrayTexture||A.isData3DTexture,xi=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let ie=at.get(A),Je=at.get(W),On=at.get(ie.__renderTarget),Ae=at.get(Je.__renderTarget);B.bindFramebuffer(M.READ_FRAMEBUFFER,On.__webglFramebuffer),B.bindFramebuffer(M.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let He=0;He<Ft;He++)Kn&&(M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,at.get(A).__webglTexture,Q,de+He),M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,at.get(W).__webglTexture,Tt,fe+He)),M.blitFramebuffer(qt,Zt,qt+Gt,Zt+Ct,Wt,$t,Wt+Gt,$t+Ct,M.DEPTH_BUFFER_BIT,M.NEAREST);B.bindFramebuffer(M.READ_FRAMEBUFFER,null),B.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||at.has(A)){let ie=at.get(A),Je=at.get(W);B.bindFramebuffer(M.READ_FRAMEBUFFER,H),B.bindFramebuffer(M.DRAW_FRAMEBUFFER,X);for(let On=0;On<Ft;On++)Kn?M.framebufferTextureLayer(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,ie.__webglTexture,Q,de+On):M.framebufferTexture2D(M.READ_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,ie.__webglTexture,Q),xi?M.framebufferTextureLayer(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,Je.__webglTexture,Tt,fe+On):M.framebufferTexture2D(M.DRAW_FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Je.__webglTexture,Tt),Q!==0?M.blitFramebuffer(qt,Zt,qt+Gt,Zt+Ct,Wt,$t,Wt+Gt,$t+Ct,M.COLOR_BUFFER_BIT,M.NEAREST):xi?M.copyTexSubImage3D(Lt,Tt,Wt,$t,fe+On,qt,Zt,Gt,Ct):M.copyTexSubImage2D(Lt,Tt,Wt,$t,qt,Zt,Gt,Ct);B.bindFramebuffer(M.READ_FRAMEBUFFER,null),B.bindFramebuffer(M.DRAW_FRAMEBUFFER,null)}else xi?A.isDataTexture||A.isData3DTexture?M.texSubImage3D(Lt,Tt,Wt,$t,fe,Gt,Ct,Ft,we,je,xe.data):W.isCompressedArrayTexture?M.compressedTexSubImage3D(Lt,Tt,Wt,$t,fe,xe.width,xe.height,Ft,we,xe.data):M.texSubImage3D(Lt,Tt,Wt,$t,fe,Gt,Ct,Ft,we,je,xe):A.isDataTexture?M.texSubImage2D(M.TEXTURE_2D,Tt,Wt,$t,Gt,Ct,we,je,xe.data):A.isCompressedTexture?M.compressedTexSubImage2D(M.TEXTURE_2D,Tt,Wt,$t,xe.width,xe.height,we,xe.data):M.texSubImage2D(M.TEXTURE_2D,Tt,Wt,$t,Gt,Ct,we,je,xe);B.pixelStorei(M.UNPACK_ROW_LENGTH,Oe),B.pixelStorei(M.UNPACK_IMAGE_HEIGHT,_e),B.pixelStorei(M.UNPACK_SKIP_PIXELS,Jn),B.pixelStorei(M.UNPACK_SKIP_ROWS,Ze),B.pixelStorei(M.UNPACK_SKIP_IMAGES,gs),Tt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&M.generateMipmap(Lt),B.unbindTexture()},this.initRenderTarget=function(A){at.get(A).__webglFramebuffer===void 0&&ct.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ct.setTextureCube(A,0):A.isData3DTexture?ct.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ct.setTexture2DArray(A,0):ct.setTexture2D(A,0),B.unbindTexture()},this.resetState=function(){q=0,N=0,O=null,B.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var Td=[["vatara","\u09AD\u09BE\u099F\u09BE\u09B0\u09BE","Vatara",["\u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7, \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u0993 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u09B0 \u0997\u09BE \u0998\u09C7\u0981\u09B7\u09C7 \u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u0964 \u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09AE\u09CB\u09A1\u09BC \u09A5\u09C7\u0995\u09C7 \u0997\u09C1\u09B2\u09B6\u09BE\u09A8, \u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09A4\u09BF\u09A8 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09B8\u09B9\u099C\u0964","\u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AA\u09BE\u09A1\u09BC\u09BE \u0986\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u09A6\u09C1\u099F\u09CB\u0987 \u0986\u099B\u09C7\u0964 \u09AC\u09BE\u099C\u09BE\u09B0, \u09B8\u09CD\u0995\u09C1\u09B2 \u0993 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u09B9\u09BE\u0981\u099F\u09BE\u09B0 \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC \u09AC\u09B2\u09C7 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A8\u09C7\u0995\u09C7 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u09A8\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C7\u0995 \u0997\u09B2\u09BF \u09B8\u09B0\u09C1\u0964 \u09AA\u09CD\u09B2\u099F \u09A6\u09C7\u0996\u09A4\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0986\u09B8\u09B2 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A5 \u09AE\u09BE\u09AA\u09C1\u09A8 \u098F\u09AC\u0982 \u09AC\u09B0\u09CD\u09B7\u09BE\u09AF\u09BC \u09AA\u09BE\u09A8\u09BF \u099C\u09AE\u09C7 \u0995\u09BF \u09A8\u09BE, \u09AC\u09BE\u09B8\u09BF\u09A8\u09CD\u09A6\u09BE\u09A6\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Vatara sits beside Pragati Sarani, right next to Baridhara and Bashundhara. From Notun Bazar it is easy to reach Gulshan, Kuril and Badda.","It has both old neighbourhoods and new buildings. Markets, schools and hospitals are within walking distance, which many families like.","Many inner lanes are narrow. When you visit a plot, measure the real road width and ask residents whether water collects in the rainy season."]],["badda","\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE","Badda",["\u0997\u09C1\u09B2\u09B6\u09BE\u09A8\u09C7\u09B0 \u09A0\u09BF\u0995 \u09AA\u09C1\u09AC\u09C7, \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09A6\u09C1\u0987 \u09AA\u09BE\u09B6 \u099C\u09C1\u09A1\u09BC\u09C7 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u0964 \u0989\u09A4\u09CD\u09A4\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09AE\u09A7\u09CD\u09AF \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE \u0993 \u09AE\u09C7\u09B0\u09C1\u09B2, \u09A4\u09BF\u09A8 \u0985\u0982\u09B6\u09C7\u09B0 \u099A\u09B0\u09BF\u09A4\u09CD\u09B0 \u09A4\u09BF\u09A8 \u09B0\u0995\u09AE\u0964","\u0997\u09C1\u09B2\u09B6\u09BE\u09A8 \u09B2\u09BF\u0982\u0995 \u09B0\u09CB\u09A1 \u0993 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2 \u0995\u09BE\u099B\u09C7 \u09B9\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u0985\u09AB\u09BF\u09B8\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4\u09C7\u09B0 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE \u09AC\u09C7\u09B6\u09BF\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u09B2\u09BE\u0995\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7 \u09AF\u09C7\u09A4\u09C7 \u09B9\u09AF\u09BC \u09A8\u09BE\u0964","\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u0998\u09A8\u09AC\u09B8\u09A4\u09BF \u09AC\u09B2\u09C7 \u099C\u09AE\u09BF \u099B\u09CB\u099F \u099B\u09CB\u099F \u09AD\u09BE\u0997\u09C7 \u09A5\u09BE\u0995\u09C7, \u09AE\u09BE\u09B2\u09BF\u0995\u0993 \u0985\u09A8\u09C7\u0995 \u09B8\u09AE\u09AF\u09BC \u098F\u0995\u09BE\u09A7\u09BF\u0995\u0964 \u0993\u09AF\u09BC\u09BE\u09B0\u09BF\u09B6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u0995\u09BE\u0997\u099C \u09AC\u09BE\u09A1\u09BC\u09A4\u09BF \u09AF\u09A4\u09CD\u09A8 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"],["Badda lies just east of Gulshan, on both sides of Pragati Sarani. North Badda, Middle Badda and Merul each have their own character.","The Gulshan link road and Hatirjheel are close, so getting to work is convenient. You rarely need to leave the area for daily shopping.","Because it is old and dense, land is held in small pieces, often by several owners. Take extra care with inheritance and partition papers."]],["rampura","\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE","Rampura",["\u09AE\u09BE\u09B2\u09BF\u09AC\u09BE\u0997 \u0986\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE, \u09AA\u09BE\u09B6\u09C7\u0987 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2\u0964 \u09A1\u09BF\u0986\u0987\u099F\u09BF \u09B0\u09CB\u09A1 \u09A7\u09B0\u09C7 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09A6\u09C1\u0987 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","\u09AC\u09B9\u09C1 \u09AC\u099B\u09B0\u09C7\u09B0 \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B2\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09AC\u09BE\u099C\u09BE\u09B0, \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE \u0993 \u0997\u09A3\u09AA\u09B0\u09BF\u09AC\u09B9\u09A8 \u09B8\u09AC\u0987 \u0997\u09CB\u099B\u09BE\u09A8\u09CB\u0964 \u09AE\u09A7\u09CD\u09AF\u09AC\u09BF\u09A4\u09CD\u09A4 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u098F\u099F\u09BF \u09AA\u09B0\u09BF\u099A\u09BF\u09A4 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE\u0964","\u0996\u09BE\u09B2\u09BF \u099C\u09AE\u09BF \u0995\u09AE, \u09A4\u09BE\u0987 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u09BF \u09AD\u09C7\u0999\u09C7 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0995\u09B0\u09BE\u09B0 \u09B8\u09C1\u09AF\u09CB\u0997\u0987 \u09AC\u09C7\u09B6\u09BF \u0986\u09B8\u09C7\u0964 \u09AD\u09BE\u09A1\u09BC\u09BE\u099F\u09BF\u09AF\u09BC\u09BE, \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u098B\u09A3 \u0993 \u09B8\u09AC \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AE\u09A4\u09BF \u0986\u0997\u09C7 \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u0995\u09B0\u09C1\u09A8\u0964"],["Rampura is between Malibagh and Badda, beside Hatirjheel. DIT Road connects it to both sides of the city.","As a long-established residential area it has settled schools, markets, healthcare and public transport. It is a familiar address for middle-income families.","Empty land is rare, so most chances come from replacing an old house. Settle the tenants, old loans and the consent of every owner first."]],["banasree","\u09AC\u09A8\u09B6\u09CD\u09B0\u09C0","Banasree",["\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE\u09B0 \u09AA\u09C1\u09AC\u09C7, \u0996\u09BE\u09B2\u09C7\u09B0 \u09AA\u09BE\u09A1\u09BC \u09A7\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09A8\u09B6\u09CD\u09B0\u09C0\u0964 \u0993\u09AA\u09BE\u09B0\u09C7\u0987 \u0986\u09AB\u09A4\u09BE\u09AC\u09A8\u0997\u09B0\u0964","\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0986\u09B0 \u09AA\u09CD\u09B2\u099F \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0995\u09B0\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09B2\u09C7 \u09AC\u09BE\u09A1\u09BC\u09BF \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u0993 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AC\u09CD\u09B2\u0995\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE \u0986\u099B\u09C7\u0964","\u0986\u09AC\u09BE\u09B8\u09A8 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F \u09B9\u09B2\u09C7 \u09AE\u09C2\u09B2 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6\u09C7\u09B0 \u0995\u09BE\u0997\u099C, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AC\u0995\u09C7\u09AF\u09BC\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8\u0964 \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7, \u09A4\u09BE\u0987 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09BE\u09A8\u0964"],["Banasree is a residential area east of Rampura, laid out in blocks along the canal. Aftabnagar is on the other side.","Planned roads and plots make houses easy to find and reach. Each block has schools, shops and healthcare.","For a plot in a housing project, check the original allotment, transfer permission and any project dues. The land may be filled, so have the soil tested."]],["syed-nagar","\u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0","Syed Nagar",["\u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7, \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u09AF\u09BC\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0\u0964 \u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09BE\u099B\u09C7, \u0986\u09AC\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B6\u09BE\u09A8\u09CD\u09A4 \u09AA\u09BE\u09A1\u09BC\u09BE\u0964","\u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0989\u09A0\u099B\u09C7, \u09A4\u09BE\u0987 \u09AA\u099B\u09A8\u09CD\u09A6\u09AE\u09A4\u09CB \u09AE\u09BE\u09AA\u09C7\u09B0 \u099C\u09AE\u09BF \u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE \u09A4\u09C1\u09B2\u09A8\u09BE\u09AE\u09C2\u09B2\u0995 \u09AC\u09C7\u09B6\u09BF\u0964 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE \u0993 \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u09A6\u09C1\u099F\u09CB\u0987 \u0995\u09BE\u099B\u09C7\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09CB\u09A5\u09BE\u0993 \u0995\u09CB\u09A5\u09BE\u0993 \u098F\u0996\u09A8\u09CB \u09B8\u09B0\u09C1 \u09AC\u09BE \u0985\u09B8\u09AE\u09BE\u09AA\u09CD\u09A4\u0964 \u09AA\u09BE\u09A8\u09BF \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5, \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8 \u0986\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u0995\u09B0\u09BE\u09B0 \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Syed Nagar is inside Vatara, near Madani Avenue. The main road is close, yet the inner lanes stay quiet.","New buildings are going up, so the chance of finding a plot of the right size is better. Both Bashundhara and Baridhara are near.","Some inner roads are still narrow or unfinished. Find out about drainage, gas lines and any plan to widen the road."]],["satarkul","\u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2","Satarkul",["\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2, \u09AF\u09C7\u0996\u09BE\u09A8\u09C7 \u09B6\u09B9\u09B0 \u098F\u0996\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u09AD\u09BF\u09A1\u09BC \u0995\u09AE, \u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u09B6\u09BF\u0964","\u09AF\u09BE\u0981\u09B0\u09BE \u098F\u0995\u099F\u09C1 \u09B8\u09AE\u09AF\u09BC \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AC\u09BE\u09A8\u09BE\u09A4\u09C7 \u099A\u09BE\u09A8, \u09A4\u09BE\u0981\u09A6\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0996\u09BE\u09A8\u09C7 \u099C\u09AE\u09BF \u0996\u09CB\u0981\u099C\u09BE \u09B8\u09B9\u099C \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AE\u09C2\u09B2 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09B8\u0999\u09CD\u0997\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0986\u099B\u09C7\u0964","\u09A8\u09BF\u099A\u09C1 \u09AC\u09BE \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE, \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE\u09B0 \u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u099C\u09B2\u09BE\u09A7\u09BE\u09B0 \u09AC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099A\u09BF\u09B9\u09CD\u09A8, \u0986\u09B0 \u09AC\u09B0\u09CD\u09B7\u09BE\u0995\u09BE\u09B2\u09C7\u09B0 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE \u09A8\u09BE \u09A6\u09C7\u0996\u09C7 \u09B8\u09BF\u09A6\u09CD\u09A7\u09BE\u09A8\u09CD\u09A4 \u09A8\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE\u0964"],["Satarkul is east of Badda, where the city is still growing. It is less crowded and has more open space.","For those who can take their time to build, land may be easier to find here. Madani Avenue connects it to the main city.","Some land may be low or filled. Do not decide before a soil test, a look at the planning map for water bodies or roads, and a visit in the rainy season."]],["100-feet","\u09E7\u09E6\u09E6 \u09AB\u09BF\u099F","100 Feet",["\u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u099A\u09B2\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u0995\u09C7\u0987 \u09B8\u09AC\u09BE\u0987 \u09E7\u09E6\u09E6 \u09AB\u09BF\u099F \u09A8\u09BE\u09AE\u09C7 \u099A\u09C7\u09A8\u09C7\u09A8\u0964","\u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0995\u09BE\u09B0\u09A3\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u09B0\u09C7\u09B8\u09CD\u09A4\u09CB\u09B0\u09BE\u0981\u0993 \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u099A\u0993\u09A1\u09BC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09AA\u09BE\u09B6\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F\u09C7 \u09AD\u09AC\u09A8\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE\u0993 \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u09A4 \u09AD\u09BE\u09B2\u09CB\u0964","\u09AE\u09C2\u09B2 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B2\u09BE\u0997\u09CB\u09AF\u09BC\u09BE \u099C\u09AE\u09BF\u09B0 \u09A6\u09B0 \u09AC\u09C7\u09B6\u09BF\u0964 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A7\u09BF\u0997\u09CD\u09B0\u09B9\u09A3 \u09AC\u09BE \u099B\u09BE\u09A1\u09BC\u09C7\u09B0 \u09AC\u09BF\u09B7\u09AF\u09BC \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8, \u0986\u09B0 \u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u09B6\u09AC\u09CD\u09A6 \u09AE\u09BE\u09A5\u09BE\u09AF\u09BC \u09B0\u09C7\u0996\u09C7 \u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0 \u09AA\u09C7\u099B\u09A8\u09C7 \u09B0\u09BE\u0996\u09BE\u09B0 \u0995\u09A5\u09BE \u09AD\u09BE\u09AC\u09C1\u09A8\u0964"],["100 Feet is what everyone calls Madani Avenue, the wide road running east from Notun Bazar.","The wide road makes travel easy, and shops and restaurants keep opening. Plots beside a wide road usually have better building potential.","Land on the main road costs more. Check for any acquisition or road setback, and consider placing bedrooms at the back because of traffic noise."]],["bashundhara","\u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE","Bashundhara",["\u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7 \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09A1\u09BC \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u0964 \u0995\u09BE\u099B\u09C7\u0987 \u09AF\u09AE\u09C1\u09A8\u09BE \u09AB\u09BF\u0989\u099A\u09BE\u09B0 \u09AA\u09BE\u09B0\u09CD\u0995\u0964","\u09A8\u09B0\u09CD\u09A5 \u09B8\u09BE\u0989\u09A5 \u0993 \u0987\u09A8\u09CD\u09A1\u09BF\u09AA\u09C7\u09A8\u09A1\u09C7\u09A8\u09CD\u099F \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC, \u098F\u09AD\u09BE\u09B0\u0995\u09C7\u09AF\u09BC\u09BE\u09B0 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u0986\u09B0 \u0997\u09CB\u099B\u09BE\u09A8\u09CB \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u09A5\u09BE\u0995\u09BE\u09AF\u09BC \u099A\u09BE\u09B9\u09BF\u09A6\u09BE \u09B8\u09BE\u09B0\u09BE \u09AC\u099B\u09B0 \u09A5\u09BE\u0995\u09C7\u0964","\u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09A8\u09BF\u099C\u09B8\u09CD\u09AC \u09A8\u09BF\u09AF\u09BC\u09AE \u0986\u099B\u09C7\u0964 \u09AA\u09CD\u09B2\u099F\u09C7\u09B0 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u09B6\u09B0\u09CD\u09A4 \u0986\u0997\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964 \u09A6\u09C2\u09B0\u09C7\u09B0 \u09AC\u09CD\u09B2\u0995\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0993 \u09B8\u09C7\u09AC\u09BE \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09C7 \u0986\u09B8\u09C1\u09A8\u0964"],["Bashundhara is a large residential area divided into blocks, beside Kuril and Pragati Sarani. Jamuna Future Park is close by.","North South and Independent universities, Evercare Hospital and orderly roads keep demand steady all year.","The project has its own rules. Learn about allotment, transfer permission and building conditions first. For the farther blocks, see for yourself whether roads and services have reached them."]]];var _r={s:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","South"],n:["\u0989\u09A4\u09CD\u09A4\u09B0","North"],e:["\u09AA\u09C2\u09B0\u09CD\u09AC","East"],w:["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","West"],se:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","South-east"],sw:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","South-west"]};var Yx={katha:5,kprice:60,reg:10,floors:8,units:2,size:1200,extra:0,rate:2600,design:5,lift:35,util:15,other:0,cont:5,fee:0,owner:0,step:0},Y1=Object.keys(Yx);var Ni={garden:["\u099B\u09BE\u09A6\u09AC\u09BE\u0997\u09BE\u09A8","Rooftop garden",2],pool:["\u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u09AA\u09C1\u09B2","Swimming pool",2],hall:["\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF \u09B0\u09C1\u09AE","Community room",2],seat:["\u09AC\u09B8\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Seating area",1],bbq:["\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989","Barbecue",1],gym:["\u099C\u09BF\u09AE","Gym",1.2],play:["\u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09A6\u09C7\u09B0 \u0996\u09C7\u09B2\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Children\u2019s play area",1.2],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space",1],wash:["\u0995\u09BE\u09AA\u09A1\u09BC \u09B6\u09C1\u0995\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Drying area",1],solar:["\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2","Solar panels",1]},Ad=s=>[...new Set(String(s||"").split(","))].filter(t=>Object.hasOwn(Ni,t));var Ls={col:{white:["\u09B8\u09BE\u09A6\u09BE","#e9e4d8","#c9c2b2"],brick:["\u0987\u099F\u09C7\u09B0 \u09B2\u09BE\u09B2","#a65a40","#83422d"],wood:["\u0995\u09BE\u09A0\u09C7\u09B0 \u09AC\u09BE\u09A6\u09BE\u09AE\u09BF","#9a6b42","#76502f"],grey:["\u09A7\u09C2\u09B8\u09B0","#8d979b","#6c7579"],green:["\u09B8\u09AC\u09C1\u099C\u09BE\u09AD","#7f9a83","#617a66"]},ground:{park:"\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE",shop:"\u09A6\u09CB\u0995\u09BE\u09A8"}};var En=.3048,sh=.092903,ih=720,Zx="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Ed=s=>String(s??"").replace(/[০-৯]/g,t=>Zx.indexOf(t)),on=s=>{let t=parseFloat(Ed(s).replace(/,/g,""));return isFinite(t)&&t>0?t:0},vr={living:["\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0","Living"],dining:["\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0","Dining"],kitchen:["\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0","Kitchen"],bed:["\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedroom"],master:["\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u09AC\u09C7\u09A1","Master bed"],bath:["\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bath"],foyer:["\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"],corr:["\u0995\u09B0\u09BF\u09A1\u09B0","Passage"],store:["\u09B8\u09CD\u099F\u09CB\u09B0","Store"],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space"]},Rd={glass:["\u0995\u09BE\u099A\u09C7\u09B0","Glass"],steel:["\u09B2\u09CB\u09B9\u09BE\u09B0","Steel"],wall:["\u09A6\u09C7\u09AF\u09BC\u09BE\u09B2","Solid"]},Cd={land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF (\u09AE\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09A1\u09CD\u09B0\u09CB\u09A8)",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF \u09AC\u09BE \u09A8\u0995\u09B6\u09BE",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE",draw:"\u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0\u09B0 \u0986\u0981\u0995\u09BE \u09AA\u09BE\u09A4\u09BE",other:"\u0985\u09A8\u09CD\u09AF"},Jx={w:6,l:6,road:6,roadB:6,roadL:6,roadR:6,corner:1,face:2,beds:2,baths:2,balc:2,base:1,rail:5,rooms:700,map:60,pf:1,hid:1};function Id(s){let t=" "+Ed(s).replace(/(\d),(?=\d)/g,"$1").replace(/[×✕]|(?<=\d)\s*[*]\s*(?=\d)/g,"x").replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC")+" ",e={c:{},b:{},d3:{},sched:{}},n=(...v)=>{for(let P of v){let I=t.match(P);if(I){let k=on(I[1]);if(k)return k}}return 0},i=v=>v.test(t),r="(?!\\s*(?:\u09A8\u09BE|\u09A8\u09C7\u0987|\u09A8\u09BE\u0987|\u09B9\u09AC\u09C7 \u09A8\u09BE|\u09A5\u09BE\u0995\u09AC\u09C7 \u09A8\u09BE|lagbe na|nai|hobe na|thakbe na))",o=v=>new RegExp("(?:"+v+")(?:\u0993|\u099F\u09BE|\u099F\u09BF)?"+r,"i").test(t),a="(?:\u09AB\u09C1\u099F|\u09AB\u09BF\u099F|feet|foot|fit|fut|ft|')",l="(?:\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE|tola|tala|storey|storied|stories|story|floors?)",h="(\\d+(?:\\.\\d+)?)",c=t.match(/(?:প্রজেক্ট(?:ের|র)?\s*নাম|প্রকল্পের\s*নাম|ভবনের\s*নাম|project(?:\s*er)?\s*na(?:me|m)|name|নাম|naam|nam)\s*(?:হলো|হবে|holo|hobe|is)?\s*[:=\-–]?\s*["“']?([^\n"”।,;]{2,60})/i);c&&(e.name=c[1].split(/[.।]\s/)[0].trim().replace(/\s+(?:হবে|hobe)$/i,""));for(let v of[...Td].sort((P,I)=>I[1].length-P[1].length))if(t.includes(v[1].replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))||t.includes(v[1])||t.toLowerCase().includes(v[2].toLowerCase())){e.areaBn=v[1],e.areaEn=v[2];break}let d="(?:\u0995\u09BE\u09A0\u09BE|\u0995\u09BE\u09A0\u09BE\u09B0|katha|kattha|kata|kahta)",u="(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)?";c=t.match(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti)?\\s*"+d+"(?:\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|\u098F\u09B0|r|er))?\\s*(?:\u09A6\u09BE\u09AE|dam|price)?\\s*[:=]?\\s*"+h+"\\s*(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)","i")),c&&(e.c.kprice=on(c[1])*(/কোটি|crore|koti/i.test(c[2])?100:1)),e.c.katha=n(new RegExp(h+"\\s*"+d,"i"),new RegExp("(?:\u099C\u09AE\u09BF|land|jomi)\\s*[:=]?\\s*"+h+"\\s*"+d,"i"));let f=[["master","\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0\\s*(?:\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0)?|master\\s*(?:bed(?:room)?)?"],["bed","\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0|bed(?:room|rum)?"],["living","\u09A1\u09CD\u09B0\u09AF\u09BC\u09BF\u0982|\u09B2\u09BF\u09AD\u09BF\u0982|\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0|drawing|living|droing"],["dining","\u09A1\u09BE\u0987\u09A8\u09BF\u0982|\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0|dining"],["kitchen","\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0|\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE \u0998\u09B0|\u0995\u09BF\u099A\u09C7\u09A8|kitchen|kichen"],["bath","\u09AC\u09BE\u09A5(?:\u09B0\u09C1\u09AE)?|\u099F\u09AF\u09BC\u09B2\u09C7\u099F|bath(?:room)?|toilet|washroom"],["store","\u09B8\u09CD\u099F\u09CB\u09B0|store"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C(?:\u09C7\u09B0)?\\s*(?:\u0998\u09B0|\u099C\u09BE\u09AF\u09BC\u0997\u09BE)?|prayer|namaz"]],_=h+"\\s*"+a+"?\\s*(?:x|by|\u09AC\u09BE\u0987|bai)\\s*"+h,p=t,m=[];for(let v of t.matchAll(new RegExp("("+f.map(P=>P[1]).join("|")+")(?:\\s*(?:room|\u09B0\u09C1\u09AE|\u0998\u09B0))?\\s*(?:-?\\s*\\d\\s*(?=[:=(\u2013-]))?\\s*[:=\\-\u2013(]?\\s*"+_,"gi"))){let P=f.find(V=>new RegExp("^(?:"+V[1]+")$","i").test(v[1].trim()))?.[0],I=on(v[2]),k=on(v[3]);P&&I>=3&&k>=3&&I<=60&&k<=60&&(m.push(`${P} ${I}x${k}`),p=p.replace(v[0]," "))}m.length>1&&(e.d3.rooms=m.join(`
`));for(let v of p.matchAll(new RegExp(_,"gi"))){let P=on(v[1]),I=on(v[2]);if(P>=18&&I>=18&&P<=400&&I<=400){e.d3.w=P,e.d3.l=I;break}}c=p.match(new RegExp("(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B8\u09CD\u09A5|\u09B8\u09BE\u09AE\u09A8\u09C7|chowra|width|front)\\s*[:=]?\\s*"+h+"\\s*"+a+"(?!\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE\\s*|wide\\s*)?(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta))","i")),c&&!e.d3.w&&on(c[1])>=18&&(e.d3.w=on(c[1])),c=p.match(new RegExp("(?:\u09B2\u09AE\u09CD\u09AC\u09BE|\u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF|\u0997\u09AD\u09C0\u09B0|lomba|length|depth)\\s*[:=]?\\s*"+h+"\\s*"+a,"i")),c&&!e.d3.l&&on(c[1])>=18&&(e.d3.l=on(c[1]));for(let[v,P]of[["roadB","\u09AA\u09BF\u099B\u09A8\u09C7|\u09AA\u09C7\u099B\u09A8\u09C7|\u09AA\u09BF\u099B\u09A8\u09C7\u09B0|\u09AA\u09C7\u099B\u09A8\u09C7\u09B0|pisone|pichone|pechone|back(?:side)?|rear"],["roadR","\u09A1\u09BE\u09A8\u09C7|\u09A1\u09BE\u09A8\\s*(?:\u09AA\u09BE\u09B6\u09C7|\u09A6\u09BF\u0995\u09C7)|dane|dan\\s*(?:pashe|dike)|right(?:\\s*side)?"],["roadL","\u09AC\u09BE\u09AE\u09C7|\u09AC\u09BE\u09AE\\s*(?:\u09AA\u09BE\u09B6\u09C7|\u09A6\u09BF\u0995\u09C7)|\u09AC\u09BE\u0981\u09AF\u09BC\u09C7|bame|bam\\s*(?:pashe|dike)|left(?:\\s*side)?"]]){let I=p.match(new RegExp("(?:"+P+")(?:\u0993|o)?\\s*[:=]?\\s*"+h+"\\s*"+a+"?(?:\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|wide|er|\u098F\u09B0))?(?:\\s*(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta))?","i"));I&&on(I[1])>=4&&on(I[1])<=200&&(e.d3[v]=on(I[1]),p=p.replace(I[0]," "))}{let v=p.match(new RegExp("(?:\u09B8\u09BE\u09AE\u09A8\u09C7|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0|samne|front)\\s*[:=]?\\s*"+h+"\\s*"+a+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|wide)?\\s*(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta)","i"));v&&(e.d3.road=on(v[1]))}let x=t;t=p;let S="(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta|rastar)";e.d3.road||=n(new RegExp(h+"\\s*"+a+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B6\u09B8\u09CD\u09A4|wide|chowra|er)?\\s*(?:\u09AE\u09C7\u0987\u09A8|main|\u09AA\u09BE\u0995\u09BE|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0)?\\s*"+S,"i"),new RegExp(S+"\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|width)?\\s*[:=]?\\s*"+h+"\\s*"+a,"i")),e.d3.road>200&&(e.d3.road=0),t=x,o("\u0995\u09B0\u09CD\u09A8\u09BE\u09B0|\u0995\u09B0\u09CD\u09A3\u09BE\u09B0|corner|korner")&&!e.d3.roadL&&!e.d3.roadR&&(e.d3.roadR=e.d3.road?Math.round(e.d3.road*.8):16);for(let[v,P]of[["se","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09C2\u09B0\u09CD\u09AC|south[\\s-]*east"],["sw","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|south[\\s-]*west"],["s","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3|south|dokkhin|dokhin"],["n","\u0989\u09A4\u09CD\u09A4\u09B0|north|uttor"],["e","\u09AA\u09C2\u09B0\u09CD\u09AC|east|purbo"],["w","\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|west|poschim"]])if(new RegExp("(?:"+P+")\\s*(?:\u09AE\u09C1\u0996\u09C0|\u09AE\u09C1\u0996\u09BF|\u09AE\u09C1\u0996\u09CB|\u09AE\u09C1\u0996|\u09A6\u09BF\u0995|facing|face|mukhi|muki)","i").test(t)){e.d3.face=v;break}let R=n(/(?:g|জি)\s*\+\s*(\d+)/i,new RegExp("\u09A8\u09BF\u099A\\s*\u09A4\u09B2\u09BE\\s*(?:\\+|\u0993|\u098F\u09AC\u0982|\u09AC\u09BE\u09A6\u09C7)\\s*(\\d+)","i")),T=n(new RegExp("(\\d+)\\s*(?:\u099F\u09BF\\s*)?"+l+"(?!\\s*(?:\u0989\u09AA\u09B0\u09C7|\u0993\\s*\\d))","i"));R?e.c.floors=R:T>1&&(e.c.floors=T-1),e.c.units=n(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE\u09AF\u09BC|\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE\u09AF\u09BC|floor(?:\\s*e)?|tolay?|tola\\s*(?:te|y)?)\\s*(?:\u098F|e)?\\s*(\\d+)","i"),/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:ইউনিট|unit)s?/i,new RegExp("(\\d+)\\s*(?:\u099F\u09BF|\u099F\u09BE|ta|ti)?\\s*(?:\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F|flat)s?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE|floor|tola)","i")),e.c.units>12&&(e.c.units=0),e.c.size=n(/(\d{3,5})\s*(?:-\s*\d+\s*)?(?:বর্গ\s*ফুট|বর্গফিট|স্কয়ার\s*(?:ফুট|ফিট)|স্কয়ার\s*(?:ফুট|ফিট)|sq\.?\s*f(?:ee)?t|sqft|sft|square\s*f(?:ee|oo)?t|skf|borgo\s*fut)/i),e.c.size>9e3&&(e.c.size=0),e.d3.beds=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বেড|শোবার ঘর|bed)/i),e.d3.baths=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বাথ|টয়লেট|bath|toilet)/i),e.d3.balc=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বারান্দা|ব্যালকনি|balcon|baranda|verandah?)/i),e.b.lifts=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:লিফট|lift|elevator)/i)||(o("\u09B2\u09BF\u09AB\u099F|lift")?1:0),o("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F|\u09AC\u09C7\u09B8\u09AE\u09C7\u09A8\u09CD\u099F|basement")&&(e.d3.base="1"),o("\u09A6\u09CB\u0995\u09BE\u09A8|\u09B6\u09AA|shops?\\b|dokan|\u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F")?e.b.ground="shop":o("\u09AA\u09BE\u09B0\u09CD\u0995\u09BF\u0982|\u0997\u09CD\u09AF\u09BE\u09B0\u09C7\u099C|\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0|parking|garage")&&(e.b.ground="park");let C=[["garden","(?:\u099B\u09BE\u09A6|\u099B\u09BE\u09A6\u09C7)\\s*\u09AC\u09BE\u0997\u09BE\u09A8|\u09AC\u09BE\u0997\u09BE\u09A8|garden|bagan"],["pool","\u09B8\u09C1\u0987\u09AE\u09BF\u0982|swimming|swiming|\\bpool"],["hall","\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF|community|\u09B9\u09B2\\s*\u09B0\u09C1\u09AE"],["seat","\u09AC\u09B8\u09BE\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|seating|sitting"],["bbq","\u09AC\u09BE\u09B0\u09AC\u09BF\u0995\u09BF\u0989|bbq|barbe[cq]ue"],["gym","\u099C\u09BF\u09AE|\\bgym"],["play","\u0996\u09C7\u09B2\u09BE\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|play\\s*(?:area|zone|ground)|khelar"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0\\s*\u099C\u09BE\u09AF\u09BC\u0997\u09BE|prayer\\s*(?:space|area)|namaz"],["wash","\u0995\u09BE\u09AA\u09A1\u09BC\\s*\u09B6\u09C1\u0995\u09BE|drying"],["solar","\u09B8\u09CB\u09B2\u09BE\u09B0|solar"]].filter(([,v])=>o(v.replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))).map(v=>v[0]);C.length&&(e.b.roof=C.join(",")),i(/লাল\s*ইট|ইটের|brick|lal\s*it/i)?e.b.col="brick":i(/কাঠের|বাদামি|wood|badami|brown/i)?e.b.col="wood":i(/ধূসর|ছাই|gr[ae]y/i)?e.b.col="grey":i(/সবুজ(?:াভ)?\s*(?:রং|রঙ)|green\s*colou?r/i)?e.b.col="green":i(/সাদা|white|shada|sada/i)&&(e.b.col="white"),i(/(?:কাচ|কাঁচ|গ্লাস|glass|kach)(?:ের|er)?\s*(?:বারান্দা|রেলিং|ব্যালকনি|railing|balcon|baranda)/i)&&(e.d3.rail="glass");let y=(v,P=1)=>{let I=t.match(new RegExp(v+"\\s*(?:\u09AE\u09BE\u09A8\u09BF|money|\u09AE\u09C2\u09B2\u09CD\u09AF)?\\s*[:=]?\\s*"+h+"\\s*"+u,"i"));return I?on(I[1])*(/কোটি|crore|koti/i.test(I[2]||"")?100:1)/P:0};e.sched.book=y("(?:\u09AC\u09C1\u0995\u09BF\u0982|booking)"),e.sched.book>500&&(e.sched.book/=1e5),e.c.fee=y("(?:\u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8(?:\\s*\u099A\u09BE\u09B0\u09CD\u099C)?|\u09B8\u09C7\u09AC\u09BE|service(?:\\s*charge)?)"),e.c.fee>500&&(e.c.fee/=1e5),e.c.rate=n(new RegExp("(?:\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3|\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3 \u0996\u09B0\u099A|construction(?:\\s*cost)?|nirman)\\s*(?:\u0996\u09B0\u099A|khoroch|cost)?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF\\s*(?:\u09AC\u09B0\u09CD\u0997\\s*\u09AB\u09C1\u099F|\u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0\\s*\u09AB\u09BF\u099F)|per\\s*(?:sqft|sft))?\\s*[:=]?\\s*(\\d{4,5})","i")),e.sched.down=n(/(?:ডাউন\s*পেমেন্ট|down\s*payment|প্রথম\s*কিস্তি)\s*[:=]?\s*(\d+)\s*(?:%|শতাংশ|ভাগ|percent)/i),e.sched.months=n(/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:মাস(?:ে|ের)?|mas(?:er|e)?|months?|মাসিক)\s*(?:কিস্তি|kisti|instal)?/i,/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:কিস্তি|kisti|instal)/i),e.sched.months>120&&(e.sched.months=0);let g=[];for(let[v,P,I]of[["\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0|generator","\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0","Generator"],["\u09B8\u09BF\u09B8\u09BF\\s*(?:\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE|\u099F\u09BF\u09AD\u09BF)|cc\\s*(?:tv|camera)","\u09B8\u09BF\u09B8\u09BF \u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","CCTV"],["\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE|intercom","\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE","Intercom"],["\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8|\u0997\u09BE\u09B0\u09CD\u09A1|guard|security","\u09B8\u09BE\u09B0\u09CD\u09AC\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A4\u09CD\u09A4\u09BE","Security guard"],["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0|\u0985\u0997\u09CD\u09A8\u09BF|fire","\u0986\u0997\u09C1\u09A8 \u09A8\u09C7\u09AD\u09BE\u09A8\u09CB\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE","Fire safety"]])o(v.replace(/য়/g,"\u09AF\u09BC"))&&g.push([P,I]);g.length&&(e.featBn=g.map(v=>v[0]).join(`
`),e.featEn=g.map(v=>v[1]).join(`
`));for(let v of["c","b","d3","sched"])for(let P in e[v])e[v][P]?e[v][P]=String(e[v][P]):delete e[v][P];return e}var an=(s,t,e)=>Math.min(e,Math.max(t,s)),rh=s=>s<620?[1,1,1]:s<900?[2,2,1]:s<1150?[3,2,2]:s<1750?[3,3,2]:s<2500?[4,4,3]:[5,5,3];function Kx(s,t,e){let n=String(s.rooms||"").split(`
`).map(O=>O.trim().match(/^(\w+)\s+([\d.]+)x([\d.]+)$/)).filter(O=>O&&vr[O[1]]).map(O=>({t:O[1],a:+O[2],b:+O[3]})),i=+s.size||1200,r=rh(i),o=an(+s.beds||n.filter(O=>/bed|master/.test(O.t)).length||r[0],1,6),a=an(+s.baths||n.filter(O=>O.t==="bath").length||r[1],1,6),l={living:1.3,master:1.3,bed:1,dining:1.25,kitchen:.5,bath:.3,foyer:0,store:.2,pray:.3},h={living:3,master:3,bed:2.65,dining:2.6,kitchen:1.95,bath:1.35,foyer:1.2,store:1.2,pray:1.4},c=O=>{let z=n.findIndex(mt=>mt.t===O);z<0&&O==="master"&&(z=n.findIndex(mt=>mt.t==="bed"));let Y=z<0?{}:n.splice(z,1)[0];return{a:Y.a,b:Y.b,t:O,s:Y.a&&l[O]?an(Y.a*Y.b/120,.2,3):l[O]}},d=O=>{let z=O.reduce((yt,lt)=>yt+h[lt.t],0),Y=t-z,mt=O.reduce((yt,lt)=>yt+lt.s,0)||1,At=0;for(let yt of O)yt.w=Y>=0?h[yt.t]+Y*yt.s/mt:h[yt.t]*t/z,yt.x=At,At+=yt.w;return Y},u=[c("living")],f=o-1,_=o>=4&&t>=8.7?1:0;for(let O=0;O<_;O++)u.push(c("bed"));u.push(c("master")),d(u);let p=u[u.length-1],m=t-(p.x+1.05),x=a,S=an(e*.25,2.2,3.4),R=0,T=c("kitchen"),C=[T,c("foyer")];for(let O=0;O<f-_;O++)C.push(c("bed"));a>1&&(R=1,x--);let y=(e-S)*.51,g=0;for(x&&y>=3.3&&(g=1,x--),x&&m>=2.75&&(R++,x--);x-- >0;)C.splice(Math.max(2,C.length-1),0,c("bath"));d(C);let v=["store","pray"].filter(O=>n.some(z=>z.t===O)).map(c),P=Math.min(1.8,m/Math.max(1,R)),I=t-R*P-v.reduce((O,z)=>O+h[z.t],0),k=C.some(O=>O.t!=="foyer"&&Math.min(O.x+O.w,I)-O.x<1),V=(R||v.length)&&(k||R>1||v.length)?1.1:0;V&&(S=Math.max(S,2.5)),y=(e-S)*.51;let F=e-S-y,H=[],X=(O,z,Y,mt,At,yt)=>H.push({t:O.t,dim:O.a?[O.a,O.b]:null,x:z,y:Y,w:mt,h:At,r:yt});for(let O of u)X(O,O.x,0,O.w,F,0);X(c("dining"),0,F,I,S,1);let q=I;for(let O of v)X(O,q,F,h[O.t],S-V,1),q+=h[O.t];for(let O=0;O<R;O++)X(c("bath"),q,F,P,S-V,1),q+=P;V&&X({t:"corr"},I,F+S-V,t-I,V,1);let N=F+S;for(let O of C)if(O===T&&g){let z=y-an(y*.4,1.35,1.7);X(O,O.x,N,O.w,z,2),X(c("bath"),O.x,N+z,O.w,y-z,2)}else X(O,O.x,N,O.w,y,2);return H}function yr(s){let t=F=>on(s[F]),e=an(Math.round(t("floors"))||8,1,20),n=an(Math.round(t("units"))||2,1,8),i=t("size")||1200,r=t("w"),o=t("l"),a=t("katha"),l=(a||(r&&o?r*o/ih:5))*ih;r&&!o?o=l/r:o&&!r?r=l/o:r||(r=Math.round(Math.sqrt(l*.68)),o=l/r);let h=r*En,c=o*En,d=an(t("road")||20,8,100)*En,u=i*.85*sh,f=2.7,_=Math.min(1,h*.07),p=h-2*_,m=c-2.9,x=null;for(let[F,H]of n===1?[[1,1]]:n===2?[[2,1],[1,2]]:[[Math.ceil(n/2),2]]){let X=an(F*Math.sqrt(u*.95),Math.min(p,5),p),q=F*H*u/X+f;q>m&&(X=Math.min(p,F*H*u/Math.max(3,m-f)),q=F*H*u/X+f);let N=q>m+.25||X>p+.1,O=X/F,z=(q-f)/H,Y=Math.abs(Math.log(O/z))+(N?5:0);(!x||Y<x.q)&&(x={c:F,r:H,W:X,D:Math.min(q,m),over:N,q:Y,need:q*X})}let{c:S,r:R,W:T,D:C,over:y}=x,g=T/S,v=(C-f)/R,P=[];for(let F=0;F<n;F++){let H=R===2&&F>=S,X=H?F-S:F,q=H&&n%2&&S>1;P.push({i:F,u:String.fromCharCode(65+F),x:-T/2+X*g+(q?g/2*(S-(n-S)):0),z:H?-C/2:C/2,back:H,w:g,d:v,L:!q&&X===0,R:!q&&X===S-1})}let I=R===1?-C/2+f/2:0,k=t("roadR")||(s.corner==="1"&&!t("roadL")?d/En*.8:0);return{rd:{f:d,b:an(t("roadB"),0,100)*En,l:an(t("roadL"),0,100)*En,r:an(k,0,100)*En},w:r,l:o,katha:a||Math.round(r*o/ih*10)/10,pw:h,pl:c,road:d,floors:e,units:n,size:i,c:S,r:R,W:T,D:C,fw:g,fd:v,st:f,cz:I,F:P,over:y,cover:Math.round(T*C/(h*c)*100),bz:(1.7-1.2)/-2,fh:3.05,gh:3.6,nb:s.balc===void 0||s.balc===""?2:an(+s.balc||0,0,4),rooms:Kx(s,g,v)}}var jx=s=>s.rooms.some(t=>/bed|master|living/.test(t.t)&&Math.min(t.w,t.h)<2.35);function Pd(s){let t=(a,l=s.units)=>yr({...s,size:a,units:l}),e=a=>{let l=0,h=0;for(let c=300;c<=6e3;c+=10){let d=t(c,a);if(d.over){if(c-l>200)break;continue}l=c,d.cover<=62&&(h=c)}return{max:l,good:h}},n=an(Math.round(on(s.units))||2,1,8),i=on(s.size),r=e(n),o=i?t(i):null;return{...r,u:n,size:i,ok:!o||!o.over,cover:o?.cover||0,tight:o?jx(o):!1,less:i&&o.over&&[...Array(n-1)].map((a,l)=>n-1-l).find(a=>!t(i,a).over)||0}}function Ds(s,t){let e=Ad(t).map(c=>({k:c,w:Ni[c][2]})).sort((c,d)=>d.w-c.w),n=.45,i=s.D/2-n,r=s.W/2-n,o=[{z0:s.cz+s.st/2+n,z1:i,L:[]}],a=[],l=[];s.r===2&&o.push({z0:-i,z1:s.cz-s.st/2-n,L:[]});for(let c of e)(c.k==="solar"||c.k==="wash"?o.at(-1):o.reduce((u,f)=>f.L.reduce((_,p)=>_+p.w,0)<u.L.reduce((_,p)=>_+p.w,0)?f:u)).L.push(c);let h=(c,d,u,f,_)=>{if(!c.length)return;if(c.length===1){let R={k:c[0].k,x:(d+u)/2,z:(f+_)/2,w:u-d-.3,d:_-f-.3};return void(Math.min(R.w,R.d)<1.9?l:a).push(R)}let p=c.reduce((R,T)=>R+T.w,0),m=0,x=0;for(;x<c.length-1&&(x===0||m+c[x].w<=p/2+.01);)m+=c[x++].w;let S=m/p;if(u-d>=_-f){let R=d+(u-d)*S;h(c.slice(0,x),d,R,f,_),h(c.slice(x),R,u,f,_)}else{let R=_-(_-f)*S;h(c.slice(0,x),d,u,R,_),h(c.slice(x),d,u,f,R)}};for(let c of o)h(c.L,-r,r,c.z0,c.z1);return{cells:a,small:l.map(c=>c.k)}}var Ui=s=>s.rooms.filter(t=>t.r===0).sort((t,e)=>(e.t==="living")-(t.t==="living")||(e.t==="master")-(t.t==="master")).slice(0,s.nb);function Ns(s){let t=Ui(s),e=s.rooms.filter(i=>i.r===0).map(i=>{let r=t.includes(i),o=i.w*(r?.62:.5),a=i.x+i.w/2;return{a:a-o/2,b:a+o/2,lo:r?.06:.85,hi:r?2.35:2.3,k:"win",bal:r,r:i}}),n=i=>s.rooms.filter(r=>i?r.x+r.w>s.fw-.05:r.x<.05).map(r=>{let o=r.t==="bath"?.55:r.t==="kitchen"?1:r.t==="corr"?.6:Math.min(1.6,r.h*.46),a=r.y+r.h/2;return{a:a-o/2,b:a+o/2,lo:r.t==="bath"?1.55:r.t==="kitchen"?1.1:.85,hi:2.3,k:"win",r}});return{front:e,L:n(0),R:n(1)}}function ps(s,t){let e=s.rooms,n=.02,i=e.find(p=>p.t==="dining"),r=Ns(s),o=[],a=(p,m)=>{let x=Math.min(p.x+p.w,m.x+m.w)-Math.max(p.x,m.x),S=Math.min(p.y+p.h,m.y+m.h)-Math.max(p.y,m.y);if(x>.92&&(Math.abs(p.y+p.h-m.y)<n||Math.abs(m.y+m.h-p.y)<n))return{ax:"u",at:Math.abs(p.y+p.h-m.y)<n?m.y:p.y,a:Math.max(p.x,m.x),b:Math.max(p.x,m.x)+x};if(S>.92&&(Math.abs(p.x+p.w-m.x)<n||Math.abs(m.x+m.w-p.x)<n))return{ax:"v",at:Math.abs(p.x+p.w-m.x)<n?m.x:p.x,a:Math.max(p.y,m.y),b:Math.max(p.y,m.y)+S}},l=(...p)=>e.filter(m=>p.includes(m.t)),h=e.find(p=>p.t==="master"),c=e.filter(p=>p.t==="bath").length,d=0;for(let p of e){if(p===i)continue;let m=p.t==="bath"&&c>1&&p.r===1&&!d&&h&&p.x+p.w>s.fw-.1,x=m?(d=1,[h]):p.t==="bath"?[...l("corr","foyer","dining"),...l("bed"),...e]:[i,...l("corr","foyer","living"),...e.filter(S=>S.t!=="bath"),...e];for(let S of x){if(!S||S===p)continue;let R=a(p,S);if(R){let T=R.b-R.a,C=p.t==="corr"?T:p.t==="living"?an(T-2.8,1.1,2.4):p.t==="foyer"?T-.12:0,y=Math.min(T-.1,C||(p.t==="bath"?.76:.9)),g=p.t==="living"?R.b-.2-y/2:C||p.t==="bath"?(R.a+R.b)/2:R.a+.22+y/2;o.push({ax:R.ax,at:R.at,a:g-y/2,b:g+y/2,k:C?"open":"door",r:p,q:S,full:p.t==="corr"});break}}}let u=e.find(p=>p.t==="foyer")||e.filter(p=>p.r===2)[0]||i;o.push({ax:"u",at:s.fd,a:u.x+u.w/2-.5,b:u.x+u.w/2+.5,k:"main",r:u});let f=[],_=(p,m,x,S,R)=>{let T=f.find(C=>C.ax===p&&Math.abs(C.at-m)<n&&Math.min(C.b,S)-Math.max(C.a,x)>-.01);T?(T.a=Math.min(T.a,x),T.b=Math.max(T.b,S)):f.push({ax:p,at:m,a:x,b:S,out:R})};_("u",0,0,s.fw,1),_("u",s.fd,0,s.fw,1),_("v",0,0,s.fd,1),_("v",s.fw,0,s.fd,1);for(let p of e)p.y>n&&_("u",p.y,p.x,p.x+p.w),p.x>n&&_("v",p.x,p.y,p.y+p.h);for(let p of f)p.holes=o.filter(m=>m.ax===p.ax&&Math.abs(m.at-p.at)<n&&m.a>=p.a-n&&m.b<=p.b+n).map(m=>({a:m.a,b:m.b,lo:0,hi:m.full?2.87:m.k==="open"?2.35:2.13,k:"gap",d:m})),p.out&&p.holes.push(...p.ax==="u"?p.at===0?r.front:[]:p.at===0?t.L?r.L:[]:t.R?r.R:[]);return{lines:f,doors:o}}function Mr(s){let t=[],e=s.W/2-.2,n=s.D/2-.2,i=(h,c)=>Math.min(c,Math.max(-c,h)),r=(h,c)=>{h=i(h,e),c=i(c,n),t.some(d=>Math.abs(d.x-h)<1.7&&Math.abs(d.z-c)<1.7)||t.push({x:+h.toFixed(2),z:+c.toFixed(2)})},o=s.rooms.find(h=>h.t==="dining").y,a=s.rooms.find(h=>h.r===2).y;for(let h of[-e,e])for(let c of[-n,n,s.cz+s.st/2,s.cz-s.st/2])r(h,c);for(let h of s.F){let c=f=>h.back?h.z+f:h.z-f,d=f=>[...new Set([0,...s.rooms.filter(_=>_.r===f).map(_=>+(_.x+_.w).toFixed(3))])].sort((_,p)=>_-p),u=f=>d(f).filter((_,p,m)=>!p||p===m.length-1||_>2.3&&s.fw-_>2.3);for(let f of u(0))r(h.x+f,c(0)),r(h.x+f,c(o));for(let f of u(2))r(h.x+f,c(s.fd)),s.fd>8.5&&r(h.x+f,c(a))}let l=h=>[...new Set(t.map(c=>c[h]))].sort((c,d)=>c-d);return{P:t,X:l("x"),Z:l("z")}}var br=s=>2*Math.max(1,Math.round((s.W-2.6)/6.8));function bl(s,t){let e=Mr(s).P,n=s.W/2,i=s.D/2,r=[],o=t.ground==="shop",a=(l,h)=>!e.some(c=>Math.abs(c.x-l)<1.16&&Math.abs(c.z-h)<2.4)&&!r.some(c=>Math.abs(c.x-l)<2.35&&Math.abs(c.z-h)<4.7)&&!(Math.abs(l)<2.5&&h>s.cz)&&Math.abs(h-s.cz)>s.st/2+2.25;for(let l of[i-2.5,i-7.4,-i+2.5,-i+7.4])if(!(o&&l>i-7.3))for(let h=-n+1.15;h<=n-1.1;h+=.15)Math.abs(l)<i-2&&a(h,l)&&r.push({x:+h.toFixed(2),z:l,back:l<0});return r}var Ld=s=>350+24*s+235;function oh(s,t){let e=350+24*t,n=(o,a)=>an((s-o)/(a-o),0,1),i=[[0,"\u099C\u09AE\u09BF \u09A6\u09C7\u0996\u09BE \u0993 \u0995\u09BE\u0997\u099C \u09AF\u09BE\u099A\u09BE\u0987","Seeing the land, checking papers"],[35,"\u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09A6\u09C7\u09B0 \u099A\u09C1\u0995\u09CD\u09A4\u09BF","Agreement between share owners"],[90,"\u099C\u09AE\u09BF \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF, \u09B8\u09AC\u09BE\u09B0 \u09A8\u09BE\u09AE\u09C7","Land registered in every owner\u2019s name"],[105,"\u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0993 \u09A8\u0995\u09B6\u09BE","Soil test and design"],[150,"\u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","Waiting for RAJUK approval"],[240,"\u09A0\u09BF\u0995\u09BE\u09A6\u09BE\u09B0 \u0993 \u09B8\u09BE\u0987\u099F \u09A4\u09C8\u09B0\u09BF","Contractor and site set-up"],[260,"\u09AA\u09BE\u0987\u09B2\u09BF\u0982","Piling"],[310,"\u09AD\u09BF\u09A4 \u0993 \u0997\u09CD\u09B0\u09C7\u09A1 \u09AC\u09BF\u09AE","Foundation and grade beams"],[350,"\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC \u099B\u09BE\u09A6 \u09A2\u09BE\u09B2\u09BE\u0987","Casting floor by floor"],[e,"\u0987\u099F\u09C7\u09B0 \u0997\u09BE\u0981\u09A5\u09C1\u09A8\u09BF \u09B6\u09C7\u09B7 \u0995\u09B0\u09BE","Finishing the brickwork"],[e+20,"\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE, \u09AA\u09BE\u09A8\u09BF \u0993 \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8, \u09AA\u09CD\u09B2\u09BE\u09B8\u09CD\u099F\u09BE\u09B0","Wiring, plumbing and plaster"],[e+80,"\u099F\u09BE\u0987\u09B2\u09B8, \u09A6\u09B0\u099C\u09BE, \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Tiles, doors and windows"],[e+130,"\u09B0\u0982, \u09AB\u09BF\u099F\u09BF\u0982\u09B8 \u0993 \u09B2\u09BF\u09AB\u099F","Paint, fittings and lift"],[e+185,"\u09AC\u09B8\u09AC\u09BE\u09B8 \u09B8\u09A8\u09A6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u09A6\u09B2\u09BF\u09B2","Occupancy certificate and flat deeds"],[e+235,"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C1\u099D\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0993\u09AF\u09BC\u09BE","Handover"]],r=0;for(;r<i.length-1&&s>=i[r+1][0];)r++;return{t:i[r].slice(1),pile:n(255,310),base:n(305,345),frame:s<335?0:an((s-326)/24,0,t+1),skin:an((s-430)/Math.max(24,e+20-430),0,1)*(t+1),win:n(e+85,e+125),paint:n(e+130,e+172),roof:n(e+150,e+200)}}function Dd(s,t){let e={};for(let n in Jx)s.d3?.[n]&&(e[n]=s.d3[n]);for(let n of["katha","floors","units","size"])e[n]=s.c?.[n]||s.b?.[n]||"";for(let n of["col","ground","roof","lifts"])e[n]=s.b?.[n]||"";return e.imgs=s.d3?.imgs||[],e.walls=s.d3?.walls||"",e.crop=s.d3?.crop||"",e.start=s.sched?.start||"",Object.assign(e,t)}var Ce=256,Sl=s=>()=>(s=s*16807%2147483647)/2147483647,go=(s,t=s)=>{let e=document.createElement("canvas");return e.width=s,e.height=t,e},Ye=(s,t)=>(s%t+t)%t;function ah(s,t,e){let n=new Float32Array(Ce*Ce),i=1,r=0;for(let o=0;o<t;o++){let a=s<<o,l=Sl(e+o*77),h=new Float32Array(a*a);for(let d=0;d<h.length;d++)h[d]=l();let c=Ce/a;for(let d=0;d<Ce;d++){let u=d/c,f=u|0,_=u-f,p=_*_*(3-2*_),m=f%a*a,x=(f+1)%a*a;for(let S=0;S<Ce;S++){let R=S/c,T=R|0,C=R-T,y=C*C*(3-2*C),g=T%a,v=(T+1)%a;n[d*Ce+S]+=i*((h[m+g]*(1-y)+h[m+v]*y)*(1-p)+(h[x+g]*(1-y)+h[x+v]*y)*p)}}r+=i,i*=.55}for(let o=0;o<n.length;o++)n[o]/=r;return n}var Qx=null,Nd=()=>Qx||={a:ah(4,5,11),b:ah(32,3,23),c:ah(8,4,37),w:Sl(5)};function fn(s){let t=go(Ce),e=t.getContext("2d"),n=e.createImageData(Ce,Ce),i=n.data,{a:r,b:o,c:a}=Nd(),l=(h,c)=>{let d=Math.sin(h*127.1+c*311.7)*43758.5;return d-Math.floor(d)};for(let h=0;h<Ce;h++)for(let c=0;c<Ce;c++){let d=h*Ce+c,u=s(c/Ce,h/Ce,r[d],o[d],a[d],l,r,d),f=d*4;typeof u=="number"?i[f]=i[f+1]=i[f+2]=u:(i[f]=u[0],i[f+1]=u[1],i[f+2]=u[2]),i[f+3]=255}return e.putImageData(n,0,0),t}var t_={plaster:()=>fn((s,t,e,n,i)=>216+e*34+(n-.5)*22),clean:()=>fn((s,t,e,n,i)=>232+e*14+(n-.5)*12),stain:()=>fn((s,t,e,n,i)=>{let r=Math.max(0,e-.5)*2;return 218+i*30-r*42+(n-.5)*16}),conc:()=>fn((s,t,e,n,i)=>{let r=Math.abs(Ye(t*2,1)-.5)>.492?34:0;return 182+e*62+(n-.5)*34-r}),clad:()=>fn((s,t,e,n,i,r)=>{let a=Math.floor(t*8),l=a%2*.25,h=2,c=Math.floor((s+l)*h),d=Ye((s+l)*h,1);return Ye(t*8,1)<.07||d<.012?96:186+r(c%h,a)*52+(n-.5)*40+(i-.5)*24}),asphalt:()=>fn((s,t,e,n,i,r)=>{let o=r(Math.floor(s*256),Math.floor(t*256));return 178+e*40+(n-.5)*46+(o>.93?38:o<.08?-40:0)}),paver:()=>fn((s,t,e,n,i,r)=>{let a=Math.floor(t*8),l=4,h=a%2*.125,c=Math.floor((s+h)*l),d=Ye((s+h)*l,1);return Ye(t*8,1)<.09||d<.045?128:192+r(c%l,a)*48+(n-.5)*34}),grass:()=>fn((s,t,e,n,i,r)=>{let o=r(Math.floor(s*256),Math.floor(t*256)),a=.62+e*.4+(n-.5)*.7+(o-.5)*.34;return[230*a+e*16,236*a,205*a]}),soil:()=>fn((s,t,e,n,i,r)=>{let o=r(Math.floor(s*200),Math.floor(t*200)),a=150+e*70+(n-.5)*60+(o>.96?40:o<.05?-44:0);return[a,a*.97,a*.92]}),marble:()=>fn((s,t,e,n,i,r,o,a)=>{let h=Ye(s*2,1),c=Ye(t*2,1),d=h<.012||c<.012,u=Math.abs(Math.sin((e*5+i*2+r(Math.floor(s*2),Math.floor(t*2))*3)*3.14));return d?186:236+(i-.5)*16-Math.pow(1-u,9)*34}),tiles:()=>fn((s,t,e,n,i,r)=>{let a=Ye(s*4,1),l=Ye(t*4,1);return a<.03||l<.03?176:232+r(Math.floor(s*4),Math.floor(t*4))*16+(n-.5)*8}),planks:()=>fn((s,t,e,n,i,r,o,a)=>{let h=Math.floor(t*8),c=r(h,3),d=2,u=Math.floor(Ye(s+c,1)*d),f=Ye((s+c)*d,1),_=Ye(t*8,1),p=o[Math.floor(Ye(t*5+h*.13,1)*Ce)*Ce+Math.floor(Ye(s*.7+h*.3,1)*Ce)];return _<.035||f<.006?120:186+r(u,h)*42+(p-.5)*64+(n-.5)*14}),wood:()=>fn((s,t,e,n,i,r,o)=>{let a=o[Math.floor(Ye(t*6,1)*Ce)*Ce+Math.floor(s*Ce)],l=.5+.5*Math.sin((t*22+e*5)*6.283);return 178+a*52+l*18+(n-.5)*12}),cloth:()=>fn((s,t,e,n)=>220+Math.sin(s*32*6.283)*Math.sin(t*32*6.283)*16+(e-.5)*26+(n-.5)*14),water:()=>fn((s,t,e,n,i)=>{let r=Math.pow(1-Math.abs(i-.5)*2,7);return[196+r*59,214+r*41,222+r*33]}),cell:()=>fn((s,t,e,n,i)=>{let r=Ye(s*6,1),o=Ye(t*6,1);return r<.05||o<.05?255:120+i*26}),rug:()=>fn((s,t,e,n,i,r)=>{let o=Math.abs(Ye(s*4,1)-.5)+Math.abs(Ye(t*4,1)-.5);return(o<.2?252:o<.3?150:205)+(n-.5)*34})};function e_(){let s=go(256),t=s.getContext("2d"),e=Sl(91);for(let n=0;n<120;n++){let i=e()*6.283,r=Math.sqrt(e())*100,o=128+Math.cos(i)*r,a=128+Math.sin(i)*r,l=13+e()*13,h=120+e()*110+n/120*25;t.save(),t.translate(o,a),t.rotate(e()*6.283),t.fillStyle=`rgb(${h*.95|0},${Math.min(255,h*1.03)|0},${h*.82|0})`,t.beginPath(),t.moveTo(-l,0),t.quadraticCurveTo(0,-l*.62,l,0),t.quadraticCurveTo(0,l*.62,-l,0),t.fill(),t.strokeStyle="rgba(255,255,220,.25)",t.lineWidth=1,t.beginPath(),t.moveTo(-l,0),t.lineTo(l,0),t.stroke(),t.restore()}return s}var n_={};function Ud(s,t,e=t){let n=new Ri(n_[s]||=s==="leaf"?e_():t_[s]());return n.colorSpace=We,n.wrapS=n.wrapT=tr,n.repeat.set(1/t,1/e),n.anisotropy=8,n}function Fd(s,t,e,n){let o=go(1024,512),a=o.getContext("2d"),l=a.createLinearGradient(0,0,0,512/2);l.addColorStop(0,s),l.addColorStop(.55,t[0]),l.addColorStop(1,t[1]),a.fillStyle=l,a.fillRect(0,0,1024,512/2),n||a.drawImage(Od(),0,0,1024,512/2),a.fillStyle=e,a.fillRect(0,512/2,1024,512/2);let h=Sl(8);for(let d=0;d<1024;){let u=16+h()*34,f=8+h()*46,_=n?26+h()*14:126+h()*60;if(a.fillStyle=`rgb(${_|0},${_*1.01|0},${_*1.02|0})`,a.fillRect(d,512/2-f,u,f+3),n)for(let p=0;p<7;p++)h()<.6&&(a.fillStyle="#ffcf87",a.fillRect(d+h()*u,512/2-h()*f,2,3));d+=u+h()*5}let c=new Ri(o);return c.colorSpace=We,c.mapping=Rs,c}var lh=null;function Od(){if(lh)return lh;let{a:s,c:t}=Nd(),e=1024,n=256,i=go(e,n),r=i.getContext("2d"),o=r.createImageData(e,n),a=(l,h,c)=>{let d=Ye(h,1)*Ce,u=Ye(c,1)*Ce,f=d|0,_=u|0,p=d-f,m=u-_,x=(f+1)%Ce,S=(_+1)%Ce;return(l[_*Ce+f]*(1-p)+l[_*Ce+x]*p)*(1-m)+(l[S*Ce+f]*(1-p)+l[S*Ce+x]*p)*m};for(let l=0;l<n;l++){let h=1-l/n,c=1/Math.max(.12,h);for(let d=0;d<e;d++){let u=d/e,f=a(s,u*2,l/n*1.6*Math.min(3,c)*.6)*.68+a(t,u*4,l/n*3)*.32,_=Math.min(1,Math.max(0,(f-.5)*5))*Math.min(1,h*5)*Math.min(1,(1-h)*5),p=(l*e+d)*4;o.data[p]=o.data[p+1]=o.data[p+2]=255-Math.max(0,f-.62)*160,o.data[p+3]=_*215}}return r.putImageData(o,0,0),lh=i}var kd=()=>{let s=go(128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,222,170,.8)"),e.addColorStop(.4,"rgba(255,205,145,.24)"),e.addColorStop(1,"rgba(255,180,100,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let n=new Ri(s);return n.colorSpace=We,n},Bd=()=>{let s=new Ri(Od());return s.colorSpace=We,s};var i_={wood:1,wood2:1,trunk:1},s_={sofa:1,bed:1,quilt:1,cloth:1},r_={leaf:1,leaf2:1},Fi=(()=>{let s=4242;return()=>(s=s*16807%2147483647)/2147483647})(),o_=[[0,1,0,[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[0,-1,0,[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[0,0,1,[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[0,0,-1,[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],[1,0,0,[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[-1,0,0,[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]]],ln=class{constructor(t){this.M=t,this.q={}}k(t){return this.q[t]||={p:[],n:[],t:[],i:[]}}box(t,e,n,i,r,o,a,l=0){if(r<.004||o<.004||a<.004)return this;if(r_[t])return this.puff(t,e,n+o/2,i,r*.62,o*.6,a*.62,Math.round(zd(r*o*60,10,40)),Math.min(r,o)*.55);if(s_[t]&&Math.min(r,o,a)>.055)return this.rbox(t,e,n,i,r,o,a,Math.min(.09,Math.min(r,o,a)*.42),l);let h=this.k(t),c=Math.cos(l),d=Math.sin(l),u=e*c-i*d,f=e*d+i*c,_=i_[t];for(let[p,m,x,S]of o_){let R=h.p.length/3,T=_&&(m?a>r:o>(p?a:r));for(let[C,y,g]of S){let v=(C-.5)*r,P=(g-.5)*a,I=p?f+P:u+v,k=m?f+P:n+y*o;h.p.push(e+v*c+P*d,n+y*o,i-v*d+P*c),h.n.push(p*c+x*d,m,-p*d+x*c),T?h.t.push(k,I):h.t.push(I,k)}h.i.push(R,R+1,R+2,R,R+2,R+3)}return this}rbox(t,e,n,i,r,o,a,l,h=0){let c=this.k(t),d=Math.cos(h),u=Math.sin(h),f=[r/2,o/2,a/2],_=n+o/2;for(let p=0;p<3;p++)for(let m of[-1,1]){let x=(p+1)%3,S=(p+2)%3,R=c.p.length/3,T=[-f[x],-f[x]+l,f[x]-l,f[x]],C=[-f[S],-f[S]+l,f[S]-l,f[S]];for(let y=0;y<4;y++)for(let g=0;g<4;g++){let v=[0,0,0];v[p]=m*f[p],v[x]=T[g],v[S]=C[y];let P=v.map((q,N)=>zd(q,-f[N]+l,f[N]-l)),I=v.map((q,N)=>q-P[N]),k=Math.hypot(...I)||1,V=I.map(q=>q/k),F=P[0]+V[0]*l,H=P[1]+V[1]*l,X=P[2]+V[2]*l;c.p.push(e+F*d+X*u,_+H,i-F*u+X*d),c.n.push(V[0]*d+V[2]*u,V[1],-V[0]*u+V[2]*d),c.t.push(v[x],v[S])}for(let y=0;y<3;y++)for(let g=0;g<3;g++){let v=R+y*4+g;m>0?c.i.push(v,v+1,v+5,v,v+5,v+4):c.i.push(v,v+5,v+1,v,v+4,v+5)}}return this}puff(t,e,n,i,r,o,a,l,h){let c=this.k(t);for(let d=0;d<l;d++){let u=Fi()*6.283,f=Math.acos(1-2*Fi()),_=.45+.55*Math.sqrt(Fi()),p=Math.sin(f)*Math.cos(u),m=Math.cos(f),x=Math.sin(f)*Math.sin(u),S=e+p*r*_,R=n+m*o*_,T=i+x*a*_,C=Fi()-.5,y=Fi()-.5,g=Fi()-.5,v=Math.hypot(C,y,g)||1;C/=v,y/=v,g/=v;let P=p+(Fi()-.5)*1.3,I=m+(Fi()-.5)*1.3,k=x+(Fi()-.5)*1.3,V=y*k-g*I,F=g*P-C*k,H=C*I-y*P;v=Math.hypot(V,F,H)||1,V/=v,F/=v,H/=v;let X=h*(.75+Fi()*.5),q=p,N=m*.8+.45,O=x;v=Math.hypot(q,N,O)||1;let z=c.p.length/3;for(let[Y,mt]of[[-1,-1],[1,-1],[1,1],[-1,1]])c.p.push(S+(C*Y+V*mt)*X,R+(y*Y+F*mt)*X,T+(g*Y+H*mt)*X),c.n.push(q/v,N/v,O/v),c.t.push((Y+1)/2,(mt+1)/2);c.i.push(z,z+1,z+2,z,z+2,z+3,z,z+2,z+1,z,z+3,z+2)}return this}loft(t,e,n,i,r,o=0){let a=this.k(t),l=Math.cos(o),h=Math.sin(o),c=a.p.length/3,d=[],u=12,f=([y,g,v,P,I=.86])=>{let k=P-v,V=Math.min(.16,k*.3),F=g*I;return[[-g+V,v],[g-V,v],[g,v+V],[g,v+k*.5],[F+.02,P-V],[F-V,P],[V-F,P],[-F-.02,P-V],[-g,v+k*.5],[-g,v+V]].map(H=>[...H,y])},_=[[e[0][0],e[0][1]*.02,(e[0][2]+e[0][3])/2,(e[0][2]+e[0][3])/2+.01],...e,[e[e.length-1][0],.01,(e[e.length-1][2]+e[e.length-1][3])/2,(e[e.length-1][2]+e[e.length-1][3])/2+.01]].map(f),p=10,m=_.flat(),x=m.map(()=>[0,0,0]),S=[];for(let y=0;y+1<_.length;y++)for(let g=0;g<p;g++){let v=y*p+g,P=y*p+(g+1)%p,I=v+p,k=P+p;S.push([v,I,P],[P,I,k])}let R=(y,g,v)=>{let P=g.map((k,V)=>k-y[V]),I=v.map((k,V)=>k-y[V]);return[P[1]*I[2]-P[2]*I[1],P[2]*I[0]-P[0]*I[2],P[0]*I[1]-P[1]*I[0]]};for(let y of S){let g=R(m[y[0]],m[y[1]],m[y[2]]);for(let v of y)for(let P=0;P<3;P++)x[v][P]+=g[P]}let T=x[p+3],C=T[0]>=0?1:-1;m.forEach((y,g)=>{let v=x[g],P=(Math.hypot(...v)||1)*C;a.p.push(n+y[0]*l+y[2]*h,i+y[1],r-y[0]*h+y[2]*l),a.n.push((v[0]*l+v[2]*h)/P,v[1]/P,(-v[0]*h+v[2]*l)/P),a.t.push(y[2],y[0])});for(let y of S)C>0?a.i.push(c+y[0],c+y[1],c+y[2]):a.i.push(c+y[0],c+y[2],c+y[1]);return this}wheel(t,e,n,i,r,o=0){let a=Math.cos(o),l=Math.sin(o);for(let[h,c,d]of[["black",i,r],["silver",i*.58,r+.02]]){let u=this.k(h),f=u.p.length/3,_=16,p=(m,x,S,R,T,C)=>{u.p.push(t+m*a+S*l,e+x,n-m*l+S*a),u.n.push(R*a+C*l,T,-R*l+C*a),u.t.push(x,S)};for(let m=0;m<=_;m++){let x=m/_*6.28319,S=Math.cos(x),R=Math.sin(x);if(p(-d/2,S*c,R*c,0,S,R),p(d/2,S*c,R*c,0,S,R),p(-d/2,S*c,R*c,-1,0,0),p(d/2,S*c,R*c,1,0,0),m){let T=f+m*4;u.i.push(T-4,T-3,T,T,T-3,T+1),m<_&&u.i.push(f+2,T+2-4,T+2,f+3,T+3,T+3-4)}}}return this}span(t,e,n,i,r,o,a){return this.box(t,(e+n)/2,Math.min(i,r),(o+a)/2,Math.abs(n-e),Math.abs(r-i),Math.abs(a-o))}cyl(t,e,n,i,r,o,a=r,l=12){let h=this.k(t),c=h.p.length/3;for(let u=0;u<=l;u++){let f=u/l*6.28319,_=Math.cos(f),p=Math.sin(f);if(h.p.push(e+_*r,n,i+p*r,e+_*a,n+o,i+p*a),h.n.push(_,0,p,_,0,p),h.t.push(n,f*r,n+o,f*r),u){let m=c+u*2;h.i.push(m-2,m-1,m,m,m-1,m+1)}}let d=h.p.length/3;h.p.push(e,n+o,i),h.n.push(0,1,0),h.t.push(e,i);for(let u=0;u<=l;u++){let f=u/l*6.28319;h.p.push(e+Math.cos(f)*a,n+o,i+Math.sin(f)*a),h.n.push(0,1,0),h.t.push(e+Math.cos(f)*a,i+Math.sin(f)*a),u&&h.i.push(d,d+u+1,d+u)}return this}tree(t,e,n=1,i=0){this.cyl("trunk",t,i,e,.15*n,2.5*n,.09*n,9);for(let o=0;o<4;o++){let a=o*1.7+t,l=Math.cos(a)*.55*n,h=Math.sin(a)*.55*n;for(let c=0;c<3;c++)this.box("trunk",t+l*(c+.5)/3,i+(2.1+c*.32)*n,e+h*(c+.5)/3,.07*n,.36*n,.07*n)}let r=n<.7?.6:1;for(let[o,a,l,h,c]of[[0,3.7,0,1.35,"leaf"],[.95,3.1,.45,.95,"leaf2"],[-.9,3.2,-.5,1,"leaf"],[.2,3,-1,.85,"leaf"],[-.35,3.05,1,.85,"leaf2"],[.1,4.5,.1,.8,"leaf2"]])this.puff(c,t+o*n,i+a*n,e+l*n,h*n,h*.82*n,h*n,Math.round((26+h*14)*r),.52*n);return this}bush(t,e,n=1,i=0){return this.puff("leaf2",t,i+.3*n,e,.36*n,.3*n,.36*n,22,.2*n)}car(t,e,n,i=0,r=0){let o=Math.cos(i),a=Math.sin(i),l=(h,c,d,u,f,_,p)=>this.box(h,t+c*o+u*a,r+d,e-c*a+u*o,f,_,p,i);this.loft(n,[[-2.16,.74,.4,.8],[-2.02,.84,.27,.93],[-1.3,.88,.2,.95],[0,.89,.2,.93],[.95,.88,.2,.9],[1.75,.84,.25,.78],[2.13,.72,.33,.62]],t,r,e,i),this.loft("glass",[[-1.72,.7,.84,.95,.9],[-1.05,.74,.84,1.4,.8],[.12,.74,.84,1.43,.8],[1.02,.74,.82,.92,.9]],t,r,e,i),this.loft(n,[[-1.12,.58,1.375,1.425,.92],[-.5,.61,1.41,1.46,.92],[.14,.59,1.4,1.45,.92]],t,r,e,i);for(let h of[-1,1]){for(let c of[-1.38,1.32])this.wheel(t+h*.8*o+c*a,r+.32,e-h*.8*a+c*o,.32,.22,i);l("lamp",h*.55,.56,2.02,.3,.11,.1),l("red",h*.62,.72,-2.08,.26,.12,.08),l(n,h*.72,.9,-.42,.05,.46,.07),l("black",h*.93,.86,.72,.14,.1,.1)}return l("frame",0,.36,2.08,.9,.12,.08),l("white",0,.5,-2.15,.42,.12,.03),this}cng(t,e,n=0,i=0){let r=Math.cos(n),o=Math.sin(n),a=(l,h,c,d,u,f,_)=>this.box(l,t+h*r+d*o,i+c,e-h*o+d*r,u,f,_,n);this.loft("cng",[[-1.25,.56,.35,.95],[-1.1,.64,.28,1.02],[.1,.64,.28,.8],[.75,.5,.3,.9],[1.25,.3,.34,.86]],t,i,e,n),this.loft("cng",[[-1.24,.56,1.5,1.62,.9],[-.6,.64,1.6,1.74,.88],[.5,.6,1.58,1.7,.88],[.72,.5,1.52,1.6,.9]],t,i,e,n),a("black",0,.95,-1.12,1.16,.62,.06),a("pane",0,.9,.72,.92,.66,.03);for(let l of[-1,1])a("frame",l*.56,.8,-.1,.04,.82,.04),a("frame",l*.5,.86,.72,.05,.74,.05),this.wheel(t+l*.58*r-.8*o,i+.24,e-l*.58*o-.8*r,.24,.14,n);return a("black",0,.8,-.62,1.05,.16,.5),this.wheel(t+1.02*o,i+.24,e+1.02*r,.24,.14,n),a("lamp",0,.66,1.24,.18,.16,.06),this}man(t,e,n="quilt",i=0,r=0){let o=Math.cos(i),a=Math.sin(i),l=(h,c,d,u,f,_,p,m)=>this.rbox(h,t+c*o+u*a,r+d,e-c*a+u*o,f,_,p,m,i);return l("frame",-.09,0,.07,.15,.84,.17,.06),l("frame",.09,0,-.07,.15,.84,.17,.06),l(n,0,.78,0,.42,.64,.25,.1),l(n,-.25,.84,-.05,.11,.56,.13,.05),l(n,.25,.84,.05,.11,.56,.13,.05),l("skin",0,1.44,.01,.18,.24,.2,.085),l("black",0,1.58,-.02,.195,.12,.215,.055),this}build(t=!0){let e=new nn;for(let n in this.q){let{p:i,n:r,t:o,i:a}=this.q[n],l=new ni;l.setAttribute("position",new $e(i,3)),l.setAttribute("normal",new $e(r,3)),l.setAttribute("uv",new $e(o,2)),l.setIndex(a);let h=new Le(l,this.M[n]);h.name=n,h.castShadow=t&&!this.M[n].transparent&&n!=="mark",h.receiveShadow=!0,e.add(h)}return this.q={},e}wall(t,e,n,i,r,o,a,l=[],h=.2,c=null,d=0){let u=Math.hypot(i-e,r-n),f=(i-e)/u,_=(r-n)/u,p=Math.atan2(-_,f),m=(S,R,T,C,y,g=h,v=0)=>this.box(S,e+f*(R+T)/2-_*v,o+C,n+_*(R+T)/2+f*v,T-R,y-C,g,p),x=0;for(let S of[...l].sort((R,T)=>R.a-T.a)){let R=Math.max(x,S.a),T=Math.min(u,S.b);if(T-R<.15)continue;m(t,x,R,0,a);let C=Math.min(S.hi,a);if(S.lo>0&&m(t,R,T,0,Math.min(S.lo,a)),C<a&&m(t,R,T,C,a),S.k==="win"||S.k==="glass"){let y=(d+Math.round(R*7))%3?"glass":"glass2",g=Math.max(1,Math.round((T-R)/.95));if(m(c?y:"pane",R,T,S.lo,C,.03),C-S.lo>.3)for(let v=0;v<=g;v++)m("frame",R+(T-R)*v/g-(v?v===g?.06:.03:0),R+(T-R)*v/g+(v?v===g?0:.03:.06),S.lo,C,.09);m("frame",R,T,C-.06,C,.09),m("frame",R,T,S.lo,S.lo+.06,.09),c&&S.lo>.3&&m("trim",R-.08,T+.08,S.lo-.08,S.lo,h+.16)}x=T}return m(t,x,u,0,a),this}},zd=(s,t,e)=>Math.min(e,Math.max(t,s));function Vd(s,t){let e=(o,a=.85,l=0,h={})=>new ii({color:o,roughness:a,metalness:l,...h}),n=(o,a,l={})=>e(o,.12,0,{transparent:!0,opacity:a,depthWrite:!1,...l}),i=(o,a,l,h=.85,c=0,d={})=>{let u=Ud(a,l,d.ry||l);return delete d.ry,e(o,h,0,{map:u,...c?{bumpMap:u,bumpScale:c}:{},...d})},r=o=>i(o,"leaf",1,.8,0,{alphaTest:.42});return{wall:i(s,"clean",3.2,.86,.5),dark:i(t,"clad",1.6,.8,3),trim:i("#fffcf5","clean",2.6,.75,.3),slab:i("#cfcdc6","conc",3,.92,1),conc:i("#bdbbb4","conc",2.4,.95,1),glass:e("#6f8791",.045,.88,{emissive:"#ffc873",emissiveIntensity:0}),glass2:e("#566d77",.06,.86,{emissive:"#ffb45a",emissiveIntensity:0}),pane:n("#a9d3de",.32),rail:n("#b7dce2",.3),frame:e("#20292d",.45,.5),steel:e("#a3adb1",.32,.85),wood:i("#9c6d48","wood",1.1,.55,.8),wood2:i("#cdab82","wood",1.3,.5,.6),grass:i("#7c9d63","grass",7,1,2),lawn:i("#78ac4b","grass",3,1,3),ground:i("#a3b089","grass",11,1,2),s1:i("#a5815a","soil",4,1,2),s2:i("#bd8d5d","soil",5,1,2),s3:i("#d0a970","soil",5,1,2),s4:i("#a69c87","soil",4,1,2),road:i("#676b6d","asphalt",3.4,.93,1.5),mark:e("#ece9dd",.75),path:i("#d3cabb","paver",1.6,.9,2),plot:i("#c4a581","soil",6,1,3),nb:i("#f3ead6","stain",8,.95),nb2:i("#e4e3dc","stain",7,.95),nb3:i("#efd6b8","stain",8,.95),nb4:i("#cddcda","stain",9,.95),nb5:i("#c4826b","stain",6,.95),nw:e("#5c7079",.12,.7),nw2:e("#5c7079",.12,.7,{emissive:"#ffc06a",emissiveIntensity:0}),trunk:i("#7d5c41","wood",.7,1,3),leaf:r("#6d9a45"),leaf2:r("#8db653"),black:e("#1b2023",.6),white:e("#f6f4ef",.38),red:e("#a5281f",.22,.25),blue:e("#24577d",.2,.35),silver:e("#c9ced0",.22,.6),cng:e("#1f7a3f",.35,.1),skin:e("#9a6a4b",.8),lamp:e("#fff2cc",.4,0,{emissive:"#ffdf9a",emissiveIntensity:.4}),tile:i("#f1ebdf","marble",1.2,.22),tile2:i("#dce5e6","tiles",1.2,.25,.8),tile3:i("#cdac88","planks",1.7,.42,.8),part:i("#fdfaf4","clean",3,.9),cap:e("#46555a",.8),sofa:i("#5c827a","cloth",.5,.97,1.5),cloth:i("#e3d2b2","cloth",.4,.97,1.2),bed:i("#ffffff","cloth",.6,.95,.8),quilt:i("#8ba6b6","cloth",.5,.95,1.6),rug:i("#a9735c","rug",1,1,1),counter:e("#30393b",.16,.1),pool:i("#36b4cb","water",2.4,.04,.6),shop:e("#ffe1a6",.5,0,{emissive:"#ffcf80",emissiveIntensity:.35}),sign:e("#005f2e",.5),raw:i("#b9715a","clad",1,.95,2),crane:e("#e2a52c",.5),solar:i("#2c4f7e","cell",1,.16,0,{metalness:.4}),core:i("#b4c2c3","plaster",2,.85)}}function Gd(s,t,e=1024,n=360){let i=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d"),o=new Ri(i);o.colorSpace=We,o.anisotropy=4;let a=()=>{r.fillStyle="#005f2e",r.fillRect(0,0,e,n),r.fillStyle="#f4b860",r.fillRect(0,n-14,e,14),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle";let l=150;do r.font=`${l-=6}px Tiro, serif`;while(r.measureText(s).width>e-90&&l>40);r.fillText(s,e/2,t?n*.42:n/2),t&&(r.font="600 46px Anek, sans-serif",r.fillStyle="#dcefdf",r.fillText(t,e/2,n*.78,e-80)),o.needsUpdate=!0};return a(),{t:o,draw:a,m:new Ei({map:o,side:si})}}var ri=(s,t,e)=>new Jt(s).lerp(new Jt(t),e);var xo=s=>()=>(s=s*16807%2147483647)/2147483647,a_=(s,t,e)=>Math.min(e,Math.max(t,s)),Xe=(s,t)=>t?s.gh+(t-1)*s.fh:0;function Hd(s,t,e){let n=()=>new ln(s),i={},r=[],a=t.pw/2,l=t.pl/2,h=[["s4",-15,-9],["s3",-9,-4.5],["s2",-4.5,-1.2],["s1",-1.2,-.25],["ground",-.25,0]],c=t.road,d=t.rd,u=-l-(d.b?d.b+2.6:0),f=y=>y?y+2.6:0,_=(y,g,v,P,I)=>{for(let[k,V,F]of h)y.span(k,g,v,V,F,P,I)},p=n();_(p,-62,62,-62,-l),_(p,-62,-a,-l,l),_(p,a,62,-l,l),p.span("s4",-a,a,-15,-13.2,-l,l);for(let[y,g]of[[-1,d.l],[1,d.r]])if(g){let v=y*(a+1.2),P=y*(a+1.2+g);p.span("road",v,P,.01,.055,-62,l),p.span("path",y*a,v,0,.14,-62,l),p.span("path",P,P+y*1.2,0,.14,-62,l);for(let I=-59;I<l;I+=6)p.box("mark",(v+P)/2,.055,I+1.3,.14,.02,2.6)}if(d.b){let y=-l-1.2,g=y-d.b;p.span("road",-62,62,.01,.05,g,y);for(let[v,P]of[[-62,-a-(d.l?1.2:0)],[-a,a],[a+(d.r?1.2:0),62]])p.span("path",v,P,0,.13,y,-l);for(let v of[[-62,-a-f(d.l)],[-a,a],[a+f(d.r),62]])p.span("path",v[0],v[1],0,.13,g-1.2,g);for(let v=-62;v<62;v+=6)p.box("mark",v+1.3,.05,(y+g)/2,2.6,.02,.14);p.car(-a-5,(y+g)/2+d.b*.22,"blue",Math.PI/2,.05)}d.r&&p.car(a+1.2+d.r*.72,-l*.5,"white",0,.05),d.l&&p.car(-a-1.2-d.l*.72,-l*.3,"silver",Math.PI,.05);let m=xo(71),x=xo(11),S=(y,g,v,P,I,k=1)=>{let V=I*3,F=["nb","nb2","nb3","nb","nb4","nb5"][Math.floor(x()*6)],H="nb2";p.box(F,y,0,g,v,V,P);for(let X=1;X<=I;X++)p.box(H,y,X*3-.12,g,v+.16,.14,P+.16);for(let X=0;X<I;X++)for(let q of[-1,1]){let N=x()<.5;for(let O=-v/2+1.5,z=0;O<v/2-1;O+=2.7,z++)if(q===k&&X&&z%2===0===N&&v>7){p.box(H,y+O,X*3-.02,g+q*(P/2+.55),2.3,.12,1.1),p.box(F,y+O,X*3+.1,g+q*(P/2+1.05),2.3,.85,.08);for(let Y of[-1.12,1.12])p.box(F,y+O+Y,X*3+.1,g+q*(P/2+.55),.08,.85,1);p.box(m()<.4?"nw2":"nw",y+O,X*3+.1,g+q*(P/2+.02),1.5,2.1,.06)}else p.box(m()<.4?"nw2":"nw",y+O,X*3+.95,g+q*(P/2+.01),1.35,1.3,.05),p.box("trim",y+O,X*3+.95,g+q*(P/2+.03),.05,1.3,.06),p.box(H,y+O,X*3+2.32,g+q*(P/2+.2),1.7,.08,.45);for(let O=-P/2+1.5;O<P/2-1;O+=3)p.box(m()<.4?"nw2":"nw",y+q*(v/2+.01),X*3+.95,g+O,.05,1.3,1.25),p.box(H,y+q*(v/2+.18),X*3+2.32,g+O,.4,.08,1.6)}for(let X of[-1,1])p.box(F,y,V,g+X*(P/2-.06),v,.8,.12),p.box(F,y+X*(v/2-.06),V,g,.12,.8,P);if(p.box(F,y+v*.2,V,g,2.4,2.3,2.8),p.box(H,y+v*.2,V+2.3,g,2.8,.12,3.2),x()<.8&&p.cyl("black",y+v*.2,V+2.42,g,.55,1.1,.55,12),x()<.45)for(let X=0;X<4;X++)p.bush(y-v*.34+X*.8,g+k*(P/2-.5),.8+x()*.5,V+.1);if(x()<.3)for(let X of[-1,0,1])for(let q of[-1,1]){p.box("conc",y+X*v*.38,V,g+q*P*.36,.28,1,.28);for(let N of[-.08,.08])p.box("trunk",y+X*v*.38+N,V+1,g+q*P*.36,.03,.8,.03)}};for(let y of[-1,1]){let g=a+2+f(y>0?d.r:d.l);for(let v=0;g<44;v++){let P=9+x()*5;for(let[I,k]of[[0,t.pl*.72],[d.b?u-l:-t.pl*.95,t.pl*.7]])S(y*(g+P/2),I+l-k/2-1.5,P,k,v||I?2+Math.floor(x()*3):1+Math.floor(x()*2));g+=P+1.6+x()*2}}for(let y=-a-2;y<a+3;){let g=8+x()*4;S(y+g/2,u-3-t.pl*.3,g,t.pl*.55,3+Math.floor(x()*3)),y+=g+1.4}for(let y=0;y<22;y++){let g=(x()-.5)*110,v=u-t.pl-4-x()*22;p.tree(g,v,1+x()*.7)}i.rear=p.build(),p=n(),_(p,-62,62,l,62),p.span("path",-62,62,0,.14,l,l+1.2),p.span("road",-62,62,.01,.05,l+1.2,l+1.2+c),p.span("path",-62,62,0,.14,l+1.2+c,l+2.6+c);for(let y=-62;y<62;y+=6)p.span("mark",y,y+2.6,.05,.07,l+1.2+c/2-.07,l+1.2+c/2+.07);p.car(-a-8,l+1.2+c*.27,"silver",Math.PI/2,.05),p.car(a+13,l+1.2+c*.74,"red",-Math.PI/2,.05),p.cng(-a-1.5,l+1.2+c*.74,-Math.PI/2,.05),p.cng(a+5+(d.r||0),l+1.2+c*.3,Math.PI/2,.05);for(let y of[l+1.12,l+1.2+c])p.span("conc",-62,62,.05,.17,y,y+.1);if(c>4)for(let y=l+1.7;y<l+.9+c;y+=.95)p.span("mark",-a-5.4,-a-2.6,.05,.066,y,y+.5);[[-a*.4,.6,"red",1.5],[a*.55,.55,"cloth",-1.6],[-a-4.2,.6,"blue",1.4],[a*.2,2+c,"quilt",1.7],[-a*.9,2.1+c,"white",-1.5]].forEach(([y,g,v,P])=>p.man(y,l+g,v,P,.14));for(let y=-58;y<62;y+=8.5)if(Math.abs(y)>a+9&&p.tree(y,l+4.6+c,.8+x()*.5),Math.abs(y)>5){let g=y+4,v=l+1.9+c;p.cyl("steel",g,0,v,.08,5.6,.05,10),p.box("steel",g,5.55,v-.6,.07,.07,1.3),p.box("lamp",g,5.45,v-1.1,.24,.1,.5),r.push([g,v-1.1])}i.front=p.build(),p=n();{let y=l+3+c;for(let g=-40;g<40;){let v=9+x()*5,P=9+x()*3;S(g+v/2,y+3.5+P/2,v,P,2+Math.floor(x()*4),-1),g+=v+1.4+x()*2}for(let g=-44;g<44;){let v=10+x()*6;S(g+v/2,y+24,v,11,4+Math.floor(x()*4)),g+=v+3}}i.far=p.build(),p=n(),p.span("plot",-a,a,-.25,.02,-l,l),i.plot=p.build(!1),p=n();for(let[y,g,v,P]of[[-a,-l,a,-l],[-a,-l,-a,l],[a,-l,a,l],[-a,l,a,l]]){let I=Math.hypot(v-y,P-g),k=Math.max(2,Math.round(I/2.6));for(let V=0;V<=k;V++)p.box("wood",y+(v-y)*V/k,0,g+(P-g)*V/k,.12,1.25,.12);for(let V of[.45,1.02])p.box("trim",(y+v)/2,V,(g+P)/2,y===v?.05:I,.07,y===v?I:.05)}let R=xo(5);for(let y=0;y<26;y++)p.bush((R()-.5)*(t.pw-1),(R()-.5)*(t.pl-1),.35+R()*.5);i.fence=p.build(),p=n();let T=Math.min(4.2,t.pw*.36),C=a-T-.9;p.span("path",-a,a,.02,.08,-l,l),p.span("trim",-a,-a+.16,0,1.9,-l,l),p.span("trim",a-.16,a,0,1.9,-l,l),p.span("trim",-a,a,0,1.9,-l,-l+.16),p.span("trim",-a,C,0,1.5,l-.16,l),p.span("dark",-a,C,1.5,1.62,l-.2,l+.04),p.span("trim",C+T,a,0,1.5,l-.16,l);for(let y of[C,C+T])p.box("dark",y,0,l-.1,.42,2.5,.42),p.box("lamp",y,2.5,l-.1,.26,.3,.26);for(let y=C+.3;y<C+T-.15;y+=.24)p.box("frame",y,.12,l-.1,.05,1.75,.05);p.span("frame",C+.2,C+T-.2,.3,.38,l-.13,l-.07),p.span("frame",C+.2,C+T-.2,1.6,1.7,l-.13,l-.07);for(let y=-a+.9;y<C-.4;y+=.8)p.bush(y,l-.62,.95,.08);return i.yard=p.build(),Object.defineProperty(i,"lamps",{value:r,enumerable:!1}),i}function Wd(s,t,e){let n=Mr(t),i=e.base==="1"?-3.3:-1.1,r={pile:[],y:i},o=new ln(s);for(let{x:a,z:l}of n.P)for(let h of[-.42,.42])o.cyl("slab",a+h,-11.5,l,.27,11.5,.27,10);r.pile=o.build(),r.pile.position.y=i-.3,o=new ln(s);for(let{x:a,z:l}of n.P)o.box("conc",a,i-.7,l,1.7,.75,1.1),o.box("conc",a,i,l,.42,-i,.42);for(let a of n.Z)o.box("slab",0,-.62,a,t.W,.5,.3);for(let a of n.X){let l=n.P.filter(d=>d.x===a).map(d=>d.z),h=Math.min(...l),c=Math.max(...l);c>h&&o.box("slab",a,-.62,(h+c)/2,.3,.5,c-h)}if(e.base==="1"){let a=t.W/2,l=t.D/2;o.span("conc",-a,a,i-.1,i+.12,-l,l),o.span("conc",-a,a,i,0,-l,-l+.25),o.span("conc",-a,-a+.25,i,0,-l,l),o.span("conc",a-.25,a,i,0,-l,l);let h=0;for(let c=-a+2;c<a-1.2;c+=2.7)o.car(c,l-3.2,["silver","blue","red","white"][h++%4],0,i+.12)}return r.base=o.build(),r}function $d(s,t,e){let n=new ln(s),i=Xe(t,e),r=e?t.fh:t.gh,o=Mr(t),a=t.W/2,l=t.D/2;if(n.span("slab",-a,a,i-(e?.18:-.02),i+(e?0:.12),-l,l),e<=t.floors){for(let{x:h,z:c}of o.P)n.box("conc",h,i,c,.36,r-.18,.36);for(let h of[-l+.15,l-.15])n.box("slab",0,i+r-.5,h,t.W,.32,.28);for(let h of[-a+.15,a-.15])n.box("slab",h,i+r-.5,0,.28,.32,t.D)}return n.build()}var Xd=s=>(t,e)=>[s.x+t,s.back?s.z+e:s.z-e];function qd(s,t,e,n){let i=new ln(s),r=Xe(t,n),o=t.fh-.18,a=e.rail||"glass",l=xo(31+n*77);l();for(let f of t.F){let _=Xd(f),p=f.back?-1:1,m=t.rooms.filter(P=>P.r===0),x=Ui(t),S=Ns(t),R=S.front,[T,C]=_(0,.1),[y]=_(t.fw,.1);i.wall("wall",T,C,y,C,r,o,R,.2,1,n*5+f.i);for(let P of x){let I=P.w-.5,k=f.x+P.x+P.w/2,V=f.z+p*.62,F=f.z+p*1.2;if(i.box("trim",k,r-.16,V,I+.1,.2,1.24),a==="wall")i.box("wall",k,r+.04,F,I,1,.12);else if(a==="steel"){for(let H=-I/2;H<=I/2+.01;H+=.14)i.box("frame",k+H,r+.04,F,.03,.95,.03);i.box("frame",k,r+.98,F,I,.06,.06)}else i.box("rail",k,r+.06,F,I,.92,.03),i.box("steel",k,r+.98,F,I,.05,.07);for(let H of[-1,1])a==="wall"?i.box("wall",k+H*I/2,r+.04,V,.12,1,1.2):(i.box(a==="steel"?"frame":"rail",k+H*I/2,r+.06,V,.03,.92,1.16),i.box("steel",k+H*I/2,r+.98,V,.05,.05,1.2));if(l()<.75&&i.bush(k-I/2+.5,F-p*.35,.9,r+.04),l()<.45&&i.bush(k+I/2-.5,F-p*.35,1.1,r+.04),i.box("lamp",k,r+o-.06,V,.3,.05,.3),P.t==="living")for(let H of[-1,1])i.box("dark",k+H*(P.w/2-.1),r-.18,f.z+p*.68,.2,t.fh,1.42)}for(let P of m)if(P.x>.1){let I=f.x+P.x;for(let k=-3;k<=3;k++)i.box("wood",I+k*.15,r-.18,f.z+p*.05,.075,t.fh,.12)}let g=m.find(P=>P.t==="master");if(g&&!x.includes(g))for(let P=0;P<5;P++)i.box("wood",f.x+g.x+g.w*.82+P*.16,r,f.z+p*.06,.07,o,.12);for(let[P,I]of[[f.L,0],[f.R,t.fw]])if(P){let k=I?-1:1,V=I?S.R:S.L,F=f.x+I+k*.1,[,H]=_(0,0),[,X]=_(0,t.fd);i.wall("wall",F,H,F,X,r,o,V,.2,1,n*3+f.i);for(let q of V)q.b-q.a>.8&&i.box("trim",f.x+I+k*-.22,r+2.36,_(0,(q.a+q.b)/2)[1],.5,.07,q.b-q.a+.5)}let v=t.F.length%2&&f.back&&t.c>1;if(v||t.r===1){let[,P]=_(0,t.fd);v&&i.wall("wall",f.x,P,f.x+t.fw,P,r,o,[])}}let h=t.W/2,c=t.cz-t.st/2,d=t.cz+t.st/2,u=[{a:t.st/2-.6,b:t.st/2+.6,lo:.5,hi:2.4,k:"win"}];for(let f of[-h+.1,h-.1])i.wall("dark",f,c,f,d,r,o,u,.2,1,n);t.r===1&&i.wall("wall",-h,c+.1,h,c+.1,r,o,[.2,.5,.8].map(f=>({a:t.W*f-.6,b:t.W*f+.6,lo:.85,hi:2.2,k:"win"})),.2,1,n),i.span("trim",-h-.06,h+.06,r-.2,r-.02,-t.D/2-.06,-t.D/2+.1),i.span("trim",-h-.06,h+.06,r-.2,r-.02,t.D/2-.1,t.D/2+.06);for(let f of[-h,h])i.box("trim",f,r-.2,0,.14,.18,t.D);return i.build()}function ch(s,t,e,n,i,r){let o=a_(+i||(t.floors>5?1:0),0,4),a=t.cz,l=t.st,h=1.9*o+3.1,c=-h/2;s.span("tile2",-t.W/2+.1,t.W/2-.1,e,e+.03,a-l/2,a+l/2);for(let u=0;u<o;u++){let f=c+.95+u*1.9;s.span("core",f-.9,f+.9,e,e+n,a-l/2+.05,a-l/2+.2),s.span("core",f-.9,f-.8,e,e+n,a-l/2,a+l*.16),s.span("core",f+.8,f+.9,e,e+n,a-l/2,a+l*.16),s.span("steel",f-.8,f+.8,e,e+Math.min(n,2.1),a+l*.1,a+l*.16),r&&s.box("silver",f,e+.04,a-l*.15,1.4,.1,l*.4)}let d=c+1.9*o+.25;for(let u=0;u<9;u++){let f=Math.min(n,.17*(u+1));s.box("conc",d+.15+u*.27,e,a-l*.27,.27,f,l*.4),.17*(18-u)<n+.2&&s.box("conc",d+.15+u*.27,e,a+l*.17,.27,Math.min(n,.17*(18-u)),l*.4)}}function Yd(s,t,e,n){let i=new ln(s),r=t.W/2,o=t.D/2,a=t.gh-.18,l=e.ground==="shop";ch(i,t,.12,a-.12,e.lifts),i.span("tile",-2.6,2.6,.12,.16,t.cz+t.st/2,(t.r===1,o));let h=o;if(l){h=o-5;let d=br(t),u=(t.W-2.6)/d,f=-r;for(let _=0;_<d;_++)_===Math.floor(d/2)&&(f+=2.6),i.span("wall",f,f+.2,.1,a,h,o-.1),i.span("wall",f+u-.2,f+u,.1,a,h,o-.1),i.span("shop",f+.2,f+u-.2,.1,a-.8,o-.5,o-.45),i.span(["sign","blue","red","wood"][_%4],f+.1,f+u-.1,a-.8,a-.15,o-.2,o+.1),i.span("frame",f+u/2-.04,f+u/2+.04,.1,a-.8,o-.52,o-.38),i.span("tile",f,f+u,.1,.14,h,o),f+=u;i.span("wall",-r,r,.1,a,h-.1,h+.1)}let c=["silver","blue","white","red"];bl(t,e).forEach((d,u)=>{for(let f of[-1.17,1.17])i.span("mark",d.x+f-.04,d.x+f+.04,.12,.14,d.z-2.3,d.z+2.3);u%5!==3&&i.car(d.x,d.z,c[u%4],d.back?Math.PI:0,.12)}),i.span("dark",-2.6,2.6,a-.55,a-.3,h-.2,o+1.5);for(let d of[-2.4,2.4])i.box("wood",d,.1,o+1.3,.2,a-.6,.2);return l||i.box("wood",r-1.1,.12,o+.1-1.1,0,0,0),i.box("wall",-t.pw/2+1.1,.08,t.pl/2-1.7-t.bz,1.5,2.3,1.5),i.box("dark",-t.pw/2+1.1,2.38,t.pl/2-1.7-t.bz,1.8,.12,1.8),i.box("glass",-t.pw/2+1.86,1.05,t.pl/2-1.7-t.bz,.05,.8,.9),i.box("steel",r-1.6,.12,-o-.1+1.2,0,0,0),i.build()}function Zd(s,t,e){let n=new ln(s),i=t.W/2,r=t.D/2,o=0,a=e.roof||"garden",l=t.cz+t.st/2,h=t.cz-t.st/2;for(let u of[-r+.08,r-.08])n.box("wall",0,o,u,t.W,1,.16);for(let u of[-i+.08,i-.08])n.box("wall",u,o,0,.16,1,t.D);for(let u of[-r+.08,r-.08])n.box("trim",0,o+1,u,t.W+.1,.08,.28);for(let u of[-i+.08,i-.08])n.box("trim",u,o+1,0,.28,.08,t.D+.1);n.span("tile",-i+.16,i-.16,0,.03,-r+.16,r-.16);let c=Math.min(6.4,t.W*.55);n.box("wall",0,0,t.cz,c,2.7,t.st-.3),n.box("dark",0,2.7,t.cz,c+.4,.16,t.st+.1),n.box("frame",-c*.25,0,l-.14,.95,2.1,.06),n.cyl("black",c*.22,2.86,t.cz,.75,1.5,.75,14),n.cyl("black",-c*.2,2.86,t.cz,.75,1.5,.75,14);let d=xo(17);for(let u of Ds(t,e.roof).cells)l_(n,u,d);return n.build()}function l_(s,t,e){let{x:n,z:i,w:r,d:o}=t,a=u=>n+u*r,l=u=>i+u*o,h=u=>s.box(u,n,.03,i,r,.06,o),c=(u,f,_=2.5)=>{for(let p of[-1,1])for(let m of[-1,1])s.box("wood",n+p*(u/2-.1),0,i+m*(f/2-.1),.16,_,.16);for(let p=-u/2;p<=u/2+.01;p+=.42)s.box("wood",n+p,_,i,.1,.16,f+.4)},d=(u,f,_,p)=>{s.box("sofa",u,.09,f,_,.42,.75),s.box("sofa",u,.5,f+p*.3,_,.4,.18)};if(t.k==="garden"){h("lawn");for(let u=-r/2+.45;u<r/2-.2;u+=.85)s.box("wood2",n+u,0,i+o/2-.22,.75,.42,.45),s.bush(n+u,i+o/2-.22,.8+e()*.5,.4);for(let u=-o/2+.5;u<o/2-.7;u+=.85)s.box("wood2",n-r/2+.22,0,i+u,.45,.42,.75),s.bush(n-r/2+.22,i+u,.8+e()*.6,.4);s.tree(a(-.12),l(-.18),.6,.08),r>4&&s.tree(a(.28),l(.12),.5,.08),o>5&&s.tree(a(.05),l(.28),.45,.08),s.span("tile",a(.1),a(.5),.09,.11,l(-.5),l(-.5)+.9),s.box("wood",a(.3),.09,l(-.32),1.5,.42,.42)}if(t.k==="pool"){let u=Math.min(r-1.2,9.5),f=Math.min(o-1.1,5.2);if(s.box("wood2",n,.03,i,r,.3,o),s.box("tile2",n,.33,i,u+.5,.09,f+.5),s.box("pool",n,.36,i,u,.08,f),o-f>1.9){for(let _=-u/2+.8;_<u/2;_+=1.5)s.box("white",n+_,.36,i-f/2-.95,.62,.22,1.5),s.box("white",n+_,.55,i-f/2-1.5,.62,.3,.45);s.cyl("wood",n+u/2-.3,.33,i-f/2-.9,.05,2.2,.05,8),s.cyl("rug",n+u/2-.3,2.35,i-f/2-.9,1.2,.45,.05,14)}for(let _ of[-.18,.18])s.cyl("silver",n+u/2-.1,.4,i+_*1.6,.03,.85,.03,6)}if(t.k==="hall"){let u=r-.2,f=o-.2,_=3;h("tile");for(let[p,m,x,S]of[[-u/2,f/2,u/2,f/2],[-u/2,-f/2,u/2,-f/2],[-u/2,-f/2,-u/2,f/2],[u/2,-f/2,u/2,f/2]]){let R=Math.hypot(x-p,S-m);s.wall("wall",n+p,i+m,n+x,i+S,0,_,[{a:.35,b:R-.35,lo:.1,hi:2.6,k:"win"}],.18,1,1)}s.box("dark",n,_,i,r+.3,.18,o+.3)}if(t.k==="seat"&&(h("wood2"),c(r-.3,o-.3),d(n,i-o/2+.75,Math.min(r-1,3),-1),o>3&&d(n,i+o/2-.75,Math.min(r-1,3),1),s.box("wood",n,.09,i,Math.min(1.1,r*.4),.36,.6)),t.k==="bbq"){h("tile");let u=Math.min(r-.5,3.2);if(s.box("dark",n,.09,i-o/2+.5,u,.85,.7),s.box("steel",n,.94,i-o/2+.5,u+.08,.06,.76),s.box("black",n-u*.22,1,i-o/2+.5,.9,.1,.55),s.box("lamp",n-u*.22,1.1,i-o/2+.5,.7,.03,.4),o>2.6){s.cyl("wood2",n,.09,i+o*.16,.1,.7,.1,8),s.cyl("wood",n,.78,i+o*.16,.65,.06,.65,18);for(let f=0;f<4;f++)s.cyl("sofa",n+Math.cos(f*1.571+.7)*1.05,.09,i+o*.16+Math.sin(f*1.571+.7)*Math.min(1.05,o*.3),.22,.45,.22,10)}}if(t.k==="gym"){h("black"),c(r-.3,o-.3,2.7),s.box("pane",n,2.86,i,r,.04,o);for(let u=0;u<Math.min(3,Math.floor(r/1.3));u++){let f=n-r/2+.9+u*1.25;s.box("silver",f,.12,i-o*.12,.75,.16,1.7),s.box("steel",f,.28,i-o*.12-.75,.7,1.05,.08),s.box("black",f,1.3,i-o*.12-.75,.6,.35,.06)}s.box("red",a(.2),.3,l(.36),1.2,.14,.35),s.box("steel",a(-.25),.1,l(.38),1.2,.8,.3)}if(t.k==="play"){h("rug"),s.box("blue",a(-.2),.09,i,1,1.25,1);for(let u of[-1,1])for(let f of[-1,1])s.box("crane",a(-.2)+u*.5,.09,i+f*.5,.1,2.2,.1);s.box("red",a(-.2),2.25,i,1.3,.12,1.3);for(let u=0;u<6;u++)s.box("crane",a(-.2)+.6+u*.28,1.15-u*.19,i,.32,.07,.6);if(r>3.6){let u=a(.3);for(let f of[-.9,.9])s.box("red",u,.09,i+f,.09,2.1,.09);s.box("red",u,2.1,i,.09,.09,1.9);for(let f of[-.35,.35]){for(let _ of[-.16,.16])s.box("steel",u,.6,i+f+_,.02,1.5,.02);s.box("wood2",u,.55,i+f,.28,.05,.4)}}}if(t.k==="pray"){h("tile3"),c(r-.2,o-.2,2.6),s.box("white",n,2.78,i,r,.06,o);for(let u=-r/2+.6;u<r/2-.35;u+=.85)for(let f=-o/2+.8;f<o/2-.5;f+=1.4)s.box("sign",n+u,.09,i+f,.68,.02,1.15);s.box("wall",n,.09,i-o/2+.1,r-.4,2.2,.1)}if(t.k==="wash"){for(let f of[-1,1])s.box("steel",n+f*(r/2-.25),.03,i,.08,1.9,.08),s.box("steel",n+f*(r/2-.25),1.85,i,.06,.06,Math.min(o-.4,2.2));let u=["white","blue","cloth","red","quilt"];for(let f of[-.8,0,.8])if(Math.abs(f)<o/2-.3){s.box("steel",n,1.88,i+f,r-.5,.015,.015);for(let _=-r/2+.8,p=0;_<r/2-.7;_+=.95,p++)e()<.75&&s.box(u[Math.floor(e()*5)],n+_,1.88-.8,i+f,.7,.8,.03)}}if(t.k==="solar")for(let u=-o/2+.8;u<o/2-.4;u+=1.7)for(let f=-r/2+.95;f<r/2-.7;f+=1.8)s.box("solar",n+f,.75,i+u,1.65,.06,1.05),s.box("steel",n+f,.03,i+u,.08,.72,.08)}function wl(s,t,e,n,i,r){let o=new ln(s),a=Xd(e),l=t.rooms,h={bath:"tile2",kitchen:"tile2",foyer:"tile",corr:"tile",dining:"tile",living:"tile3",master:"tile3",bed:"tile3",store:"tile",pray:"rug"},c=(d,u,f,_,p,m,x)=>{let[S,R]=a(u,f);o.box(d,S,n+m,R,_,x,p)};for(let d of l)c(h[d.t],d.x+d.w/2,d.y+d.h/2,d.w,d.h,0,.04);for(let d of ps(t,e).lines){let u=d.out?.2:.11,f=d.ax==="u"?a(d.a,d.at):a(d.at,d.a),_=d.ax==="u"?a(d.b,d.at):a(d.at,d.b),p=d.holes.map(m=>({...m,a:m.a-d.a,b:m.b-d.a,hi:r?m.hi:m.k==="gap"?9:m.hi,k:r&&m.bal?"gap":m.k}));if(o.wall("part",...f,..._,n,i,p,u),!r)o.wall("cap",...f,..._,n+i,.035,p.filter(m=>m.k==="gap").map(m=>({...m,hi:1})),u+.01);else for(let m of d.holes){let x=(S,R,T,C,y,g,v=0)=>{let P=d.ax==="u"?(R+T)/2:d.at+v,I=d.ax==="u"?d.at+v:(R+T)/2;c(S,P,I,d.ax==="u"?T-R:g,d.ax==="u"?g:T-R,C,y-C)};if(m.d){if(x("wood",m.a-.03,m.a+.04,.04,m.hi,u+.05),x("wood",m.b-.04,m.b+.03,.04,m.hi,u+.05),x("wood",m.a,m.b,m.hi-.05,m.hi+.02,u+.05),m.d.k==="main")x("wood",m.a+.04,m.b-.04,.04,m.hi-.05,.05),x("steel",m.b-.16,m.b-.1,1,1.16,.16);else if(m.d.k==="door"){let S=m.d.r,R=m.b-m.a-.08,T=d.ax==="u"?S.y+S.h/2:S.x+S.w/2,C=Math.sign(T-d.at),y=d.ax==="u"?[m.a+.05,d.at+C*(R/2+.06),.045,R]:[d.at+C*(R/2+.06),m.a+.05,R,.045];c("wood2",...y,.04,2.03);let g=d.ax==="u"?[m.a+.05,d.at+C*(R-.02),.12,.1]:[d.at+C*(R-.02),m.a+.05,.1,.12];c("steel",...g,1,.04)}}else if(m.bal){let S=(m.a+m.b)/2;x("pane",m.a,S,.06,m.hi,.03,.03);for(let R of[m.a,S-.05,m.b-.05])x("frame",R,R+.05,.04,m.hi,.1);x("frame",m.a,m.b,m.hi-.06,m.hi,.1)}}}for(let d of l)Tl(c,d);if(r){c("white",t.fw/2,t.fd/2,t.fw,t.fd,i-.03,.04);for(let d of l)c_(c,d,t)}for(let d of Ui(t)){c("tile",d.x+d.w/2,-.62,d.w-.5,1.24,-.12,.14),c("rail",d.x+d.w/2,-1.2,d.w-.5,.04,.02,.9),c("steel",d.x+d.w/2,-1.2,d.w-.5,.07,.92,.05);let[u,f]=a(d.x+.7,-.9);o.bush(u,f,1,n);let[_,p]=a(d.x+d.w-.7,-.9);o.bush(_,p,.8,n),d.w>3.4&&(c("wood",d.x+d.w/2,-.65,.5,.5,.02,.45),c("sofa",d.x+d.w/2-.75,-.65,.5,.5,.02,.42))}return o.build()}function c_(s,t,e){let n=t.x+t.w/2,i=t.y+t.h/2,r=2.87,o=Ui(e).includes(t);if(s("lamp",n+(/bed|living|dining|master/.test(t.t)?Math.min(1,t.w*.28):0),i,.34,.34,r-.05,.05),/bed|living|dining|master/.test(t.t)&&(s("white",n,i,.05,.05,r-.32,.32),s("white",n,i,.2,.2,r-.4,.1),s("wood2",n,i,1.3,.12,r-.36,.02),s("wood2",n,i,.12,1.3,r-.36,.02),s("lamp",n-Math.min(1,t.w*.28),i,.34,.34,r-.05,.05)),t.r===0){let a=t.w*(o?.62:.5);for(let l of[-1,1])for(let h=0;h<4;h++)s(h%2?"cloth":"quilt",n+l*(a/2+.02+h*.07),.17,.06,.09,.08,2.42);s("wood",n,.17,a+.75,.05,2.52,.05),/bed|master/.test(t.t)&&s("white",t.x+t.w-.8,.24,.85,.22,2.45,.27)}if(/bed|master/.test(t.t))for(let a of[-.42,.42])s("wood",n+a,t.y+t.h-.08,.5,.03,1.5,.62),s(a<0?"leaf2":"rug",n+a,t.y+t.h-.1,.42,.03,1.54,.54);if(t.t==="living"){let a=t.x+1.3;s("wood",a,t.y+t.h-.08,1.3,.03,1.45,.75),s("quilt",a,t.y+t.h-.1,1.2,.03,1.5,.65),s("leaf",t.x+t.w-.4,.75,.35,.35,.4,.9),s("white",t.x+t.w-.4,.75,.36,.36,.04,.38)}t.t==="kitchen"&&(s("wood2",n,t.y+t.h-.26,t.w-.3,.36,1.62,.66),s("steel",t.x+t.w*.4,t.y+t.h-.3,.62,.46,1.5,.12)),t.t==="bath"&&(s("pane",t.x+t.w-.09,t.y+t.h*.45,.03,.5,1.15,.75),s("steel",n,t.y+.12,.22,.22,2.05,.03)),t.t==="dining"&&(s("frame",t.x+t.w*.55,i,.02,.02,2.1,.7),s("lamp",t.x+t.w*.55,i,.5,.3,1.95,.16))}function Tl(s,t){let{x:e,y:n,w:i,h:r,t:o}=t,a=d=>e+d,l=d=>n+d,h=.16,c=i>=r?1:0;if(o==="bed"||o==="master"){let d=Math.min(o==="master"?1.8:1.5,i-.7),u=Math.min(2,r-.7),f=a(i/2),_=(t.r===0,l(r-h-u/2));s("wood",f,_,d+.1,u,.04,.26),s("bed",f,_,d,u-.06,.3,.2),s("quilt",f,_-u*.14,d+.04,u*.66,.42,.11);for(let p of[-.25,.25])s("white",f+p*d,_+u/2-.3,d*.4,.36,.5,.12);s("wood",f,l(r-h+.02),d+.3,.07,.04,.95);for(let p of[-1,1])d+1.2<i&&(s("wood",f+p*(d/2+.32),l(r-h-.25),.42,.4,.04,.42),s("lamp",f+p*(d/2+.32),l(r-h-.25),.16,.16,.46,.26));r>3.2&&i>2.7&&s("wood2",a(i-h-.3),l(r*.28),.55,Math.min(1.7,r*.42),.04,1.45),i>3&&s("rug",f,_-u*.42,d+.9,1.1,.04,.015)}if(o==="living"){let d=Math.min(2.4,i-1.75),u=.3+d/2;s("rug",a(i/2),l(r/2),Math.min(3,i-.8),Math.min(2,r-.8),.04,.015),s("sofa",a(u),l(r-.62),d,.85,.04,.4),s("sofa",a(u),l(r-.28),d,.2,.04,.8);for(let f of[-1,1])s("sofa",a(u)+f*d/2,l(r-.6),.2,.9,.04,.6);s("cloth",a(u-d*.3),l(r-.45),.42,.16,.44,.3),s("wood",a(i/2),l(r*.48),1.1,.6,.04,.38),s("counter",a(i/2),l(r*.48),.3,.22,.42,.05),s("sofa",a(.62),l(r*.42),.8,.8,.04,.42),s("sofa",a(.3),l(r*.42),.18,.8,.04,.78),s("wood",a(i-.3),l(r*.42),.38,Math.min(1.8,r*.5),.04,.45),s("black",a(i-.24),l(r*.42),.06,Math.min(1.4,r*.4),.56,.72)}if(o==="dining"){let d=Math.min(1.8,Math.max(1.2,i*.3)),u=Math.min(.95,r-1.3),f=a(Math.max(d/2+.5,i*.55)),_=l(r/2);s("wood",f,_,d,u,.74,.05);for(let p of[-1,1])for(let m of[-1,1])s("wood",f+p*(d/2-.1),_+m*(u/2-.1),.07,.07,.04,.72);for(let p=-1;p<=1;p++)for(let m of[-1,1])s("cloth",f+p*d*.32,_+m*(u/2+.24),.4,.4,.04,.43),s("wood2",f+p*d*.32,_+m*(u/2+.43),.4,.05,.04,.86);i>4.5&&s("white",a(.45),l(.45),.62,.66,.04,1.4),s("leaf2",f,_,.2,.2,.79,.22)}if(o==="kitchen"&&(s("white",a(i/2),l(r-.34),i-.24,.58,.04,.84),s("counter",a(i/2),l(r-.35),i-.22,.62,.88,.05),s("white",a(i-.36),l(r*.45),.58,r*.55,.04,.84),s("counter",a(i-.37),l(r*.45),.62,r*.55,.88,.05),s("black",a(i*.4),l(r-.34),.6,.42,.93,.04),s("steel",a(i-.37),l(r*.4),.42,.55,.91,.03),r>2.6&&s("silver",a(.42),l(r*.3),.62,.62,.04,1.42)),o==="bath"&&(s("white",a(i*.5),l(r-.42),.38,.55,.04,.4),s("white",a(i*.5),l(r-.2),.42,.18,.04,.78),s("white",a(i-.32),l(r*.45),.4,.5,.7,.14),s("counter",a(i-.32),l(r*.45),.3,.3,.04,.66),s("pane",a(i/2),l(Math.min(r*.3,1)),i-.2,.04,.04,1.4),s("tile",a(i/2),l(Math.min(r*.15,.5)),i-.24,Math.min(r*.28,.9),.04,.03)),o==="foyer"&&(s("wood",a(i-.28),l(r*.45),.3,Math.min(1.1,r*.35),.04,.85),s("rug",a(i*.42),l(r-.6),Math.min(.8,i-.4),.5,.04,.015)),o==="store")for(let d of[.2,.75,1.3])s("wood2",a(i/2),l(r-.3),i-.3,.4,d,.05);o==="pray"&&s("sofa",a(i/2),l(r/2),.7,1.15,.04,.02)}function Jd(s,t){let e=new ln(s);for(let[n,i]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])e.box("crane",n,0,i,.12,t,.12);for(let n=0;n<t;n+=1.6)for(let i of[-.5,.5])e.box("crane",0,n,i,1,.07,.07),e.box("crane",i,n,0,.07,.07,1);return e.box("crane",5.5,t,0,17,.5,.5),e.box("conc",-3,t-.9,0,1.6,1.3,1.1),e.box("crane",0,t,0,1.1,2.6,1.1),e.box("black",10.5,t-7,0,.04,7,.04),e.box("conc",10.5,t-7.6,0,1.1,.6,1.1),e.build()}function Kd(s,t,e,n){let[i,...r]=t.split(";"),[o,a]=i.split(",").map(Number),l=Math.sqrt(e/(o*a)),h=new ln(s);for(let c of r){let[d,u,f,_]=c.split(",").map(Number),p=(d+f/2-o/2)*l,m=(u+_/2-a/2)*l;h.box("part",p,0,m,f*l,n,_*l),h.box("cap",p,n,m,f*l+.01,.04,_*l+.01)}return{g:h.build(),w:o*l,h:a*l}}var Oi=1190,Xn=842,Yi=940,Zi=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),he=s=>Math.round(s*10)/10,qe=s=>{let t=Math.round(s/En*12);return`${Math.floor(t/12)}'-${t%12}"`},xt={ink:"#16211c",wall:"#22302a",thin:"#5d6b64",dim:"#8a3b12",fur:"#7d8a83",glass:"#2b7a9b",green:"#005f2e",grid:"#b0482f"},oi=class{constructor(){this.o=[]}fit(t,e,n,i,r=70,o=70,a=Yi-140,l=Xn-150){let h=Math.min(a/(n-t),l/(i-e));return this.k=h,this.ox=r+(a-h*(n-t))/2-t*h,this.oy=o+(l-h*(i-e))/2-e*h,this}x(t){return he(this.ox+t*this.k)}y(t){return he(this.oy+t*this.k)}raw(t){return this.o.push(t),this}rect(t,e,n,i,r=""){let o=this.x(Math.min(t,n)),a=this.y(Math.min(e,i));return this.raw(`<rect x="${o}" y="${a}" width="${he(Math.abs(n-t)*this.k)}" height="${he(Math.abs(i-e)*this.k)}" ${r}/>`)}line(t,e,n,i,r=`stroke="${xt.thin}"`){return this.raw(`<path d="M${this.x(t)} ${this.y(e)}L${this.x(n)} ${this.y(i)}" ${r}/>`)}circ(t,e,n,i){return this.raw(`<circle cx="${this.x(t)}" cy="${this.y(e)}" r="${n}" ${i}/>`)}text(t,e,n,i=14,r="",o=0,a=0){return this.raw(`<text x="${he(this.x(t)+o)}" y="${he(this.y(e)+a)}" font-size="${i}" ${r}>${Zi(n)}</text>`)}dim(t,e,n,i,r,o=13,a){let l=Math.abs(n-t)<1e-6,h=this.x(t)+(l?r:0),c=this.y(e)+(l?0:r),d=this.x(n)+(l?r:0),u=this.y(i)+(l?0:r),f=Math.hypot(d-h,u-c);if(f<8)return this;let _=`stroke="${xt.dim}" stroke-width=".8"`,p=a||qe(Math.hypot(n-t,i-e)),m=(h+d)/2,x=(c+u)/2,S=f<p.length*o*.5?Math.max(9,f/(p.length*.52)):o;return this.raw(`<path d="M${he(h)} ${he(c)}L${he(d)} ${he(u)}${l?`M${this.x(t)+Math.sign(r)*5} ${c}H${he(h+Math.sign(r)*5)}M${this.x(t)+Math.sign(r)*5} ${u}H${he(h+Math.sign(r)*5)}`:`M${h} ${this.y(e)+Math.sign(r)*5}V${he(c+Math.sign(r)*5)}M${d} ${this.y(e)+Math.sign(r)*5}V${he(c+Math.sign(r)*5)}`}M${he(h-4)} ${he(c+4)}l8 -8M${he(d-4)} ${he(u+4)}l8 -8" ${_} fill="none"/>`),this.raw(`<text x="${he(m)}" y="${he(x-5)}" font-size="${he(S)}" fill="${xt.dim}" paint-order="stroke" stroke="#fff" stroke-width="3" ${l?`transform="rotate(-90 ${he(m)} ${he(x)})"`:""}>${p}</text>`)}end(){return this.o.join("")}},jd=s=>({bed:"#fff",quilt:"#dfe9ee",sofa:"#dbe7e2",cloth:"#efe7d8",rug:"none",white:"#fff",counter:"#e3e7e5",wood:"#efe4d6",wood2:"#f3eadf",steel:"#e8ecec",silver:"#eef0f0",black:"#c9cfcc",leaf2:"#d5e6cd",lamp:"none",pane:"none",tile:"none"})[s]||"#fff";function hh(s,t="bn"){let e=t==="en",n=(M,G)=>e?G:M,i=yr(s),r=n(s.nameBn,s.nameEn||s.nameBn)||n("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),o=n(s.areaBn,s.areaEn||s.areaBn)||"",a=Ui(i),l=Mr(i),h=bl(i,s),c=M=>n(...vr[M.t]),d=i.W/2,u=i.D/2,f='text-anchor="middle" font-weight="600"',_='text-anchor="middle"',p=M=>e?String(M):String(M).replace(/\d/g,G=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF"[G]),m=`fill="${xt.thin}" text-anchor="middle"`,x=M=>(G,et)=>[M.x+G,M.back?M.z+et:M.z-et],S=`stroke="${xt.ink}" stroke-width="1" fill="none"`,R=s.ground==="shop",T=Math.min(4,+s.lifts||(i.floors>5?1:0)),C={},y=(M,G)=>{let et=i.rooms.filter(J=>J.t===M.t);return c(M)+(et.length>1?" "+p(et.indexOf(M)+1):"")};function g(M,G,et={}){let J=x(G),B=(w,b,D,j,Z)=>{let[ot,ht]=J(w,b),[it,nt]=J(w+D,b+j);return M.rect(ot,ht,it,nt,Z)},ut=w=>w.out?.25:.127;if(et.furn){let w=(b,D,j,Z,ot,ht,it)=>{ht>1.2||Z<.06||ot<.06||b==="rug"||B(D-Z/2,j-ot/2,Z,ot,`fill="${jd(b)}" stroke="${xt.fur}" stroke-width=".7"`)};for(let b of i.rooms)Tl(w,b)}for(let w of a)B(w.x+.25,-1.25,w.w-.5,1.25,`fill="#f4f7f5" stroke="${xt.ink}" stroke-width="1"`),B(w.x+.33,-1.17,w.w-.66,1.17,`fill="none" stroke="${xt.thin}" stroke-width=".6"`);let{lines:at,doors:ct}=ps(i,G);for(let w of at){let b=ut(w),D=(Z,ot)=>{ot-Z>.01&&(w.ax==="u"?B(Z,w.at-b/2,ot-Z,b,`fill="${et.light?"#9aa6a0":xt.wall}"`):B(w.at-b/2,Z,b,ot-Z,`fill="${et.light?"#9aa6a0":xt.wall}"`))},j=w.a-(w.ax==="u",0);for(let Z of[...w.holes].sort((ot,ht)=>ot.a-ht.a))if(D(j,Z.a),j=Z.b,Z.k==="win")for(let ot of[-b/2,0,b/2]){let[ht,it]=w.ax==="u"?J(Z.a,w.at+ot):J(w.at+ot,Z.a),[nt,ft]=w.ax==="u"?J(Z.b,w.at+ot):J(w.at+ot,Z.b);M.line(ht,it,nt,ft,`stroke="${xt.glass}" stroke-width="1"`)}D(j,w.b)}for(let w of ct){if(w.k==="open")continue;let b=w.b-w.a,D=w.r,j=w.ax==="u"?D.y+D.h/2:D.x+D.w/2,Z=Math.sign(j-w.at)||1,ot=w.ax==="u"?J(w.a,w.at):J(w.at,w.a),ht=w.ax==="u"?J(w.a,w.at+Z*b):J(w.at+Z*b,w.a),it=w.ax==="u"?J(w.b,w.at):J(w.at,w.b),nt=(ht[0]-ot[0])*(it[1]-ot[1])-(ht[1]-ot[1])*(it[0]-ot[0])>0?1:0;M.raw(`<path d="M${M.x(ot[0])} ${M.y(ot[1])}L${M.x(ht[0])} ${M.y(ht[1])}A${he(b*M.k)} ${he(b*M.k)} 0 0 ${nt} ${M.x(it[0])} ${M.y(it[1])}" fill="none" stroke="${xt.ink}" stroke-width="1"/>`)}if(et.names)for(let w of i.rooms){let[b,D]=J(w.x+w.w/2,w.y+w.h/2),j=w.w*M.k,Z=w.h*M.k,ot=et.names===2?y(w):c(w),ht=Math.max(8.5,Math.min(et.names===2?17:13,j/(ot.length*.52+1),Z/3)),it=`${qe(w.w-.13)} x ${qe(w.h-.13)}`,nt=Z>ht*2.6&&j>34,ft='paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"';j<16||(M.text(b,D,ot,he(ht),`${f} ${ft}`,0,nt?-1:ht*.35),nt&&j>58&&M.text(b,D,it,he(Math.max(8,Math.min(ht*.86,j/9.2))),`${_} fill="${xt.dim}" ${ft}`,0,ht*1.02))}return{P:J,lines:at,doors:ct,q:B}}function v(M,G=1){let et=T,J=i.cz,B=i.st,ut=1.9*et+3.1,at=-ut/2;M.rect(-d,J-B/2,d,J+B/2,'fill="#f6f8f6" stroke="none"');for(let w=0;w<et;w++){let b=at+.95+w*1.9;M.rect(b-.9,J-B/2,b+.9,J+B*.16,`fill="#fff" stroke="${xt.wall}" stroke-width="3"`),M.line(b-.8,J-B/2+.1,b+.8,J+B*.1),M.line(b+.8,J-B/2+.1,b-.8,J+B*.1),M.text(b,J-B*.15,n("\u09B2\u09BF\u09AB\u099F","Lift"),11,`${f} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,4)}let ct=at+1.9*et+.15;M.rect(ct,J-B*.47,ct+2.6,J+B*.37,`fill="#fff" stroke="${xt.wall}" stroke-width="1.5"`);for(let w=1;w<10;w++)M.line(ct+w*.26,J-B*.47,ct+w*.26,J+B*.37);M.line(ct,J-B*.05,ct+2.6,J-B*.05,`stroke="${xt.ink}" stroke-width="2"`),G&&M.text(ct+1.3,J,n("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Stairs"),11,`${f} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,13);for(let w of[-1,1])M.rect(w*d-.125,J-B/2,w*d+.125,J+B/2,`fill="${xt.wall}"`),M.rect(w*d-.13,J-.6,w*d+.13,J+.6,`fill="#fff" stroke="${xt.glass}"`);i.r===1&&M.rect(-d,J-B/2-.125,d,J-B/2+.125,`fill="${xt.wall}"`)}let P=(M,G=.36,et=`fill="${xt.ink}"`)=>{for(let J of l.P)M.rect(J.x-G/2,J.z-G/2,J.x+G/2,J.z+G/2,et)},I={s:180,n:0,e:90,w:270,se:135,sw:225}[s.face],k=(M,G)=>I===void 0?"":`<g transform="translate(${M} ${G}) rotate(${(180-I+360)%360})"><circle r="21" fill="#fff" stroke="${xt.ink}"/><path d="M0 -19L7 11L0 6L-7 11Z" fill="${xt.ink}"/></g><text x="${M}" y="${G+40}" font-size="13" ${_}>${n("\u0989\u09A4\u09CD\u09A4\u09B0","North")} </text>`,V=M=>{let G=M.k*En*10,et=70,J=Xn-34;return`<path d="M${et} ${J}h${he(G)}m0 -5v10M${et} ${J-5}v10M${he(et+G/2)} ${J-3}v6" stroke="${xt.ink}" fill="none"/><text x="${he(et+G+10)}" y="${J+5}" font-size="13">${n("\u09E7\u09E6 \u09AB\u09C1\u099F","10 ft")}</text>`},F=[],H=(M,G,et,J,B=[],ut={})=>{let at=214,ct=0,w=B.filter(Boolean).map(b=>{if(typeof b=="string"){ct&&(at+=12),ct=0;let D=[],j="";for(let ot of b.split(" "))(j+ot).length>30&&(D.push(j.trim()),j=""),j+=ot+" ";D.push(j.trim());let Z=D.map(ot=>`<text x="962" y="${at+=19}" font-size="13.5" fill="#33413a">${Zi(ot)}</text>`).join("");return at+=8,Z}return ct=1,at+=23,`<text x="962" y="${at}" font-size="14">${Zi(b[0])}</text><text x="1166" y="${at}" font-size="14" font-weight="600" text-anchor="end">${Zi(b[1])}</text><path d="M962 ${at+6}H1166" stroke="#d5ddd8"/>`}).join("");F.push({id:M,no:G,title:et,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Oi} ${Xn}" font-family="Anek,sans-serif" fill="${xt.ink}" role="img" aria-label="${Zi(et+", "+r)}"><rect width="${Oi}" height="${Xn}" fill="#fff"/><path d="M14 14H${Oi-14}V${Xn-14}H14ZM${Yi} 14V${Xn-14}" fill="none" stroke="${xt.ink}" stroke-width="1.6"/><g>${J.end()}</g>${ut.noBar?"":V(J)}${ut.north?k(Yi-48,52):""}<rect x="${Yi}" y="14" width="${Oi-Yi-14}" height="74" fill="${xt.green}"/><text x="962" y="46" font-size="20" font-weight="600" fill="#fff">VPD Properties</text><text x="962" y="70" font-size="14" fill="#dcefdf">&amp; Development</text><text x="962" y="118" font-size="${Math.min(23,340/r.length)}" font-weight="600">${Zi(r)}</text><text x="962" y="140" font-size="14.5" fill="#33413a">${Zi(o)}</text><path d="M${Yi} 154H${Oi-14}M${Yi} 206H${Oi-14}M${Yi} ${Xn-118}H${Oi-14}M${Yi} ${Xn-62}H${Oi-14}" stroke="${xt.ink}"/><text x="962" y="187" font-size="${Math.min(20,330/et.length)}" font-weight="600">${Zi(et)}</text>${w}${[n("\u09A7\u09BE\u09B0\u09A3\u09BE \u09A8\u0995\u09B6\u09BE, \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09AF\u09BC\u0964","Concept drawing, not for"),n("\u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u09AE\u09BE\u09AA, \u09B0\u09A1 \u0993 \u09AD\u09BF\u09A4 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8","construction. A licensed engineer"),n("\u09A8\u09BF\u09AC\u09A8\u09CD\u09A7\u09BF\u09A4 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u0993 \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF\u0964","and architect set the final design.")].map((b,D)=>`<text x="962" y="${Xn-97+D*16}" font-size="12.5" fill="#8a3b12">${b}</text>`).join("")}<text x="962" y="${Xn-30}" font-size="15">${n("\u09AA\u09BE\u09A4\u09BE","Sheet")}</text><text x="1166" y="${Xn-28}" font-size="24" font-weight="600" text-anchor="end">${G}</text></svg>`})},X=i.F[0],q=Math.round(i.W*i.D/.092903),N=M=>p(Math.round(M).toLocaleString("en-IN"))+n(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft"),O=M=>(M.w-.13)*(M.h-.13)/.092903,z=i.pw/2,Y=i.pl/2,mt=Math.min(i.road,9);{let M=nt=>nt?Math.min(nt,9):0,G=M(i.rd.f),et=M(i.rd.b),J=M(i.rd.l),B=M(i.rd.r),ut=.6,at=-z-(J?J+ut+1:2),ct=z+(B?B+ut+1:2),w=-Y-(et?et+ut+1:1.5),b=Y+G+ut+1,D=new oi().fit(at-.8,w-.4,ct+.6,b+.4),j=i.bz,Z=`fill="#e9ecea" stroke="${xt.thin}"`,ot='stroke="#fff" stroke-width="2" stroke-dasharray="14 9"',ht=nt=>p(Math.round(nt/En))+n(" \u09AB\u09C1\u099F \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE"," ft road"),it=(nt,ft)=>D.raw(`<text transform="translate(${D.x(nt)+5} ${D.y(-Y*.35)}) rotate(-90)" font-size="15" ${f}>${ft}</text>`);J&&D.rect(-z-ut-J,w,-z-ut,Y+ut,Z),B&&D.rect(z+ut,w,z+ut+B,Y+ut,Z),et&&D.rect(at,-Y-ut-et,ct,-Y-ut,Z),D.rect(at,Y+ut,ct,Y+ut+G,Z),D.line(at,Y+ut+G/2,ct,Y+ut+G/2,ot),et&&(D.line(at,-Y-ut-et/2,ct,-Y-ut-et/2,ot),D.text(0,-Y-ut-et/2,ht(i.rd.b),15,f,0,6)),J&&it(-z-ut-J/2,ht(i.rd.l)),B&&it(z+ut+B/2,ht(i.rd.r)),D.text(0,Y+ut+G/2,s.road?ht(i.rd.f):n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road"),16,f,0,6),D.rect(-z,-Y,z,Y,`fill="#f1f5ec" stroke="${xt.ink}" stroke-width="2.4" stroke-dasharray="16 5 3 5"`),D.rect(-d,j-u,d,j+u,`fill="#d3ded7" stroke="${xt.ink}" stroke-width="2"`);for(let nt of i.F)for(let ft of a){let Mt=nt.back?-1:1;D.rect(nt.x+ft.x+.25,j+nt.z,nt.x+ft.x+ft.w-.25,j+nt.z+Mt*1.25,`fill="#e6eee9" stroke="${xt.ink}" stroke-width="1"`)}D.text(0,j,n(`\u09AD\u09AC\u09A8, \u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${p(i.floors)} \u09A4\u09B2\u09BE`,`Building, ground + ${i.floors}`),17,f,0,-4),D.text(0,j,`${qe(i.W)} x ${qe(i.D)}`,15,`${_} fill="${xt.dim}"`,0,18),D.dim(-z,Y,z,Y,14),D.dim(-z,-Y,-z,Y,J?14:-20),D.dim(-z,j,-d,j,0,12),D.dim(d,j,z,j,0,12),D.dim(0,-Y,0,j-u,0,12),D.dim(0,j+u,0,Y,0,12),H("site","A-1",n("\u099C\u09AE\u09BF\u09B0 \u09A8\u0995\u09B6\u09BE","Site plan"),D,[[n("\u099C\u09AE\u09BF","Land"),p(i.katha)+n(" \u0995\u09BE\u09A0\u09BE"," katha")],[n("\u099C\u09AE\u09BF\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Plot area"),N(i.w*i.l)],_r[s.face]&&[n("\u09AE\u09C1\u0996","Facing"),_r[s.face][e?1:0]],[n("\u09AD\u09AC\u09A8 \u099C\u09AE\u09BF\u09B0","Building covers"),p(i.cover)+"%"],[n("\u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Open space"),p(100-i.cover)+"%"],s.w&&s.l?"":n("\u099C\u09AE\u09BF\u09B0 \u099A\u0993\u09A1\u09BC\u09BE \u0993 \u09B2\u09AE\u09CD\u09AC\u09BE \u0986\u09A8\u09CD\u09A6\u09BE\u099C\u09C7 \u09A7\u09B0\u09BE\u0964","Plot width and depth are assumed."),n("\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u0995\u09A4 \u099B\u09BE\u09A1\u09BC\u09A4\u09C7 \u09B9\u09AC\u09C7 \u09A4\u09BE \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09A8\u09BF\u09AF\u09BC\u09AE\u09C7 \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Setbacks must be checked against RAJUK rules.")],{north:1})}{let M=i.bz,G=new oi().fit(-z-1,-Y-M-.6,z+1,Y-M+1.2),et=-Y-M,J=Y-M,B=Math.min(4.2,i.pw*.36),ut=z-B-.9;G.rect(-z,et,z,J,`fill="#f7faf6" stroke="${xt.wall}" stroke-width="4"`),G.rect(ut,J-.15,ut+B,J+.15,`fill="#fff" stroke="${xt.ink}"`),G.text(ut+B/2,J,n("\u0997\u09C7\u099F","Gate"),14,f,0,20),G.rect(-d,-u,d,u,`fill="#fff" stroke="${xt.thin}" stroke-dasharray="7 5"`),v(G);for(let at of h)G.rect(at.x-1.17,at.z-2.35,at.x+1.17,at.z+2.35,`fill="none" stroke="${xt.thin}" stroke-width=".8"`),G.raw(`<rect x="${G.x(at.x-.88)}" y="${G.y(at.z-2.1)}" width="${he(1.76*G.k)}" height="${he(4.2*G.k)}" rx="${he(.4*G.k)}" fill="#e7eef1" stroke="${xt.thin}"/><rect x="${G.x(at.x-.7)}" y="${G.y(at.z-1)}" width="${he(1.4*G.k)}" height="${he(1.9*G.k)}" rx="4" fill="#fff" stroke="${xt.thin}"/>`);if(R){let at=br(i),ct=(i.W-2.6)/at,w=-d;for(let b=0;b<at;b++)b===Math.floor(at/2)&&(w+=2.6),G.rect(w,u-5,w+ct,u,`fill="#fdf5e6" stroke="${xt.wall}" stroke-width="3"`),G.text(w+ct/2,u-2.5,n("\u09A6\u09CB\u0995\u09BE\u09A8 ","Shop ")+p(b+1),13,f,0,0),G.text(w+ct/2,u-2.5,`${qe(ct)} x ${qe(5)}`,11,`${_} fill="${xt.dim}"`,0,17),w+=ct}G.text(0,R?u-2.5:u-1,n("\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"),14,f,0,5),G.rect(-z+.35,J-2.45,-z+1.85,J-.95,`fill="#fff" stroke="${xt.wall}" stroke-width="3"`),G.text(-z+1.1,J-1.7,n("\u0997\u09BE\u09B0\u09CD\u09A1","Guard"),11,f,0,4),P(G),G.dim(-d,-u,d,-u,-14),G.dim(-d,-u,-d,u,-12),H("ground","A-2",n("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Ground floor plan"),G,[[n("\u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking"),p(h.length)+n("\u099F\u09BF","")],R&&[n("\u09A6\u09CB\u0995\u09BE\u09A8","Shops"),p(br(i))+n("\u099F\u09BF","")],[n("\u09B2\u09BF\u09AB\u099F","Lifts"),p(T)+n("\u099F\u09BF","")],n("\u0995\u09BE\u09B2\u09CB \u099A\u09BE\u09B0\u0995\u09CB\u09A8\u09BE \u09A6\u09BE\u0997\u0997\u09C1\u09B2\u09CB \u0995\u09B2\u09BE\u09AE\u0964","Black squares are columns."),n("\u0997\u09BE\u09A1\u09BC\u09BF \u0998\u09CB\u09B0\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","The architect must check turning space.")],{north:1})}{let M=new oi().fit(-d-1.2,-u-2.6,d+.6,u+2.6);v(M);for(let G of i.F)g(M,G,{names:1});P(M,.34);for(let G of i.F){let et=x(G),J=G.back?-1:1;for(let ct of i.rooms.filter(w=>w.r===0)){let[w,b]=et(ct.x,0);M.dim(w,b,w+ct.w,b,J*(1.25*M.k+13),12)}let B=i.rooms.find(ct=>ct.t==="dining"),[ut,at]=et(B.x+B.w*.8,B.y+B.h*.5);if(G.L||!G.L&&!G.R)for(let ct of[i.rooms[0],B,i.rooms.find(w=>w.t==="kitchen")]);M.raw(`<circle cx="${M.x(ut)}" cy="${M.y(at)}" r="14" fill="${xt.green}"/><text x="${M.x(ut)}" y="${M.y(at)+6}" font-size="17" font-weight="600" fill="#fff" ${_}>${G.u}</text>`)}M.dim(-d,-u,-d,u,-26),M.dim(-d,u,d,u,1.25*M.k+36),H("floor","A-3",n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Typical floor plan"),M,[[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats per floor"),p(i.units)+n("\u099F\u09BF","")],[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),N(i.size)],[n("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Floor area"),N(q)],[n("\u098F\u0995\u0987 \u09B0\u0995\u09AE \u09A4\u09B2\u09BE","Same floors"),p(i.floors)+n("\u099F\u09BF","")],n("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AE\u09BE\u09AA\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF, \u09B2\u09BF\u09AB\u099F \u0993 \u0995\u09B0\u09BF\u09A1\u09B0\u09C7\u09B0 \u09AD\u09BE\u0997 \u09A7\u09B0\u09BE \u0986\u099B\u09C7\u0964","Flat size includes a share of stairs, lift and lobby.")],{north:1})}let At=M=>{let G=new oi().fit(-.9,-i.fd-.5,i.fw+.5,1.9),et={...X,x:0,z:0,back:!1,L:!0},J=g(G,et,M);return{p:G,...J,f:et}};{let{p:M}=At({names:2});for(let G of i.rooms.filter(et=>et.r===0))M.dim(G.x,0,G.x+G.w,0,1.25*M.k+16,13);M.dim(0,0,i.fw,0,1.25*M.k+40,14),M.dim(0,-i.fd,0,0,-26,14);for(let G of a)M.text(G.x+G.w/2,.62,n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),14,f,0,5);H("flat","A-4",n("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE, \u09AE\u09BE\u09AA\u09B8\u09B9","Flat plan with sizes"),M,[...i.rooms.filter(G=>G.t!=="corr").map(G=>[y(G),N(O(G))]),[n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),p(a.length)+n("\u099F\u09BF","")]])}{let{p:M}=At({furn:1,names:0}),G='paint-order="stroke" stroke="#fff" stroke-width="4"';for(let et of i.rooms)et.w*M.k>60&&et.t!=="corr"&&M.text(et.x+et.w/2,-et.y,y(et),14,`${f} ${G}`,0,-10);for(let et of a)M.text(et.x+et.w/2,.62,n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),13,f,0,5);H("furn","A-5",n("\u0986\u09B8\u09AC\u09BE\u09AC\u09C7\u09B0 \u09B8\u09BE\u099C","Furniture layout"),M,[n("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u0998\u09B0\u09C7 \u0996\u09BE\u099F, \u0986\u09B2\u09AE\u09BE\u09B0\u09BF, \u09B8\u09CB\u09AB\u09BE, \u099F\u09C7\u09AC\u09BF\u09B2 \u0993 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0\u09C7\u09B0 \u09A4\u09BE\u0995 \u09AC\u09B8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB, \u09AF\u09C7\u09A8 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09CB\u099D\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","Beds, wardrobes, sofas, tables and kitchen counters are drawn so you can judge the space."),n("\u0986\u09B8\u09AC\u09BE\u09AC \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is not included in the price.")])}{let M=new oi().fit(-d-1.4,-u-1.2,d+.6,u+1.2),G=s.roof||"garden",et=i.cz+i.st/2,J=Math.min(6.4,i.W*.55),B=et+.5,ut=u-.5,at=i.W-1.2,ct=ut-B;M.rect(-d,-u,d,u,`fill="#fff" stroke="${xt.wall}" stroke-width="5"`),M.rect(-J/2,i.cz-i.st/2+.15,J/2,et-.15,`fill="#e3e9e5" stroke="${xt.wall}" stroke-width="3"`),M.text(0,i.cz,n("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF\u0998\u09B0","Stairs"),12,f,0,-6);for(let D of[-1,1])M.circ(D*J*.34,i.cz,he(.6*M.k),`fill="#fff" stroke="${xt.ink}"`);M.text(0,i.cz,n("\u099F\u09CD\u09AF\u09BE\u0982\u0995","Tanks"),11.5,_,0,12);let w=Ds(i,s.roof),b={garden:"#dcebd3",pool:"#cfe8f0",hall:"#f7f1e4",seat:"#f0e2d2",bbq:"#f6e3d6",gym:"#e3e6e8",play:"#fbe6c9",pray:"#e2efe6",wash:"#f3f6f7",solar:"#d7e0ec"};for(let D of w.cells){let j=D.x-D.w/2,Z=D.x+D.w/2,ot=D.z-D.d/2,ht=D.z+D.d/2,it=n(...Ni[D.k]),nt=Math.max(9,Math.min(16,D.w*M.k/(it.length*.5+1))),ft='paint-order="stroke" stroke="#fff" stroke-width="3.5"',Mt=`stroke="${xt.thin}" stroke-width=".7"`;if(M.rect(j,ot,Z,ht,`fill="${b[D.k]}" stroke="${xt.ink}"`),D.k==="pool"){let U=Math.min(D.w-1.2,9.5),rt=Math.min(D.d-1.1,5.2);M.rect(D.x-U/2,D.z-rt/2,D.x+U/2,D.z+rt/2,`fill="#8fc9dc" stroke="${xt.glass}" stroke-width="2.5"`)}if(D.k==="garden")for(let U=j+.45;U<Z-.2;U+=.85)M.circ(U,ht-.3,he(.28*M.k),'fill="#a9cf97" stroke="#6d9a58"');if(D.k==="seat"||D.k==="pray"||D.k==="gym")for(let U=j+.5;U<Z;U+=.5)M.line(U,ot,U,ht,Mt);if(D.k==="solar")for(let U=ot+.3;U<ht-.9;U+=1.7)for(let rt=j+.15;rt<Z-1.5;rt+=1.8)M.rect(rt,U,rt+1.65,U+1.05,`fill="#8ea6c4" ${Mt}`);if(D.k==="wash")for(let U of[-.8,0,.8])Math.abs(U)<D.d/2-.2&&M.line(j+.2,D.z+U,Z-.2,D.z+U,`${Mt} stroke-dasharray="5 3"`);D.k==="hall"&&M.rect(j+.1,ot+.1,Z-.1,ht-.1,`fill="none" stroke="${xt.wall}" stroke-width="4"`),M.text(D.x,D.z,it,he(nt),`${f} ${ft}`,0,0),M.text(D.x,D.z,`${qe(D.w)} x ${qe(D.d)}`,he(Math.max(8.5,nt*.82)),`${_} fill="${xt.dim}" ${ft}`,0,nt*1.05)}w.cells.length||M.text(0,(B+ut)/2,n("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),18,f),M.dim(-d,-u,d,-u,-14),M.dim(-d,-u,-d,u,-14),H("roof","A-6",n("\u099B\u09BE\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE","Roof plan"),M,[[n("\u099B\u09BE\u09A6\u09C7\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Roof area"),N(q)],...w.cells.map(D=>[n(...Ni[D.k]),N(D.w*D.d/.092903)]),n("\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u0993 \u09AC\u09C3\u09B7\u09CD\u099F\u09BF\u09B0 \u09AA\u09BE\u09A8\u09BF\u09B0 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B0\u09BE\u0996\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Leave room for solar panels and rainwater pipes.")],{north:1})}let yt=Xe(i,i.floors+1),lt=yt+4,[,_t,wt]=Ls.col[s.col]||Ls.col.white,Ut=(M,G)=>{let et=[[0,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...Array.from({length:i.floors},(J,B)=>[Xe(i,B+1),p(B+2)+n(" \u09A4\u09B2\u09BE","")]),[yt,n("\u099B\u09BE\u09A6","Roof")]];for(let[J,B]of et)M.raw(`<path d="M${M.x(G)} ${M.y(-J)}h-34" stroke="${xt.dim}" stroke-width=".8"/><path d="M${M.x(G)-34} ${M.y(-J)}l-5 -8h10z" fill="${xt.dim}"/>`),M.text(G,-J,(e&&B.match(/^\d+$/)?"L"+B:B)+"  +"+qe(J),12,`text-anchor="end" fill="${xt.dim}"`,-44,1)},bt=(M,G,et)=>{M.rect(G-et/2,-yt-2.7,G+et/2,-yt,`fill="${_t}" stroke="${xt.ink}"`);for(let J of[-1,1])M.rect(G+J*et*.25-.7,-yt-4.1,G+J*et*.25+.7,-yt-2.7,`fill="#5c6663" stroke="${xt.ink}"`)},zt=(M,G)=>M.raw(`<circle cx="${M.x(G)}" cy="${M.y(-1.58)}" r="${he(.12*M.k)}" fill="${xt.thin}"/><path d="M${M.x(G)} ${M.y(-1.42)}V${M.y(-.75)}L${M.x(G-.16)} ${M.y(0)}M${M.x(G)} ${M.y(-.75)}L${M.x(G+.16)} ${M.y(0)}M${M.x(G-.25)} ${M.y(-1.05)}L${M.x(G)} ${M.y(-1.32)}L${M.x(G+.25)} ${M.y(-1.05)}" stroke="${xt.thin}" stroke-width="1.6" fill="none"/>`),ge=(M,G,et,J,B)=>{M.rect(G,-et-B,G+J,-et,`fill="#bcd6df" stroke="${xt.ink}" stroke-width=".9"`);let ut=Math.max(1,Math.round(J/.95));for(let at=1;at<ut;at++)M.line(G+J*at/ut,-et-B,G+J*at/ut,-et,`stroke="${xt.ink}" stroke-width=".7"`)};{let M=new oi().fit(-d-3.4,-lt-1,d+2.4,1.2);M.rect(-d-2,0,d+2.2,.25,`fill="${xt.thin}"`),M.rect(-d,-yt,d,-i.gh,`fill="${_t}" stroke="${xt.ink}" stroke-width="1.6"`);let G=Ns(i).front;for(let et=1;et<=i.floors;et++){let J=Xe(i,et);for(let B of i.F.filter(ut=>!ut.back)){for(let ut of G)ge(M,B.x+ut.a,J+ut.lo,ut.b-ut.a,ut.hi-ut.lo);for(let ut of a)if(M.rect(B.x+ut.x+.25,-J-1.02,B.x+ut.x+ut.w-.25,-J-.04,s.rail==="wall"?`fill="${_t}" stroke="${xt.ink}"`:`fill="#dfeef2" fill-opacity=".75" stroke="${xt.ink}" stroke-width=".8"`),s.rail==="steel")for(let at=.4;at<ut.w-.3;at+=.2)M.line(B.x+ut.x+at,-J-1,B.x+ut.x+at,-J-.04)}M.rect(-d-.1,-J-.02,d+.1,-J+.2,`fill="#f3efe6" stroke="${xt.ink}" stroke-width=".8"`)}for(let et of l.P.filter(J=>J.z>u-.5))M.rect(et.x-.18,-i.gh,et.x+.18,0,`fill="#c9ceca" stroke="${xt.ink}"`);if(R){let et=br(i),J=(i.W-2.6)/et,B=-d;for(let ut=0;ut<et;ut++)ut===Math.floor(et/2)&&(B+=2.6),M.rect(B+.15,-2.75,B+J-.15,0,`fill="#fdf0d6" stroke="${xt.ink}"`),M.rect(B+.1,-3.3,B+J-.1,-2.75,`fill="${xt.green}" stroke="${xt.ink}"`),B+=J}else M.rect(-1.6,-2.6,1.6,0,`fill="#eadfd2" stroke="${xt.ink}"`);M.rect(-d,-yt-1,d,-yt,`fill="${_t}" stroke="${xt.ink}" stroke-width="1.4"`),bt(M,0,Math.min(6.4,i.W*.55)),M.text(0,-i.gh-.1,r,Math.min(17,5.5*M.k/r.length*1.6),`${f} fill="${xt.green}" paint-order="stroke" stroke="#fff" stroke-width="4"`,0,6),zt(M,d+1.2),zt(M,-d-.9),Ut(M,-d-.3),M.dim(-d,.25,d,.25,14),M.dim(d,-yt,d,0,30,14),H("front","A-7",n("\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Front elevation"),M,[[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),qe(yt)],[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE","Each floor"),qe(i.fh)],[n("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),qe(i.gh)],[n("\u09B0\u0982","Colour"),n(Ls.col[s.col||"white"][0],{white:"White",brick:"Brick red",wood:"Wood brown",grey:"Grey",green:"Green"}[s.col||"white"]||"")],n("\u09AE\u09BE\u09AA \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B8\u09AE\u09BE\u09A8 \u0989\u099A\u09CD\u099A\u09A4\u09BE \u09A5\u09C7\u0995\u09C7 \u09A7\u09B0\u09BE\u0964","Heights are measured from road level.")])}let Vt=[];for(let M of i.F.filter(G=>G.L))for(let G of Ns(i).L)Vt.push([M.back?M.z+G.a:M.z-G.b,G.b-G.a,G.lo,G.hi-G.lo]);{let M=new oi().fit(-u-4,-lt-1,u+3,1.2);M.rect(-u-2.4,0,u+2.4,.25,`fill="${xt.thin}"`),M.rect(-u,-yt,u,-i.gh,`fill="${_t}" stroke="${xt.ink}" stroke-width="1.6"`),M.rect(i.cz-i.st/2,-yt,i.cz+i.st/2,-i.gh,`fill="${s.col&&s.col!=="white"?wt:"#8d9390"}" stroke="${xt.ink}"`);for(let G=1;G<=i.floors;G++){let et=Xe(i,G);for(let[J,B,ut,at]of Vt)ge(M,J,et+ut,B,at);ge(M,i.cz-.6,et+.5,1.2,1.9),M.rect(u,-et-1.02,u+1.25,-et+.16,`fill="#dfeef2" stroke="${xt.ink}" stroke-width=".8"`),i.r===2&&M.rect(-u-1.25,-et-1.02,-u,-et+.16,`fill="#dfeef2" stroke="${xt.ink}" stroke-width=".8"`),M.rect(-u-.1,-et-.02,u+.1,-et+.2,`fill="#f3efe6" stroke="${xt.ink}" stroke-width=".8"`)}for(let G of[...new Set(l.P.filter(et=>et.x<-d+.5).map(et=>et.z))])M.rect(G-.18,-i.gh,G+.18,0,`fill="#c9ceca" stroke="${xt.ink}"`);M.rect(-u,-yt-1,u,-yt,`fill="${_t}" stroke="${xt.ink}" stroke-width="1.4"`),bt(M,i.cz,i.st),zt(M,u+1.8),Ut(M,-u-1.5),M.dim(-u,.25,u,.25,14),M.text(u,0,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995","Road side"),13,f,30,36),H("side","A-8",n("\u09AA\u09BE\u09B6\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Side elevation"),M,[[n("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09B2\u09AE\u09CD\u09AC\u09BE","Building depth"),qe(i.D)],[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),qe(yt)],n("\u0997\u09BE\u09A2\u09BC \u0985\u0982\u09B6\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF \u0993 \u09B2\u09BF\u09AB\u099F\u0964","The darker strip holds the stairs and lift.")])}{let M=s.base==="1"?3.3:1.1,G=new oi().fit(-u-4,-lt-.6,u+5.6,9.5);G.rect(-u-3,0,u+5.4,9.2,'fill="#efe4d2"'),G.rect(-u-3,4.5,u+5.4,9.2,'fill="#e6d3b3"'),G.text(u+3.2,2.4,n("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay"),13,_),G.text(u+3.2,7,n("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF","Dense sand"),13,_),G.line(-u-3,0,u+5.4,0,`stroke="${xt.ink}" stroke-width="2"`);let et=[...new Set(l.P.filter(J=>J.x<-d+.5).map(J=>J.z))];for(let J of et){G.rect(J-.85,M,J+.85,M+.7,`fill="#a3a9a5" stroke="${xt.ink}"`);for(let B of[-.42,.42])G.rect(J+B-.25,M+.7,J+B+.25,9,`fill="#c4c9c6" stroke="${xt.ink}" stroke-width=".8"`);G.rect(J-.18,0,J+.18,M,`fill="#a3a9a5" stroke="${xt.ink}"`),G.rect(J-.15,-yt,J+.15,0,`fill="#d8dcd9" stroke="${xt.thin}" stroke-width=".7"`)}G.rect(-u,.1,u,.55,`fill="#a3a9a5" stroke="${xt.ink}"`),s.base==="1"&&G.rect(-u,.55,u,M,`fill="#fff" stroke="${xt.wall}" stroke-width="4"`);for(let J=1;J<=i.floors+1;J++){let B=Xe(i,J);if(G.rect(-u,-B,u,-B+.16,`fill="${xt.wall}"`),J<=i.floors){G.rect(u,-B,u+1.25,-B+.16,`fill="${xt.wall}"`),G.line(u+1.22,-B-1,u+1.22,-B,`stroke="${xt.ink}" stroke-width="1.6"`),i.r===2&&(G.rect(-u-1.25,-B,-u,-B+.16,`fill="${xt.wall}"`),G.line(-u-1.22,-B-1,-u-1.22,-B,`stroke="${xt.ink}" stroke-width="1.6"`));for(let ut of i.F.filter((at,ct,w)=>w.findIndex(b=>b.back===at.back)===ct))for(let at of[0,...new Set(i.rooms.filter(ct=>ct.x<.1).map(ct=>ct.y+ct.h))]){let ct=ut.back?ut.z+at:ut.z-at;G.rect(ct-.07,-B-i.fh+.16,ct+.07,-B,`fill="#fff" stroke="${xt.ink}" stroke-width=".8"`)}}}for(let J=0;J<=i.floors;J++){let B=Xe(i,J),ut=J?i.fh:i.gh,at=i.cz-i.st*.42,ct=i.st*.84,w=`M${G.x(at)} ${G.y(-B)}`;for(let b=1;b<=8;b++)w+=`V${G.y(-B-ut/2*b/8)}H${G.x(at+ct*b/8)}`;for(let b=1;b<=8;b++)w+=`V${G.y(-B-ut/2-ut/2*b/8)}H${G.x(at+ct-ct*b/8)}`;G.raw(`<path d="${w}" fill="none" stroke="${xt.ink}" stroke-width="1"/>`)}G.rect(-u,-yt-1,-u+.16,-yt,`fill="${xt.wall}"`),G.rect(u-.16,-yt-1,u,-yt,`fill="${xt.wall}"`),G.rect(i.cz-i.st/2,-yt-2.7,i.cz+i.st/2,-yt,`fill="none" stroke="${xt.wall}" stroke-width="3"`),Ut(G,-u-1.5),zt(G,u-1.4),G.dim(u,-yt,u,0,1.25*G.k+22),H("section","A-9",n("\u0995\u09BE\u099F\u09BE \u09A6\u09C3\u09B6\u09CD\u09AF","Section"),G,[[n("\u09A4\u09B2\u09BE\u09B0 \u0989\u099A\u09CD\u099A\u09A4\u09BE","Floor height"),qe(i.fh)],[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),qe(yt)],s.base==="1"&&[n("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),n("\u0986\u099B\u09C7","Yes")],n("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09A0\u09BF\u0995 \u09B9\u09AC\u09C7\u0964","Pile depth is set after the soil test.")])}let oe=M=>{l.X.filter((G,et,J)=>!et||G-J[et-1]>.7).forEach((G,et)=>{M.line(G,-u-.8,G,u+.8,`stroke="${xt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),M.raw(`<circle cx="${M.x(G)}" cy="${M.y(-u-.8)-15}" r="14" fill="#fff" stroke="${xt.grid}"/>`),M.text(G,-u-.8,String(et+1),14,f,0,-10)}),l.Z.filter((G,et,J)=>!et||G-J[et-1]>.7).forEach((G,et,J)=>{M.line(-d-.8,G,d+.8,G,`stroke="${xt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),M.raw(`<circle cx="${M.x(-d-.8)-15}" cy="${M.y(G)}" r="14" fill="#fff" stroke="${xt.grid}"/>`),M.text(-d-.8,G,String.fromCharCode(65+et),14,f,-15,5),et&&M.dim(d+.8,J[et-1],d+.8,G,18,12)})},ue=()=>new oi().fit(-d-2,-u-2,d+2.2,u+1.2),te=(M,G,et)=>{for(let[J,B]of[["x","z"],["z","x"]])for(let ut of l[J==="x"?"X":"Z"]){let at=l.P.filter(ct=>ct[J]===ut).map(ct=>ct[B]).sort((ct,w)=>ct-w);for(let ct=1;ct<at.length;ct++)at[ct]-at[ct-1]<9.5&&(J==="x"?M.rect(ut-G/2,at[ct-1],ut+G/2,at[ct],et):M.rect(at[ct-1],ut-G/2,at[ct],ut+G/2,et))}};{let M=ue();M.rect(-d,-u,d,u,`fill="#fafbfa" stroke="${xt.thin}"`);for(let G of i.F)g(M,G,{light:1});te(M,.26,`fill="#cfe0d6" fill-opacity=".85" stroke="${xt.green}" stroke-width=".8"`),P(M,.42),oe(M),H("cols","S-1",n("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE","Columns and beams"),M,[[n("\u0995\u09B2\u09BE\u09AE","Columns"),p(l.P.length)+n("\u099F\u09BF","")],n("\u0995\u09B2\u09BE\u09AE\u0997\u09C1\u09B2\u09CB \u0998\u09B0\u09C7\u09B0 \u0995\u09CB\u09A8\u09BE\u09AF\u09BC \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0, \u0998\u09B0\u09C7\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u0995\u09CB\u09A8\u09CB\u099F\u09BF \u09A8\u09C7\u0987\u0964","Columns sit inside wall corners, none stands in the middle of a room."),n("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE\u09C7\u09B0 \u09AE\u09BE\u09AA \u098F\u09AC\u0982 \u09B0\u09A1\u09C7\u09B0 \u09B9\u09BF\u09B8\u09BE\u09AC \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8, \u098F\u0996\u09BE\u09A8\u09C7 \u09B6\u09C1\u09A7\u09C1 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE\u09A8\u0964","Only positions are shown. The engineer sets column, beam and steel sizes.")])}{let M=ue();M.rect(-d,-u,d,u,`fill="#f7f1e6" stroke="${xt.thin}"`),te(M,.3,`fill="#d9dedb" stroke="${xt.ink}" stroke-width=".8"`);for(let G of l.P){M.rect(G.x-.85,G.z-.55,G.x+.85,G.z+.55,`fill="#eef1ef" stroke="${xt.ink}" stroke-width="1.4"`);for(let et of[-.42,.42])M.circ(G.x+et,G.z,he(.27*M.k),`fill="#fff" stroke="${xt.ink}" stroke-dasharray="4 2"`)}P(M,.36),oe(M),H("found","S-2",n("\u09AD\u09BF\u09A4 \u0993 \u09AA\u09BE\u0987\u09B2","Foundation and piles"),M,[[n("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps"),p(l.P.length)+n("\u099F\u09BF","")],[n("\u09AA\u09BE\u0987\u09B2","Piles"),p(l.P.length*2)+n("\u099F\u09BF (\u09A7\u09BE\u09B0\u09A3\u09BE)"," (idea)")],n("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u09B8\u0982\u0996\u09CD\u09AF\u09BE, \u09AC\u09CD\u09AF\u09BE\u09B8 \u0993 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets pile number, diameter and depth after the soil test.")])}let Fe=(M,G)=>G.map(([et,J],B)=>{let ut=500+B*30;return`<g transform="translate(975 ${ut-5})">${et}</g><text x="998" y="${ut}" font-size="13.5">${J}</text>`}).join(""),ve='<circle r="7" fill="#fff" stroke="#b26a00" stroke-width="1.5"/><path d="M-5 -5L5 5M5 -5L-5 5" stroke="#b26a00"/>',ze='<circle r="3" fill="#2b5878"/><path d="M0 0L12 -5M0 0L-2 13M0 0L-10 -8" stroke="#2b5878" stroke-width="2.4" stroke-linecap="round"/>',ne='<path d="M-7 0A7 7 0 0 1 7 0Z" fill="#fff" stroke="#8a1f1f" stroke-width="1.5"/><path d="M0 -7V-11" stroke="#8a1f1f" stroke-width="1.5"/>',De='<circle r="4.5" fill="#005f2e"/><path d="M3 -3L10 -10" stroke="#005f2e" stroke-width="1.8"/>',Ie='<rect x="-11" y="-5" width="22" height="10" fill="#dceaf2" stroke="#2b5878"/>',Be='<rect x="-7" y="-7" width="14" height="14" fill="#fff" stroke="#5d6b64"/><path d="M-5 0H5M0 -5V5" stroke="#5d6b64"/>',Se=(M,G,et,J,B=0,ut=0)=>M.raw(`<g transform="translate(${he(M.x(G)+B)} ${he(M.y(et)+ut)})">${J}</g>`);{let{p:M,doors:G}=At({light:1}),et={l:0,f:0,s:0,a:0};for(let B of i.rooms){let ut=B.x+B.w/2,at=-(B.y+B.h/2);if(/bed|master|living|dining/.test(B.t)){Se(M,ut,at,ze),et.f++;for(let w of[-.28,.28])Se(M,ut+B.w*w,at,ve),et.l++;for(let w of[.12,.88])Se(M,B.x+B.w*w,-(B.y+(B.r===0?.32:B.h-.32)),ne),et.s++;/bed|master/.test(B.t)&&(Se(M,B.x+B.w-.75,-(B.y+(B.r?B.h-.45:.5)),Ie,0,B.r?14:-8),et.a++),M.text(ut,at,y(B),13,`${m}`,0,B.h*M.k*.28)}else if(Se(M,ut,at,ve),et.l++,/bath|kitchen/.test(B.t)&&Se(M,B.x+.3,-(B.y+B.h-.3),Be),B.t==="kitchen")for(let w of[.4,.8])Se(M,B.x+B.w*w,-(B.y+B.h-.7),ne),et.s++}for(let B of G)if(B.k!=="open"){let ut=B.r,at=B.ax==="u"?Math.sign(ut.y+ut.h/2-B.at):Math.sign(ut.x+ut.w/2-B.at);B.ax==="u"?Se(M,B.b+.22,-(B.at+at*.22),De):Se(M,B.at+at*.22,-(B.b+.22),De)}let J=i.rooms.find(B=>B.t==="foyer");J&&Se(M,J.x+J.w-.2,-(J.y+J.h*.5),'<rect x="-7" y="-11" width="14" height="22" fill="#8a1f1f"/>'),M.raw(Fe(M,[[ve,n("\u09AC\u09BE\u09A4\u09BF","Light")],[ze,n("\u09AA\u09BE\u0996\u09BE","Fan")],[ne,n("\u09B8\u0995\u09C7\u099F","Socket")],[De,n("\u09B8\u09C1\u0987\u099A","Switch")],[Ie,n("\u098F\u09B8\u09BF","AC")],[Be,n("\u098F\u0997\u099C\u09B8\u09CD\u099F \u09AA\u09BE\u0996\u09BE","Exhaust fan")],['<rect x="-6" y="-9" width="12" height="18" fill="#8a1f1f"/>',n("\u09A1\u09BF\u09AC\u09BF \u09AC\u0995\u09CD\u09B8","Board")]])),H("elec","E-1",n("\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09A4\u09C7\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","Electrical points"),M,[[n("\u09AC\u09BE\u09A4\u09BF","Lights"),p(et.l)],[n("\u09AA\u09BE\u0996\u09BE","Fans"),p(et.f)],[n("\u09B8\u0995\u09C7\u099F","Sockets"),p(et.s)],[n("\u098F\u09B8\u09BF\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","AC points"),p(et.a)],n("\u09B2\u09CB\u09A1 \u0993 \u09A4\u09BE\u09B0\u09C7\u09B0 \u09AE\u09BE\u09AA \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","An electrical engineer sets loads and cables.")])}{let{p:M}=At({light:1}),G=i.rooms.filter(at=>/bath|kitchen/.test(at.t)),et='stroke="#1f78a4" stroke-width="2.6" fill="none"',J='stroke="#7a4a21" stroke-width="3" fill="none" stroke-dasharray="9 5"';for(let at of G)Tl((ct,w,b,D,j,Z)=>{Z<1.2&&D>.06&&j>.06&&ct!=="tile"&&M.rect(w-D/2,-b-j/2,w+D/2,-b+j/2,`fill="${jd(ct)}" stroke="${xt.thin}" stroke-width=".8"`)},at);let B=i.fw*.5,ut=-i.fd;M.rect(B-.35,ut-.3,B+.35,ut+.12,`fill="#cfe4ef" stroke="${xt.ink}"`),M.text(B,ut,n("\u0989\u09AA\u09B0\u09C7-\u09A8\u09BF\u099A\u09C7 \u09AA\u09BE\u0987\u09AA","Riser"),12,f,0,-14);for(let at of G){let ct=at.x+at.w/2,w=-(at.y+at.h-.22);M.raw(`<path d="M${M.x(B)} ${M.y(ut+.2)}H${M.x(ct)}V${M.y(w)}" ${et}/>`),M.raw(`<path d="M${M.x(ct)+7} ${M.y(w)+6}V${M.y(ut+.34)}H${M.x(B)}" ${J}/>`),M.circ(ct,w,4.5,'fill="#1f78a4"'),M.text(ct,-(at.y+.3),y(at),13,`${f} paint-order="stroke" stroke="#fff" stroke-width="4"`,0,-2)}M.raw(Fe(M,[['<path d="M-10 0H12" stroke="#1f78a4" stroke-width="3"/>',n("\u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Water supply")],['<path d="M-10 0H12" stroke="#7a4a21" stroke-width="3" stroke-dasharray="7 4"/>',n("\u09AE\u09AF\u09BC\u09B2\u09BE \u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Waste line")],['<circle r="4.5" fill="#1f78a4"/>',n("\u09B8\u0982\u09AF\u09CB\u0997","Connection")]])),H("water","P-1",n("\u09AA\u09BE\u09A8\u09BF \u0993 \u09AA\u09AF\u09BC\u09CB\u09A8\u09BF\u09B7\u09CD\u0995\u09BE\u09B6\u09A8","Water and drainage"),M,[[n("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),p(G.length-1)+n("\u099F\u09BF","")],n("\u09B2\u09BE\u0987\u09A8\u09C7\u09B0 \u09AA\u09A5 \u09A7\u09BE\u09B0\u09A3\u09BE \u09AE\u09BE\u09A4\u09CD\u09B0\u0964 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u09AE\u09BE\u09AA, \u09A2\u09BE\u09B2 \u0993 \u09B8\u09C7\u09AA\u099F\u09BF\u0995 \u099F\u09CD\u09AF\u09BE\u0982\u0995 \u09AA\u09CD\u09B2\u09BE\u09AE\u09CD\u09AC\u09BF\u0982 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","Routes are only an idea. A plumbing engineer sets pipe sizes, slopes and the septic tank.")])}{let M=new oi().fit(0,0,100,100),G=ps(i,X).doors,et=Ns(i),J=[...et.front,...X.L?et.L:[],...X.R?et.R:[]],B=(w,b,D,j,Z,ot)=>{let ht=`<text x="${w}" y="${b}" font-size="18" font-weight="600">${j}</text>`;b+=14;let it=D/Z.length,nt=(ft,Mt,U)=>ft.map((rt,dt)=>`<text x="${he(dt?w+it*dt+it-8:w+8)}" y="${Mt}" font-size="14.5" ${dt?'text-anchor="end"':""} ${U?'font-weight="600"':""}>${Zi(rt)}</text>`).join("");ht+=`<rect x="${w}" y="${b}" width="${D}" height="28" fill="#e3ece6"/>`+nt(Z,b+19,1),ot.forEach((ft,Mt)=>{let U=b+28+Mt*27;ht+=`<path d="M${w} ${U+27}h${D}" stroke="#d5ddd8"/>`+nt(ft,U+18)}),M.raw(ht)},ut=(w,b)=>Object.values(w.reduce((D,j)=>{let Z=b(j);return(D[Z.join()]||=[...Z,0])[Z.length]++,D},{})),at=n("\u099F\u09BF","");B(50,60,420,n("\u098F\u0995\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u0998\u09B0","Rooms in one flat"),[n("\u0998\u09B0","Room"),n("\u09AE\u09BE\u09AA","Size"),n("\u0986\u09AF\u09BC\u09A4\u09A8","Area")],i.rooms.map(w=>[y(w),`${qe(w.w-.13)} x ${qe(w.h-.13)}`,N(O(w))])),B(500,60,410,n("\u09A6\u09B0\u099C\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Doors in one flat"),[n("\u09A7\u09B0\u09A8","Type"),n("\u09AE\u09BE\u09AA","Size"),n("\u0995\u09AF\u09BC\u099F\u09BF","Count")],ut(G.filter(w=>w.k!=="open"),w=>[w.k==="main"?n("\u09AE\u09C2\u09B2 \u09A6\u09B0\u099C\u09BE","Main door"):w.r.t==="bath"?n("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathroom"):n("\u0998\u09B0","Room"),`${qe(w.b-w.a)} x 7'-0"`]).map(w=>[w[0],w[1],p(w[2])+at])),B(500,250,410,n("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Windows in one flat"),[n("\u09A7\u09B0\u09A8","Type"),n("\u09AE\u09BE\u09AA","Size"),n("\u0995\u09AF\u09BC\u099F\u09BF","Count")],ut(J,w=>[w.bal?n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE\u09B0 \u09A6\u09B0\u099C\u09BE","Balcony door"):n("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Window"),`${qe(w.b-w.a)} x ${qe(w.hi-w.lo)}`]).slice(0,8).map(w=>[w[0],w[1],p(w[2])+at]));let ct=q*(i.floors+1);B(500,545,410,n("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Whole building"),[n("\u09AC\u09BF\u09B7\u09AF\u09BC","Item"),n("\u09AA\u09B0\u09BF\u09AE\u09BE\u09A3","Amount")],[[n("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Total flats"),p(i.floors*i.units)+at],[n("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u099B\u09BE\u09A6","One floor slab"),N(q)],[n("\u09B8\u09AC \u09A4\u09B2\u09BE \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7","All floors"),N(ct)],[n("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4","Floor to land ratio"),p((ct/(i.w*i.l)).toFixed(2))],[n("\u099C\u09AE\u09BF\u09B0 \u0989\u09AA\u09B0 \u09AD\u09AC\u09A8","Land covered"),p(i.cover)+"%"]]),H("list","A-10",n("\u09AE\u09BE\u09AA \u0993 \u09B8\u0982\u0996\u09CD\u09AF\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE","Schedules"),M,[n("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4 (FAR) \u098F\u09AC\u0982 \u099C\u09AE\u09BF \u09A2\u09BE\u0995\u09BE\u09B0 \u09B9\u09BE\u09B0 \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09B8\u09C0\u09AE\u09BE\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE, \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09AC\u09C7\u09A8\u0964","The architect must check the floor area ratio and land coverage against RAJUK limits.")],{noBar:1})}let Ve=["site","ground","floor","flat","furn","front","side","section","roof","cols","found","elec","water","list"];return F.sort((M,G)=>Ve.indexOf(M.id)-Ve.indexOf(G.id))}function tf(s,t,e){let n="http://www.w3.org/2000/svg",i=(l,h)=>{let c=document.createElementNS(n,l);for(let d in h)c.setAttribute(d,h[d]);return c},r=i("svg",{viewBox:`-.35 ${t.back?-1.5:-.35} ${s.fw+.7} ${s.fd+1.85}`}),o=i("g",t.back?{}:{transform:`translate(0 ${s.fd}) scale(1 -1)`});r.append(o),s.rooms.forEach((l,h)=>{let c=i("rect",{x:l.x,y:l.y,width:l.w,height:l.h,fill:"#f4f7f5",class:"r"});c.addEventListener("click",()=>e(h)),o.append(c)}),Ui(s).forEach((l,h)=>{let c=i("rect",{x:l.x+.25,y:-1.25,width:l.w-.5,height:1.25,fill:"#cfe3d6",class:"r"});c.addEventListener("click",()=>e("b"+h)),o.append(c)});for(let l of ps(s,t).lines){let h=l.a,c=(d,u,f)=>u-d>.02&&o.append(i("path",{d:l.ax==="u"?`M${d} ${l.at}H${u}`:`M${l.at} ${d}V${u}`,stroke:f?"#7fb3c8":"#22302a","stroke-width":l.out?.22:.15}));for(let d of[...l.holes].sort((u,f)=>u.a-f.a))c(h,d.a),d.k==="win"&&c(d.a,d.b,1),h=d.b;c(h,l.b)}let a=i("g",{});return a.append(i("path",{d:"M0 0L-1.1 -2.1A2.4 2.4 0 0 1 1.1 -2.1Z",fill:"#e79f38","fill-opacity":.45}),i("circle",{r:.36,fill:"#c2410c",stroke:"#fff","stroke-width":.12})),r.append(a),{svg:r,set:(l,h,c)=>a.setAttribute("transform",`translate(${l.toFixed(2)} ${(t.back?h:s.fd-h).toFixed(2)}) rotate(${c.toFixed(1)})`)}}var Qd,h_=async s=>{let t=new Uint8Array(await(await fetch(s)).arrayBuffer()),e="";for(let n=0;n<t.length;n+=8192)e+=String.fromCharCode(...t.subarray(n,n+8192));return btoa(e)};async function Al(s,t=2380){Qd||=h_("/f/anek.woff2").then(a=>`<style>@font-face{font-family:Anek;src:url(data:font/woff2;base64,${a});font-weight:100 800}</style>`).catch(()=>"");let e=s.replace("viewBox",`width="${t}" height="${Math.round(t*Xn/Oi)}" viewBox`).replace(/(<svg[^>]*>)/,"$1"+await Qd),n=URL.createObjectURL(new Blob([e],{type:"image/svg+xml"})),i=new Image;i.src=n,await i.decode(),await new Promise(a=>setTimeout(a,120));let r=document.createElement("canvas");r.width=t,r.height=Math.round(t*Xn/Oi);let o=r.getContext("2d");return o.fillStyle="#fff",o.fillRect(0,0,r.width,r.height),o.drawImage(i,0,0),URL.revokeObjectURL(n),r}async function uh(s){let t=new TextEncoder,e=[],n=[],i=0,r=c=>{let d=typeof c=="string"?t.encode(c):c;e.push(d),i+=d.length},o=(c,d)=>{n[c]=i,r(`${c} 0 obj
${d}
endobj
`)};r(`%PDF-1.4
`);let a=s.map((c,d)=>3+d*3);o(1,"<</Type/Catalog/Pages 2 0 R>>"),o(2,`<</Type/Pages/Count ${s.length}/Kids[${a.map(c=>c+" 0 R").join(" ")}]>>`);for(let c=0;c<s.length;c++){let d=await Al(s[c].svg,2e3),u=new Uint8Array(await(await new Promise(p=>d.toBlob(p,"image/jpeg",.9))).arrayBuffer()),f=a[c],_="q 1190.55 0 0 841.89 0 0 cm /I Do Q";o(f,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 1190.55 841.89]/Resources<</XObject<</I ${f+1} 0 R>>>>/Contents ${f+2} 0 R>>`),n[f+1]=i,r(`${f+1} 0 obj
<</Type/XObject/Subtype/Image/Width ${d.width}/Height ${d.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${u.length}>>
stream
`),r(u),r(`
endstream
endobj
`),o(f+2,`<</Length ${_.length}>>
stream
${_}
endstream`)}let l=i,h=3+s.length*3;return r(`xref
0 ${h}
0000000000 65535 f 
`+Array.from({length:h-1},(c,d)=>String(n[d+1]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer<</Size ${h}/Root 1 0 R>>
startxref
${l}
%%EOF`),new Blob(e,{type:"application/pdf"})}var dh=`.t3w{--k:#0f2530;position:relative;display:grid;grid-template-columns:minmax(330px,390px) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto auto;min-height:max(600px,min(84svh,820px));background:#0f2530;color:#fff;font:400 18px/1.5 Anek,sans-serif;text-align:left}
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
`;function ef(s,t=.5){let n=300/Math.max(s.naturalWidth||s.width,s.naturalHeight||s.height),i=Math.round((s.naturalWidth||s.width)*n),r=Math.round((s.naturalHeight||s.height)*n),o=document.createElement("canvas");o.width=i,o.height=r;let a=o.getContext("2d",{willReadFrequently:!0});a.fillStyle="#fff",a.fillRect(0,0,i,r),a.imageSmoothingQuality="high",a.drawImage(s,0,0,i,r);let l=a.getImageData(0,0,i,r).data,h=new Uint8Array(i*r),c=new Float64Array(256);for(let N=0;N<h.length;N++)h[N]=l[N*4]*.3+l[N*4+1]*.59+l[N*4+2]*.11,c[h[N]]++;let d=0;for(let N=0;N<256;N++)d+=N*c[N];let u=0,f=0,_=-1,p=128;for(let N=0;N<256;N++){if(f+=c[N],!f)continue;let O=h.length-f;if(!O)break;u+=N*c[N];let z=f*O*(u/f-(d-u)/O)**2;z>_&&(_=z,p=N)}p=Math.min(215,p*(.62+t*.8));let m=new Uint8Array(i*r);for(let N=0;N<m.length;N++)m[N]=h[N]<p?1:0;let x=Math.round(9+(1-t)*10),S=new Uint8Array(i*r),R=(N,O)=>N>=0&&O>=0&&N<i&&O<r&&m[O*i+N];for(let N=0;N<r;N++)for(let O=0;O<i;){if(!m[N*i+O]){O++;continue}let z=O;for(;z<i&&m[N*i+z];)z++;if(z-O>=x)for(let Y=O;Y<z;Y++)(R(Y,N-1)||R(Y,N+1))&&(S[N*i+Y]=1);O=z}for(let N=0;N<i;N++)for(let O=0;O<r;){if(!m[O*i+N]){O++;continue}let z=O;for(;z<r&&m[z*i+N];)z++;if(z-O>=x)for(let Y=O;Y<z;Y++)(R(N-1,Y)||R(N+1,Y))&&(S[Y*i+N]=1);O=z}let T=new Int32Array(i*r),C=[];for(let N=0;N<S.length;N++)if(S[N]&&!T[N]){let O=[N],z=C.length+1;T[N]=z;let Y=0,mt=i,At=r,yt=0,lt=0;for(;O.length;){let _t=O.pop(),wt=_t%i,Ut=(_t-wt)/i;Y++,mt=Math.min(mt,wt),yt=Math.max(yt,wt),At=Math.min(At,Ut),lt=Math.max(lt,Ut);for(let bt=-2;bt<=2;bt++)for(let zt=-2;zt<=2;zt++){let ge=wt+zt,Vt=Ut+bt,oe=Vt*i+ge;ge>=0&&Vt>=0&&ge<i&&Vt<r&&S[oe]&&!T[oe]&&(T[oe]=z,O.push(oe))}}C.push({n:z,c:Y,a:mt,b:At,e:yt,f:lt})}if(!C.length)return null;C.sort((N,O)=>(O.e-O.a)*(O.f-O.b)-(N.e-N.a)*(N.f-N.b));let y=C[0],g=y.a,v=y.b,P=y.e+1,I=y.f+1,k=P-g,V=I-v;if(k<50||V<50)return null;let F=new Set(C.filter(N=>N.c>=16&&N.a>=g-2&&N.e<=P+2&&N.b>=v-2&&N.f<=I+2).map(N=>N.n)),H=0;for(let N=0;N<S.length;N++)S[N]&&!F.has(T[N])?S[N]=0:H+=S[N];let X=H/(k*V);if(X<.015||X>.42)return null;let q=[];for(let N=v;N<I;N++)for(let O=g;O<P;O++){if(!S[N*i+O])continue;let z=1;for(;O+z<P&&S[N*i+O+z];)z++;let Y=1;for(;N+Y<I&&S[(N+Y)*i+O];)Y++;let mt=1,At=1;if(z>=Y)for(mt=z;N+At<I;At++){let yt=0;for(;yt<mt&&S[(N+At)*i+O+yt];)yt++;if(yt<mt)break}else for(At=Y;O+mt<P;mt++){let yt=0;for(;yt<At&&S[(N+yt)*i+O+mt];)yt++;if(yt<At)break}for(let yt=0;yt<At;yt++)for(let lt=0;lt<mt;lt++)S[(N+yt)*i+O+lt]=0;mt*At>=3&&q.push([O-g,N-v,mt,At])}return q.length<4?null:(q.sort((N,O)=>O[2]*O[3]-N[2]*N[3]),{walls:`${k},${V};`+q.slice(0,420).map(N=>N.join(",")).join(";"),crop:[g/i,v/r,k/i,V/r].map(N=>+N.toFixed(4)).join(","),n:q.length})}var nf=new Uint8Array(4097);for(let s=0;s<=4096;s++){let t=s/4096;nf[s]=Math.round(255*(t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055))}var Ji=s=>nf[s<=0?0:s>=1?4096:s*4096|0],Nn=1024,El=class{constructor(){this.soft=!0,this.domElement=document.createElement("canvas"),this.g=this.domElement.getContext("2d"),this.b=document.createElement("canvas"),this.bg=this.b.getContext("2d"),this.shadowMap={needsUpdate:!0},this.pr=1,this.w=this.h=1,this.sz=new Float32Array(Nn*Nn),this.vp=new pe,this.sv=new pe,this.hi=0,this.tx=new WeakMap}setPixelRatio(t){this.pr=t}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e;let n=Math.min(this.pr,1.25);this.domElement.width=Math.round(t*n),this.domElement.height=Math.round(e*n)}dispose(){clearTimeout(this.hi),this.dead=1}forceContextLoss(){}render(t,e,n){clearTimeout(this.hi);let i=performance.now(),r=this.domElement.width,o=this.domElement.height,a=n?Math.min(1,Math.sqrt(11e5/(r*o))):Math.min(1,Math.sqrt((this.last>90?6e4:13e4)/(r*o)));this.draw(t,e,Math.max(8,Math.round(r*a)),Math.max(8,Math.round(o*a)),n),n||(this.last=performance.now()-i,this.hi=setTimeout(()=>this.dead||this.render(t,e,1),140)),this.g.imageSmoothingQuality="high",this.g.drawImage(this.b,0,0,r,o)}tex(t){let e=t.map,n=e?.image;if(!n||!(n.width||n.naturalWidth))return null;let i=e.version,r=this.tx.get(e);if(r&&r.v===i)return r;let o=Math.min(1024,n.naturalWidth||n.width),a=Math.round(o*(n.naturalHeight||n.height)/(n.naturalWidth||n.width)),l=document.createElement("canvas");l.width=o,l.height=a;let h=l.getContext("2d",{willReadFrequently:!0});h.drawImage(n,0,0,o,a);let c=[{w:o,h:a,d:h.getImageData(0,0,o,a).data}],d=e.wrapS===1e3;if(d)for(let f=o>>1,_=a>>1;f>=4;f>>=1,_>>=1){let p=document.createElement("canvas");p.width=f,p.height=_;let m=p.getContext("2d",{willReadFrequently:!0});m.imageSmoothingQuality="high",m.drawImage(l,0,0,f,_),c.push({w:f,h:_,d:m.getImageData(0,0,f,_).data})}let u={v:i,w:o,h:a,d:c[0].d,lv:c,rp:d,rx:e.repeat.x,ry:e.repeat.y,ox:e.offset.x,oy:e.offset.y};return this.tx.set(e,u),u}draw(t,e,n,i,r){(this.W!==n||this.H!==i)&&(this.W=this.b.width=n,this.H=this.b.height=i,this.z=new Float32Array(n*i),this.im=this.bg.createImageData(n,i),this.px=new Uint32Array(this.im.data.buffer)),t.updateMatrixWorld(),e.updateMatrixWorld(),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let{z:o,px:a}=this,l=t.userData,h=l.sun,c=new st().subVectors(h.position,h.target.position).normalize(),d=new Jt(l.top),u=new Jt(l.low),f=new st(0,0,-1).applyQuaternion(e.quaternion),_=Math.asin(f.y),p=Math.tan(e.fov*Math.PI/360);for(let I=0;I<i;I++){let k=Math.sin(_+Math.atan((1-2*I/i)*p)),V=Math.pow(Math.min(1,Math.max(0,k*1.27)),.6),F=4278190080|Ji(u.b+(d.b-u.b)*V)<<16|Ji(u.g+(d.g-u.g)*V)<<8|Ji(u.r+(d.r-u.r)*V);a.fill(F,I*n,I*n+n)}o.fill(0);let m=[],x=[];if(t.traverseVisible(I=>{I.isMesh&&I.material.side!==1&&(I.material.transparent?x:m).push(I)}),this.shadowMap.needsUpdate&&(r||!this.s1)){this.s1=1,this.shadowMap.needsUpdate=!1;let I=h.shadow.camera;I.position.copy(h.position),I.lookAt(h.target.position),I.updateMatrixWorld(),this.sv.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),this.sz.fill(-9);for(let k of m)k.castShadow&&this.shade(k)}let S=t.fog,R=l.hemi,T=R.color,C=R.groundColor,y=R.intensity*(l.night?.45:1)/Math.PI,g=h.intensity/Math.PI,v=l.night?.1:t.environmentIntensity*.5,P={L:c,hi:y,si:g,sk:T,gd:C,sc:h.color,env:v,top:d,low:u,F:S};for(let I of m)this.mesh(I,n,i,P,1,e);for(let I of x)this.mesh(I,n,i,P,I.material.opacity,e);this.bg.putImageData(this.im,0,0)}shade(t){let e=t.geometry.attributes.position,n=t.geometry.index.array,i=new pe().multiplyMatrices(this.sv,t.matrixWorld).elements,r=e.count,o=e.array,a=new Float32Array(r),l=new Float32Array(r),h=new Float32Array(r),c=this.sz;for(let d=0;d<r;d++){let u=o[d*3],f=o[d*3+1],_=o[d*3+2];a[d]=(i[0]*u+i[4]*f+i[8]*_+i[12]+1)*Nn/2,l[d]=(i[1]*u+i[5]*f+i[9]*_+i[13]+1)*Nn/2,h[d]=-(i[2]*u+i[6]*f+i[10]*_+i[14])}for(let d=0;d<n.length;d+=3){let u=n[d],f=n[d+1],_=n[d+2],p=a[u],m=l[u],x=a[f],S=l[f],R=a[_],T=l[_],C=(x-p)*(T-m)-(R-p)*(S-m);if(C<=0)continue;let y=Math.max(0,Math.ceil(Math.min(p,x,R)-.5)),g=Math.min(Nn-1,Math.floor(Math.max(p,x,R)-.5)),v=Math.max(0,Math.ceil(Math.min(m,S,T)-.5)),P=Math.min(Nn-1,Math.floor(Math.max(m,S,T)-.5));for(let I=v;I<=P;I++)for(let k=y;k<=g;k++){let V=k+.5,F=I+.5,H=((x-V)*(T-F)-(R-V)*(S-F))/C,X=((R-V)*(m-F)-(p-V)*(T-F))/C,q=1-H-X;if(H<0||X<0||q<0)continue;let N=H*h[u]+X*h[f]+q*h[_],O=I*Nn+k;N>c[O]&&(c[O]=N)}}}mesh(t,e,n,i,r,o){let a=t.isInstancedMesh?t.count:1,l=new pe,h=new pe,c=new Jt;for(let d=0;d<a;d++)t.isInstancedMesh&&(t.getMatrixAt(d,l),h.multiplyMatrices(t.matrixWorld,l),t.getColorAt(d,c)),this.tri(t,t.isInstancedMesh?h:t.matrixWorld,t.isInstancedMesh?c:t.material.color,e,n,i,r,o)}tri(t,e,n,i,r,o,a,l){let h=t.geometry,c=h.attributes.position.array,d=h.attributes.normal.array,u=h.attributes.uv?.array,f=h.index.array,_=c.length/3,p=new pe().multiplyMatrices(this.vp,e).elements,m=e.elements,x=new pe().multiplyMatrices(this.sv,e).elements,S=t.material,R=S.isMeshBasicMaterial,T=this.tex(S),{z:C,px:y,sz:g}=this,{L:v,F:P}=o,I=S.emissive,k=S.emissiveIntensity||0,V=S.metalness||0,F=S.alphaTest>0,H=2*Math.tan(l.fov*Math.PI/360)/r,X=V>.6,q=this.vx?.length>=_*7?this.vx:this.vx=new Float32Array(_*7),N=S.side===2,O=t.receiveShadow&&!R;for(let _t=0;_t<_;_t++){let wt=c[_t*3],Ut=c[_t*3+1],bt=c[_t*3+2],zt=_t*7;q[zt]=p[0]*wt+p[4]*Ut+p[8]*bt+p[12],q[zt+1]=p[1]*wt+p[5]*Ut+p[9]*bt+p[13],q[zt+2]=p[3]*wt+p[7]*Ut+p[11]*bt+p[15],q[zt+3]=(x[0]*wt+x[4]*Ut+x[8]*bt+x[12]+1)*Nn/2,q[zt+4]=(x[1]*wt+x[5]*Ut+x[9]*bt+x[13]+1)*Nn/2,q[zt+5]=-(x[2]*wt+x[6]*Ut+x[10]*bt+x[14])}let z=[],Y=l.near,mt=P.color.r,At=P.color.g,yt=P.color.b,lt=1/(P.far-P.near);for(let _t=0;_t<f.length;_t+=3){let wt=[f[_t],f[_t+1],f[_t+2]],Ut=q[wt[0]*7+2],bt=q[wt[1]*7+2],zt=q[wt[2]*7+2];if(Ut<Y&&bt<Y&&zt<Y)continue;if(Ut>=Y&&bt>=Y&&zt>=Y){let D=wt[0]*7,j=wt[1]*7,Z=wt[2]*7,ot=q[D]/Ut,ht=q[D+1]/Ut,it=q[j]/bt,nt=q[j+1]/bt,ft=q[Z]/zt,Mt=q[Z+1]/zt;if(ot>1&&it>1&&ft>1||ot<-1&&it<-1&&ft<-1||ht>1&&nt>1&&Mt>1||ht<-1&&nt<-1&&Mt<-1||!N&&(it-ot)*(Mt-ht)-(ft-ot)*(nt-ht)<=0)continue}z.length=0;let ge=D=>{let j=D*7;return[q[j],q[j+1],q[j+2],q[j+3],q[j+4],q[j+5],T?u[D*2]:0,T?u[D*2+1]:0]},Vt=wt.map(ge);for(let D=0;D<3;D++){let j=Vt[D],Z=Vt[(D+1)%3];if(j[2]>=Y&&z.push(j),j[2]>=Y!=Z[2]>=Y){let ot=(Y-j[2])/(Z[2]-j[2]);z.push(j.map((ht,it)=>ht+(Z[it]-ht)*ot))}}let oe=wt[0]*3,ue=wt[1]*3,te=wt[2]*3,Fe=d[oe]+d[ue]+d[te],ve=d[oe+1]+d[ue+1]+d[te+1],ze=d[oe+2]+d[ue+2]+d[te+2],ne=m[0]*Fe+m[4]*ve+m[8]*ze,De=m[1]*Fe+m[5]*ve+m[9]*ze,Ie=m[2]*Fe+m[6]*ve+m[10]*ze,Be=Math.hypot(ne,De,Ie)||1;ne/=Be,De/=Be,Ie/=Be;let Se=Math.max(0,ne*v.x+De*v.y+Ie*v.z),Ve=De*.5+.5,M=n.r,G=n.g,et=n.b,J,B,ut,at=0,ct=0,w=0;if(R)J=M,B=G,ut=et;else{let D=X?.55:1,j=o.env*(.55+.45*Ve),Z=o.hi;J=M*D*((o.gd.r+(o.sk.r-o.gd.r)*Ve)*Z+j),B=G*D*((o.gd.g+(o.sk.g-o.gd.g)*Ve)*Z+j),ut=et*D*((o.gd.b+(o.sk.b-o.gd.b)*Ve)*Z+j),X&&(J+=o.low.r*M*.35,B+=o.low.g*G*.35,ut+=o.low.b*et*.35);let ot=o.si*Se*D;at=M*ot*o.sc.r,ct=G*ot*o.sc.g,w=et*ot*o.sc.b,k&&(J+=I.r*k,B+=I.g*k,ut+=I.b*k)}let b=.0016+.004*(1-Se);for(let D=1;D+1<z.length;D++){let j=z[0],Z=z[D],ot=z[D+1],ht=1/j[2],it=(j[0]*ht+1)*i/2,nt=(1-j[1]*ht)*r/2,ft=1/Z[2],Mt=(Z[0]*ft+1)*i/2,U=(1-Z[1]*ft)*r/2,rt=1/ot[2],dt=(ot[0]*rt+1)*i/2,vt=(1-ot[1]*rt)*r/2,Et=(Mt-it)*(vt-nt)-(dt-it)*(U-nt);if(Et>0){if(!N)continue;[Z,ot]=[ot,Z],[ft,rt]=[rt,ft],[Mt,dt]=[dt,Mt],[U,vt]=[vt,U],Et=-Et}if(Et>-.01)continue;let Pt=Math.max(0,Math.ceil(Math.min(nt,U,vt)-.5)),Kt=Math.min(r-1,Math.floor(Math.max(nt,U,vt)-.5)),pt=Math.max(0,Math.ceil(Math.min(it,Mt,dt)-.5)),se=Math.min(i-1,Math.floor(Math.max(it,Mt,dt)-.5)),Ht=1/Et,Dt=(U-vt)*Ht,le=(vt-nt)*Ht;for(let be=Pt;be<=Kt;be++){let Ee=be+.5,gi=pt+.5,yn=((Mt-gi)*(vt-Ee)-(dt-gi)*(U-Ee))*Ht,hn=((dt-gi)*(nt-Ee)-(it-gi)*(vt-Ee))*Ht,Un=be*i+pt;for(let Us=pt;Us<=se;Us++,Un++,yn+=Dt,hn+=le){let Rn=1-yn-hn;if(yn<0||hn<0||Rn<0)continue;let ai=yn*ht+hn*ft+Rn*rt;if(ai<=C[Un])continue;let ae=1/ai,Yn=yn*ht*ae,un=hn*ft*ae,Mn=Rn*rt*ae,Fn=J,bn=B,Zn=ut;if(Se>0&&!R){let Ne=1;if(O){let Sn=Yn*j[3]+un*Z[3]+Mn*ot[3],pn=Yn*j[4]+un*Z[4]+Mn*ot[4];if(Sn>1&&pn>1&&Sn<Nn-2&&pn<Nn-2){let wn=Yn*j[5]+un*Z[5]+Mn*ot[5]+b,Cn=(pn|0)*Nn+(Sn|0);Ne=((wn>=g[Cn])+(wn>=g[Cn+1])+(wn>=g[Cn+Nn])+(wn>=g[Cn+Nn+1]))/4}}Fn+=at*Ne,bn+=ct*Ne,Zn+=w*Ne}if(T){let Ne=Yn*j[6]+un*Z[6]+Mn*ot[6],Sn=Yn*j[7]+un*Z[7]+Mn*ot[7];Ne=Ne*T.rx+T.ox,Sn=1-(Sn*T.ry+T.oy);let pn=T;T.rp&&(Ne-=Math.floor(Ne),Sn-=Math.floor(Sn),pn=T.lv[Math.min(T.lv.length-1,Math.max(0,Math.round(Math.log2(ae*T.rx*T.w*H))))|0]);let wn=(Math.min(pn.h-1,Math.max(0,Sn*pn.h|0))*pn.w+Math.min(pn.w-1,Math.max(0,Ne*pn.w|0)))*4,Cn=pn.d;if(F&&Cn[wn+3]<110)continue;let Ki=A=>(A/=255,A*A*(.3+.7*A)+A*.02);Fn*=Ki(Cn[wn]),bn*=Ki(Cn[wn+1]),Zn*=Ki(Cn[wn+2])}if(ae>P.near){let Ne=Math.min(1,(ae-P.near)*lt);Fn+=(mt-Fn)*Ne,bn+=(At-bn)*Ne,Zn+=(yt-Zn)*Ne}if(a<1){let Ne=y[Un];y[Un]=4278190080|Ji(Zn)*a+(Ne>>16&255)*(1-a)<<16|Ji(bn)*a+(Ne>>8&255)*(1-a)<<8|Ji(Fn)*a+(Ne&255)*(1-a)}else C[Un]=ai,y[Un]=4278190080|Ji(Zn)<<16|Ji(bn)<<8|Ji(Fn)}}}}}};var sf="varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",Rl=class{constructor(t,e){this.rn=t,this.N=e,this.n=0;let n=t.getContext();this.ok=!!n.getExtension("EXT_color_buffer_float")||!!n.getExtension("EXT_color_buffer_half_float");let i=!!n.getExtension("EXT_color_buffer_float")&&!!n.getExtension("EXT_float_blend");this.cam=new Ts(-1,1,1,-1,0,1),this.q=new Le(new Gn(2,2)),this.q.frustumCulled=!1,this.sc=new ws,this.sc.add(this.q);let r={type:Dn,magFilter:sn,minFilter:sn};this.live=new dn(4,4,{...r,samples:4}),this.one=new dn(4,4,r),this.one.depthTexture=new pi(4,4,$n),this.one.depthTexture.minFilter=this.one.depthTexture.magFilter=Pe,this.sum=new dn(4,4,{...r,type:i?An:Dn,magFilter:Pe,minFilter:Pe,depthBuffer:!1}),this.add=new Hn({transparent:!0,blending:us,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{t:{value:null},d:{value:null},a:{value:1},P:{value:new pe},I:{value:new pe},r:{value:.8},s:{value:0},k:{value:.8}},vertexShader:sf,fragmentShader:`varying vec2 u;uniform sampler2D t,d;uniform float a,r,s,k;uniform mat4 P,I;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 V(vec2 q){float z=texture2D(d,q).r;vec4 p=I*vec4(vec3(q,z)*2.-1.,1.);return p.xyz/p.w;}
void main(){vec4 c=texture2D(t,u);float z=texture2D(d,u).r;float o=0.;if(z<.99999){vec3 p=V(u);vec2 e=1./vec2(textureSize(d,0));vec3 l=V(u-vec2(e.x,0.)),R=V(u+vec2(e.x,0.)),b=V(u-vec2(0.,e.y)),T=V(u+vec2(0.,e.y));vec3 dx=abs(l.z-p.z)<abs(R.z-p.z)?p-l:R-p,dy=abs(b.z-p.z)<abs(T.z-p.z)?p-b:T-p;vec3 n=normalize(cross(dx,dy));
for(int i=0;i<5;i++){float f=float(i)+s*5.;float x=h(u*913.+f*.137),y=h(u*571.+f*.291+3.),w=h(u*337.+f*.417+7.);float th=6.28318*x,ph=acos(2.*y-1.);vec3 q=vec3(sin(ph)*cos(th),sin(ph)*sin(th),cos(ph));q=normalize(q+n*1.02);float L=r*(.05+w*w);vec3 S=p+n*.012*max(1.,-p.z*.05)+q*L;vec4 g=P*vec4(S,1.);vec2 v=g.xy/g.w*.5+.5;if(v.x<0.||v.y<0.||v.x>1.||v.y>1.)continue;float D=V(v).z;if(D>S.z+.004*-p.z*.12+.004&&D-S.z<r*1.3)o+=1.;}}
float A=1.-k*o/5.;gl_FragColor=vec4(min(c.rgb,vec3(24.))*A,a);}`}),this.out=new Hn({blending:$i,depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},v:{value:.16}},vertexShader:sf,fragmentShader:`varying vec2 u;uniform sampler2D t;uniform float v;void main(){vec3 c=texture2D(t,u).rgb;float g=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(g),c,1.0);c*=1.05;c=mix(c,c*c*(3.-2.*min(c,vec3(1.))),.18*step(max(c.r,max(c.g,c.b)),1.));vec2 q=u-.5;c*=1.-v*smoothstep(.25,.95,dot(q,q)*2.);gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})}size(t,e){for(let n of[this.live,this.one,this.sum])n.setSize(t,e);this.w=t,this.h=e,this.n=0}pass(t,e,n=!0){let{rn:i}=this,r=i.autoClear,o=i.shadowMap.needsUpdate;i.shadowMap.needsUpdate=!1,this.q.material=t,i.autoClear=n,i.setRenderTarget(e),i.render(this.sc,this.cam),i.autoClear=r,i.shadowMap.needsUpdate=o}move(t,e){let{rn:n}=this;this.n=0,n.setRenderTarget(this.live),n.clear(),n.render(t,e),this.out.uniforms.t.value=this.live.texture,this.pass(this.out,null)}step(t,e,n,i){if(!this.ok||this.n>=this.N)return!1;let{rn:r}=this,o=this.n,a=this.add.uniforms,l=(h,c)=>{let d=1,u=0;for(;h;)d/=c,u+=d*(h%c),h=Math.floor(h/c);return u};return n(o,this.N,l),e.setViewOffset(this.w,this.h,l(o+1,2)-.5,l(o+1,3)-.5,this.w,this.h),r.shadowMap.needsUpdate=!0,r.setRenderTarget(this.one),r.clear(),r.render(t,e),a.t.value=this.one.texture,a.d.value=this.one.depthTexture,a.P.value.copy(e.projectionMatrix),a.I.value.copy(e.projectionMatrixInverse),a.a.value=1/(o+1),a.s.value=o,a.r.value=i,e.clearViewOffset(),this.pass(this.add,this.sum,!1),this.n++,this.n<this.N}show(){this.out.uniforms.t.value=this.sum.texture,this.pass(this.out,null)}dispose(){for(let t of[this.live,this.one,this.sum])t.depthTexture?.dispose(),t.dispose();this.add.dispose(),this.out.dispose(),this.q.geometry.dispose()}};var rf="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",cn=(s,t,e)=>Math.min(e,Math.max(t,s)),qn=Math.PI/180,ms=matchMedia("(prefers-reduced-motion:reduce)").matches,Nt=(s,t={},...e)=>{let n=document.createElement(s);for(let i in t)t[i]!=null&&(i.startsWith("on")?n.addEventListener(i.slice(2),t[i]):i==="c"?n.className=t[i]:i in n&&i!=="list"?n[i]=t[i]:n.setAttribute(i,t[i]));return n.append(...e.flat(9).filter(i=>i!=null&&i!==!1&&i!=="")),n},d_=()=>{try{return!!document.createElement("canvas").getContext("2d")}catch{return!1}},f_=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},p_=s=>{if(f_())try{return new vl(s)}catch{}return new El};function m_(s,t,e={}){let n=e.lang==="en",i=(E,L)=>n?L:E,r=E=>n?String(E):String(E).replace(/\d/g,L=>rf[L]),o=E=>r(Math.round(E).toLocaleString("en-IN")),a=E=>r(Math.round(E*100)/100),l=E=>i(o(E)+" \u099F\u09BE\u0995\u09BE","Tk "+o(E)),h=E=>E>=1e7?i(a(E/1e7)+" \u0995\u09CB\u099F\u09BF \u099F\u09BE\u0995\u09BE","Tk "+a(E/1e7)+" crore"):E>=1e5?i(a(E/1e5)+" \u09B2\u09BE\u0996 \u099F\u09BE\u0995\u09BE","Tk "+a(E/1e5)+" lakh"):l(E);document.getElementById("t3css")||document.head.append(Nt("style",{id:"t3css",textContent:dh}));let c=yr(t),d=i(t.nameBn,t.nameEn||t.nameBn)||i("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),u=i(t.areaBn,t.areaEn||t.areaBn)||"",[,f,_]=Ls.col[t.col]||Ls.col.white,p=Vd(f,t.col==="white"||!t.col?"#8b847b":_),m=innerWidth<820,x=p_({antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!0}),S=!!x.soft,R=x.domElement;x.setPixelRatio(Math.min(devicePixelRatio||1,m?1.75:1.5)),x.shadowMap.enabled=!0,x.shadowMap.type=As,x.shadowMap.autoUpdate=!1,x.toneMapping=io;let T=S?null:new Rl(x,m?40:64);x.info&&(x.info.autoReset=!0);let C=new ws,y=new Tn(34,1,.3,400),g=new to("#dcebf5","#8c8468",1.1),v=new cr("#fff",3);C.fog=new Br("#dfe9ee",70,170),C.add(g,v,v.target),v.castShadow=!0,v.shadow.mapSize.set(m?1024:2048,m?1024:2048),v.shadow.bias=-6e-4,v.shadow.normalBias=.05,C.userData.sun=v,C.userData.hemi=g;let P=new cr("#dcebf5",0);S||(P.castShadow=!0,P.shadow.mapSize.set(m?768:1024,m?768:1024),P.shadow.bias=-8e-4,P.shadow.normalBias=.07,C.add(P,P.target));let I=new ar(190,24,24),k=new Le(I,new Ei({vertexColors:!0,side:rn,fog:!1,depthWrite:!1}));I.setAttribute("color",new Vn(new Float32Array(I.attributes.position.count*3),3)),C.add(k);let V=new Le(new ar(180,48,16,0,Math.PI*2,0,Math.PI/2),new Ei({map:Bd(),transparent:!0,side:rn,fog:!1,depthWrite:!1}));V.renderOrder=-1,S||C.add(V);let F=(E,L)=>{C.userData.top=E,C.userData.low=L;let $=I.attributes.position,gt=I.attributes.color,Rt=new Jt,It=new Jt(E),St=new Jt(L);for(let Xt=0;Xt<$.count;Xt++)Rt.copy(St).lerp(It,Math.pow(cn($.getY(Xt)/150,0,1),.6)),gt.setXYZ(Xt,Rt.r,Rt.g,Rt.b);gt.needsUpdate=!0},H=S?{dispose(){}}:new mr(x),X=(...E)=>{if(S)return null;let L=Fd(...E),$=H.fromEquirectangular(L).texture;return L.dispose(),$},q=X("#5f97cf",["#b9d3e6","#f3f1ea"],"#8f8c7d"),N=X("#0b1a28",["#1d2f40","#3a4650"],"#141d22",1);for(let E of["glass","glass2","nw","nw2","pool","steel","silver","counter","solar"])S||(p[E].envMap=q,p[E].envMapIntensity=1);let O=["glass","glass2","nw","nw2","pool","steel","silver","counter","solar"],z={},Y=(E,L)=>(z[E]=L,C.add(L),L),mt=Y("b",new nn);mt.position.z=c.bz;let At=Hd(p,c,t);for(let E in At)Y(E,At[E]);let yt=new Ei({map:kd(),transparent:!0,blending:no,depthWrite:!1,opacity:0,fog:!1});if(!S){let E=new Gn(12,12);for(let[L,$]of At.lamps){let gt=new Le(E,yt);gt.rotation.x=-Math.PI/2,gt.position.set(L,.2,$),z.front.add(gt)}}let lt=z.front.children.filter(E=>E.material===yt),_t=Wd(p,c,t);mt.add(_t.pile,_t.base);let wt=[],Ut=[];for(let E=0;E<=c.floors+1;E++)wt[E]=$d(p,c,E),mt.add(wt[E]);for(let E=1;E<=c.floors;E++)Ut[E]=qd(p,c,t,E),mt.add(Ut[E]);let bt=Yd(p,c,t);mt.add(bt);let zt=Zd(p,c,t),ge=Xe(c,c.floors+1);mt.add(zt),zt.position.y=ge;let Vt=ge+3,oe=Jd(p,ge+11);oe.position.set(-c.W/2-1.6,0,-c.D/2+2),mt.add(oe);let ue=Math.min(c.floors,Math.max(1,Math.ceil(c.floors/2))),te=new nn,Fe=c.F.map(E=>{let L=wl(p,c,E,Xe(c,ue),1.25);return te.add(L),L});{let E=new ln(p);ch(E,c,Xe(c,ue)+.01,1.25,t.lifts,1),te.add(E.build())}mt.add(te);let ve=Y("flat",new nn),ze={...c.F[0],x:-c.fw/2,z:c.fd/2,back:!1},ne=null;if(t.walls)try{ne=Kd(p,t.walls,c.size*.85*sh*(t.pf==="1"?c.units*1.12:1),1.5),ve.add(ne.g)}catch{ne=null}ne||ve.add(wl(p,c,ze,0,1.45));let De=new Le(new Jr(60,48),new ii({color:"#e2e6e6",roughness:1}));De.rotation.x=-Math.PI/2,De.position.y=-.14,De.receiveShadow=!0,ve.add(De);let Ie=(E,L)=>new jr().load(E,$=>{$.colorSpace=We,$.anisotropy=4,L($),Lt(1)},void 0,()=>{}),Be=E=>(t.imgs||[]).filter(L=>L.k===E),Se=Be("plan")[0];if(ne&&Se){let E=new ii({roughness:.7}),L=new Le(new Gn(ne.w,ne.h),E);L.rotation.x=-Math.PI/2,L.position.y=.02,L.receiveShadow=!0,ve.add(L),Ie(Se.src,$=>{let[,,gt]=(t.crop||"").split("|");if(E.map=$,t.crop){let[Rt,It,St,Xt]=t.crop.split(",").map(Number);$.repeat.set(St,Xt),$.offset.set(Rt,1-It-Xt)}E.needsUpdate=!0})}let Ve=Be("top")[0],M=null;Ve&&(M=new Le(new Gn(c.pw,c.pl),new ii({roughness:1})),M.rotation.x=-Math.PI/2,M.position.y=.05,M.receiveShadow=!0,M.visible=!1,C.add(M),Ie(Ve.src,E=>{let L=E.image.width/E.image.height,$=c.pw/c.pl;L>$?(E.repeat.set($/L,1),E.offset.set((1-$/L)/2,0)):(E.repeat.set(1,L/$),E.offset.set(0,(1-L/$)/2)),M.material.map=E,M.material.needsUpdate=!0}));let G=Gd(d,u),et=Math.min(5.6,c.pw*.5),J=Y("board",new nn);{let E=new ln(p);for(let $ of[-1,1])E.box("wood",$*et*.42,0,0,.16,1.9,.16);J.add(E.build());let L=new Le(new Gn(et,et*.3516),G.m);L.position.set(0,1.5+et*.176,.1),J.add(L),J.position.set(-c.pw/2+et/2+.7,0,c.pl/2-1)}let B=new Le(new Gn(4.6,1.617),G.m);B.position.set(0,c.gh+.28,c.D/2+1.56),B.scale.setScalar(.86),bt.add(B),document.fonts?.load?.("80px Tiro",d).then(()=>document.fonts.load("600 40px Anek",u)).then(()=>{G.draw(),Lt(1)}).catch(()=>{});let ut=Object.fromEntries((t.flats||[]).map(E=>[E.floor+"|"+String(E.unit).toUpperCase(),E])),at=[];for(let E=1;E<=c.floors;E++)for(let L of c.F)at.push({k:E,f:L,r:ut[E+1+"|"+L.u],n:`${E+1}${L.u}`});let ct=(t.flats||[]).length>0,w={free:"#1f9d55",hold:"#e6a02d",sold:"#8d9699",pick:"#ffd45e"},b=new Xr(new Ci(1,1,1),new ii({transparent:!0,opacity:.8,roughness:.5,depthWrite:!1}),at.length),D=new pe,j=new ei;b.frustumCulled=!1,at.forEach((E,L)=>{let $=E.f.back?1:-1;D.compose(new st(E.f.x+c.fw/2+(E.f.R-E.f.L)*.07,Xe(c,E.k)+c.fh/2-.1,E.f.z+$*c.fd/2-$*.05),j,new st(c.fw-.12+(+E.f.L+ +E.f.R)*.14,c.fh-.32,c.fd-.1+.3)),b.setMatrixAt(L,D)}),mt.add(b);let Z=-1,ot=()=>{at.forEach((E,L)=>b.setColorAt(L,new Jt(L===Z?w.pick:ct?E.r?w[E.r.status]||w.free:"#cfd6d2":"#7fb893"))),b.instanceColor.needsUpdate=!0};ot();let ht=Y("cost",new nn),it=Y("pay",new nn),nt=t.cost?[[i("\u099C\u09AE\u09BF\u09B0 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u0993 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF","Land share and registration"),t.cost.land,"#b98a4a"],[i("\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3 \u0993 \u0985\u09A8\u09CD\u09AF\u09BE\u09A8\u09CD\u09AF","Construction and other"),t.cost.con,"#2f7a57"],[i("VPD-\u098F\u09B0 \u09B8\u09C7\u09AC\u09BE","VPD service"),t.cost.fee,"#f4b860"]].filter(E=>E[1]>0):[],ft=nt.reduce((E,L)=>E+L[1],0);ht.position.z=c.bz;{let E=.3,L=ge-.3;for(let $ of nt){let gt=L*$[1]/ft,Rt=new Le(new Ci(c.W,Math.max(.2,gt-.25),c.D),new ii({color:$[2],roughness:.35}));Rt.position.y=$[3]=E+gt/2,Rt.castShadow=Rt.receiveShadow=!0,ht.add(Rt),E+=gt}}let Mt=t.pay||[],U=[];if(Mt.length){let E=Mt.length,L=Math.min(1.5,30/E),$=Math.max(...Mt.map(gt=>gt.amount));Mt.forEach((gt,Rt)=>{let It=Math.max(.15,gt.amount/$*13),St=new Le(new Ci(L*.72,It,1.6),new ii({color:gt.i?"#2f7a57":"#f4b860",roughness:.45}));St.position.set((Rt-(E-1)/2)*L,It/2,0),St.castShadow=St.receiveShadow=!0,it.add(St),U.push([St.position.x,It,gt])})}let rt=Y("dim",new nn);{let E=new ln(p),L=c.pw/2,$=c.pl/2;E.span("sign",-L,L,.16,.2,$+.35,$+.47);for(let gt of[-L,L])E.box("sign",gt,.16,$+.41,.1,.04,.9);E.span("sign",-L-.75,-L-.63,.16,.2,-$,$);for(let gt of[-$,$])E.box("sign",-L-.69,.16,gt,.9,.04,.1);rt.add(E.build(!1))}let dt={s:180,n:0,e:90,w:270,se:135,sw:225}[t.face],vt=E=>{let L=(E-(dt??180))*qn;return[-Math.sin(L),Math.cos(L)]},Et=vt(0);if(dt!==void 0){let E=new ln(p),L=Math.atan2(Et[0],Et[1]),$=c.pw/2+4.2+(c.rd.r?c.rd.r+1.6:0),gt=c.pl/2-1;E.cyl("white",$,.02,gt,1.9,.06,1.9,28),E.box("red",$+Et[0]*.55,.09,gt+Et[1]*.55,.34,.06,1.5,L),E.box("frame",$-Et[0]*.55,.09,gt-Et[1]*.55,.34,.06,1.5,L),rt.add(E.build(!1)),rt.n=[$+Et[0]*2.9,1,gt+Et[1]*2.9]}let Pt=Ld(c.floors),Kt=t.w&&t.l,pt=E=>a(E)+i(" \u09AB\u09C1\u099F"," ft"),se=/^\d{4}-/.test(t.start||"")?t.start:"",Ht=n?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]:["\u099C\u09BE\u09A8\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AB\u09C7\u09AC\u09CD\u09B0\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AE\u09BE\u09B0\u09CD\u099A","\u098F\u09AA\u09CD\u09B0\u09BF\u09B2","\u09AE\u09C7","\u099C\u09C1\u09A8","\u099C\u09C1\u09B2\u09BE\u0987","\u0986\u0997\u09B8\u09CD\u099F","\u09B8\u09C7\u09AA\u09CD\u099F\u09C7\u09AE\u09CD\u09AC\u09B0","\u0985\u0995\u09CD\u099F\u09CB\u09AC\u09B0","\u09A8\u09AD\u09C7\u09AE\u09CD\u09AC\u09B0","\u09A1\u09BF\u09B8\u09C7\u09AE\u09CD\u09AC\u09B0"],Dt=E=>{if(!se)return i(`\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 ${r(Math.round(E/30.4))} \u09AE\u09BE\u09B8`,`Month ${Math.round(E/30.4)} from start`);let L=new Date(Date.parse(se)+E*864e5);return Ht[L.getUTCMonth()]+" "+r(L.getUTCFullYear())},le=E=>String(E??"").split(`
`).filter(Boolean),be=c.pw/2,Ee=c.pl/2,gi=ct?at.filter(E=>E.r&&(E.r.status||"free")==="free").length:0,yn={v:10},hn=c.rd.r?-1:1,Un=Ds(c,t.roof).cells,Us=(E,L)=>[i("\u09B8\u09BE\u09AE\u09A8\u09C7","Front"),i("\u09AA\u09C7\u099B\u09A8\u09C7","Back"),i("\u09AC\u09BE\u09AE\u09C7","Left"),i("\u09A1\u09BE\u09A8\u09C7","Right")][E],Rn=[[t.road&&c.rd.f,0],[c.rd.b,1],[c.rd.l,2],[c.rd.r,3]].filter(E=>E[0]).map(([E,L])=>[L,Math.round(E/En)]),ai=(E,L,$)=>{let gt=$.filter(It=>It.t===E.t).length,Rt=gt>1?" "+r($.slice(0,L+1).filter(It=>It.t===E.t).length):"";return i(...vr[E.t])+Rt},ae=[{id:"land",n:i("\u099C\u09AE\u09BF","Land"),h:i("\u09AF\u09C7 \u099C\u09AE\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7","The land"),t:u?i(`${u} \u098F\u09B2\u09BE\u0995\u09BE\u09AF\u09BC, ${c.road&&t.road?"\u09B8\u09BE\u09AE\u09A8\u09C7 "+pt(t.road)+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u0964":"\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09B8\u09B9 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"}`,`In ${u}${t.road?", with a "+t.road+" ft road in front.":"."}`):i("\u099C\u09AE\u09BF\u09B0 \u09AE\u09BE\u09AA \u0986\u09B0 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u0964","Its size and surroundings."),day:0,fence:1,R:Math.max(c.pw,c.pl)*.78+4,y:1,a:-32*hn,p:36,facts:[[i("\u099C\u09AE\u09BF","Land"),a(c.katha)+i(" \u0995\u09BE\u09A0\u09BE"," katha")],[i("\u09AE\u09BE\u09AA","Size"),(Kt?"":i("\u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 ","about "))+a(Math.round(c.w))+" \xD7 "+pt(Math.round(c.l))],...Rn.map(([E,L])=>[i(["\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0","\u09AA\u09C7\u099B\u09A8\u09C7\u09B0","\u09AC\u09BE\u09AE \u09AA\u09BE\u09B6\u09C7\u09B0","\u09A1\u09BE\u09A8 \u09AA\u09BE\u09B6\u09C7\u09B0"][E]+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE",["Front","Back","Left","Right"][E]+" road"),pt(L)]),_r[t.face]&&[i("\u09AE\u09C1\u0996","Facing"),_r[t.face][n?1:0]]],L:[[0,.5,Ee+1,pt(Math.round(c.w))],[-be-1.3,.5,0,pt(Math.round(c.l))],[be*.1,.3,Ee+1.4+c.road/2,t.road?i(`${pt(t.road)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${t.road} ft road`):i("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...Rn.filter(E=>E[0]).map(([E,L])=>[...E===1?[0,.3,-Ee-1.2-c.rd.b/2]:E===2?[-be-1.2-c.rd.l/2,.3,-Ee*.45]:[be+1.2+c.rd.r/2,.3,-Ee*.45],i(`${pt(L)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${L} ft road`)]),rt.n&&[...rt.n,i("\u0989\u09A4\u09CD\u09A4\u09B0","North")]],pics:["land","top"]},{id:"under",n:i("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7","Foundation"),h:i("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7 \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","Below the ground"),t:i("\u09AA\u09BE\u0987\u09B2 \u09AE\u09BE\u099F\u09BF\u09B0 \u09B6\u0995\u09CD\u09A4 \u09B8\u09CD\u09A4\u09B0\u09C7 \u09AD\u09B0 \u09A6\u09C7\u09AF\u09BC, \u09A4\u09BE\u09B0 \u0993\u09AA\u09B0 \u0995\u09CD\u09AF\u09BE\u09AA \u0986\u09B0 \u09AC\u09BF\u09AE \u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8 \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7\u0964","Piles rest on firm soil. Caps and beams on top carry the whole building."),cut:1,day:345,R:15.5+c.pw*.22,y:-4.5,a:-20*hn,p:17,facts:[t.base==="1"&&[i("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),i("\u0986\u099B\u09C7","Yes")]],fine:i("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0986\u09B8\u09B2 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets the real pile depth after the soil test."),L:[[c.W*.2,_t.y-7,Ee+.3,i("\u09AA\u09BE\u0987\u09B2","Piles")],[-c.W*.3,_t.y-.3,Ee+.2,i("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps")],[be+4,-10.5,Ee,i("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF\u09B0 \u09B8\u09CD\u09A4\u09B0","Dense sand")],[be+4,-3,Ee,i("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay")]]},{id:"rise",n:i("\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC","Rising"),h:i("\u09AD\u09AC\u09A8 \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u0989\u09A0\u09AC\u09C7","How the building goes up"),t:i("\u099B\u09AC\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7\u09B0 \u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u09B8\u09AE\u09AF\u09BC \u098F\u0997\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A8\u0964","Drag the slider under the picture to move through time."),day:-1,R:Vt*.62+5,y:Vt*.42,a:-34*hn,p:16,time:1,fine:i("\u09B8\u09AE\u09AF\u09BC \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995, \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8 \u0993 \u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","Times are estimates. Approval and weather can change them.")},{id:"ground",n:i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),h:t.ground==="shop"?i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u09A6\u09CB\u0995\u09BE\u09A8","Shops on the ground floor"):i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking on the ground floor"),t:i("\u0989\u09AA\u09B0\u09C7\u09B0 \u09A4\u09B2\u09BE\u0997\u09C1\u09B2\u09CB \u09A4\u09C1\u09B2\u09C7 \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7, \u09AF\u09BE\u09A4\u09C7 \u09AD\u09C7\u09A4\u09B0\u099F\u09BE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","The floors above are lifted so you can see inside."),up:1,gap:26,R:Math.max(c.W,c.D)*.62+3,y:1.5,a:-28*hn,p:34,facts:[[i("\u09B2\u09BF\u09AB\u099F","Lifts"),t.lifts?r(t.lifts)+i("\u099F\u09BF",""):""]],L:[[0,2.4,c.bz+c.cz+1,i("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")],[be-3,2.9,Ee,i("\u0997\u09C7\u099F","Gate")],[-be+1.1,3.1,Ee-1.7,i("\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8","Guard")]]},{id:"plate",n:i("\u098F\u0995 \u09A4\u09B2\u09BE","One floor"),h:i(`\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC ${r(c.units)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`${c.units} flat${c.units>1?"s":""} on each floor`),t:i("\u098F\u0995\u099F\u09BF \u09A4\u09B2\u09BE \u0995\u09C7\u099F\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB\u0964 \u09B8\u09AC \u09A4\u09B2\u09BE \u098F\u0995\u0987 \u09B0\u0995\u09AE\u0964","One floor, cut open. Every floor is the same."),plate:1,up:ue+1,gap:22,R:Math.max(c.W,c.D)*.6+2.5,y:Xe(c,ue),a:-24*hn,p:50,facts:[[i("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),o(c.size)+i(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")]],L:[...c.F.map(E=>[E.x+c.fw/2,Xe(c,ue)+1.6,c.bz+E.z+(E.back?1:-1)*c.fd*.5,i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+E.u,1]),[0,Xe(c,ue)+1.6,c.bz+c.cz,i("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")]],fine:i("\u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u098F\u0995\u099F\u09BF \u09A7\u09BE\u09B0\u09A3\u09BE\u0964 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u0998\u09B0 \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","One possible layout. The approved plan may differ.")},{id:"flat",n:i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0","Inside a flat"),h:i(`${o(c.size)} \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`A ${o(c.size)} sq ft flat`),t:ne?i("\u09A8\u09BF\u099C\u09C7\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE \u09A5\u09C7\u0995\u09C7 \u09A4\u09CB\u09B2\u09BE \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Walls raised from our own floor plan. Turn it to see each room."):i("\u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Turn it to see each room."),studio:1,R:(ne?Math.max(ne.w,ne.h):Math.max(c.fw,c.fd))*.62+.8,y:.4,a:-26,p:48,facts:ne?[]:[[i("\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedrooms"),r(c.rooms.filter(E=>/bed|master/.test(E.t)).length)+i("\u099F\u09BF","")],[i("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),r(c.rooms.filter(E=>E.t==="bath").length)+i("\u099F\u09BF","")],[i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),r(Math.min(c.nb,c.rooms.filter(E=>E.r===0).length))+i("\u099F\u09BF","")]],L:ne?[]:c.rooms.map((E,L,$)=>[ze.x+E.x+E.w/2,1.2,ze.z-E.y-E.h/2,ai(E,L,$)+(E.dim?` ${r(E.dim[0])}\xD7${r(E.dim[1])}`:""),{living:3,master:3,bed:2,dining:2,kitchen:2}[E.t]||0]),pics:["plan"],fine:ne?i("\u09A8\u0995\u09B6\u09BE\u09B0 \u099B\u09AC\u09BF \u09A5\u09C7\u0995\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A4\u09CB\u09B2\u09BE, \u09AE\u09BE\u09AA \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995\u0964","Raised from the plan image. Sizes are approximate."):i("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"walk",n:i("\u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside"),h:i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09C7\u0981\u099F\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Walk through the flat"),t:i("\u0998\u09B0\u09C7\u09B0 \u09A8\u09BE\u09AE\u09C7, \u099B\u09CB\u099F \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u09AC\u09BE \u09AE\u09C7\u099D\u09C7\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u09A4\u09BE\u0995\u09BE\u09A8\u0964","Tap a room name, the small plan or the floor. Drag to look around."),walk:1,R:13,y:0,a:0,p:5,fine:i("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"roof",n:i("\u099B\u09BE\u09A6","Roof"),h:Un.length?i("\u099B\u09BE\u09A6\u09C7 \u09AF\u09BE \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","What is on the roof"):i("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),t:i("\u09B8\u09AC \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u0964","Shared by every owner."),R:Math.max(c.W,c.D)*.6+2,y:ge+.5,a:28*hn,p:40,facts:Un.map(E=>[i(...Ni[E.k]),a(Math.round(E.w/En))+" \xD7 "+pt(Math.round(E.d/En))]),L:Un.map(E=>[E.x,ge+1.6,c.bz+E.z,i(...Ni[E.k]),Ni[E.k][2]])},{id:"done",n:i("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Finished"),h:i("\u09B6\u09C7\u09B7 \u09B9\u09B2\u09C7 \u09AF\u09C7\u09AE\u09A8 \u09B9\u09AC\u09C7","How it will look"),t:i("\u099B\u09AC\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7\u09B0 \u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u09B8\u0995\u09BE\u09B2 \u09A5\u09C7\u0995\u09C7 \u09B0\u09BE\u09A4 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Drag the slider under the picture from morning to night."),sun:1,R:Vt*.6+5,y:Vt*.43,a:-36*hn,p:13,facts:[[i("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),i(`\u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${r(c.floors)} \u09A4\u09B2\u09BE`,`Ground + ${c.floors}`)],[i("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats"),r(c.floors*c.units)+i("\u099F\u09BF","")],t.cost?.share&&[i("\u098F\u0995\u099F\u09BF \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0","One share"),h(t.cost.share)]],feat:le(i(t.featBn,t.featEn||t.featBn)),pics:["front"],fine:dt===void 0?"":i("\u09B0\u09CB\u09A6 \u0986\u09B8\u09C7 \u099C\u09AE\u09BF\u09B0 \u0986\u09B8\u09B2 \u09A6\u09BF\u0995 \u09A7\u09B0\u09C7\u0964","Sunlight follows the plot\u2019s real direction.")},{id:"share",n:i("\u0995\u09CB\u09A8 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Choose a flat"),h:ct?i(`${r(gi)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u0996\u09BE\u09B2\u09BF \u0986\u099B\u09C7`,`${gi} flats available`):i("\u09A8\u09BF\u099C\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8","Choose your flat"),t:i("\u09AD\u09AC\u09A8\u09C7\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7 \u09AF\u09C7 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u099A\u09BE\u09A8 \u09A4\u09BE\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09AA\u09C7\u099B\u09A8\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u0993 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Tap a flat on the building. Turn it to see the flats at the back."),share:1,R:Vt*.6+4,y:Vt*.43,a:-30*hn,p:14},nt.length&&{id:"cost",n:i("\u09B9\u09BF\u09B8\u09BE\u09AC","Costs"),h:i(`\u098F\u0995 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0\u09C7 ${h(t.cost.share)}`,`${h(t.cost.share)} per share`),t:i("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09AF\u09A4 \u0989\u0981\u099A\u09C1 \u0985\u0982\u09B6, \u099F\u09BE\u0995\u09BE\u09B0 \u09A4\u09A4 \u09AC\u09A1\u09BC \u09AD\u09BE\u0997\u0964","The taller the block, the bigger that part of the cost."),cost:1,R:Vt*.6+6,y:Vt*.4,a:-30*hn,p:14,facts:[...nt.map(E=>[E[0],l(E[1]),E[2]]),[i("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","Per sq ft"),l(t.cost.psf)]],L:nt.map(E=>[c.W/2+.3,E[3],c.bz+c.D/2,`${E[0]} ${r(Math.round(E[1]/ft*100))}%`,2]),fine:i("\u098F\u0996\u09A8 \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 \u09B9\u09BF\u09B8\u09BE\u09AC\u0964 \u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u0985\u0999\u09CD\u0995 \u099A\u09C1\u0995\u09CD\u09A4\u09BF\u09A4\u09C7 \u09A5\u09BE\u0995\u09AC\u09C7\u0964","An estimate so far. The contract states the final amount.")},Mt.length&&{id:"pay",n:i("\u0995\u09BF\u09B8\u09CD\u09A4\u09BF","Payments"),h:i(`${r(Mt.length)} \u09AC\u09BE\u09B0\u09C7 \u099F\u09BE\u0995\u09BE \u09A6\u09C7\u0993\u09AF\u09BC\u09BE`,`Pay in ${Mt.length} steps`),t:i("\u098F\u0995\u09C7\u0995\u099F\u09BF \u09B8\u09CD\u09A4\u09AE\u09CD\u09AD \u098F\u0995\u09C7\u0995\u09AC\u09BE\u09B0\u09C7\u09B0 \u099F\u09BE\u0995\u09BE, \u0989\u099A\u09CD\u099A\u09A4\u09BE \u099F\u09BE\u0995\u09BE\u09B0 \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3\u0964","Each column is one payment. Its height is the amount."),pay:1,studio:2,R:Math.max(9,Math.min(17,Mt.length*.55)),y:5,a:-18,p:16,facts:[...Mt.filter(E=>!E.i).map(E=>[i(E.bn,E.en),l(E.amount)]),...Mt.some(E=>E.i)?[[i(`\u0995\u09BF\u09B8\u09CD\u09A4\u09BF, ${r(Mt.filter(E=>E.i).length)}\u099F\u09BF`,`${Mt.filter(E=>E.i).length} instalments`),i("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF ","")+l(Mt.find(E=>E.i).amount)]]:[]],L:U.filter(E=>!E[2].i||E[2].i===1).map(E=>[E[0],E[1]+.6,0,i(E[2].bn,E[2].en)+": "+h(E[2].amount),1])}].filter(Boolean),Yn=Nt("div",{c:"t3l","aria-hidden":"true"}),un=Nt("div",{c:"t3z",hidden:!0}),Mn=Nt("div",{c:"t3v"},R,Yn),Fn=Nt("h3"),bn=Nt("p"),Zn=Nt("div",{c:"t3b"}),Ne=Nt("div",{c:"t3n",role:"tablist","aria-label":i("\u09A7\u09BE\u09AA","Steps")},ae.map((E,L)=>Nt("button",{type:"button",role:"tab",onclick:()=>{en(),li(L),m&&!jn&&Mn.scrollIntoView({block:"nearest",behavior:ms?"auto":"smooth"})}},E.n))),Sn=Nt("button",{type:"button",c:"t3a",onclick:()=>{en(),li(K-1)}},i("\u0986\u0997\u09C7","Back")),pn=Nt("button",{type:"button",c:"t3a p",onclick:()=>{en(),li(K+1<ae.length?K+1:0)}}),wn=Nt("button",{type:"button",c:"t3p",onclick:()=>Tt?en():bh()}),Cn=Nt("button",{type:"button",c:"t3f",onclick:()=>Ol()}),Ki=Nt("div",{c:"t3s","aria-live":"polite"},Fn,bn),A=Nt("span",{c:"t3o"}),W=Nt("div",{c:"t3w"+(e.compact?" cmp":"")},Mn,un,Nt("div",{c:"t3c"},Nt("strong",{},d,A),Ki,Zn),Nt("div",{c:"t3g"},Sn,pn),Ne,Nt("div",{c:"t3t"},wn,Cn));s.replaceChildren(W),R.setAttribute("role","img"),R.setAttribute("aria-label",i(`${d}-\u098F\u09B0 \u09E9\u09A1\u09BF \u099B\u09AC\u09BF, \u0986\u0999\u09C1\u09B2 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0998\u09CB\u09B0\u09BE\u09A8\u09CB \u09AF\u09BE\u09AF\u09BC`,`3D model of ${d}. Drag to turn it.`));let K=0,tt=0,Q=0,Tt=0,Gt=3,Ct=0,Ft=!0,qt=!1,Zt=1,de=1,Wt=wt.map(()=>[0,0]),$t={a:-30,p:30,r:40,y:2,x:0,z:0},fe={...$t},xe=1,we=[],je=0,Lt=E=>{Gt=Math.max(Gt,E||2),!Ct&&Ft&&!qt&&(Ct=requestAnimationFrame(vo))};function Oe(E){let L=ae[K],$=oh(E,c.floors),gt=!L.share&&!L.cost&&!L.pay&&L.studio===void 0,Rt=!L.time&&!L.cut&&!L.fence,It=!L.fence&&!L.cost&&L.studio===void 0;mt.visible=It,_t.pile.visible=!!(L.cut||$.pile>0&&$.base<1&&It),_t.pile.scale.y=Math.max(.02,L.cut?1:$.pile),_t.base.visible=!!(L.cut||$.base>0&&L.time&&$.frame<1.5);let St=L.cut?0:Rt?c.floors+2:$.frame,Xt=L.cut?0:Rt?c.floors+1:$.skin;wt.forEach((Yt,Bt)=>{Yt.visible=St>Bt&&(!L.plate||Bt<=ue||Bt>ue);let Ge=L.up&&Bt>=L.up?1:0;Wt[Bt][1]=Ge}),Ut.forEach((Yt,Bt)=>{Yt.visible=Xt>Bt-.5&&!(L.plate&&Bt===ue)&&!(L.share&&ct&&!1);let Ge=Rt||$.win>.5;Yt.children.forEach(Re=>{/glass|frame|rail|lamp|leaf|steel/.test(Re.name)&&(Re.visible=Ge)})});let jt=Rt?1:$.paint;p.wall.color.copy(ri("#a9674a",f,jt)),p.dark.color.copy(ri("#a9674a",t.col&&t.col!=="white"?_:"#8b847b",jt)),p.trim.color.copy(ri("#b9b8b2","#f3efe6",jt)),bt.visible=!!(Rt&&!L.plate||L.time&&$.win>.9),zt.visible=Rt&&!L.plate&&L.id!=="ground"||!!L.time&&$.roof>.4,oe.visible=!!L.time&&E>262&&$.paint<.3,te.visible=!!L.plate,ji.visible=!!L.walk,L.walk&&(Ut[Ot.k].visible=wt[Ot.k].visible=!1),z.far.visible=!!L.walk,b.visible=!!L.share,z.rear.visible=L.studio===void 0,z.front.visible=L.studio===void 0&&!L.cut,z.plot.visible=L.studio===void 0&&!L.cut,z.fence.visible=!!L.fence||!!L.time&&E<240,z.yard.visible=L.studio===void 0&&!L.cut&&!L.fence&&!L.cost&&(Rt||$.win>.9),z.board.visible=!!L.fence||!!L.time&&$.paint<.5,z.dim.visible=!!L.fence,M&&(M.visible=!!L.fence),M?.visible&&M.material.map&&z.fence.children.forEach(Yt=>Yt.visible=!/leaf/.test(Yt.name)),ve.visible=L.studio!==void 0,ve.children.forEach(Yt=>Yt.visible=L.studio===1||Yt===De),ht.visible=!!L.cost,it.visible=!!L.pay,x.shadowMap.needsUpdate=!0}function _e(E){let L=ae[K],$=L.studio!==void 0,gt=-23.44*Math.cos((new Date().getMonth()*30.4+25)/365*2*Math.PI),Rt=23.8*qn,It=gt*qn,St=(E-12)*15*qn,Xt=Math.asin(Math.sin(Rt)*Math.sin(It)+Math.cos(Rt)*Math.cos(It)*Math.cos(St)),jt=Math.atan2(-Math.sin(St),Math.tan(It)*Math.cos(Rt)-Math.sin(Rt)*Math.cos(St))/qn,Yt;if(L.sun){let[_s,_f]=vt(jt),Rh=Math.cos(Xt);Yt=[_s*Rh,Math.max(.06,Math.sin(Xt)),_f*Rh]}else Yt=L.walk?[-.5,.42,c.F[Ot.f].back?-.75:.75]:$?[-.45,.8,.5]:[-.52,.62,.58];let Bt=L.sun?cn(Math.sin(Xt)*5+.55,0,1):1,Ge=L.sun?cn(1-Math.sin(Xt)*2.2,0,1)*Bt:0,Re=L.walk?Xe(c,Ot.k):L.y||0,vi=L.R*1.25+6;v.position.set(Yt[0]*90,Yt[1]*90+Re,Yt[2]*90),v.target.position.set(0,Re,0),v.target.updateMatrixWorld(),v.color.copy(ri("#fff6e6","#ff9b4a",Ge)),v.intensity=2.7*Bt;let In=v.shadow.camera;if(In.left=In.bottom=-vi,In.right=In.top=vi,In.near=10,In.far=190,In.updateProjectionMatrix(),g.intensity=.8+.4*Bt,g.color.copy(ri("#5f83a8","#dcebf5",Bt)),C.environment=Bt>.3?q:N,C.environmentIntensity=L.walk?.75:Bt>.3?.5+.3*Bt:1.6,C.userData.night=Bt<=.3,L.walk?(g.intensity=S?2.3:2.45,g.color.set("#fff9f0"),g.groundColor.set("#e6ddd0")):g.groundColor.set("#8c8468"),!S){v.intensity=(L.walk?5:4.7)*Bt,L.walk||(g.intensity=$?1.15:1.1-.2*Bt,C.environmentIntensity=$?.5:Bt>.3?.42:1.9);for(let _s of O)p[_s].envMap=Bt>.3?q:N,p[_s].envMapIntensity=(Bt>.3?.45+.55*Bt:1.1)*(_s==="silver"?.8:1)}ie={hemi:g.intensity,env:C.environmentIntensity,day:Bt,low:Ge,R:vi,ty:Re,v:Yt,st:$,walk:!!L.walk};let mn=cn(1-Bt*1.5,0,1);p.glass.emissiveIntensity=1.5*mn,p.glass2.emissiveIntensity=.16*mn,p.lamp.emissiveIntensity=.4+2.4*mn,p.nw2.emissiveIntensity=.75*mn,yt.opacity=.5*mn,lt.forEach(_s=>_s.visible=mn>.02),p.shop.emissiveIntensity=.35+1.2*mn,V.visible=!$,V.material.opacity=.15+.75*Bt,V.material.color.copy(ri(ri("#4a5c70","#ffffff",Bt),"#ffc9a0",Ge*.8));let xf=$?"#d5dfe2":ri(ri("#0d2036","#4d8cc8",Bt),"#6b7fa3",Ge*.5),wo=$?"#e9eef0":ri(ri("#3a5268","#d3e4f0",Bt),"#f2bd8c",Ge*.6);F(xf,wo),C.fog.color.copy(wo instanceof Jt?wo:new Jt(wo)),C.fog.near=$?60:S?62:75,C.fog.far=$?120:S?150:210,x.shadowMap.needsUpdate=!0}let Jn=new st,Ze=new st,gs=new st,Kn=new Jt,xi=new Jt,ie=null;function Je(E,L,$){let{R:gt,ty:Rt,v:It,day:St,low:Xt,walk:jt,st:Yt}=ie,Bt=$(E+1,5)*6.283,Ge=Math.sqrt($(E+1,7))*(jt?2.2:1.5);Jn.set(...It).normalize(),Ze.set(0,1,0).cross(Jn).normalize(),gs.crossVectors(Jn,Ze),v.position.copy(Jn).multiplyScalar(90).addScaledVector(Ze,Math.cos(Bt)*Ge).addScaledVector(gs,Math.sin(Bt)*Ge),v.position.y+=Rt;let Re=jt?.04+.75*(E+.5)/L:.05+.95*(E+.5)/L,vi=E*2.39996+.4,In=Math.sqrt(1-Re*Re);P.target.position.set(0,Rt,0),P.target.updateMatrixWorld(),P.position.set(Math.cos(vi)*In*90,Re*90+Rt,Math.sin(vi)*In*90);let mn=P.shadow.camera;mn.right!==gt&&(mn.left=mn.bottom=-gt,mn.right=mn.top=gt,mn.near=10,mn.far=190,mn.updateProjectionMatrix()),Kn.set(C.userData.top),xi.set(C.userData.low),P.color.copy(xi).lerp(Kn,.35*Re).lerp(Kn.set("#fff"),Yt?.5:.25),P.intensity=jt?5.5:Yt?2.4:2.25*(.34+.66*St),g.intensity=ie.hemi*(jt?.95:.3),C.environmentIntensity=ie.env*(jt?.85:.45)}let On=()=>{P.intensity=0,g.intensity=ie.hemi,C.environmentIntensity=ie.env,v.position.set(ie.v[0]*90,ie.v[1]*90+ie.ty,ie.v[2]*90)},Ae=!1,He=0;function kn(){if(S)return x.render(C,y);Ae&&(On(),Ae=!1,x.shadowMap.needsUpdate=!0),T.move(C,y)}function Sr(E){if(S||!ie)return!1;Ae=!0;let L=performance.now();T.n||(He=L);let $=!0,gt=0,Rt=ie.walk?.55:ie.st?.7:1.3;do $=T.step(C,y,Je,Rt),gt++;while($&&(E?performance.now()-L<2500:gt<3&&performance.now()-L<9));return T.show(),!E&&T.n>2&&performance.now()-He>T.n*260&&(T.N=Math.min(T.N,14),$=T.n<T.N),$}function Fs(){let E=ae[K],L=y.aspect,$=y.fov*qn/2,gt=Math.atan(Math.tan($)*L);return E.R/Math.sin(Math.min($,gt))*(L<1?.86:.9)}function Cl(){let E=ae[K].walk;y.fov=E?cn(76/Math.sqrt(Math.min(1.5,y.aspect)),62,80):34,y.near=E?.07:.3,y.updateProjectionMatrix()}function _o(){let E=Mn.getBoundingClientRect();if(!(E.width<2)){if(Zt=E.width,de=E.height,x.setSize(Zt,de,!1),T){let L=x.getDrawingBufferSize(new ce);T.size(L.x,L.y)}y.aspect=Zt/de,Cl(),fe.r=Fs()*xe,Lt(2)}}function vo(){Ct=0;let E=0,L=ms?1:S?.4:.085;for(let St in $t){let Xt=fe[St]-$t[St];Math.abs(Xt)>.004?($t[St]+=Xt*L,E=1):$t[St]=fe[St]}if(Math.abs(tt-Q)>.5){let St=tt-Q;Q+=ms?St:Math.sign(St)*Math.min(Math.abs(St),Math.max(S?14:3,Math.abs(St)*(S?.16:.07))),Oe(Q),E=1,ae[K].time&&xs()}else Q!==tt&&(Q=tt,Oe(Q),E=1);let $=ae[K].gap||0;Wt.forEach((St,Xt)=>{let jt=St[1]*$,Yt=jt-St[0];Math.abs(Yt)>.01?(St[0]+=ms?Yt:Yt*(S?.4:.1),E=1,x.shadowMap.needsUpdate=!0):St[0]=jt,wt[Xt].position.y=St[0],Ut[Xt]&&(Ut[Xt].position.y=St[0])}),bt.visible&&(zt.position.y=ge+Wt[c.floors+1][0]),Tt&&!Er&&!S&&performance.now()-je<3200&&(fe.a+=.1,E=1);let gt=$t.a*qn,Rt=$t.p*qn;y.position.set($t.x+Math.sin(gt)*Math.cos(Rt)*$t.r,$t.y+Math.sin(Rt)*$t.r,$t.z+Math.cos(gt)*Math.cos(Rt)*$t.r),ae[K].cut||(y.position.y=Math.max(.7,y.position.y)),y.lookAt($t.x,$t.y,$t.z),ae[K].walk&&ff(performance.now())&&(E=1),k.position.copy(y.position),V.position.copy(y.position);let It=E||--Gt>0;if(It||Er)kn();else if(S)kn();else{Sr()&&(Ct=requestAnimationFrame(vo));return}of(),(It||!S&&!Er)&&(Ct=requestAnimationFrame(vo))}let yo=new st;function of(){let E=[],L=Math.abs($t.r-fe.r)<2&&Math.abs($t.a-fe.a)<25;for(let $ of we){yo.set(...$.p).project(y);let gt=(yo.x+1)/2*Zt,Rt=(1-yo.y)/2*de;$.w||=$.e.offsetWidth;let It=$.w/2+4,St=!L||yo.z>1||gt<It||gt>Zt-It||Rt<18||Rt>de-14||E.some(Xt=>Math.abs(Xt[0]-gt)<Xt[2]+It&&Math.abs(Xt[1]-Rt)<30);$.e.style.opacity=St?0:1,St||E.push([gt,Rt,It]),$.e.style.transform=`translate(${gt.toFixed(1)}px,${Rt.toFixed(1)}px) translate(-50%,-50%)`}}let xs=()=>{};function fh(E){let L=(E||[]).filter($=>$&&$[1]);return L.length?Nt("dl",{},L.map(([$,gt,Rt])=>Nt("div",{},Nt("dt",{},Rt&&Nt("i",{style:"background:"+Rt}),$),Nt("dd",{},gt)))):""}let Il=(E,L,$,gt,Rt,It)=>{let St=Nt("input",{type:"range",min:E,max:L,step:gt,value:$,"aria-label":It,oninput:()=>{en(),Xt(),Rt(+St.value)}}),Xt=()=>St.style.setProperty("--p",(St.value-E)/(L-E)*100+"%");return Xt(),St.set=jt=>{St.value=jt,Xt()},St},af=()=>Gt>0;function li(E,L){je=performance.now(),K=cn(E,0,ae.length-1);let $=ae[K];Fn.textContent=$.h,bn.textContent=$.t,[...Ne.children].forEach((It,St)=>{It.setAttribute("aria-selected",St===K),It.tabIndex=St===K?0:-1}),A.textContent=i(`\u09A7\u09BE\u09AA ${r(K+1)}/${r(ae.length)}`,`Step ${K+1} of ${ae.length}`),Sn.disabled=!K,pn.textContent=K+1<ae.length?i("\u09AA\u09B0\u09C7: ","Next: ")+ae[K+1].n:i("\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Start again"),Yn.replaceChildren(),we=($.L||[]).filter(Boolean).map(It=>{let St=Nt("span",{c:It[4]?"hi":""},It[3]);return Yn.append(St),{p:It.slice(0,3),e:St,o:It[4]||0}}).sort((It,St)=>St.o-It.o);let gt=($.pics||[]).flatMap(Be),Rt=[fh($.facts)];if(xs=()=>{},un.replaceChildren(),un.hidden=!($.time||$.sun||$.walk&&c.floors>1),$.time){let It=Nt("b",{c:"t3d"}),St=Nt("span"),Xt=Il(0,Pt,0,1,Yt=>{tt=Yt,Q=Yt,Oe(Yt),xs(),Lt(2)},i("\u09B8\u09AE\u09AF\u09BC","Time"));xs=()=>{let Yt=oh(Q,c.floors);It.textContent=n?Yt.t[1]:Yt.t[0],St.textContent=Dt(Q),(document.activeElement!==Xt||Tt)&&Xt.set(Q)};let jt=Nt("button",{type:"button",c:"t3y",onclick:()=>{en(),Q=0,tt=Pt,Oe(0),xs(),Lt(3)}},i("\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 \u099A\u09BE\u09B2\u09BE\u09A8","Play from start"));un.append(Nt("div",{c:"t3r"},Nt("div",{c:"t3u"},It,St,jt),Xt)),Q=0,tt=(e.shot||ms,Pt)}else if($.sun){let It=Nt("span"),St=jt=>{let Yt=Math.round(jt%1*60),Bt=Math.floor(jt);return i(`${Bt<6?"\u09B0\u09BE\u09A4":Bt<12?"\u09B8\u0995\u09BE\u09B2":Bt<15?"\u09A6\u09C1\u09AA\u09C1\u09B0":Bt<18?"\u09AC\u09BF\u0995\u09BE\u09B2":Bt<20?"\u09B8\u09A8\u09CD\u09A7\u09CD\u09AF\u09BE":"\u09B0\u09BE\u09A4"} ${r(Bt%12||12)}\u099F\u09BE${Yt?" "+r(Yt):""}`,`${Bt%12||12}${Yt?":"+String(Yt).padStart(2,"0"):""} ${Bt<12?"am":"pm"}`)},Xt=Il(6,21,yn.v,.5,jt=>{yn.v=jt,It.textContent=St(jt),_e(jt),Lt(2)},i("\u09A6\u09BF\u09A8\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC","Time of day"));It.className="t3d",It.textContent=St(yn.v),un.append(Nt("div",{c:"t3r"},Nt("div",{c:"t3u"},It),Xt)),$.feat.length&&Rt.push(Nt("ul",{},$.feat.map(jt=>Nt("li",{},jt))))}else $.walk?Rt.push(df()):$.share&&Rt.push(ct?Nt("p",{c:"t3k"},[["free",i("\u0996\u09BE\u09B2\u09BF","Free")],["hold",i("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold")],["sold",i("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")]].map(([It,St])=>Nt("span",{},Nt("i",{style:"background:"+w[It]}),St))):"",wr);if($.time||(Q=tt=$.day??Pt),gt.length&&Rt.push(Nt("div",{c:"t3i"},gt.map(It=>Nt("button",{type:"button",onclick:()=>gf(It)},Nt("img",{src:It.src,alt:i({land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE"}[It.k],{land:"Photo of the land",top:"Land from above",front:"Picture of the building",plan:"Floor plan"}[It.k]),loading:"lazy"}))))),$.id==="land"&&/^-?\d{1,2}\.\d+,\s*-?\d{1,3}\.\d+$/.test(t.map||"")&&Rt.push(Nt("a",{href:"https://www.google.com/maps?q="+t.map.replace(/\s/g,""),target:"_blank",rel:"noopener"},i("\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u099F\u09BF \u09A6\u09C7\u0996\u09C1\u09A8","See the place on a map"))),$.fine&&Rt.push(Nt("p",{c:"t3e"},$.fine)),Zn.replaceChildren(...Rt.filter(Boolean)),Zn.scrollTop=0,Ll.hidden=!$.walk,W.classList.toggle("wk",!!$.walk),Cl(),$.walk&&(Rt.length,Pl<0&&bo(Ot.f,Ot.k)),xe=1,Object.assign(fe,{a:$t.a+(($.a-$t.a+540)%360-180),p:$.p,y:($.y||0)+(m&&!$.studio&&!$.cut?$.R*.13:0),x:0,z:$.cut?c.pl/4:$.studio||$.fence?0:$.id==="roof"||$.plate?c.bz:0}),fe.r=Fs(),(L||ms)&&Object.assign($t,fe),Oe(Q),_e($.sun?yn.v:10),xs(),$.walk){let It=Math.max(0,c.rooms.findIndex(St=>St.t==="living"));Ot.at=It,Ot.path=[],Qi(It,null,1),Tt&&mf()}e.onstep?.($.id),Lt(3)}let wr=Nt("div",{c:"t3h"});function ph(E){Z=E,ot();let L=at[E],$=L?.r,gt=$?.status||"free";if(!L)return wr.replaceChildren(),Lt();let Rt=i(`${r(L.k+1)} \u09A4\u09B2\u09BE, \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ${L.f.u}`,`Level ${L.k+1}, flat ${L.f.u}`),It=!ct||$&&gt!=="sold";wr.replaceChildren(Nt("b",{c:"t3d"},Rt),fh([[i("\u09B8\u09BE\u0987\u099C","Size"),$?.size?i($.size,String($.size).replace(/[০-৯]/g,St=>rf.indexOf(St)).replace("\u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","sq ft")):o(c.size)+i(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")],[i("\u09A6\u09BF\u0995","Side"),L.f.back?i("\u09AA\u09C7\u099B\u09A8\u09C7","Back"):i("\u09B8\u09BE\u09AE\u09A8\u09C7, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995\u09C7","Front, facing the road")],$?.price&&t.cost&&[i("\u09A6\u09BE\u09AE","Price"),l(+$.price)],ct&&[i("\u0985\u09AC\u09B8\u09CD\u09A5\u09BE","Status"),$?{free:i("\u0996\u09BE\u09B2\u09BF","Free"),hold:i("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold"),sold:i("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")}[gt]||i("\u0996\u09BE\u09B2\u09BF","Free"):i("\u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09A8\u09C7\u0987","Not listed")]]),Nt("button",{type:"button",c:"t3a",onclick:()=>{en(),bo(at[E].f.i,at[E].k),li(ae.findIndex(St=>St.id==="walk"))}},i("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside this flat")),It&&e.onflat?Nt("button",{type:"button",c:"t3a p",onclick:()=>e.onflat(Rt)},i("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09A8\u09BF\u09AF\u09BC\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u09C1\u09A8","Ask about this flat")):""),lf&&m&&!jn&&wr.getBoundingClientRect().bottom>innerHeight&&wr.scrollIntoView({block:"nearest",behavior:"smooth"}),Lt()}let lf=!ms,Ot={f:0,k:ue,x:0,z:0,a:0,p:-4,at:0,path:[],end:null},ji=new nn;ji.visible=!1,mt.add(ji);let Pl=-1,Mo=null,Ll=Nt("div",{c:"t3m",hidden:!0});Mn.append(Ll);let Tr=Ui(c),Dl=E=>typeof E=="string"?Tr[+E[1]]:c.rooms[E],Nl=(E,L)=>{let $=c.F[Ot.f];return[$.x+E,$.back?$.z+L:$.z-L]},mh=(E,L)=>{let $=c.F[Ot.f];return[E-$.x,$.back?L-$.z:$.z-L]},Ar=[],gh=(E,L)=>Math.atan2(E,-L)/qn;{for(let E of ps(c,c.F[0]).doors)E.q&&Ar.push([c.rooms.indexOf(E.r),c.rooms.indexOf(E.q),E.ax==="u"?[(E.a+E.b)/2,E.at]:[E.at,(E.a+E.b)/2]]);Tr.forEach((E,L)=>Ar.push(["b"+L,c.rooms.indexOf(E),[E.x+E.w/2+E.w*.155,0]]))}let cf=E=>{if(typeof E=="string"){let Bt=Dl(E);return{u:Bt.x+Bt.w/2,v:-.55,l:[Bt.x+Bt.w/2,-9]}}let L=Dl(E),$=Ar.find(Bt=>Bt[0]===E)||Ar.find(Bt=>Bt[1]===E),gt=L.w*L.h<7.5&&L.t!=="foyer",Rt=gt?.12:.5,It=(Bt,Ge,Re)=>Ge+Rt>Re-Rt?(Ge+Re)/2:cn(Bt,Ge+Rt,Re-Rt),St=L.t==="foyer"?[L.x+L.w/2,L.y+L.h-.6]:$?$[2]:[L.x,L.y],Xt=It(St[0],L.x,L.x+L.w),jt=It(St[1],L.y,L.y+L.h),Yt=L.t==="foyer"?[L.x+L.w/2,-3]:[Xt<L.x+L.w/2?L.x+L.w:L.x,jt<L.y+L.h/2?L.y+L.h:L.y].map((Bt,Ge)=>Bt*.62+(Ge?L.y+L.h/2:L.x+L.w/2)*.38);return gt?{u:cn(St[0],L.x+.12,L.x+L.w-.12),v:cn(St[1],L.y+.12,L.y+L.h-.12),l:[L.x+L.w/2+(L.x+L.w/2-St[0])*.5,L.y+L.h/2+(L.y+L.h/2-St[1])*.5]}:{u:Xt,v:jt,l:Yt}},hf=(E,L,$)=>{let gt=Nl(E,L),Rt=Nl(...$);return gh(Rt[0]-gt[0],Rt[1]-gt[1])},xh=E=>typeof E=="string"?-17:-11;function Qi(E,L,$){let gt=L||cf(E),Rt=Ot.at,It=new Map([[Rt,null]]),St=[Rt];for(;St.length;){let Yt=St.shift();if(Yt===E)break;for(let Bt of Ar)for(let[Ge,Re]of[[Bt[0],Bt[1]],[Bt[1],Bt[0]]])Ge===Yt&&!It.has(Re)&&(It.set(Re,[Yt,Bt[2]]),St.push(Re))}let Xt=[],jt=E;for(;It.get(jt);)Xt.unshift(It.get(jt)[1]),jt=It.get(jt)[0];if(Ot.at=E,Ot.path=[...Xt,[gt.u,gt.v]].map(Yt=>Nl(...Yt)),Ot.end=gt.l?hf(gt.u,gt.v,gt.l):null,$||ms){let Yt=Ot.path.pop();Ot.x=Yt[0],Ot.z=Yt[1],Ot.path=[],Ot.end!==null&&(Ot.a=Ot.end),Ot.end=null,Ot.p=xh(E)}uf(),Lt(3)}function bo(E,L){if(Ot.f=cn(E,0,c.F.length-1),Ot.k=cn(L,1,c.floors),Pl!==Ot.f&&(ji.traverse($=>$.geometry?.dispose?.()),ji.clear(),ji.add(wl(p,c,c.F[Ot.f],0,2.87,1)),Pl=Ot.f,Mo=tf(c,c.F[Ot.f],$=>{en(),Qi($)}),Ll.replaceChildren(Mo.svg)),ji.position.y=Xe(c,Ot.k),ae[K].walk){Oe(Q),_e(10);let $=Math.max(0,c.rooms.findIndex(gt=>gt.t==="living"));Ot.at=$,Qi($,null,1)}}let Ul=Nt("div",{c:"t3r2"});function uf(){[...Ul.querySelectorAll("[data-r]")].forEach(L=>L.setAttribute("aria-pressed",L.dataset.r===String(Ot.at)));let E=Dl(Ot.at);ae[K].walk&&(Fn.textContent=typeof Ot.at=="string"?i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"):ai(E,Ot.at,c.rooms))}function df(){let E=Nt("span"),L=c.floors>1&&Il(1,c.floors,Ot.k,1,$=>{Ot.k=$,E.textContent=i(r($+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+($+1)),ji.position.y=Xe(c,$),Oe(Q),_e(10),Lt(4)},i("\u0995\u09CB\u09A8 \u09A4\u09B2\u09BE","Level"));return E.textContent=i(r(Ot.k+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+(Ot.k+1)),Ul.replaceChildren(Nt("div",{c:"t3q"},c.rooms.map(($,gt)=>$.t!=="corr"&&Nt("button",{type:"button","data-r":gt,onclick:()=>{en(),Qi(gt)}},ai($,gt,c.rooms))),Tr.map(($,gt)=>Nt("button",{type:"button","data-r":"b"+gt,onclick:()=>{en(),Qi("b"+gt)}},i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony")+(Tr.length>1?" "+r(gt+1):"")))),c.F.length>1&&Nt("div",{c:"t3q"},c.F.map(($,gt)=>Nt("button",{type:"button","aria-pressed":gt===Ot.f,onclick:Rt=>{en(),bo(gt,Ot.k),[...Rt.target.parentNode.children].forEach((It,St)=>It.setAttribute("aria-pressed",St===gt))}},i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+$.u)))),L&&(E.className="t3d",un.replaceChildren(Nt("div",{c:"t3r"},Nt("div",{c:"t3u"},E),L))),Ul}let _h=0;function ff(E){let L=Math.min(.08,(E-_h)/1e3||.016);_h=E;let $=0,gt=(It,St)=>{let Xt=(It-Ot.a+540)%360-180;return Ot.a+=Math.abs(Xt)<.3?Xt:Xt*Math.min(1,L*St),Math.abs(Xt)>.3};if(Ot.path.length){let[It,St]=Ot.path[0],Xt=It-Ot.x,jt=St-Ot.z,Yt=Math.hypot(Xt,jt),Bt=2.3*L;Yt<=Bt?(Ot.x=It,Ot.z=St,Ot.path.shift()):(Ot.x+=Xt/Yt*Bt,Ot.z+=jt/Yt*Bt,Yt>.25&&gt(gh(Xt,jt),5)),$=1}else Ot.end!==null&&(Ot.p+=(xh(Ot.at)-Ot.p)*.1,gt(Ot.end,5)||(Ot.end=null),$=1);y.position.set(Ot.x,Xe(c,Ot.k)+1.58,Ot.z+c.bz);let Rt=Math.cos(Ot.p*qn);if(y.lookAt(Ot.x+Math.sin(Ot.a*qn)*Rt,y.position.y+Math.sin(Ot.p*qn),Ot.z+c.bz-Math.cos(Ot.a*qn)*Rt),Mo){let[It,St]=mh(Ot.x,Ot.z);Mo.set(It,St,Ot.a)}return $}function pf(E){let L=R.getBoundingClientRect(),$=new ur;$.setFromCamera(new ce((E.clientX-L.left)/L.width*2-1,1-(E.clientY-L.top)/L.height*2),y);let gt=$.ray.origin,Rt=$.ray.direction,It=Xe(c,Ot.k);if(Rt.y>-.03)return;let St=(It-gt.y)/Rt.y,[Xt,jt]=mh(gt.x+Rt.x*St,gt.z+Rt.z*St-c.bz),Yt=c.rooms.findIndex(Re=>Xt>Re.x&&Xt<Re.x+Re.w&&jt>Re.y&&jt<Re.y+Re.h);if(Yt<0)return;let Bt=c.rooms[Yt],Ge=(Re,vi,In)=>In-vi<1?(vi+In)/2:cn(Re,vi+.45,In-.45);en(),Qi(Yt,{u:Ge(Xt,Bt.x,Bt.x+Bt.w),v:Ge(jt,Bt.y,Bt.y+Bt.h)})}let _i=new Map,Er=!1,So=0,Rr=0,jn=!1,vh=()=>jn||!m||e.free;R.addEventListener("pointerdown",E=>{_i.set(E.pointerId,[E.clientX,E.clientY]),Rr=0,Er=!0;try{R.setPointerCapture(E.pointerId)}catch{}if(_i.size===2){let[L,$]=[..._i.values()];So=Math.hypot(L[0]-$[0],L[1]-$[1])/xe}}),R.addEventListener("pointermove",E=>{let L=_i.get(E.pointerId);if(!L)return;let $=E.clientX-L[0],gt=E.clientY-L[1];if(_i.set(E.pointerId,[E.clientX,E.clientY]),Rr+=Math.abs($)+Math.abs(gt),Rr>6&&Tt&&en(),_i.size===2){let[Rt,It]=[..._i.values()],St=Math.hypot(Rt[0]-It[0],Rt[1]-It[1]);xe=cn(So?St/So:1,.4,1);let Xt=cn(1/Math.max(.01,St/(So*1)),.35,1.5);xe=Xt,fe.r=Fs()*Xt}else if(ae[K].walk)Ot.a-=$*.2,Ot.path=[],Ot.end=null,vh()&&(Ot.p=cn(Ot.p+gt*.16,-50,40));else{fe.a-=$*.32;let Rt=ae[K];(vh()||Math.abs($)<Math.abs(gt)*0)&&(fe.p=cn(fe.p+gt*.25,Rt.cut?-2:3,84)),$t.a+=(fe.a-$t.a)*.5}Lt(3)});let yh=E=>{let L=_i.get(E.pointerId);if(_i.delete(E.pointerId),Er=_i.size>0,L&&Rr<8&&ae[K].share&&E.type==="pointerup"){let $=R.getBoundingClientRect(),gt=new ur;gt.setFromCamera(new ce((E.clientX-$.left)/$.width*2-1,1-(E.clientY-$.top)/$.height*2),y);let Rt=gt.intersectObject(b)[0];Rt&&(en(),ph(Rt.instanceId))}else L&&Rr<8&&ae[K].walk&&E.type==="pointerup"&&pf(E)};R.addEventListener("pointerup",yh),R.addEventListener("pointercancel",yh),R.addEventListener("wheel",E=>{!jn&&!e.free&&!E.ctrlKey||(E.preventDefault(),xe=cn(xe*Math.exp(E.deltaY*.001),.3,1.5),fe.r=Fs()*xe,Lt(3))},{passive:!1}),R.addEventListener("dblclick",()=>{xe=xe<.8?1:.55,fe.r=Fs()*xe,Lt(3)}),Ne.addEventListener("keydown",E=>{let L={ArrowRight:1,ArrowLeft:-1}[E.key];L&&(E.preventDefault(),en(),li(K+L),Ne.children[K].focus())});function Fl(){wn.textContent=Tt?i("\u09A5\u09BE\u09AE\u09BE\u09A8","Pause"):i("\u09A8\u09BF\u099C\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8","Play the tour"),wn.setAttribute("aria-pressed",!!Tt)}let Mh=()=>{if(K+1>=ae.length)return en();li(K+1),Tt=setTimeout(Mh,ae[K].walk?34e3:ae[K].time?13e3:7500)};function mf(){let E=["dining","living","b","master","kitchen","bed"].map(gt=>gt==="b"?Tr.length?"b0":-1:c.rooms.findIndex(Rt=>Rt.t===gt)).filter(gt=>gt!==-1),L=0,$=()=>{!Tt||!ae[K].walk||L>=E.length||(Qi(E[L++]),setTimeout($,5400))};setTimeout($,1200)}function bh(){K===ae.length-1&&li(0),Tt=setTimeout(Mh,ae[K].time?9e3:5500),Fl(),Lt()}function en(){Tt&&(clearTimeout(Tt),Tt=0,Fl())}Fl();let Sh=()=>{Cn.textContent=jn?i("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Exit full screen"):i("\u09AA\u09C1\u09B0\u09CB \u09AA\u09B0\u09CD\u09A6\u09BE","Full screen")};function Ol(){jn=!jn,W.classList.toggle("full",jn),document.documentElement.classList.toggle("t3lock",jn),jn?W.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{}),Sh(),setTimeout(_o,60)}Sh();let wh=()=>{!document.fullscreenElement&&jn&&Ol()},Th=E=>{E.key==="Escape"&&jn&&!document.fullscreenElement&&Ol()};document.addEventListener("fullscreenchange",wh),addEventListener("keydown",Th);function gf(E){let L=Nt("dialog",{c:"t3x"},Nt("img",{src:E.src,alt:""}),Nt("button",{type:"button",c:"t3a p",onclick:()=>L.close()},i("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close")));L.addEventListener("close",()=>L.remove()),L.addEventListener("click",$=>{$.target===L&&L.close()}),W.append(L),L.showModal()}let Ah=new ResizeObserver(_o),Eh=new IntersectionObserver(E=>{Ft=E[0].isIntersecting,Ft?Lt(3):en()});return Ah.observe(Mn),Eh.observe(Mn),_o(),li(Math.max(0,ae.findIndex(E=>E.id===e.step)),!0),{shape:c,steps:ae.map(E=>E.id),go:E=>li(typeof E=="string"?ae.findIndex(L=>L.id===E):E),play:bh,day:E=>{tt=Q=E,Oe(E),xs(),Lt(3)},sun:E=>{yn.v=E,_e(E),Lt(3)},choose:ph,step:()=>ae[K].id,walk:E=>Qi(E),enter:bo,eye:Ot,ready:()=>S||T.n>=T.N&&!af(),shot(E,L=1200,$=800,gt){let Rt=K,It=x.getPixelRatio(),St=ae.findIndex(jt=>jt.id===E);if(li(St<0?K:St,!0),gt?.hour&&_e(gt.hour),Wt.forEach(jt=>{jt[0]=jt[1]*(ae[K].gap||0)}),Q=tt,Oe(Q),x.setPixelRatio(1),x.setSize(L,$,!1),y.aspect=L/$,Cl(),fe.r=Fs(),Object.assign($t,fe),cancelAnimationFrame(Ct),Ct=0,vo(),cancelAnimationFrame(Ct),Ct=0,S)x.render(C,y,1);else{let jt=x.getDrawingBufferSize(new ce);T.size(jt.x,jt.y),Sr(!0)}let Xt=document.createElement("canvas");return Xt.width=L,Xt.height=$,Xt.getContext("2d").drawImage(R,0,0),x.setPixelRatio(It),_o(),li(Rt,!0),Xt},destroy(){qt=!0,en(),cancelAnimationFrame(Ct),Ah.disconnect(),Eh.disconnect(),document.removeEventListener("fullscreenchange",wh),removeEventListener("keydown",Th),document.documentElement.classList.remove("t3lock"),C.traverse(E=>{E.geometry?.dispose?.()}),H.dispose(),T?.dispose(),x.dispose(),x.forceContextLoss?.(),W.remove()}}}function g_(s,t,e={}){document.getElementById("t3css")||document.head.append(Nt("style",{id:"t3css",textContent:dh}));let n=e.lang==="en",i=(u,f)=>n?f:u,r=(t.imgs||[]).filter(u=>u.k==="draw"||u.k==="plan"),o=t.hid==="1"?[]:hh(t,e.lang),a=u=>{let f=Nt("div");return f.innerHTML=u.svg,f.firstChild},l=(u,f)=>{let _=Nt("a",{href:URL.createObjectURL(u),download:f});document.body.append(_),_.click(),_.remove(),setTimeout(()=>URL.revokeObjectURL(_.href),2e4)},h="VPD-"+(t.nameEn||"noksha").replace(/[^\w]+/g,"-"),c=async(u,f)=>{let _=u.textContent;u.disabled=!0,u.textContent=i("\u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7\u2026","Preparing\u2026");try{await f()}catch(p){console.error(p),u.textContent=i("\u09B9\u09B2\u09CB \u09A8\u09BE, \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09AA\u09C1\u09A8","Failed, tap again"),setTimeout(()=>{u.textContent=_},2500),u.disabled=!1;return}u.textContent=_,u.disabled=!1};function d(u){let f=[...r,...o],_=1,p=Nt("div",{c:"n3z"}),m=Nt("b"),x=()=>{let y=f[u];_=1;let g=y.svg?a(y):Nt("img",{src:y.src,alt:""});g.style.width="100%",p.replaceChildren(g),p.scrollTo(0,0),m.textContent=y.svg?`${y.no}  ${y.title}`:i("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing"),T.hidden=!y.svg},S=y=>{let g=p.firstChild,v=(p.scrollLeft+p.clientWidth/2)/p.scrollWidth,P=(p.scrollTop+p.clientHeight/2)/p.scrollHeight;_=cn(_*y,1,5),g.style.width=_*100+"%",p.scrollLeft=v*p.scrollWidth-p.clientWidth/2,p.scrollTop=P*p.scrollHeight-p.clientHeight/2},R=(y,g,v="",P)=>Nt("button",{type:"button",c:"t3a "+v,onclick:g,"aria-label":P},y),T=R(i("\u099B\u09AC\u09BF \u09A8\u09BE\u09AE\u09BE\u09A8","Save image"),y=>c(y.target,async()=>{let g=f[u],v=await Al(g.svg);l(await new Promise(P=>v.toBlob(P,"image/png")),`${h}-${g.no}.png`)})),C=Nt("dialog",{c:"n3d"},Nt("header",{},m,R(i("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close"),()=>C.close())),p,Nt("footer",{},R(i("\u0986\u0997\u09C7","Back"),()=>{u=(u+f.length-1)%f.length,x()}),R("\u2212",()=>S(1/1.5),"",i("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Zoom out")),R("+",()=>S(1.5),"",i("\u09AC\u09A1\u09BC \u0995\u09B0\u09C1\u09A8","Zoom in")),T,R(i("\u09AA\u09B0\u09C7","Next"),()=>{u=(u+1)%f.length,x()},"p")));C.addEventListener("close",()=>{C.remove(),document.documentElement.classList.remove("t3lock")}),document.body.append(C),C.showModal(),document.documentElement.classList.add("t3lock"),x(),innerWidth<700&&setTimeout(()=>{S(2.1),p.scrollLeft=0,p.scrollTop=0},60)}return s.replaceChildren(Nt("div",{c:"n3g"},r.map((u,f)=>Nt("button",{type:"button",onclick:()=>d(f)},Nt("img",{src:u.src,alt:"",loading:"lazy"}),Nt("span",{},i("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing")))),o.map((u,f)=>Nt("button",{type:"button",onclick:()=>d(r.length+f)},a(u),Nt("span",{},u.title)))),o.length?Nt("div",{c:"n3b"},Nt("button",{type:"button",c:"n3p",onclick:u=>c(u.target,async()=>l(await uh(o),h+".pdf"))},i("\u09B8\u09AC \u09A8\u0995\u09B6\u09BE PDF-\u098F \u09A8\u09BE\u09AE\u09BE\u09A8","Save all drawings as PDF"))):""),{list:o}}window.VPD3D={fits:Pd,roofPlan:Ds,mount:m_,gallery:g_,sheets:hh,autoRooms:rh,toCanvas:Al,toPdf:uh,ok:d_,parse:Id,pub3:Dd,shape:yr,walls:ef,IMG:Cd,RAIL:Rd,ROOM:vr};})();
