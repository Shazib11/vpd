(()=>{var Ah=0,Gl=1,Eh=2;var hs=1,Rh=2,$s=3,Ki=0,en=1,$n=2,us=0,Xs=1,Vl=2,Hl=3,Wl=4,Ch=5;var ds=100,Ih=101,Ph=102,Lh=103,Dh=104,Nh=200,Uh=201,Fh=202,Oh=203,$l=204,Xl=205,Bh=206,kh=207,zh=208,Gh=209,Vh=210,Hh=211,Wh=212,$h=213,Xh=214,Ca=0,Ia=1,Pa=2,Ns=3,La=4,Da=5,Na=6,Ua=7,ql=0,qh=1,Yh=2,xi=0,Yl=1,Zl=2,Jl=3,Kl=4,jl=5,Ql=6,Ur=7;var tc=300,Ni=301,ji=302,Fr=303,Or=304,Fa=1e3,ci=1001,Oa=1002,Ve=1003,ro=1004;var ec=1005;var xn=1006,Zh=1007;var fs=1008;var Sn=1009,nc=1010,ic=1011,qs=1012,ao=1013,ni=1014,Ln=1015,ii=1016,oo=1017,lo=1018,ps=1020,sc=35902,rc=35899,ac=1021,oc=1022,si=1023,ui=1026,_i=1027,co=1028,ho=1029,Qi=1030,uo=1031;var fo=1033,Br=33776,kr=33777,zr=33778,Gr=33779,po=35840,mo=35841,go=35842,xo=35843,_o=36196,yo=37492,vo=37496,Mo=37488,bo=37489,Vr=37490,So=37491,wo=37808,To=37809,Ao=37810,Eo=37811,Ro=37812,Co=37813,Io=37814,Po=37815,Lo=37816,Do=37817,No=37818,Uo=37819,Fo=37820,Oo=37821,Bo=36492,ko=36494,zo=36495,Go=36283,Vo=36284,Hr=36285,Ho=36286;var ur=2300,Ba=2301,Aa=2302,Dl=2303,Nl=2400,Ul=2401,Fl=2402;var Jh=3200;var Wo=0,Kh=1,Ui="",an="srgb",dr="srgb-linear",fr="linear",Ee="srgb";var Ea=7680;var jh=519,Qh=512,tu=513,eu=514,lc=515,nu=516,iu=517,cc=518,hc=519,su=35044;var uc="300 es",Gn=2e3,Us=2001;function Ad(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Ed={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ed.Float16Array=Float16Array);function Rd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ru(){let s=Fs("canvas");return s.style.display="block",s}var Zc={},Os=null;function dc(...s){let t="THREE."+s.shift();Os?Os("log",t,...s):console.log(t,...s)}function au(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ne(...s){s=au(s);let t="THREE."+s.shift();if(Os)Os("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=au(s);let t="THREE."+s.shift();if(Os)Os("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function hi(...s){let t=s.join(" ");t in Zc||(Zc[t]=!0,ne(...s))}function ou(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var lu={[Ca]:Ca,[Pa]:Na,[La]:La,[Ns]:Da,[Ia]:Ia,[Na]:Pa,[Ua]:Ua,[Da]:Ns},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cl=Math.PI/180,ka=180/Math.PI;function Wr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[s&255]+hn[s>>8&255]+hn[s>>16&255]+hn[s>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function _e(s,t,e){return Math.max(t,Math.min(e,s))}function Cd(s,t){return(s%t+t)%t}function hl(s,t,e){return(1-e)*s+e*t}function $o(s){return Math.pow(2,Math.floor(Math.log2(s)))}function fc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Id(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Pd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=fc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var le=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],u=n[i+1],c=n[i+2],d=n[i+3],h=r[a+0],f=r[a+1],x=r[a+2],_=r[a+3];if(d!==_||l!==h||u!==f||c!==x){let p=l*h+u*f+c*x+d*_;p<0&&(h=-h,f=-f,x=-x,_=-_,p=-p);let m=1-o;if(p<.9995){let b=Math.acos(p),T=Math.sin(b);m=Math.sin(m*b)/T,o=Math.sin(o*b)/T,l=l*m+h*o,u=u*m+f*o,c=c*m+x*o,d=d*m+_*o}else{l=l*m+h*o,u=u*m+f*o,c=c*m+x*o,d=d*m+_*o;let b=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=b,u*=b,c*=b,d*=b}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],u=n[i+2],c=n[i+3],d=r[a],h=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+c*d+l*f-u*h,t[e+1]=l*x+c*h+u*d-o*f,t[e+2]=u*x+c*f+o*h-l*d,t[e+3]=c*x-o*d-l*h-u*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,u=o(n/2),c=o(i/2),d=o(r/2),h=l(n/2),f=l(i/2),x=l(r/2);switch(a){case"XYZ":this._x=h*c*d+u*f*x,this._y=u*f*d-h*c*x,this._z=u*c*x+h*f*d,this._w=u*c*d-h*f*x;break;case"YXZ":this._x=h*c*d+u*f*x,this._y=u*f*d-h*c*x,this._z=u*c*x-h*f*d,this._w=u*c*d+h*f*x;break;case"ZXY":this._x=h*c*d-u*f*x,this._y=u*f*d+h*c*x,this._z=u*c*x+h*f*d,this._w=u*c*d-h*f*x;break;case"ZYX":this._x=h*c*d-u*f*x,this._y=u*f*d+h*c*x,this._z=u*c*x-h*f*d,this._w=u*c*d+h*f*x;break;case"YZX":this._x=h*c*d+u*f*x,this._y=u*f*d+h*c*x,this._z=u*c*x-h*f*d,this._w=u*c*d-h*f*x;break;case"XZY":this._x=h*c*d-u*f*x,this._y=u*f*d-h*c*x,this._z=u*c*x+h*f*d,this._w=u*c*d+h*f*x;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],u=e[2],c=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-u)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(c-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+u)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-u)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+u)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,u=e._z,c=e._w;return this._x=n*c+a*o+i*u-r*l,this._y=i*c+a*l+r*o-n*u,this._z=r*c+a*u+n*l-i*o,this._w=a*c-n*o-i*l-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,u=2*(a*i-o*n),c=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*u+a*d-o*c,this.y=n+l*c+o*u-r*d,this.z=i+l*d+r*c-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ul.copy(this).projectOnVector(t),this.sub(ul)}reflect(t){return this.sub(ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(_e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new it,Jc=new Vn,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,u)}set(t,e,n,i,r,a,o,l,u){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],c=n[4],d=n[7],h=n[2],f=n[5],x=n[8],_=i[0],p=i[3],m=i[6],b=i[1],T=i[4],S=i[7],R=i[2],w=i[5],g=i[8];return r[0]=a*_+o*b+l*R,r[3]=a*p+o*T+l*w,r[6]=a*m+o*S+l*g,r[1]=u*_+c*b+d*R,r[4]=u*p+c*T+d*w,r[7]=u*m+c*S+d*g,r[2]=h*_+f*b+x*R,r[5]=h*p+f*T+x*w,r[8]=h*m+f*S+x*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8];return e*a*c-e*o*u-n*r*c+n*o*l+i*r*u-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8],d=c*a-o*u,h=o*l-c*r,f=u*r-a*l,x=e*d+n*h+i*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(i*u-c*n)*_,t[2]=(o*n-i*a)*_,t[3]=h*_,t[4]=(c*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*l-u*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+t,-i*u,i*l,-i*(-u*a+l*o)+o+e,0,0,1),this}scale(t,e){return hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(t,e)),this}rotate(t){return hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dl=new re,Kc=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jc=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){let s={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(i.r=Ii(i.r),i.g=Ii(i.g),i.b=Ii(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?fr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[dr]:{primaries:t,whitePoint:n,transfer:fr,toXYZ:Kc,fromXYZ:jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Kc,fromXYZ:jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),s}var xe=Ld();function Ii(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var _s,za=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_s===void 0&&(_s=Fs("canvas")),_s.width=t.width,_s.height=t.height;let i=_s.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=_s}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dd=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(fl(i[a].image)):r.push(fl(i[a]))}else r=fl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function fl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?za.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Nd=0,pl=new it,dn=class s extends di{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ci,i=ci,r=xn,a=fs,o=si,l=Sn,u=s.DEFAULT_ANISOTROPY,c=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Wr(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fa:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fa:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=tc;dn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=_e(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,u=l[0],c=l[4],d=l[8],h=l[1],f=l[5],x=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(c-h)<.01&&Math.abs(d-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+_)<.1&&Math.abs(x+p)<.1&&Math.abs(u+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(u+1)/2,S=(f+1)/2,R=(m+1)/2,w=(c+h)/4,g=(d+_)/4,A=(x+p)/4;return T>S&&T>R?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=w/n,r=g/n):S>R?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=w/i,r=A/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=g/r,i=A/r),this.set(n,i,r,e),this}let b=Math.sqrt((p-x)*(p-x)+(d-_)*(d-_)+(h-c)*(h-c));return Math.abs(b)<.001&&(b=1),this.x=(p-x)/b,this.y=(d-_)/b,this.z=(h-c)/b,this.w=Math.acos((u+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=_e(this.x,t.x,e.x),this.y=_e(this.y,t.y,e.y),this.z=_e(this.z,t.z,e.z),this.w=_e(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=_e(this.x,t,e),this.y=_e(this.y,t,e),this.z=_e(this.z,t,e),this.w=_e(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_e(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new dn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pr=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,r,a,o,l,u,c,d,h,f,x,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,u,c,d,h,f,x,_,p)}set(t,e,n,i,r,a,o,l,u,c,d,h,f,x,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=u,m[6]=c,m[10]=d,m[14]=h,m[3]=f,m[7]=x,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*c,f=a*d,x=o*c,_=o*d;e[0]=l*c,e[4]=-l*d,e[8]=u,e[1]=f+x*u,e[5]=h-_*u,e[9]=-o*l,e[2]=_-h*u,e[6]=x+f*u,e[10]=a*l}else if(t.order==="YXZ"){let h=l*c,f=l*d,x=u*c,_=u*d;e[0]=h+_*o,e[4]=x*o-f,e[8]=a*u,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=f*o-x,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*c,f=l*d,x=u*c,_=u*d;e[0]=h-_*o,e[4]=-a*d,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*c,e[9]=_-h*o,e[2]=-a*u,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*c,f=a*d,x=o*c,_=o*d;e[0]=l*c,e[4]=x*u-f,e[8]=h*u+_,e[1]=l*d,e[5]=_*u+h,e[9]=f*u-x,e[2]=-u,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*u,x=o*l,_=o*u;e[0]=l*c,e[4]=_-h*d,e[8]=x*d+f,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-u*c,e[6]=f*d+x,e[10]=h-_*d}else if(t.order==="XZY"){let h=a*l,f=a*u,x=o*l,_=o*u;e[0]=l*c,e[4]=-d,e[8]=u*c,e[1]=h*d+_,e[5]=a*c,e[9]=f*d-x,e[2]=x*d-f,e[6]=o*c,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ud,t,Fd)}lookAt(t,e,n){let i=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Gi.crossVectors(n,Rn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Gi.crossVectors(n,Rn)),Gi.normalize(),ta.crossVectors(Rn,Gi),i[0]=Gi.x,i[4]=ta.x,i[8]=Rn.x,i[1]=Gi.y,i[5]=ta.y,i[9]=Rn.y,i[2]=Gi.z,i[6]=ta.z,i[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],c=n[1],d=n[5],h=n[9],f=n[13],x=n[2],_=n[6],p=n[10],m=n[14],b=n[3],T=n[7],S=n[11],R=n[15],w=i[0],g=i[4],A=i[8],U=i[12],I=i[1],z=i[5],$=i[9],k=i[13],G=i[2],Z=i[6],rt=i[10],P=i[14],F=i[3],V=i[7],J=i[11],pt=i[15];return r[0]=a*w+o*I+l*G+u*F,r[4]=a*g+o*z+l*Z+u*V,r[8]=a*A+o*$+l*rt+u*J,r[12]=a*U+o*k+l*P+u*pt,r[1]=c*w+d*I+h*G+f*F,r[5]=c*g+d*z+h*Z+f*V,r[9]=c*A+d*$+h*rt+f*J,r[13]=c*U+d*k+h*P+f*pt,r[2]=x*w+_*I+p*G+m*F,r[6]=x*g+_*z+p*Z+m*V,r[10]=x*A+_*$+p*rt+m*J,r[14]=x*U+_*k+p*P+m*pt,r[3]=b*w+T*I+S*G+R*F,r[7]=b*g+T*z+S*Z+R*V,r[11]=b*A+T*$+S*rt+R*J,r[15]=b*U+T*k+S*P+R*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],u=t[13],c=t[2],d=t[6],h=t[10],f=t[14],x=t[3],_=t[7],p=t[11],m=t[15],b=l*f-u*h,T=o*f-u*d,S=o*h-l*d,R=a*f-u*c,w=a*h-l*c,g=a*d-o*c;return e*(_*b-p*T+m*S)-n*(x*b-p*R+m*w)+i*(x*T-_*R+m*g)-r*(x*S-_*w+p*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],u=t[6],c=t[10];return e*(a*c-o*u)-n*(r*c-o*l)+i*(r*u-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8],d=t[9],h=t[10],f=t[11],x=t[12],_=t[13],p=t[14],m=t[15],b=e*o-n*a,T=e*l-i*a,S=e*u-r*a,R=n*l-i*o,w=n*u-r*o,g=i*u-r*l,A=c*_-d*x,U=c*p-h*x,I=c*m-f*x,z=d*p-h*_,$=d*m-f*_,k=h*m-f*p,G=b*k-T*$+S*z+R*I-w*U+g*A;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/G;return t[0]=(o*k-l*$+u*z)*Z,t[1]=(i*$-n*k-r*z)*Z,t[2]=(_*g-p*w+m*R)*Z,t[3]=(h*w-d*g-f*R)*Z,t[4]=(l*I-a*k-u*U)*Z,t[5]=(e*k-i*I+r*U)*Z,t[6]=(p*S-x*g-m*T)*Z,t[7]=(c*g-h*S+f*T)*Z,t[8]=(a*$-o*I+u*A)*Z,t[9]=(n*I-e*$-r*A)*Z,t[10]=(x*w-_*S+m*b)*Z,t[11]=(d*S-c*w-f*b)*Z,t[12]=(o*U-a*z-l*A)*Z,t[13]=(e*z-n*U+i*A)*Z,t[14]=(_*T-x*R-p*b)*Z,t[15]=(c*R-d*T+h*b)*Z,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,u=r*a,c=r*o;return this.set(u*a+n,u*o-i*l,u*l+i*o,0,u*o+i*l,c*o+n,c*l-i*a,0,u*l-i*o,c*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,u=r+r,c=a+a,d=o+o,h=r*u,f=r*c,x=r*d,_=a*c,p=a*d,m=o*d,b=l*u,T=l*c,S=l*d,R=n.x,w=n.y,g=n.z;return i[0]=(1-(_+m))*R,i[1]=(f+S)*R,i[2]=(x-T)*R,i[3]=0,i[4]=(f-S)*w,i[5]=(1-(h+m))*w,i[6]=(p+b)*w,i[7]=0,i[8]=(x+T)*g,i[9]=(p-b)*g,i[10]=(1-(h+_))*g,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ys.set(i[0],i[1],i[2]).length(),o=ys.set(i[4],i[5],i[6]).length(),l=ys.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Kn.copy(this);let u=1/a,c=1/o,d=1/l;return Kn.elements[0]*=u,Kn.elements[1]*=u,Kn.elements[2]*=u,Kn.elements[4]*=c,Kn.elements[5]*=c,Kn.elements[6]*=c,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Gn,l=!1){let u=this.elements,c=2*r/(e-t),d=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(o===Gn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Us)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Gn,l=!1){let u=this.elements,c=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(o===Gn)x=-2/(a-r),_=-(a+r)/(a-r);else if(o===Us)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new it,Kn=new pe,Ud=new it(0,0,0),Fd=new it(1,1,1),Gi=new it,ta=new it,Rn=new it,Qc=new pe,th=new Vn,Pi=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],u=i[5],c=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var ks=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Od=0,eh=new it,vs=new Vn,Ti=new pe,ea=new it,rr=new it,Bd=new it,kd=new Vn,nh=new it(1,0,0),ih=new it(0,1,0),sh=new it(0,0,1),rh={type:"added"},zd={type:"removed"},Ms={type:"childadded",child:null},ml={type:"childremoved",child:null},gl=!0,xl=!0,bn=class s extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new it,e=new Pi,n=new Vn,i=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new re}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=gl,this.matrixWorldAutoUpdate=xl,this.matrixWorldNeedsUpdate=!1,this.layers=new ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.multiply(vs),this}rotateOnWorldAxis(t,e){return vs.setFromAxisAngle(t,e),this.quaternion.premultiply(vs),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(rr,ea,this.up):Ti.lookAt(ea,rr,this.up),this.quaternion.setFromRotationMatrix(Ti),i&&(Ti.extractRotation(i.matrixWorld),vs.setFromRotationMatrix(Ti),this.quaternion.premultiply(vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zd),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rh),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,Bd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let d=l[u];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),u=a(t.textures),c=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=i,n;function a(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),gl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),xl=t}};bn.DEFAULT_UP=new it(0,1,0);var tn=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(u,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),f=.02,x=.005;u.inputState.pinching&&h>f+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&h<=f-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function _l(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=an){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Cd(t,1),e=_e(e,0,1),n=_e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_l(a,r,t+1/3),this.g=_l(a,r,t),this.b=_l(a,r,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=an){function n(r){r!==void 0&&parseFloat(r)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=an){let n=cu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=an){return xe.workingToColorSpace(un.copy(this),t),Math.round(_e(un.r*255,0,255))*65536+Math.round(_e(un.g*255,0,255))*256+Math.round(_e(un.b*255,0,255))}getHexString(t=an){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(un.copy(this),e);let n=un.r,i=un.g,r=un.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,u,c=(o+a)/2;if(o===a)l=0,u=0;else{let d=a-o;switch(u=c<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(un.copy(this),e),t.r=un.r,t.g=un.g,t.b=un.b,t}getStyle(t=an){xe.workingToColorSpace(un.copy(this),t);let e=un.r,n=un.g,i=un.b;return t!==an?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(ss),jn.s===0&&(jn.h=ss.h),ss.s===0&&(ss.h=jn.h);let n=hl(jn.h,ss.h,e),i=hl(jn.s,ss.s,e),r=hl(jn.l,ss.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Jt;Jt.NAMES=cu;var mr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gs=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new it,Ai=new it,yl=new it,Ei=new it,bs=new it,Ss=new it,ah=new it,vl=new it,Ml=new it,bl=new it,Sl=new Pe,wl=new Pe,Tl=new Pe,gr=class s{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qn.subVectors(t,e),i.cross(Qn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Qn.subVectors(i,e),Ai.subVectors(n,e),yl.subVectors(t,e);let a=Qn.dot(Qn),o=Qn.dot(Ai),l=Qn.dot(yl),u=Ai.dot(Ai),c=Ai.dot(yl),d=a*u-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(u*l-o*c)*h,x=(a*c-o*l)*h;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Sl.setScalar(0),wl.setScalar(0),Tl.setScalar(0),Sl.fromBufferAttribute(t,e),wl.fromBufferAttribute(t,n),Tl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Sl,r.x),a.addScaledVector(wl,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(t,e,n,i){return Qn.subVectors(n,e),Ai.subVectors(t,e),Qn.cross(Ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Qn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;bs.subVectors(i,n),Ss.subVectors(r,n),vl.subVectors(t,n);let l=bs.dot(vl),u=Ss.dot(vl);if(l<=0&&u<=0)return e.copy(n);Ml.subVectors(t,i);let c=bs.dot(Ml),d=Ss.dot(Ml);if(c>=0&&d<=c)return e.copy(i);let h=l*d-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(bs,a);bl.subVectors(t,r);let f=bs.dot(bl),x=Ss.dot(bl);if(x>=0&&f<=x)return e.copy(r);let _=f*u-l*x;if(_<=0&&u>=0&&x<=0)return o=u/(u-x),e.copy(n).addScaledVector(Ss,o);let p=c*x-f*d;if(p<=0&&d-c>=0&&f-x>=0)return ah.subVectors(r,i),o=(d-c)/(d-c+(f-x)),e.copy(i).addScaledVector(ah,o);let m=1/(p+_+h);return a=_*m,o=h*m,e.copy(n).addScaledVector(bs,a).addScaledVector(Ss,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ar),ia.subVectors(this.max,ar),ws.subVectors(t.a,ar),Ts.subVectors(t.b,ar),As.subVectors(t.c,ar),!Al(Vd,ws,Ts,As,ia)))return!1;Vi.subVectors(Ts,ws),Hi.subVectors(As,Ts),rs.subVectors(ws,As);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-rs.z,rs.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,rs.z,0,-rs.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-rs.y,rs.x,0];return Al(e,ws,Ts,As,ia)?(sa.crossVectors(Vi,Hi),e=[sa.x,sa.y,sa.z],Al(e,ws,Ts,As,ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ri=[new it,new it,new it,new it,new it,new it,new it,new it],ti=new it,na=new fi,ws=new it,Ts=new it,As=new it,Vi=new it,Hi=new it,rs=new it,ar=new it,ia=new it,sa=new it,as=new it,Vd=[1,0,0,0,1,0,0,0,1];function Al(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){as.fromArray(s,r);let o=i.x*Math.abs(as.x)+i.y*Math.abs(as.y)+i.z*Math.abs(as.z),l=t.dot(as),u=e.dot(as),c=n.dot(as);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var Je=new it,ra=new le,Hd=0,Mn=class extends di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=su,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?fc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Id(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pd(t,this.array)}};var xr=class extends Mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var _r=class extends Mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qe=class extends Mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wd=new fi,or=new it,El=new it,$i=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(or,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(El)),this.expandByPoint(or.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$d=0,zn=new pe,Rl=new bn,Es=new it,Cn=new fi,lr=new fi,oi=new it,aa=new it,oa=new it,Hn=class s extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ad(t)?_r:xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new re().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,n){return zn.makeTranslation(t,e,n),this.applyMatrix4(zn),this}scale(t,e,n){return zn.makeScale(t,e,n),this.applyMatrix4(zn),this}lookAt(t){return Rl.lookAt(t),Rl.updateMatrix(),this.applyMatrix4(Rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(aa.addVectors(this.boundingBox.min,Cn.min),oa.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(aa),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(aa.addVectors(Cn.min,lr.min),oa.addVectors(Cn.max,lr.max),Cn.expandByPoint(aa),Cn.expandByPoint(oa)):(Cn.expandByPoint(lr.min),Cn.expandByPoint(lr.max))}Cn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)oi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(oi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)oi.fromBufferAttribute(o,u),l&&(Es.fromBufferAttribute(t,u),oi.add(Es)),i=Math.max(i,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new it,l[U]=new it;let c=new it,d=new it,h=new it,f=new le,x=new le,_=new le,p=new it,m=new it;function b(U,I,z){u[U]=u[I]=u[z]=1,c.fromBufferAttribute(n,U),d.fromBufferAttribute(n,I),h.fromBufferAttribute(n,z),f.fromBufferAttribute(r,U),x.fromBufferAttribute(r,I),_.fromBufferAttribute(r,z),d.sub(c),h.sub(c),x.sub(f),_.sub(f);let $=1/(x.x*_.y-_.x*x.y);isFinite($)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(h,-x.y).multiplyScalar($),m.copy(h).multiplyScalar(x.x).addScaledVector(d,-_.x).multiplyScalar($),o[U].add(p),o[I].add(p),o[z].add(p),l[U].add(m),l[I].add(m),l[z].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let U=0,I=T.length;U<I;++U){let z=T[U],$=z.start,k=z.count;for(let G=$,Z=Math.min(t.count,$+k);G<Z;G+=3)b(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new it,R=new it,w=new it,g=new it;function A(U){w.fromBufferAttribute(i,U),g.copy(w);let I=o[U];S.copy(I),S.sub(w.multiplyScalar(w.dot(I))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),R.crossVectors(g,I);let $=R.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,$)}for(let U=0,I=n.count;U<I;++U)u[U]&&A(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new it,r=new it,a=new it,o=new it,l=new it,u=new it,c=new it,d=new it;if(t)for(let h=0,f=t.count;h<f;h+=3){let x=t.getX(h+0),_=t.getX(h+1),p=t.getX(h+2);i.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),c.subVectors(a,r),d.subVectors(i,r),c.cross(d),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,p),o.add(c),l.add(c),u.add(c),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),c.subVectors(a,r),d.subVectors(i,r),c.cross(d),n.setXYZ(h+0,c.x,c.y,c.z),n.setXYZ(h+1,c.x,c.y,c.z),n.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(o,l){let u=o.array,c=o.itemSize,d=o.normalized,h=new u.constructor(l.length*c),f=0,x=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*c;for(let m=0;m<c;m++)h[x++]=u[f++]}return new Mn(h,c,d)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=t(l,n);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let c=0,d=u.length;c<d;c++){let h=u[c],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){let f=u[d];c.push(f.toJSON(t.data))}c.length>0&&(i[l]=c,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let u in i){let c=i[u];this.setAttribute(u,c.clone(e))}let r=t.morphAttributes;for(let u in r){let c=[],d=r[u];for(let h=0,f=d.length;h<f;h++)c.push(d[h].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,c=a.length;u<c;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Cl=new it,Xd=new it,qd=new re,ei=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Cl.subVectors(n,e).cross(Xd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Cl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qd.getNormalMatrix(t),i=this.coplanarPoint(Cl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yd=0,Xi=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Xs,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Xl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ci=new it,Il=new it,la=new it,ca=new it,yr=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Il.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(Il);let r=t.distanceTo(e)*.5,a=-this.direction.dot(la),o=ca.dot(this.direction),l=-ca.dot(la),u=ca.lengthSq(),c=Math.abs(1-a*a),d,h,f,x;if(c>0)if(d=a*l-o,h=a*o-l,x=r*c,d>=0)if(h>=-x)if(h<=x){let _=1/c;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+u}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+u;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+u;else h<=-x?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+u):h<=x?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+u):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+u);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Il).addScaledVector(la,h),f}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),i=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(n=(t.min.x-h.x)*u,i=(t.max.x-h.x)*u):(n=(t.max.x-h.x)*u,i=(t.min.x-h.x)*u),c>=0?(r=(t.min.y-h.y)*c,a=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,a=(t.min.y-h.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,x=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,b=n.y-a.y,T=n.z-a.z,S=Math.abs(l),R=Math.abs(u),w=Math.abs(c),g,A,U,I,z,$,k,G,Z,rt,P,F;if(S>=R&&S>=w?(U=l,$=d,Z=x,F=m,l>=0?(g=u,A=c,I=h,z=f,k=_,G=p,rt=b,P=T):(g=c,A=u,I=f,z=h,k=p,G=_,rt=T,P=b)):R>=w?(U=u,$=h,Z=_,F=b,u>=0?(g=c,A=l,I=f,z=d,k=p,G=x,rt=T,P=m):(g=l,A=c,I=d,z=f,k=x,G=p,rt=m,P=T)):(U=c,$=f,Z=p,F=T,c>=0?(g=l,A=u,I=d,z=h,k=x,G=_,rt=m,P=b):(g=u,A=l,I=h,z=d,k=_,G=x,rt=b,P=m)),U===0)return null;let V=g/U,J=A/U,pt=1/U,vt=I-V*$,ft=z-J*$,tt=k-V*Z,xt=G-J*Z,Et=rt-V*F,Lt=P-J*F,At=Et*xt-Lt*tt,Yt=vt*Lt-ft*Et,fe=tt*ft-xt*vt;if(i){if(At<0||Yt<0||fe<0)return null}else if((At<0||Yt<0||fe<0)&&(At>0||Yt>0||fe>0))return null;let Vt=At+Yt+fe;if(Vt===0)return null;let Zt=pt*(At*$+Yt*Z+fe*F);return(Vt>0?Zt<0:Zt>0)?null:this.at(Zt/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},oh=new pe,os=new yr,ha=new $i,lh=new it,ua=new it,da=new it,fa=new it,ch=new it,hh=new it,uh=new it,pa=new le,ma=new le,ga=new le,Pl=new Pe,xa=new Pe,dh=new it,_a=new it,Be=class extends bn{constructor(t=new Hn,e=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],a=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){xa.setScalar(0);for(let u=0,c=a.length;u<c;u++){let d=l[u];d!==0&&(Pl.fromBufferAttribute(a[u],e),o?xa.addScaledVector(Pl,d):xa.addScaledVector(Pl.sub(n),d))}n.add(xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(ha.containsPoint(os.origin)===!1&&(os.intersectSphere(ha,lh)===null||os.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(oh.copy(r).invert(),os.copy(t.ray).applyMatrix4(oh),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let p=h[x],m=a[p.materialIndex],b=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=b,R=T;S<R;S+=3){let w=o.getX(S),g=o.getX(S+1),A=o.getX(S+2);i=ya(this,m,t,n,u,c,d,w,g,A),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=x,m=_;p<m;p+=3){let b=o.getX(p),T=o.getX(p+1),S=o.getX(p+2);i=ya(this,a,t,n,u,c,d,b,T,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){let p=h[x],m=a[p.materialIndex],b=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=b,R=T;S<R;S+=3){let w=S,g=S+1,A=S+2;i=ya(this,m,t,n,u,c,d,w,g,A),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=x,m=_;p<m;p+=3){let b=p,T=p+1,S=p+2;i=ya(this,a,t,n,u,c,d,b,T,S),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Zd(s,t,e,n,i,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Ki,o),l===null)return null;_a.copy(o),_a.applyMatrix4(s.matrixWorld);let u=e.ray.origin.distanceTo(_a);return u<e.near||u>e.far?null:{distance:u,point:_a.clone(),object:s}}function ya(s,t,e,n,i,r,a,o,l,u){s.getVertexAttribute("position",o,ua),s.getVertexAttribute("position",l,da),s.getVertexAttribute("position",u,fa);let c=Zd(s,t,e,n,ua,da,fa,dh);if(c){let d=new it;gr.getBarycoord(dh,ua,da,fa,d),i&&(s.getVertexAttribute("uv",o,pa),s.getVertexAttribute("uv",l,ma),s.getVertexAttribute("uv",u,ga),c.uv=new le().addScaledVector(pa,d.x).addScaledVector(ma,d.y).addScaledVector(ga,d.z)),r&&(s.getVertexAttribute("uv1",o,pa),s.getVertexAttribute("uv1",l,ma),s.getVertexAttribute("uv1",u,ga),c.uv1=new le().addScaledVector(pa,d.x).addScaledVector(ma,d.y).addScaledVector(ga,d.z)),a&&(s.getVertexAttribute("normal",o,ch),s.getVertexAttribute("normal",l,hh),s.getVertexAttribute("normal",u,uh),c.normal=new it().addScaledVector(ch,d.x).addScaledVector(hh,d.y).addScaledVector(uh,d.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new it,materialIndex:0};gr.getNormal(ua,da,fa,h.normal),c.face=h,c.barycoord=d}return c}var vr=class extends dn{constructor(t=null,e=1,n=1,i,r,a,o,l,u=Ve,c=Ve,d,h){super(null,a,o,l,u,c,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends Mn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new pe,fh=new pe,va=[],ph=new fi,Jd=new pe,cr=new Be,hr=new $i,br=class extends Be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),ph.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(ph)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),hr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Rs),fh.multiplyMatrices(n,Rs),cr.matrixWorld=fh,cr.raycast(t,va);for(let a=0,o=va.length;a<o;a++){let l=va[a];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new vr(new Float32Array(i*this.count),i,this.count,co,Ln));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ls=new $i,Kd=new le(.5,.5),Ma=new it,qi=class{constructor(t=new ei,e=new ei,n=new ei,i=new ei,r=new ei,a=new ei){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],u=r[3],c=r[4],d=r[5],h=r[6],f=r[7],x=r[8],_=r[9],p=r[10],m=r[11],b=r[12],T=r[13],S=r[14],R=r[15];if(i[0].setComponents(u-a,f-c,m-x,R-b).normalize(),i[1].setComponents(u+a,f+c,m+x,R+b).normalize(),i[2].setComponents(u+o,f+d,m+_,R+T).normalize(),i[3].setComponents(u-o,f-d,m-_,R-T).normalize(),n)i[4].setComponents(l,h,p,S).normalize(),i[5].setComponents(u-l,f-h,m-p,R-S).normalize();else if(i[4].setComponents(u-l,f-h,m-p,R-S).normalize(),e===Gn)i[5].setComponents(u+l,f+h,m+p,R+S).normalize();else if(e===Us)i[5].setComponents(l,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){ls.center.set(0,0,0);let e=Kd.distanceTo(t.center);return ls.radius=.7071067811865476+e,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ma.x=i.normal.x>0?t.max.x:t.min.x,Ma.y=i.normal.y>0?t.max.y:t.min.y,Ma.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},mh=new pe,Ha=class s{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];mh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new qi),n[i].setFromProjectionMatrix(mh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new qi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Sr=class extends dn{constructor(t=[],e=Ni,n,i,r,a,o,l,u,c){super(t,e,n,i,r,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wr=class extends dn{constructor(t,e,n,i,r,a,o,l,u){super(t,e,n,i,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends dn{constructor(t,e,n=ni,i,r,a,o=Ve,l=Ve,u,c=ui,d=1){if(c!==ui&&c!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,r,a,o,l,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Tr=class extends Di{constructor(t,e=ni,n=Ni,i,r,a=Ve,o=Ve,l,u=ui){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,e,n,i,r,a,o,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},pi=class s extends Hn{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],c=[],d=[],h=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,i,a,2),x("x","z","y",1,-1,t,n,-e,i,a,3),x("x","y","z",1,-1,t,e,n,i,r,4),x("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new qe(u,3)),this.setAttribute("normal",new qe(c,3)),this.setAttribute("uv",new qe(d,2));function x(_,p,m,b,T,S,R,w,g,A,U){let I=S/g,z=R/A,$=S/2,k=R/2,G=w/2,Z=g+1,rt=A+1,P=0,F=0,V=new it;for(let J=0;J<rt;J++){let pt=J*z-k;for(let vt=0;vt<Z;vt++){let ft=vt*I-$;V[_]=ft*b,V[p]=pt*T,V[m]=G,u.push(V.x,V.y,V.z),V[_]=0,V[p]=0,V[m]=w>0?1:-1,c.push(V.x,V.y,V.z),d.push(vt/g),d.push(1-J/A),P+=1}}for(let J=0;J<A;J++)for(let pt=0;pt<g;pt++){let vt=h+pt+Z*J,ft=h+pt+Z*(J+1),tt=h+(pt+1)+Z*(J+1),xt=h+(pt+1)+Z*J;l.push(vt,ft,xt),l.push(ft,tt,xt),F+=6}o.addGroup(f,F,U),f+=F,h+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class s extends Hn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],u=new it,c=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*i;u.x=t*Math.cos(f),u.y=t*Math.sin(f),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[h]/t+1)/2,c.y=(a[h+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(o,3)),this.setAttribute("uv",new qe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var mi=class s extends Hn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),u=o+1,c=l+1,d=t/o,h=e/l,f=[],x=[],_=[],p=[];for(let m=0;m<c;m++){let b=m*h-a;for(let T=0;T<u;T++){let S=T*d-r;x.push(S,-b,0),_.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let T=b+u*m,S=b+u*(m+1),R=b+1+u*(m+1),w=b+1+u*m;f.push(T,S,w),f.push(S,R,w)}this.setIndex(f),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var cs=class s extends Hn{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,c=[],d=new it,h=new it,f=[],x=[],_=[],p=[];for(let m=0;m<=n;m++){let b=[],T=m/n,S=a+T*o,R=t*Math.cos(S),w=Math.sqrt(t*t-R*R),g=0;m===0&&a===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let A=0;A<=e;A++){let U=A/e,I=i+U*r;d.x=-w*Math.cos(I),d.y=R,d.z=w*Math.sin(I),x.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),p.push(U+g,1-T),b.push(u++)}c.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let T=c[m][b+1],S=c[m][b],R=c[m+1][b],w=c[m+1][b+1];(m!==0||a>0)&&f.push(T,S,w),(m!==n-1||l<Math.PI)&&f.push(S,R,w)}this.setIndex(f),this.setAttribute("position",new qe(x,3)),this.setAttribute("normal",new qe(_,3)),this.setAttribute("uv",new qe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ms(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(gh(i))i.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(gh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function fn(s){let t={};for(let e=0;e<s.length;e++){let n=ms(s[e]);for(let i in n)t[i]=n[i]}return t}function gh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function jd(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function pc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var hu={clone:ms,merge:fn},Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(i.value);break;case"v2":this.uniforms[n].value=new le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new it().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new re().fromArray(i.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wn=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wo,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $a=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xa=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ba(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Yi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qa=class extends Yi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nl,endingEnd:Nl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ul:r=t,o=2*e-n;break;case Fl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ul:a=t,l=2*n-e;break;case Fl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let u=(n-e)*.5,c=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,x=(n-e)/(i-e),_=x*x,p=_*x,m=-h*p+2*h*_-h*x,b=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*x+1,T=(-1-f)*p+(1.5+f)*_+.5*x,S=f*p-f*_;for(let R=0;R!==o;++R)r[R]=m*a[c+R]+b*a[u+R]+T*a[l+R]+S*a[d+R];return r}},Ya=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=(n-e)/(i-e),d=1-c;for(let h=0;h!==o;++h)r[h]=a[u+h]*d+a[l+h]*c;return r}},Za=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ja=class extends Yi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let x=(n-e)/(i-e),_=1-x;for(let p=0;p!==o;++p)r[p]=a[u+p]*_+a[l+p]*x;return r}let h=o*2,f=t-1;for(let x=0;x!==o;++x){let _=a[u+x],p=a[l+x],m=f*h+x*2,b=d[m],T=d[m+1],S=t*h+x*2,R=c[S],w=c[S+1],g=nf(n,e,b,R,i);r[x]=uu(g,_,T,w,p)}return r}};function uu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function ef(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function nf(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=uu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=ef(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ba(t.settings)&&(n.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ja(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break;case Dl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Aa;case this.InterpolantFactoryMethodBezier:return Dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ba(this.settings)&&(xh(this.settings.inTangents,t),xh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ba(this.settings)&&(_h(this.settings.inTangents,t),_h(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Rd(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){Qt("KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=t[o],c=t[o+1];if(u!==c&&(o!==1||u!==t[0]))if(i)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let x=0;x!==n;++x){let _=e[d+x];if(_!==e[h+x]||_!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)e[l+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ba(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function _h(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ba;var Zi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=ur;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}};Ka.prototype.ValueTypeName="color";var ja=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}};ja.prototype.ValueTypeName="number";var Qa=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),u=t*o;for(let c=u+o;u!==c;u+=4)Vn.slerpFlat(r,0,a,u-o,a,u,l);return r}},Rr=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Pn{constructor(t,e,n){super(t,e,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=ur;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var to=class extends Pn{constructor(t,e,n,i){super(t,e,n,i)}};to.prototype.ValueTypeName="vector";var Ra={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(yh(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!yh(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function yh(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var eo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&i.onStart!==void 0&&i.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){let d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=u.length;d<h;d+=2){let f=u[d],x=u[d+1];if(f.global&&(f.lastIndex=0),f.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},du=new eo,Vs=class{constructor(t){this.manager=t!==void 0?t:du,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Is=new WeakMap,no=class extends Vs{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Ra.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Is.get(a);d===void 0&&(d=[],Is.set(a,d)),d.push({onLoad:e,onError:i})}return a}let o=Fs("img");function l(){c(),e&&e(this);let d=Is.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Is.delete(this),r.manager.itemEnd(t)}function u(d){c(),i&&i(d),Ra.remove(`image:${t}`);let h=Is.get(this)||[];for(let f=0;f<h.length;f++){let x=h[f];x.onError&&x.onError(d)}Is.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ra.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Cr=class extends Vs{constructor(t){super(t)}load(t,e,n,i){let r=new dn,a=new no(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}},Ir=class extends bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pr=class extends Ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ll=new pe,vh=new it,Mh=new it,io=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),Mh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Mh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ll.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ll,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,u=i?i.y/r.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),e.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sa=new it,wa=new Vn,li=new it,Lr=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sa,wa,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,wa,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Sa,wa,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sa,wa,li.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Wi=new it,bh=new le,Sh=new le,gn=class extends Lr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,bh,Sh),e.subVectors(Sh,bh)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(cl*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/u,i*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Dr=class extends Lr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ol=class extends io{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nr=class extends Ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new Ol}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ps=-90,Ls=1,Hs=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(Ps,Ls,t,e);i.layers=this.layers,this.add(i);let r=new gn(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let a=new gn(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let o=new gn(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let l=new gn(Ps,Ls,t,e);l.layers=this.layers,this.add(l);let u=new gn(Ps,Ls,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let u of e)this.remove(u);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,c]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(d,h,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},so=class extends gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mc="\\[\\]\\.:\\/",sf=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",rf="[^"+mc.replace("\\.","")+"]",af=/((?:WC+[\/:])*)/.source.replace("WC",gc),of=/(WCOD+)?/.source.replace("WCOD",rf),lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),cf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),hf=new RegExp("^"+af+of+lf+cf+"$"),uf=["material","materials","bones","map"],Ta=["__proto__","constructor","prototype"],Bl=class{constructor(t,e,n){let i=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sf,"")}static parseTrackName(t){let e=hf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);uf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ta.includes(n)||Ta.includes(e.objectIndex)||Ta.includes(i)||Ta.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[i];if(a===void 0){let u=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Bl;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gx=new Float32Array(1);var wh=new pe,Ws=class{constructor(t,e,n=0,i=1/0){this.ray=new yr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wh),this}intersectObject(t,e=!0,n=[]){return kl(t,this,n,e),n.sort(Th),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)kl(t[i],this,n,e);return n.sort(Th),n}};function Th(s,t){return s.distance-t.distance}function kl(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)kl(r[a],t,e,!0)}}var zl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};function xc(s,t,e,n){let i=df(n);switch(e){case ac:return s*t;case co:return s*t/i.components*i.byteLength;case ho:return s*t/i.components*i.byteLength;case Qi:return s*t*2/i.components*i.byteLength;case uo:return s*t*2/i.components*i.byteLength;case oc:return s*t*3/i.components*i.byteLength;case si:return s*t*4/i.components*i.byteLength;case fo:return s*t*4/i.components*i.byteLength;case Br:case kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case zr:case Gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:case xo:return Math.max(s,16)*Math.max(t,8)/4;case po:case go:return Math.max(s,8)*Math.max(t,8)/2;case _o:case yo:case Mo:case bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case vo:case Vr:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Co:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Po:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Do:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Bo:case ko:case zo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Go:case Vo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Hr:case Ho:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function df(s){switch(s){case Sn:case nc:return{byteLength:1,components:1};case qs:case ic:case ii:return{byteLength:2,components:1};case oo:case lo:return{byteLength:2,components:4};case ni:case ao:case Ln:return{byteLength:4,components:1};case sc:case rc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Nu(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function pf(s){let t=new WeakMap;function e(l,u){let c=l.array,d=l.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(u,f),s.bufferData(u,c,d),l.onUploadCallback();let x;if(c instanceof Float32Array)x=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=s.HALF_FLOAT;else if(c instanceof Uint16Array)x=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=s.SHORT;else if(c instanceof Uint32Array)x=s.UNSIGNED_INT;else if(c instanceof Int32Array)x=s.INT;else if(c instanceof Int8Array)x=s.BYTE;else if(c instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,u,c){let d=u.array,h=u.updateRanges;if(s.bindBuffer(c,l),h.length===0)s.bufferSubData(c,0,d);else{h.sort(i);let f=0;for(let x=1;x<h.length;x++){let _=h[f],p=h[x];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,h[f]=p)}h.length=f+1;for(let x=0,_=h.length;x<_;x++){let p=h[x];s.bufferSubData(c,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}u.clearUpdateRanges()}u.onUploadCallback()}function i(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(s.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,u),c.version=l.version}}return{get:r,remove:a,update:o}}var mf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gf=`#ifdef USE_ALPHAHASH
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
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mf=`#ifdef USE_AOMAP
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
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sf=`#ifdef USE_BATCHING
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
#endif`,wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,Cf=`#ifdef USE_BUMPMAP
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
#endif`,If=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ff=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bf=`#define PI 3.141592653589793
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
} // validated`,kf=`vec3 transformedNormal = objectNormal;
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
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Kf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ep=`#ifdef USE_GRADIENTMAP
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
}`,np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ap=`#ifdef USE_ANISOTROPY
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
#endif`,op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,up=`PhysicalMaterial material;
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
#endif`,dp=`uniform sampler2D dfgLUT;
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
}`,fp=`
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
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
#endif`,mp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,Tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ip=`#ifdef USE_MORPHTARGETS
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
#endif`,Pp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Op=`#ifdef USE_NORMALMAP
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
#endif`,Bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$p=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qp=`float getShadowMask() {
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
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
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
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,am=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,om=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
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
#endif`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform float backgroundBlurriness;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,Mm=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,Em=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Im=`#define LAMBERT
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
}`,Pm=`#define LAMBERT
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
}`,Lm=`#define MATCAP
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
}`,Dm=`#define MATCAP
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
}`,Nm=`#define NORMAL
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
}`,Um=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Om=`#define PHONG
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
}`,Bm=`#define STANDARD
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
}`,km=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,Gm=`#define TOON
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
}`,Vm=`uniform float size;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,$m=`uniform vec3 color;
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
}`,Xm=`uniform float rotation;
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
}`,qm=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:mf,alphahash_pars_fragment:gf,alphamap_fragment:xf,alphamap_pars_fragment:_f,alphatest_fragment:yf,alphatest_pars_fragment:vf,aomap_fragment:Mf,aomap_pars_fragment:bf,batching_pars_vertex:Sf,batching_vertex:wf,begin_vertex:Tf,beginnormal_vertex:Af,bsdfs:Ef,iridescence_fragment:Rf,bumpmap_pars_fragment:Cf,clipping_planes_fragment:If,clipping_planes_pars_fragment:Pf,clipping_planes_pars_vertex:Lf,clipping_planes_vertex:Df,color_fragment:Nf,color_pars_fragment:Uf,color_pars_vertex:Ff,color_vertex:Of,common:Bf,defaultnormal_vertex:kf,displacementmap_pars_vertex:zf,displacementmap_vertex:Gf,emissivemap_fragment:Vf,emissivemap_pars_fragment:Hf,colorspace_fragment:Wf,colorspace_pars_fragment:$f,envmap_fragment:Xf,envmap_common_pars_fragment:qf,envmap_pars_fragment:Yf,envmap_pars_vertex:Zf,envmap_physical_pars_fragment:ap,envmap_vertex:Jf,fog_vertex:Kf,fog_pars_vertex:jf,fog_fragment:Qf,fog_pars_fragment:tp,gradientmap_pars_fragment:ep,lightmap_pars_fragment:np,lights_lambert_fragment:ip,lights_lambert_pars_fragment:sp,lights_pars_begin:rp,lights_toon_fragment:op,lights_toon_pars_fragment:lp,lights_phong_fragment:cp,lights_phong_pars_fragment:hp,lights_physical_fragment:up,lights_physical_pars_fragment:dp,lights_fragment_begin:fp,lights_fragment_maps:pp,lights_fragment_end:mp,lightprobes_pars_fragment:gp,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:_p,logdepthbuf_pars_vertex:yp,logdepthbuf_vertex:vp,map_fragment:Mp,map_pars_fragment:bp,map_particle_fragment:Sp,map_particle_pars_fragment:wp,metalnessmap_fragment:Tp,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Ep,morphcolor_vertex:Rp,morphnormal_vertex:Cp,morphtarget_pars_vertex:Ip,morphtarget_vertex:Pp,normal_fragment_begin:Lp,normal_fragment_maps:Dp,normal_pars_fragment:Np,normal_pars_vertex:Up,normal_vertex:Fp,normalmap_pars_fragment:Op,clearcoat_normal_fragment_begin:Bp,clearcoat_normal_fragment_maps:kp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Gp,opaque_fragment:Vp,packing:Hp,premultiplied_alpha_fragment:Wp,project_vertex:$p,dithering_fragment:Xp,dithering_pars_fragment:qp,roughnessmap_fragment:Yp,roughnessmap_pars_fragment:Zp,shadowmap_pars_fragment:Jp,shadowmap_pars_vertex:Kp,shadowmap_vertex:jp,shadowmask_pars_fragment:Qp,skinbase_vertex:tm,skinning_pars_vertex:em,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:sm,specularmap_pars_fragment:rm,tonemapping_fragment:am,tonemapping_pars_fragment:om,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:hm,uv_pars_vertex:um,uv_vertex:dm,worldpos_vertex:fm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:xm,cube_vert:_m,cube_frag:ym,depth_vert:vm,depth_frag:Mm,distance_vert:bm,distance_frag:Sm,equirect_vert:wm,equirect_frag:Tm,linedashed_vert:Am,linedashed_frag:Em,meshbasic_vert:Rm,meshbasic_frag:Cm,meshlambert_vert:Im,meshlambert_frag:Pm,meshmatcap_vert:Lm,meshmatcap_frag:Dm,meshnormal_vert:Nm,meshnormal_frag:Um,meshphong_vert:Fm,meshphong_frag:Om,meshphysical_vert:Bm,meshphysical_frag:km,meshtoon_vert:zm,meshtoon_frag:Gm,points_vert:Vm,points_frag:Hm,shadow_vert:Wm,shadow_frag:$m,sprite_vert:Xm,sprite_frag:qm},qr=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Sr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pi(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:us});r.uniforms.tEquirect.value=e;let a=new Be(i,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=xn),new Hs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Yo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new Be(new pi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ni||t.mapping===ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=pu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zo(s,t,e){return new qr(s,{minFilter:fs,generateMipmaps:t,type:ii,colorSpace:dr,depthBuffer:e})}function Js(s,t,e){return new gi({name:s,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:en,blending:us,depthTest:!1,depthWrite:!1})}function fu(s){return Js(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pu(s){return Js(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ym=256,mu=256,Zm=512,vc=class{constructor(t){this._cubeMapGenerator=new Yo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,a=Math.min(Math.max($o(6/r),16),Ym),o=Math.min(2*a,mu),l=2/o,u=2/a,c=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Zo(a,!1,!1),n.texture.minFilter=xn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jm());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ni||t.mapping===ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($o(i),mu),Zm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jm(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var kt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},vi={basic:{uniforms:fn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:fn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:fn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:fn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:fn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:fn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:fn([kt.points,kt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:fn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:fn([kt.common,kt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:fn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:fn([kt.sprite,kt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:fn([kt.common,kt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:fn([kt.lights,kt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};vi.physical={uniforms:fn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Xo={r:0,b:0,g:0},Km=new pe,Uu=new re;Uu.set(-1,0,0,0,1,0,0,0,1);function jm(s,t,e,n,i,r){let a=new Jt(0),o=i===!0?0:1,l,u,c=null,d=0,h=null,f=new WeakMap,x=null;function _(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let g=w.mapping;(g===Ni||g===ji||g===Fr||g===Or)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(R):w=t.get(w)}return w}function p(R){let w=R.background,g=f.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(R,g));let A=R.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==A){let U=w.image;if(!(U&&(w.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;x===null&&(x=new vc(s)),g.renderTarget=x.fromTexture(w,A,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=A}return g.renderTarget.texture}function m(R){let w=!1,g=_(R);g===null?T(a,o):g&&g.isColor&&(T(g,1),w=!0);let A=s.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(R,w){let g=_(w);g&&g.isCubeTexture?(u===void 0&&(u=new Be(new pi(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:ms(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,U,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Uu),u.material.toneMapped=xe.getTransfer(g.colorSpace)!==Ee,(c!==g||d!==g.version||h!==s.toneMapping)&&(u.material.needsUpdate=!0,c=g,d=g.version,h=s.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Be(new mi(2,2),new gi({name:"BackgroundMaterial",uniforms:ms(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=xe.getTransfer(g.colorSpace)!==Ee,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||d!==g.version||h!==s.toneMapping)&&(l.material.needsUpdate=!0,c=g,d=g.version,h=s.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,w){R.getRGB(Xo,pc(s)),e.buffers.color.setClear(Xo.r,Xo.g,Xo.b,w,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,T(a,o)},render:m,addToRenderList:b,dispose:S}}function Qm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(z,$,k,G,Z){let rt=!1,P=d(z,G,k,$);r!==P&&(r=P,u(r.object)),rt=f(z,G,k,Z),rt&&x(z,G,k,Z),Z!==null&&t.update(Z,s.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,S(z,$,k,G),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return s.createVertexArray()}function u(z){return s.bindVertexArray(z)}function c(z){return s.deleteVertexArray(z)}function d(z,$,k,G){let Z=G.wireframe===!0,rt=n[$.id];rt===void 0&&(rt={},n[$.id]=rt);let P=z.isInstancedMesh===!0?z.id:0,F=rt[P];F===void 0&&(F={},rt[P]=F);let V=F[k.id];V===void 0&&(V={},F[k.id]=V);let J=V[Z];return J===void 0&&(J=h(l()),V[Z]=J),J}function h(z){let $=[],k=[],G=[];for(let Z=0;Z<e;Z++)$[Z]=0,k[Z]=0,G[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:k,attributeDivisors:G,object:z,attributes:{},index:null}}function f(z,$,k,G){let Z=r.attributes,rt=$.attributes,P=0,F=k.getAttributes();for(let V in F)if(F[V].location>=0){let pt=Z[V],vt=rt[V];if(vt===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(vt=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(vt=z.instanceColor)),pt===void 0||pt.attribute!==vt||vt&&pt.data!==vt.data)return!0;P++}return r.attributesNum!==P||r.index!==G}function x(z,$,k,G){let Z={},rt=$.attributes,P=0,F=k.getAttributes();for(let V in F)if(F[V].location>=0){let pt=rt[V];pt===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(pt=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(pt=z.instanceColor));let vt={};vt.attribute=pt,pt&&pt.data&&(vt.data=pt.data),Z[V]=vt,P++}r.attributes=Z,r.attributesNum=P,r.index=G}function _(){let z=r.newAttributes;for(let $=0,k=z.length;$<k;$++)z[$]=0}function p(z){m(z,0)}function m(z,$){let k=r.newAttributes,G=r.enabledAttributes,Z=r.attributeDivisors;k[z]=1,G[z]===0&&(s.enableVertexAttribArray(z),G[z]=1),Z[z]!==$&&(s.vertexAttribDivisor(z,$),Z[z]=$)}function b(){let z=r.newAttributes,$=r.enabledAttributes;for(let k=0,G=$.length;k<G;k++)$[k]!==z[k]&&(s.disableVertexAttribArray(k),$[k]=0)}function T(z,$,k,G,Z,rt,P){P===!0?s.vertexAttribIPointer(z,$,k,Z,rt):s.vertexAttribPointer(z,$,k,G,Z,rt)}function S(z,$,k,G){_();let Z=G.attributes,rt=k.getAttributes(),P=$.defaultAttributeValues;for(let F in rt){let V=rt[F];if(V.location>=0){let J=Z[F];if(J===void 0&&(F==="instanceMatrix"&&z.instanceMatrix&&(J=z.instanceMatrix),F==="instanceColor"&&z.instanceColor&&(J=z.instanceColor)),J!==void 0){let pt=J.normalized,vt=J.itemSize,ft=t.get(J);if(ft===void 0)continue;let tt=ft.buffer,xt=ft.type,Et=ft.bytesPerElement,Lt=xt===s.INT||xt===s.UNSIGNED_INT||J.gpuType===ao;if(J.isInterleavedBufferAttribute){let At=J.data,Yt=At.isInterleavedBuffer===!0?At.stride:At.itemSize,fe=J.offset;if(At.isInstancedInterleavedBuffer||At.isInstancedBufferAttribute){for(let Vt=0;Vt<V.locationSize;Vt++)m(V.location+Vt,At.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=At.meshPerAttribute*At.count)}else for(let Vt=0;Vt<V.locationSize;Vt++)p(V.location+Vt);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let Vt=0;Vt<V.locationSize;Vt++)T(V.location+Vt,vt/V.locationSize,xt,pt,Yt*Et,(fe+vt/V.locationSize*Vt)*Et,Lt)}else{if(J.isInstancedBufferAttribute){for(let At=0;At<V.locationSize;At++)m(V.location+At,J.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let At=0;At<V.locationSize;At++)p(V.location+At);s.bindBuffer(s.ARRAY_BUFFER,tt);for(let At=0;At<V.locationSize;At++)T(V.location+At,vt/V.locationSize,xt,pt,vt*Et,vt/V.locationSize*At*Et,Lt)}}else if(P!==void 0){let pt=P[F];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(V.location,pt);break;case 3:s.vertexAttrib3fv(V.location,pt);break;case 4:s.vertexAttrib4fv(V.location,pt);break;default:s.vertexAttrib1fv(V.location,pt)}}}}b()}function R(){U();for(let z in n){let $=n[z];for(let k in $){let G=$[k];for(let Z in G){let rt=G[Z];for(let P in rt)c(rt[P].object),delete rt[P];delete G[Z]}}delete n[z]}}function w(z){if(n[z.id]===void 0)return;let $=n[z.id];for(let k in $){let G=$[k];for(let Z in G){let rt=G[Z];for(let P in rt)c(rt[P].object),delete rt[P];delete G[Z]}}delete n[z.id]}function g(z){for(let $ in n){let k=n[$];for(let G in k){let Z=k[G];if(Z[z.id]===void 0)continue;let rt=Z[z.id];for(let P in rt)c(rt[P].object),delete rt[P];delete Z[z.id]}}}function A(z){for(let $ in n){let k=n[$],G=z.isInstancedMesh===!0?z.id:0,Z=k[G];if(Z!==void 0){for(let rt in Z){let P=Z[rt];for(let F in P)c(P[F].object),delete P[F];delete Z[rt]}delete k[G],Object.keys(k).length===0&&delete n[$]}}}function U(){I(),a=!0,r!==i&&(r=i,u(r.object))}function I(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:U,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:A,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:p,disableUnusedAttributes:b}}function tg(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,c){c!==0&&(s.drawArraysInstanced(n,l,u,c),e.update(u,n,c))}function o(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,c);let h=0;for(let f=0;f<c;f++)h+=u[f];e.update(h,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function eg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(g){return!(g!==si&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let A=g===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Sn&&g!==Ln&&!A&&n.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",c=l(u);c!==u&&(ne("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:S,maxSamples:R,samples:w}}function ng(s){let t=this,e=null,n=0,i=!1,r=!1,a=new ei,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=c(d,h,0)},this.setState=function(d,h,f){let x=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!i||x===null||x.length===0||r&&!p)r?c(null):u();else{let b=r?0:n,T=b*4,S=m.clippingState||null;l.value=S,S=c(x,h,T,f);for(let R=0;R!==T;++R)S[R]=e[R];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,h,f,x){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,x!==!0||p===null){let m=f+_*4,b=h.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,S=f;T!==_;++T,S+=4)a.copy(d[T]).applyMatrix4(b,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var gu=256,ig=3,sg=20,Fu=256,Ou=16,rg=3,ag=new it,og=new Jt,Zs=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=ag}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(og));let p=new Hs(n,i,c);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=x,t.background=_,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gu,$o(t))}_fromTexture(t,e){t.mapping===Ni||t.mapping===ji?this._setSize(t.image.length===0?gu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zo(t,!1,!1),n=Math.log2(t)-ig;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lg(),this._integrationMaterial=cg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ou);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-rg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Fu*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hg());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function lg(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fu}u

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
	`)}function cg(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ou}},`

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
	`)}function hg(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sg}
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
	`)}function ug(s){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Fr||f===Or)if(t.has(h)){let x=t.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let _=new qr(x.height);return _.fromEquirectangularTexture(s,h),t.set(h,_),h.addEventListener("dispose",u),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,x=f===Fr||f===Or,_=f===Ni||f===ji;if(x||_){let p=e.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Zs(s)),p=x?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let b=h.image;return x&&b&&b.height>0||_&&b&&l(b)?(n===null&&(n=new Zs(s)),p=x?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",c),p.texture):null}}}return h}function o(h,f){return f===Fr?h.mapping=Ni:f===Or&&(h.mapping=ji),h}function l(h){let f=0,x=6;for(let _=0;_<x;_++)h[_]!==void 0&&f++;return f===x}function u(h){let f=h.target;f.removeEventListener("dispose",u);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function c(h){let f=h.target;f.removeEventListener("dispose",c);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function dg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&hi("WebGLRenderer: "+n+" extension not supported."),i}}}function fg(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(x=>delete i[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let p in x.attributes)t.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete i[x.id],a.unregister(x);let _=r.get(x);_&&(t.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function u(x,_){return i[_.id]!==void 0||(_.addEventListener("dispose",o),i[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function c(x){let _=x.attributes;for(let p in _)t.update(_[p],s.ARRAY_BUFFER)}function d(x){let _=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let b=_!==null?_.count:p.count-1,T=p.count>=65535?_r:xr,S=new T(Math.ceil(b/3)*6,1),R=S.array;if(_!==null){let g=_.array;m=_.version;for(let A=0,U=0;A<b;A+=3){let I=g[A+0],z=g[A+1],$=g[A+2];R[U++]=I,R[U++]=z,R[U++]=z,R[U++]=$,R[U++]=$,R[U++]=I}}else{m=p.version;for(let g=0,A=0;g<b;g+=3){let U=g+0,I=g+1,z=g+2;R[A++]=U,R[A++]=I,R[A++]=I,R[A++]=z,R[A++]=z,R[A++]=U}}S.version=m;let w=r.get(x);w&&t.remove(w),r.set(x,S)}function h(x){let _=r.get(x);if(_){let p=x.index;p!==null&&_.version<p.version&&d(x)}else d(x);return r.get(x)}function f(){for(let x in i){let _=i[x].deref();_!==void 0&&l(_)}}return{get:u,update:c,getWireframeAttribute:h,dispose:f}}function pg(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){s.drawElements(n,h,r,d*a),e.update(h,n,1)}function u(d,h,f){f!==0&&(s.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function c(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=h[p];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function mg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function gg(s,t,e){let n=new WeakMap,i=new Pe;function r(a,o,l){let u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,h=n.get(o);if(h===void 0||h.count!==d){let U=function(){g.dispose(),n.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],T=0;f===!0&&(T=1),x===!0&&(T=2),_===!0&&(T=3);let S=o.attributes.position.count*T,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let w=new Float32Array(S*R*4*d),g=new pr(w,S,R,d);g.type=Ln,g.needsUpdate=!0;let A=T*4;for(let I=0;I<d;I++){let z=p[I],$=m[I],k=b[I],G=S*R*4*I;for(let Z=0;Z<z.count;Z++){let rt=Z*A;f===!0&&(i.fromBufferAttribute(z,Z),w[G+rt+0]=i.x,w[G+rt+1]=i.y,w[G+rt+2]=i.z,w[G+rt+3]=0),x===!0&&(i.fromBufferAttribute($,Z),w[G+rt+4]=i.x,w[G+rt+5]=i.y,w[G+rt+6]=i.z,w[G+rt+7]=0),_===!0&&(i.fromBufferAttribute(k,Z),w[G+rt+8]=i.x,w[G+rt+9]=i.y,w[G+rt+10]=i.z,w[G+rt+11]=k.itemSize===4?i.w:1)}}h={count:d,texture:g,size:new le(S,R)},n.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<u.length;_++)f+=u[_];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",x),l.getUniforms().setValue(s,"morphTargetInfluences",u)}l.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function xg(s,t,e,n,i){let r=new WeakMap;function a(u){let c=i.render.frame,d=u.geometry,h=t.get(u,d);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==c&&(e.update(u.instanceMatrix,s.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,s.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){let f=u.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var _g={[Yl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[Kl]:"ACES_FILMIC_TONE_MAPPING",[Ql]:"AGX_TONE_MAPPING",[Ur]:"NEUTRAL_TONE_MAPPING",[jl]:"CUSTOM_TONE_MAPPING"};function yg(s,t,e,n,i,r){let a=new In(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new Hn;c.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new qe([0,2,0,0,2,0],2));let d=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Be(c,d),f=new Dr(-1,1,1,-1,0,1),x=null,_=null,p=!1,m,b=null,T=[],S=!1,R=performance.now();this.setSize=function(w,g){a.setSize(w,g),o!==null&&o.setSize(w,g),l!==null&&l.setSize(w,g);for(let A=0;A<T.length;A++){let U=T[A];U.setSize&&U.setSize(w,g)}},this.setEffects=function(w){T=w,S=T.length>0&&T[0].isRenderPass===!0;let g=a.width,A=a.height;T.length>0&&o===null&&(o=new In(g,A,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new In(g,A,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let U=i===!0&&T.some(I=>I.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&u===null&&(u=new Di(g,A),r===!0&&(u.format=_i,u.type=ps)),a.dispose(),a.depthTexture=U?u:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let I=0;I<T.length;I++){let z=T[I];z.setSize&&z.setSize(g,A),U&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(u)}},this.begin=function(w,g){if(p||w.toneMapping===xi&&T.length===0)return!1;if(b=g,g!==null){let A=g.width,U=g.height;(a.width!==A||a.height!==U)&&this.setSize(A,U)}return S===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=xi,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=m,p=!0;let g=performance.now(),A=(g-R)/1e3;R=g;let U=a,I=o;for(let z=0;z<T.length;z++){let $=T[z];$.enabled!==!1&&($.render(w,I,U,A),$.needsSwap!==!1&&(U=I,I=I===o?l:o))}if(x!==w.outputColorSpace||_!==w.toneMapping){x=w.outputColorSpace,_=w.toneMapping,d.defines={},xe.getTransfer(x)===Ee&&(d.defines.SRGB_TRANSFER="");let z=_g[_];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=U.texture,w.setRenderTarget(b),w.render(h,f),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),d.dispose()}}var Bu=new dn,ku=new Di(1,1),zu=new Tr(1),Gu=new pr,Vu=new Va,Hu=new Sr,xu=[],_u=[],yu=new Float32Array(16),vu=new Float32Array(9),Mu=new Float32Array(4);function Ks(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=xu[i];if(r===void 0&&(r=new Float32Array(i),xu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ke(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function je(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ko(s,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function vg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Mg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2fv(this.addr,t),je(e,t)}}function bg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;s.uniform3fv(this.addr,t),je(e,t)}}function Sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4fv(this.addr,t),je(e,t)}}function wg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Mu.set(n),s.uniformMatrix2fv(this.addr,!1,Mu),je(e,n)}}function Tg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;vu.set(n),s.uniformMatrix3fv(this.addr,!1,vu),je(e,n)}}function Ag(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;yu.set(n),s.uniformMatrix4fv(this.addr,!1,yu),je(e,n)}}function Eg(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2iv(this.addr,t),je(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3iv(this.addr,t),je(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4iv(this.addr,t),je(e,t)}}function Pg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;s.uniform2uiv(this.addr,t),je(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;s.uniform3uiv(this.addr,t),je(e,t)}}function Ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;s.uniform4uiv(this.addr,t),je(e,t)}}function jo(s){return s.version===0&&(s.compareFunction=hc,s.needsUpdate=!0),s}function Ug(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=jo(ku):r=Bu,e.setTexture2D(t||r,i)}function Fg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Vu,i)}function Og(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=jo(zu):r=Hu,e.setTextureCube(t||r,i)}function Bg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Gu,i)}function kg(s){switch(s){case 5126:return vg;case 35664:return Mg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Eg;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Ig;case 5125:return Pg;case 36294:return Lg;case 36295:return Dg;case 36296:return Ng;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}function zg(s,t){s.uniform1fv(this.addr,t)}function Gg(s,t){let e=Ks(t,this.size,2);s.uniform2fv(this.addr,e)}function Vg(s,t){let e=Ks(t,this.size,3);s.uniform3fv(this.addr,e)}function Hg(s,t){let e=Ks(t,this.size,4);s.uniform4fv(this.addr,e)}function Wg(s,t){let e=Ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $g(s,t){let e=Ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Xg(s,t){let e=Ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function qg(s,t){s.uniform1iv(this.addr,t)}function Yg(s,t){s.uniform2iv(this.addr,t)}function Zg(s,t){s.uniform3iv(this.addr,t)}function Jg(s,t){s.uniform4iv(this.addr,t)}function Kg(s,t){s.uniform1uiv(this.addr,t)}function jg(s,t){s.uniform2uiv(this.addr,t)}function Qg(s,t){s.uniform3uiv(this.addr,t)}function t0(s,t){s.uniform4uiv(this.addr,t)}function e0(s,t,e){let n=this.cache,i=t.length,r=Ko(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=jo(ku):a=Bu;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function n0(s,t,e){let n=this.cache,i=t.length,r=Ko(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Vu,r[a])}function i0(s,t,e){let n=this.cache,i=t.length,r=Ko(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=jo(zu):a=Hu;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function s0(s,t,e){let n=this.cache,i=t.length,r=Ko(e,i);Ke(n,r)||(s.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Gu,r[a])}function r0(s){switch(s){case 5126:return zg;case 35664:return Gg;case 35665:return Vg;case 35666:return Hg;case 35674:return Wg;case 35675:return $g;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return Kg;case 36294:return jg;case 36295:return Qg;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}var Mc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kg(e.type)}},bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r0(e.type)}},Sc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},_c=/(\w+)(\])?(\[|\.)?/g;function bu(s,t){s.seq.push(t),s.map[t.id]=t}function a0(s,t,e){let n=s.name,i=n.length;for(_c.lastIndex=0;;){let r=_c.exec(n),a=_c.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===i){bu(e,u===void 0?new Mc(o,s,t):new bc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Sc(o),bu(e,d)),e=d}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);a0(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Su(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var o0=37297,l0=0;function c0(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var wu=new re;function h0(s){xe._getMatrix(wu,xe.workingColorSpace,s);let t=`mat3( ${wu.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case fr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Tu(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+c0(s.getShaderSource(t),o)}else return r}function u0(s,t){let e=h0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d0={[Yl]:"Linear",[Zl]:"Reinhard",[Jl]:"Cineon",[Kl]:"ACESFilmic",[Ql]:"AgX",[Ur]:"Neutral",[jl]:"Custom"};function f0(s,t){let e=d0[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var qo=new it;function p0(){xe.getLuminanceCoefficients(qo);let s=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function g0(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function x0(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Xr(s){return s!==""}function Au(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _0=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(s){return s.replace(_0,y0)}function y0(s,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wc(e)}var v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(s){return s.replace(v0,M0)}function M0(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Cu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var b0={[hs]:"SHADOWMAP_TYPE_PCF",[$s]:"SHADOWMAP_TYPE_VSM"};function S0(s){return b0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var w0={[ji]:"ENVMAP_MODE_REFRACTION"};function T0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":w0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A0={[ql]:"ENVMAP_BLENDING_MULTIPLY",[qh]:"ENVMAP_BLENDING_MIX",[Yh]:"ENVMAP_BLENDING_ADD"};function E0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":A0[s.combine]||"ENVMAP_BLENDING_NONE"}function R0(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=S0(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=T0(e),d=E0(e),h=m0(e),f=g0(r),x=i.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(_=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?de.tonemapping_pars_fragment:"",e.toneMapping!==xi?f0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,u0("linearToOutputTexel",e.outputColorSpace),p0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=wc(a),a=Au(a,e),a=Eu(a,e),o=wc(o),o=Au(o,e),o=Eu(o,e),a=Ru(a),o=Ru(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=m+_+a,T=m+p+o,S=Su(i,i.VERTEX_SHADER,b),R=Su(i,i.FRAGMENT_SHADER,T);i.attachShader(x,S),i.attachShader(x,R),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function w(I){if(s.debug.checkShaderErrors){let z=i.getProgramInfoLog(x)||"",$=i.getShaderInfoLog(S)||"",k=i.getShaderInfoLog(R)||"",G=z.trim(),Z=$.trim(),rt=k.trim(),P=!0,F=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(P=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,S,R);else{let V=Tu(i,S,"vertex"),J=Tu(i,R,"fragment");Qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+V+`
`+J)}else G!==""?ne("WebGLProgram: Program Info Log:",G):(Z===""||rt==="")&&(F=!1);F&&(I.diagnostics={runnable:P,programLog:G,vertexShader:{log:Z,prefix:_},fragmentShader:{log:rt,prefix:p}})}i.deleteShader(S),i.deleteShader(R),g=new Ys(i,x),A=x0(i,x)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(x,o0)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=l0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=R,this}var C0=0,Tc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ac(t),e.set(t,n)),n}},Ac=class{constructor(t){this.id=C0++,this.code=t,this.usedTimes=0}};function I0(s){return s===Qi||s===Vr||s===Hr}function P0(s,t,e,n,i,r){let a=new ks,o=new Tc,l=new Set,u=[],c=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return l.add(g),g===0?"uv":`uv${g}`}function x(g,A,U,I,z,$){let k=I.fog,G=z.geometry,Z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,rt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,P=t.get(g.envMap||Z,rt),F=h[g.type],V=n.precision;g.precision!==null&&(V=n.getMaxPrecision(g.precision),V!==g.precision&&ne("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let J=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pt=J!==void 0?J.length:0,vt=0;G.morphAttributes.position!==void 0&&(vt=1),G.morphAttributes.normal!==void 0&&(vt=2),G.morphAttributes.color!==void 0&&(vt=3);let ft,tt,xt,Et;if(F){let wt=vi[F];ft=wt.vertexShader,tt=wt.fragmentShader}else{ft=g.vertexShader,tt=g.fragmentShader;let wt=o.getVertexShaderStage(g),te=o.getFragmentShaderStage(g);o.update(g,wt,te),xt=wt.id,Et=te.id}let Lt=s.getRenderTarget(),At=s.state.buffers.depth.getReversed(),Yt=z.isInstancedMesh===!0,fe=z.isBatchedMesh===!0,Vt=!!g.map,Zt=!!g.matcap,me=!!P,ie=me&&P.isPMREMTexture===!0,Ie=!!g.aoMap,ve=!!g.lightMap,ze=!!g.bumpMap&&g.wireframe===!1,ae=!!g.normalMap,Ge=!!g.displacementMap,Ae=!!g.emissiveMap,Le=!!g.metalnessMap,be=!!g.roughnessMap,He=g.anisotropy>0,y=g.clearcoat>0,O=g.diffuseRoughness>0,Q=g.dispersion>0,X=g.retroreflectivity>0,N=g.iridescence>0,_t=g.sheen>0,st=g.transmission>0,lt=He&&!!g.anisotropyMap,M=y&&!!g.clearcoatMap,v=y&&!!g.clearcoatNormalMap,B=y&&!!g.clearcoatRoughnessMap,et=O&&!!g.diffuseRoughnessMap,q=N&&!!g.iridescenceMap,ct=N&&!!g.iridescenceThicknessMap,ht=_t&&!!g.sheenColorMap,nt=_t&&!!g.sheenRoughnessMap,at=!!g.specularMap,mt=!!g.specularColorMap,Ut=!!g.specularIntensityMap,D=st&&!!g.transmissionMap,ot=st&&!!g.thicknessMap,dt=!!g.gradientMap,St=!!g.alphaMap,Pt=g.alphaTest>0,Dt=!!g.alphaHash,Xt=!!g.extensions,ut=xi;g.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(ut=s.toneMapping);let se=ie?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Gt={shaderID:F,shaderType:g.type,shaderName:g.name,vertexShader:ft,fragmentShader:tt,defines:g.defines,customVertexShaderID:xt,customFragmentShaderID:Et,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:fe,batchingColor:fe&&z._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&z.instanceColor!==null,instancingMorph:Yt&&z.morphTexture!==null,outputColorSpace:Lt===null?s.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Vt,matcap:Zt,envMap:me,envMapMode:me&&P.mapping,envMapPMREM:ie,envMapMaxLod:ie?se.length-1:null,envMapSize:ie?se[0].width:null,aoMap:Ie,lightMap:ve,bumpMap:ze,normalMap:ae,displacementMap:Ge,emissiveMap:Ae,normalMapObjectSpace:ae&&g.normalMapType===Kh,normalMapTangentSpace:ae&&g.normalMapType===Wo,packedNormalMap:ae&&g.normalMapType===Wo&&I0(g.normalMap.format),metalnessMap:Le,roughnessMap:be,anisotropy:He,anisotropyMap:lt,clearcoat:y,clearcoatMap:M,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:O,diffuseRoughnessMap:et,dispersion:Q,retroreflection:X,iridescence:N,iridescenceMap:q,iridescenceThicknessMap:ct,sheen:_t,sheenColorMap:ht,sheenRoughnessMap:nt,specularMap:at,specularColorMap:mt,specularIntensityMap:Ut,transmission:st,transmissionMap:D,thicknessMap:ot,gradientMap:dt,opaque:g.transparent===!1&&g.blending===Xs&&g.alphaToCoverage===!1,alphaMap:St,alphaTest:Pt,alphaHash:Dt,combine:g.combine,mapUv:Vt&&f(g.map.channel),aoMapUv:Ie&&f(g.aoMap.channel),lightMapUv:ve&&f(g.lightMap.channel),bumpMapUv:ze&&f(g.bumpMap.channel),normalMapUv:ae&&f(g.normalMap.channel),displacementMapUv:Ge&&f(g.displacementMap.channel),emissiveMapUv:Ae&&f(g.emissiveMap.channel),metalnessMapUv:Le&&f(g.metalnessMap.channel),roughnessMapUv:be&&f(g.roughnessMap.channel),anisotropyMapUv:lt&&f(g.anisotropyMap.channel),clearcoatMapUv:M&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:q&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:nt&&f(g.sheenRoughnessMap.channel),specularMapUv:at&&f(g.specularMap.channel),specularColorMapUv:mt&&f(g.specularColorMap.channel),specularIntensityMapUv:Ut&&f(g.specularIntensityMap.channel),transmissionMapUv:D&&f(g.transmissionMap.channel),thicknessMapUv:ot&&f(g.thicknessMap.channel),alphaMapUv:St&&f(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ae||He),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Vt||St),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&ae===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:At,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:vt,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Vt&&g.map.isVideoTexture===!0&&xe.getTransfer(g.map.colorSpace)===Ee,decodeVideoTextureEmissive:Ae&&g.emissiveMap.isVideoTexture===!0&&xe.getTransfer(g.emissiveMap.colorSpace)===Ee,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===$n,flipSided:g.side===en,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Xt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&g.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function _(g){let A=[];if(g.shaderID?A.push(g.shaderID):(A.push(g.customVertexShaderID),A.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)A.push(U),A.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(p(A,g),m(A,g)),A.push(g.customProgramCacheKey),A.join()}function p(g,A){g.push(A.precision),g.push(A.outputColorSpace),g.push(A.envMapMode),g.push(A.envMapPMREM),g.push(A.envMapMaxLod),g.push(A.envMapSize),g.push(A.mapUv),g.push(A.alphaMapUv),g.push(A.lightMapUv),g.push(A.aoMapUv),g.push(A.bumpMapUv),g.push(A.normalMapUv),g.push(A.displacementMapUv),g.push(A.emissiveMapUv),g.push(A.metalnessMapUv),g.push(A.roughnessMapUv),g.push(A.anisotropyMapUv),g.push(A.clearcoatMapUv),g.push(A.clearcoatNormalMapUv),g.push(A.clearcoatRoughnessMapUv),g.push(A.diffuseRoughnessMapUv),g.push(A.iridescenceMapUv),g.push(A.iridescenceThicknessMapUv),g.push(A.sheenColorMapUv),g.push(A.sheenRoughnessMapUv),g.push(A.specularMapUv),g.push(A.specularColorMapUv),g.push(A.specularIntensityMapUv),g.push(A.transmissionMapUv),g.push(A.thicknessMapUv),g.push(A.combine),g.push(A.fogExp2),g.push(A.sizeAttenuation),g.push(A.morphTargetsCount),g.push(A.numSunLights),g.push(A.numDirLights),g.push(A.numPointLights),g.push(A.numSpotLights),g.push(A.numSpotLightMaps),g.push(A.numHemiLights),g.push(A.numRectAreaLights),g.push(A.numSunLightShadows),g.push(A.numDirLightShadows),g.push(A.numPointLightShadows),g.push(A.numSpotLightShadows),g.push(A.numSpotLightShadowsWithMaps),g.push(A.numLightProbeGrids),g.push(A.shadowMapType),g.push(A.toneMapping),g.push(A.numClippingPlanes),g.push(A.numClipIntersection),g.push(A.depthPacking)}function m(g,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function b(g){let A=h[g.type],U;if(A){let I=vi[A];U=hu.clone(I.uniforms)}else U=g.uniforms;return U}function T(g,A){let U=c.get(A);return U!==void 0?++U.usedTimes:(U=new R0(s,A,g,i),u.push(U),c.set(A,U)),U}function S(g){if(--g.usedTimes===0){let A=u.indexOf(g);u[A]=u[u.length-1],u.pop(),c.delete(g.cacheKey),g.destroy()}}function R(g){o.remove(g)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:b,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:u,dispose:w}}function L0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function D0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Iu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Pu(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,x,_,p,m){let b=s[t];return b===void 0?(b={id:h.id,object:h,geometry:f,material:x,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:m},s[t]=b):(b.id=h.id,b.object=h,b.geometry=f,b.material=x,b.materialVariant=a(h),b.groupOrder=_,b.renderOrder=h.renderOrder,b.z=p,b.group=m),t++,b}function l(h,f,x,_,p,m,b){b.reversedDepth===!0&&(p=-p);let T=o(h,f,x,_,p,m);x.transmission>0?n.push(T):x.transparent===!0?i.push(T):e.push(T)}function u(h,f,x,_,p,m){let b=o(h,f,x,_,p,m);x.transmission>0?n.unshift(b):x.transparent===!0?i.unshift(b):e.unshift(b)}function c(h,f){e.length>1&&e.sort(h||D0),n.length>1&&n.sort(f||Iu),i.length>1&&i.sort(f||Iu)}function d(){for(let h=t,f=s.length;h<f;h++){let x=s[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:u,finish:d,sort:c}}function N0(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Pu,s.set(n,[a])):i>=r.length?(a=new Pu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function U0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new Jt};break;case"SpotLight":e={position:new it,direction:new it,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new it,halfWidth:new it,halfHeight:new it};break}return s[t.id]=e,e}}}function F0(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var O0=0;function B0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function k0(s){let t=new U0,e=F0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new it,r=new pe,a=new pe;function o(u){let c=0,d=0,h=0,f=0,x=0,_=0,p=0,m=0,b=0,T=0,S=0,R=0,w=0,g=0,A=0,U=0;u.sort(B0);for(let z=0,$=u.length;z<$;z++){let k=u[z],G=k.color,Z=k.intensity,rt=k.distance,P=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Qi?P=k.shadow.map.texture:P=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)c+=G.r*Z,d+=G.g*Z,h+=G.b*Z;else if(k.isSunLight){let F=t.get(k);if(F.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let V=k.shadow,J=e.get(k);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[x]=J,n.sunShadowMap[x]=P;let pt=V.getViewportCount();for(let vt=0;vt<pt;vt++)n.sunShadowMatrix[_+vt]=V.getMatrix(vt),n.sunShadowCascade[_+vt]=V._cascadeData[vt];_+=pt,x++}n.sun[f]=F,f++}else if(k.isDirectionalLight){let F=t.get(k);if(F.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let V=k.shadow,J=e.get(k);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=P,n.directionalShadowMatrix[p]=k.shadow.matrix,R++}n.directional[p]=F,p++}else if(k.isSpotLight){let F=t.get(k);F.position.setFromMatrixPosition(k.matrixWorld),F.color.copy(G).multiplyScalar(Z),F.distance=rt,F.coneCos=Math.cos(k.angle),F.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),F.decay=k.decay,n.spot[b]=F;let V=k.shadow;if(k.map&&(n.spotLightMap[A]=k.map,A++,V.updateMatrices(k),k.castShadow&&U++),n.spotLightMatrix[b]=V.matrix,k.castShadow){let J=e.get(k);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[b]=J,n.spotShadowMap[b]=P,g++}b++}else if(k.isRectAreaLight){let F=t.get(k);F.color.copy(G).multiplyScalar(Z),F.halfWidth.set(k.width*.5,0,0),F.halfHeight.set(0,k.height*.5,0),n.rectArea[T]=F,T++}else if(k.isPointLight){let F=t.get(k);if(F.color.copy(k.color).multiplyScalar(k.intensity),F.distance=k.distance,F.decay=k.decay,k.castShadow){let V=k.shadow,J=e.get(k);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=P,n.pointShadowMatrix[m]=k.shadow.matrix,w++}n.point[m]=F,m++}else if(k.isHemisphereLight){let F=t.get(k);F.skyColor.copy(k.color).multiplyScalar(Z),F.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[S]=F,S++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=h;let I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==b||I.rectAreaLength!==T||I.hemiLength!==S||I.numSunShadows!==x||I.numDirectionalShadows!==R||I.numPointShadows!==w||I.numSpotShadows!==g||I.numSpotMaps!==A)&&(n.sun.length=f,n.directional.length=p,n.spot.length=b,n.rectArea.length=T,n.point.length=m,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+A-U,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=U,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=b,I.rectAreaLength=T,I.hemiLength=S,I.numSunShadows=x,I.numDirectionalShadows=R,I.numPointShadows=w,I.numSpotShadows=g,I.numSpotMaps=A,n.version=O0++)}function l(u,c){let d=0,h=0,f=0,x=0,_=0,p=0,m=c.matrixWorldInverse;for(let b=0,T=u.length;b<T;b++){let S=u[b];if(S.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let R=n.directional[h];R.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(m),h++}else if(S.isSpotLight){let R=n.spot[x];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Lu(s){let t=new k0(s),e=[],n=[],i=[];function r(d){c.camera=d,e.length=0,n.length=0,i.length=0}function a(d){d.isLightProbeGrid?i.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){t.setupView(e,d)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function z0(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Lu(s),t.set(i,[o])):r>=a.length?(o=new Lu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var G0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V0=`uniform sampler2D shadow_pass;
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
}`,H0=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],W0=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],Du=new pe,$r=new it,yc=new it;function $0(s,t,e){let n=new qi,i=new le,r=new le,a=new Pe,o=new $a,l=new Xa,u={},c=e.maxTextureSize,d={[Ki]:en,[en]:Ki,[$n]:$n},h=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:G0,fragmentShader:V0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let x=new Hn;x.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Be(x,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let m=this.type;this.render=function(w,g,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Rh&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let U=s.getRenderTarget(),I=s.getActiveCubeFace(),z=s.getActiveMipmapLevel(),$=s.state;$.setBlending(us),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let k=m!==this.type;k&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(Z=>Z.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,Z=w.length;G<Z;G++){let rt=w[G],P=rt.shadow;if(P===void 0){ne("WebGLShadowMap:",rt,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;i.copy(P.mapSize);let F=P.getFrameExtents();i.multiply(F),r.copy(P.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/F.x),i.x=r.x*F.x,P.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/F.y),i.y=r.y*F.y,P.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(P.camera._reversedDepth=V,P.map===null||k===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===$s){if(rt.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new In(i.x,i.y,{format:Qi,type:ii,minFilter:xn,magFilter:xn,generateMipmaps:!1}),P.map.texture.name=rt.name+".shadowMap",P.map.depthTexture=new Di(i.x,i.y,Ln),P.map.depthTexture.name=rt.name+".shadowMapDepth",P.map.depthTexture.format=ui,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ve,P.map.depthTexture.magFilter=Ve}else rt.isPointLight?(P.map=new qr(i.x),P.map.depthTexture=new Tr(i.x,ni)):(P.map=new In(i.x,i.y),P.map.depthTexture=new Di(i.x,i.y,ni)),P.map.depthTexture.name=rt.name+".shadowMap",P.map.depthTexture.format=ui,this.type===hs?(P.map.depthTexture.compareFunction=V?cc:lc,P.map.depthTexture.minFilter=xn,P.map.depthTexture.magFilter=xn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ve,P.map.depthTexture.magFilter=Ve);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==i.x||P.map.height!==i.y)&&P.map.setSize(i.x,i.y);let J=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();rt.isPointLight!==!0&&P.updateMatrices(rt,A);let pt=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:A.layers;for(let vt=0;vt<J;vt++){let ft=P.getCamera(vt);if(rt.isPointLight){let tt=P.camera,xt=P.matrix,Et=rt.distance||tt.far;Et!==tt.far&&(tt.far=Et,tt.updateProjectionMatrix()),$r.setFromMatrixPosition(rt.matrixWorld),tt.position.copy($r),yc.copy(tt.position),yc.add(H0[vt]),tt.up.copy(W0[vt]),tt.lookAt(yc),tt.updateMatrixWorld(),xt.makeTranslation(-$r.x,-$r.y,-$r.z),Du.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Du,tt.coordinateSystem,tt.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)s.setRenderTarget(P.map,vt),s.clear();else{vt===0&&(s.setRenderTarget(P.map),s.clear());let tt=P.getViewport(vt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),$.viewport(a)}n=P.getFrustum(vt),S(g,A,ft,rt,pt,this.type)}P.isPointLightShadow!==!0&&this.type===$s&&b(P,A),P.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(U,I,z)};function b(w,g){let A=t.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new In(i.x,i.y,{format:Qi,type:ii}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(g,null,A,h,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(g,null,A,f,_,null)}function T(w,g,A,U){let I=null,z=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)I=z;else if(I=A.isPointLight===!0?l:o,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let $=I.uuid,k=g.uuid,G=u[$];G===void 0&&(G={},u[$]=G);let Z=G[k];Z===void 0&&(Z=I.clone(),G[k]=Z,g.addEventListener("dispose",R)),I=Z}if(I.visible=g.visible,I.wireframe=g.wireframe,U===$s?I.side=g.shadowSide!==null?g.shadowSide:g.side:I.side=g.shadowSide!==null?g.shadowSide:d[g.side],I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,A.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let $=s.properties.get(I);$.light=A}return I}function S(w,g,A,U,I,z){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===$s)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let G=t.update(w),Z=w.material;if(Array.isArray(Z)){let rt=G.groups;for(let P=0,F=rt.length;P<F;P++){let V=rt[P],J=Z[V.materialIndex];if(J&&J.visible){let pt=T(w,J,U,z);w.onBeforeShadow(s,w,g,A,G,pt,V),s.renderBufferDirect(A,null,G,pt,w,V),w.onAfterShadow(s,w,g,A,G,pt,V)}}}else if(Z.visible){let rt=T(w,Z,U,z);w.onBeforeShadow(s,w,g,A,G,rt,null),s.renderBufferDirect(A,null,G,rt,w,null),w.onAfterShadow(s,w,g,A,G,rt,null)}}let k=w.children;for(let G=0,Z=k.length;G<Z;G++)S(k[G],g,A,U,I,z)}function R(w){w.target.removeEventListener("dispose",R);for(let A in u){let U=u[A],I=w.target.uuid;I in U&&(U[I].dispose(),delete U[I])}}}function X0(s,t){function e(){let D=!1,ot=new Pe,dt=null,St=new Pe(0,0,0,0);return{setMask:function(Pt){dt!==Pt&&!D&&(s.colorMask(Pt,Pt,Pt,Pt),dt=Pt)},setLocked:function(Pt){D=Pt},setClear:function(Pt,Dt,Xt,ut,se){se===!0&&(Pt*=ut,Dt*=ut,Xt*=ut),ot.set(Pt,Dt,Xt,ut),St.equals(ot)===!1&&(s.clearColor(Pt,Dt,Xt,ut),St.copy(ot))},reset:function(){D=!1,dt=null,St.set(-1,0,0,0)}}}function n(){let D=!1,ot=!1,dt=null,St=null,Pt=null;return{setReversed:function(Dt){if(ot!==Dt){let Xt=t.get("EXT_clip_control");Dt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),ot=Dt;let ut=Pt;Pt=null,this.setClear(ut)}},getReversed:function(){return ot},setTest:function(Dt){Dt?At(s.DEPTH_TEST):Yt(s.DEPTH_TEST)},setMask:function(Dt){dt!==Dt&&!D&&(s.depthMask(Dt),dt=Dt)},setFunc:function(Dt){if(ot&&(Dt=lu[Dt]),St!==Dt){switch(Dt){case Ca:s.depthFunc(s.NEVER);break;case Ia:s.depthFunc(s.ALWAYS);break;case Pa:s.depthFunc(s.LESS);break;case Ns:s.depthFunc(s.LEQUAL);break;case La:s.depthFunc(s.EQUAL);break;case Da:s.depthFunc(s.GEQUAL);break;case Na:s.depthFunc(s.GREATER);break;case Ua:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=Dt}},setLocked:function(Dt){D=Dt},setClear:function(Dt){Pt!==Dt&&(Pt=Dt,ot&&(Dt=1-Dt),s.clearDepth(Dt))},reset:function(){D=!1,dt=null,St=null,Pt=null,ot=!1}}}function i(){let D=!1,ot=null,dt=null,St=null,Pt=null,Dt=null,Xt=null,ut=null,se=null;return{setTest:function(Gt){D||(Gt?At(s.STENCIL_TEST):Yt(s.STENCIL_TEST))},setMask:function(Gt){ot!==Gt&&!D&&(s.stencilMask(Gt),ot=Gt)},setFunc:function(Gt,wt,te){(dt!==Gt||St!==wt||Pt!==te)&&(s.stencilFunc(Gt,wt,te),dt=Gt,St=wt,Pt=te)},setOp:function(Gt,wt,te){(Dt!==Gt||Xt!==wt||ut!==te)&&(s.stencilOp(Gt,wt,te),Dt=Gt,Xt=wt,ut=te)},setLocked:function(Gt){D=Gt},setClear:function(Gt){se!==Gt&&(s.clearStencil(Gt),se=Gt)},reset:function(){D=!1,ot=null,dt=null,St=null,Pt=null,Dt=null,Xt=null,ut=null,se=null}}}let r=new e,a=new n,o=new i,l={},u=new WeakMap,c={},d={},h={},f=new WeakMap,x=[],_=null,p=!1,m=null,b=null,T=null,S=null,R=null,w=null,g=null,A=new Jt(0,0,0),U=0,I=!1,z=null,$=null,k=null,G=null,Z=null,rt=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(V)[1]),P=F>=1):V.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),P=F>=2);let J=null,pt={},vt=s.getParameter(s.SCISSOR_BOX),ft=s.getParameter(s.VIEWPORT),tt=new Pe().fromArray(vt),xt=new Pe().fromArray(ft);function Et(D,ot,dt,St){let Pt=new Uint8Array(4),Dt=s.createTexture();s.bindTexture(D,Dt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<dt;Xt++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,Pt):s.texImage2D(ot+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Pt);return Dt}let Lt={};Lt[s.TEXTURE_2D]=Et(s.TEXTURE_2D,s.TEXTURE_2D,1),Lt[s.TEXTURE_CUBE_MAP]=Et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[s.TEXTURE_2D_ARRAY]=Et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Lt[s.TEXTURE_3D]=Et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),At(s.DEPTH_TEST),a.setFunc(Ns),ae(!1),Ge(Gl),At(s.CULL_FACE),ve(us);function At(D){c[D]!==!0&&(s.enable(D),c[D]=!0)}function Yt(D){c[D]!==!1&&(s.disable(D),c[D]=!1)}function fe(D,ot){return D===s.FRAMEBUFFER?h[s.DRAW_FRAMEBUFFER]===ot&&h[s.READ_FRAMEBUFFER]===ot?!1:(s.bindFramebuffer(s.FRAMEBUFFER,ot),h[s.DRAW_FRAMEBUFFER]=ot,h[s.READ_FRAMEBUFFER]=ot,!0):h[D]===ot?!1:(s.bindFramebuffer(D,ot),h[D]=ot,!0)}function Vt(D){return D===s.FRAMEBUFFER&&(D=s.DRAW_FRAMEBUFFER),h[D]||null}function Zt(D,ot){let dt=x,St=!1;if(D){dt=f.get(ot),dt===void 0&&(dt=[],f.set(ot,dt));let Pt=D.textures;if(dt.length!==Pt.length||dt[0]!==s.COLOR_ATTACHMENT0){for(let Dt=0,Xt=Pt.length;Dt<Xt;Dt++)dt[Dt]=s.COLOR_ATTACHMENT0+Dt;dt.length=Pt.length,St=!0}}else dt[0]!==s.BACK&&(dt[0]=s.BACK,St=!0);St&&s.drawBuffers(dt)}function me(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let ie={[ds]:s.FUNC_ADD,[Ih]:s.FUNC_SUBTRACT,[Ph]:s.FUNC_REVERSE_SUBTRACT};ie[Lh]=s.MIN,ie[Dh]=s.MAX;let Ie={[Nh]:s.ZERO,[Uh]:s.ONE,[Fh]:s.SRC_COLOR,[$l]:s.SRC_ALPHA,[Vh]:s.SRC_ALPHA_SATURATE,[zh]:s.DST_COLOR,[Bh]:s.DST_ALPHA,[Oh]:s.ONE_MINUS_SRC_COLOR,[Xl]:s.ONE_MINUS_SRC_ALPHA,[Gh]:s.ONE_MINUS_DST_COLOR,[kh]:s.ONE_MINUS_DST_ALPHA,[Hh]:s.CONSTANT_COLOR,[Wh]:s.ONE_MINUS_CONSTANT_COLOR,[$h]:s.CONSTANT_ALPHA,[Xh]:s.ONE_MINUS_CONSTANT_ALPHA};function ve(D,ot,dt,St,Pt,Dt,Xt,ut,se,Gt){if(D===us){p===!0&&(Yt(s.BLEND),p=!1);return}if(p===!1&&(At(s.BLEND),p=!0),D!==Ch){if(D!==m||Gt!==I){if((b!==ds||R!==ds)&&(s.blendEquation(s.FUNC_ADD),b=ds,R=ds),Gt)switch(D){case Xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vl:s.blendFunc(s.ONE,s.ONE);break;case Hl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Wl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",D);break}else switch(D){case Xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Vl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hl:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wl:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",D);break}T=null,S=null,w=null,g=null,A.set(0,0,0),U=0,m=D,I=Gt}return}Pt=Pt||ot,Dt=Dt||dt,Xt=Xt||St,(ot!==b||Pt!==R)&&(s.blendEquationSeparate(ie[ot],ie[Pt]),b=ot,R=Pt),(dt!==T||St!==S||Dt!==w||Xt!==g)&&(s.blendFuncSeparate(Ie[dt],Ie[St],Ie[Dt],Ie[Xt]),T=dt,S=St,w=Dt,g=Xt),(ut.equals(A)===!1||se!==U)&&(s.blendColor(ut.r,ut.g,ut.b,se),A.copy(ut),U=se),m=D,I=!1}function ze(D,ot){D.side===$n?Yt(s.CULL_FACE):At(s.CULL_FACE);let dt=D.side===en;ot&&(dt=!dt),ae(dt),D.blending===Xs&&D.transparent===!1?ve(us):ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let St=D.stencilWrite;o.setTest(St),St&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?At(s.SAMPLE_ALPHA_TO_COVERAGE):Yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ae(D){z!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),z=D)}function Ge(D){D!==Ah?(At(s.CULL_FACE),D!==$&&(D===Gl?s.cullFace(s.BACK):D===Eh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Yt(s.CULL_FACE),$=D}function Ae(D){D!==k&&(P&&s.lineWidth(D),k=D)}function Le(D,ot,dt){D?(At(s.POLYGON_OFFSET_FILL),(G!==ot||Z!==dt)&&(G=ot,Z=dt,a.getReversed()&&(ot=-ot,dt=-dt),s.polygonOffset(ot,dt))):Yt(s.POLYGON_OFFSET_FILL)}function be(D){D?At(s.SCISSOR_TEST):Yt(s.SCISSOR_TEST)}function He(D){D===void 0&&(D=s.TEXTURE0+rt-1),J!==D&&(s.activeTexture(D),J=D)}function y(D,ot,dt){dt===void 0&&(J===null?dt=s.TEXTURE0+rt-1:dt=J);let St=pt[dt];St===void 0&&(St={type:void 0,texture:void 0},pt[dt]=St),(St.type!==D||St.texture!==ot)&&(J!==dt&&(s.activeTexture(dt),J=dt),s.bindTexture(D,ot||Lt[D]),St.type=D,St.texture=ot)}function O(){let D=pt[J];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Q(){try{s.compressedTexImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function X(){try{s.compressedTexImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function N(){try{s.texSubImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function _t(){try{s.texSubImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function st(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function lt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function M(){try{s.texStorage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function v(){try{s.texStorage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function B(){try{s.texImage2D(...arguments)}catch(D){Qt("WebGLState:",D)}}function et(){try{s.texImage3D(...arguments)}catch(D){Qt("WebGLState:",D)}}function q(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function ct(D,ot){d[D]!==ot&&(s.pixelStorei(D,ot),d[D]=ot)}function ht(D){tt.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),tt.copy(D))}function nt(D){xt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),xt.copy(D))}function at(D,ot){let dt=u.get(ot);dt===void 0&&(dt=new WeakMap,u.set(ot,dt));let St=dt.get(D);St===void 0&&(St=s.getUniformBlockIndex(ot,D.name),s.uniformBlockBinding(ot,St,St),dt.set(D,St))}function mt(D,ot,dt){let Pt=u.get(ot).get(D);l[Pt]!==dt&&(s.bindBufferBase(s.UNIFORM_BUFFER,Pt,dt),l[Pt]=dt)}function Ut(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},d={},J=null,pt={},h={},l={},f=new WeakMap,x=[],_=null,p=!1,m=null,b=null,T=null,S=null,R=null,w=null,g=null,A=new Jt(0,0,0),U=0,I=!1,z=null,$=null,k=null,G=null,Z=null,tt.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:At,disable:Yt,bindFramebuffer:fe,getBoundFramebuffer:Vt,drawBuffers:Zt,useProgram:me,setBlending:ve,setMaterial:ze,setFlipSided:ae,setCullFace:Ge,setLineWidth:Ae,setPolygonOffset:Le,setScissorTest:be,activeTexture:He,bindTexture:y,unbindTexture:O,compressedTexImage2D:Q,compressedTexImage3D:X,texImage2D:B,texImage3D:et,pixelStorei:ct,getParameter:q,updateUBOMapping:at,uniformBlockBinding:mt,texStorage2D:M,texStorage3D:v,texSubImage2D:N,texSubImage3D:_t,compressedTexSubImage2D:st,compressedTexSubImage3D:lt,scissor:ht,viewport:nt,reset:Ut}}function q0(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new le,c=new WeakMap,d=new Set,h,f=new WeakMap,x=new Set,_=new FinalizationRegistry(M=>x.delete(M)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,v){return p?new OffscreenCanvas(M,v):Fs("canvas")}function b(M,v,B){let et=1,q=lt(M);if((q.width>B||q.height>B)&&(et=B/Math.max(q.width,q.height)),et<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let ct=Math.floor(et*q.width),ht=Math.floor(et*q.height);h===void 0&&(h=m(ct,ht));let nt=v?m(ct,ht):h;return nt.width=ct,nt.height=ht,nt.getContext("2d").drawImage(M,0,0,ct,ht),ne("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+ct+"x"+ht+")."),nt}else return"data"in M&&ne("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),M;return M}function T(M){return M.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function S(M){s.generateMipmap(M)}function R(M){return M.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?s.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(M,v,B,et,q,ct=!1){if(M!==null){if(s[M]!==void 0)return s[M];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ht;et&&(ht=t.get("EXT_texture_norm16"),ht||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=v;if(v===s.RED&&(B===s.FLOAT&&(nt=s.R32F),B===s.HALF_FLOAT&&(nt=s.R16F),B===s.UNSIGNED_BYTE&&(nt=s.R8),B===s.UNSIGNED_SHORT&&ht&&(nt=ht.R16_EXT),B===s.SHORT&&ht&&(nt=ht.R16_SNORM_EXT)),v===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(nt=s.R8UI),B===s.UNSIGNED_SHORT&&(nt=s.R16UI),B===s.UNSIGNED_INT&&(nt=s.R32UI),B===s.BYTE&&(nt=s.R8I),B===s.SHORT&&(nt=s.R16I),B===s.INT&&(nt=s.R32I)),v===s.RG&&(B===s.FLOAT&&(nt=s.RG32F),B===s.HALF_FLOAT&&(nt=s.RG16F),B===s.UNSIGNED_BYTE&&(nt=s.RG8),B===s.UNSIGNED_SHORT&&ht&&(nt=ht.RG16_EXT),B===s.SHORT&&ht&&(nt=ht.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&(nt=s.RG8UI),B===s.UNSIGNED_SHORT&&(nt=s.RG16UI),B===s.UNSIGNED_INT&&(nt=s.RG32UI),B===s.BYTE&&(nt=s.RG8I),B===s.SHORT&&(nt=s.RG16I),B===s.INT&&(nt=s.RG32I)),v===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),B===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),B===s.UNSIGNED_INT&&(nt=s.RGB32UI),B===s.BYTE&&(nt=s.RGB8I),B===s.SHORT&&(nt=s.RGB16I),B===s.INT&&(nt=s.RGB32I)),v===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),B===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),B===s.UNSIGNED_INT&&(nt=s.RGBA32UI),B===s.BYTE&&(nt=s.RGBA8I),B===s.SHORT&&(nt=s.RGBA16I),B===s.INT&&(nt=s.RGBA32I)),v===s.RGB&&(B===s.UNSIGNED_SHORT&&ht&&(nt=ht.RGB16_EXT),B===s.SHORT&&ht&&(nt=ht.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&(nt=s.R11F_G11F_B10F)),v===s.RGBA){let at=ct?fr:xe.getTransfer(q);B===s.FLOAT&&(nt=s.RGBA32F),B===s.HALF_FLOAT&&(nt=s.RGBA16F),B===s.UNSIGNED_BYTE&&(nt=at===Ee?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ht&&(nt=ht.RGBA16_EXT),B===s.SHORT&&ht&&(nt=ht.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function g(M,v){let B;return M?v===null||v===ni||v===ps?B=s.DEPTH24_STENCIL8:v===Ln?B=s.DEPTH32F_STENCIL8:v===qs&&(B=s.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ni||v===ps?B=s.DEPTH_COMPONENT24:v===Ln?B=s.DEPTH_COMPONENT32F:v===qs&&(B=s.DEPTH_COMPONENT16),B}function A(M,v){return T(M)===!0||M.isFramebufferTexture&&M.minFilter!==Ve&&M.minFilter!==xn?Math.log2(Math.max(v.width,v.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?v.mipmaps.length:1}function U(M){let v=new WeakRef(M);n.get(M).__ref=v,x.add(v),_.register(M,v,v)}function I(M){let v=n.get(M).__ref;v!==void 0&&(x.delete(v),_.unregister(v))}function z(M){k(M.target)}function $(M){G(M.target)}function k(M){M.removeEventListener("dispose",z),I(M),rt(M),M.isVideoTexture&&c.delete(M),M.isHTMLTexture&&d.delete(M)}function G(M){M.removeEventListener("dispose",$),I(M),F(M)}function Z(){for(let M of x){let v=M.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):k(v))}x.clear(),d.clear()}function rt(M){let v=n.get(M);if(v.__webglInit===void 0)return;let B=M.source,et=f.get(B);if(et){let q=et[v.__cacheKey];q.usedTimes--,q.usedTimes===0&&P(M),Object.keys(et).length===0&&f.delete(B)}n.remove(M)}function P(M){let v=n.get(M);s.deleteTexture(v.__webglTexture);let B=M.source,et=f.get(B);delete et[v.__cacheKey],a.memory.textures--}function F(M){let v=n.get(M);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=M.depthTexture;if(B&&B.renderTarget===M&&k(B),M.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let ct=0;ct<v.__webglFramebuffer[q].length;ct++)s.deleteFramebuffer(v.__webglFramebuffer[q][ct]);else s.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)s.deleteFramebuffer(v.__webglFramebuffer[q]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let et=M.textures;for(let q=0,ct=et.length;q<ct;q++){let ht=n.get(et[q]);ht.__webglTexture&&(s.deleteTexture(ht.__webglTexture),a.memory.textures--),n.remove(et[q])}n.remove(M)}let V=0;function J(){V=0}function pt(){return V}function vt(M){V=M}function ft(){let M=V;return M>=i.maxTextures&&ne("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+i.maxTextures),V+=1,M}function tt(M){let v=[];return v.push(M.wrapS),v.push(M.wrapT),v.push(M.wrapR||0),v.push(M.magFilter),v.push(M.minFilter),v.push(M.anisotropy),v.push(M.internalFormat),v.push(M.format),v.push(M.type),v.push(M.generateMipmaps),v.push(M.mipmapsAutoUpdate),v.push(M.premultiplyAlpha),v.push(M.flipY),v.push(M.unpackAlignment),v.push(M.colorSpace),v.join()}function xt(M,v){let B=n.get(M);if(M.isVideoTexture&&_t(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&B.__version!==M.version){let et=M.image;if(et===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(B,M,v);return}}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+v)}function Et(M,v){let B=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){ve(B,M,v);return}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+v)}function Lt(M,v){let B=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){ve(B,M,v);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+v)}function At(M,v){let B=n.get(M);if(M.version>0&&B.__version!==M.version){ze(B,M,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+v)}let Yt={[Fa]:s.REPEAT,[ci]:s.CLAMP_TO_EDGE,[Oa]:s.MIRRORED_REPEAT},fe={[Ve]:s.NEAREST,[ro]:s.NEAREST_MIPMAP_NEAREST,[ec]:s.NEAREST_MIPMAP_LINEAR,[xn]:s.LINEAR,[Zh]:s.LINEAR_MIPMAP_NEAREST,[fs]:s.LINEAR_MIPMAP_LINEAR},Vt={[Qh]:s.NEVER,[hc]:s.ALWAYS,[tu]:s.LESS,[lc]:s.LEQUAL,[eu]:s.EQUAL,[cc]:s.GEQUAL,[nu]:s.GREATER,[iu]:s.NOTEQUAL};function Zt(M,v){let B=v.magFilter,et=v.minFilter;if(v.type===Ln&&v.format!==ui&&v.format!==_i&&t.has("OES_texture_float_linear")===!1&&((B!==Ve||et!==Ve&&et!==ro)&&hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Ve,et=et!==Ve&&et!==xn&&v.mipmaps.length>0?ro:Ve),s.texParameteri(M,s.TEXTURE_WRAP_S,Yt[v.wrapS]),s.texParameteri(M,s.TEXTURE_WRAP_T,Yt[v.wrapT]),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,Yt[v.wrapR]),s.texParameteri(M,s.TEXTURE_MAG_FILTER,fe[B]),s.texParameteri(M,s.TEXTURE_MIN_FILTER,fe[et]),v.compareFunction&&(s.texParameteri(M,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(M,s.TEXTURE_COMPARE_FUNC,Vt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ve||v.minFilter!==ec&&v.minFilter!==fs||v.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(M,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function me(M,v){let B=!1;M.__webglInit===void 0&&(M.__webglInit=!0,v.addEventListener("dispose",z),U(v));let et=v.source,q=f.get(et);q===void 0&&(q={},f.set(et,q));let ct=tt(v);if(ct!==M.__cacheKey){q[ct]===void 0&&(q[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),q[ct].usedTimes++;let ht=q[M.__cacheKey];ht!==void 0&&(q[M.__cacheKey].usedTimes--,ht.usedTimes===0&&P(v)),M.__cacheKey=ct,M.__webglTexture=q[ct].texture}return B}function ie(M,v,B){return Math.floor(Math.floor(M/B)/v)}function Ie(M,v,B,et){let ct=M.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,B,et,v.data);else{ct.sort((Ut,D)=>Ut.start-D.start);let ht=0;for(let Ut=1;Ut<ct.length;Ut++){let D=ct[ht],ot=ct[Ut],dt=D.start+D.count,St=ie(ot.start,v.width,4),Pt=ie(D.start,v.width,4);ot.start<=dt+1&&St===Pt&&ie(ot.start+ot.count-1,v.width,4)===St?D.count=Math.max(D.count,ot.start+ot.count-D.start):(++ht,ct[ht]=ot)}ct.length=ht+1;let nt=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),mt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Ut=0,D=ct.length;Ut<D;Ut++){let ot=ct[Ut],dt=Math.floor(ot.start/4),St=Math.ceil(ot.count/4),Pt=dt%v.width,Dt=Math.floor(dt/v.width),Xt=St,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(s.TEXTURE_2D,0,Pt,Dt,Xt,ut,B,et,v.data)}M.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,nt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt)}}function ve(M,v,B){let et=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=s.TEXTURE_3D);let q=me(M,v),ct=v.source;e.bindTexture(et,M.__webglTexture,s.TEXTURE0+B);let ht=n.get(ct);if(ct.version!==ht.__version||q===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ut=xe.getPrimaries(xe.workingColorSpace),se=v.colorSpace===Ui?null:xe.getPrimaries(v.colorSpace),Gt=v.colorSpace===Ui||ut===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let at=b(v.image,!1,i.maxTextureSize);at=st(v,at);let mt=r.convert(v.format,v.colorSpace),Ut=r.convert(v.type),D=w(v.internalFormat,mt,Ut,v.normalized,v.colorSpace,v.isVideoTexture);Zt(et,v);let ot,dt=v.mipmaps,St=v.isVideoTexture!==!0,Pt=ht.__version===void 0||q===!0,Dt=ct.dataReady,Xt=A(v,at);if(v.isDepthTexture)D=g(v.format===_i,v.type),Pt&&(St?e.texStorage2D(s.TEXTURE_2D,1,D,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,D,at.width,at.height,0,mt,Ut,null));else if(v.isDataTexture)if(dt.length>0){St&&Pt&&e.texStorage2D(s.TEXTURE_2D,Xt,D,dt[0].width,dt[0].height);for(let ut=0,se=dt.length;ut<se;ut++)ot=dt[ut],St?Dt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,ot.width,ot.height,mt,Ut,ot.data):e.texImage2D(s.TEXTURE_2D,ut,D,ot.width,ot.height,0,mt,Ut,ot.data);v.generateMipmaps=!1}else St?(Pt&&e.texStorage2D(s.TEXTURE_2D,Xt,D,at.width,at.height),Dt&&Ie(v,at,mt,Ut)):e.texImage2D(s.TEXTURE_2D,0,D,at.width,at.height,0,mt,Ut,at.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){St&&Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Xt,D,dt[0].width,dt[0].height,at.depth);for(let ut=0,se=dt.length;ut<se;ut++)if(ot=dt[ut],v.format!==si)if(mt!==null)if(St){if(Dt)if(v.layerUpdates.size>0){let Gt=xc(ot.width,ot.height,v.format,v.type);for(let wt of v.layerUpdates){let te=ot.data.subarray(wt*Gt/ot.data.BYTES_PER_ELEMENT,(wt+1)*Gt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,wt,ot.width,ot.height,1,mt,te)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,ot.width,ot.height,at.depth,mt,ot.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,D,ot.width,ot.height,at.depth,0,ot.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else St?Dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,ot.width,ot.height,at.depth,mt,Ut,ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,D,ot.width,ot.height,at.depth,0,mt,Ut,ot.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{St&&Pt&&e.texStorage2D(s.TEXTURE_2D,Xt,D,dt[0].width,dt[0].height);for(let ut=0,se=dt.length;ut<se;ut++)ot=dt[ut],v.format!==si?mt!==null?St?Dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,ot.width,ot.height,mt,ot.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,D,ot.width,ot.height,0,ot.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):St?Dt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,ot.width,ot.height,mt,Ut,ot.data):e.texImage2D(s.TEXTURE_2D,ut,D,ot.width,ot.height,0,mt,Ut,ot.data)}else if(v.isDataArrayTexture)if(St){if(Pt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Xt,D,at.width,at.height,at.depth),Dt)if(v.layerUpdates.size>0){let ut=xc(at.width,at.height,v.format,v.type);for(let se of v.layerUpdates){let Gt=at.data.subarray(se*ut/at.data.BYTES_PER_ELEMENT,(se+1)*ut/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,at.width,at.height,1,mt,Ut,Gt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,mt,Ut,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,D,at.width,at.height,at.depth,0,mt,Ut,at.data);else if(v.isData3DTexture)St?(Pt&&e.texStorage3D(s.TEXTURE_3D,Xt,D,at.width,at.height,at.depth),Dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,mt,Ut,at.data)):e.texImage3D(s.TEXTURE_3D,0,D,at.width,at.height,at.depth,0,mt,Ut,at.data);else if(v.isFramebufferTexture){if(Pt)if(St)e.texStorage2D(s.TEXTURE_2D,Xt,D,at.width,at.height);else{let ut=at.width,se=at.height;for(let Gt=0;Gt<Xt;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,D,ut,se,0,mt,Ut,null),ut>>=1,se>>=1}}else if(v.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ut=s.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),at.hasAttribute("drawable")||at.setAttribute("drawable",""),at.parentNode!==ut){ut.appendChild(at),d.add(v),ut.onpaint=te=>{let $t=te.changedElements;for(let Xe of d)$t.includes(Xe.image)&&(Xe.needsUpdate=!0)},ut.requestPaint();return}let se;try{se=ut.getElementImageDefaultSize(at)}catch(te){if(te.name!=="InvalidStateError")throw te;ut.requestPaint();return}let Gt=Math.ceil(se.width),wt=Math.ceil(se.height);if(Gt===0||wt===0)return;(Pt||M.__width!==Gt||M.__height!==wt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Gt,wt,0,s.RGBA,s.UNSIGNED_BYTE,null),M.__width=Gt,M.__height=wt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,at,{width:Gt,height:wt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(dt.length>0){if(St&&Pt){let ut=lt(dt[0]);e.texStorage2D(s.TEXTURE_2D,Xt,D,ut.width,ut.height)}for(let ut=0,se=dt.length;ut<se;ut++)ot=dt[ut],St?Dt&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,mt,Ut,ot):e.texImage2D(s.TEXTURE_2D,ut,D,mt,Ut,ot);v.generateMipmaps=!1}else if(St){if(Pt){let ut=lt(at);e.texStorage2D(s.TEXTURE_2D,Xt,D,ut.width,ut.height)}Dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Ut,at)}else e.texImage2D(s.TEXTURE_2D,0,D,mt,Ut,at);T(v)&&v.mipmapsAutoUpdate===!0&&S(et),ht.__version=ct.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function ze(M,v,B){if(v.image.length!==6)return;let et=me(M,v),q=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,M.__webglTexture,s.TEXTURE0+B);let ct=n.get(q);if(q.version!==ct.__version||et===!0){e.activeTexture(s.TEXTURE0+B);let ht=xe.getPrimaries(xe.workingColorSpace),nt=v.colorSpace===Ui?null:xe.getPrimaries(v.colorSpace),at=v.colorSpace===Ui||ht===nt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let mt=v.isCompressedTexture||v.image[0].isCompressedTexture,Ut=v.image[0]&&v.image[0].isDataTexture,D=[];for(let wt=0;wt<6;wt++)!mt&&!Ut?D[wt]=b(v.image[wt],!0,i.maxCubemapSize):D[wt]=Ut?v.image[wt].image:v.image[wt],D[wt]=st(v,D[wt]);let ot=D[0],dt=r.convert(v.format,v.colorSpace),St=r.convert(v.type),Pt=w(v.internalFormat,dt,St,v.normalized,v.colorSpace),Dt=v.isVideoTexture!==!0,Xt=ct.__version===void 0||et===!0,ut=q.dataReady,se=A(v,ot);Zt(s.TEXTURE_CUBE_MAP,v);let Gt;if(v.isDepthTexture){if(Pt=g(v.format===_i,v.type),Xt)if(Dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Pt,ot.width,ot.height);else for(let wt=0;wt<6;wt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Pt,ot.width,ot.height,0,dt,St,null)}else if(mt){Dt&&Xt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,se,Pt,ot.width,ot.height);for(let wt=0;wt<6;wt++){Gt=D[wt].mipmaps;for(let te=0;te<Gt.length;te++){let $t=Gt[te];v.format!==si?dt!==null?Dt?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,0,0,$t.width,$t.height,dt,$t.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,Pt,$t.width,$t.height,0,$t.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,0,0,$t.width,$t.height,dt,St,$t.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te,Pt,$t.width,$t.height,0,dt,St,$t.data)}}}else{if(Gt=v.mipmaps,Dt&&Xt){Gt.length>0&&se++;let wt=lt(D[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,se,Pt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ut){Dt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,D[wt].width,D[wt].height,dt,St,D[wt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Pt,D[wt].width,D[wt].height,0,dt,St,D[wt].data);for(let te=0;te<Gt.length;te++){let Xe=Gt[te].image[wt].image;Dt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,0,0,Xe.width,Xe.height,dt,St,Xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,Pt,Xe.width,Xe.height,0,dt,St,Xe.data)}}else{Dt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,dt,St,D[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Pt,dt,St,D[wt]);for(let te=0;te<Gt.length;te++){let $t=Gt[te];Dt?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,0,0,dt,St,$t.image[wt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,te+1,Pt,dt,St,$t.image[wt])}}}T(v)&&v.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),ct.__version=q.version,v.onUpdate&&v.onUpdate(v)}M.__version=v.version}function ae(M,v,B,et,q,ct){let ht=r.convert(B.format,B.colorSpace),nt=r.convert(B.type),at=w(B.internalFormat,ht,nt,B.normalized,B.colorSpace),mt=n.get(v),Ut=n.get(B);if(Ut.__renderTarget=v,!mt.__hasExternalTextures){let D=Math.max(1,v.width>>ct),ot=Math.max(1,v.height>>ct);q===s.TEXTURE_3D||q===s.TEXTURE_2D_ARRAY?e.texImage3D(q,ct,at,D,ot,v.depth,0,ht,nt,null):e.texImage2D(q,ct,at,D,ot,0,ht,nt,null)}e.bindFramebuffer(s.FRAMEBUFFER,M),N(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,q,Ut.__webglTexture,0,X(v)):(q===s.TEXTURE_2D||q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,q,Ut.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ge(M,v,B){if(s.bindRenderbuffer(s.RENDERBUFFER,M),v.depthBuffer){let et=v.depthTexture,q=et&&et.isDepthTexture?et.type:null,ct=g(v.stencilBuffer,q),ht=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;N(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,X(v),ct,v.width,v.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,X(v),ct,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,ct,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ht,s.RENDERBUFFER,M)}else{let et=v.textures;for(let q=0;q<et.length;q++){let ct=et[q],ht=r.convert(ct.format,ct.colorSpace),nt=r.convert(ct.type),at=w(ct.internalFormat,ht,nt,ct.normalized,ct.colorSpace);N(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,X(v),at,v.width,v.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,X(v),at,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,at,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(M,v,B){let et=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,M),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(v.depthTexture);q.__renderTarget=v;let ct=et?v.depthTexture.image[0]:v.depthTexture.image;(!q.__webglTexture||ct.width!==v.width||ct.height!==v.height)&&(ct.width=v.width,ct.height=v.height,v.depthTexture.needsUpdate=!0),et?At(v.depthTexture,0):xt(v.depthTexture,0);let ht=q.__webglTexture,nt=X(v),at=et?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,mt=v.depthTexture.format===_i?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===ui)N(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,at,ht,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,mt,at,ht,0);else if(v.depthTexture.format===_i)N(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,mt,at,ht,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,mt,at,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Le(M){let v=n.get(M),B=M.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==M.depthTexture){let et=M.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),et){let q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,et.removeEventListener("dispose",q)};et.addEventListener("dispose",q),v.__depthDisposeCallback=q}v.__boundDepthTexture=et}if(M.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)Ae(v.__webglFramebuffer[et],M,et);else M.texture.mipmaps.length>0?Ae(v.__webglFramebuffer[0],M,0):Ae(v.__webglFramebuffer,M,0);else if(B){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]===void 0)v.__webglDepthbuffer[et]=s.createRenderbuffer(),Ge(v.__webglDepthbuffer[et],M,!1);else{let q=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,ct)}}else if(M.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Ge(v.__webglDepthbuffer,M,!1);else{let q=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function be(M,v,B){let et=n.get(M);v!==void 0&&ae(et.__webglFramebuffer,M,M.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Le(M)}function He(M){let v=M.texture,B=n.get(M),et=n.get(v);M.addEventListener("dispose",$),U(M);let q=M.textures,ct=M.isWebGLCubeRenderTarget===!0,ht=q.length>1;if(ht||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=v.version,a.memory.textures++),ct){B.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(v.mipmaps.length>0){B.__webglFramebuffer[nt]=[];for(let at=0;at<v.mipmaps.length;at++)B.__webglFramebuffer[nt][at]=s.createFramebuffer()}else B.__webglFramebuffer[nt]=s.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let nt=0;nt<v.mipmaps.length;nt++)B.__webglFramebuffer[nt]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ht)for(let nt=0,at=q.length;nt<at;nt++){let mt=n.get(q[nt]);mt.__webglTexture===void 0&&(mt.__webglTexture=s.createTexture(),a.memory.textures++)}if(M.samples>0&&N(M)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let nt=0;nt<q.length;nt++){let at=q[nt];B.__webglColorRenderbuffer[nt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[nt]);let mt=r.convert(at.format,at.colorSpace),Ut=r.convert(at.type),D=w(at.internalFormat,mt,Ut,at.normalized,at.colorSpace,M.isXRRenderTarget===!0),ot=X(M);s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,D,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+nt,s.RENDERBUFFER,B.__webglColorRenderbuffer[nt])}s.bindRenderbuffer(s.RENDERBUFFER,null),M.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),Ge(B.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),Zt(s.TEXTURE_CUBE_MAP,v);for(let nt=0;nt<6;nt++)if(v.mipmaps.length>0)for(let at=0;at<v.mipmaps.length;at++)ae(B.__webglFramebuffer[nt][at],M,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,at);else ae(B.__webglFramebuffer[nt],M,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);T(v)?S(s.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let nt=0,at=q.length;nt<at;nt++){let mt=q[nt],Ut=n.get(mt),D=s.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(D=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(D,Ut.__webglTexture),Zt(D,mt),ae(B.__webglFramebuffer,M,mt,s.COLOR_ATTACHMENT0+nt,D,0),T(mt)&&S(D)}e.unbindTexture()}else{let nt=s.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(nt=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(nt,et.__webglTexture),Zt(nt,v),v.mipmaps.length>0)for(let at=0;at<v.mipmaps.length;at++)ae(B.__webglFramebuffer[at],M,v,s.COLOR_ATTACHMENT0,nt,at);else ae(B.__webglFramebuffer,M,v,s.COLOR_ATTACHMENT0,nt,0);T(v)?S(nt):v.mipmaps.length>0&&s.texParameteri(nt,s.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}M.depthBuffer&&Le(M)}function y(M){let v=M.textures;for(let B=0,et=v.length;B<et;B++){let q=v[B];if(T(q)&&q.mipmapsAutoUpdate===!0){let ct=R(M),ht=n.get(q).__webglTexture;e.bindTexture(ct,ht),S(ct),e.unbindTexture()}}}let O=[];function Q(M){if(M.samples>0){if(N(M)===!1){let v=M.textures,B=M.width,et=M.height,q=s.COLOR_BUFFER_BIT,ct=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=n.get(M),nt=v.length>1;if(nt)for(let mt=0;mt<v.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let mt=0;mt<v.length;mt++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(q|=s.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(q|=s.STENCIL_BUFFER_BIT)),nt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ht.__webglColorRenderbuffer[mt]);let Ut=n.get(v[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ut,0)}s.blitFramebuffer(0,0,B,et,0,0,B,et,q,s.NEAREST),l===!0&&(O.length=0,O.push(s.COLOR_ATTACHMENT0+mt),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&O.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,O))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),nt)for(let mt=0;mt<v.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,ht.__webglColorRenderbuffer[mt]);let Ut=n.get(v[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ht.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Ut,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&l){let v=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function X(M){return Math.min(i.maxSamples,M.samples)}function N(M){let v=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function _t(M){let v=a.render.frame;c.get(M)!==v&&(c.set(M,v),M.update())}function st(M,v){let B=M.colorSpace,et=M.format,q=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||B!==dr&&B!==Ui&&(xe.getTransfer(B)===Ee?(et!==si||q!==Sn)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",B)),v}function lt(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(u.width=M.naturalWidth||M.width,u.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(u.width=M.displayWidth,u.height=M.displayHeight):(u.width=M.width,u.height=M.height),u}this.allocateTextureUnit=ft,this.resetTextureUnits=J,this.getTextureUnits=pt,this.setTextureUnits=vt,this.setTexture2D=xt,this.setTexture2DArray=Et,this.setTexture3D=Lt,this.setTextureCube=At,this.rebindTextures=be,this.setupRenderTarget=He,this.updateRenderTargetMipmap=y,this.updateMultisampleRenderTarget=Q,this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=N,this.dispose=Z}function Y0(s,t){function e(n,i=Ui){let r,a=xe.getTransfer(i);if(n===Sn)return s.UNSIGNED_BYTE;if(n===oo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===sc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===rc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===nc)return s.BYTE;if(n===ic)return s.SHORT;if(n===qs)return s.UNSIGNED_SHORT;if(n===ao)return s.INT;if(n===ni)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===ii)return s.HALF_FLOAT;if(n===ac)return s.ALPHA;if(n===oc)return s.RGB;if(n===si)return s.RGBA;if(n===ui)return s.DEPTH_COMPONENT;if(n===_i)return s.DEPTH_STENCIL;if(n===co)return s.RED;if(n===ho)return s.RED_INTEGER;if(n===Qi)return s.RG;if(n===uo)return s.RG_INTEGER;if(n===fo)return s.RGBA_INTEGER;if(n===Br||n===kr||n===zr||n===Gr)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===po||n===mo||n===go||n===xo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===yo||n===vo||n===Mo||n===bo||n===Vr||n===So)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===yo)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Mo)return r.COMPRESSED_R11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vr)return r.COMPRESSED_RG11_EAC;if(n===So)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wo||n===To||n===Ao||n===Eo||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ro)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Co)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Io)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Do)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===No)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bo||n===ko||n===zo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bo)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Go||n===Vo||n===Hr||n===Ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J0=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:Z0,fragmentShader:J0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rc=class extends di{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,u=null,c=null,d=null,h=null,f=null,x=null,_=typeof XRWebGLBinding<"u",p=new Ec,m={},b=e.getContextAttributes(),T=null,S=null,R=[],w=[],g=new le,A=null,U=null,I=new gn;I.viewport=new Pe;let z=new gn;z.viewport=new Pe;let $=[I,z],k=new so,G=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let xt=R[tt];return xt===void 0&&(xt=new zs,R[tt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(tt){let xt=R[tt];return xt===void 0&&(xt=new zs,R[tt]=xt),xt.getGripSpace()},this.getHand=function(tt){let xt=R[tt];return xt===void 0&&(xt=new zs,R[tt]=xt),xt.getHandSpace()};function rt(tt){let xt=w.indexOf(tt.inputSource);if(xt===-1)return;let Et=R[xt];Et!==void 0&&(Et.update(tt.inputSource,tt.frame,u||a),Et.dispatchEvent({type:tt.type,data:tt.inputSource}))}function P(){i.removeEventListener("select",rt),i.removeEventListener("selectstart",rt),i.removeEventListener("selectend",rt),i.removeEventListener("squeeze",rt),i.removeEventListener("squeezestart",rt),i.removeEventListener("squeezeend",rt),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",F);for(let tt=0;tt<R.length;tt++){let xt=w[tt];xt!==null&&(w[tt]=null,R[tt].disconnect(xt))}G=null,Z=null,p.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(T),f=null,h=null,d=null,i=null,S=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(g.width,g.height,!1),U!==null){let tt=U.camera;tt.fov=U.fov,tt.zoom=U.zoom,tt.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(tt){u=tt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",rt),i.addEventListener("selectstart",rt),i.addEventListener("selectend",rt),i.addEventListener("squeeze",rt),i.addEventListener("squeezestart",rt),i.addEventListener("squeezeend",rt),i.addEventListener("end",P),i.addEventListener("inputsourceschange",F),b.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Lt=null,At=null;b.depth&&(At=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=b.stencil?_i:ui,Lt=b.stencil?ps:ni);let Yt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Yt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new In(h.textureWidth,h.textureHeight,{format:si,type:Sn,depthTexture:new Di(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Et={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new In(f.framebufferWidth,f.framebufferHeight,{format:si,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await i.requestReferenceSpace(o),ft.setContext(i),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function F(tt){for(let xt=0;xt<tt.removed.length;xt++){let Et=tt.removed[xt],Lt=w.indexOf(Et);Lt>=0&&(w[Lt]=null,R[Lt].disconnect(Et))}for(let xt=0;xt<tt.added.length;xt++){let Et=tt.added[xt],Lt=w.indexOf(Et);if(Lt===-1){for(let Yt=0;Yt<R.length;Yt++)if(Yt>=w.length){w.push(Et),Lt=Yt;break}else if(w[Yt]===null){w[Yt]=Et,Lt=Yt;break}if(Lt===-1)break}let At=R[Lt];At&&At.connect(Et)}}function V(tt,xt){xt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(xt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let xt=tt.near,Et=tt.far;p.texture!==null&&(p.depthNear>0&&(xt=p.depthNear),p.depthFar>0&&(Et=p.depthFar)),k.near=z.near=I.near=xt,k.far=z.far=I.far=Et,(G!==k.near||Z!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,Z=k.far),k.layers.mask=tt.layers.mask|6,I.layers.mask=k.layers.mask&-5,z.layers.mask=k.layers.mask&-3;let Lt=tt.parent,At=k.cameras;V(k,Lt);for(let Yt=0;Yt<At.length;Yt++)V(At[Yt],Lt);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),U===null&&tt.isPerspectiveCamera&&(U={camera:tt,fov:tt.fov,zoom:tt.zoom}),J(tt,k,Lt)};function J(tt,xt,Et){Et===null?tt.matrix.copy(xt.matrixWorld):(tt.matrix.copy(Et.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(xt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(xt.projectionMatrix),tt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ka*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(tt){l=tt,h!==null&&(h.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(tt){return m[tt]};let pt=null;function vt(tt,xt){if(c=xt.getViewerPose(u||a),x=xt,c!==null){let Et=c.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let Lt=!1;Et.length!==k.cameras.length&&(k.cameras.length=0,Lt=!0);for(let Vt=0;Vt<Et.length;Vt++){let Zt=Et[Vt],me=null;if(f!==null)me=f.getViewport(Zt);else{let Ie=d.getViewSubImage(h,Zt);me=Ie.viewport,Vt===0&&(t.setRenderTargetTextures(S,Ie.colorTexture,Ie.depthStencilTexture),t.setRenderTarget(S))}let ie=$[Vt];ie===void 0&&(ie=new gn,ie.layers.enable(Vt),ie.viewport=new Pe,$[Vt]=ie),ie.matrix.fromArray(Zt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Zt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(me.x,me.y,me.width,me.height),Vt===0&&(k.matrix.copy(ie.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Lt===!0&&k.cameras.push(ie)}let At=i.enabledFeatures;if(At&&At.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Vt=d.getDepthInformation(Et[0]);Vt&&Vt.isValid&&Vt.texture&&p.init(Vt,i.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Vt=0;Vt<Et.length;Vt++){let Zt=Et[Vt].camera;if(Zt){let me=m[Zt];me||(me=new Ar,m[Zt]=me);let ie=d.getCameraImage(Zt);me.sourceTexture=ie}}}}for(let Et=0;Et<R.length;Et++){let Lt=w[Et],At=R[Et];Lt!==null&&At!==void 0&&At.update(Lt,xt,u||a)}pt&&pt(tt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),x=null}let ft=new Nu;ft.setAnimationLoop(vt),this.setAnimationLoop=function(tt){pt=tt},this.dispose=function(){}}},K0=new pe,Wu=new re;Wu.set(-1,0,0,0,1,0,0,0,1);function j0(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,pc(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,b,T,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),c(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,S)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,T):m.isSpriteMaterial?u(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===en&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===en&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=t.get(m),T=b.envMap,S=b.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(K0.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let b=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Q0(s,t,e,n){let i={},r={};function a(b,T){let S=T.program;n.uniformBlockBinding(b,S,i[b.id])}function o(b,T){let S=i[b.id];S===void 0&&(x(b),S=l(b),i[b.id]=S,b.addEventListener("dispose",p));let R=T.program;n.updateUBOMapping(b,R);let w=t.render.frame;r[b.id]!==w&&(u(b),r[b.id]=w)}function l(b){let T=s.createBuffer(),S=b.__size,R=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,S,R),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function u(b){let T=i[b.id],S=b.uniforms,R=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let w=0,g=S.length;w<g;w++){let A=S[w];if(Array.isArray(A))for(let U=0,I=A.length;U<I;U++)c(A[U],w,U,R);else c(A,w,0,R)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(b,T,S,R){if(h(b,T,S,R)===!0){let w=b.__offset,g=b.value;if(Array.isArray(g)){let A=0;for(let U=0;U<g.length;U++){let I=g[U],z=_(I,!0);d(I,b.__data,A),A+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,b.__data)}}function d(b,T,S){typeof b=="number"||typeof b=="boolean"?T[S]=b:b.isMatrix3?(T[S]=b.elements[0],T[S+1]=b.elements[1],T[S+2]=b.elements[2],T[S+3]=0,T[S+4]=b.elements[3],T[S+5]=b.elements[4],T[S+6]=b.elements[5],T[S+7]=0,T[S+8]=b.elements[6],T[S+9]=b.elements[7],T[S+10]=b.elements[8],T[S+11]=0):ArrayBuffer.isView(b)?T.set(b.subarray(0,T.length-S),S):b.toArray(T,S)}function h(b,T,S,R){let w=b.value,g=T+"_"+S;if(Array.isArray(w)){R[g]===void 0&&(R[g]=[]);let A=R[g],U=!1;for(let I=0;I<w.length;I++)f(w[I],A,I)===!0&&(U=!0);return U}return f(w,R,g)}function f(b,T,S){if(T[S]===void 0)return typeof b=="number"||typeof b=="boolean"?T[S]=b:ArrayBuffer.isView(b)?T[S]=b.slice():T[S]=b.clone(),!0;{let R=T[S];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return T[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function x(b){let T=b.uniforms,S=0,R=16;for(let g=0,A=T.length;g<A;g++){let U=Array.isArray(T[g])?T[g]:[T[g]];for(let I=0,z=U.length;I<z;I++){let $=U[I],k=Array.isArray($.value)?$.value:[$.value],G=Array.isArray(T[g])||Array.isArray($.value),Z=S;for(let P=0,F=k.length;P<F;P++){let V=k[P],J=_(V,G),pt=S%R,vt=pt%J.boundary,ft=pt+vt;S+=vt,ft!==0&&R-ft<J.storage&&(S+=R-ft),P===0&&(Z=S),S+=J.storage}let rt=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new rt((S-Z)/Float32Array.BYTES_PER_ELEMENT),$.__offset=Z}}let w=S%R;return w>0&&(S+=R-w),b.__size=S,b.__cache={},this}function _(b,T){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",b),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(b){let T=b.target;T.removeEventListener("dispose",p),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function m(){for(let b in i)s.deleteBuffer(i[b]);i={},r={}}return{bind:a,update:o,dispose:m}}var tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function ex(){return yi===null&&(yi=new vr(tx,16,16,Qi,ii),yi.name="DFG_LUT",yi.minFilter=xn,yi.magFilter=xn,yi.wrapS=ci,yi.wrapT=ci,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Jo=class{constructor(t={}){let{canvas:e=ru(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Sn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=f,p=new Set([fo,uo,ho]),m=new Set([Sn,ni,qs,ps,oo,lo]),b=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,g=[],A=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,$=null,k=null,G=null,Z=null;this._outputColorSpace=an;let rt=0,P=0,F=null,V=-1,J=null,pt=new Pe,vt=new Pe,ft=null,tt=new Jt(0),xt=0,Et=e.width,Lt=e.height,At=1,Yt=null,fe=null,Vt=new Pe(0,0,Et,Lt),Zt=new Pe(0,0,Et,Lt),me=!1,ie=new qi,Ie=new Ha,ve=!1,ze=!1,ae=new pe,Ge=new it,Ae=new Pe,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function He(){return F===null?At:1}let y=n;function O(E,H){return e.getContext(E,H)}let Q,X,N,_t,st,lt,M,v,B,et,q,ct,ht,nt,at,mt,Ut,D,ot,dt,St,Pt,Dt;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),y===null){let H="webgl2";if(y=O(H,E),y===null)throw O(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xt()}catch(E){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Qt("WebGLRenderer: "+E.message),E}function Xt(){Q=new dg(y),Q.init(),St=new Y0(y,Q),X=new eg(y,Q,t,St),N=new X0(y,Q),X.reversedDepthBuffer&&h&&N.buffers.depth.setReversed(!0),k=y.createFramebuffer(),G=y.createFramebuffer(),Z=y.createFramebuffer(),_t=new mg(y),st=new L0,lt=new q0(y,Q,N,st,X,St,_t),M=new ug(I),v=new pf(y),Pt=new Qm(y,v),B=new fg(y,v,_t,Pt),et=new xg(y,B,v,Pt,_t),D=new gg(y,X,lt),at=new ng(st),q=new P0(I,M,Q,X,Pt,at),ct=new j0(I,st),ht=new N0,nt=new z0(Q),Ut=new jm(I,M,N,et,x,l),mt=new $0(I,et,X),Dt=new Q0(y,_t,X,N),ot=new tg(y,Q,_t),dt=new pg(y,Q,_t),_t.programs=q.programs,I.capabilities=X,I.extensions=Q,I.properties=st,I.renderLists=ht,I.shadowMap=mt,I.state=N,I.info=_t}_!==Sn&&(U=new yg(_,e.width,e.height,o,i,r));let ut=new Rc(I,y);this.xr=ut,this.getContext=function(){return y},this.getContextAttributes=function(){return y.getContextAttributes()},this.forceContextLoss=function(){let E=Q.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Q.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return At},this.setPixelRatio=function(E){E===void 0||E===At||(At=E,this.setSize(Et,Lt,!1))},this.getSize=function(E){return E.set(Et,Lt)},this.setSize=function(E,H,K=!0){if(ut.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=E,Lt=H,e.width=Math.floor(E*At),e.height=Math.floor(H*At),K===!0&&(e.style.width=E+"px",e.style.height=H+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(Et*At,Lt*At).floor()},this.setDrawingBufferSize=function(E,H,K){Et=E,Lt=H,At=K,e.width=Math.floor(E*K),e.height=Math.floor(H*K),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(_===Sn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(pt)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,H,K,Y){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,H,K,Y),N.viewport(pt.copy(Vt).multiplyScalar(He()).round())},this.getScissor=function(E){return E.copy(Zt)},this.setScissor=function(E,H,K,Y){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,H,K,Y),N.scissor(vt.copy(Zt).multiplyScalar(He()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(E){N.setScissorTest(me=E)},this.setOpaqueSort=function(E){Yt=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,K=!0){let Y=0;if(E){let j=!1;if(F!==null){let It=F.texture.format;j=p.has(It)}if(j){let It=F.texture.type,Nt=m.has(It),Tt=Ut.getClearColor(),Ft=Ut.getClearAlpha(),Wt=Tt.r,jt=Tt.g,he=Tt.b;Nt?(b[0]=Wt,b[1]=jt,b[2]=he,b[3]=Ft,y.clearBufferuiv(y.COLOR,0,b)):(T[0]=Wt,T[1]=jt,T[2]=he,T[3]=Ft,y.clearBufferiv(y.COLOR,0,T))}else Y|=y.COLOR_BUFFER_BIT}H&&(Y|=y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Y|=y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&y.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),$=E},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),U!==null&&U.dispose(),Ut.dispose(),ht.dispose(),nt.dispose(),lt.dispose(),st.dispose(),M.dispose(),et.dispose(),B.dispose(),Pt.dispose(),Dt.dispose(),q.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Un),ut.removeEventListener("sessionend",vn),on.stop()};function se(E){E.preventDefault(),dc("WebGLRenderer: Context Lost."),z=!0}function Gt(){dc("WebGLRenderer: Context Restored."),z=!1;let E=_t.autoReset,H=mt.enabled,K=mt.autoUpdate,Y=mt.needsUpdate,j=mt.type;Xt(),_t.autoReset=E,mt.enabled=H,mt.autoUpdate=K,mt.needsUpdate=Y,mt.type=j}function wt(E){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function te(E){let H=E.target;H.removeEventListener("dispose",te),$t(H)}function $t(E){Xe(E),st.remove(E)}function Xe(E){let H=st.get(E).programs;H!==void 0&&(H.forEach(function(K){q.releaseProgram(K)}),(E.isShaderMaterial||E.isNodeMaterial)&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,K,Y,j,It){H===null&&(H=Le);let Nt=j.isMesh&&j.matrixWorld.determinantAffine()<0,Tt=Qe(E,H,K,Y,j);N.setMaterial(Y,Nt);let Ft=K.index,Wt=1;if(Y.wireframe===!0){if(Ft=B.getWireframeAttribute(K),Ft===void 0)return;Wt=2}let jt=K.drawRange,he=K.attributes.position,Ht=jt.start*Wt,oe=(jt.start+jt.count)*Wt;It!==null&&(Ht=Math.max(Ht,It.start*Wt),oe=Math.min(oe,(It.start+It.count)*Wt)),Ft!==null?(Ht=Math.max(Ht,0),oe=Math.min(oe,Ft.count)):he!=null&&(Ht=Math.max(Ht,0),oe=Math.min(oe,he.count));let Fe=oe-Ht;if(Fe<0||Fe===1/0)return;Pt.setup(j,Y,Tt,K,Ft);let Me,Te=ot;if(Ft!==null&&(Me=v.get(Ft),Te=dt,Te.setIndex(Me)),j.isMesh)Y.wireframe===!0?(N.setLineWidth(Y.wireframeLinewidth*He()),Te.setMode(y.LINES)):Te.setMode(y.TRIANGLES);else if(j.isLine){let Ye=Y.linewidth;Ye===void 0&&(Ye=1),N.setLineWidth(Ye*He()),j.isLineSegments?Te.setMode(y.LINES):j.isLineLoop?Te.setMode(y.LINE_LOOP):Te.setMode(y.LINE_STRIP)}else j.isPoints?Te.setMode(y.POINTS):j.isSprite&&Te.setMode(y.TRIANGLES);if(j.isBatchedMesh)if(Q.get("WEBGL_multi_draw"))Te.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ye=j._multiDrawStarts,Bt=j._multiDrawCounts,Ze=j._multiDrawCount,ye=Ft?v.get(Ft).bytesPerElement:1,wi=st.get(Y).currentProgram.getUniforms();for(let bt=0;bt<Ze;bt++)wi.setValue(y,"_gl_DrawID",bt),Te.render(Ye[bt]/ye,Bt[bt])}else if(j.isInstancedMesh)Te.renderInstances(Ht,Fe,j.count);else if(K.isInstancedBufferGeometry){let Ye=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Bt=Math.min(K.instanceCount,Ye);Te.renderInstances(Ht,Fe,Bt)}else Te.render(Ht,Fe)};function _n(E,H,K,Y){$!==null&&E.isNodeMaterial&&$.setObject(Y,E),ve===!0&&at.setState(E,K,!1),E.transparent===!0&&E.side===$n&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,Se(E,H,Y),E.side=Ki,E.needsUpdate=!0,Se(E,H,Y),E.side=$n):Se(E,H,Y)}this.compile=function(E,H,K=null){K===null&&(K=E),$!==null&&$.renderStart(E,H,K),w=nt.get(K),w.init(H),A.push(w),K.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),E!==K&&E.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(w.pushLight(j),j.castShadow&&w.pushShadow(j))}),w.setupLights(),$!==null&&$.updateLights(w.state.lightsArray),ze=this.localClippingEnabled,ve=at.init(this.clippingPlanes,ze),ve===!0&&at.setGlobalState(this.clippingPlanes,H),$!==null&&mt.render(w.state.shadowsArray,K,H);let Y=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let It=j.material;if(It)if(Array.isArray(It))for(let Nt=0;Nt<It.length;Nt++){let Tt=It[Nt];_n(Tt,K,H,j),Y.add(Tt)}else _n(It,K,H,j),Y.add(It)}),w=A.pop(),$!==null&&$.renderEnd(),Y},this.compileAsync=function(E,H,K=null){let Y=this.compile(E,H,K);return new Promise(j=>{function It(){if(Y.forEach(function(Nt){let Ft=st.get(Nt).currentProgram;(Ft===void 0||Ft.isReady())&&Y.delete(Nt)}),Y.size===0){j(E);return}setTimeout(It,10)}Q.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let yn=null;function is(E){yn&&yn(E)}function Un(){on.stop()}function vn(){on.start()}let on=new Nu;on.setAnimationLoop(is),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(E){yn=E,ut.setAnimationLoop(E),E===null?on.stop():on.start()},ut.addEventListener("sessionstart",Un),ut.addEventListener("sessionend",vn),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;$!==null&&$.renderStart(E,H);let K=ut.enabled===!0&&ut.isPresenting===!0,Y=U!==null&&(F===null||K)&&U.begin(I,F);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(H),H=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(I,E,H,F),w=nt.get(E,A.length),w.init(H),w.state.textureUnits=lt.getTextureUnits(),A.push(w),ae.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ie.setFromArrayCamera(H):ie.setFromProjectionMatrix(ae,Gn,H.reversedDepth),ze=this.localClippingEnabled,ve=at.init(this.clippingPlanes,ze),R=ht.get(E,g.length),R.init(),g.push(R),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let Nt=I.xr.getDepthSensingMesh();Nt!==null&&Fn(Nt,H,-1/0,I.sortObjects)}Fn(E,H,0,I.sortObjects),R.finish(),$!==null&&$.updateLights(w.state.lightsArray),I.sortObjects===!0&&R.sort(Yt,fe),be=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,be&&Ut.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),ve===!0&&at.beginShadows();let j=w.state.shadowsArray;if(mt.render(j,E,H),ve===!0&&at.endShadows(),(Y&&U.hasRenderPass())===!1){let Nt=R.opaque,Tt=R.transmissive;if(w.setupLights(),H.isArrayCamera){let Ft=H.cameras;if(Tt.length>0)for(let Wt=0,jt=Ft.length;Wt<jt;Wt++){let he=Ft[Wt];Yn(Nt,Tt,E,he)}be&&Ut.render(E);for(let Wt=0,jt=Ft.length;Wt<jt;Wt++){let he=Ft[Wt];On(R,E,he,he.viewport)}}else Tt.length>0&&Yn(Nt,Tt,E,H),be&&Ut.render(E),On(R,E,H)}F!==null&&P===0&&(lt.updateMultisampleRenderTarget(F),lt.updateRenderTargetMipmap(F)),Y&&U.end(I),E.isScene===!0&&E.onAfterRender(I,E,H),Pt.resetDefaultState(),V=-1,J=null,A.pop(),A.length>0?(w=A[A.length-1],lt.setTextureUnits(w.state.textureUnits),ve===!0&&at.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,$!==null&&$.renderEnd()};function Fn(E,H,K,Y){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let Nt=H.isArrayCamera?Ie:ie;if(!E.frustumCulled||E.intersectsFrustum(Nt)){Y&&Ae.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ae);let Tt=et.update(E),Ft=E.material;Ft.visible&&R.push(E,Tt,Ft,K,Ae.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=H.isArrayCamera?Ie:ie;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let Tt=et.update(E),Ft=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ae.copy(E.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Ae.copy(Tt.boundingSphere.center)),Ae.applyMatrix4(E.matrixWorld).applyMatrix4(ae)),Array.isArray(Ft)){let Wt=Tt.groups;for(let jt=0,he=Wt.length;jt<he;jt++){let Ht=Wt[jt],oe=Ft[Ht.materialIndex];oe&&oe.visible&&R.push(E,Tt,oe,K,Ae.z,Ht,H)}}else Ft.visible&&R.push(E,Tt,Ft,K,Ae.z,null,H)}}}let It=E.children;for(let Nt=0,Tt=It.length;Nt<Tt;Nt++)Fn(It[Nt],H,K,Y)}function On(E,H,K,Y){let{opaque:j,transmissive:It,transparent:Nt}=E;w.setupLightsView(K),ve===!0&&at.setGlobalState(I.clippingPlanes,K),Y&&N.viewport(pt.copy(Y)),j.length>0&&An(j,H,K),It.length>0&&An(It,H,K),Nt.length>0&&An(Nt,H,K),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function Yn(E,H,K,Y){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let Ht=Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new In(1,1,{generateMipmaps:!0,type:Ht?ii:Sn,minFilter:fs,samples:Math.max(4,X.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let It=w.state.transmissionRenderTarget[Y.id],Nt=Y.viewport||pt;It.setSize(Nt.z*I.transmissionResolutionScale,Nt.w*I.transmissionResolutionScale);let Tt=I.getRenderTarget(),Ft=I.getActiveCubeFace(),Wt=I.getActiveMipmapLevel();I.setRenderTarget(It),I.getClearColor(tt),xt=I.getClearAlpha(),xt<1&&I.setClearColor(16777215,.5),I.clear(),be&&Ut.render(K);let jt=I.toneMapping;I.toneMapping=xi;let he=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),ve===!0&&at.setGlobalState(I.clippingPlanes,Y),An(E,K,Y),lt.updateMultisampleRenderTarget(It),lt.updateRenderTargetMipmap(It),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let oe=0,Fe=H.length;oe<Fe;oe++){let Me=H[oe],{object:Te,geometry:Ye,material:Bt,group:Ze}=Me;if(Bt.side===$n&&Te.layers.test(Y.layers)){let ye=Bt.side;Bt.side=en,Bt.needsUpdate=!0,ln(Te,K,Y,Ye,Bt,Ze),Bt.side=ye,Bt.needsUpdate=!0,Ht=!0}}Ht===!0&&(lt.updateMultisampleRenderTarget(It),lt.updateRenderTargetMipmap(It))}I.setRenderTarget(Tt,Ft,Wt),I.setClearColor(tt,xt),he!==void 0&&(Y.viewport=he),I.toneMapping=jt}function An(E,H,K){let Y=H.isScene===!0?H.overrideMaterial:null;for(let j=0,It=E.length;j<It;j++){let Nt=E[j],{object:Tt,geometry:Ft,group:Wt}=Nt,jt=Nt.material;jt.allowOverride===!0&&Y!==null&&(jt=Y),Tt.layers.test(K.layers)&&ln(Tt,H,K,Ft,jt,Wt)}}function ln(E,H,K,Y,j,It){$!==null&&j.isNodeMaterial&&$.setObject(E,j),E.onBeforeRender(I,H,K,Y,j,It),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(I,H,K,Y,E,It),j.transparent===!0&&j.side===$n&&j.forceSinglePass===!1?(j.side=en,j.needsUpdate=!0,I.renderBufferDirect(K,H,Y,j,E,It),j.side=Ki,j.needsUpdate=!0,I.renderBufferDirect(K,H,Y,j,E,It),j.side=$n):I.renderBufferDirect(K,H,Y,j,E,It),E.onAfterRender(I,H,K,Y,j,It)}function ee(E){let H=0;for(let K of E)K.texture!==null&&H++;return H}function Se(E,H,K){H.isScene!==!0&&(H=Le);let Y=st.get(E),j=w.state.lights,It=w.state.shadowsArray,Nt=j.state.version,Tt=q.getParameters(E,j.state,It,H,K,w.state.lightProbeGridArray),Ft=q.getProgramCacheKey(Tt),Wt=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let jt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=M.get(E.envMap||Y.environment,jt),Y.envMapRotation=Y.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Wt===void 0&&(E.addEventListener("dispose",te),Wt=new Map,Y.programs=Wt,Y.programVariants=new Map);let he=Wt.get(Ft);if(he!==void 0){if(Y.currentProgram===he&&Y.lightsStateVersion===Nt)return pn(E,Tt),he}else Tt.uniforms=q.getUniforms(E),$!==null&&E.isNodeMaterial&&$.build(E,K,Tt),E.onBeforeCompile(Tt,I),he=q.acquireProgram(Tt,Ft),Wt.set(Ft,he),Y.uniforms=Tt.uniforms;let Ht=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ht.clippingPlanes=at.uniform),pn(E,Tt),Y.needsLights=Zr(E),Y.lightsStateVersion=Nt,Y.needsLights&&(Ht.ambientLightColor.value=j.state.ambient,Ht.sunLights.value=j.state.sun,Ht.sunLightShadows.value=j.state.sunShadow,Ht.directionalLights.value=j.state.directional,Ht.directionalLightShadows.value=j.state.directionalShadow,Ht.spotLights.value=j.state.spot,Ht.spotLightShadows.value=j.state.spotShadow,Ht.rectAreaLights.value=j.state.rectArea,Ht.ltc_1.value=j.state.rectAreaLTC1,Ht.ltc_2.value=j.state.rectAreaLTC2,Ht.pointLights.value=j.state.point,Ht.pointLightShadows.value=j.state.pointShadow,Ht.hemisphereLights.value=j.state.hemi,Ht.sunShadowMatrix.value=j.state.sunShadowMatrix,Ht.sunShadowCascade.value=j.state.sunShadowCascade,Ht.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ht.spotLightMatrix.value=j.state.spotLightMatrix,Ht.spotLightMap.value=j.state.spotLightMap,Ht.pointShadowMatrix.value=j.state.pointShadowMatrix),Y.numLightProbeGrids=ee(w.state.lightProbeGridArray),Y.currentProgram=he,Y.uniformsList=null,he}function Re(E,H,K,Y,j){let It=st.get(E),Nt=It.currentProgram.id+","+Y+","+j,Tt=It.programVariants.get(Nt);return Tt===void 0?(Tt=Se(E,H,K),It.programVariants.set(Nt,Tt)):(It.currentProgram=Tt,It.uniformsList=null,It.outputColorSpace=Y,It.toneMapping=j),Tt}function Ue(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Ys.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function pn(E,H){let K=st.get(E);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function Qe(E,H,K,Y,j){H.isScene!==!0&&(H=Le),lt.resetTextureUnits();let It=H.fog,Nt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,Tt=F===null?I.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:xe.workingColorSpace,Ft=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Wt=M.get(Y.envMap||Nt,Ft),jt=Y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,he=!!K.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ht=!!K.morphAttributes.position,oe=!!K.morphAttributes.normal,Fe=!!K.morphAttributes.color,Me=xi;Y.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Me=I.toneMapping);let Te=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ye=Te!==void 0?Te.length:0,Bt=st.get(Y),Ze=w.state.lights;if(ve===!0&&(ze===!0||E!==J)){let Ce=E===J&&Y.id===V;at.setState(Y,E,Ce)}let ye=!1,wi=!1;Y.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Ze.state.version||j.isBatchedMesh&&Bt.batching===!1||!j.isBatchedMesh&&Bt.batching===!0||j.isBatchedMesh&&Bt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Bt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Bt.instancing===!1||!j.isInstancedMesh&&Bt.instancing===!0||j.isSkinnedMesh&&Bt.skinning===!1||!j.isSkinnedMesh&&Bt.skinning===!0||j.isInstancedMesh&&Bt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Bt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Bt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Bt.instancingMorph===!1&&j.morphTexture!==null||Bt.envMap!==Wt||Y.fog===!0&&Bt.fog!==It||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==at.numPlanes||Bt.numIntersection!==at.numIntersection)||Bt.vertexAlphas!==jt||Bt.vertexTangents!==he||Bt.morphTargets!==Ht||Bt.morphNormals!==oe||Bt.morphColors!==Fe||Bt.morphTargetsCount!==Ye||Bt.numLightProbeGrids!==ee(w.state.lightProbeGridArray)?ye=!0:(Bt.outputColorSpace!==Tt||Bt.toneMapping!==Me)&&(wi=!0):(ye=!0,Bt.__version=Y.version);let bt=Bt.currentProgram;(ye===!0||wi===!0)&&(bt=wi===!0?Re(Y,H,j,Tt,Me):Se(Y,H,j),$&&Y.isNodeMaterial&&$.onUpdateProgram(Y,bt,Bt));let En=!1,Bn=!1,kn=!1,ge=bt.getUniforms(),Oe=Bt.uniforms;if(N.useProgram(bt.program)&&(En=!0,Bn=!0,kn=!0),Y.id!==V&&(V=Y.id,Bn=!0),En||J!==E){N.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ge.setValue(y,"projectionMatrix",E.projectionMatrix),ge.setValue(y,"viewMatrix",E.matrixWorldInverse);let We=ge.map.cameraPosition;We!==void 0&&We.setValue(y,Ge.setFromMatrixPosition(E.matrixWorld)),X.logarithmicDepthBuffer&&ge.setValue(y,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ge.setValue(y,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,Bn=!0,kn=!0)}if(Bt.needsLights&&(Ze.state.sunShadowMap.length>0&&ge.setValue(y,"sunShadowMap",Ze.state.sunShadowMap,lt),Ze.state.directionalShadowMap.length>0&&ge.setValue(y,"directionalShadowMap",Ze.state.directionalShadowMap,lt),Ze.state.spotShadowMap.length>0&&ge.setValue(y,"spotShadowMap",Ze.state.spotShadowMap,lt),Ze.state.pointShadowMap.length>0&&ge.setValue(y,"pointShadowMap",Ze.state.pointShadowMap,lt)),j.isSkinnedMesh){ge.setOptional(y,j,"bindMatrix"),ge.setOptional(y,j,"bindMatrixInverse");let Ce=j.skeleton;Ce&&(Ce.boneTexture===null&&Ce.computeBoneTexture(),ge.setValue(y,"boneTexture",Ce.boneTexture,lt))}j.isBatchedMesh&&(ge.setOptional(y,j,"batchingTexture"),ge.setValue(y,"batchingTexture",j._matricesTexture,lt),ge.setOptional(y,j,"batchingIdTexture"),ge.setValue(y,"batchingIdTexture",j._indirectTexture,lt),ge.setOptional(y,j,"batchingColorTexture"),j._colorsTexture!==null&&ge.setValue(y,"batchingColorTexture",j._colorsTexture,lt));let mn=K.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&D.update(j,K,bt),(Bn||Bt.receiveShadow!==j.receiveShadow)&&(Bt.receiveShadow=j.receiveShadow,ge.setValue(y,"receiveShadow",j.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(Oe.envMapIntensity.value=H.environmentIntensity),Oe.dfgLUT!==void 0&&(Oe.dfgLUT.value=ex()),Bn){if(ge.setValue(y,"toneMappingExposure",I.toneMappingExposure),Bt.needsLights&&Zn(Oe,kn),It&&Y.fog===!0&&ct.refreshFogUniforms(Oe,It),ct.refreshMaterialUniforms(Oe,Y,At,Lt,w.state.transmissionRenderTarget[E.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Ce=S,We=0;for(let cn of w.state.lightProbeGridArray)cn.texture!==null&&(Ce.textures[We]=cn.texture,Ce.min[We]=cn.boundingBox.min,Ce.max[We]=cn.boundingBox.max,Ce.resolution[We]=cn.resolution,Ce.intensity[We]=cn.intensity,We++);for(let cn in Ce)Ce[cn].length=We;Oe.probesSH.value=Ce.textures,Oe.probesMin.value=Ce.min,Oe.probesMax.value=Ce.max,Oe.probesResolution.value=Ce.resolution,Oe.probesIntensity.value=Ce.intensity}Ys.upload(y,Ue(Bt),Oe,lt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ys.upload(y,Ue(Bt),Oe,lt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ge.setValue(y,"center",j.center),ge.setValue(y,"modelViewMatrix",j.modelViewMatrix),ge.setValue(y,"normalMatrix",j.normalMatrix),ge.setValue(y,"modelMatrix",j.matrixWorld),Y.uniformsGroups!==void 0){let Ce=Y.uniformsGroups;for(let We=0,cn=Ce.length;We<cn;We++){let ir=Ce[We];Dt.update(ir,bt),Dt.bind(ir,bt)}}return bt}function Zn(E,H){E.ambientLightColor.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Zr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,H,K){let Y=st.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),st.get(E.texture).__webglTexture=H,st.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:K,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let K=st.get(E);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,K=0){F=E,rt=H,P=K;let Y=null,j=!1,It=!1;if(E){let Tt=st.get(E);if(Tt.__useDefaultFramebuffer!==void 0){N.bindFramebuffer(y.FRAMEBUFFER,Tt.__webglFramebuffer),pt.copy(E.viewport),vt.copy(E.scissor),ft=E.scissorTest,N.viewport(pt),N.scissor(vt),N.setScissorTest(ft),V=-1;return}else if(Tt.__webglFramebuffer===void 0)lt.setupRenderTarget(E);else if(Tt.__hasExternalTextures)lt.rebindTextures(E,st.get(E.texture).__webglTexture,st.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let jt=E.depthTexture;if(Tt.__boundDepthTexture!==jt){if(jt!==null&&st.has(jt)&&(E.width!==jt.image.width||E.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(E)}}let Ft=E.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(It=!0);let Wt=st.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[H])?Y=Wt[H][K]:Y=Wt[H],j=!0):E.samples>0&&lt.useMultisampledRTT(E)===!1?Y=st.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?Y=Wt[K]:Y=Wt,pt.copy(E.viewport),vt.copy(E.scissor),ft=E.scissorTest}else pt.copy(Vt).multiplyScalar(At).round(),vt.copy(Zt).multiplyScalar(At).round(),ft=me;if(K!==0&&(Y=k),N.bindFramebuffer(y.FRAMEBUFFER,Y)&&N.drawBuffers(E,Y),N.viewport(pt),N.scissor(vt),N.setScissorTest(ft),j){let Tt=st.get(E.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_CUBE_MAP_POSITIVE_X+H,Tt.__webglTexture,K)}else if(It){let Tt=H;for(let Ft=0;Ft<E.textures.length;Ft++){let Wt=st.get(E.textures[Ft]);y.framebufferTextureLayer(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0+Ft,Wt.__webglTexture,K,Tt)}}else if(E!==null&&K!==0){let Tt=st.get(E.texture);y.framebufferTexture2D(y.FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Tt.__webglTexture,K)}V=-1};function ki(E){let H=st.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=X.textureFormatReadable(E.format),H.__typeReadable=X.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,K,Y,j,It,Nt,Tt=0){if(!(E&&E.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=st.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ft=Ft[Nt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft){let Wt=N.getBoundFramebuffer(y.READ_FRAMEBUFFER);N.bindFramebuffer(y.READ_FRAMEBUFFER,Ft);try{let jt=E.textures[Tt],he=jt.format,Ht=jt.type;E.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Tt);let oe=ki(jt);if(oe.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-Y&&K>=0&&K<=E.height-j&&y.readPixels(H,K,Y,j,St.convert(he),St.convert(Ht),It)}finally{N.bindFramebuffer(y.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(E,H,K,Y,j,It,Nt,Tt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=st.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ft=Ft[Nt]),Array.isArray(Ft)&&(Ft=Ft[0]),Ft)if(H>=0&&H<=E.width-Y&&K>=0&&K<=E.height-j){let Wt=N.getBoundFramebuffer(y.READ_FRAMEBUFFER);N.bindFramebuffer(y.READ_FRAMEBUFFER,Ft);let jt=E.textures[Tt],he=jt.format,Ht=jt.type;E.textures.length>1&&y.readBuffer(y.COLOR_ATTACHMENT0+Tt);let oe=ki(jt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=y.createBuffer();y.bindBuffer(y.PIXEL_PACK_BUFFER,Fe),y.bufferData(y.PIXEL_PACK_BUFFER,It.byteLength,y.STREAM_READ),y.readPixels(H,K,Y,j,St.convert(he),St.convert(Ht),0),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),N.bindFramebuffer(y.READ_FRAMEBUFFER,Wt);let Me=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0);return y.flush(),await ou(y,Me,4),y.bindBuffer(y.PIXEL_PACK_BUFFER,Fe),y.getBufferSubData(y.PIXEL_PACK_BUFFER,0,It),y.bindBuffer(y.PIXEL_PACK_BUFFER,null),y.deleteBuffer(Fe),y.deleteSync(Me),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,K=0){let Y=Math.pow(2,-K),j=Math.floor(E.image.width*Y),It=Math.floor(E.image.height*Y),Nt=H!==null?H.x:0,Tt=H!==null?H.y:0;lt.setTexture2D(E,0),N.activeTexture(y.TEXTURE0),y.copyTexSubImage2D(y.TEXTURE_2D,K,0,0,Nt,Tt,j,It),N.unbindTexture()},this.copyTextureToTexture=function(E,H,K=null,Y=null,j=0,It=0){let Nt,Tt,Ft,Wt,jt,he,Ht,oe,Fe,Me=E.isCompressedTexture?E.mipmaps[It]:E.image;if(K!==null)Nt=K.max.x-K.min.x,Tt=K.max.y-K.min.y,Ft=K.isBox3?K.max.z-K.min.z:1,Wt=K.min.x,jt=K.min.y,he=K.isBox3?K.min.z:0;else{let ge=Math.pow(2,-j);Nt=Math.floor(E.width*ge),Tt=Math.floor(E.height*ge),E.isDataArrayTexture?Ft=Me.depth:E.isData3DTexture?Ft=Math.floor(Me.depth*ge):Ft=1,Wt=0,jt=0,he=0}Y!==null?(Ht=Y.x,oe=Y.y,Fe=Y.z):(Ht=0,oe=0,Fe=0);let Te=St.convert(H.format),Ye=St.convert(H.type),Bt;H.isData3DTexture?(lt.setTexture3D(H,0),Bt=y.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(lt.setTexture2DArray(H,0),Bt=y.TEXTURE_2D_ARRAY):(lt.setTexture2D(H,0),Bt=y.TEXTURE_2D),N.activeTexture(y.TEXTURE0),N.pixelStorei(y.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(y.UNPACK_ALIGNMENT,H.unpackAlignment);let Ze=N.getParameter(y.UNPACK_ROW_LENGTH),ye=N.getParameter(y.UNPACK_IMAGE_HEIGHT),wi=N.getParameter(y.UNPACK_SKIP_PIXELS),bt=N.getParameter(y.UNPACK_SKIP_ROWS),En=N.getParameter(y.UNPACK_SKIP_IMAGES);N.pixelStorei(y.UNPACK_ROW_LENGTH,Me.width),N.pixelStorei(y.UNPACK_IMAGE_HEIGHT,Me.height),N.pixelStorei(y.UNPACK_SKIP_PIXELS,Wt),N.pixelStorei(y.UNPACK_SKIP_ROWS,jt),N.pixelStorei(y.UNPACK_SKIP_IMAGES,he);let Bn=E.isDataArrayTexture||E.isData3DTexture,kn=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let ge=st.get(E),Oe=st.get(H),mn=st.get(ge.__renderTarget),Ce=st.get(Oe.__renderTarget);N.bindFramebuffer(y.READ_FRAMEBUFFER,mn.__webglFramebuffer),N.bindFramebuffer(y.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let We=0;We<Ft;We++)Bn&&(y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,st.get(E).__webglTexture,j,he+We),y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,st.get(H).__webglTexture,It,Fe+We)),y.blitFramebuffer(Wt,jt,Wt+Nt,jt+Tt,Ht,oe,Ht+Nt,oe+Tt,y.DEPTH_BUFFER_BIT,y.NEAREST);N.bindFramebuffer(y.READ_FRAMEBUFFER,null),N.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||st.has(E)){let ge=st.get(E),Oe=st.get(H);N.bindFramebuffer(y.READ_FRAMEBUFFER,G),N.bindFramebuffer(y.DRAW_FRAMEBUFFER,Z);for(let mn=0;mn<Ft;mn++)Bn?y.framebufferTextureLayer(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,ge.__webglTexture,j,he+mn):y.framebufferTexture2D(y.READ_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,ge.__webglTexture,j),kn?y.framebufferTextureLayer(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,Oe.__webglTexture,It,Fe+mn):y.framebufferTexture2D(y.DRAW_FRAMEBUFFER,y.COLOR_ATTACHMENT0,y.TEXTURE_2D,Oe.__webglTexture,It),j!==0?y.blitFramebuffer(Wt,jt,Wt+Nt,jt+Tt,Ht,oe,Ht+Nt,oe+Tt,y.COLOR_BUFFER_BIT,y.NEAREST):kn?y.copyTexSubImage3D(Bt,It,Ht,oe,Fe+mn,Wt,jt,Nt,Tt):y.copyTexSubImage2D(Bt,It,Ht,oe,Wt,jt,Nt,Tt);N.bindFramebuffer(y.READ_FRAMEBUFFER,null),N.bindFramebuffer(y.DRAW_FRAMEBUFFER,null)}else kn?E.isDataTexture||E.isData3DTexture?y.texSubImage3D(Bt,It,Ht,oe,Fe,Nt,Tt,Ft,Te,Ye,Me.data):H.isCompressedArrayTexture?y.compressedTexSubImage3D(Bt,It,Ht,oe,Fe,Me.width,Me.height,Ft,Te,Me.data):y.texSubImage3D(Bt,It,Ht,oe,Fe,Nt,Tt,Ft,Te,Ye,Me):E.isDataTexture?y.texSubImage2D(y.TEXTURE_2D,It,Ht,oe,Nt,Tt,Te,Ye,Me.data):E.isCompressedTexture?y.compressedTexSubImage2D(y.TEXTURE_2D,It,Ht,oe,Me.width,Me.height,Te,Me.data):y.texSubImage2D(y.TEXTURE_2D,It,Ht,oe,Nt,Tt,Te,Ye,Me);N.pixelStorei(y.UNPACK_ROW_LENGTH,Ze),N.pixelStorei(y.UNPACK_IMAGE_HEIGHT,ye),N.pixelStorei(y.UNPACK_SKIP_PIXELS,wi),N.pixelStorei(y.UNPACK_SKIP_ROWS,bt),N.pixelStorei(y.UNPACK_SKIP_IMAGES,En),It===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&y.generateMipmap(Bt),N.unbindTexture()},this.initRenderTarget=function(E){st.get(E).__webglFramebuffer===void 0&&lt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?lt.setTextureCube(E,0):E.isData3DTexture?lt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?lt.setTexture2DArray(E,0):lt.setTexture2D(E,0),N.unbindTexture()},this.resetState=function(){rt=0,P=0,F=null,N.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var $u=[["vatara","\u09AD\u09BE\u099F\u09BE\u09B0\u09BE","Vatara",["\u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7, \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u0993 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u09B0 \u0997\u09BE \u0998\u09C7\u0981\u09B7\u09C7 \u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u0964 \u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09AE\u09CB\u09A1\u09BC \u09A5\u09C7\u0995\u09C7 \u0997\u09C1\u09B2\u09B6\u09BE\u09A8, \u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09A4\u09BF\u09A8 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09B8\u09B9\u099C\u0964","\u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AA\u09BE\u09A1\u09BC\u09BE \u0986\u09B0 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u09A6\u09C1\u099F\u09CB\u0987 \u0986\u099B\u09C7\u0964 \u09AC\u09BE\u099C\u09BE\u09B0, \u09B8\u09CD\u0995\u09C1\u09B2 \u0993 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u09B9\u09BE\u0981\u099F\u09BE\u09B0 \u09A6\u09C2\u09B0\u09A4\u09CD\u09AC\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC \u09AC\u09B2\u09C7 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A5\u09BE\u0995\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A8\u09C7\u0995\u09C7 \u09AA\u099B\u09A8\u09CD\u09A6 \u0995\u09B0\u09C7\u09A8\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C7\u0995 \u0997\u09B2\u09BF \u09B8\u09B0\u09C1\u0964 \u09AA\u09CD\u09B2\u099F \u09A6\u09C7\u0996\u09A4\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0986\u09B8\u09B2 \u09AA\u09CD\u09B0\u09B8\u09CD\u09A5 \u09AE\u09BE\u09AA\u09C1\u09A8 \u098F\u09AC\u0982 \u09AC\u09B0\u09CD\u09B7\u09BE\u09AF\u09BC \u09AA\u09BE\u09A8\u09BF \u099C\u09AE\u09C7 \u0995\u09BF \u09A8\u09BE, \u09AC\u09BE\u09B8\u09BF\u09A8\u09CD\u09A6\u09BE\u09A6\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Vatara sits beside Pragati Sarani, right next to Baridhara and Bashundhara. From Notun Bazar it is easy to reach Gulshan, Kuril and Badda.","It has both old neighbourhoods and new buildings. Markets, schools and hospitals are within walking distance, which many families like.","Many inner lanes are narrow. When you visit a plot, measure the real road width and ask residents whether water collects in the rainy season."]],["badda","\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE","Badda",["\u0997\u09C1\u09B2\u09B6\u09BE\u09A8\u09C7\u09B0 \u09A0\u09BF\u0995 \u09AA\u09C1\u09AC\u09C7, \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09A6\u09C1\u0987 \u09AA\u09BE\u09B6 \u099C\u09C1\u09A1\u09BC\u09C7 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u0964 \u0989\u09A4\u09CD\u09A4\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE, \u09AE\u09A7\u09CD\u09AF \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE \u0993 \u09AE\u09C7\u09B0\u09C1\u09B2, \u09A4\u09BF\u09A8 \u0985\u0982\u09B6\u09C7\u09B0 \u099A\u09B0\u09BF\u09A4\u09CD\u09B0 \u09A4\u09BF\u09A8 \u09B0\u0995\u09AE\u0964","\u0997\u09C1\u09B2\u09B6\u09BE\u09A8 \u09B2\u09BF\u0982\u0995 \u09B0\u09CB\u09A1 \u0993 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2 \u0995\u09BE\u099B\u09C7 \u09B9\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u0985\u09AB\u09BF\u09B8\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4\u09C7\u09B0 \u09B8\u09C1\u09AC\u09BF\u09A7\u09BE \u09AC\u09C7\u09B6\u09BF\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u09A6\u09BF\u09A8\u09C7\u09B0 \u0995\u09C7\u09A8\u09BE\u0995\u09BE\u099F\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u09B2\u09BE\u0995\u09BE\u09B0 \u09AC\u09BE\u0987\u09B0\u09C7 \u09AF\u09C7\u09A4\u09C7 \u09B9\u09AF\u09BC \u09A8\u09BE\u0964","\u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u0998\u09A8\u09AC\u09B8\u09A4\u09BF \u09AC\u09B2\u09C7 \u099C\u09AE\u09BF \u099B\u09CB\u099F \u099B\u09CB\u099F \u09AD\u09BE\u0997\u09C7 \u09A5\u09BE\u0995\u09C7, \u09AE\u09BE\u09B2\u09BF\u0995\u0993 \u0985\u09A8\u09C7\u0995 \u09B8\u09AE\u09AF\u09BC \u098F\u0995\u09BE\u09A7\u09BF\u0995\u0964 \u0993\u09AF\u09BC\u09BE\u09B0\u09BF\u09B6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u0995\u09BE\u0997\u099C \u09AC\u09BE\u09A1\u09BC\u09A4\u09BF \u09AF\u09A4\u09CD\u09A8 \u09A8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"],["Badda lies just east of Gulshan, on both sides of Pragati Sarani. North Badda, Middle Badda and Merul each have their own character.","The Gulshan link road and Hatirjheel are close, so getting to work is convenient. You rarely need to leave the area for daily shopping.","Because it is old and dense, land is held in small pieces, often by several owners. Take extra care with inheritance and partition papers."]],["rampura","\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE","Rampura",["\u09AE\u09BE\u09B2\u09BF\u09AC\u09BE\u0997 \u0986\u09B0 \u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE, \u09AA\u09BE\u09B6\u09C7\u0987 \u09B9\u09BE\u09A4\u09BF\u09B0\u099D\u09BF\u09B2\u0964 \u09A1\u09BF\u0986\u0987\u099F\u09BF \u09B0\u09CB\u09A1 \u09A7\u09B0\u09C7 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09A6\u09C1\u0987 \u09A6\u09BF\u0995\u09C7\u0987 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","\u09AC\u09B9\u09C1 \u09AC\u099B\u09B0\u09C7\u09B0 \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B2\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09AC\u09BE\u099C\u09BE\u09B0, \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE \u0993 \u0997\u09A3\u09AA\u09B0\u09BF\u09AC\u09B9\u09A8 \u09B8\u09AC\u0987 \u0997\u09CB\u099B\u09BE\u09A8\u09CB\u0964 \u09AE\u09A7\u09CD\u09AF\u09AC\u09BF\u09A4\u09CD\u09A4 \u09AA\u09B0\u09BF\u09AC\u09BE\u09B0\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u098F\u099F\u09BF \u09AA\u09B0\u09BF\u099A\u09BF\u09A4 \u09A0\u09BF\u0995\u09BE\u09A8\u09BE\u0964","\u0996\u09BE\u09B2\u09BF \u099C\u09AE\u09BF \u0995\u09AE, \u09A4\u09BE\u0987 \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u09BF \u09AD\u09C7\u0999\u09C7 \u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0995\u09B0\u09BE\u09B0 \u09B8\u09C1\u09AF\u09CB\u0997\u0987 \u09AC\u09C7\u09B6\u09BF \u0986\u09B8\u09C7\u0964 \u09AD\u09BE\u09A1\u09BC\u09BE\u099F\u09BF\u09AF\u09BC\u09BE, \u09AA\u09C1\u09B0\u09CB\u09A8\u09CB \u098B\u09A3 \u0993 \u09B8\u09AC \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AE\u09A4\u09BF \u0986\u0997\u09C7 \u09A8\u09BF\u09B6\u09CD\u099A\u09BF\u09A4 \u0995\u09B0\u09C1\u09A8\u0964"],["Rampura is between Malibagh and Badda, beside Hatirjheel. DIT Road connects it to both sides of the city.","As a long-established residential area it has settled schools, markets, healthcare and public transport. It is a familiar address for middle-income families.","Empty land is rare, so most chances come from replacing an old house. Settle the tenants, old loans and the consent of every owner first."]],["banasree","\u09AC\u09A8\u09B6\u09CD\u09B0\u09C0","Banasree",["\u09B0\u09BE\u09AE\u09AA\u09C1\u09B0\u09BE\u09B0 \u09AA\u09C1\u09AC\u09C7, \u0996\u09BE\u09B2\u09C7\u09B0 \u09AA\u09BE\u09A1\u09BC \u09A7\u09B0\u09C7 \u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09A8\u09B6\u09CD\u09B0\u09C0\u0964 \u0993\u09AA\u09BE\u09B0\u09C7\u0987 \u0986\u09AB\u09A4\u09BE\u09AC\u09A8\u0997\u09B0\u0964","\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0986\u09B0 \u09AA\u09CD\u09B2\u099F \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0995\u09B0\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09B2\u09C7 \u09AC\u09BE\u09A1\u09BC\u09BF \u0996\u09C1\u0981\u099C\u09C7 \u09AA\u09BE\u0993\u09AF\u09BC\u09BE \u0993 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C\u0964 \u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u09AC\u09CD\u09B2\u0995\u09C7 \u09B8\u09CD\u0995\u09C1\u09B2, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u099A\u09BF\u0995\u09BF\u09CE\u09B8\u09BE\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE \u0986\u099B\u09C7\u0964","\u0986\u09AC\u09BE\u09B8\u09A8 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F \u09B9\u09B2\u09C7 \u09AE\u09C2\u09B2 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6\u09C7\u09B0 \u0995\u09BE\u0997\u099C, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09AC\u0995\u09C7\u09AF\u09BC\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8\u0964 \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7, \u09A4\u09BE\u0987 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0995\u09B0\u09BE\u09A8\u0964"],["Banasree is a residential area east of Rampura, laid out in blocks along the canal. Aftabnagar is on the other side.","Planned roads and plots make houses easy to find and reach. Each block has schools, shops and healthcare.","For a plot in a housing project, check the original allotment, transfer permission and any project dues. The land may be filled, so have the soil tested."]],["syed-nagar","\u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0","Syed Nagar",["\u09AD\u09BE\u099F\u09BE\u09B0\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7, \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u09AF\u09BC\u09C7\u09B0 \u0995\u09BE\u099B\u09C7 \u09B8\u09BE\u0988\u09A6 \u09A8\u0997\u09B0\u0964 \u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09BE\u099B\u09C7, \u0986\u09AC\u09BE\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u0997\u09C7\u09B2\u09C7 \u09B6\u09BE\u09A8\u09CD\u09A4 \u09AA\u09BE\u09A1\u09BC\u09BE\u0964","\u09A8\u09A4\u09C1\u09A8 \u09AD\u09AC\u09A8 \u0989\u09A0\u099B\u09C7, \u09A4\u09BE\u0987 \u09AA\u099B\u09A8\u09CD\u09A6\u09AE\u09A4\u09CB \u09AE\u09BE\u09AA\u09C7\u09B0 \u099C\u09AE\u09BF \u09AA\u09BE\u0993\u09AF\u09BC\u09BE\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE \u09A4\u09C1\u09B2\u09A8\u09BE\u09AE\u09C2\u09B2\u0995 \u09AC\u09C7\u09B6\u09BF\u0964 \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE \u0993 \u09AC\u09BE\u09B0\u09BF\u09A7\u09BE\u09B0\u09BE \u09A6\u09C1\u099F\u09CB\u0987 \u0995\u09BE\u099B\u09C7\u0964","\u09AD\u09C7\u09A4\u09B0\u09C7\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0995\u09CB\u09A5\u09BE\u0993 \u0995\u09CB\u09A5\u09BE\u0993 \u098F\u0996\u09A8\u09CB \u09B8\u09B0\u09C1 \u09AC\u09BE \u0985\u09B8\u09AE\u09BE\u09AA\u09CD\u09A4\u0964 \u09AA\u09BE\u09A8\u09BF \u09A8\u09BE\u09AE\u09BE\u09B0 \u09AA\u09A5, \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8 \u0986\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u0995\u09B0\u09BE\u09B0 \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964"],["Syed Nagar is inside Vatara, near Madani Avenue. The main road is close, yet the inner lanes stay quiet.","New buildings are going up, so the chance of finding a plot of the right size is better. Both Bashundhara and Baridhara are near.","Some inner roads are still narrow or unfinished. Find out about drainage, gas lines and any plan to widen the road."]],["satarkul","\u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2","Satarkul",["\u09AC\u09BE\u09A1\u09CD\u09A1\u09BE\u09B0 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u09B8\u09BE\u09A4\u09BE\u09B0\u0995\u09C1\u09B2, \u09AF\u09C7\u0996\u09BE\u09A8\u09C7 \u09B6\u09B9\u09B0 \u098F\u0996\u09A8\u09CB \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u09AD\u09BF\u09A1\u09BC \u0995\u09AE, \u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09C7\u09B6\u09BF\u0964","\u09AF\u09BE\u0981\u09B0\u09BE \u098F\u0995\u099F\u09C1 \u09B8\u09AE\u09AF\u09BC \u09A8\u09BF\u09AF\u09BC\u09C7 \u09AC\u09BE\u09A8\u09BE\u09A4\u09C7 \u099A\u09BE\u09A8, \u09A4\u09BE\u0981\u09A6\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u098F\u0996\u09BE\u09A8\u09C7 \u099C\u09AE\u09BF \u0996\u09CB\u0981\u099C\u09BE \u09B8\u09B9\u099C \u09B9\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989 \u09A6\u09BF\u09AF\u09BC\u09C7 \u09AE\u09C2\u09B2 \u09B6\u09B9\u09B0\u09C7\u09B0 \u09B8\u0999\u09CD\u0997\u09C7 \u09AF\u09CB\u0997\u09BE\u09AF\u09CB\u0997 \u0986\u099B\u09C7\u0964","\u09A8\u09BF\u099A\u09C1 \u09AC\u09BE \u09AD\u09B0\u09BE\u099F \u099C\u09AE\u09BF \u09A5\u09BE\u0995\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964 \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE, \u09AA\u09B0\u09BF\u0995\u09B2\u09CD\u09AA\u09A8\u09BE\u09B0 \u09AE\u09BE\u09A8\u099A\u09BF\u09A4\u09CD\u09B0\u09C7 \u099C\u09B2\u09BE\u09A7\u09BE\u09B0 \u09AC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099A\u09BF\u09B9\u09CD\u09A8, \u0986\u09B0 \u09AC\u09B0\u09CD\u09B7\u09BE\u0995\u09BE\u09B2\u09C7\u09B0 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE \u09A8\u09BE \u09A6\u09C7\u0996\u09C7 \u09B8\u09BF\u09A6\u09CD\u09A7\u09BE\u09A8\u09CD\u09A4 \u09A8\u09C7\u09AC\u09C7\u09A8 \u09A8\u09BE\u0964"],["Satarkul is east of Badda, where the city is still growing. It is less crowded and has more open space.","For those who can take their time to build, land may be easier to find here. Madani Avenue connects it to the main city.","Some land may be low or filled. Do not decide before a soil test, a look at the planning map for water bodies or roads, and a visit in the rainy season."]],["100-feet","\u09E7\u09E6\u09E6 \u09AB\u09BF\u099F","100 Feet",["\u09A8\u09A4\u09C1\u09A8 \u09AC\u09BE\u099C\u09BE\u09B0 \u09A5\u09C7\u0995\u09C7 \u09AA\u09C1\u09AC \u09A6\u09BF\u0995\u09C7 \u099A\u09B2\u09C7 \u09AF\u09BE\u0993\u09AF\u09BC\u09BE \u099A\u0993\u09A1\u09BC\u09BE \u09AE\u09BE\u09A6\u09BE\u09A8\u09BF \u098F\u09AD\u09BF\u09A8\u09BF\u0989\u0995\u09C7\u0987 \u09B8\u09AC\u09BE\u0987 \u09E7\u09E6\u09E6 \u09AB\u09BF\u099F \u09A8\u09BE\u09AE\u09C7 \u099A\u09C7\u09A8\u09C7\u09A8\u0964","\u09AC\u09A1\u09BC \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u0995\u09BE\u09B0\u09A3\u09C7 \u09AF\u09BE\u09A4\u09BE\u09AF\u09BC\u09BE\u09A4 \u09B8\u09B9\u099C, \u09A6\u09CB\u0995\u09BE\u09A8 \u0993 \u09B0\u09C7\u09B8\u09CD\u09A4\u09CB\u09B0\u09BE\u0981\u0993 \u09AC\u09BE\u09A1\u09BC\u099B\u09C7\u0964 \u099A\u0993\u09A1\u09BC\u09BE \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09AA\u09BE\u09B6\u09C7\u09B0 \u09AA\u09CD\u09B2\u099F\u09C7 \u09AD\u09AC\u09A8\u09C7\u09B0 \u09B8\u09AE\u09CD\u09AD\u09BE\u09AC\u09A8\u09BE\u0993 \u09B8\u09BE\u09A7\u09BE\u09B0\u09A3\u09A4 \u09AD\u09BE\u09B2\u09CB\u0964","\u09AE\u09C2\u09B2 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B2\u09BE\u0997\u09CB\u09AF\u09BC\u09BE \u099C\u09AE\u09BF\u09B0 \u09A6\u09B0 \u09AC\u09C7\u09B6\u09BF\u0964 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u099C\u09A8\u09CD\u09AF \u0985\u09A7\u09BF\u0997\u09CD\u09B0\u09B9\u09A3 \u09AC\u09BE \u099B\u09BE\u09A1\u09BC\u09C7\u09B0 \u09AC\u09BF\u09B7\u09AF\u09BC \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A6\u09C7\u0996\u09C1\u09A8, \u0986\u09B0 \u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u09B6\u09AC\u09CD\u09A6 \u09AE\u09BE\u09A5\u09BE\u09AF\u09BC \u09B0\u09C7\u0996\u09C7 \u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0 \u09AA\u09C7\u099B\u09A8\u09C7 \u09B0\u09BE\u0996\u09BE\u09B0 \u0995\u09A5\u09BE \u09AD\u09BE\u09AC\u09C1\u09A8\u0964"],["100 Feet is what everyone calls Madani Avenue, the wide road running east from Notun Bazar.","The wide road makes travel easy, and shops and restaurants keep opening. Plots beside a wide road usually have better building potential.","Land on the main road costs more. Check for any acquisition or road setback, and consider placing bedrooms at the back because of traffic noise."]],["bashundhara","\u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE","Bashundhara",["\u0995\u09C1\u09A1\u09BC\u09BF\u09B2 \u0993 \u09AA\u09CD\u09B0\u0997\u09A4\u09BF \u09B8\u09B0\u09A3\u09BF\u09B0 \u09AA\u09BE\u09B6\u09C7 \u09AC\u09CD\u09B2\u0995\u09C7 \u09AD\u09BE\u0997 \u0995\u09B0\u09BE \u09AC\u09A1\u09BC \u0986\u09AC\u09BE\u09B8\u09BF\u0995 \u098F\u09B2\u09BE\u0995\u09BE \u09AC\u09B8\u09C1\u09A8\u09CD\u09A7\u09B0\u09BE\u0964 \u0995\u09BE\u099B\u09C7\u0987 \u09AF\u09AE\u09C1\u09A8\u09BE \u09AB\u09BF\u0989\u099A\u09BE\u09B0 \u09AA\u09BE\u09B0\u09CD\u0995\u0964","\u09A8\u09B0\u09CD\u09A5 \u09B8\u09BE\u0989\u09A5 \u0993 \u0987\u09A8\u09CD\u09A1\u09BF\u09AA\u09C7\u09A8\u09A1\u09C7\u09A8\u09CD\u099F \u09AC\u09BF\u09B6\u09CD\u09AC\u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC, \u098F\u09AD\u09BE\u09B0\u0995\u09C7\u09AF\u09BC\u09BE\u09B0 \u09B9\u09BE\u09B8\u09AA\u09BE\u09A4\u09BE\u09B2 \u0986\u09B0 \u0997\u09CB\u099B\u09BE\u09A8\u09CB \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u09A5\u09BE\u0995\u09BE\u09AF\u09BC \u099A\u09BE\u09B9\u09BF\u09A6\u09BE \u09B8\u09BE\u09B0\u09BE \u09AC\u099B\u09B0 \u09A5\u09BE\u0995\u09C7\u0964","\u09AA\u09CD\u09B0\u0995\u09B2\u09CD\u09AA\u09C7\u09B0 \u09A8\u09BF\u099C\u09B8\u09CD\u09AC \u09A8\u09BF\u09AF\u09BC\u09AE \u0986\u099B\u09C7\u0964 \u09AA\u09CD\u09B2\u099F\u09C7\u09B0 \u09AC\u09B0\u09BE\u09A6\u09CD\u09A6, \u09B9\u09B8\u09CD\u09A4\u09BE\u09A8\u09CD\u09A4\u09B0\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09A4\u09BF \u0993 \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u09B6\u09B0\u09CD\u09A4 \u0986\u0997\u09C7 \u099C\u09C7\u09A8\u09C7 \u09A8\u09BF\u09A8\u0964 \u09A6\u09C2\u09B0\u09C7\u09B0 \u09AC\u09CD\u09B2\u0995\u09C7 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE \u0993 \u09B8\u09C7\u09AC\u09BE \u09AA\u09CC\u0981\u099B\u09C7\u099B\u09C7 \u0995\u09BF \u09A8\u09BE \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09C7 \u0986\u09B8\u09C1\u09A8\u0964"],["Bashundhara is a large residential area divided into blocks, beside Kuril and Pragati Sarani. Jamuna Future Park is close by.","North South and Independent universities, Evercare Hospital and orderly roads keep demand steady all year.","The project has its own rules. Learn about allotment, transfer permission and building conditions first. For the farther blocks, see for yourself whether roads and services have reached them."]]];var js=.3048,Ic=.092903,Cc=720,nx="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",Xu=s=>String(s??"").replace(/[০-৯]/g,t=>nx.indexOf(t)),Xn=s=>{let t=parseFloat(Xu(s).replace(/,/g,""));return isFinite(t)&&t>0?t:0},Qs={living:["\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0","Living"],dining:["\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0","Dining"],kitchen:["\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0","Kitchen"],bed:["\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedroom"],master:["\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0 \u09AC\u09C7\u09A1","Master bed"],bath:["\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bath"],foyer:["\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"],corr:["\u0995\u09B0\u09BF\u09A1\u09B0","Passage"],store:["\u09B8\u09CD\u099F\u09CB\u09B0","Store"],pray:["\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space"]},qu={glass:["\u0995\u09BE\u099A\u09C7\u09B0","Glass"],steel:["\u09B2\u09CB\u09B9\u09BE\u09B0","Steel"],wall:["\u09A6\u09C7\u09AF\u09BC\u09BE\u09B2","Solid"]},Yu={land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF (\u09AE\u09CD\u09AF\u09BE\u09AA \u09AC\u09BE \u09A1\u09CD\u09B0\u09CB\u09A8)",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF \u09AC\u09BE \u09A8\u0995\u09B6\u09BE",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE",draw:"\u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0\u09B0 \u0986\u0981\u0995\u09BE \u09AA\u09BE\u09A4\u09BE",other:"\u0985\u09A8\u09CD\u09AF"},ix={w:6,l:6,road:6,corner:1,face:2,beds:2,baths:2,balc:2,base:1,rail:5,rooms:700,map:60,pf:1,hid:1};function Zu(s){let t=" "+Xu(s).replace(/(\d),(?=\d)/g,"$1").replace(/[×✕]|(?<=\d)\s*[*]\s*(?=\d)/g,"x").replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC")+" ",e={c:{},b:{},d3:{},sched:{}},n=(...w)=>{for(let g of w){let A=t.match(g);if(A){let U=Xn(A[1]);if(U)return U}}return 0},i=w=>w.test(t),r="(?!\\s*(?:\u09A8\u09BE|\u09A8\u09C7\u0987|\u09A8\u09BE\u0987|\u09B9\u09AC\u09C7 \u09A8\u09BE|\u09A5\u09BE\u0995\u09AC\u09C7 \u09A8\u09BE|lagbe na|nai|hobe na|thakbe na))",a=w=>new RegExp("(?:"+w+")(?:\u0993|\u099F\u09BE|\u099F\u09BF)?"+r,"i").test(t),o="(?:\u09AB\u09C1\u099F|\u09AB\u09BF\u099F|feet|foot|fit|fut|ft|')",l="(?:\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE|tola|tala|storey|storied|stories|story|floors?)",u="(\\d+(?:\\.\\d+)?)",c=t.match(/(?:প্রজেক্ট(?:ের|র)?\s*নাম|প্রকল্পের\s*নাম|ভবনের\s*নাম|project(?:\s*er)?\s*na(?:me|m)|name|নাম|naam|nam)\s*(?:হলো|হবে|holo|hobe|is)?\s*[:=\-–]?\s*["“']?([^\n"”।,;]{2,60})/i);c&&(e.name=c[1].split(/[.।]\s/)[0].trim().replace(/\s+(?:হবে|hobe)$/i,""));for(let w of[...$u].sort((g,A)=>A[1].length-g[1].length))if(t.includes(w[1].replace(/য়/g,"\u09AF\u09BC").replace(/ড়/g,"\u09A1\u09BC"))||t.includes(w[1])||t.toLowerCase().includes(w[2].toLowerCase())){e.areaBn=w[1],e.areaEn=w[2];break}let d="(?:\u0995\u09BE\u09A0\u09BE|\u0995\u09BE\u09A0\u09BE\u09B0|katha|kattha|kata|kahta)",h="(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)?";c=t.match(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti)?\\s*"+d+"(?:\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|\u098F\u09B0|r|er))?\\s*(?:\u09A6\u09BE\u09AE|dam|price)?\\s*[:=]?\\s*"+u+"\\s*(\u09B2\u09BE\u0996|\u09B2\u0995\u09CD\u09B7|lakh|lac|lak|\u0995\u09CB\u099F\u09BF|crore|koti)","i")),c&&(e.c.kprice=Xn(c[1])*(/কোটি|crore|koti/i.test(c[2])?100:1)),e.c.katha=n(new RegExp(u+"\\s*"+d,"i"),new RegExp("(?:\u099C\u09AE\u09BF|land|jomi)\\s*[:=]?\\s*"+u+"\\s*"+d,"i"));let f=[["master","\u09AE\u09BE\u09B8\u09CD\u099F\u09BE\u09B0\\s*(?:\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0)?|master\\s*(?:bed(?:room)?)?"],["bed","\u09AC\u09C7\u09A1(?:\u09B0\u09C1\u09AE)?|\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0|bed(?:room|rum)?"],["living","\u09A1\u09CD\u09B0\u09AF\u09BC\u09BF\u0982|\u09B2\u09BF\u09AD\u09BF\u0982|\u09AC\u09B8\u09BE\u09B0 \u0998\u09B0|drawing|living|droing"],["dining","\u09A1\u09BE\u0987\u09A8\u09BF\u0982|\u0996\u09BE\u09AC\u09BE\u09B0 \u0998\u09B0|dining"],["kitchen","\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0|\u09B0\u09BE\u09A8\u09CD\u09A8\u09BE \u0998\u09B0|\u0995\u09BF\u099A\u09C7\u09A8|kitchen|kichen"],["bath","\u09AC\u09BE\u09A5(?:\u09B0\u09C1\u09AE)?|\u099F\u09AF\u09BC\u09B2\u09C7\u099F|bath(?:room)?|toilet|washroom"],["store","\u09B8\u09CD\u099F\u09CB\u09B0|store"],["pray","\u09A8\u09BE\u09AE\u09BE\u099C(?:\u09C7\u09B0)?\\s*(?:\u0998\u09B0|\u099C\u09BE\u09AF\u09BC\u0997\u09BE)?|prayer|namaz"]],x=u+"\\s*"+o+"?\\s*(?:x|by|\u09AC\u09BE\u0987|bai)\\s*"+u,_=t,p=[];for(let w of t.matchAll(new RegExp("("+f.map(g=>g[1]).join("|")+")(?:\\s*(?:room|\u09B0\u09C1\u09AE|\u0998\u09B0))?\\s*(?:-?\\s*\\d\\s*(?=[:=(\u2013-]))?\\s*[:=\\-\u2013(]?\\s*"+x,"gi"))){let g=f.find(I=>new RegExp("^(?:"+I[1]+")$","i").test(w[1].trim()))?.[0],A=Xn(w[2]),U=Xn(w[3]);g&&A>=3&&U>=3&&A<=60&&U<=60&&(p.push(`${g} ${A}x${U}`),_=_.replace(w[0]," "))}p.length>1&&(e.d3.rooms=p.join(`
`));for(let w of _.matchAll(new RegExp(x,"gi"))){let g=Xn(w[1]),A=Xn(w[2]);if(g>=18&&A>=18&&g<=400&&A<=400){e.d3.w=g,e.d3.l=A;break}}c=_.match(new RegExp("(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B8\u09CD\u09A5|\u09B8\u09BE\u09AE\u09A8\u09C7|chowra|width|front)\\s*[:=]?\\s*"+u+"\\s*"+o,"i")),c&&!e.d3.w&&Xn(c[1])>=18&&(e.d3.w=Xn(c[1])),c=_.match(new RegExp("(?:\u09B2\u09AE\u09CD\u09AC\u09BE|\u09A6\u09C8\u09B0\u09CD\u0998\u09CD\u09AF|\u0997\u09AD\u09C0\u09B0|lomba|length|depth)\\s*[:=]?\\s*"+u+"\\s*"+o,"i")),c&&!e.d3.l&&Xn(c[1])>=18&&(e.d3.l=Xn(c[1]));let m="(?:\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE|\u09B0\u09CB\u09A1|road|rasta|rastar)";e.d3.road=n(new RegExp(u+"\\s*"+o+"?\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|\u09AA\u09CD\u09B0\u09B6\u09B8\u09CD\u09A4|wide|chowra|er)?\\s*(?:\u09AE\u09C7\u0987\u09A8|main|\u09AA\u09BE\u0995\u09BE|\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0)?\\s*"+m,"i"),new RegExp(m+"\\s*(?:\u099A\u0993\u09A1\u09BC\u09BE|width)?\\s*[:=]?\\s*"+u+"\\s*"+o,"i")),e.d3.road>200&&(e.d3.road=0),a("\u0995\u09B0\u09CD\u09A8\u09BE\u09B0|\u0995\u09B0\u09CD\u09A3\u09BE\u09B0|corner|korner")&&(e.d3.corner="1");for(let[w,g]of[["se","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09C2\u09B0\u09CD\u09AC|south[\\s-]*east"],["sw","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3[\\s-]*\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|south[\\s-]*west"],["s","\u09A6\u0995\u09CD\u09B7\u09BF\u09A3|south|dokkhin|dokhin"],["n","\u0989\u09A4\u09CD\u09A4\u09B0|north|uttor"],["e","\u09AA\u09C2\u09B0\u09CD\u09AC|east|purbo"],["w","\u09AA\u09B6\u09CD\u099A\u09BF\u09AE|west|poschim"]])if(new RegExp("(?:"+g+")\\s*(?:\u09AE\u09C1\u0996\u09C0|\u09AE\u09C1\u0996\u09BF|\u09AE\u09C1\u0996\u09CB|\u09AE\u09C1\u0996|\u09A6\u09BF\u0995|facing|face|mukhi|muki)","i").test(t)){e.d3.face=w;break}let b=n(/(?:g|জি)\s*\+\s*(\d+)/i,new RegExp("\u09A8\u09BF\u099A\\s*\u09A4\u09B2\u09BE\\s*(?:\\+|\u0993|\u098F\u09AC\u0982|\u09AC\u09BE\u09A6\u09C7)\\s*(\\d+)","i")),T=n(new RegExp("(\\d+)\\s*(?:\u099F\u09BF\\s*)?"+l+"(?!\\s*(?:\u0989\u09AA\u09B0\u09C7|\u0993\\s*\\d))","i"));b?e.c.floors=b:T>1&&(e.c.floors=T-1),e.c.units=n(new RegExp("(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE\u09AF\u09BC|\u09A4\u09B2\u09BE|\u09A4\u09BE\u09B2\u09BE\u09AF\u09BC|floor(?:\\s*e)?|tolay?|tola\\s*(?:te|y)?)\\s*(?:\u098F|e)?\\s*(\\d+)","i"),/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:ইউনিট|unit)s?/i,new RegExp("(\\d+)\\s*(?:\u099F\u09BF|\u099F\u09BE|ta|ti)?\\s*(?:\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F|flat)s?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF|per|proti|each)\\s*(?:\u09A4\u09B2\u09BE|floor|tola)","i")),e.c.units>12&&(e.c.units=0),e.c.size=n(/(\d{3,5})\s*(?:-\s*\d+\s*)?(?:বর্গ\s*ফুট|বর্গফিট|স্কয়ার\s*(?:ফুট|ফিট)|স্কয়ার\s*(?:ফুট|ফিট)|sq\.?\s*f(?:ee)?t|sqft|sft|square\s*f(?:ee|oo)?t|skf|borgo\s*fut)/i),e.c.size>9e3&&(e.c.size=0),e.d3.beds=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বেড|শোবার ঘর|bed)/i),e.d3.baths=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বাথ|টয়লেট|bath|toilet)/i),e.d3.balc=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:বারান্দা|ব্যালকনি|balcon|baranda|verandah?)/i),e.b.lifts=n(/(\d)\s*(?:টি|টা|ta|ti)?\s*(?:লিফট|lift|elevator)/i)||(a("\u09B2\u09BF\u09AB\u099F|lift")?1:0),a("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F|\u09AC\u09C7\u09B8\u09AE\u09C7\u09A8\u09CD\u099F|basement")&&(e.d3.base="1"),a("\u09A6\u09CB\u0995\u09BE\u09A8|\u09B6\u09AA|shops?\\b|dokan|\u09AE\u09BE\u09B0\u09CD\u0995\u09C7\u099F")?e.b.ground="shop":a("\u09AA\u09BE\u09B0\u09CD\u0995\u09BF\u0982|\u0997\u09CD\u09AF\u09BE\u09B0\u09C7\u099C|\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0|parking|garage")&&(e.b.ground="park"),a("\u09B8\u09C1\u0987\u09AE\u09BF\u0982|swimming|\\bpool")?e.b.roof="pool":a("\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF|community|\u09B9\u09B2\\s*\u09B0\u09C1\u09AE")?e.b.roof="hall":a("\u099B\u09BE\u09A6\\s*\u09AC\u09BE\u0997\u09BE\u09A8|\u099B\u09BE\u09A6\u09C7\\s*\u09AC\u09BE\u0997\u09BE\u09A8|roof(?:top)?\\s*garden|chad\\s*bagan|chade\\s*bagan")&&(e.b.roof="garden"),i(/লাল\s*ইট|ইটের|brick|lal\s*it/i)?e.b.col="brick":i(/কাঠের|বাদামি|wood|badami|brown/i)?e.b.col="wood":i(/ধূসর|ছাই|gr[ae]y/i)?e.b.col="grey":i(/সবুজ(?:াভ)?\s*(?:রং|রঙ)|green\s*colou?r/i)?e.b.col="green":i(/সাদা|white|shada|sada/i)&&(e.b.col="white"),i(/(?:কাচ|কাঁচ|গ্লাস|glass|kach)(?:ের|er)?\s*(?:বারান্দা|রেলিং|ব্যালকনি|railing|balcon|baranda)/i)&&(e.d3.rail="glass");let S=(w,g=1)=>{let A=t.match(new RegExp(w+"\\s*(?:\u09AE\u09BE\u09A8\u09BF|money|\u09AE\u09C2\u09B2\u09CD\u09AF)?\\s*[:=]?\\s*"+u+"\\s*"+h,"i"));return A?Xn(A[1])*(/কোটি|crore|koti/i.test(A[2]||"")?100:1)/g:0};e.sched.book=S("(?:\u09AC\u09C1\u0995\u09BF\u0982|booking)"),e.sched.book>500&&(e.sched.book/=1e5),e.c.fee=S("(?:\u09B8\u09BE\u09B0\u09CD\u09AD\u09BF\u09B8(?:\\s*\u099A\u09BE\u09B0\u09CD\u099C)?|\u09B8\u09C7\u09AC\u09BE|service(?:\\s*charge)?)"),e.c.fee>500&&(e.c.fee/=1e5),e.c.rate=n(new RegExp("(?:\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3|\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3 \u0996\u09B0\u099A|construction(?:\\s*cost)?|nirman)\\s*(?:\u0996\u09B0\u099A|khoroch|cost)?\\s*(?:\u09AA\u09CD\u09B0\u09A4\u09BF\\s*(?:\u09AC\u09B0\u09CD\u0997\\s*\u09AB\u09C1\u099F|\u09B8\u09CD\u0995\u09AF\u09BC\u09BE\u09B0\\s*\u09AB\u09BF\u099F)|per\\s*(?:sqft|sft))?\\s*[:=]?\\s*(\\d{4,5})","i")),e.sched.down=n(/(?:ডাউন\s*পেমেন্ট|down\s*payment|প্রথম\s*কিস্তি)\s*[:=]?\s*(\d+)\s*(?:%|শতাংশ|ভাগ|percent)/i),e.sched.months=n(/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:মাস(?:ে|ের)?|mas(?:er|e)?|months?|মাসিক)\s*(?:কিস্তি|kisti|instal)?/i,/(\d+)\s*(?:টি|টা|ta|ti)?\s*(?:কিস্তি|kisti|instal)/i),e.sched.months>120&&(e.sched.months=0);let R=[];for(let[w,g,A]of[["\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0|generator","\u099C\u09C7\u09A8\u09BE\u09B0\u09C7\u099F\u09B0","Generator"],["\u09B8\u09BF\u09B8\u09BF\\s*(?:\u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE|\u099F\u09BF\u09AD\u09BF)|cc\\s*(?:tv|camera)","\u09B8\u09BF\u09B8\u09BF \u0995\u09CD\u09AF\u09BE\u09AE\u09C7\u09B0\u09BE","CCTV"],["\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE|intercom","\u0987\u09A8\u09CD\u099F\u09BE\u09B0\u0995\u09AE","Intercom"],["\u099C\u09BF\u09AE|gym","\u099C\u09BF\u09AE","Gym"],["\u09B8\u09CB\u09B2\u09BE\u09B0|solar","\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2","Solar panels"],["\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8|\u0997\u09BE\u09B0\u09CD\u09A1|guard|security","\u09B8\u09BE\u09B0\u09CD\u09AC\u0995\u09CD\u09B7\u09A3\u09BF\u0995 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A4\u09CD\u09A4\u09BE","Security guard"],["\u09A8\u09BE\u09AE\u09BE\u099C|prayer|namaz","\u09A8\u09BE\u09AE\u09BE\u099C\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Prayer space"],["\u09AB\u09BE\u09AF\u09BC\u09BE\u09B0|\u0985\u0997\u09CD\u09A8\u09BF|fire","\u0986\u0997\u09C1\u09A8 \u09A8\u09C7\u09AD\u09BE\u09A8\u09CB\u09B0 \u09AC\u09CD\u09AF\u09AC\u09B8\u09CD\u09A5\u09BE","Fire safety"],["\u0996\u09C7\u09B2\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE|play\\s*(?:area|zone|ground)","\u09AC\u09BE\u099A\u09CD\u099A\u09BE\u09A6\u09C7\u09B0 \u0996\u09C7\u09B2\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Children\u2019s play area"]])a(w.replace(/য়/g,"\u09AF\u09BC"))&&R.push([g,A]);R.length&&(e.featBn=R.map(w=>w[0]).join(`
`),e.featEn=R.map(w=>w[1]).join(`
`));for(let w of["c","b","d3","sched"])for(let g in e[w])e[w][g]?e[w][g]=String(e[w][g]):delete e[w][g];return e}var wn=(s,t,e)=>Math.min(e,Math.max(t,s)),Pc=s=>s<620?[1,1,1]:s<900?[2,2,1]:s<1150?[3,2,2]:s<1750?[3,3,2]:s<2500?[4,4,3]:[5,5,3];function sx(s,t,e){let n=String(s.rooms||"").split(`
`).map(F=>F.trim().match(/^(\w+)\s+([\d.]+)x([\d.]+)$/)).filter(F=>F&&Qs[F[1]]).map(F=>({t:F[1],a:+F[2],b:+F[3]})),i=+s.size||1200,r=Pc(i),a=wn(+s.beds||n.filter(F=>/bed|master/.test(F.t)).length||r[0],1,6),o=wn(+s.baths||n.filter(F=>F.t==="bath").length||r[1],1,6),l={living:1.3,master:1.3,bed:1,dining:1.25,kitchen:.5,bath:.3,foyer:0,store:.2,pray:.3},u={living:3,master:3,bed:2.65,dining:2.6,kitchen:1.95,bath:1.35,foyer:1.2,store:1.2,pray:1.4},c=F=>{let V=n.findIndex(pt=>pt.t===F);V<0&&F==="master"&&(V=n.findIndex(pt=>pt.t==="bed"));let J=V<0?{}:n.splice(V,1)[0];return{a:J.a,b:J.b,t:F,s:J.a&&l[F]?wn(J.a*J.b/120,.2,3):l[F]}},d=F=>{let V=F.reduce((ft,tt)=>ft+u[tt.t],0),J=t-V,pt=F.reduce((ft,tt)=>ft+tt.s,0)||1,vt=0;for(let ft of F)ft.w=J>=0?u[ft.t]+J*ft.s/pt:u[ft.t]*t/V,ft.x=vt,vt+=ft.w;return J},h=[c("living")],f=a-1,x=a>=4&&t>=8.7?1:0;for(let F=0;F<x;F++)h.push(c("bed"));h.push(c("master")),d(h);let _=h[h.length-1],p=t-(_.x+1.05),m=o,b=wn(e*.25,2.2,3.4),T=0,S=c("kitchen"),R=[S,c("foyer")];for(let F=0;F<f-x;F++)R.push(c("bed"));o>1&&(T=1,m--);let w=(e-b)*.51,g=0;for(m&&w>=3.3&&(g=1,m--),m&&p>=2.75&&(T++,m--);m-- >0;)R.splice(Math.max(2,R.length-1),0,c("bath"));d(R);let A=["store","pray"].filter(F=>n.some(V=>V.t===F)).map(c),U=Math.min(1.8,p/Math.max(1,T)),I=t-T*U-A.reduce((F,V)=>F+u[V.t],0),z=R.some(F=>F.t!=="foyer"&&Math.min(F.x+F.w,I)-F.x<1),$=(T||A.length)&&(z||T>1||A.length)?1.1:0;$&&(b=Math.max(b,2.5)),w=(e-b)*.51;let k=e-b-w,G=[],Z=(F,V,J,pt,vt,ft)=>G.push({t:F.t,dim:F.a?[F.a,F.b]:null,x:V,y:J,w:pt,h:vt,r:ft});for(let F of h)Z(F,F.x,0,F.w,k,0);Z(c("dining"),0,k,I,b,1);let rt=I;for(let F of A)Z(F,rt,k,u[F.t],b-$,1),rt+=u[F.t];for(let F=0;F<T;F++)Z(c("bath"),rt,k,U,b-$,1),rt+=U;$&&Z({t:"corr"},I,k+b-$,t-I,$,1);let P=k+b;for(let F of R)if(F===S&&g){let V=w-wn(w*.4,1.35,1.7);Z(F,F.x,P,F.w,V,2),Z(c("bath"),F.x,P+V,F.w,w-V,2)}else Z(F,F.x,P,F.w,w,2);return G}function Yr(s){let t=z=>Xn(s[z]),e=wn(Math.round(t("floors"))||8,1,20),n=wn(Math.round(t("units"))||2,1,8),i=t("size")||1200,r=t("w"),a=t("l"),o=t("katha"),l=(o||(r&&a?r*a/Cc:5))*Cc;r&&!a?a=l/r:a&&!r?r=l/a:r||(r=Math.round(Math.sqrt(l*.68)),a=l/r);let u=r*js,c=a*js,d=wn(t("road")||20,8,100)*js,h=i*.85*Ic,f=2.7,x=Math.min(1,u*.07),_=u-2*x,p=c-2.9,m=null;for(let[z,$]of n===1?[[1,1]]:n===2?[[2,1],[1,2]]:[[Math.ceil(n/2),2]]){let k=wn(z*Math.sqrt(h*.95),Math.min(_,5),_),G=z*$*h/k+f;G>p&&(k=Math.min(_,z*$*h/Math.max(3,p-f)),G=z*$*h/k+f);let Z=G>p+.25||k>_+.1,rt=k/z,P=(G-f)/$,F=Math.abs(Math.log(rt/P))+(Z?5:0);(!m||F<m.q)&&(m={c:z,r:$,W:k,D:Math.min(G,p),over:Z,q:F,need:G*k})}let{c:b,r:T,W:S,D:R,over:w}=m,g=S/b,A=(R-f)/T,U=[];for(let z=0;z<n;z++){let $=T===2&&z>=b,k=$?z-b:z,G=$&&n%2&&b>1;U.push({i:z,u:String.fromCharCode(65+z),x:-S/2+k*g+(G?g/2*(b-(n-b)):0),z:$?-R/2:R/2,back:$,w:g,d:A,L:!G&&k===0,R:!G&&k===b-1})}let I=T===1?-R/2+f/2:0;return{w:r,l:a,katha:o||Math.round(r*a/Cc*10)/10,pw:u,pl:c,road:d,floors:e,units:n,size:i,c:b,r:T,W:S,D:R,fw:g,fd:A,st:f,cz:I,F:U,over:w,cover:Math.round(S*R/(u*c)*100),bz:(1.7-1.2)/-2,fh:3.05,gh:3.6,nb:s.balc===void 0||s.balc===""?2:wn(+s.balc||0,0,4),rooms:sx(s,g,A)}}var Mi=s=>s.rooms.filter(t=>t.r===0).sort((t,e)=>(e.t==="living")-(t.t==="living")||(e.t==="master")-(t.t==="master")).slice(0,s.nb);function gs(s){let t=Mi(s),e=s.rooms.filter(i=>i.r===0).map(i=>{let r=t.includes(i),a=i.w*(r?.62:.5),o=i.x+i.w/2;return{a:o-a/2,b:o+a/2,lo:r?.06:.85,hi:r?2.35:2.3,k:"win",bal:r,r:i}}),n=i=>s.rooms.filter(r=>i?r.x+r.w>s.fw-.05:r.x<.05).map(r=>{let a=r.t==="bath"?.55:r.t==="kitchen"?1:r.t==="corr"?.6:Math.min(1.6,r.h*.46),o=r.y+r.h/2;return{a:o-a/2,b:o+a/2,lo:r.t==="bath"?1.55:r.t==="kitchen"?1.1:.85,hi:2.3,k:"win",r}});return{front:e,L:n(0),R:n(1)}}function ts(s,t){let e=s.rooms,n=.02,i=e.find(_=>_.t==="dining"),r=gs(s),a=[],o=(_,p)=>{let m=Math.min(_.x+_.w,p.x+p.w)-Math.max(_.x,p.x),b=Math.min(_.y+_.h,p.y+p.h)-Math.max(_.y,p.y);if(m>.92&&(Math.abs(_.y+_.h-p.y)<n||Math.abs(p.y+p.h-_.y)<n))return{ax:"u",at:Math.abs(_.y+_.h-p.y)<n?p.y:_.y,a:Math.max(_.x,p.x),b:Math.max(_.x,p.x)+m};if(b>.92&&(Math.abs(_.x+_.w-p.x)<n||Math.abs(p.x+p.w-_.x)<n))return{ax:"v",at:Math.abs(_.x+_.w-p.x)<n?p.x:_.x,a:Math.max(_.y,p.y),b:Math.max(_.y,p.y)+b}},l=(..._)=>e.filter(p=>_.includes(p.t)),u=e.find(_=>_.t==="master"),c=e.filter(_=>_.t==="bath").length,d=0;for(let _ of e){if(_===i)continue;let p=_.t==="bath"&&c>1&&_.r===1&&!d&&u&&_.x+_.w>s.fw-.1,m=p?(d=1,[u]):_.t==="bath"?[...l("corr","foyer","dining"),...l("bed"),...e]:[i,...l("corr","foyer","living"),...e.filter(b=>b.t!=="bath"),...e];for(let b of m){if(!b||b===_)continue;let T=o(_,b);if(T){let S=T.b-T.a,R=_.t==="corr"?S:_.t==="living"?wn(S-2.8,1.1,2.4):_.t==="foyer"?S-.12:0,w=Math.min(S-.1,R||(_.t==="bath"?.76:.9)),g=_.t==="living"?T.b-.2-w/2:R||_.t==="bath"?(T.a+T.b)/2:T.a+.22+w/2;a.push({ax:T.ax,at:T.at,a:g-w/2,b:g+w/2,k:R?"open":"door",r:_,q:b,full:_.t==="corr"});break}}}let h=e.find(_=>_.t==="foyer")||e.filter(_=>_.r===2)[0]||i;a.push({ax:"u",at:s.fd,a:h.x+h.w/2-.5,b:h.x+h.w/2+.5,k:"main",r:h});let f=[],x=(_,p,m,b,T)=>{let S=f.find(R=>R.ax===_&&Math.abs(R.at-p)<n&&Math.min(R.b,b)-Math.max(R.a,m)>-.01);S?(S.a=Math.min(S.a,m),S.b=Math.max(S.b,b)):f.push({ax:_,at:p,a:m,b,out:T})};x("u",0,0,s.fw,1),x("u",s.fd,0,s.fw,1),x("v",0,0,s.fd,1),x("v",s.fw,0,s.fd,1);for(let _ of e)_.y>n&&x("u",_.y,_.x,_.x+_.w),_.x>n&&x("v",_.x,_.y,_.y+_.h);for(let _ of f)_.holes=a.filter(p=>p.ax===_.ax&&Math.abs(p.at-_.at)<n&&p.a>=_.a-n&&p.b<=_.b+n).map(p=>({a:p.a,b:p.b,lo:0,hi:p.full?2.87:p.k==="open"?2.35:2.13,k:"gap",d:p})),_.out&&_.holes.push(..._.ax==="u"?_.at===0?r.front:[]:_.at===0?t.L?r.L:[]:t.R?r.R:[]);return{lines:f,doors:a}}function tr(s){let t=[],e=s.W/2-.2,n=s.D/2-.2,i=(u,c)=>Math.min(c,Math.max(-c,u)),r=(u,c)=>{u=i(u,e),c=i(c,n),t.some(d=>Math.abs(d.x-u)<1.7&&Math.abs(d.z-c)<1.7)||t.push({x:+u.toFixed(2),z:+c.toFixed(2)})},a=s.rooms.find(u=>u.t==="dining").y,o=s.rooms.find(u=>u.r===2).y;for(let u of[-e,e])for(let c of[-n,n,s.cz+s.st/2,s.cz-s.st/2])r(u,c);for(let u of s.F){let c=f=>u.back?u.z+f:u.z-f,d=f=>[...new Set([0,...s.rooms.filter(x=>x.r===f).map(x=>+(x.x+x.w).toFixed(3))])].sort((x,_)=>x-_),h=f=>d(f).filter((x,_,p)=>!_||_===p.length-1||x>2.3&&s.fw-x>2.3);for(let f of h(0))r(u.x+f,c(0)),r(u.x+f,c(a));for(let f of h(2))r(u.x+f,c(s.fd)),s.fd>8.5&&r(u.x+f,c(o))}let l=u=>[...new Set(t.map(c=>c[u]))].sort((c,d)=>c-d);return{P:t,X:l("x"),Z:l("z")}}var er=s=>2*Math.max(1,Math.round((s.W-2.6)/6.8));function Qo(s,t){let e=tr(s).P,n=s.W/2,i=s.D/2,r=[],a=t.ground==="shop",o=(l,u)=>!e.some(c=>Math.abs(c.x-l)<1.16&&Math.abs(c.z-u)<2.4)&&!r.some(c=>Math.abs(c.x-l)<2.35&&Math.abs(c.z-u)<4.7)&&!(Math.abs(l)<2.5&&u>s.cz)&&Math.abs(u-s.cz)>s.st/2+2.25;for(let l of[i-2.5,i-7.4,-i+2.5,-i+7.4])if(!(a&&l>i-7.3))for(let u=-n+1.15;u<=n-1.1;u+=.15)Math.abs(l)<i-2&&o(u,l)&&r.push({x:+u.toFixed(2),z:l,back:l<0});return r}var Ju=s=>350+24*s+235;function Lc(s,t){let e=350+24*t,n=(a,o)=>wn((s-a)/(o-a),0,1),i=[[0,"\u099C\u09AE\u09BF \u09A6\u09C7\u0996\u09BE \u0993 \u0995\u09BE\u0997\u099C \u09AF\u09BE\u099A\u09BE\u0987","Seeing the land, checking papers"],[35,"\u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09A6\u09C7\u09B0 \u099A\u09C1\u0995\u09CD\u09A4\u09BF","Agreement between share owners"],[90,"\u099C\u09AE\u09BF \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF, \u09B8\u09AC\u09BE\u09B0 \u09A8\u09BE\u09AE\u09C7","Land registered in every owner\u2019s name"],[105,"\u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE \u0993 \u09A8\u0995\u09B6\u09BE","Soil test and design"],[150,"\u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8\u09C7\u09B0 \u0985\u09AA\u09C7\u0995\u09CD\u09B7\u09BE","Waiting for RAJUK approval"],[240,"\u09A0\u09BF\u0995\u09BE\u09A6\u09BE\u09B0 \u0993 \u09B8\u09BE\u0987\u099F \u09A4\u09C8\u09B0\u09BF","Contractor and site set-up"],[260,"\u09AA\u09BE\u0987\u09B2\u09BF\u0982","Piling"],[310,"\u09AD\u09BF\u09A4 \u0993 \u0997\u09CD\u09B0\u09C7\u09A1 \u09AC\u09BF\u09AE","Foundation and grade beams"],[350,"\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC \u099B\u09BE\u09A6 \u09A2\u09BE\u09B2\u09BE\u0987","Casting floor by floor"],[e,"\u0987\u099F\u09C7\u09B0 \u0997\u09BE\u0981\u09A5\u09C1\u09A8\u09BF \u09B6\u09C7\u09B7 \u0995\u09B0\u09BE","Finishing the brickwork"],[e+20,"\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE, \u09AA\u09BE\u09A8\u09BF \u0993 \u0997\u09CD\u09AF\u09BE\u09B8\u09C7\u09B0 \u09B2\u09BE\u0987\u09A8, \u09AA\u09CD\u09B2\u09BE\u09B8\u09CD\u099F\u09BE\u09B0","Wiring, plumbing and plaster"],[e+80,"\u099F\u09BE\u0987\u09B2\u09B8, \u09A6\u09B0\u099C\u09BE, \u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Tiles, doors and windows"],[e+130,"\u09B0\u0982, \u09AB\u09BF\u099F\u09BF\u0982\u09B8 \u0993 \u09B2\u09BF\u09AB\u099F","Paint, fittings and lift"],[e+185,"\u09AC\u09B8\u09AC\u09BE\u09B8 \u09B8\u09A8\u09A6 \u0993 \u09AC\u09A3\u09CD\u099F\u09A8\u09C7\u09B0 \u09A6\u09B2\u09BF\u09B2","Occupancy certificate and flat deeds"],[e+235,"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C1\u099D\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0993\u09AF\u09BC\u09BE","Handover"]],r=0;for(;r<i.length-1&&s>=i[r+1][0];)r++;return{t:i[r].slice(1),pile:n(255,310),base:n(305,345),frame:s<335?0:wn((s-326)/24,0,t+1),skin:wn((s-430)/Math.max(24,e+20-430),0,1)*(t+1),win:n(e+85,e+125),paint:n(e+130,e+172),roof:n(e+150,e+200)}}function Ku(s,t){let e={};for(let n in ix)s.d3?.[n]&&(e[n]=s.d3[n]);for(let n of["katha","floors","units","size"])e[n]=s.c?.[n]||s.b?.[n]||"";for(let n of["col","ground","roof","lifts"])e[n]=s.b?.[n]||"";return e.imgs=s.d3?.imgs||[],e.walls=s.d3?.walls||"",e.crop=s.d3?.crop||"",e.start=s.sched?.start||"",Object.assign(e,t)}var nr={s:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3","South"],n:["\u0989\u09A4\u09CD\u09A4\u09B0","North"],e:["\u09AA\u09C2\u09B0\u09CD\u09AC","East"],w:["\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","West"],se:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09C2\u09B0\u09CD\u09AC","South-east"],sw:["\u09A6\u0995\u09CD\u09B7\u09BF\u09A3-\u09AA\u09B6\u09CD\u099A\u09BF\u09AE","South-west"]};var rx={katha:5,kprice:60,reg:10,floors:8,units:2,size:1200,extra:0,rate:2800,design:5,lift:35,util:15,other:0,cont:5,fee:0,owner:0,step:0},Zv=Object.keys(rx);var es={col:{white:["\u09B8\u09BE\u09A6\u09BE","#e9e4d8","#c9c2b2"],brick:["\u0987\u099F\u09C7\u09B0 \u09B2\u09BE\u09B2","#a65a40","#83422d"],wood:["\u0995\u09BE\u09A0\u09C7\u09B0 \u09AC\u09BE\u09A6\u09BE\u09AE\u09BF","#9a6b42","#76502f"],grey:["\u09A7\u09C2\u09B8\u09B0","#8d979b","#6c7579"],green:["\u09B8\u09AC\u09C1\u099C\u09BE\u09AD","#7f9a83","#617a66"]},ground:{park:"\u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE",shop:"\u09A6\u09CB\u0995\u09BE\u09A8"},roof:{garden:"\u099B\u09BE\u09A6\u09AC\u09BE\u0997\u09BE\u09A8",plain:"\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6",hall:"\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF \u09B0\u09C1\u09AE",pool:"\u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u09AA\u09C1\u09B2"}};var ax=[[0,1,0,[[0,1,1],[1,1,1],[1,1,0],[0,1,0]]],[0,-1,0,[[0,0,0],[1,0,0],[1,0,1],[0,0,1]]],[0,0,1,[[0,0,1],[1,0,1],[1,1,1],[0,1,1]]],[0,0,-1,[[1,0,0],[0,0,0],[0,1,0],[1,1,0]]],[1,0,0,[[1,0,1],[1,0,0],[1,1,0],[1,1,1]]],[-1,0,0,[[0,0,0],[0,0,1],[0,1,1],[0,1,0]]]],nn=class{constructor(t){this.M=t,this.q={}}k(t){return this.q[t]||={p:[],n:[],i:[]}}box(t,e,n,i,r,a,o,l=0){if(r<.004||a<.004||o<.004)return this;let u=this.k(t),c=Math.cos(l),d=Math.sin(l);for(let[h,f,x,_]of ax){let p=u.p.length/3;for(let[m,b,T]of _){let S=(m-.5)*r,R=(T-.5)*o;u.p.push(e+S*c+R*d,n+b*a,i-S*d+R*c),u.n.push(h*c+x*d,f,-h*d+x*c)}u.i.push(p,p+1,p+2,p,p+2,p+3)}return this}span(t,e,n,i,r,a,o){return this.box(t,(e+n)/2,Math.min(i,r),(a+o)/2,Math.abs(n-e),Math.abs(r-i),Math.abs(o-a))}cyl(t,e,n,i,r,a,o=r,l=12){let u=this.k(t),c=u.p.length/3;for(let h=0;h<=l;h++){let f=h/l*6.28319,x=Math.cos(f),_=Math.sin(f);if(u.p.push(e+x*r,n,i+_*r,e+x*o,n+a,i+_*o),u.n.push(x,0,_,x,0,_),h){let p=c+h*2;u.i.push(p-2,p-1,p,p,p-1,p+1)}}let d=u.p.length/3;u.p.push(e,n+a,i),u.n.push(0,1,0);for(let h=0;h<=l;h++){let f=h/l*6.28319;u.p.push(e+Math.cos(f)*o,n+a,i+Math.sin(f)*o),u.n.push(0,1,0),h&&u.i.push(d,d+h+1,d+h)}return this}blob(t,e,n,i,r,a=r,o=9){let l=this.k(t),u=l.p.length/3,c=Math.ceil(o*.7);for(let d=0;d<=c;d++)for(let h=0;h<=o;h++){let f=h%o/o*6.28319,x=d/c*3.14159,_=1+.13*Math.sin(f*3+x*5+e)+.08*Math.cos(f*5-i),p=Math.sin(x)*Math.cos(f),m=Math.sin(x)*Math.sin(f),b=Math.cos(x);if(l.p.push(e+p*r*_,n+b*a*_,i+m*r*_),l.n.push(p,b,m),h&&d){let T=o+1,S=u+d*T+h;l.i.push(S-T-1,S-T,S-1,S-1,S-T,S)}}return this}tree(t,e,n=1,i=0){return this.cyl("trunk",t,i,e,.16*n,2.3*n,.1*n,7),this.blob("leaf",t,i+3.5*n,e,1.6*n,1.45*n),this.blob("leaf2",t+.9*n,i+2.9*n,e+.4*n,1.05*n),this.blob("leaf",t-.8*n,i+3*n,e-.5*n,1.1*n)}bush(t,e,n=1,i=0){return this.blob("leaf2",t,i+.3*n,e,.42*n,.4*n,7)}car(t,e,n,i=0,r=0){let a=Math.cos(i),o=Math.sin(i),l=(u,c,d,h,f,x,_)=>this.box(u,t+c*a+h*o,r+d,e-c*o+h*a,f,x,_,i);l(n,0,.34,0,1.76,.5,4.3),l(n,0,.84,-.15,1.55,.1,2.6),l("glass",0,.84,-.15,1.5,.46,2.3),l(n,0,1.28,-.2,1.44,.08,1.9);for(let u of[-.82,.82])for(let c of[-1.35,1.35])l("black",u,0,c,.2,.62,.62);return l("lamp",.6,.55,2.12,.32,.14,.1),l("lamp",-.6,.55,2.12,.32,.14,.1),this}build(t=!0){let e=new tn;for(let n in this.q){let{p:i,n:r,i:a}=this.q[n],o=new Hn;o.setAttribute("position",new qe(i,3)),o.setAttribute("normal",new qe(r,3)),o.setIndex(a);let l=new Be(o,this.M[n]);l.name=n,l.castShadow=t&&!this.M[n].transparent,l.receiveShadow=!0,e.add(l)}return this.q={},e}wall(t,e,n,i,r,a,o,l=[],u=.2,c=null,d=0){let h=Math.hypot(i-e,r-n),f=(i-e)/h,x=(r-n)/h,_=Math.atan2(-x,f),p=(b,T,S,R,w,g=u,A=0)=>this.box(b,e+f*(T+S)/2-x*A,a+R,n+x*(T+S)/2+f*A,S-T,w-R,g,_),m=0;for(let b of[...l].sort((T,S)=>T.a-S.a)){let T=Math.max(m,b.a),S=Math.min(h,b.b);if(S-T<.15)continue;p(t,m,T,0,o);let R=Math.min(b.hi,o);if(b.lo>0&&p(t,T,S,0,Math.min(b.lo,o)),R<o&&p(t,T,S,R,o),b.k==="win"||b.k==="glass"){let w=(d+Math.round(T*7))%3?"glass":"glass2",g=Math.max(1,Math.round((S-T)/.95));if(p(c?w:"pane",T,S,b.lo,R,.03),R-b.lo>.3)for(let A=0;A<=g;A++)p("frame",T+(S-T)*A/g-(A?A===g?.06:.03:0),T+(S-T)*A/g+(A?A===g?0:.03:.06),b.lo,R,.09);p("frame",T,S,R-.06,R,.09),p("frame",T,S,b.lo,b.lo+.06,.09),c&&b.lo>.3&&p("trim",T-.08,S+.08,b.lo-.08,b.lo,u+.16)}m=S}return p(t,m,h,0,o),this}};function ju(s,t){let e=(i,r=.85,a=0,o={})=>new Wn({color:i,roughness:r,metalness:a,...o}),n=(i,r,a={})=>e(i,.3,0,{transparent:!0,opacity:r,depthWrite:!1,...a});return{wall:e(s,.82),dark:e(t,.8),trim:e("#f3efe6",.7),slab:e("#b9b8b2",.92),conc:e("#a3a39d",.95),glass:e("#5f8796",.06,.8,{emissive:"#ffc873",emissiveIntensity:0}),glass2:e("#4c7383",.08,.8,{emissive:"#ffb45a",emissiveIntensity:0}),pane:n("#a9d3de",.45),rail:n("#bfe3ea",.38),frame:e("#1d272b",.5,.4),steel:e("#59656a",.4,.7),wood:e("#96653c",.7),wood2:e("#c49a6c",.65),grass:e("#6f9a55",1),lawn:e("#5f9a48",1),ground:e("#b7bda4",1),s1:e("#8a6b47",1),s2:e("#a5794c",1),s3:e("#b8955f",1),s4:e("#8c8371",1),road:e("#4a5054",.95),mark:e("#e9e6da",.8),path:e("#c6c0b1",.95),plot:e("#c39a63",1),nb:e("#d9d8d0",.95),nb2:e("#c8c9c3",.95),nw:e("#8fa0a6",.4,.2),trunk:e("#6b4c33",1),leaf:e("#3f7d3a",1),leaf2:e("#5f9c48",1),black:e("#15191b",.8),white:e("#f4f2ec",.6),red:e("#9c2f27",.35,.3),blue:e("#2b5878",.35,.3),silver:e("#c9ced0",.3,.5),lamp:e("#fff2cc",.4,0,{emissive:"#ffdf9a",emissiveIntensity:.4}),tile:e("#e8e1d3",.45),tile2:e("#d3dde0",.4),tile3:e("#c9a77c",.55),part:e("#f5f2ea",.85),cap:e("#3c4a4a",.8),sofa:e("#4e6f68",.95),cloth:e("#d8c5a4",.95),bed:e("#fbf8f1",.95),quilt:e("#7f9aa8",.95),rug:e("#b56a4a",1),counter:e("#3a4648",.3,.1),pool:e("#2fa6bd",.06,.1),shop:e("#ffe1a6",.5,0,{emissive:"#ffcf80",emissiveIntensity:.35}),sign:e("#005f2e",.6),raw:e("#a9674a",.95),crane:e("#e2a52c",.6),solar:e("#17304d",.2,.5),core:e("#9fb0b2",.85)}}function Qu(s,t,e=1024,n=360){let i=document.createElement("canvas");i.width=e,i.height=n;let r=i.getContext("2d"),a=new wr(i);a.colorSpace=an,a.anisotropy=4;let o=()=>{r.fillStyle="#005f2e",r.fillRect(0,0,e,n),r.fillStyle="#f4b860",r.fillRect(0,n-14,e,14),r.fillStyle="#fff",r.textAlign="center",r.textBaseline="middle";let l=150;do r.font=`${l-=6}px Tiro, serif`;while(r.measureText(s).width>e-90&&l>40);r.fillText(s,e/2,t?n*.42:n/2),t&&(r.font="600 46px Anek, sans-serif",r.fillStyle="#dcefdf",r.fillText(t,e/2,n*.78,e-80)),a.needsUpdate=!0};return o(),{t:a,draw:o,m:new Li({map:a,side:$n})}}var bi=(s,t,e)=>new Jt(s).lerp(new Jt(t),e);var tl=s=>()=>(s=s*16807%2147483647)/2147483647,ox=(s,t,e)=>Math.min(e,Math.max(t,s)),$e=(s,t)=>t?s.gh+(t-1)*s.fh:0;function td(s,t,e){let n=()=>new nn(s),i={},a=t.pw/2,o=t.pl/2,l=[["s4",-15,-9],["s3",-9,-4.5],["s2",-4.5,-1.2],["s1",-1.2,-.25],["ground",-.25,0]],u=t.road,c=e.corner==="1"?t.road*.8:0,d=(b,T,S,R,w)=>{for(let[g,A,U]of l)b.span(g,T,S,A,U,R,w)},h=n();if(d(h,-62,62,-62,-o),d(h,-62,-a,-o,o),d(h,a,62,-o,o),h.span("s4",-a,a,-15,-13.2,-o,o),c){h.span("road",a+1.2,a+1.2+c,.01,.05,-62,o),h.span("path",a,a+1.2,0,.14,-62,o);for(let b=-59;b<o;b+=6)h.span("mark",a+1.2+c/2-.07,a+1.2+c/2+.07,.05,.07,b,b+2.6)}let f=tl(11),x=(b,T,S,R,w)=>{let g=w*3;h.box(f()<.5?"nb":"nb2",b,0,T,S,g,R),h.box("nb2",b,g,T,S+.3,.35,R+.3);for(let A=0;A<w;A++)for(let U of[-1,1]){for(let I=-S/2+1.5;I<S/2-1;I+=2.7)h.box("nw",b+I,A*3+1,T+U*R/2,1.3,1.3,.06);for(let I=-R/2+1.5;I<R/2-1;I+=3)h.box("nw",b+U*S/2,A*3+1,T+I,.06,1.3,1.3)}h.box("nb2",b+S*.2,g,T,2.2,2,2.4)};for(let b of[-1,1]){let T=a+2+(b>0?c+(c?2:0):0);for(let S=0;T<44;S++){let R=9+f()*5;for(let[w,g]of[[0,t.pl*.72],[-t.pl*.95,t.pl*.7]])x(b*(T+R/2),w+o-g/2-1.5,R,g,S||w?2+Math.floor(f()*3):1+Math.floor(f()*2));T+=R+1.6+f()*2}}for(let b=-a-2;b<a+3;){let T=8+f()*4;x(b+T/2,-o-3-t.pl*.3,T,t.pl*.55,3+Math.floor(f()*3)),b+=T+1.4}for(let b=0;b<22;b++){let T=(f()-.5)*110,S=-o-t.pl-4-f()*22;h.tree(T,S,1+f()*.7)}i.rear=h.build(),h=n(),d(h,-62,62,o,62),h.span("path",-62,62,0,.14,o,o+1.2),h.span("road",-62,62,.01,.05,o+1.2,o+1.2+u),h.span("path",-62,62,0,.14,o+1.2+u,o+2.6+u);for(let b=-62;b<62;b+=6)h.span("mark",b,b+2.6,.05,.07,o+1.2+u/2-.07,o+1.2+u/2+.07);h.car(-a-8,o+1.2+u*.27,"silver",Math.PI/2,.05),h.car(a+13,o+1.2+u*.74,"red",-Math.PI/2,.05);for(let b=-58;b<62;b+=8.5)if(Math.abs(b)>a+9&&h.tree(b,o+4.6+u,.8+f()*.5),Math.abs(b)>5){let T=b+4,S=o+1.9+u;h.cyl("frame",T,0,S,.07,5.6,.05,8),h.box("frame",T,5.55,S-.6,.08,.08,1.3),h.box("lamp",T,5.45,S-1.1,.24,.1,.5)}i.front=h.build(),h=n();{let b=o+3+u;for(let T=-40;T<40;){let S=9+f()*5,R=9+f()*3;x(T+S/2,b+3.5+R/2,S,R,2+Math.floor(f()*4)),T+=S+1.4+f()*2}for(let T=-44;T<44;){let S=10+f()*6;x(T+S/2,b+24,S,11,4+Math.floor(f()*4)),T+=S+3}}i.far=h.build(),h=n(),h.span("plot",-a,a,-.25,.02,-o,o),i.plot=h.build(!1),h=n();for(let[b,T,S,R]of[[-a,-o,a,-o],[-a,-o,-a,o],[a,-o,a,o],[-a,o,a,o]]){let w=Math.hypot(S-b,R-T),g=Math.max(2,Math.round(w/2.6));for(let A=0;A<=g;A++)h.box("wood",b+(S-b)*A/g,0,T+(R-T)*A/g,.12,1.25,.12);for(let A of[.45,1.02])h.box("trim",(b+S)/2,A,(T+R)/2,b===S?.05:w,.07,b===S?w:.05)}let _=tl(5);for(let b=0;b<26;b++)h.bush((_()-.5)*(t.pw-1),(_()-.5)*(t.pl-1),.35+_()*.5);i.fence=h.build(),h=n();let p=Math.min(4.2,t.pw*.36),m=a-p-.9;h.span("path",-a,a,.02,.08,-o,o),h.span("trim",-a,-a+.16,0,1.9,-o,o),h.span("trim",a-.16,a,0,1.9,-o,o),h.span("trim",-a,a,0,1.9,-o,-o+.16),h.span("trim",-a,m,0,1.5,o-.16,o),h.span("dark",-a,m,1.5,1.62,o-.2,o+.04),h.span("trim",m+p,a,0,1.5,o-.16,o);for(let b of[m,m+p])h.box("dark",b,0,o-.1,.42,2.5,.42),h.box("lamp",b,2.5,o-.1,.26,.3,.26);for(let b=m+.3;b<m+p-.15;b+=.24)h.box("frame",b,.12,o-.1,.05,1.75,.05);h.span("frame",m+.2,m+p-.2,.3,.38,o-.13,o-.07),h.span("frame",m+.2,m+p-.2,1.6,1.7,o-.13,o-.07);for(let b=-a+.9;b<m-.4;b+=.8)h.bush(b,o-.62,.95,.08);return i.yard=h.build(),i}function ed(s,t,e){let n=tr(t),i=e.base==="1"?-3.3:-1.1,r={pile:[],y:i},a=new nn(s);for(let{x:o,z:l}of n.P)for(let u of[-.42,.42])a.cyl("slab",o+u,-11.5,l,.27,11.5,.27,10);r.pile=a.build(),r.pile.position.y=i-.3,a=new nn(s);for(let{x:o,z:l}of n.P)a.box("conc",o,i-.7,l,1.7,.75,1.1),a.box("conc",o,i,l,.42,-i,.42);for(let o of n.Z)a.box("slab",0,-.62,o,t.W,.5,.3);for(let o of n.X){let l=n.P.filter(d=>d.x===o).map(d=>d.z),u=Math.min(...l),c=Math.max(...l);c>u&&a.box("slab",o,-.62,(u+c)/2,.3,.5,c-u)}if(e.base==="1"){let o=t.W/2,l=t.D/2;a.span("conc",-o,o,i-.1,i+.12,-l,l),a.span("conc",-o,o,i,0,-l,-l+.25),a.span("conc",-o,-o+.25,i,0,-l,l),a.span("conc",o-.25,o,i,0,-l,l);let u=0;for(let c=-o+2;c<o-1.2;c+=2.7)a.car(c,l-3.2,["silver","blue","red","white"][u++%4],0,i+.12)}return r.base=a.build(),r}function nd(s,t,e){let n=new nn(s),i=$e(t,e),r=e?t.fh:t.gh,a=tr(t),o=t.W/2,l=t.D/2;if(n.span("slab",-o,o,i-(e?.18:-.02),i+(e?0:.12),-l,l),e<=t.floors){for(let{x:u,z:c}of a.P)n.box("conc",u,i,c,.36,r-.18,.36);for(let u of[-l+.15,l-.15])n.box("slab",0,i+r-.5,u,t.W,.32,.28);for(let u of[-o+.15,o-.15])n.box("slab",u,i+r-.5,0,.28,.32,t.D)}return n.build()}var id=s=>(t,e)=>[s.x+t,s.back?s.z+e:s.z-e];function sd(s,t,e,n){let i=new nn(s),r=$e(t,n),a=t.fh-.18,o=e.rail||"glass",l=tl(31+n*77);l();for(let f of t.F){let x=id(f),_=f.back?-1:1,p=t.rooms.filter(U=>U.r===0),m=Mi(t),b=gs(t),T=b.front,[S,R]=x(0,.1),[w]=x(t.fw,.1);i.wall("wall",S,R,w,R,r,a,T,.2,1,n*5+f.i);for(let U of m){let I=U.w-.5,z=f.x+U.x+U.w/2,$=f.z+_*.62,k=f.z+_*1.2;if(i.box("trim",z,r-.16,$,I+.1,.2,1.24),o==="wall")i.box("wall",z,r+.04,k,I,1,.12);else if(o==="steel"){for(let G=-I/2;G<=I/2+.01;G+=.14)i.box("frame",z+G,r+.04,k,.03,.95,.03);i.box("frame",z,r+.98,k,I,.06,.06)}else i.box("rail",z,r+.06,k,I,.92,.03),i.box("steel",z,r+.98,k,I,.05,.07);for(let G of[-1,1])o==="wall"?i.box("wall",z+G*I/2,r+.04,$,.12,1,1.2):(i.box(o==="steel"?"frame":"rail",z+G*I/2,r+.06,$,.03,.92,1.16),i.box("steel",z+G*I/2,r+.98,$,.05,.05,1.2));if(l()<.75&&i.bush(z-I/2+.5,k-_*.35,.9,r+.04),l()<.45&&i.bush(z+I/2-.5,k-_*.35,1.1,r+.04),i.box("lamp",z,r+a-.06,$,.3,.05,.3),U.t==="living")for(let G of[-1,1])i.box("dark",z+G*(U.w/2-.1),r-.18,f.z+_*.68,.2,t.fh,1.42)}for(let U of p)if(U.x>.1){let I=f.x+U.x;for(let z=-3;z<=3;z++)i.box("wood",I+z*.15,r-.18,f.z+_*.05,.075,t.fh,.12)}let g=p.find(U=>U.t==="master");if(g&&!m.includes(g))for(let U=0;U<5;U++)i.box("wood",f.x+g.x+g.w*.82+U*.16,r,f.z+_*.06,.07,a,.12);for(let[U,I]of[[f.L,0],[f.R,t.fw]])if(U){let z=I?-1:1,$=I?b.R:b.L,k=f.x+I+z*.1,[,G]=x(0,0),[,Z]=x(0,t.fd);i.wall("wall",k,G,k,Z,r,a,$,.2,1,n*3+f.i);for(let rt of $)rt.b-rt.a>.8&&i.box("trim",f.x+I+z*-.22,r+2.36,x(0,(rt.a+rt.b)/2)[1],.5,.07,rt.b-rt.a+.5)}let A=t.F.length%2&&f.back&&t.c>1;if(A||t.r===1){let[,U]=x(0,t.fd);A&&i.wall("wall",f.x,U,f.x+t.fw,U,r,a,[])}}let u=t.W/2,c=t.cz-t.st/2,d=t.cz+t.st/2,h=[{a:t.st/2-.6,b:t.st/2+.6,lo:.5,hi:2.4,k:"win"}];for(let f of[-u+.1,u-.1])i.wall("dark",f,c,f,d,r,a,h,.2,1,n);t.r===1&&i.wall("wall",-u,c+.1,u,c+.1,r,a,[.2,.5,.8].map(f=>({a:t.W*f-.6,b:t.W*f+.6,lo:.85,hi:2.2,k:"win"})),.2,1,n),i.span("trim",-u-.06,u+.06,r-.2,r-.02,-t.D/2-.06,-t.D/2+.1),i.span("trim",-u-.06,u+.06,r-.2,r-.02,t.D/2-.1,t.D/2+.06);for(let f of[-u,u])i.box("trim",f,r-.2,0,.14,.18,t.D);return i.build()}function Dc(s,t,e,n,i,r){let a=ox(+i||(t.floors>5?1:0),0,4),o=t.cz,l=t.st,u=1.9*a+3.1,c=-u/2;s.span("tile2",-t.W/2+.1,t.W/2-.1,e,e+.03,o-l/2,o+l/2);for(let h=0;h<a;h++){let f=c+.95+h*1.9;s.span("core",f-.9,f+.9,e,e+n,o-l/2+.05,o-l/2+.2),s.span("core",f-.9,f-.8,e,e+n,o-l/2,o+l*.16),s.span("core",f+.8,f+.9,e,e+n,o-l/2,o+l*.16),s.span("steel",f-.8,f+.8,e,e+Math.min(n,2.1),o+l*.1,o+l*.16),r&&s.box("silver",f,e+.04,o-l*.15,1.4,.1,l*.4)}let d=c+1.9*a+.25;for(let h=0;h<9;h++){let f=Math.min(n,.17*(h+1));s.box("conc",d+.15+h*.27,e,o-l*.27,.27,f,l*.4),.17*(18-h)<n+.2&&s.box("conc",d+.15+h*.27,e,o+l*.17,.27,Math.min(n,.17*(18-h)),l*.4)}}function rd(s,t,e,n){let i=new nn(s),r=t.W/2,a=t.D/2,o=t.gh-.18,l=e.ground==="shop";Dc(i,t,.12,o-.12,e.lifts),i.span("tile",-2.6,2.6,.12,.16,t.cz+t.st/2,(t.r===1,a));let u=a;if(l){u=a-5;let d=er(t),h=(t.W-2.6)/d,f=-r;for(let x=0;x<d;x++)x===Math.floor(d/2)&&(f+=2.6),i.span("wall",f,f+.2,.1,o,u,a-.1),i.span("wall",f+h-.2,f+h,.1,o,u,a-.1),i.span("shop",f+.2,f+h-.2,.1,o-.8,a-.5,a-.45),i.span(["sign","blue","red","wood"][x%4],f+.1,f+h-.1,o-.8,o-.15,a-.2,a+.1),i.span("frame",f+h/2-.04,f+h/2+.04,.1,o-.8,a-.52,a-.38),i.span("tile",f,f+h,.1,.14,u,a),f+=h;i.span("wall",-r,r,.1,o,u-.1,u+.1)}let c=["silver","blue","white","red"];Qo(t,e).forEach((d,h)=>{for(let f of[-1.17,1.17])i.span("mark",d.x+f-.04,d.x+f+.04,.12,.14,d.z-2.3,d.z+2.3);h%5!==3&&i.car(d.x,d.z,c[h%4],d.back?Math.PI:0,.12)}),i.span("dark",-2.6,2.6,o-.55,o-.3,u-.2,a+1.5);for(let d of[-2.4,2.4])i.box("wood",d,.1,a+1.3,.2,o-.6,.2);return l||i.box("wood",r-1.1,.12,a+.1-1.1,0,0,0),i.box("wall",-t.pw/2+1.1,.08,t.pl/2-1.7-t.bz,1.5,2.3,1.5),i.box("dark",-t.pw/2+1.1,2.38,t.pl/2-1.7-t.bz,1.8,.12,1.8),i.box("glass",-t.pw/2+1.86,1.05,t.pl/2-1.7-t.bz,.05,.8,.9),i.box("steel",r-1.6,.12,-a-.1+1.2,0,0,0),i.build()}function ad(s,t,e){let n=new nn(s),i=t.W/2,r=t.D/2,a=0,o=e.roof||"garden",l=t.cz+t.st/2,u=t.cz-t.st/2;for(let p of[-r+.08,r-.08])n.box("wall",0,a,p,t.W,1,.16);for(let p of[-i+.08,i-.08])n.box("wall",p,a,0,.16,1,t.D);for(let p of[-r+.08,r-.08])n.box("trim",0,a+1,p,t.W+.1,.08,.28);for(let p of[-i+.08,i-.08])n.box("trim",p,a+1,0,.28,.08,t.D+.1);n.span("tile",-i+.16,i-.16,0,.03,-r+.16,r-.16);let c=Math.min(6.4,t.W*.55);n.box("wall",0,0,t.cz,c,2.7,t.st-.3),n.box("dark",0,2.7,t.cz,c+.4,.16,t.st+.1),n.box("frame",-c*.25,0,l-.14,.95,2.1,.06),n.cyl("black",c*.22,2.86,t.cz,.75,1.5,.75,14),n.cyl("black",-c*.2,2.86,t.cz,.75,1.5,.75,14);let d=l+.5,h=r-.5,f=h-d,x=t.W-1.2,_=tl(17);if(o==="garden"){n.span("lawn",-x/2,x*.1,.03,.1,d,h);for(let S=-x/2+.4;S<x/2;S+=.85)n.box("wood2",S,0,h+.05,.75,.42,.45),n.bush(S,h+.05,.8+_()*.5,.4);for(let S=d+.4;S<h-.6;S+=.85)n.box("wood2",-x/2,0,S,.45,.42,.75),n.bush(-x/2,S,.8+_()*.6,.4);n.tree(-x*.3,d+f*.4,.62,.1),n.tree(-x*.08,d+f*.65,.5,.1);let p=x*.3,m=x*.36,b=Math.min(f-.4,4),T=d+f/2;n.box("wood2",p,.03,T,m,.08,b);for(let S of[-1,1])for(let R of[-1,1])n.box("wood",p+S*(m/2-.1),0,T+R*(b/2-.1),.16,2.5,.16);for(let S=-m/2;S<=m/2+.01;S+=.42)n.box("wood",p+S,2.5,T,.1,.16,b+.4);n.box("sofa",p,.1,T-b/2+.6,m*.7,.42,.75),n.box("sofa",p,.5,T-b/2+.3,m*.7,.4,.18),n.box("wood",p,.1,T+.2,.9,.36,.6)}if(o==="pool"){let p=x*.58,m=Math.min(f-1,5),b=d+f/2,T=-x*.16;n.span("wood2",-x/2,x/2,.03,.32,d,h),n.box("tile2",T,.32,b,p+.5,.1,m+.5),n.box("pool",T,.36,b,p,.08,m);for(let S=0;S<3;S++){let R=d+.8+S*(f-1.4)/2.2;n.box("white",x*.36,.4,R,1.9,.22,.62),n.box("white",x*.36+.75,.6,R,.5,.3,.62)}n.cyl("wood",x*.36,.32,d+f*.32,.05,2.3,.05,8),n.cyl("rug",x*.36,2.4,d+f*.32,1.4,.5,.05,14);for(let S=-x/2+.4;S<x/2;S+=1.1)n.bush(S,h,.9,.3)}if(o==="hall"){let p=x*.74,m=f*.74,b=d+f*.4,T=3;n.span("tile",-p/2,p/2,.03,.1,b-m/2,b+m/2);for(let[S,R,w,g]of[[-p/2,b+m/2,p/2,b+m/2],[-p/2,b-m/2,-p/2,b+m/2],[p/2,b-m/2,p/2,b+m/2]]){let A=Math.hypot(w-S,g-R);n.wall("wall",S,R,w,g,0,T,[{a:.35,b:A-.35,lo:.1,hi:2.6,k:"win"}],.2,1,1)}n.box("dark",0,T,b,p+.8,.2,m+.8);for(let S=-x/2+.4;S<x/2;S+=1)n.bush(S,h,1,.05)}if(/সোলার|solar/i.test((e.featBn||"")+(e.featEn||""))||o==="plain")for(let p=-x/2+1;p<x/2-.6;p+=1.9)n.box("solar",p,.5,t.r===1?d+1:-r+2.2,1.7,.08,1.1);return n.build()}function el(s,t,e,n,i,r){let a=new nn(s),o=id(e),l=t.rooms,u={bath:"tile2",kitchen:"tile2",foyer:"tile",corr:"tile",dining:"tile",living:"tile3",master:"tile3",bed:"tile3",store:"tile",pray:"rug"},c=(d,h,f,x,_,p,m)=>{let[b,T]=o(h,f);a.box(d,b,n+p,T,x,m,_)};for(let d of l)c(u[d.t],d.x+d.w/2,d.y+d.h/2,d.w,d.h,0,.04);for(let d of ts(t,e).lines){let h=d.out?.2:.11,f=d.ax==="u"?o(d.a,d.at):o(d.at,d.a),x=d.ax==="u"?o(d.b,d.at):o(d.at,d.b),_=d.holes.map(p=>({...p,a:p.a-d.a,b:p.b-d.a,hi:r?p.hi:p.k==="gap"?9:p.hi,k:r&&p.bal?"gap":p.k}));if(a.wall("part",...f,...x,n,i,_,h),!r)a.wall("cap",...f,...x,n+i,.035,_.filter(p=>p.k==="gap").map(p=>({...p,hi:1})),h+.01);else for(let p of d.holes){let m=(b,T,S,R,w,g,A=0)=>{let U=d.ax==="u"?(T+S)/2:d.at+A,I=d.ax==="u"?d.at+A:(T+S)/2;c(b,U,I,d.ax==="u"?S-T:g,d.ax==="u"?g:S-T,R,w-R)};if(p.d){if(m("wood",p.a-.03,p.a+.04,.04,p.hi,h+.05),m("wood",p.b-.04,p.b+.03,.04,p.hi,h+.05),m("wood",p.a,p.b,p.hi-.05,p.hi+.02,h+.05),p.d.k==="main")m("wood",p.a+.04,p.b-.04,.04,p.hi-.05,.05),m("steel",p.b-.16,p.b-.1,1,1.16,.16);else if(p.d.k==="door"){let b=p.d.r,T=p.b-p.a-.08,S=d.ax==="u"?b.y+b.h/2:b.x+b.w/2,R=Math.sign(S-d.at),w=d.ax==="u"?[p.a+.05,d.at+R*(T/2+.06),.045,T]:[d.at+R*(T/2+.06),p.a+.05,T,.045];c("wood2",...w,.04,2.03);let g=d.ax==="u"?[p.a+.05,d.at+R*(T-.02),.12,.1]:[d.at+R*(T-.02),p.a+.05,.1,.12];c("steel",...g,1,.04)}}else if(p.bal){let b=(p.a+p.b)/2;m("pane",p.a,b,.06,p.hi,.03,.03);for(let T of[p.a,b-.05,p.b-.05])m("frame",T,T+.05,.04,p.hi,.1);m("frame",p.a,p.b,p.hi-.06,p.hi,.1)}}}for(let d of l)nl(c,d);if(r){c("white",t.fw/2,t.fd/2,t.fw,t.fd,i-.03,.04);for(let d of l)lx(c,d,t)}for(let d of Mi(t)){c("tile",d.x+d.w/2,-.62,d.w-.5,1.24,-.12,.14),c("rail",d.x+d.w/2,-1.2,d.w-.5,.04,.02,.9),c("steel",d.x+d.w/2,-1.2,d.w-.5,.07,.92,.05);let[h,f]=o(d.x+.7,-.9);a.bush(h,f,1,n);let[x,_]=o(d.x+d.w-.7,-.9);a.bush(x,_,.8,n),d.w>3.4&&(c("wood",d.x+d.w/2,-.65,.5,.5,.02,.45),c("sofa",d.x+d.w/2-.75,-.65,.5,.5,.02,.42))}return a.build()}function lx(s,t,e){let n=t.x+t.w/2,i=t.y+t.h/2,r=2.87,a=Mi(e).includes(t);if(s("lamp",n+(/bed|living|dining|master/.test(t.t)?Math.min(1,t.w*.28):0),i,.34,.34,r-.05,.05),/bed|living|dining|master/.test(t.t)&&(s("white",n,i,.05,.05,r-.32,.32),s("white",n,i,.2,.2,r-.4,.1),s("wood2",n,i,1.3,.12,r-.36,.02),s("wood2",n,i,.12,1.3,r-.36,.02),s("lamp",n-Math.min(1,t.w*.28),i,.34,.34,r-.05,.05)),t.r===0){let o=t.w*(a?.62:.5);for(let l of[-1,1])for(let u=0;u<4;u++)s(u%2?"cloth":"quilt",n+l*(o/2+.02+u*.07),.17,.06,.09,.08,2.42);s("wood",n,.17,o+.75,.05,2.52,.05),/bed|master/.test(t.t)&&s("white",t.x+t.w-.8,.24,.85,.22,2.45,.27)}if(/bed|master/.test(t.t))for(let o of[-.42,.42])s("wood",n+o,t.y+t.h-.08,.5,.03,1.5,.62),s(o<0?"leaf2":"rug",n+o,t.y+t.h-.1,.42,.03,1.54,.54);if(t.t==="living"){let o=t.x+1.3;s("wood",o,t.y+t.h-.08,1.3,.03,1.45,.75),s("quilt",o,t.y+t.h-.1,1.2,.03,1.5,.65),s("leaf",t.x+t.w-.4,.75,.35,.35,.4,.9),s("white",t.x+t.w-.4,.75,.36,.36,.04,.38)}t.t==="kitchen"&&(s("wood2",n,t.y+t.h-.26,t.w-.3,.36,1.62,.66),s("steel",t.x+t.w*.4,t.y+t.h-.3,.62,.46,1.5,.12)),t.t==="bath"&&(s("pane",t.x+t.w-.09,t.y+t.h*.45,.03,.5,1.15,.75),s("steel",n,t.y+.12,.22,.22,2.05,.03)),t.t==="dining"&&(s("frame",t.x+t.w*.55,i,.02,.02,2.1,.7),s("lamp",t.x+t.w*.55,i,.5,.3,1.95,.16))}function nl(s,t){let{x:e,y:n,w:i,h:r,t:a}=t,o=d=>e+d,l=d=>n+d,u=.16,c=i>=r?1:0;if(a==="bed"||a==="master"){let d=Math.min(a==="master"?1.8:1.5,i-.7),h=Math.min(2,r-.7),f=o(i/2),x=(t.r===0,l(r-u-h/2));s("wood",f,x,d+.1,h,.04,.26),s("bed",f,x,d,h-.06,.3,.2),s("quilt",f,x-h*.14,d+.04,h*.66,.42,.11);for(let _ of[-.25,.25])s("white",f+_*d,x+h/2-.3,d*.4,.36,.5,.12);s("wood",f,l(r-u+.02),d+.3,.07,.04,.95);for(let _ of[-1,1])d+1.2<i&&(s("wood",f+_*(d/2+.32),l(r-u-.25),.42,.4,.04,.42),s("lamp",f+_*(d/2+.32),l(r-u-.25),.16,.16,.46,.26));r>3.2&&i>2.7&&s("wood2",o(i-u-.3),l(r*.28),.55,Math.min(1.7,r*.42),.04,1.45),i>3&&s("rug",f,x-h*.42,d+.9,1.1,.04,.015)}if(a==="living"){let d=Math.min(2.4,i-1.75),h=.3+d/2;s("rug",o(i/2),l(r/2),Math.min(3,i-.8),Math.min(2,r-.8),.04,.015),s("sofa",o(h),l(r-.62),d,.85,.04,.4),s("sofa",o(h),l(r-.28),d,.2,.04,.8);for(let f of[-1,1])s("sofa",o(h)+f*d/2,l(r-.6),.2,.9,.04,.6);s("cloth",o(h-d*.3),l(r-.45),.42,.16,.44,.3),s("wood",o(i/2),l(r*.48),1.1,.6,.04,.38),s("counter",o(i/2),l(r*.48),.3,.22,.42,.05),s("sofa",o(.62),l(r*.42),.8,.8,.04,.42),s("sofa",o(.3),l(r*.42),.18,.8,.04,.78),s("wood",o(i-.3),l(r*.42),.38,Math.min(1.8,r*.5),.04,.45),s("black",o(i-.24),l(r*.42),.06,Math.min(1.4,r*.4),.56,.72)}if(a==="dining"){let d=Math.min(1.8,Math.max(1.2,i*.3)),h=Math.min(.95,r-1.3),f=o(Math.max(d/2+.5,i*.55)),x=l(r/2);s("wood",f,x,d,h,.74,.05);for(let _ of[-1,1])for(let p of[-1,1])s("wood",f+_*(d/2-.1),x+p*(h/2-.1),.07,.07,.04,.72);for(let _=-1;_<=1;_++)for(let p of[-1,1])s("cloth",f+_*d*.32,x+p*(h/2+.24),.4,.4,.04,.43),s("wood2",f+_*d*.32,x+p*(h/2+.43),.4,.05,.04,.86);i>4.5&&s("white",o(.45),l(.45),.62,.66,.04,1.4),s("leaf2",f,x,.2,.2,.79,.22)}if(a==="kitchen"&&(s("white",o(i/2),l(r-.34),i-.24,.58,.04,.84),s("counter",o(i/2),l(r-.35),i-.22,.62,.88,.05),s("white",o(i-.36),l(r*.45),.58,r*.55,.04,.84),s("counter",o(i-.37),l(r*.45),.62,r*.55,.88,.05),s("black",o(i*.4),l(r-.34),.6,.42,.93,.04),s("steel",o(i-.37),l(r*.4),.42,.55,.91,.03),r>2.6&&s("silver",o(.42),l(r*.3),.62,.62,.04,1.42)),a==="bath"&&(s("white",o(i*.5),l(r-.42),.38,.55,.04,.4),s("white",o(i*.5),l(r-.2),.42,.18,.04,.78),s("white",o(i-.32),l(r*.45),.4,.5,.7,.14),s("counter",o(i-.32),l(r*.45),.3,.3,.04,.66),s("pane",o(i/2),l(Math.min(r*.3,1)),i-.2,.04,.04,1.4),s("tile",o(i/2),l(Math.min(r*.15,.5)),i-.24,Math.min(r*.28,.9),.04,.03)),a==="foyer"&&(s("wood",o(i-.28),l(r*.45),.3,Math.min(1.1,r*.35),.04,.85),s("rug",o(i*.42),l(r-.6),Math.min(.8,i-.4),.5,.04,.015)),a==="store")for(let d of[.2,.75,1.3])s("wood2",o(i/2),l(r-.3),i-.3,.4,d,.05);a==="pray"&&s("sofa",o(i/2),l(r/2),.7,1.15,.04,.02)}function od(s,t){let e=new nn(s);for(let[n,i]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])e.box("crane",n,0,i,.12,t,.12);for(let n=0;n<t;n+=1.6)for(let i of[-.5,.5])e.box("crane",0,n,i,1,.07,.07),e.box("crane",i,n,0,.07,.07,1);return e.box("crane",5.5,t,0,17,.5,.5),e.box("conc",-3,t-.9,0,1.6,1.3,1.1),e.box("crane",0,t,0,1.1,2.6,1.1),e.box("black",10.5,t-7,0,.04,7,.04),e.box("conc",10.5,t-7.6,0,1.1,.6,1.1),e.build()}function ld(s,t,e,n){let[i,...r]=t.split(";"),[a,o]=i.split(",").map(Number),l=Math.sqrt(e/(a*o)),u=new nn(s);for(let c of r){let[d,h,f,x]=c.split(",").map(Number),_=(d+f/2-a/2)*l,p=(h+x/2-o/2)*l;u.box("part",_,0,p,f*l,n,x*l),u.box("cap",_,n,p,f*l+.01,.04,x*l+.01)}return{g:u.build(),w:a*l,h:o*l}}var Si=1190,Dn=842,Fi=940,Oi=s=>String(s??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ce=s=>Math.round(s*10)/10,ke=s=>{let t=Math.round(s/js*12);return`${Math.floor(t/12)}'-${t%12}"`},gt={ink:"#16211c",wall:"#22302a",thin:"#5d6b64",dim:"#8a3b12",fur:"#7d8a83",glass:"#2b7a9b",green:"#005f2e",grid:"#b0482f"},qn=class{constructor(){this.o=[]}fit(t,e,n,i,r=70,a=70,o=Fi-140,l=Dn-150){let u=Math.min(o/(n-t),l/(i-e));return this.k=u,this.ox=r+(o-u*(n-t))/2-t*u,this.oy=a+(l-u*(i-e))/2-e*u,this}x(t){return ce(this.ox+t*this.k)}y(t){return ce(this.oy+t*this.k)}raw(t){return this.o.push(t),this}rect(t,e,n,i,r=""){let a=this.x(Math.min(t,n)),o=this.y(Math.min(e,i));return this.raw(`<rect x="${a}" y="${o}" width="${ce(Math.abs(n-t)*this.k)}" height="${ce(Math.abs(i-e)*this.k)}" ${r}/>`)}line(t,e,n,i,r=`stroke="${gt.thin}"`){return this.raw(`<path d="M${this.x(t)} ${this.y(e)}L${this.x(n)} ${this.y(i)}" ${r}/>`)}circ(t,e,n,i){return this.raw(`<circle cx="${this.x(t)}" cy="${this.y(e)}" r="${n}" ${i}/>`)}text(t,e,n,i=14,r="",a=0,o=0){return this.raw(`<text x="${ce(this.x(t)+a)}" y="${ce(this.y(e)+o)}" font-size="${i}" ${r}>${Oi(n)}</text>`)}dim(t,e,n,i,r,a=13,o){let l=Math.abs(n-t)<1e-6,u=this.x(t)+(l?r:0),c=this.y(e)+(l?0:r),d=this.x(n)+(l?r:0),h=this.y(i)+(l?0:r),f=Math.hypot(d-u,h-c);if(f<8)return this;let x=`stroke="${gt.dim}" stroke-width=".8"`,_=o||ke(Math.hypot(n-t,i-e)),p=(u+d)/2,m=(c+h)/2,b=f<_.length*a*.5?Math.max(9,f/(_.length*.52)):a;return this.raw(`<path d="M${ce(u)} ${ce(c)}L${ce(d)} ${ce(h)}${l?`M${this.x(t)+Math.sign(r)*5} ${c}H${ce(u+Math.sign(r)*5)}M${this.x(t)+Math.sign(r)*5} ${h}H${ce(u+Math.sign(r)*5)}`:`M${u} ${this.y(e)+Math.sign(r)*5}V${ce(c+Math.sign(r)*5)}M${d} ${this.y(e)+Math.sign(r)*5}V${ce(c+Math.sign(r)*5)}`}M${ce(u-4)} ${ce(c+4)}l8 -8M${ce(d-4)} ${ce(h+4)}l8 -8" ${x} fill="none"/>`),this.raw(`<text x="${ce(p)}" y="${ce(m-5)}" font-size="${ce(b)}" fill="${gt.dim}" paint-order="stroke" stroke="#fff" stroke-width="3" ${l?`transform="rotate(-90 ${ce(p)} ${ce(m)})"`:""}>${_}</text>`)}end(){return this.o.join("")}},cd=s=>({bed:"#fff",quilt:"#dfe9ee",sofa:"#dbe7e2",cloth:"#efe7d8",rug:"none",white:"#fff",counter:"#e3e7e5",wood:"#efe4d6",wood2:"#f3eadf",steel:"#e8ecec",silver:"#eef0f0",black:"#c9cfcc",leaf2:"#d5e6cd",lamp:"none",pane:"none",tile:"none"})[s]||"#fff";function Nc(s,t="bn"){let e=t==="en",n=(y,O)=>e?O:y,i=Yr(s),r=n(s.nameBn,s.nameEn||s.nameBn)||n("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),a=n(s.areaBn,s.areaEn||s.areaBn)||"",o=Mi(i),l=tr(i),u=Qo(i,s),c=y=>n(...Qs[y.t]),d=i.W/2,h=i.D/2,f='text-anchor="middle" font-weight="600"',x='text-anchor="middle"',_=y=>e?String(y):String(y).replace(/\d/g,O=>"\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF"[O]),p=`fill="${gt.thin}" text-anchor="middle"`,m=y=>(O,Q)=>[y.x+O,y.back?y.z+Q:y.z-Q],b=`stroke="${gt.ink}" stroke-width="1" fill="none"`,T=s.ground==="shop",S=Math.min(4,+s.lifts||(i.floors>5?1:0)),R={},w=(y,O)=>{let Q=i.rooms.filter(X=>X.t===y.t);return c(y)+(Q.length>1?" "+_(Q.indexOf(y)+1):"")};function g(y,O,Q={}){let X=m(O),N=(M,v,B,et,q)=>{let[ct,ht]=X(M,v),[nt,at]=X(M+B,v+et);return y.rect(ct,ht,nt,at,q)},_t=M=>M.out?.25:.127;if(Q.furn){let M=(v,B,et,q,ct,ht,nt)=>{ht>1.2||q<.06||ct<.06||v==="rug"||N(B-q/2,et-ct/2,q,ct,`fill="${cd(v)}" stroke="${gt.fur}" stroke-width=".7"`)};for(let v of i.rooms)nl(M,v)}for(let M of o)N(M.x+.25,-1.25,M.w-.5,1.25,`fill="#f4f7f5" stroke="${gt.ink}" stroke-width="1"`),N(M.x+.33,-1.17,M.w-.66,1.17,`fill="none" stroke="${gt.thin}" stroke-width=".6"`);let{lines:st,doors:lt}=ts(i,O);for(let M of st){let v=_t(M),B=(q,ct)=>{ct-q>.01&&(M.ax==="u"?N(q,M.at-v/2,ct-q,v,`fill="${Q.light?"#9aa6a0":gt.wall}"`):N(M.at-v/2,q,v,ct-q,`fill="${Q.light?"#9aa6a0":gt.wall}"`))},et=M.a-(M.ax==="u",0);for(let q of[...M.holes].sort((ct,ht)=>ct.a-ht.a))if(B(et,q.a),et=q.b,q.k==="win")for(let ct of[-v/2,0,v/2]){let[ht,nt]=M.ax==="u"?X(q.a,M.at+ct):X(M.at+ct,q.a),[at,mt]=M.ax==="u"?X(q.b,M.at+ct):X(M.at+ct,q.b);y.line(ht,nt,at,mt,`stroke="${gt.glass}" stroke-width="1"`)}B(et,M.b)}for(let M of lt){if(M.k==="open")continue;let v=M.b-M.a,B=M.r,et=M.ax==="u"?B.y+B.h/2:B.x+B.w/2,q=Math.sign(et-M.at)||1,ct=M.ax==="u"?X(M.a,M.at):X(M.at,M.a),ht=M.ax==="u"?X(M.a,M.at+q*v):X(M.at+q*v,M.a),nt=M.ax==="u"?X(M.b,M.at):X(M.at,M.b),at=(ht[0]-ct[0])*(nt[1]-ct[1])-(ht[1]-ct[1])*(nt[0]-ct[0])>0?1:0;y.raw(`<path d="M${y.x(ct[0])} ${y.y(ct[1])}L${y.x(ht[0])} ${y.y(ht[1])}A${ce(v*y.k)} ${ce(v*y.k)} 0 0 ${at} ${y.x(nt[0])} ${y.y(nt[1])}" fill="none" stroke="${gt.ink}" stroke-width="1"/>`)}if(Q.names)for(let M of i.rooms){let[v,B]=X(M.x+M.w/2,M.y+M.h/2),et=M.w*y.k,q=M.h*y.k,ct=Q.names===2?w(M):c(M),ht=Math.max(8.5,Math.min(Q.names===2?17:13,et/(ct.length*.52+1),q/3)),nt=`${ke(M.w-.13)} x ${ke(M.h-.13)}`,at=q>ht*2.6&&et>34,mt='paint-order="stroke" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"';et<16||(y.text(v,B,ct,ce(ht),`${f} ${mt}`,0,at?-1:ht*.35),at&&et>58&&y.text(v,B,nt,ce(Math.max(8,Math.min(ht*.86,et/9.2))),`${x} fill="${gt.dim}" ${mt}`,0,ht*1.02))}return{P:X,lines:st,doors:lt,q:N}}function A(y,O=1){let Q=S,X=i.cz,N=i.st,_t=1.9*Q+3.1,st=-_t/2;y.rect(-d,X-N/2,d,X+N/2,'fill="#f6f8f6" stroke="none"');for(let M=0;M<Q;M++){let v=st+.95+M*1.9;y.rect(v-.9,X-N/2,v+.9,X+N*.16,`fill="#fff" stroke="${gt.wall}" stroke-width="3"`),y.line(v-.8,X-N/2+.1,v+.8,X+N*.1),y.line(v+.8,X-N/2+.1,v-.8,X+N*.1),y.text(v,X-N*.15,n("\u09B2\u09BF\u09AB\u099F","Lift"),11,`${f} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,4)}let lt=st+1.9*Q+.15;y.rect(lt,X-N*.47,lt+2.6,X+N*.37,`fill="#fff" stroke="${gt.wall}" stroke-width="1.5"`);for(let M=1;M<10;M++)y.line(lt+M*.26,X-N*.47,lt+M*.26,X+N*.37);y.line(lt,X-N*.05,lt+2.6,X-N*.05,`stroke="${gt.ink}" stroke-width="2"`),O&&y.text(lt+1.3,X,n("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Stairs"),11,`${f} paint-order="stroke" stroke="#fff" stroke-width="3"`,0,13);for(let M of[-1,1])y.rect(M*d-.125,X-N/2,M*d+.125,X+N/2,`fill="${gt.wall}"`),y.rect(M*d-.13,X-.6,M*d+.13,X+.6,`fill="#fff" stroke="${gt.glass}"`);i.r===1&&y.rect(-d,X-N/2-.125,d,X-N/2+.125,`fill="${gt.wall}"`)}let U=(y,O=.36,Q=`fill="${gt.ink}"`)=>{for(let X of l.P)y.rect(X.x-O/2,X.z-O/2,X.x+O/2,X.z+O/2,Q)},I={s:180,n:0,e:90,w:270,se:135,sw:225}[s.face],z=(y,O)=>I===void 0?"":`<g transform="translate(${y} ${O}) rotate(${(180-I+360)%360})"><circle r="21" fill="#fff" stroke="${gt.ink}"/><path d="M0 -19L7 11L0 6L-7 11Z" fill="${gt.ink}"/></g><text x="${y}" y="${O+40}" font-size="13" ${x}>${n("\u0989\u09A4\u09CD\u09A4\u09B0","North")} </text>`,$=y=>{let O=y.k*js*10,Q=70,X=Dn-34;return`<path d="M${Q} ${X}h${ce(O)}m0 -5v10M${Q} ${X-5}v10M${ce(Q+O/2)} ${X-3}v6" stroke="${gt.ink}" fill="none"/><text x="${ce(Q+O+10)}" y="${X+5}" font-size="13">${n("\u09E7\u09E6 \u09AB\u09C1\u099F","10 ft")}</text>`},k=[],G=(y,O,Q,X,N=[],_t={})=>{let st=214,lt=0,M=N.filter(Boolean).map(v=>{if(typeof v=="string"){lt&&(st+=12),lt=0;let B=[],et="";for(let ct of v.split(" "))(et+ct).length>30&&(B.push(et.trim()),et=""),et+=ct+" ";B.push(et.trim());let q=B.map(ct=>`<text x="962" y="${st+=19}" font-size="13.5" fill="#33413a">${Oi(ct)}</text>`).join("");return st+=8,q}return lt=1,st+=23,`<text x="962" y="${st}" font-size="14">${Oi(v[0])}</text><text x="1166" y="${st}" font-size="14" font-weight="600" text-anchor="end">${Oi(v[1])}</text><path d="M962 ${st+6}H1166" stroke="#d5ddd8"/>`}).join("");k.push({id:y,no:O,title:Q,svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Si} ${Dn}" font-family="Anek,sans-serif" fill="${gt.ink}" role="img" aria-label="${Oi(Q+", "+r)}"><rect width="${Si}" height="${Dn}" fill="#fff"/><path d="M14 14H${Si-14}V${Dn-14}H14ZM${Fi} 14V${Dn-14}" fill="none" stroke="${gt.ink}" stroke-width="1.6"/><g>${X.end()}</g>${_t.noBar?"":$(X)}${_t.north?z(Fi-48,52):""}<rect x="${Fi}" y="14" width="${Si-Fi-14}" height="74" fill="${gt.green}"/><text x="962" y="46" font-size="20" font-weight="600" fill="#fff">VPD Properties</text><text x="962" y="70" font-size="14" fill="#dcefdf">&amp; Development</text><text x="962" y="118" font-size="${Math.min(23,340/r.length)}" font-weight="600">${Oi(r)}</text><text x="962" y="140" font-size="14.5" fill="#33413a">${Oi(a)}</text><path d="M${Fi} 154H${Si-14}M${Fi} 206H${Si-14}M${Fi} ${Dn-118}H${Si-14}M${Fi} ${Dn-62}H${Si-14}" stroke="${gt.ink}"/><text x="962" y="187" font-size="${Math.min(20,330/Q.length)}" font-weight="600">${Oi(Q)}</text>${M}${[n("\u09A7\u09BE\u09B0\u09A3\u09BE \u09A8\u0995\u09B6\u09BE, \u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3\u09C7\u09B0 \u099C\u09A8\u09CD\u09AF \u09A8\u09AF\u09BC\u0964","Concept drawing, not for"),n("\u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u09AE\u09BE\u09AA, \u09B0\u09A1 \u0993 \u09AD\u09BF\u09A4 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8","construction. A licensed engineer"),n("\u09A8\u09BF\u09AC\u09A8\u09CD\u09A7\u09BF\u09A4 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u0993 \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF\u0964","and architect set the final design.")].map((v,B)=>`<text x="962" y="${Dn-97+B*16}" font-size="12.5" fill="#8a3b12">${v}</text>`).join("")}<text x="962" y="${Dn-30}" font-size="15">${n("\u09AA\u09BE\u09A4\u09BE","Sheet")}</text><text x="1166" y="${Dn-28}" font-size="24" font-weight="600" text-anchor="end">${O}</text></svg>`})},Z=i.F[0],rt=Math.round(i.W*i.D/.092903),P=y=>_(Math.round(y).toLocaleString("en-IN"))+n(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft"),F=y=>(y.w-.13)*(y.h-.13)/.092903,V=i.pw/2,J=i.pl/2,pt=Math.min(i.road,9);{let y=new qn().fit(-V-2.6,-J-2,V+2.6+(s.corner==="1"?4:0),J+pt+2.4),O=i.bz;y.rect(-V-2,J+.6,V+2+(s.corner==="1"?4:0),J+.6+pt,`fill="#e9ecea" stroke="${gt.thin}"`),y.line(-V-2,J+.6+pt/2,V+2,J+.6+pt/2,'stroke="#fff" stroke-width="2" stroke-dasharray="14 9"'),y.text(0,J+.6+pt/2,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE ","Road ")+(s.road?_(s.road)+n(" \u09AB\u09C1\u099F"," ft"):""),16,f,0,6),s.corner==="1"&&(y.rect(V+.6,-J-1.5,V+5,J+.6,`fill="#e9ecea" stroke="${gt.thin}"`),y.raw(`<text transform="translate(${y.x(V+2.8)} ${y.y(0)}) rotate(-90)" font-size="15" ${f}>${n("\u09AA\u09BE\u09B6\u09C7\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Side road")}</text>`)),y.rect(-V,-J,V,J,`fill="#f1f5ec" stroke="${gt.ink}" stroke-width="2.4" stroke-dasharray="16 5 3 5"`),y.rect(-d,O-h,d,O+h,`fill="#d3ded7" stroke="${gt.ink}" stroke-width="2"`);for(let Q of i.F)for(let X of o){let N=Q.back?-1:1;y.rect(Q.x+X.x+.25,O+Q.z,Q.x+X.x+X.w-.25,O+Q.z+N*1.25,`fill="#e6eee9" stroke="${gt.ink}" stroke-width="1"`)}y.text(0,O,n(`\u09AD\u09AC\u09A8, \u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${_(i.floors)} \u09A4\u09B2\u09BE`,`Building, ground + ${i.floors}`),17,f,0,-4),y.text(0,O,`${ke(i.W)} x ${ke(i.D)}`,15,`${x} fill="${gt.dim}"`,0,18),y.dim(-V,J,V,J,14),y.dim(-V,-J,-V,J,-20),y.dim(-V,O,-d,O,0,12),y.dim(d,O,V,O,0,12),y.dim(0,-J,0,O-h,0,12),y.dim(0,O+h,0,J,0,12),G("site","A-1",n("\u099C\u09AE\u09BF\u09B0 \u09A8\u0995\u09B6\u09BE","Site plan"),y,[[n("\u099C\u09AE\u09BF","Land"),_(i.katha)+n(" \u0995\u09BE\u09A0\u09BE"," katha")],[n("\u099C\u09AE\u09BF\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Plot area"),P(i.w*i.l)],nr[s.face]&&[n("\u09AE\u09C1\u0996","Facing"),nr[s.face][e?1:0]],[n("\u09AD\u09AC\u09A8 \u099C\u09AE\u09BF\u09B0","Building covers"),_(i.cover)+"%"],[n("\u0996\u09CB\u09B2\u09BE \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Open space"),_(100-i.cover)+"%"],s.w&&s.l?"":n("\u099C\u09AE\u09BF\u09B0 \u099A\u0993\u09A1\u09BC\u09BE \u0993 \u09B2\u09AE\u09CD\u09AC\u09BE \u0986\u09A8\u09CD\u09A6\u09BE\u099C\u09C7 \u09A7\u09B0\u09BE\u0964","Plot width and depth are assumed."),n("\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u0995\u09A4 \u099B\u09BE\u09A1\u09BC\u09A4\u09C7 \u09B9\u09AC\u09C7 \u09A4\u09BE \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09A8\u09BF\u09AF\u09BC\u09AE\u09C7 \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Setbacks must be checked against RAJUK rules.")],{north:1})}{let y=i.bz,O=new qn().fit(-V-1,-J-y-.6,V+1,J-y+1.2),Q=-J-y,X=J-y,N=Math.min(4.2,i.pw*.36),_t=V-N-.9;O.rect(-V,Q,V,X,`fill="#f7faf6" stroke="${gt.wall}" stroke-width="4"`),O.rect(_t,X-.15,_t+N,X+.15,`fill="#fff" stroke="${gt.ink}"`),O.text(_t+N/2,X,n("\u0997\u09C7\u099F","Gate"),14,f,0,20),O.rect(-d,-h,d,h,`fill="#fff" stroke="${gt.thin}" stroke-dasharray="7 5"`),A(O);for(let st of u)O.rect(st.x-1.17,st.z-2.35,st.x+1.17,st.z+2.35,`fill="none" stroke="${gt.thin}" stroke-width=".8"`),O.raw(`<rect x="${O.x(st.x-.88)}" y="${O.y(st.z-2.1)}" width="${ce(1.76*O.k)}" height="${ce(4.2*O.k)}" rx="${ce(.4*O.k)}" fill="#e7eef1" stroke="${gt.thin}"/><rect x="${O.x(st.x-.7)}" y="${O.y(st.z-1)}" width="${ce(1.4*O.k)}" height="${ce(1.9*O.k)}" rx="4" fill="#fff" stroke="${gt.thin}"/>`);if(T){let st=er(i),lt=(i.W-2.6)/st,M=-d;for(let v=0;v<st;v++)v===Math.floor(st/2)&&(M+=2.6),O.rect(M,h-5,M+lt,h,`fill="#fdf5e6" stroke="${gt.wall}" stroke-width="3"`),O.text(M+lt/2,h-2.5,n("\u09A6\u09CB\u0995\u09BE\u09A8 ","Shop ")+_(v+1),13,f,0,0),O.text(M+lt/2,h-2.5,`${ke(lt)} x ${ke(5)}`,11,`${x} fill="${gt.dim}"`,0,17),M+=lt}O.text(0,T?h-2.5:h-1,n("\u09AA\u09CD\u09B0\u09AC\u09C7\u09B6","Entry"),14,f,0,5),O.rect(-V+.35,X-2.45,-V+1.85,X-.95,`fill="#fff" stroke="${gt.wall}" stroke-width="3"`),O.text(-V+1.1,X-1.7,n("\u0997\u09BE\u09B0\u09CD\u09A1","Guard"),11,f,0,4),U(O),O.dim(-d,-h,d,-h,-14),O.dim(-d,-h,-d,h,-12),G("ground","A-2",n("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Ground floor plan"),O,[[n("\u0997\u09BE\u09A1\u09BC\u09BF\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking"),_(u.length)+n("\u099F\u09BF","")],T&&[n("\u09A6\u09CB\u0995\u09BE\u09A8","Shops"),_(er(i))+n("\u099F\u09BF","")],[n("\u09B2\u09BF\u09AB\u099F","Lifts"),_(S)+n("\u099F\u09BF","")],n("\u0995\u09BE\u09B2\u09CB \u099A\u09BE\u09B0\u0995\u09CB\u09A8\u09BE \u09A6\u09BE\u0997\u0997\u09C1\u09B2\u09CB \u0995\u09B2\u09BE\u09AE\u0964","Black squares are columns."),n("\u0997\u09BE\u09A1\u09BC\u09BF \u0998\u09CB\u09B0\u09BE\u09A8\u09CB\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","The architect must check turning space.")],{north:1})}{let y=new qn().fit(-d-1.2,-h-2.6,d+.6,h+2.6);A(y);for(let O of i.F)g(y,O,{names:1});U(y,.34);for(let O of i.F){let Q=m(O),X=O.back?-1:1;for(let lt of i.rooms.filter(M=>M.r===0)){let[M,v]=Q(lt.x,0);y.dim(M,v,M+lt.w,v,X*(1.25*y.k+13),12)}let N=i.rooms.find(lt=>lt.t==="dining"),[_t,st]=Q(N.x+N.w*.8,N.y+N.h*.5);if(O.L||!O.L&&!O.R)for(let lt of[i.rooms[0],N,i.rooms.find(M=>M.t==="kitchen")]);y.raw(`<circle cx="${y.x(_t)}" cy="${y.y(st)}" r="14" fill="${gt.green}"/><text x="${y.x(_t)}" y="${y.y(st)+6}" font-size="17" font-weight="600" fill="#fff" ${x}>${O.u}</text>`)}y.dim(-d,-h,-d,h,-26),y.dim(-d,h,d,h,1.25*y.k+36),G("floor","A-3",n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09B0 \u09A8\u0995\u09B6\u09BE","Typical floor plan"),y,[[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats per floor"),_(i.units)+n("\u099F\u09BF","")],[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),P(i.size)],[n("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Floor area"),P(rt)],[n("\u098F\u0995\u0987 \u09B0\u0995\u09AE \u09A4\u09B2\u09BE","Same floors"),_(i.floors)+n("\u099F\u09BF","")],n("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AE\u09BE\u09AA\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF, \u09B2\u09BF\u09AB\u099F \u0993 \u0995\u09B0\u09BF\u09A1\u09B0\u09C7\u09B0 \u09AD\u09BE\u0997 \u09A7\u09B0\u09BE \u0986\u099B\u09C7\u0964","Flat size includes a share of stairs, lift and lobby.")],{north:1})}let vt=y=>{let O=new qn().fit(-.9,-i.fd-.5,i.fw+.5,1.9),Q={...Z,x:0,z:0,back:!1,L:!0},X=g(O,Q,y);return{p:O,...X,f:Q}};{let{p:y}=vt({names:2});for(let O of i.rooms.filter(Q=>Q.r===0))y.dim(O.x,0,O.x+O.w,0,1.25*y.k+16,13);y.dim(0,0,i.fw,0,1.25*y.k+40,14),y.dim(0,-i.fd,0,0,-26,14);for(let O of o)y.text(O.x+O.w/2,.62,n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),14,f,0,5);G("flat","A-4",n("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE, \u09AE\u09BE\u09AA\u09B8\u09B9","Flat plan with sizes"),y,[...i.rooms.filter(O=>O.t!=="corr").map(O=>[w(O),P(F(O))]),[n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),_(o.length)+n("\u099F\u09BF","")]])}{let{p:y}=vt({furn:1,names:0}),O='paint-order="stroke" stroke="#fff" stroke-width="4"';for(let Q of i.rooms)Q.w*y.k>60&&Q.t!=="corr"&&y.text(Q.x+Q.w/2,-Q.y,w(Q),14,`${f} ${O}`,0,-10);for(let Q of o)y.text(Q.x+Q.w/2,.62,n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"),13,f,0,5);G("furn","A-5",n("\u0986\u09B8\u09AC\u09BE\u09AC\u09C7\u09B0 \u09B8\u09BE\u099C","Furniture layout"),y,[n("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF \u0998\u09B0\u09C7 \u0996\u09BE\u099F, \u0986\u09B2\u09AE\u09BE\u09B0\u09BF, \u09B8\u09CB\u09AB\u09BE, \u099F\u09C7\u09AC\u09BF\u09B2 \u0993 \u09B0\u09BE\u09A8\u09CD\u09A8\u09BE\u0998\u09B0\u09C7\u09B0 \u09A4\u09BE\u0995 \u09AC\u09B8\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB, \u09AF\u09C7\u09A8 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09AC\u09CB\u099D\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","Beds, wardrobes, sofas, tables and kitchen counters are drawn so you can judge the space."),n("\u0986\u09B8\u09AC\u09BE\u09AC \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is not included in the price.")])}{let y=new qn().fit(-d-1.4,-h-1.2,d+.6,h+1.2),O=s.roof||"garden",Q=i.cz+i.st/2,X=Math.min(6.4,i.W*.55),N=Q+.5,_t=h-.5,st=i.W-1.2,lt=_t-N;y.rect(-d,-h,d,h,`fill="#fff" stroke="${gt.wall}" stroke-width="5"`),y.rect(-X/2,i.cz-i.st/2+.15,X/2,Q-.15,`fill="#e3e9e5" stroke="${gt.wall}" stroke-width="3"`),y.text(0,i.cz,n("\u09B8\u09BF\u0981\u09A1\u09BC\u09BF\u0998\u09B0 \u0993 \u09B2\u09BF\u09AB\u099F \u09AE\u09C7\u09B6\u09BF\u09A8","Stair and lift room"),13,f,0,ce(i.st*y.k/2+16));for(let M of[-1,1])y.circ(M*X*.34,i.cz,ce(.6*y.k),`fill="#fff" stroke="${gt.ink}"`);if(y.text(0,i.cz,n("\u099F\u09CD\u09AF\u09BE\u0982\u0995","Tanks"),12,x,0,4),O==="garden"){y.rect(-st/2,N,st*.1,_t,'fill="#dcebd3" stroke="#6d9a58"'),y.text(-st*.2,N+lt/2,n("\u09AC\u09BE\u0997\u09BE\u09A8","Garden"),17,f);let M=st*.36,v=Math.min(lt-.4,4);y.rect(st*.3-M/2,N+lt/2-v/2,st*.3+M/2,N+lt/2+v/2,`fill="#f0e2d2" stroke="${gt.ink}"`);for(let B=.5;B<M;B+=.5)y.line(st*.3-M/2+B,N+lt/2-v/2,st*.3-M/2+B,N+lt/2+v/2);y.text(st*.3,N+lt/2,n("\u09AC\u09B8\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Seating"),14,`${f} paint-order="stroke" stroke="#fff" stroke-width="4"`,0,5)}if(O==="pool"){let M=st*.58,v=Math.min(lt-1,5);y.rect(-st*.16-M/2,N+lt/2-v/2,-st*.16+M/2,N+lt/2+v/2,`fill="#cfe8f0" stroke="${gt.glass}" stroke-width="3"`),y.text(-st*.16,N+lt/2,n("\u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u09AA\u09C1\u09B2","Pool"),17,f),y.text(-st*.16,N+lt/2,`${ke(M)} x ${ke(v)}`,13,`${x} fill="${gt.dim}"`,0,20)}if(O==="hall"){let M=st*.74,v=lt*.74,B=N+lt*.4;y.rect(-M/2,B-v/2,M/2,B+v/2,`fill="#f7f1e4" stroke="${gt.wall}" stroke-width="4"`),y.text(0,B,n("\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF \u09B0\u09C1\u09AE","Community room"),17,f),y.text(0,B,`${ke(M)} x ${ke(v)}`,13,`${x} fill="${gt.dim}"`,0,20)}O==="plain"&&y.text(0,N+lt/2,n("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof"),18,f),y.dim(-d,-h,d,-h,-14),y.dim(-d,-h,-d,h,-14),G("roof","A-6",n("\u099B\u09BE\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE","Roof plan"),y,[[n("\u099B\u09BE\u09A6\u09C7\u09B0 \u0986\u09AF\u09BC\u09A4\u09A8","Roof area"),P(rt)],[n("\u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0","Use"),n(es.roof[O],{garden:"Garden",plain:"Open roof",hall:"Community room",pool:"Pool"}[O])],n("\u09B8\u09CB\u09B2\u09BE\u09B0 \u09AA\u09CD\u09AF\u09BE\u09A8\u09C7\u09B2 \u0993 \u09AC\u09C3\u09B7\u09CD\u099F\u09BF\u09B0 \u09AA\u09BE\u09A8\u09BF\u09B0 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE \u09B0\u09BE\u0996\u09A4\u09C7 \u09B9\u09AC\u09C7\u0964","Leave room for solar panels and rainwater pipes.")],{north:1})}let ft=$e(i,i.floors+1),tt=ft+4,[,xt,Et]=es.col[s.col]||es.col.white,Lt=(y,O)=>{let Q=[[0,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],...Array.from({length:i.floors},(X,N)=>[$e(i,N+1),_(N+2)+n(" \u09A4\u09B2\u09BE","")]),[ft,n("\u099B\u09BE\u09A6","Roof")]];for(let[X,N]of Q)y.raw(`<path d="M${y.x(O)} ${y.y(-X)}h-34" stroke="${gt.dim}" stroke-width=".8"/><path d="M${y.x(O)-34} ${y.y(-X)}l-5 -8h10z" fill="${gt.dim}"/>`),y.text(O,-X,(e&&N.match(/^\d+$/)?"L"+N:N)+"  +"+ke(X),12,`text-anchor="end" fill="${gt.dim}"`,-44,1)},At=(y,O,Q)=>{y.rect(O-Q/2,-ft-2.7,O+Q/2,-ft,`fill="${xt}" stroke="${gt.ink}"`);for(let X of[-1,1])y.rect(O+X*Q*.25-.7,-ft-4.1,O+X*Q*.25+.7,-ft-2.7,`fill="#5c6663" stroke="${gt.ink}"`)},Yt=(y,O)=>y.raw(`<circle cx="${y.x(O)}" cy="${y.y(-1.58)}" r="${ce(.12*y.k)}" fill="${gt.thin}"/><path d="M${y.x(O)} ${y.y(-1.42)}V${y.y(-.75)}L${y.x(O-.16)} ${y.y(0)}M${y.x(O)} ${y.y(-.75)}L${y.x(O+.16)} ${y.y(0)}M${y.x(O-.25)} ${y.y(-1.05)}L${y.x(O)} ${y.y(-1.32)}L${y.x(O+.25)} ${y.y(-1.05)}" stroke="${gt.thin}" stroke-width="1.6" fill="none"/>`),fe=(y,O,Q,X,N)=>{y.rect(O,-Q-N,O+X,-Q,`fill="#bcd6df" stroke="${gt.ink}" stroke-width=".9"`);let _t=Math.max(1,Math.round(X/.95));for(let st=1;st<_t;st++)y.line(O+X*st/_t,-Q-N,O+X*st/_t,-Q,`stroke="${gt.ink}" stroke-width=".7"`)};{let y=new qn().fit(-d-3.4,-tt-1,d+2.4,1.2);y.rect(-d-2,0,d+2.2,.25,`fill="${gt.thin}"`),y.rect(-d,-ft,d,-i.gh,`fill="${xt}" stroke="${gt.ink}" stroke-width="1.6"`);let O=gs(i).front;for(let Q=1;Q<=i.floors;Q++){let X=$e(i,Q);for(let N of i.F.filter(_t=>!_t.back)){for(let _t of O)fe(y,N.x+_t.a,X+_t.lo,_t.b-_t.a,_t.hi-_t.lo);for(let _t of o)if(y.rect(N.x+_t.x+.25,-X-1.02,N.x+_t.x+_t.w-.25,-X-.04,s.rail==="wall"?`fill="${xt}" stroke="${gt.ink}"`:`fill="#dfeef2" fill-opacity=".75" stroke="${gt.ink}" stroke-width=".8"`),s.rail==="steel")for(let st=.4;st<_t.w-.3;st+=.2)y.line(N.x+_t.x+st,-X-1,N.x+_t.x+st,-X-.04)}y.rect(-d-.1,-X-.02,d+.1,-X+.2,`fill="#f3efe6" stroke="${gt.ink}" stroke-width=".8"`)}for(let Q of l.P.filter(X=>X.z>h-.5))y.rect(Q.x-.18,-i.gh,Q.x+.18,0,`fill="#c9ceca" stroke="${gt.ink}"`);if(T){let Q=er(i),X=(i.W-2.6)/Q,N=-d;for(let _t=0;_t<Q;_t++)_t===Math.floor(Q/2)&&(N+=2.6),y.rect(N+.15,-2.75,N+X-.15,0,`fill="#fdf0d6" stroke="${gt.ink}"`),y.rect(N+.1,-3.3,N+X-.1,-2.75,`fill="${gt.green}" stroke="${gt.ink}"`),N+=X}else y.rect(-1.6,-2.6,1.6,0,`fill="#eadfd2" stroke="${gt.ink}"`);y.rect(-d,-ft-1,d,-ft,`fill="${xt}" stroke="${gt.ink}" stroke-width="1.4"`),At(y,0,Math.min(6.4,i.W*.55)),y.text(0,-i.gh-.1,r,Math.min(17,5.5*y.k/r.length*1.6),`${f} fill="${gt.green}" paint-order="stroke" stroke="#fff" stroke-width="4"`,0,6),Yt(y,d+1.2),Yt(y,-d-.9),Lt(y,-d-.3),y.dim(-d,.25,d,.25,14),y.dim(d,-ft,d,0,30,14),G("front","A-7",n("\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Front elevation"),y,[[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),ke(ft)],[n("\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE","Each floor"),ke(i.fh)],[n("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),ke(i.gh)],[n("\u09B0\u0982","Colour"),n(es.col[s.col||"white"][0],{white:"White",brick:"Brick red",wood:"Wood brown",grey:"Grey",green:"Green"}[s.col||"white"]||"")],n("\u09AE\u09BE\u09AA \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09B8\u09AE\u09BE\u09A8 \u0989\u099A\u09CD\u099A\u09A4\u09BE \u09A5\u09C7\u0995\u09C7 \u09A7\u09B0\u09BE\u0964","Heights are measured from road level.")])}let Vt=[];for(let y of i.F.filter(O=>O.L))for(let O of gs(i).L)Vt.push([y.back?y.z+O.a:y.z-O.b,O.b-O.a,O.lo,O.hi-O.lo]);{let y=new qn().fit(-h-4,-tt-1,h+3,1.2);y.rect(-h-2.4,0,h+2.4,.25,`fill="${gt.thin}"`),y.rect(-h,-ft,h,-i.gh,`fill="${xt}" stroke="${gt.ink}" stroke-width="1.6"`),y.rect(i.cz-i.st/2,-ft,i.cz+i.st/2,-i.gh,`fill="${s.col&&s.col!=="white"?Et:"#8d9390"}" stroke="${gt.ink}"`);for(let O=1;O<=i.floors;O++){let Q=$e(i,O);for(let[X,N,_t,st]of Vt)fe(y,X,Q+_t,N,st);fe(y,i.cz-.6,Q+.5,1.2,1.9),y.rect(h,-Q-1.02,h+1.25,-Q+.16,`fill="#dfeef2" stroke="${gt.ink}" stroke-width=".8"`),i.r===2&&y.rect(-h-1.25,-Q-1.02,-h,-Q+.16,`fill="#dfeef2" stroke="${gt.ink}" stroke-width=".8"`),y.rect(-h-.1,-Q-.02,h+.1,-Q+.2,`fill="#f3efe6" stroke="${gt.ink}" stroke-width=".8"`)}for(let O of[...new Set(l.P.filter(Q=>Q.x<-d+.5).map(Q=>Q.z))])y.rect(O-.18,-i.gh,O+.18,0,`fill="#c9ceca" stroke="${gt.ink}"`);y.rect(-h,-ft-1,h,-ft,`fill="${xt}" stroke="${gt.ink}" stroke-width="1.4"`),At(y,i.cz,i.st),Yt(y,h+1.8),Lt(y,-h-1.5),y.dim(-h,.25,h,.25,14),y.text(h,0,n("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995","Road side"),13,f,30,36),G("side","A-8",n("\u09AA\u09BE\u09B6\u09C7\u09B0 \u09A6\u09C3\u09B6\u09CD\u09AF","Side elevation"),y,[[n("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09B2\u09AE\u09CD\u09AC\u09BE","Building depth"),ke(i.D)],[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),ke(ft)],n("\u0997\u09BE\u09A2\u09BC \u0985\u0982\u09B6\u09C7 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF \u0993 \u09B2\u09BF\u09AB\u099F\u0964","The darker strip holds the stairs and lift.")])}{let y=s.base==="1"?3.3:1.1,O=new qn().fit(-h-4,-tt-.6,h+5.6,9.5);O.rect(-h-3,0,h+5.4,9.2,'fill="#efe4d2"'),O.rect(-h-3,4.5,h+5.4,9.2,'fill="#e6d3b3"'),O.text(h+3.2,2.4,n("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay"),13,x),O.text(h+3.2,7,n("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF","Dense sand"),13,x),O.line(-h-3,0,h+5.4,0,`stroke="${gt.ink}" stroke-width="2"`);let Q=[...new Set(l.P.filter(X=>X.x<-d+.5).map(X=>X.z))];for(let X of Q){O.rect(X-.85,y,X+.85,y+.7,`fill="#a3a9a5" stroke="${gt.ink}"`);for(let N of[-.42,.42])O.rect(X+N-.25,y+.7,X+N+.25,9,`fill="#c4c9c6" stroke="${gt.ink}" stroke-width=".8"`);O.rect(X-.18,0,X+.18,y,`fill="#a3a9a5" stroke="${gt.ink}"`),O.rect(X-.15,-ft,X+.15,0,`fill="#d8dcd9" stroke="${gt.thin}" stroke-width=".7"`)}O.rect(-h,.1,h,.55,`fill="#a3a9a5" stroke="${gt.ink}"`),s.base==="1"&&O.rect(-h,.55,h,y,`fill="#fff" stroke="${gt.wall}" stroke-width="4"`);for(let X=1;X<=i.floors+1;X++){let N=$e(i,X);if(O.rect(-h,-N,h,-N+.16,`fill="${gt.wall}"`),X<=i.floors){O.rect(h,-N,h+1.25,-N+.16,`fill="${gt.wall}"`),O.line(h+1.22,-N-1,h+1.22,-N,`stroke="${gt.ink}" stroke-width="1.6"`),i.r===2&&(O.rect(-h-1.25,-N,-h,-N+.16,`fill="${gt.wall}"`),O.line(-h-1.22,-N-1,-h-1.22,-N,`stroke="${gt.ink}" stroke-width="1.6"`));for(let _t of i.F.filter((st,lt,M)=>M.findIndex(v=>v.back===st.back)===lt))for(let st of[0,...new Set(i.rooms.filter(lt=>lt.x<.1).map(lt=>lt.y+lt.h))]){let lt=_t.back?_t.z+st:_t.z-st;O.rect(lt-.07,-N-i.fh+.16,lt+.07,-N,`fill="#fff" stroke="${gt.ink}" stroke-width=".8"`)}}}for(let X=0;X<=i.floors;X++){let N=$e(i,X),_t=X?i.fh:i.gh,st=i.cz-i.st*.42,lt=i.st*.84,M=`M${O.x(st)} ${O.y(-N)}`;for(let v=1;v<=8;v++)M+=`V${O.y(-N-_t/2*v/8)}H${O.x(st+lt*v/8)}`;for(let v=1;v<=8;v++)M+=`V${O.y(-N-_t/2-_t/2*v/8)}H${O.x(st+lt-lt*v/8)}`;O.raw(`<path d="${M}" fill="none" stroke="${gt.ink}" stroke-width="1"/>`)}O.rect(-h,-ft-1,-h+.16,-ft,`fill="${gt.wall}"`),O.rect(h-.16,-ft-1,h,-ft,`fill="${gt.wall}"`),O.rect(i.cz-i.st/2,-ft-2.7,i.cz+i.st/2,-ft,`fill="none" stroke="${gt.wall}" stroke-width="3"`),Lt(O,-h-1.5),Yt(O,h-1.4),O.dim(h,-ft,h,0,1.25*O.k+22),G("section","A-9",n("\u0995\u09BE\u099F\u09BE \u09A6\u09C3\u09B6\u09CD\u09AF","Section"),O,[[n("\u09A4\u09B2\u09BE\u09B0 \u0989\u099A\u09CD\u099A\u09A4\u09BE","Floor height"),ke(i.fh)],[n("\u09AE\u09CB\u099F \u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),ke(ft)],s.base==="1"&&[n("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),n("\u0986\u099B\u09C7","Yes")],n("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09A0\u09BF\u0995 \u09B9\u09AC\u09C7\u0964","Pile depth is set after the soil test.")])}let Zt=y=>{l.X.filter((O,Q,X)=>!Q||O-X[Q-1]>.7).forEach((O,Q)=>{y.line(O,-h-.8,O,h+.8,`stroke="${gt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),y.raw(`<circle cx="${y.x(O)}" cy="${y.y(-h-.8)-15}" r="14" fill="#fff" stroke="${gt.grid}"/>`),y.text(O,-h-.8,String(Q+1),14,f,0,-10)}),l.Z.filter((O,Q,X)=>!Q||O-X[Q-1]>.7).forEach((O,Q,X)=>{y.line(-d-.8,O,d+.8,O,`stroke="${gt.grid}" stroke-width=".7" stroke-dasharray="14 4 3 4"`),y.raw(`<circle cx="${y.x(-d-.8)-15}" cy="${y.y(O)}" r="14" fill="#fff" stroke="${gt.grid}"/>`),y.text(-d-.8,O,String.fromCharCode(65+Q),14,f,-15,5),Q&&y.dim(d+.8,X[Q-1],d+.8,O,18,12)})},me=()=>new qn().fit(-d-2,-h-2,d+2.2,h+1.2),ie=(y,O,Q)=>{for(let[X,N]of[["x","z"],["z","x"]])for(let _t of l[X==="x"?"X":"Z"]){let st=l.P.filter(lt=>lt[X]===_t).map(lt=>lt[N]).sort((lt,M)=>lt-M);for(let lt=1;lt<st.length;lt++)st[lt]-st[lt-1]<9.5&&(X==="x"?y.rect(_t-O/2,st[lt-1],_t+O/2,st[lt],Q):y.rect(st[lt-1],_t-O/2,st[lt],_t+O/2,Q))}};{let y=me();y.rect(-d,-h,d,h,`fill="#fafbfa" stroke="${gt.thin}"`);for(let O of i.F)g(y,O,{light:1});ie(y,.26,`fill="#cfe0d6" fill-opacity=".85" stroke="${gt.green}" stroke-width=".8"`),U(y,.42),Zt(y),G("cols","S-1",n("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE","Columns and beams"),y,[[n("\u0995\u09B2\u09BE\u09AE","Columns"),_(l.P.length)+n("\u099F\u09BF","")],n("\u0995\u09B2\u09BE\u09AE\u0997\u09C1\u09B2\u09CB \u0998\u09B0\u09C7\u09B0 \u0995\u09CB\u09A8\u09BE\u09AF\u09BC \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0, \u0998\u09B0\u09C7\u09B0 \u09AE\u09BE\u099D\u0996\u09BE\u09A8\u09C7 \u0995\u09CB\u09A8\u09CB\u099F\u09BF \u09A8\u09C7\u0987\u0964","Columns sit inside wall corners, none stands in the middle of a room."),n("\u0995\u09B2\u09BE\u09AE \u0993 \u09AC\u09BF\u09AE\u09C7\u09B0 \u09AE\u09BE\u09AA \u098F\u09AC\u0982 \u09B0\u09A1\u09C7\u09B0 \u09B9\u09BF\u09B8\u09BE\u09AC \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8, \u098F\u0996\u09BE\u09A8\u09C7 \u09B6\u09C1\u09A7\u09C1 \u0985\u09AC\u09B8\u09CD\u09A5\u09BE\u09A8\u0964","Only positions are shown. The engineer sets column, beam and steel sizes.")])}{let y=me();y.rect(-d,-h,d,h,`fill="#f7f1e6" stroke="${gt.thin}"`),ie(y,.3,`fill="#d9dedb" stroke="${gt.ink}" stroke-width=".8"`);for(let O of l.P){y.rect(O.x-.85,O.z-.55,O.x+.85,O.z+.55,`fill="#eef1ef" stroke="${gt.ink}" stroke-width="1.4"`);for(let Q of[-.42,.42])y.circ(O.x+Q,O.z,ce(.27*y.k),`fill="#fff" stroke="${gt.ink}" stroke-dasharray="4 2"`)}U(y,.36),Zt(y),G("found","S-2",n("\u09AD\u09BF\u09A4 \u0993 \u09AA\u09BE\u0987\u09B2","Foundation and piles"),y,[[n("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps"),_(l.P.length)+n("\u099F\u09BF","")],[n("\u09AA\u09BE\u0987\u09B2","Piles"),_(l.P.length*2)+n("\u099F\u09BF (\u09A7\u09BE\u09B0\u09A3\u09BE)"," (idea)")],n("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u09B8\u0982\u0996\u09CD\u09AF\u09BE, \u09AC\u09CD\u09AF\u09BE\u09B8 \u0993 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets pile number, diameter and depth after the soil test.")])}let Ie=(y,O)=>O.map(([Q,X],N)=>{let _t=500+N*30;return`<g transform="translate(975 ${_t-5})">${Q}</g><text x="998" y="${_t}" font-size="13.5">${X}</text>`}).join(""),ve='<circle r="7" fill="#fff" stroke="#b26a00" stroke-width="1.5"/><path d="M-5 -5L5 5M5 -5L-5 5" stroke="#b26a00"/>',ze='<circle r="3" fill="#2b5878"/><path d="M0 0L12 -5M0 0L-2 13M0 0L-10 -8" stroke="#2b5878" stroke-width="2.4" stroke-linecap="round"/>',ae='<path d="M-7 0A7 7 0 0 1 7 0Z" fill="#fff" stroke="#8a1f1f" stroke-width="1.5"/><path d="M0 -7V-11" stroke="#8a1f1f" stroke-width="1.5"/>',Ge='<circle r="4.5" fill="#005f2e"/><path d="M3 -3L10 -10" stroke="#005f2e" stroke-width="1.8"/>',Ae='<rect x="-11" y="-5" width="22" height="10" fill="#dceaf2" stroke="#2b5878"/>',Le='<rect x="-7" y="-7" width="14" height="14" fill="#fff" stroke="#5d6b64"/><path d="M-5 0H5M0 -5V5" stroke="#5d6b64"/>',be=(y,O,Q,X,N=0,_t=0)=>y.raw(`<g transform="translate(${ce(y.x(O)+N)} ${ce(y.y(Q)+_t)})">${X}</g>`);{let{p:y,doors:O}=vt({light:1}),Q={l:0,f:0,s:0,a:0};for(let N of i.rooms){let _t=N.x+N.w/2,st=-(N.y+N.h/2);if(/bed|master|living|dining/.test(N.t)){be(y,_t,st,ze),Q.f++;for(let M of[-.28,.28])be(y,_t+N.w*M,st,ve),Q.l++;for(let M of[.12,.88])be(y,N.x+N.w*M,-(N.y+(N.r===0?.32:N.h-.32)),ae),Q.s++;/bed|master/.test(N.t)&&(be(y,N.x+N.w-.75,-(N.y+(N.r?N.h-.45:.5)),Ae,0,N.r?14:-8),Q.a++),y.text(_t,st,w(N),13,`${p}`,0,N.h*y.k*.28)}else if(be(y,_t,st,ve),Q.l++,/bath|kitchen/.test(N.t)&&be(y,N.x+.3,-(N.y+N.h-.3),Le),N.t==="kitchen")for(let M of[.4,.8])be(y,N.x+N.w*M,-(N.y+N.h-.7),ae),Q.s++}for(let N of O)if(N.k!=="open"){let _t=N.r,st=N.ax==="u"?Math.sign(_t.y+_t.h/2-N.at):Math.sign(_t.x+_t.w/2-N.at);N.ax==="u"?be(y,N.b+.22,-(N.at+st*.22),Ge):be(y,N.at+st*.22,-(N.b+.22),Ge)}let X=i.rooms.find(N=>N.t==="foyer");X&&be(y,X.x+X.w-.2,-(X.y+X.h*.5),'<rect x="-7" y="-11" width="14" height="22" fill="#8a1f1f"/>'),y.raw(Ie(y,[[ve,n("\u09AC\u09BE\u09A4\u09BF","Light")],[ze,n("\u09AA\u09BE\u0996\u09BE","Fan")],[ae,n("\u09B8\u0995\u09C7\u099F","Socket")],[Ge,n("\u09B8\u09C1\u0987\u099A","Switch")],[Ae,n("\u098F\u09B8\u09BF","AC")],[Le,n("\u098F\u0997\u099C\u09B8\u09CD\u099F \u09AA\u09BE\u0996\u09BE","Exhaust fan")],['<rect x="-6" y="-9" width="12" height="18" fill="#8a1f1f"/>',n("\u09A1\u09BF\u09AC\u09BF \u09AC\u0995\u09CD\u09B8","Board")]])),G("elec","E-1",n("\u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09A4\u09C7\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","Electrical points"),y,[[n("\u09AC\u09BE\u09A4\u09BF","Lights"),_(Q.l)],[n("\u09AA\u09BE\u0996\u09BE","Fans"),_(Q.f)],[n("\u09B8\u0995\u09C7\u099F","Sockets"),_(Q.s)],[n("\u098F\u09B8\u09BF\u09B0 \u09AA\u09AF\u09BC\u09C7\u09A8\u09CD\u099F","AC points"),_(Q.a)],n("\u09B2\u09CB\u09A1 \u0993 \u09A4\u09BE\u09B0\u09C7\u09B0 \u09AE\u09BE\u09AA \u09AC\u09BF\u09A6\u09CD\u09AF\u09C1\u09CE \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","An electrical engineer sets loads and cables.")])}{let{p:y}=vt({light:1}),O=i.rooms.filter(st=>/bath|kitchen/.test(st.t)),Q='stroke="#1f78a4" stroke-width="2.6" fill="none"',X='stroke="#7a4a21" stroke-width="3" fill="none" stroke-dasharray="9 5"';for(let st of O)nl((lt,M,v,B,et,q)=>{q<1.2&&B>.06&&et>.06&&lt!=="tile"&&y.rect(M-B/2,-v-et/2,M+B/2,-v+et/2,`fill="${cd(lt)}" stroke="${gt.thin}" stroke-width=".8"`)},st);let N=i.fw*.5,_t=-i.fd;y.rect(N-.35,_t-.3,N+.35,_t+.12,`fill="#cfe4ef" stroke="${gt.ink}"`),y.text(N,_t,n("\u0989\u09AA\u09B0\u09C7-\u09A8\u09BF\u099A\u09C7 \u09AA\u09BE\u0987\u09AA","Riser"),12,f,0,-14);for(let st of O){let lt=st.x+st.w/2,M=-(st.y+st.h-.22);y.raw(`<path d="M${y.x(N)} ${y.y(_t+.2)}H${y.x(lt)}V${y.y(M)}" ${Q}/>`),y.raw(`<path d="M${y.x(lt)+7} ${y.y(M)+6}V${y.y(_t+.34)}H${y.x(N)}" ${X}/>`),y.circ(lt,M,4.5,'fill="#1f78a4"'),y.text(lt,-(st.y+.3),w(st),13,`${f} paint-order="stroke" stroke="#fff" stroke-width="4"`,0,-2)}y.raw(Ie(y,[['<path d="M-10 0H12" stroke="#1f78a4" stroke-width="3"/>',n("\u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Water supply")],['<path d="M-10 0H12" stroke="#7a4a21" stroke-width="3" stroke-dasharray="7 4"/>',n("\u09AE\u09AF\u09BC\u09B2\u09BE \u09AA\u09BE\u09A8\u09BF\u09B0 \u09B2\u09BE\u0987\u09A8","Waste line")],['<circle r="4.5" fill="#1f78a4"/>',n("\u09B8\u0982\u09AF\u09CB\u0997","Connection")]])),G("water","P-1",n("\u09AA\u09BE\u09A8\u09BF \u0993 \u09AA\u09AF\u09BC\u09CB\u09A8\u09BF\u09B7\u09CD\u0995\u09BE\u09B6\u09A8","Water and drainage"),y,[[n("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),_(O.length-1)+n("\u099F\u09BF","")],n("\u09B2\u09BE\u0987\u09A8\u09C7\u09B0 \u09AA\u09A5 \u09A7\u09BE\u09B0\u09A3\u09BE \u09AE\u09BE\u09A4\u09CD\u09B0\u0964 \u09AA\u09BE\u0987\u09AA\u09C7\u09B0 \u09AE\u09BE\u09AA, \u09A2\u09BE\u09B2 \u0993 \u09B8\u09C7\u09AA\u099F\u09BF\u0995 \u099F\u09CD\u09AF\u09BE\u0982\u0995 \u09AA\u09CD\u09B2\u09BE\u09AE\u09CD\u09AC\u09BF\u0982 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A6\u09C7\u09AC\u09C7\u09A8\u0964","Routes are only an idea. A plumbing engineer sets pipe sizes, slopes and the septic tank.")])}{let y=new qn().fit(0,0,100,100),O=ts(i,Z).doors,Q=gs(i),X=[...Q.front,...Z.L?Q.L:[],...Z.R?Q.R:[]],N=(M,v,B,et,q,ct)=>{let ht=`<text x="${M}" y="${v}" font-size="18" font-weight="600">${et}</text>`;v+=14;let nt=B/q.length,at=(mt,Ut,D)=>mt.map((ot,dt)=>`<text x="${ce(dt?M+nt*dt+nt-8:M+8)}" y="${Ut}" font-size="14.5" ${dt?'text-anchor="end"':""} ${D?'font-weight="600"':""}>${Oi(ot)}</text>`).join("");ht+=`<rect x="${M}" y="${v}" width="${B}" height="28" fill="#e3ece6"/>`+at(q,v+19,1),ct.forEach((mt,Ut)=>{let D=v+28+Ut*27;ht+=`<path d="M${M} ${D+27}h${B}" stroke="#d5ddd8"/>`+at(mt,D+18)}),y.raw(ht)},_t=(M,v)=>Object.values(M.reduce((B,et)=>{let q=v(et);return(B[q.join()]||=[...q,0])[q.length]++,B},{})),st=n("\u099F\u09BF","");N(50,60,420,n("\u098F\u0995\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u0998\u09B0","Rooms in one flat"),[n("\u0998\u09B0","Room"),n("\u09AE\u09BE\u09AA","Size"),n("\u0986\u09AF\u09BC\u09A4\u09A8","Area")],i.rooms.map(M=>[w(M),`${ke(M.w-.13)} x ${ke(M.h-.13)}`,P(F(M))])),N(500,60,410,n("\u09A6\u09B0\u099C\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Doors in one flat"),[n("\u09A7\u09B0\u09A8","Type"),n("\u09AE\u09BE\u09AA","Size"),n("\u0995\u09AF\u09BC\u099F\u09BF","Count")],_t(O.filter(M=>M.k!=="open"),M=>[M.k==="main"?n("\u09AE\u09C2\u09B2 \u09A6\u09B0\u099C\u09BE","Main door"):M.r.t==="bath"?n("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathroom"):n("\u0998\u09B0","Room"),`${ke(M.b-M.a)} x 7'-0"`]).map(M=>[M[0],M[1],_(M[2])+st])),N(500,250,410,n("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE, \u098F\u0995 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7","Windows in one flat"),[n("\u09A7\u09B0\u09A8","Type"),n("\u09AE\u09BE\u09AA","Size"),n("\u0995\u09AF\u09BC\u099F\u09BF","Count")],_t(X,M=>[M.bal?n("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE\u09B0 \u09A6\u09B0\u099C\u09BE","Balcony door"):n("\u099C\u09BE\u09A8\u09BE\u09B2\u09BE","Window"),`${ke(M.b-M.a)} x ${ke(M.hi-M.lo)}`]).slice(0,8).map(M=>[M[0],M[1],_(M[2])+st]));let lt=rt*(i.floors+1);N(500,545,410,n("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Whole building"),[n("\u09AC\u09BF\u09B7\u09AF\u09BC","Item"),n("\u09AA\u09B0\u09BF\u09AE\u09BE\u09A3","Amount")],[[n("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Total flats"),_(i.floors*i.units)+st],[n("\u098F\u0995 \u09A4\u09B2\u09BE\u09B0 \u099B\u09BE\u09A6","One floor slab"),P(rt)],[n("\u09B8\u09AC \u09A4\u09B2\u09BE \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7","All floors"),P(lt)],[n("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4","Floor to land ratio"),_((lt/(i.w*i.l)).toFixed(2))],[n("\u099C\u09AE\u09BF\u09B0 \u0989\u09AA\u09B0 \u09AD\u09AC\u09A8","Land covered"),_(i.cover)+"%"]]),G("list","A-10",n("\u09AE\u09BE\u09AA \u0993 \u09B8\u0982\u0996\u09CD\u09AF\u09BE\u09B0 \u09A4\u09BE\u09B2\u09BF\u0995\u09BE","Schedules"),y,[n("\u09AE\u09C7\u099D\u09C7 \u0993 \u099C\u09AE\u09BF\u09B0 \u0985\u09A8\u09C1\u09AA\u09BE\u09A4 (FAR) \u098F\u09AC\u0982 \u099C\u09AE\u09BF \u09A2\u09BE\u0995\u09BE\u09B0 \u09B9\u09BE\u09B0 \u09B0\u09BE\u099C\u0989\u0995\u09C7\u09B0 \u09B8\u09C0\u09AE\u09BE\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u0986\u099B\u09C7 \u0995\u09BF \u09A8\u09BE, \u09B8\u09CD\u09A5\u09AA\u09A4\u09BF \u09AE\u09BF\u09B2\u09BF\u09AF\u09BC\u09C7 \u09A6\u09C7\u0996\u09AC\u09C7\u09A8\u0964","The architect must check the floor area ratio and land coverage against RAJUK limits.")],{noBar:1})}let He=["site","ground","floor","flat","furn","front","side","section","roof","cols","found","elec","water","list"];return k.sort((y,O)=>He.indexOf(y.id)-He.indexOf(O.id))}function ud(s,t,e){let n="http://www.w3.org/2000/svg",i=(l,u)=>{let c=document.createElementNS(n,l);for(let d in u)c.setAttribute(d,u[d]);return c},r=i("svg",{viewBox:`-.35 ${t.back?-1.5:-.35} ${s.fw+.7} ${s.fd+1.85}`}),a=i("g",t.back?{}:{transform:`translate(0 ${s.fd}) scale(1 -1)`});r.append(a),s.rooms.forEach((l,u)=>{let c=i("rect",{x:l.x,y:l.y,width:l.w,height:l.h,fill:"#f4f7f5",class:"r"});c.addEventListener("click",()=>e(u)),a.append(c)}),Mi(s).forEach((l,u)=>{let c=i("rect",{x:l.x+.25,y:-1.25,width:l.w-.5,height:1.25,fill:"#cfe3d6",class:"r"});c.addEventListener("click",()=>e("b"+u)),a.append(c)});for(let l of ts(s,t).lines){let u=l.a,c=(d,h,f)=>h-d>.02&&a.append(i("path",{d:l.ax==="u"?`M${d} ${l.at}H${h}`:`M${l.at} ${d}V${h}`,stroke:f?"#7fb3c8":"#22302a","stroke-width":l.out?.22:.15}));for(let d of[...l.holes].sort((h,f)=>h.a-f.a))c(u,d.a),d.k==="win"&&c(d.a,d.b,1),u=d.b;c(u,l.b)}let o=i("g",{});return o.append(i("path",{d:"M0 0L-1.1 -2.1A2.4 2.4 0 0 1 1.1 -2.1Z",fill:"#e79f38","fill-opacity":.45}),i("circle",{r:.36,fill:"#c2410c",stroke:"#fff","stroke-width":.12})),r.append(o),{svg:r,set:(l,u,c)=>o.setAttribute("transform",`translate(${l.toFixed(2)} ${(t.back?u:s.fd-u).toFixed(2)}) rotate(${c.toFixed(1)})`)}}var hd,cx=async s=>{let t=new Uint8Array(await(await fetch(s)).arrayBuffer()),e="";for(let n=0;n<t.length;n+=8192)e+=String.fromCharCode(...t.subarray(n,n+8192));return btoa(e)};async function il(s,t=2380){hd||=cx("/f/anek.woff2").then(o=>`<style>@font-face{font-family:Anek;src:url(data:font/woff2;base64,${o});font-weight:100 800}</style>`).catch(()=>"");let e=s.replace("viewBox",`width="${t}" height="${Math.round(t*Dn/Si)}" viewBox`).replace(/(<svg[^>]*>)/,"$1"+await hd),n=URL.createObjectURL(new Blob([e],{type:"image/svg+xml"})),i=new Image;i.src=n,await i.decode(),await new Promise(o=>setTimeout(o,120));let r=document.createElement("canvas");r.width=t,r.height=Math.round(t*Dn/Si);let a=r.getContext("2d");return a.fillStyle="#fff",a.fillRect(0,0,r.width,r.height),a.drawImage(i,0,0),URL.revokeObjectURL(n),r}async function Uc(s){let t=new TextEncoder,e=[],n=[],i=0,r=c=>{let d=typeof c=="string"?t.encode(c):c;e.push(d),i+=d.length},a=(c,d)=>{n[c]=i,r(`${c} 0 obj
${d}
endobj
`)};r(`%PDF-1.4
`);let o=s.map((c,d)=>3+d*3);a(1,"<</Type/Catalog/Pages 2 0 R>>"),a(2,`<</Type/Pages/Count ${s.length}/Kids[${o.map(c=>c+" 0 R").join(" ")}]>>`);for(let c=0;c<s.length;c++){let d=await il(s[c].svg,2e3),h=new Uint8Array(await(await new Promise(_=>d.toBlob(_,"image/jpeg",.9))).arrayBuffer()),f=o[c],x="q 1190.55 0 0 841.89 0 0 cm /I Do Q";a(f,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 1190.55 841.89]/Resources<</XObject<</I ${f+1} 0 R>>>>/Contents ${f+2} 0 R>>`),n[f+1]=i,r(`${f+1} 0 obj
<</Type/XObject/Subtype/Image/Width ${d.width}/Height ${d.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${h.length}>>
stream
`),r(h),r(`
endstream
endobj
`),a(f+2,`<</Length ${x.length}>>
stream
${x}
endstream`)}let l=i,u=3+s.length*3;return r(`xref
0 ${u}
0000000000 65535 f 
`+Array.from({length:u-1},(c,d)=>String(n[d+1]).padStart(10,"0")+` 00000 n 
`).join("")+`trailer<</Size ${u}/Root 1 0 R>>
startxref
${l}
%%EOF`),new Blob(e,{type:"application/pdf"})}var Fc=`.t3w{--k:#0f2530;position:relative;display:grid;grid-template-columns:minmax(330px,400px) minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;height:min(86svh,860px);min-height:560px;background:#0f2530;color:#fff;font:400 18px/1.5 Anek,sans-serif;text-align:left;overflow:hidden}
.t3w *{box-sizing:border-box}
.t3v{grid-area:1/2;position:relative;min-width:0;min-height:0;overflow:hidden;background:#cfdde2}.t3v canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab}.t3v canvas:active{cursor:grabbing}.full .t3v canvas{touch-action:none}
.t3l span{position:absolute;left:0;top:0;padding:3px 9px 1px;border-radius:3px;background:#0f2530e6;color:#fff;font-size:16px;line-height:1.4;white-space:nowrap;pointer-events:none;transition:opacity .2s;will-change:transform}.t3l .b{background:#fff;color:#10231a;font-weight:600}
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
`;function dd(s,t=.5){let n=300/Math.max(s.naturalWidth||s.width,s.naturalHeight||s.height),i=Math.round((s.naturalWidth||s.width)*n),r=Math.round((s.naturalHeight||s.height)*n),a=document.createElement("canvas");a.width=i,a.height=r;let o=a.getContext("2d",{willReadFrequently:!0});o.fillStyle="#fff",o.fillRect(0,0,i,r),o.imageSmoothingQuality="high",o.drawImage(s,0,0,i,r);let l=o.getImageData(0,0,i,r).data,u=new Uint8Array(i*r),c=new Float64Array(256);for(let P=0;P<u.length;P++)u[P]=l[P*4]*.3+l[P*4+1]*.59+l[P*4+2]*.11,c[u[P]]++;let d=0;for(let P=0;P<256;P++)d+=P*c[P];let h=0,f=0,x=-1,_=128;for(let P=0;P<256;P++){if(f+=c[P],!f)continue;let F=u.length-f;if(!F)break;h+=P*c[P];let V=f*F*(h/f-(d-h)/F)**2;V>x&&(x=V,_=P)}_=Math.min(215,_*(.62+t*.8));let p=new Uint8Array(i*r);for(let P=0;P<p.length;P++)p[P]=u[P]<_?1:0;let m=Math.round(9+(1-t)*10),b=new Uint8Array(i*r),T=(P,F)=>P>=0&&F>=0&&P<i&&F<r&&p[F*i+P];for(let P=0;P<r;P++)for(let F=0;F<i;){if(!p[P*i+F]){F++;continue}let V=F;for(;V<i&&p[P*i+V];)V++;if(V-F>=m)for(let J=F;J<V;J++)(T(J,P-1)||T(J,P+1))&&(b[P*i+J]=1);F=V}for(let P=0;P<i;P++)for(let F=0;F<r;){if(!p[F*i+P]){F++;continue}let V=F;for(;V<r&&p[V*i+P];)V++;if(V-F>=m)for(let J=F;J<V;J++)(T(P-1,J)||T(P+1,J))&&(b[J*i+P]=1);F=V}let S=new Int32Array(i*r),R=[];for(let P=0;P<b.length;P++)if(b[P]&&!S[P]){let F=[P],V=R.length+1;S[P]=V;let J=0,pt=i,vt=r,ft=0,tt=0;for(;F.length;){let xt=F.pop(),Et=xt%i,Lt=(xt-Et)/i;J++,pt=Math.min(pt,Et),ft=Math.max(ft,Et),vt=Math.min(vt,Lt),tt=Math.max(tt,Lt);for(let At=-2;At<=2;At++)for(let Yt=-2;Yt<=2;Yt++){let fe=Et+Yt,Vt=Lt+At,Zt=Vt*i+fe;fe>=0&&Vt>=0&&fe<i&&Vt<r&&b[Zt]&&!S[Zt]&&(S[Zt]=V,F.push(Zt))}}R.push({n:V,c:J,a:pt,b:vt,e:ft,f:tt})}if(!R.length)return null;R.sort((P,F)=>(F.e-F.a)*(F.f-F.b)-(P.e-P.a)*(P.f-P.b));let w=R[0],g=w.a,A=w.b,U=w.e+1,I=w.f+1,z=U-g,$=I-A;if(z<50||$<50)return null;let k=new Set(R.filter(P=>P.c>=16&&P.a>=g-2&&P.e<=U+2&&P.b>=A-2&&P.f<=I+2).map(P=>P.n)),G=0;for(let P=0;P<b.length;P++)b[P]&&!k.has(S[P])?b[P]=0:G+=b[P];let Z=G/(z*$);if(Z<.015||Z>.42)return null;let rt=[];for(let P=A;P<I;P++)for(let F=g;F<U;F++){if(!b[P*i+F])continue;let V=1;for(;F+V<U&&b[P*i+F+V];)V++;let J=1;for(;P+J<I&&b[(P+J)*i+F];)J++;let pt=1,vt=1;if(V>=J)for(pt=V;P+vt<I;vt++){let ft=0;for(;ft<pt&&b[(P+vt)*i+F+ft];)ft++;if(ft<pt)break}else for(vt=J;F+pt<U;pt++){let ft=0;for(;ft<vt&&b[(P+ft)*i+F+pt];)ft++;if(ft<vt)break}for(let ft=0;ft<vt;ft++)for(let tt=0;tt<pt;tt++)b[(P+ft)*i+F+tt]=0;pt*vt>=3&&rt.push([F-g,P-A,pt,vt])}return rt.length<4?null:(rt.sort((P,F)=>F[2]*F[3]-P[2]*P[3]),{walls:`${z},${$};`+rt.slice(0,420).map(P=>P.join(",")).join(";"),crop:[g/i,A/r,z/i,$/r].map(P=>+P.toFixed(4)).join(","),n:rt.length})}var fd=new Uint8Array(4097);for(let s=0;s<=4096;s++){let t=s/4096;fd[s]=Math.round(255*(t<=.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055))}var Bi=s=>fd[s<=0?0:s>=1?4096:s*4096|0],Tn=1024,sl=class{constructor(){this.soft=!0,this.domElement=document.createElement("canvas"),this.g=this.domElement.getContext("2d"),this.b=document.createElement("canvas"),this.bg=this.b.getContext("2d"),this.shadowMap={needsUpdate:!0},this.pr=1,this.w=this.h=1,this.sz=new Float32Array(Tn*Tn),this.vp=new pe,this.sv=new pe,this.hi=0,this.tx=new WeakMap}setPixelRatio(t){this.pr=t}getPixelRatio(){return this.pr}setSize(t,e){this.w=t,this.h=e;let n=Math.min(this.pr,1.25);this.domElement.width=Math.round(t*n),this.domElement.height=Math.round(e*n)}dispose(){clearTimeout(this.hi),this.dead=1}forceContextLoss(){}render(t,e,n){clearTimeout(this.hi);let i=performance.now(),r=this.domElement.width,a=this.domElement.height,o=n?Math.min(1,Math.sqrt(11e5/(r*a))):Math.min(1,Math.sqrt((this.last>90?6e4:13e4)/(r*a)));this.draw(t,e,Math.max(8,Math.round(r*o)),Math.max(8,Math.round(a*o)),n),n||(this.last=performance.now()-i,this.hi=setTimeout(()=>this.dead||this.render(t,e,1),140)),this.g.imageSmoothingQuality="high",this.g.drawImage(this.b,0,0,r,a)}tex(t){let e=t.map,n=e?.image;if(!n||!(n.width||n.naturalWidth))return null;let i=e.version,r=this.tx.get(e);if(r&&r.v===i)return r;let a=Math.min(1024,n.naturalWidth||n.width),o=Math.round(a*(n.naturalHeight||n.height)/(n.naturalWidth||n.width)),l=document.createElement("canvas");l.width=a,l.height=o;let u=l.getContext("2d",{willReadFrequently:!0});u.drawImage(n,0,0,a,o);let c={v:i,w:a,h:o,d:u.getImageData(0,0,a,o).data,rx:e.repeat.x,ry:e.repeat.y,ox:e.offset.x,oy:e.offset.y};return this.tx.set(e,c),c}draw(t,e,n,i,r){(this.W!==n||this.H!==i)&&(this.W=this.b.width=n,this.H=this.b.height=i,this.z=new Float32Array(n*i),this.im=this.bg.createImageData(n,i),this.px=new Uint32Array(this.im.data.buffer)),t.updateMatrixWorld(),e.updateMatrixWorld(),this.vp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse);let{z:a,px:o}=this,l=t.userData,u=l.sun,c=new it().subVectors(u.position,u.target.position).normalize(),d=new Jt(l.top),h=new Jt(l.low),f=new it(0,0,-1).applyQuaternion(e.quaternion),x=Math.asin(f.y),_=Math.tan(e.fov*Math.PI/360);for(let I=0;I<i;I++){let z=Math.sin(x+Math.atan((1-2*I/i)*_)),$=Math.pow(Math.min(1,Math.max(0,z*1.27)),.6),k=4278190080|Bi(h.b+(d.b-h.b)*$)<<16|Bi(h.g+(d.g-h.g)*$)<<8|Bi(h.r+(d.r-h.r)*$);o.fill(k,I*n,I*n+n)}a.fill(0);let p=[],m=[];if(t.traverseVisible(I=>{I.isMesh&&I.material.side!==1&&(I.material.transparent?m:p).push(I)}),this.shadowMap.needsUpdate&&(r||!this.s1)){this.s1=1,this.shadowMap.needsUpdate=!1;let I=u.shadow.camera;I.position.copy(u.position),I.lookAt(u.target.position),I.updateMatrixWorld(),this.sv.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),this.sz.fill(-9);for(let z of p)z.castShadow&&this.shade(z)}let b=t.fog,T=l.hemi,S=T.color,R=T.groundColor,w=T.intensity*(l.night?.45:1)/Math.PI,g=u.intensity/Math.PI,A=l.night?.1:t.environmentIntensity*.5,U={L:c,hi:w,si:g,sk:S,gd:R,sc:u.color,env:A,top:d,low:h,F:b};for(let I of p)this.mesh(I,n,i,U,1,e);for(let I of m)this.mesh(I,n,i,U,I.material.opacity,e);this.bg.putImageData(this.im,0,0)}shade(t){let e=t.geometry.attributes.position,n=t.geometry.index.array,i=new pe().multiplyMatrices(this.sv,t.matrixWorld).elements,r=e.count,a=e.array,o=new Float32Array(r),l=new Float32Array(r),u=new Float32Array(r),c=this.sz;for(let d=0;d<r;d++){let h=a[d*3],f=a[d*3+1],x=a[d*3+2];o[d]=(i[0]*h+i[4]*f+i[8]*x+i[12]+1)*Tn/2,l[d]=(i[1]*h+i[5]*f+i[9]*x+i[13]+1)*Tn/2,u[d]=-(i[2]*h+i[6]*f+i[10]*x+i[14])}for(let d=0;d<n.length;d+=3){let h=n[d],f=n[d+1],x=n[d+2],_=o[h],p=l[h],m=o[f],b=l[f],T=o[x],S=l[x],R=(m-_)*(S-p)-(T-_)*(b-p);if(R<=0)continue;let w=Math.max(0,Math.ceil(Math.min(_,m,T)-.5)),g=Math.min(Tn-1,Math.floor(Math.max(_,m,T)-.5)),A=Math.max(0,Math.ceil(Math.min(p,b,S)-.5)),U=Math.min(Tn-1,Math.floor(Math.max(p,b,S)-.5));for(let I=A;I<=U;I++)for(let z=w;z<=g;z++){let $=z+.5,k=I+.5,G=((m-$)*(S-k)-(T-$)*(b-k))/R,Z=((T-$)*(p-k)-(_-$)*(S-k))/R,rt=1-G-Z;if(G<0||Z<0||rt<0)continue;let P=G*u[h]+Z*u[f]+rt*u[x],F=I*Tn+z;P>c[F]&&(c[F]=P)}}}mesh(t,e,n,i,r,a){let o=t.isInstancedMesh?t.count:1,l=new pe,u=new pe,c=new Jt;for(let d=0;d<o;d++)t.isInstancedMesh&&(t.getMatrixAt(d,l),u.multiplyMatrices(t.matrixWorld,l),t.getColorAt(d,c)),this.tri(t,t.isInstancedMesh?u:t.matrixWorld,t.isInstancedMesh?c:t.material.color,e,n,i,r,a)}tri(t,e,n,i,r,a,o,l){let u=t.geometry,c=u.attributes.position.array,d=u.attributes.normal.array,h=u.attributes.uv?.array,f=u.index.array,x=c.length/3,_=new pe().multiplyMatrices(this.vp,e).elements,p=e.elements,m=new pe().multiplyMatrices(this.sv,e).elements,b=t.material,T=b.isMeshBasicMaterial,S=this.tex(b),{z:R,px:w,sz:g}=this,{L:A,F:U}=a,I=b.emissive,z=b.emissiveIntensity||0,$=b.metalness||0,k=$>.6,G=this.vx?.length>=x*7?this.vx:this.vx=new Float32Array(x*7),Z=b.side===2,rt=t.receiveShadow&&!T;for(let ft=0;ft<x;ft++){let tt=c[ft*3],xt=c[ft*3+1],Et=c[ft*3+2],Lt=ft*7;G[Lt]=_[0]*tt+_[4]*xt+_[8]*Et+_[12],G[Lt+1]=_[1]*tt+_[5]*xt+_[9]*Et+_[13],G[Lt+2]=_[3]*tt+_[7]*xt+_[11]*Et+_[15],G[Lt+3]=(m[0]*tt+m[4]*xt+m[8]*Et+m[12]+1)*Tn/2,G[Lt+4]=(m[1]*tt+m[5]*xt+m[9]*Et+m[13]+1)*Tn/2,G[Lt+5]=-(m[2]*tt+m[6]*xt+m[10]*Et+m[14])}let P=[],F=l.near,V=U.color.r,J=U.color.g,pt=U.color.b,vt=1/(U.far-U.near);for(let ft=0;ft<f.length;ft+=3){let tt=[f[ft],f[ft+1],f[ft+2]],xt=G[tt[0]*7+2],Et=G[tt[1]*7+2],Lt=G[tt[2]*7+2];if(xt<F&&Et<F&&Lt<F)continue;if(xt>=F&&Et>=F&&Lt>=F){let M=tt[0]*7,v=tt[1]*7,B=tt[2]*7,et=G[M]/xt,q=G[M+1]/xt,ct=G[v]/Et,ht=G[v+1]/Et,nt=G[B]/Lt,at=G[B+1]/Lt;if(et>1&&ct>1&&nt>1||et<-1&&ct<-1&&nt<-1||q>1&&ht>1&&at>1||q<-1&&ht<-1&&at<-1||!Z&&(ct-et)*(at-q)-(nt-et)*(ht-q)<=0)continue}P.length=0;let At=M=>{let v=M*7;return[G[v],G[v+1],G[v+2],G[v+3],G[v+4],G[v+5],S?h[M*2]:0,S?h[M*2+1]:0]},Yt=tt.map(At);for(let M=0;M<3;M++){let v=Yt[M],B=Yt[(M+1)%3];if(v[2]>=F&&P.push(v),v[2]>=F!=B[2]>=F){let et=(F-v[2])/(B[2]-v[2]);P.push(v.map((q,ct)=>q+(B[ct]-q)*et))}}let fe=tt[0]*3,Vt=tt[1]*3,Zt=tt[2]*3,me=d[fe]+d[Vt]+d[Zt],ie=d[fe+1]+d[Vt+1]+d[Zt+1],Ie=d[fe+2]+d[Vt+2]+d[Zt+2],ve=p[0]*me+p[4]*ie+p[8]*Ie,ze=p[1]*me+p[5]*ie+p[9]*Ie,ae=p[2]*me+p[6]*ie+p[10]*Ie,Ge=Math.hypot(ve,ze,ae)||1;ve/=Ge,ze/=Ge,ae/=Ge;let Ae=Math.max(0,ve*A.x+ze*A.y+ae*A.z),Le=ze*.5+.5,be=n.r,He=n.g,y=n.b,O,Q,X,N=0,_t=0,st=0;if(T)O=be,Q=He,X=y;else{let M=k?.55:1,v=a.env*(.55+.45*Le),B=a.hi;O=be*M*((a.gd.r+(a.sk.r-a.gd.r)*Le)*B+v),Q=He*M*((a.gd.g+(a.sk.g-a.gd.g)*Le)*B+v),X=y*M*((a.gd.b+(a.sk.b-a.gd.b)*Le)*B+v),k&&(O+=a.low.r*be*.35,Q+=a.low.g*He*.35,X+=a.low.b*y*.35);let et=a.si*Ae*M;N=be*et*a.sc.r,_t=He*et*a.sc.g,st=y*et*a.sc.b,z&&(O+=I.r*z,Q+=I.g*z,X+=I.b*z)}let lt=.0016+.004*(1-Ae);for(let M=1;M+1<P.length;M++){let v=P[0],B=P[M],et=P[M+1],q=1/v[2],ct=(v[0]*q+1)*i/2,ht=(1-v[1]*q)*r/2,nt=1/B[2],at=(B[0]*nt+1)*i/2,mt=(1-B[1]*nt)*r/2,Ut=1/et[2],D=(et[0]*Ut+1)*i/2,ot=(1-et[1]*Ut)*r/2,dt=(at-ct)*(ot-ht)-(D-ct)*(mt-ht);if(dt>0){if(!Z)continue;[B,et]=[et,B],[nt,Ut]=[Ut,nt],[at,D]=[D,at],[mt,ot]=[ot,mt],dt=-dt}if(dt>-.01)continue;let St=Math.max(0,Math.ceil(Math.min(ht,mt,ot)-.5)),Pt=Math.min(r-1,Math.floor(Math.max(ht,mt,ot)-.5)),Dt=Math.max(0,Math.ceil(Math.min(ct,at,D)-.5)),Xt=Math.min(i-1,Math.floor(Math.max(ct,at,D)-.5)),ut=1/dt,se=(mt-ot)*ut,Gt=(ot-ht)*ut;for(let wt=St;wt<=Pt;wt++){let te=wt+.5,$t=Dt+.5,Xe=((at-$t)*(ot-te)-(D-$t)*(mt-te))*ut,_n=((D-$t)*(ht-te)-(ct-$t)*(ot-te))*ut,yn=wt*i+Dt;for(let is=Dt;is<=Xt;is++,yn++,Xe+=se,_n+=Gt){let Un=1-Xe-_n;if(Xe<0||_n<0||Un<0)continue;let vn=Xe*q+_n*nt+Un*Ut;if(vn<=R[yn])continue;let on=1/vn,Fn=Xe*q*on,On=_n*nt*on,Yn=Un*Ut*on,An=O,ln=Q,ee=X;if(Ae>0&&!T){let Se=1;if(rt){let Re=Fn*v[3]+On*B[3]+Yn*et[3],Ue=Fn*v[4]+On*B[4]+Yn*et[4];if(Re>1&&Ue>1&&Re<Tn-2&&Ue<Tn-2){let pn=Fn*v[5]+On*B[5]+Yn*et[5]+lt,Qe=(Ue|0)*Tn+(Re|0);Se=((pn>=g[Qe])+(pn>=g[Qe+1])+(pn>=g[Qe+Tn])+(pn>=g[Qe+Tn+1]))/4}}An+=N*Se,ln+=_t*Se,ee+=st*Se}if(S){let Se=Fn*v[6]+On*B[6]+Yn*et[6],Re=Fn*v[7]+On*B[7]+Yn*et[7];Se=Se*S.rx+S.ox,Re=1-(Re*S.ry+S.oy);let Ue=(Math.min(S.h-1,Math.max(0,Re*S.h|0))*S.w+Math.min(S.w-1,Math.max(0,Se*S.w|0)))*4,pn=S.d,Qe=Zn=>(Zn/=255,Zn*Zn*(.3+.7*Zn)+Zn*.02);An*=Qe(pn[Ue]),ln*=Qe(pn[Ue+1]),ee*=Qe(pn[Ue+2])}if(on>U.near){let Se=Math.min(1,(on-U.near)*vt);An+=(V-An)*Se,ln+=(J-ln)*Se,ee+=(pt-ee)*Se}if(o<1){let Se=w[yn];w[yn]=4278190080|Bi(ee)*o+(Se>>16&255)*(1-o)<<16|Bi(ln)*o+(Se>>8&255)*(1-o)<<8|Bi(An)*o+(Se&255)*(1-o)}else R[yn]=vn,w[yn]=4278190080|Bi(ee)<<16|Bi(ln)<<8|Bi(An)}}}}}};var pd="\u09E6\u09E7\u09E8\u09E9\u09EA\u09EB\u09EC\u09ED\u09EE\u09EF",sn=(s,t,e)=>Math.min(e,Math.max(t,s)),Nn=Math.PI/180,ns=matchMedia("(prefers-reduced-motion:reduce)").matches,zt=(s,t={},...e)=>{let n=document.createElement(s);for(let i in t)t[i]!=null&&(i.startsWith("on")?n.addEventListener(i.slice(2),t[i]):i==="c"?n.className=t[i]:i in n&&i!=="list"?n[i]=t[i]:n.setAttribute(i,t[i]));return n.append(...e.flat(9).filter(i=>i!=null&&i!==!1&&i!=="")),n},ux=()=>{try{return!!document.createElement("canvas").getContext("2d")}catch{return!1}},dx=()=>{try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}},fx=s=>{if(dx())try{return new Jo(s)}catch{}return new sl};function px(s,t,e={}){let n=e.lang==="en",i=(C,L)=>n?L:C,r=C=>n?String(C):String(C).replace(/\d/g,L=>pd[L]),a=C=>r(Math.round(C).toLocaleString("en-IN")),o=C=>r(Math.round(C*100)/100),l=C=>i(a(C)+" \u099F\u09BE\u0995\u09BE","Tk "+a(C)),u=C=>C>=1e7?i(o(C/1e7)+" \u0995\u09CB\u099F\u09BF \u099F\u09BE\u0995\u09BE","Tk "+o(C/1e7)+" crore"):C>=1e5?i(o(C/1e5)+" \u09B2\u09BE\u0996 \u099F\u09BE\u0995\u09BE","Tk "+o(C/1e5)+" lakh"):l(C);document.getElementById("t3css")||document.head.append(zt("style",{id:"t3css",textContent:Fc}));let c=Yr(t),d=i(t.nameBn,t.nameEn||t.nameBn)||i("\u09AA\u09CD\u09B0\u099C\u09C7\u0995\u09CD\u099F","Project"),h=i(t.areaBn,t.areaEn||t.areaBn)||"",[,f,x]=es.col[t.col]||es.col.white,_=ju(f,t.col==="white"||!t.col?"#5b5f5d":x),p=innerWidth<820,m=fx({antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!e.shot}),b=!!m.soft,T=m.domElement;m.setPixelRatio(Math.min(devicePixelRatio||1,p?1.75:2)),m.shadowMap.enabled=!0,m.shadowMap.type=hs,m.shadowMap.autoUpdate=!1,m.toneMapping=Ur;let S=new Gs,R=new gn(34,1,.3,400),w=new Pr("#dcebf5","#8c8468",1.1),g=new Nr("#fff",3);S.fog=new mr("#dfe9ee",70,170),S.add(w,g,g.target),g.castShadow=!0,g.shadow.mapSize.set(p?1024:2048,p?1024:2048),g.shadow.bias=-6e-4,g.shadow.normalBias=.05,S.userData.sun=g,S.userData.hemi=w;let A=new cs(190,24,24),U=new Be(A,new Li({vertexColors:!0,side:en,fog:!1,toneMapped:!1,depthWrite:!1}));A.setAttribute("color",new Mn(new Float32Array(A.attributes.position.count*3),3)),S.add(U);let I=(C,L)=>{S.userData.top=C,S.userData.low=L;let W=A.attributes.position,yt=A.attributes.color,Rt=new Jt,Ct=new Jt(C),Mt=new Jt(L);for(let Ot=0;Ot<W.count;Ot++)Rt.copy(Mt).lerp(Ct,Math.pow(sn(W.getY(Ot)/150,0,1),.6)),yt.setXYZ(Ot,Rt.r,Rt.g,Rt.b);yt.needsUpdate=!0},z=b?{dispose(){}}:new Zs(m),$=(C,L,W)=>{if(b)return null;let yt=new Gs,Rt=new cs(50,16,16),Ct=Rt.attributes.position,Mt=new Float32Array(Ct.count*3),Ot=new Jt,ue=new Jt(C),Kt=new Jt(L),qt=new Jt(W);for(let we=0;we<Ct.count;we++){let De=Ct.getY(we)/50;De>0?Ot.copy(Kt).lerp(ue,Math.pow(De,.5)):Ot.copy(qt),Mt.set([Ot.r,Ot.g,Ot.b],we*3)}return Rt.setAttribute("color",new Mn(Mt,3)),yt.add(new Be(Rt,new Li({vertexColors:!0,side:en}))),z.fromScene(yt,.02).texture},k=$("#8fb9dc","#f4f1e6","#8d8b7c"),G=$("#0b1a28","#33434d","#141d22"),Z={},rt=(C,L)=>(Z[C]=L,S.add(L),L),P=rt("b",new tn);P.position.z=c.bz;let F=td(_,c,t);for(let C in F)rt(C,F[C]);let V=ed(_,c,t);P.add(V.pile,V.base);let J=[],pt=[];for(let C=0;C<=c.floors+1;C++)J[C]=nd(_,c,C),P.add(J[C]);for(let C=1;C<=c.floors;C++)pt[C]=sd(_,c,t,C),P.add(pt[C]);let vt=rd(_,c,t);P.add(vt);let ft=ad(_,c,t),tt=$e(c,c.floors+1);P.add(ft),ft.position.y=tt;let xt=tt+3,Et=od(_,tt+11);Et.position.set(-c.W/2-1.6,0,-c.D/2+2),P.add(Et);let Lt=Math.min(c.floors,Math.max(1,Math.ceil(c.floors/2))),At=new tn,Yt=c.F.map(C=>{let L=el(_,c,C,$e(c,Lt),1.25);return At.add(L),L});{let C=new nn(_);Dc(C,c,$e(c,Lt)+.01,1.25,t.lifts,1),At.add(C.build())}P.add(At);let fe=rt("flat",new tn),Vt={...c.F[0],x:-c.fw/2,z:c.fd/2,back:!1},Zt=null;if(t.walls)try{Zt=ld(_,t.walls,c.size*.85*Ic*(t.pf==="1"?c.units*1.12:1),1.5),fe.add(Zt.g)}catch{Zt=null}Zt||fe.add(el(_,c,Vt,0,1.45));let me=new Be(new Er(60,48),new Wn({color:"#dfe5dc",roughness:1}));me.rotation.x=-Math.PI/2,me.position.y=-.14,me.receiveShadow=!0,fe.add(me);let ie=(C,L)=>new Cr().load(C,W=>{W.colorSpace=an,W.anisotropy=4,L(W),Nt(1)},void 0,()=>{}),Ie=C=>(t.imgs||[]).filter(L=>L.k===C),ve=Ie("plan")[0];if(Zt&&ve){let C=new Wn({roughness:.7}),L=new Be(new mi(Zt.w,Zt.h),C);L.rotation.x=-Math.PI/2,L.position.y=.02,L.receiveShadow=!0,fe.add(L),ie(ve.src,W=>{let[,,yt]=(t.crop||"").split("|");if(C.map=W,t.crop){let[Rt,Ct,Mt,Ot]=t.crop.split(",").map(Number);W.repeat.set(Mt,Ot),W.offset.set(Rt,1-Ct-Ot)}C.needsUpdate=!0})}let ze=Ie("top")[0],ae=null;ze&&(ae=new Be(new mi(c.pw,c.pl),new Wn({roughness:1})),ae.rotation.x=-Math.PI/2,ae.position.y=.05,ae.receiveShadow=!0,ae.visible=!1,S.add(ae),ie(ze.src,C=>{let L=C.image.width/C.image.height,W=c.pw/c.pl;L>W?(C.repeat.set(W/L,1),C.offset.set((1-W/L)/2,0)):(C.repeat.set(1,L/W),C.offset.set(0,(1-L/W)/2)),ae.material.map=C,ae.material.needsUpdate=!0}));let Ge=Qu(d,h),Ae=Math.min(5.6,c.pw*.5),Le=rt("board",new tn);{let C=new nn(_);for(let W of[-1,1])C.box("wood",W*Ae*.42,0,0,.16,1.9,.16);Le.add(C.build());let L=new Be(new mi(Ae,Ae*.3516),Ge.m);L.position.set(0,1.5+Ae*.176,.1),Le.add(L),Le.position.set(-c.pw/2+Ae/2+.7,0,c.pl/2-1)}let be=new Be(new mi(4.6,1.617),Ge.m);be.position.set(0,c.gh+.28,c.D/2+1.56),be.scale.setScalar(.86),vt.add(be),document.fonts?.load?.("80px Tiro",d).then(()=>document.fonts.load("600 40px Anek",h)).then(()=>{Ge.draw(),Nt(1)}).catch(()=>{});let He=Object.fromEntries((t.flats||[]).map(C=>[C.floor+"|"+String(C.unit).toUpperCase(),C])),y=[];for(let C=1;C<=c.floors;C++)for(let L of c.F)y.push({k:C,f:L,r:He[C+1+"|"+L.u],n:`${C+1}${L.u}`});let O=(t.flats||[]).length>0,Q={free:"#1f9d55",hold:"#e6a02d",sold:"#8d9699",pick:"#ffd45e"},X=new br(new pi(1,1,1),new Wn({transparent:!0,opacity:.8,roughness:.5,depthWrite:!1}),y.length),N=new pe,_t=new Vn;X.frustumCulled=!1,y.forEach((C,L)=>{let W=C.f.back?1:-1;N.compose(new it(C.f.x+c.fw/2+(C.f.R-C.f.L)*.07,$e(c,C.k)+c.fh/2-.1,C.f.z+W*c.fd/2-W*.05),_t,new it(c.fw-.12+(+C.f.L+ +C.f.R)*.14,c.fh-.32,c.fd-.1+.3)),X.setMatrixAt(L,N)}),P.add(X);let st=-1,lt=()=>{y.forEach((C,L)=>X.setColorAt(L,new Jt(L===st?Q.pick:O?C.r?Q[C.r.status]||Q.free:"#cfd6d2":"#7fb893"))),X.instanceColor.needsUpdate=!0};lt();let M=rt("cost",new tn),v=rt("pay",new tn),B=t.cost?[[i("\u099C\u09AE\u09BF \u0993 \u09B0\u09C7\u099C\u09BF\u09B8\u09CD\u099F\u09CD\u09B0\u09BF","Land and registration"),t.cost.land,"#b98a4a"],[i("\u09A8\u09BF\u09B0\u09CD\u09AE\u09BE\u09A3 \u0993 \u0985\u09A8\u09CD\u09AF\u09BE\u09A8\u09CD\u09AF","Construction and other"),t.cost.con,"#2f7a57"],[i("VPD-\u098F\u09B0 \u09B8\u09C7\u09AC\u09BE","VPD service"),t.cost.fee,"#f4b860"]].filter(C=>C[1]>0):[],et=B.reduce((C,L)=>C+L[1],0);M.position.z=c.bz;{let C=.3,L=tt-.3;for(let W of B){let yt=L*W[1]/et,Rt=new Be(new pi(c.W,Math.max(.2,yt-.25),c.D),new Wn({color:W[2],roughness:.35}));Rt.position.y=W[3]=C+yt/2,Rt.castShadow=Rt.receiveShadow=!0,M.add(Rt),C+=yt}}let q=t.pay||[],ct=[];if(q.length){let C=q.length,L=Math.min(1.5,30/C),W=Math.max(...q.map(yt=>yt.amount));q.forEach((yt,Rt)=>{let Ct=Math.max(.15,yt.amount/W*13),Mt=new Be(new pi(L*.72,Ct,1.6),new Wn({color:yt.i?"#2f7a57":"#f4b860",roughness:.45}));Mt.position.set((Rt-(C-1)/2)*L,Ct/2,0),Mt.castShadow=Mt.receiveShadow=!0,v.add(Mt),ct.push([Mt.position.x,Ct,yt])})}let ht=rt("dim",new tn);{let C=new nn(_),L=c.pw/2,W=c.pl/2;C.span("sign",-L,L,.16,.2,W+.35,W+.47);for(let yt of[-L,L])C.box("sign",yt,.16,W+.41,.1,.04,.9);C.span("sign",-L-.75,-L-.63,.16,.2,-W,W);for(let yt of[-W,W])C.box("sign",-L-.69,.16,yt,.9,.04,.1);ht.add(C.build(!1))}let nt={s:180,n:0,e:90,w:270,se:135,sw:225}[t.face],at=C=>{let L=(C-(nt??180))*Nn;return[-Math.sin(L),Math.cos(L)]},mt=at(0);if(nt!==void 0){let C=new nn(_),L=Math.atan2(mt[0],mt[1]),W=c.pw/2+4.2+(t.corner==="1"?5:0),yt=c.pl/2-1;C.cyl("white",W,.02,yt,1.9,.06,1.9,28),C.box("red",W+mt[0]*.55,.09,yt+mt[1]*.55,.34,.06,1.5,L),C.box("frame",W-mt[0]*.55,.09,yt-mt[1]*.55,.34,.06,1.5,L),ht.add(C.build(!1)),ht.n=[W+mt[0]*2.9,1,yt+mt[1]*2.9]}let Ut=Ju(c.floors),D=t.w&&t.l,ot=C=>o(C)+i(" \u09AB\u09C1\u099F"," ft"),dt=/^\d{4}-/.test(t.start||"")?t.start:"",St=n?["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]:["\u099C\u09BE\u09A8\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AB\u09C7\u09AC\u09CD\u09B0\u09C1\u09AF\u09BC\u09BE\u09B0\u09BF","\u09AE\u09BE\u09B0\u09CD\u099A","\u098F\u09AA\u09CD\u09B0\u09BF\u09B2","\u09AE\u09C7","\u099C\u09C1\u09A8","\u099C\u09C1\u09B2\u09BE\u0987","\u0986\u0997\u09B8\u09CD\u099F","\u09B8\u09C7\u09AA\u09CD\u099F\u09C7\u09AE\u09CD\u09AC\u09B0","\u0985\u0995\u09CD\u099F\u09CB\u09AC\u09B0","\u09A8\u09AD\u09C7\u09AE\u09CD\u09AC\u09B0","\u09A1\u09BF\u09B8\u09C7\u09AE\u09CD\u09AC\u09B0"],Pt=C=>{if(!dt)return i(`\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 ${r(Math.round(C/30.4))} \u09AE\u09BE\u09B8`,`Month ${Math.round(C/30.4)} from start`);let L=new Date(Date.parse(dt)+C*864e5);return St[L.getUTCMonth()]+" "+r(L.getUTCFullYear())},Dt=C=>String(C??"").split(`
`).filter(Boolean),Xt=c.pw/2,ut=c.pl/2,se=O?y.filter(C=>C.r&&(C.r.status||"free")==="free").length:0,Gt={v:10},wt=t.corner==="1"?-1:1,te=(C,L,W)=>{let yt=W.filter(Ct=>Ct.t===C.t).length,Rt=yt>1?" "+r(W.slice(0,L+1).filter(Ct=>Ct.t===C.t).length):"";return i(...Qs[C.t])+Rt},$t=[{id:"land",n:i("\u099C\u09AE\u09BF","Land"),h:i("\u09AF\u09C7 \u099C\u09AE\u09BF\u09A4\u09C7 \u09B9\u09AC\u09C7","The land"),t:h?i(`${h} \u098F\u09B2\u09BE\u0995\u09BE\u09AF\u09BC, ${c.road&&t.road?"\u09B8\u09BE\u09AE\u09A8\u09C7 "+ot(t.road)+" \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u0964":"\u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09B8\u09B9 \u09A6\u09C7\u0996\u09C1\u09A8\u0964"}`,`In ${h}${t.road?", with a "+t.road+" ft road in front.":"."}`):i("\u099C\u09AE\u09BF\u09B0 \u09AE\u09BE\u09AA \u0986\u09B0 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u0964","Its size and surroundings."),day:0,fence:1,R:Math.max(c.pw,c.pl)*.78+4,y:1,a:-32*wt,p:40,facts:[[i("\u099C\u09AE\u09BF","Land"),o(c.katha)+i(" \u0995\u09BE\u09A0\u09BE"," katha")],[i("\u09AE\u09BE\u09AA","Size"),(D?"":i("\u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 ","about "))+o(Math.round(c.w))+" \xD7 "+ot(Math.round(c.l))],t.road&&[i("\u09B8\u09BE\u09AE\u09A8\u09C7\u09B0 \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Front road"),ot(t.road)],nr[t.face]&&[i("\u09AE\u09C1\u0996","Facing"),nr[t.face][n?1:0]],t.corner==="1"&&[i("\u09AA\u09CD\u09B2\u099F","Plot"),i("\u0995\u09B0\u09CD\u09A8\u09BE\u09B0","Corner")]],L:[[0,.5,ut+1,ot(Math.round(c.w))],[-Xt-1.3,.5,0,ot(Math.round(c.l))],[Xt*.1,.3,ut+1.4+c.road/2,t.road?i(`${ot(t.road)} \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE`,`${t.road} ft road`):i("\u09B0\u09BE\u09B8\u09CD\u09A4\u09BE","Road")],ht.n&&[...ht.n,i("\u0989\u09A4\u09CD\u09A4\u09B0","North")]],pics:["land","top"]},{id:"under",n:i("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7","Foundation"),h:i("\u09AE\u09BE\u099F\u09BF\u09B0 \u09A8\u09BF\u099A\u09C7 \u09AF\u09BE \u09A5\u09BE\u0995\u09AC\u09C7","Below the ground"),t:i("\u09AA\u09BE\u0987\u09B2 \u09AE\u09BE\u099F\u09BF\u09B0 \u09B6\u0995\u09CD\u09A4 \u09B8\u09CD\u09A4\u09B0\u09C7 \u09AD\u09B0 \u09A6\u09C7\u09AF\u09BC, \u09A4\u09BE\u09B0 \u0993\u09AA\u09B0 \u0995\u09CD\u09AF\u09BE\u09AA \u0986\u09B0 \u09AC\u09BF\u09AE \u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8 \u09A7\u09B0\u09C7 \u09B0\u09BE\u0996\u09C7\u0964","Piles rest on firm soil. Caps and beams on top carry the whole building."),cut:1,day:345,R:15.5+c.pw*.22,y:-4.5,a:-20*wt,p:17,facts:[t.base==="1"&&[i("\u09AC\u09C7\u099C\u09AE\u09C7\u09A8\u09CD\u099F","Basement"),i("\u0986\u099B\u09C7","Yes")]],fine:i("\u09AA\u09BE\u0987\u09B2\u09C7\u09B0 \u0986\u09B8\u09B2 \u0997\u09AD\u09C0\u09B0\u09A4\u09BE \u09AE\u09BE\u099F\u09BF \u09AA\u09B0\u09C0\u0995\u09CD\u09B7\u09BE\u09B0 \u09AA\u09B0 \u09AA\u09CD\u09B0\u0995\u09CC\u09B6\u09B2\u09C0 \u09A0\u09BF\u0995 \u0995\u09B0\u09AC\u09C7\u09A8\u0964","The engineer sets the real pile depth after the soil test."),L:[[c.W*.2,V.y-7,ut+.3,i("\u09AA\u09BE\u0987\u09B2","Piles")],[-c.W*.3,V.y-.3,ut+.2,i("\u09AA\u09BE\u0987\u09B2 \u0995\u09CD\u09AF\u09BE\u09AA","Pile caps")],[Xt+4,-10.5,ut,i("\u09B6\u0995\u09CD\u09A4 \u09AC\u09BE\u09B2\u09BF\u09B0 \u09B8\u09CD\u09A4\u09B0","Dense sand")],[Xt+4,-3,ut,i("\u09A8\u09B0\u09AE \u09AE\u09BE\u099F\u09BF","Soft clay")]]},{id:"rise",n:i("\u09A4\u09B2\u09BE\u09AF\u09BC \u09A4\u09B2\u09BE\u09AF\u09BC","Rising"),h:i("\u09AD\u09AC\u09A8 \u09AF\u09C7\u09AD\u09BE\u09AC\u09C7 \u0989\u09A0\u09AC\u09C7","How the building goes up"),t:i("\u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u09B8\u09AE\u09AF\u09BC \u098F\u0997\u09BF\u09AF\u09BC\u09C7 \u09A8\u09BF\u09A8\u0964","Drag to move through time."),day:-1,R:xt*.62+5,y:xt*.42,a:-34*wt,p:16,time:1,fine:i("\u09B8\u09AE\u09AF\u09BC \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995, \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09A8 \u0993 \u0986\u09AC\u09B9\u09BE\u0993\u09AF\u09BC\u09BE\u09AF\u09BC \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","Times are estimates. Approval and weather can change them.")},{id:"ground",n:i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE","Ground floor"),h:t.ground==="shop"?i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u09A6\u09CB\u0995\u09BE\u09A8","Shops on the ground floor"):i("\u09A8\u09BF\u099A\u09A4\u09B2\u09BE\u09AF\u09BC \u0997\u09BE\u09A1\u09BC\u09BF \u09B0\u09BE\u0996\u09BE\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE","Parking on the ground floor"),t:i("\u0989\u09AA\u09B0\u09C7\u09B0 \u09A4\u09B2\u09BE\u0997\u09C1\u09B2\u09CB \u09A4\u09C1\u09B2\u09C7 \u09B0\u09BE\u0996\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7, \u09AF\u09BE\u09A4\u09C7 \u09AD\u09C7\u09A4\u09B0\u099F\u09BE \u09A6\u09C7\u0996\u09BE \u09AF\u09BE\u09AF\u09BC\u0964","The floors above are lifted so you can see inside."),up:1,gap:26,R:Math.max(c.W,c.D)*.62+3,y:1.5,a:-28*wt,p:34,facts:[[i("\u09B2\u09BF\u09AB\u099F","Lifts"),t.lifts?r(t.lifts)+i("\u099F\u09BF",""):""]],L:[[0,2.4,c.bz+c.cz+1,i("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")],[Xt-3,2.9,ut,i("\u0997\u09C7\u099F","Gate")],[-Xt+1.1,3.1,ut-1.7,i("\u09A6\u09BE\u09B0\u09CB\u09AF\u09BC\u09BE\u09A8","Guard")]]},{id:"plate",n:i("\u098F\u0995 \u09A4\u09B2\u09BE","One floor"),h:i(`\u09AA\u09CD\u09B0\u09A4\u09BF \u09A4\u09B2\u09BE\u09AF\u09BC ${r(c.units)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`${c.units} flat${c.units>1?"s":""} on each floor`),t:i("\u098F\u0995\u099F\u09BF \u09A4\u09B2\u09BE \u0995\u09C7\u099F\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8\u09CB\u0964 \u09B8\u09AC \u09A4\u09B2\u09BE \u098F\u0995\u0987 \u09B0\u0995\u09AE\u0964","One floor, cut open. Every floor is the same."),plate:1,up:Lt+1,gap:22,R:Math.max(c.W,c.D)*.6+2.5,y:$e(c,Lt),a:-24*wt,p:50,facts:[[i("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Each flat"),a(c.size)+i(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")]],L:[...c.F.map(C=>[C.x+c.fw/2,$e(c,Lt)+1.6,c.bz+C.z+(C.back?1:-1)*c.fd*.5,i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+C.u,1]),[0,$e(c,Lt)+1.6,c.bz+c.cz,i("\u09B2\u09BF\u09AB\u099F \u0993 \u09B8\u09BF\u0981\u09A1\u09BC\u09BF","Lift and stairs")]],fine:i("\u09B8\u09BE\u099C\u09BE\u09A8\u09CB \u098F\u0995\u099F\u09BF \u09A7\u09BE\u09B0\u09A3\u09BE\u0964 \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4 \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u0998\u09B0 \u09AC\u09A6\u09B2\u09BE\u09A4\u09C7 \u09AA\u09BE\u09B0\u09C7\u0964","One possible layout. The approved plan may differ.")},{id:"flat",n:i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0","Inside a flat"),h:i(`${a(c.size)} \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F`,`A ${a(c.size)} sq ft flat`),t:Zt?i("\u09A8\u09BF\u099C\u09C7\u09A6\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE \u09A5\u09C7\u0995\u09C7 \u09A4\u09CB\u09B2\u09BE \u09A6\u09C7\u09AF\u09BC\u09BE\u09B2\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Walls raised from our own floor plan. Turn it to see each room."):i("\u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09B8\u09AC \u0998\u09B0 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Turn it to see each room."),studio:1,R:(Zt?Math.max(Zt.w,Zt.h):Math.max(c.fw,c.fd))*.62+.8,y:.4,a:-26,p:48,facts:Zt?[]:[[i("\u09B6\u09CB\u09AC\u09BE\u09B0 \u0998\u09B0","Bedrooms"),r(c.rooms.filter(C=>/bed|master/.test(C.t)).length)+i("\u099F\u09BF","")],[i("\u09AC\u09BE\u09A5\u09B0\u09C1\u09AE","Bathrooms"),r(c.rooms.filter(C=>C.t==="bath").length)+i("\u099F\u09BF","")],[i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balconies"),r(Math.min(c.nb,c.rooms.filter(C=>C.r===0).length))+i("\u099F\u09BF","")]],L:Zt?[]:c.rooms.map((C,L,W)=>[Vt.x+C.x+C.w/2,1.2,Vt.z-C.y-C.h/2,te(C,L,W)+(C.dim?` ${r(C.dim[0])}\xD7${r(C.dim[1])}`:""),{living:3,master:3,bed:2,dining:2,kitchen:2}[C.t]||0]),pics:["plan"],fine:Zt?i("\u09A8\u0995\u09B6\u09BE\u09B0 \u099B\u09AC\u09BF \u09A5\u09C7\u0995\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A4\u09CB\u09B2\u09BE, \u09AE\u09BE\u09AA \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995\u0964","Raised from the plan image. Sizes are approximate."):i("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"walk",n:i("\u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside"),h:i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09C7\u0981\u099F\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Walk through the flat"),t:i("\u0998\u09B0\u09C7\u09B0 \u09A8\u09BE\u09AE\u09C7, \u099B\u09CB\u099F \u09A8\u0995\u09B6\u09BE\u09AF\u09BC \u09AC\u09BE \u09AE\u09C7\u099D\u09C7\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u099F\u09C7\u09A8\u09C7 \u099A\u09BE\u09B0\u09AA\u09BE\u09B6\u09C7 \u09A4\u09BE\u0995\u09BE\u09A8\u0964","Tap a room name, the small plan or the floor. Drag to look around."),walk:1,R:13,y:0,a:0,p:5,fine:i("\u0986\u09B8\u09AC\u09BE\u09AC \u09B6\u09C1\u09A7\u09C1 \u09AC\u09CB\u099D\u09BE\u09A8\u09CB\u09B0 \u099C\u09A8\u09CD\u09AF, \u09A6\u09BE\u09AE\u09C7\u09B0 \u09AE\u09A7\u09CD\u09AF\u09C7 \u09A8\u09AF\u09BC\u0964","Furniture is for scale only and is not included.")},{id:"roof",n:i("\u099B\u09BE\u09A6","Roof"),h:{garden:i("\u099B\u09BE\u09A6\u09C7 \u09AC\u09BE\u0997\u09BE\u09A8","Garden on the roof"),hall:i("\u099B\u09BE\u09A6\u09C7 \u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF \u09B0\u09C1\u09AE","Community room on the roof"),pool:i("\u099B\u09BE\u09A6\u09C7 \u09B8\u09C1\u0987\u09AE\u09BF\u0982 \u09AA\u09C1\u09B2","Pool on the roof"),plain:i("\u0996\u09CB\u09B2\u09BE \u099B\u09BE\u09A6","Open roof")}[t.roof||"garden"],t:i("\u09B8\u09AC \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0 \u09AE\u09BE\u09B2\u09BF\u0995\u09C7\u09B0 \u098F\u0995\u09B8\u0999\u09CD\u0997\u09C7 \u09AC\u09CD\u09AF\u09AC\u09B9\u09BE\u09B0\u09C7\u09B0 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u0964","Shared by every owner."),R:Math.max(c.W,c.D)*.6+2,y:tt+.5,a:28,p:36},{id:"done",n:i("\u09AA\u09C1\u09B0\u09CB \u09AD\u09AC\u09A8","Finished"),h:i("\u09B6\u09C7\u09B7 \u09B9\u09B2\u09C7 \u09AF\u09C7\u09AE\u09A8 \u09B9\u09AC\u09C7","How it will look"),t:i("\u09B8\u0995\u09BE\u09B2 \u09A5\u09C7\u0995\u09C7 \u09B0\u09BE\u09A4, \u09A6\u09BE\u0997 \u099F\u09C7\u09A8\u09C7 \u0986\u09B2\u09CB \u09AC\u09A6\u09B2\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Drag from morning to night."),sun:1,R:xt*.6+5,y:xt*.43,a:-36*wt,p:13,facts:[[i("\u0989\u099A\u09CD\u099A\u09A4\u09BE","Height"),i(`\u09A8\u09BF\u099A\u09A4\u09B2\u09BE \u0993 ${r(c.floors)} \u09A4\u09B2\u09BE`,`Ground + ${c.floors}`)],[i("\u09AE\u09CB\u099F \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Flats"),r(c.floors*c.units)+i("\u099F\u09BF","")],t.cost?.share&&[i("\u098F\u0995\u099F\u09BF \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0","One share"),u(t.cost.share)]],feat:Dt(i(t.featBn,t.featEn||t.featBn)),pics:["front"],fine:nt===void 0?"":i("\u09B0\u09CB\u09A6 \u0986\u09B8\u09C7 \u099C\u09AE\u09BF\u09B0 \u0986\u09B8\u09B2 \u09A6\u09BF\u0995 \u09A7\u09B0\u09C7\u0964","Sunlight follows the plot\u2019s real direction.")},{id:"share",n:i("\u0995\u09CB\u09A8 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F","Choose a flat"),h:O?i(`${r(se)}\u099F\u09BF \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u0996\u09BE\u09B2\u09BF \u0986\u099B\u09C7`,`${se} flats available`):i("\u09A8\u09BF\u099C\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09AC\u09C7\u099B\u09C7 \u09A8\u09BF\u09A8","Choose your flat"),t:i("\u09AD\u09AC\u09A8\u09C7\u09B0 \u0997\u09BE\u09AF\u09BC\u09C7 \u09AF\u09C7 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u099A\u09BE\u09A8 \u09A4\u09BE\u09A4\u09C7 \u099A\u09BE\u09AA \u09A6\u09BF\u09A8\u0964 \u0998\u09C1\u09B0\u09BF\u09AF\u09BC\u09C7 \u09AA\u09C7\u099B\u09A8\u09C7\u09B0 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u0993 \u09A6\u09C7\u0996\u09C1\u09A8\u0964","Tap a flat on the building. Turn it to see the flats at the back."),share:1,R:xt*.6+4,y:xt*.43,a:-30*wt,p:14},B.length&&{id:"cost",n:i("\u09B9\u09BF\u09B8\u09BE\u09AC","Costs"),h:i(`\u098F\u0995 \u09B6\u09C7\u09AF\u09BC\u09BE\u09B0\u09C7 ${u(t.cost.share)}`,`${u(t.cost.share)} per share`),t:i("\u09AD\u09AC\u09A8\u09C7\u09B0 \u09AF\u09A4 \u0989\u0981\u099A\u09C1 \u0985\u0982\u09B6, \u099F\u09BE\u0995\u09BE\u09B0 \u09A4\u09A4 \u09AC\u09A1\u09BC \u09AD\u09BE\u0997\u0964","The taller the block, the bigger that part of the cost."),cost:1,R:xt*.6+6,y:xt*.4,a:-30*wt,p:14,facts:[...B.map(C=>[C[0],l(C[1]),C[2]]),[i("\u09AA\u09CD\u09B0\u09A4\u09BF \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","Per sq ft"),l(t.cost.psf)]],L:B.map(C=>[c.W/2+.3,C[3],c.bz+c.D/2,`${C[0]} ${r(Math.round(C[1]/et*100))}%`,2]),fine:i("\u098F\u0996\u09A8 \u09AA\u09B0\u09CD\u09AF\u09A8\u09CD\u09A4 \u0986\u09A8\u09C1\u09AE\u09BE\u09A8\u09BF\u0995 \u09B9\u09BF\u09B8\u09BE\u09AC\u0964 \u099A\u09C2\u09A1\u09BC\u09BE\u09A8\u09CD\u09A4 \u0985\u0999\u09CD\u0995 \u099A\u09C1\u0995\u09CD\u09A4\u09BF\u09A4\u09C7 \u09A5\u09BE\u0995\u09AC\u09C7\u0964","An estimate so far. The contract states the final amount.")},q.length&&{id:"pay",n:i("\u0995\u09BF\u09B8\u09CD\u09A4\u09BF","Payments"),h:i(`${r(q.length)} \u09AC\u09BE\u09B0\u09C7 \u099F\u09BE\u0995\u09BE \u09A6\u09C7\u0993\u09AF\u09BC\u09BE`,`Pay in ${q.length} steps`),t:i("\u098F\u0995\u09C7\u0995\u099F\u09BF \u09B8\u09CD\u09A4\u09AE\u09CD\u09AD \u098F\u0995\u09C7\u0995\u09AC\u09BE\u09B0\u09C7\u09B0 \u099F\u09BE\u0995\u09BE, \u0989\u099A\u09CD\u099A\u09A4\u09BE \u099F\u09BE\u0995\u09BE\u09B0 \u09AA\u09B0\u09BF\u09AE\u09BE\u09A3\u0964","Each column is one payment. Its height is the amount."),pay:1,studio:2,R:Math.max(9,Math.min(17,q.length*.55)),y:5,a:-18,p:16,facts:[...q.filter(C=>!C.i).map(C=>[i(C.bn,C.en),l(C.amount)]),...q.some(C=>C.i)?[[i(`\u0995\u09BF\u09B8\u09CD\u09A4\u09BF, ${r(q.filter(C=>C.i).length)}\u099F\u09BF`,`${q.filter(C=>C.i).length} instalments`),i("\u09AA\u09CD\u09B0\u09A4\u09BF\u099F\u09BF ","")+l(q.find(C=>C.i).amount)]]:[]],L:ct.filter(C=>!C[2].i||C[2].i===1).map(C=>[C[0],C[1]+.6,0,i(C[2].bn,C[2].en)+": "+u(C[2].amount),1])}].filter(Boolean),Xe=zt("div",{c:"t3l","aria-hidden":"true"}),_n=zt("div",{c:"t3v"},T,Xe),yn=zt("h3"),is=zt("p"),Un=zt("div",{c:"t3b"}),vn=zt("div",{c:"t3n",role:"tablist","aria-label":i("\u09A7\u09BE\u09AA","Steps")},$t.map((C,L)=>zt("button",{type:"button",role:"tab",onclick:()=>{rn(),Bt(L)}},C.n))),on=zt("button",{type:"button",c:"t3a",onclick:()=>{rn(),Bt(ee-1)}},i("\u0986\u0997\u09C7","Back")),Fn=zt("button",{type:"button",c:"t3a p",onclick:()=>{rn(),Bt(ee+1<$t.length?ee+1:0)}}),On=zt("button",{type:"button",c:"t3p",onclick:()=>Ue?rn():Vc()}),Yn=zt("button",{type:"button",c:"t3f",onclick:()=>ll()}),An=zt("div",{c:"t3s","aria-live":"polite"},yn,is),ln=zt("div",{c:"t3w"+(e.compact?" cmp":"")},_n,zt("div",{c:"t3c"},zt("strong",{},d),An,Un,zt("div",{c:"t3g"},on,Fn)),vn,zt("div",{c:"t3t"},On,Yn));s.replaceChildren(ln),T.setAttribute("role","img"),T.setAttribute("aria-label",i(`${d}-\u098F\u09B0 \u09E9\u09A1\u09BF \u099B\u09AC\u09BF, \u0986\u0999\u09C1\u09B2 \u09A6\u09BF\u09AF\u09BC\u09C7 \u0998\u09CB\u09B0\u09BE\u09A8\u09CB \u09AF\u09BE\u09AF\u09BC`,`3D model of ${d}. Drag to turn it.`));let ee=0,Se=0,Re=0,Ue=0,pn=3,Qe=0,Zn=!0,Zr=!1,ki=1,E=1,H=J.map(()=>[0,0]),K={a:-30,p:30,r:40,y:2,x:0,z:0},Y={...K},j=1,It=[],Nt=C=>{pn=Math.max(pn,C||2),!Qe&&Zn&&!Zr&&(Qe=requestAnimationFrame(Ht))};function Tt(C){let L=$t[ee],W=Lc(C,c.floors),yt=!L.share&&!L.cost&&!L.pay&&L.studio===void 0,Rt=!L.time&&!L.cut&&!L.fence,Ct=!L.fence&&!L.cost&&L.studio===void 0;P.visible=Ct,V.pile.visible=!!(L.cut||W.pile>0&&W.base<1&&Ct),V.pile.scale.y=Math.max(.02,L.cut?1:W.pile),V.base.visible=!!(L.cut||W.base>0&&L.time&&W.frame<1.5);let Mt=L.cut?0:Rt?c.floors+2:W.frame,Ot=L.cut?0:Rt?c.floors+1:W.skin;J.forEach((Kt,qt)=>{Kt.visible=Mt>qt&&(!L.plate||qt<=Lt||qt>Lt);let we=L.up&&qt>=L.up?1:0;H[qt][1]=we}),pt.forEach((Kt,qt)=>{Kt.visible=Ot>qt-.5&&!(L.plate&&qt===Lt)&&!(L.share&&O&&!1);let we=Rt||W.win>.5;Kt.children.forEach(De=>{/glass|frame|rail|lamp|leaf|steel/.test(De.name)&&(De.visible=we)})});let ue=Rt?1:W.paint;_.wall.color.copy(bi("#a9674a",f,ue)),_.dark.color.copy(bi("#a9674a",t.col&&t.col!=="white"?x:"#5b5f5d",ue)),_.trim.color.copy(bi("#b9b8b2","#f3efe6",ue)),vt.visible=!!(Rt&&!L.plate||L.time&&W.win>.9),ft.visible=Rt&&!L.plate&&L.id!=="ground"||!!L.time&&W.roof>.4,Et.visible=!!L.time&&C>262&&W.paint<.3,At.visible=!!L.plate,En.visible=!!L.walk,L.walk&&(pt[bt.k].visible=J[bt.k].visible=!1),Z.far.visible=!!L.walk,X.visible=!!L.share,Z.rear.visible=L.studio===void 0,Z.front.visible=L.studio===void 0&&!L.cut,Z.plot.visible=L.studio===void 0&&!L.cut,Z.fence.visible=!!L.fence||!!L.time&&C<240,Z.yard.visible=L.studio===void 0&&!L.cut&&!L.fence&&!L.cost&&(Rt||W.win>.9),Z.board.visible=!!L.fence||!!L.time&&W.paint<.5,Z.dim.visible=!!L.fence,ae&&(ae.visible=!!L.fence),ae?.visible&&ae.material.map&&Z.fence.children.forEach(Kt=>Kt.visible=!/leaf/.test(Kt.name)),fe.visible=L.studio!==void 0,fe.children.forEach(Kt=>Kt.visible=L.studio===1||Kt===me),M.visible=!!L.cost,v.visible=!!L.pay,m.shadowMap.needsUpdate=!0}function Ft(C){let L=$t[ee],W=L.studio!==void 0,yt=-23.44*Math.cos((new Date().getMonth()*30.4+25)/365*2*Math.PI),Rt=23.8*Nn,Ct=yt*Nn,Mt=(C-12)*15*Nn,Ot=Math.asin(Math.sin(Rt)*Math.sin(Ct)+Math.cos(Rt)*Math.cos(Ct)*Math.cos(Mt)),ue=Math.atan2(-Math.sin(Mt),Math.tan(Ct)*Math.cos(Rt)-Math.sin(Rt)*Math.cos(Mt))/Nn,Kt;if(L.sun){let[wd,Td]=at(ue),Yc=Math.cos(Ot);Kt=[wd*Yc,Math.max(.06,Math.sin(Ot)),Td*Yc]}else Kt=L.walk?[-.5,.42,c.F[bt.f].back?-.75:.75]:W?[-.45,.8,.5]:[-.52,.62,.58];let qt=L.sun?sn(Math.sin(Ot)*5+.55,0,1):1,we=L.sun?sn(1-Math.sin(Ot)*2.2,0,1)*qt:0,De=L.walk?$e(c,bt.k):L.y||0,xs=L.R*1.25+6;g.position.set(Kt[0]*90,Kt[1]*90+De,Kt[2]*90),g.target.position.set(0,De,0),g.target.updateMatrixWorld(),g.color.copy(bi("#fff6e6","#ff9b4a",we)),g.intensity=2.7*qt;let Jn=g.shadow.camera;Jn.left=Jn.bottom=-xs,Jn.right=Jn.top=xs,Jn.near=10,Jn.far=190,Jn.updateProjectionMatrix(),w.intensity=.8+.4*qt,w.color.copy(bi("#5f83a8","#dcebf5",qt)),S.environment=qt>.3?k:G,S.environmentIntensity=L.walk?.75:qt>.3?.5+.3*qt:1.6,S.userData.night=qt<=.3,L.walk?(w.intensity=2.3,w.color.set("#fff4e6"),w.groundColor.set("#d9c9b0")):w.groundColor.set("#8c8468");let jr=sn(1-qt*1.5,0,1);_.glass.emissiveIntensity=1.5*jr,_.glass2.emissiveIntensity=.16*jr,_.lamp.emissiveIntensity=.4+2.4*jr,_.shop.emissiveIntensity=.35+1.2*jr;let Sd=W?"#cfdcd8":bi(bi("#0d2036","#6fa3cf",qt),"#6b7fa3",we*.5),Qr=W?"#eef2ec":bi(bi("#3a5268","#e6eef0",qt),"#f0b27a",we*.8);I(Sd,Qr),S.fog.color.copy(Qr instanceof Jt?Qr:new Jt(Qr)),S.fog.near=W?60:62,S.fog.far=W?120:150,m.shadowMap.needsUpdate=!0}function Wt(){let C=$t[ee],L=R.aspect,W=R.fov*Nn/2,yt=Math.atan(Math.tan(W)*L);return C.R/Math.sin(Math.min(W,yt))*(L<1?.86:.9)}function jt(){let C=$t[ee].walk;R.fov=C?sn(76/Math.sqrt(Math.min(1.5,R.aspect)),62,80):34,R.near=C?.07:.3,R.updateProjectionMatrix()}function he(){let C=_n.getBoundingClientRect();C.width<2||(ki=C.width,E=C.height,m.setSize(ki,E,!1),R.aspect=ki/E,jt(),Y.r=Wt()*j,Nt(2))}function Ht(){Qe=0;let C=0,L=ns?1:b?.4:.085;for(let Ct in K){let Mt=Y[Ct]-K[Ct];Math.abs(Mt)>.004?(K[Ct]+=Mt*L,C=1):K[Ct]=Y[Ct]}if(Math.abs(Se-Re)>.5){let Ct=Se-Re;Re+=ns?Ct:Math.sign(Ct)*Math.min(Math.abs(Ct),Math.max(b?14:3,Math.abs(Ct)*(b?.16:.07))),Tt(Re),C=1,$t[ee].time&&Me()}else Re!==Se&&(Re=Se,Tt(Re),C=1);let W=$t[ee].gap||0;H.forEach((Ct,Mt)=>{let Ot=Ct[1]*W,ue=Ot-Ct[0];Math.abs(ue)>.01?(Ct[0]+=ns?ue:ue*(b?.4:.1),C=1,m.shadowMap.needsUpdate=!0):Ct[0]=Ot,J[Mt].position.y=Ct[0],pt[Mt]&&(pt[Mt].position.y=Ct[0])}),vt.visible&&(ft.position.y=tt+H[c.floors+1][0]),Ue&&!al&&!b&&(Y.a+=.1,C=1);let yt=K.a*Nn,Rt=K.p*Nn;R.position.set(K.x+Math.sin(yt)*Math.cos(Rt)*K.r,K.y+Math.sin(Rt)*K.r,K.z+Math.cos(yt)*Math.cos(Rt)*K.r),$t[ee].cut||(R.position.y=Math.max(.7,R.position.y)),R.lookAt(K.x,K.y,K.z),$t[ee].walk&&yd(performance.now())&&(C=1),U.position.copy(R.position),m.render(S,R),Fe(),(C||--pn>0)&&(Qe=requestAnimationFrame(Ht))}let oe=new it;function Fe(){let C=[],L=Math.abs(K.r-Y.r)<2&&Math.abs(K.a-Y.a)<25;for(let W of It){oe.set(...W.p).project(R);let yt=(oe.x+1)/2*ki,Rt=(1-oe.y)/2*E;W.w||=W.e.offsetWidth;let Ct=W.w/2+4,Mt=!L||oe.z>1||yt<Ct||yt>ki-Ct||Rt<18||Rt>E-14||C.some(Ot=>Math.abs(Ot[0]-yt)<Ot[2]+Ct&&Math.abs(Ot[1]-Rt)<30);W.e.style.opacity=Mt?0:1,Mt||C.push([yt,Rt,Ct]),W.e.style.transform=`translate(${yt.toFixed(1)}px,${Rt.toFixed(1)}px) translate(-50%,-50%)`}}let Me=()=>{};function Te(C){let L=(C||[]).filter(W=>W&&W[1]);return L.length?zt("dl",{},L.map(([W,yt,Rt])=>zt("div",{},zt("dt",{},Rt&&zt("i",{style:"background:"+Rt}),W),zt("dd",{},yt)))):""}let Ye=(C,L,W,yt,Rt,Ct)=>{let Mt=zt("input",{type:"range",min:C,max:L,step:yt,value:W,"aria-label":Ct,oninput:()=>{rn(),Ot(),Rt(+Mt.value)}}),Ot=()=>Mt.style.setProperty("--p",(Mt.value-C)/(L-C)*100+"%");return Ot(),Mt.set=ue=>{Mt.value=ue,Ot()},Mt};function Bt(C,L){ee=sn(C,0,$t.length-1);let W=$t[ee];yn.textContent=W.h,is.textContent=W.t,[...vn.children].forEach((Mt,Ot)=>{Mt.setAttribute("aria-selected",Ot===ee),Mt.tabIndex=Ot===ee?0:-1});let yt=vn.children[ee];vn.scrollTo({left:yt.offsetLeft-vn.clientWidth/2+yt.offsetWidth/2,behavior:ns||L?"auto":"smooth"}),on.disabled=!ee,Fn.textContent=ee+1<$t.length?i("\u09AA\u09B0\u09C7: ","Next: ")+$t[ee+1].n:i("\u09B6\u09C1\u09B0\u09C1 \u09A5\u09C7\u0995\u09C7 \u09A6\u09C7\u0996\u09C1\u09A8","Start again"),Xe.replaceChildren(),It=(W.L||[]).filter(Boolean).map(Mt=>{let Ot=zt("span",{c:Mt[4]?"b":""},Mt[3]);return Xe.append(Ot),{p:Mt.slice(0,3),e:Ot,o:Mt[4]||0}}).sort((Mt,Ot)=>Ot.o-Mt.o);let Rt=(W.pics||[]).flatMap(Ie),Ct=W.sun?[]:[Te(W.facts)];if(Me=()=>{},W.time){let Mt=zt("b",{c:"t3d"}),Ot=zt("span"),ue=Ye(0,Ut,0,1,Kt=>{Se=Kt,Re=Kt,Tt(Kt),Me(),Nt(2)},i("\u09B8\u09AE\u09AF\u09BC","Time"));Me=()=>{let Kt=Lc(Re,c.floors);Mt.textContent=n?Kt.t[1]:Kt.t[0],Ot.textContent=Pt(Re),(document.activeElement!==ue||Ue)&&ue.set(Re)},Ct.push(zt("div",{c:"t3r"},Mt,Ot,ue)),Re=0,Se=(e.shot||ns,Ut)}else if(W.sun){let Mt=zt("span"),Ot=Kt=>{let qt=Math.round(Kt%1*60),we=Math.floor(Kt);return i(`${we<6?"\u09B0\u09BE\u09A4":we<12?"\u09B8\u0995\u09BE\u09B2":we<15?"\u09A6\u09C1\u09AA\u09C1\u09B0":we<18?"\u09AC\u09BF\u0995\u09BE\u09B2":we<20?"\u09B8\u09A8\u09CD\u09A7\u09CD\u09AF\u09BE":"\u09B0\u09BE\u09A4"} ${r(we%12||12)}\u099F\u09BE${qt?" "+r(qt):""}`,`${we%12||12}${qt?":"+String(qt).padStart(2,"0"):""} ${we<12?"am":"pm"}`)},ue=Ye(6,21,Gt.v,.5,Kt=>{Gt.v=Kt,Mt.textContent=Ot(Kt),Ft(Kt),Nt(2)},i("\u09A6\u09BF\u09A8\u09C7\u09B0 \u09B8\u09AE\u09AF\u09BC","Time of day"));Mt.textContent=Ot(Gt.v),Ct.push(zt("div",{c:"t3r"},Mt,ue),Te(W.facts)),W.feat.length&&Ct.push(zt("ul",{},W.feat.map(Kt=>zt("li",{},Kt))))}else W.walk?Ct.push(_d()):W.share&&Ct.push(O?zt("p",{c:"t3k"},[["free",i("\u0996\u09BE\u09B2\u09BF","Free")],["hold",i("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold")],["sold",i("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")]].map(([Mt,Ot])=>zt("span",{},zt("i",{style:"background:"+Q[Mt]}),Ot))):"",Ze);if(W.time||(Re=Se=W.day??Ut),Rt.length&&Ct.push(zt("div",{c:"t3i"},Rt.map(Mt=>zt("button",{type:"button",onclick:()=>bd(Mt)},zt("img",{src:Mt.src,alt:i({land:"\u099C\u09AE\u09BF\u09B0 \u099B\u09AC\u09BF",top:"\u0989\u09AA\u09B0 \u09A5\u09C7\u0995\u09C7 \u099C\u09AE\u09BF",front:"\u09AD\u09AC\u09A8\u09C7\u09B0 \u099B\u09AC\u09BF",plan:"\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09A8\u0995\u09B6\u09BE"}[Mt.k],{land:"Photo of the land",top:"Land from above",front:"Picture of the building",plan:"Floor plan"}[Mt.k]),loading:"lazy"}))))),W.id==="land"&&/^-?\d{1,2}\.\d+,\s*-?\d{1,3}\.\d+$/.test(t.map||"")&&Ct.push(zt("a",{href:"https://www.google.com/maps?q="+t.map.replace(/\s/g,""),target:"_blank",rel:"noopener"},i("\u09AE\u09CD\u09AF\u09BE\u09AA\u09C7 \u099C\u09BE\u09AF\u09BC\u0997\u09BE\u099F\u09BF \u09A6\u09C7\u0996\u09C1\u09A8","See the place on a map"))),W.fine&&Ct.push(zt("p",{c:"t3e"},W.fine)),Un.replaceChildren(...Ct.filter(Boolean)),Un.scrollTop=0,ge.hidden=!W.walk,ln.classList.toggle("wk",!!W.walk),jt(),W.walk&&(Ct.length,Bn<0&&Jr(bt.f,bt.k)),j=1,Object.assign(Y,{a:K.a+((W.a-K.a+540)%360-180),p:W.p,y:(W.y||0)+(p&&!W.studio&&!W.cut?W.R*.13:0),x:0,z:W.cut?c.pl/4:W.studio||W.fence?0:W.id==="roof"||W.plate?c.bz:0}),Y.r=Wt(),(L||ns)&&Object.assign(K,Y),Tt(Re),Ft(W.sun?Gt.v:10),Me(),W.walk){let Mt=Math.max(0,c.rooms.findIndex(Ot=>Ot.t==="foyer"));bt.at=Mt,bt.path=[],zi(Mt,null,1),Ue&&Md()}e.onstep?.(W.id),Nt(3)}let Ze=zt("div",{c:"t3h"});function ye(C){st=C,lt();let L=y[C],W=L?.r,yt=W?.status||"free";if(!L)return Ze.replaceChildren(),Nt();let Rt=i(`${r(L.k+1)} \u09A4\u09B2\u09BE, \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ${L.f.u}`,`Level ${L.k+1}, flat ${L.f.u}`),Ct=!O||W&&yt!=="sold";Ze.replaceChildren(zt("b",{c:"t3d"},Rt),Te([[i("\u09B8\u09BE\u0987\u099C","Size"),W?.size?i(W.size,String(W.size).replace(/[০-৯]/g,Mt=>pd.indexOf(Mt)).replace("\u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F","sq ft")):a(c.size)+i(" \u09AC\u09B0\u09CD\u0997\u09AB\u09C1\u099F"," sq ft")],[i("\u09A6\u09BF\u0995","Side"),L.f.back?i("\u09AA\u09C7\u099B\u09A8\u09C7","Back"):i("\u09B8\u09BE\u09AE\u09A8\u09C7, \u09B0\u09BE\u09B8\u09CD\u09A4\u09BE\u09B0 \u09A6\u09BF\u0995\u09C7","Front, facing the road")],W?.price&&t.cost&&[i("\u09A6\u09BE\u09AE","Price"),l(+W.price)],O&&[i("\u0985\u09AC\u09B8\u09CD\u09A5\u09BE","Status"),W?{free:i("\u0996\u09BE\u09B2\u09BF","Free"),hold:i("\u0995\u09A5\u09BE \u099A\u09B2\u099B\u09C7","On hold"),sold:i("\u09A8\u09C7\u0993\u09AF\u09BC\u09BE \u09B9\u09AF\u09BC\u09C7\u099B\u09C7","Taken")}[yt]||i("\u0996\u09BE\u09B2\u09BF","Free"):i("\u09A4\u09BE\u09B2\u09BF\u0995\u09BE\u09AF\u09BC \u09A8\u09C7\u0987","Not listed")]]),zt("button",{type:"button",c:"t3a",onclick:()=>{rn(),Jr(y[C].f.i,y[C].k),Bt($t.findIndex(Mt=>Mt.id==="walk"))}},i("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F\u09C7\u09B0 \u09AD\u09C7\u09A4\u09B0\u09C7 \u09B9\u09BE\u0981\u099F\u09C1\u09A8","Walk inside this flat")),Ct&&e.onflat?zt("button",{type:"button",c:"t3a p",onclick:()=>e.onflat(Rt)},i("\u098F\u0987 \u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F \u09A8\u09BF\u09AF\u09BC\u09C7 \u0995\u09A5\u09BE \u09AC\u09B2\u09C1\u09A8","Ask about this flat")):""),wi&&Un.scrollTo({top:Ze.offsetTop-Un.offsetTop,behavior:"smooth"}),Nt()}let wi=!ns,bt={f:0,k:Lt,x:0,z:0,a:0,p:-4,at:0,path:[],end:null},En=new tn;En.visible=!1,P.add(En);let Bn=-1,kn=null,ge=zt("div",{c:"t3m",hidden:!0});_n.append(ge);let Oe=Mi(c),mn=C=>typeof C=="string"?Oe[+C[1]]:c.rooms[C],Ce=(C,L)=>{let W=c.F[bt.f];return[W.x+C,W.back?W.z+L:W.z-L]},We=(C,L)=>{let W=c.F[bt.f];return[C-W.x,W.back?L-W.z:W.z-L]},cn=[],ir=(C,L)=>Math.atan2(C,-L)/Nn;{for(let C of ts(c,c.F[0]).doors)C.q&&cn.push([c.rooms.indexOf(C.r),c.rooms.indexOf(C.q),C.ax==="u"?[(C.a+C.b)/2,C.at]:[C.at,(C.a+C.b)/2]]);Oe.forEach((C,L)=>cn.push(["b"+L,c.rooms.indexOf(C),[C.x+C.w/2+C.w*.155,0]]))}let md=C=>{if(typeof C=="string"){let qt=mn(C);return{u:qt.x+qt.w/2,v:-.55,l:[qt.x+qt.w/2,-9]}}let L=mn(C),W=cn.find(qt=>qt[0]===C)||cn.find(qt=>qt[1]===C),yt=L.w*L.h<7.5&&L.t!=="foyer",Rt=yt?.12:.5,Ct=(qt,we,De)=>we+Rt>De-Rt?(we+De)/2:sn(qt,we+Rt,De-Rt),Mt=L.t==="foyer"?[L.x+L.w/2,L.y+L.h-.6]:W?W[2]:[L.x,L.y],Ot=Ct(Mt[0],L.x,L.x+L.w),ue=Ct(Mt[1],L.y,L.y+L.h),Kt=L.t==="foyer"?[L.x+L.w/2,-3]:[Ot<L.x+L.w/2?L.x+L.w:L.x,ue<L.y+L.h/2?L.y+L.h:L.y].map((qt,we)=>qt*.62+(we?L.y+L.h/2:L.x+L.w/2)*.38);return yt?{u:sn(Mt[0],L.x+.12,L.x+L.w-.12),v:sn(Mt[1],L.y+.12,L.y+L.h-.12),l:[L.x+L.w/2+(L.x+L.w/2-Mt[0])*.5,L.y+L.h/2+(L.y+L.h/2-Mt[1])*.5]}:{u:Ot,v:ue,l:Kt}},gd=(C,L,W)=>{let yt=Ce(C,L),Rt=Ce(...W);return ir(Rt[0]-yt[0],Rt[1]-yt[1])},Oc=C=>typeof C=="string"?-17:-11;function zi(C,L,W){let yt=L||md(C),Rt=bt.at,Ct=new Map([[Rt,null]]),Mt=[Rt];for(;Mt.length;){let Kt=Mt.shift();if(Kt===C)break;for(let qt of cn)for(let[we,De]of[[qt[0],qt[1]],[qt[1],qt[0]]])we===Kt&&!Ct.has(De)&&(Ct.set(De,[Kt,qt[2]]),Mt.push(De))}let Ot=[],ue=C;for(;Ct.get(ue);)Ot.unshift(Ct.get(ue)[1]),ue=Ct.get(ue)[0];if(bt.at=C,bt.path=[...Ot,[yt.u,yt.v]].map(Kt=>Ce(...Kt)),bt.end=yt.l?gd(yt.u,yt.v,yt.l):null,W||ns){let Kt=bt.path.pop();bt.x=Kt[0],bt.z=Kt[1],bt.path=[],bt.end!==null&&(bt.a=bt.end),bt.end=null,bt.p=Oc(C)}xd(),Nt(3)}function Jr(C,L){if(bt.f=sn(C,0,c.F.length-1),bt.k=sn(L,1,c.floors),Bn!==bt.f&&(En.traverse(W=>W.geometry?.dispose?.()),En.clear(),En.add(el(_,c,c.F[bt.f],0,2.87,1)),Bn=bt.f,kn=ud(c,c.F[bt.f],W=>{rn(),zi(W)}),ge.replaceChildren(kn.svg)),En.position.y=$e(c,bt.k),$t[ee].walk){Tt(Re),Ft(10);let W=Math.max(0,c.rooms.findIndex(yt=>yt.t==="foyer"));bt.at=W,zi(W,null,1)}}let rl=zt("div",{c:"t3r2"});function xd(){[...rl.querySelectorAll("[data-r]")].forEach(L=>L.setAttribute("aria-pressed",L.dataset.r===String(bt.at)));let C=mn(bt.at);$t[ee].walk&&(yn.textContent=typeof bt.at=="string"?i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony"):te(C,bt.at,c.rooms))}function _d(){let C=zt("span"),L=c.floors>1&&Ye(1,c.floors,bt.k,1,W=>{bt.k=W,C.textContent=i(r(W+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+(W+1)),En.position.y=$e(c,W),Tt(Re),Ft(10),Nt(4)},i("\u0995\u09CB\u09A8 \u09A4\u09B2\u09BE","Level"));return C.textContent=i(r(bt.k+1)+" \u09A4\u09B2\u09BE \u09A5\u09C7\u0995\u09C7","From level "+(bt.k+1)),rl.replaceChildren(zt("div",{c:"t3q"},c.rooms.map((W,yt)=>W.t!=="corr"&&zt("button",{type:"button","data-r":yt,onclick:()=>{rn(),zi(yt)}},te(W,yt,c.rooms))),Oe.map((W,yt)=>zt("button",{type:"button","data-r":"b"+yt,onclick:()=>{rn(),zi("b"+yt)}},i("\u09AC\u09BE\u09B0\u09BE\u09A8\u09CD\u09A6\u09BE","Balcony")+(Oe.length>1?" "+r(yt+1):"")))),L&&zt("div",{c:"t3r"},C,L),c.F.length>1&&zt("div",{c:"t3q"},c.F.map((W,yt)=>zt("button",{type:"button","aria-pressed":yt===bt.f,onclick:Rt=>{rn(),Jr(yt,bt.k),[...Rt.target.parentNode.children].forEach((Ct,Mt)=>Ct.setAttribute("aria-pressed",Mt===yt))}},i("\u09AB\u09CD\u09B2\u09CD\u09AF\u09BE\u099F ","Flat ")+W.u)))),rl}let Bc=0;function yd(C){let L=Math.min(.08,(C-Bc)/1e3||.016);Bc=C;let W=0,yt=(Ct,Mt)=>{let Ot=(Ct-bt.a+540)%360-180;return bt.a+=Math.abs(Ot)<.3?Ot:Ot*Math.min(1,L*Mt),Math.abs(Ot)>.3};if(bt.path.length){let[Ct,Mt]=bt.path[0],Ot=Ct-bt.x,ue=Mt-bt.z,Kt=Math.hypot(Ot,ue),qt=2.3*L;Kt<=qt?(bt.x=Ct,bt.z=Mt,bt.path.shift()):(bt.x+=Ot/Kt*qt,bt.z+=ue/Kt*qt,Kt>.25&&yt(ir(Ot,ue),5)),W=1}else bt.end!==null&&(bt.p+=(Oc(bt.at)-bt.p)*.1,yt(bt.end,5)||(bt.end=null),W=1);R.position.set(bt.x,$e(c,bt.k)+1.58,bt.z+c.bz);let Rt=Math.cos(bt.p*Nn);if(R.lookAt(bt.x+Math.sin(bt.a*Nn)*Rt,R.position.y+Math.sin(bt.p*Nn),bt.z+c.bz-Math.cos(bt.a*Nn)*Rt),kn){let[Ct,Mt]=We(bt.x,bt.z);kn.set(Ct,Mt,bt.a)}return W}function vd(C){let L=T.getBoundingClientRect(),W=new Ws;W.setFromCamera(new le((C.clientX-L.left)/L.width*2-1,1-(C.clientY-L.top)/L.height*2),R);let yt=W.ray.origin,Rt=W.ray.direction,Ct=$e(c,bt.k);if(Rt.y>-.03)return;let Mt=(Ct-yt.y)/Rt.y,[Ot,ue]=We(yt.x+Rt.x*Mt,yt.z+Rt.z*Mt-c.bz),Kt=c.rooms.findIndex(De=>Ot>De.x&&Ot<De.x+De.w&&ue>De.y&&ue<De.y+De.h);if(Kt<0)return;let qt=c.rooms[Kt],we=(De,xs,Jn)=>Jn-xs<1?(xs+Jn)/2:sn(De,xs+.45,Jn-.45);rn(),zi(Kt,{u:we(Ot,qt.x,qt.x+qt.w),v:we(ue,qt.y,qt.y+qt.h)})}let ri=new Map,al=!1,Kr=0,sr=0,ai=!1,kc=()=>ai||!p||e.free;T.addEventListener("pointerdown",C=>{ri.set(C.pointerId,[C.clientX,C.clientY]),sr=0,al=!0;try{T.setPointerCapture(C.pointerId)}catch{}if(ri.size===2){let[L,W]=[...ri.values()];Kr=Math.hypot(L[0]-W[0],L[1]-W[1])/j}}),T.addEventListener("pointermove",C=>{let L=ri.get(C.pointerId);if(!L)return;let W=C.clientX-L[0],yt=C.clientY-L[1];if(ri.set(C.pointerId,[C.clientX,C.clientY]),sr+=Math.abs(W)+Math.abs(yt),sr>6&&Ue&&rn(),ri.size===2){let[Rt,Ct]=[...ri.values()],Mt=Math.hypot(Rt[0]-Ct[0],Rt[1]-Ct[1]);j=sn(Kr?Mt/Kr:1,.4,1);let Ot=sn(1/Math.max(.01,Mt/(Kr*1)),.35,1.5);j=Ot,Y.r=Wt()*Ot}else if($t[ee].walk)bt.a-=W*.2,bt.path=[],bt.end=null,kc()&&(bt.p=sn(bt.p+yt*.16,-50,40));else{Y.a-=W*.32;let Rt=$t[ee];(kc()||Math.abs(W)<Math.abs(yt)*0)&&(Y.p=sn(Y.p+yt*.25,Rt.cut?-2:3,84)),K.a+=(Y.a-K.a)*.5}Nt(3)});let zc=C=>{let L=ri.get(C.pointerId);if(ri.delete(C.pointerId),al=ri.size>0,L&&sr<8&&$t[ee].share&&C.type==="pointerup"){let W=T.getBoundingClientRect(),yt=new Ws;yt.setFromCamera(new le((C.clientX-W.left)/W.width*2-1,1-(C.clientY-W.top)/W.height*2),R);let Rt=yt.intersectObject(X)[0];Rt&&(rn(),ye(Rt.instanceId))}else L&&sr<8&&$t[ee].walk&&C.type==="pointerup"&&vd(C)};T.addEventListener("pointerup",zc),T.addEventListener("pointercancel",zc),T.addEventListener("wheel",C=>{!ai&&!e.free&&!C.ctrlKey||(C.preventDefault(),j=sn(j*Math.exp(C.deltaY*.001),.3,1.5),Y.r=Wt()*j,Nt(3))},{passive:!1}),T.addEventListener("dblclick",()=>{j=j<.8?1:.55,Y.r=Wt()*j,Nt(3)}),vn.addEventListener("keydown",C=>{let L={ArrowRight:1,ArrowLeft:-1}[C.key];L&&(C.preventDefault(),rn(),Bt(ee+L),vn.children[ee].focus())});function ol(){On.textContent=Ue?i("\u09A5\u09BE\u09AE\u09BE\u09A8","Pause"):i("\u09A8\u09BF\u099C\u09C7 \u09A8\u09BF\u099C\u09C7 \u09A6\u09C7\u0996\u09BE\u09A8","Play the tour"),On.setAttribute("aria-pressed",!!Ue)}let Gc=()=>{if(ee+1>=$t.length)return rn();Bt(ee+1),Ue=setTimeout(Gc,$t[ee].walk?34e3:$t[ee].time?13e3:7500)};function Md(){let C=["dining","living","b","master","kitchen","bed"].map(yt=>yt==="b"?Oe.length?"b0":-1:c.rooms.findIndex(Rt=>Rt.t===yt)).filter(yt=>yt!==-1),L=0,W=()=>{!Ue||!$t[ee].walk||L>=C.length||(zi(C[L++]),setTimeout(W,5400))};setTimeout(W,1200)}function Vc(){ee===$t.length-1&&Bt(0),Ue=setTimeout(Gc,$t[ee].time?9e3:5500),ol(),Nt()}function rn(){Ue&&(clearTimeout(Ue),Ue=0,ol())}ol();let Hc=()=>{Yn.textContent=ai?i("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Exit full screen"):i("\u09AA\u09C1\u09B0\u09CB \u09AA\u09B0\u09CD\u09A6\u09BE","Full screen")};function ll(){ai=!ai,ln.classList.toggle("full",ai),document.documentElement.classList.toggle("t3lock",ai),ai?ln.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch(()=>{}),Hc(),setTimeout(he,60)}Hc();let Wc=()=>{!document.fullscreenElement&&ai&&ll()},$c=C=>{C.key==="Escape"&&ai&&!document.fullscreenElement&&ll()};document.addEventListener("fullscreenchange",Wc),addEventListener("keydown",$c);function bd(C){let L=zt("dialog",{c:"t3x"},zt("img",{src:C.src,alt:""}),zt("button",{type:"button",c:"t3a p",onclick:()=>L.close()},i("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close")));L.addEventListener("close",()=>L.remove()),L.addEventListener("click",W=>{W.target===L&&L.close()}),ln.append(L),L.showModal()}let Xc=new ResizeObserver(he),qc=new IntersectionObserver(C=>{Zn=C[0].isIntersecting,Zn?Nt(3):rn()});return Xc.observe(_n),qc.observe(_n),he(),Bt(Math.max(0,$t.findIndex(C=>C.id===e.step)),!0),{shape:c,steps:$t.map(C=>C.id),go:C=>Bt(typeof C=="string"?$t.findIndex(L=>L.id===C):C),play:Vc,day:C=>{Se=Re=C,Tt(C),Me(),Nt(3)},sun:C=>{Gt.v=C,Ft(C),Nt(3)},choose:ye,step:()=>$t[ee].id,walk:C=>zi(C),enter:Jr,eye:bt,shot(C,L=1200,W=800,yt){let Rt=ee,Ct=m.getPixelRatio(),Mt=$t.findIndex(ue=>ue.id===C);Bt(Mt<0?ee:Mt,!0),yt?.hour&&Ft(yt.hour),H.forEach(ue=>{ue[0]=ue[1]*($t[ee].gap||0)}),Re=Se,Tt(Re),m.setPixelRatio(1),m.setSize(L,W,!1),R.aspect=L/W,jt(),Y.r=Wt(),Object.assign(K,Y),cancelAnimationFrame(Qe),Qe=0,Ht(),m.render(S,R,1);let Ot=document.createElement("canvas");return Ot.width=L,Ot.height=W,Ot.getContext("2d").drawImage(T,0,0),m.setPixelRatio(Ct),he(),Bt(Rt,!0),Ot},destroy(){Zr=!0,rn(),cancelAnimationFrame(Qe),Xc.disconnect(),qc.disconnect(),document.removeEventListener("fullscreenchange",Wc),removeEventListener("keydown",$c),document.documentElement.classList.remove("t3lock"),S.traverse(C=>{C.geometry?.dispose?.()}),z.dispose(),m.dispose(),m.forceContextLoss?.(),ln.remove()}}}function mx(s,t,e={}){document.getElementById("t3css")||document.head.append(zt("style",{id:"t3css",textContent:Fc}));let n=e.lang==="en",i=(h,f)=>n?f:h,r=(t.imgs||[]).filter(h=>h.k==="draw"||h.k==="plan"),a=t.hid==="1"?[]:Nc(t,e.lang),o=h=>{let f=zt("div");return f.innerHTML=h.svg,f.firstChild},l=(h,f)=>{let x=zt("a",{href:URL.createObjectURL(h),download:f});document.body.append(x),x.click(),x.remove(),setTimeout(()=>URL.revokeObjectURL(x.href),2e4)},u="VPD-"+(t.nameEn||"noksha").replace(/[^\w]+/g,"-"),c=async(h,f)=>{let x=h.textContent;h.disabled=!0,h.textContent=i("\u09A4\u09C8\u09B0\u09BF \u09B9\u099A\u09CD\u099B\u09C7\u2026","Preparing\u2026");try{await f()}catch(_){console.error(_),h.textContent=i("\u09B9\u09B2\u09CB \u09A8\u09BE, \u0986\u09AC\u09BE\u09B0 \u099A\u09BE\u09AA\u09C1\u09A8","Failed, tap again"),setTimeout(()=>{h.textContent=x},2500),h.disabled=!1;return}h.textContent=x,h.disabled=!1};function d(h){let f=[...r,...a],x=1,_=zt("div",{c:"n3z"}),p=zt("b"),m=()=>{let w=f[h];x=1;let g=w.svg?o(w):zt("img",{src:w.src,alt:""});g.style.width="100%",_.replaceChildren(g),_.scrollTo(0,0),p.textContent=w.svg?`${w.no}  ${w.title}`:i("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing"),S.hidden=!w.svg},b=w=>{let g=_.firstChild,A=(_.scrollLeft+_.clientWidth/2)/_.scrollWidth,U=(_.scrollTop+_.clientHeight/2)/_.scrollHeight;x=sn(x*w,1,5),g.style.width=x*100+"%",_.scrollLeft=A*_.scrollWidth-_.clientWidth/2,_.scrollTop=U*_.scrollHeight-_.clientHeight/2},T=(w,g,A="",U)=>zt("button",{type:"button",c:"t3a "+A,onclick:g,"aria-label":U},w),S=T(i("\u099B\u09AC\u09BF \u09A8\u09BE\u09AE\u09BE\u09A8","Save image"),w=>c(w.target,async()=>{let g=f[h],A=await il(g.svg);l(await new Promise(U=>A.toBlob(U,"image/png")),`${u}-${g.no}.png`)})),R=zt("dialog",{c:"n3d"},zt("header",{},p,T(i("\u09AC\u09A8\u09CD\u09A7 \u0995\u09B0\u09C1\u09A8","Close"),()=>R.close())),_,zt("footer",{},T(i("\u0986\u0997\u09C7","Back"),()=>{h=(h+f.length-1)%f.length,m()}),T("\u2212",()=>b(1/1.5),"",i("\u099B\u09CB\u099F \u0995\u09B0\u09C1\u09A8","Zoom out")),T("+",()=>b(1.5),"",i("\u09AC\u09A1\u09BC \u0995\u09B0\u09C1\u09A8","Zoom in")),S,T(i("\u09AA\u09B0\u09C7","Next"),()=>{h=(h+1)%f.length,m()},"p")));R.addEventListener("close",()=>{R.remove(),document.documentElement.classList.remove("t3lock")}),document.body.append(R),R.showModal(),document.documentElement.classList.add("t3lock"),m(),innerWidth<700&&setTimeout(()=>{b(2.1),_.scrollLeft=0,_.scrollTop=0},60)}return s.replaceChildren(zt("div",{c:"n3g"},r.map((h,f)=>zt("button",{type:"button",onclick:()=>d(f)},zt("img",{src:h.src,alt:"",loading:"lazy"}),zt("span",{},i("\u09A6\u09C7\u0993\u09AF\u09BC\u09BE \u09A8\u0995\u09B6\u09BE","Uploaded drawing")))),a.map((h,f)=>zt("button",{type:"button",onclick:()=>d(r.length+f)},o(h),zt("span",{},h.title)))),a.length?zt("div",{c:"n3b"},zt("button",{type:"button",c:"n3p",onclick:h=>c(h.target,async()=>l(await Uc(a),u+".pdf"))},i("\u09B8\u09AC \u09A8\u0995\u09B6\u09BE PDF-\u098F \u09A8\u09BE\u09AE\u09BE\u09A8","Save all drawings as PDF"))):""),{list:a}}window.VPD3D={mount:px,gallery:mx,sheets:Nc,autoRooms:Pc,toCanvas:il,toPdf:Uc,ok:ux,parse:Zu,pub3:Ku,shape:Yr,walls:dd,IMG:Yu,RAIL:qu,ROOM:Qs};})();
