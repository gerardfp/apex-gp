(()=>{var Df=0,Xl=1,Uf=2;var Qh=1,Nf=2,ui=3,Ni=0,an=1,on=2,Di=0,Gs=1,ql=2,Yl=3,Zl=4,Ff=5,ns=100,Of=101,Bf=102,zf=103,kf=104,Vf=200,Gf=201,Hf=202,Wf=203,A1=204,T1=205,Xf=206,qf=207,Yf=208,Zf=209,$f=210,Jf=211,Kf=212,jf=213,Qf=214,E1=0,C1=1,R1=2,qs=3,I1=4,P1=5,L1=6,D1=7,tu=0,t2=1,e2=2,Ui=0,n2=1,i2=2,s2=3,r2=4,o2=5,a2=6,c2=7;var eu=300,Ys=301,Zs=302,U1=303,N1=304,xa=306,F1=1e3,rs=1001,O1=1002,xn=1003,l2=1004;var ho=1005;var qn=1006,Xa=1007;var os=1008;var gi=1009,nu=1010,iu=1011,Ur=1012,Zc=1013,as=1014,Yn=1015,Wr=1016,$c=1017,Jc=1018,$s=1020,su=35902,ru=1021,ou=1022,Nn=1023,au=1024,cu=1025,Hs=1026,Js=1027,Kc=1028,jc=1029,lu=1030,Qc=1031;var tl=1033,Oo=33776,Bo=33777,zo=33778,ko=33779,B1=35840,z1=35841,k1=35842,V1=35843,G1=36196,H1=37492,W1=37496,X1=37808,q1=37809,Y1=37810,Z1=37811,$1=37812,J1=37813,K1=37814,j1=37815,Q1=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,Vo=36492,rc=36494,oc=36495,hu=36283,ac=36284,cc=36285,lc=36286;var Go=2300,hc=2301,qa=2302,$l=2400,Jl=2401,Kl=2402;var h2=3200,u2=3201;var uu=0,f2=1,Li="",Ce="srgb",nr="srgb-linear",_a="linear",le="srgb";var As=7680;var jl=519,d2=512,p2=513,m2=514,fu=515,g2=516,x2=517,_2=518,y2=519,Ql=35044,du=35048;var th="300 es",di=2e3,Ho=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ya=Math.PI/180,uc=180/Math.PI;function ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function v2(i,t){return(i%t+t)%t}function Za(i,t,e){return(1-e)*i+e*t}function Mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],p=n[5],d=n[8],x=s[0],m=s[3],g=s[6],v=s[1],y=s[4],_=s[7],w=s[2],A=s[5],T=s[8];return r[0]=a*x+o*v+c*w,r[3]=a*m+o*y+c*A,r[6]=a*g+o*_+c*T,r[1]=l*x+h*v+f*w,r[4]=l*m+h*y+f*A,r[7]=l*g+h*_+f*T,r[2]=u*x+p*v+d*w,r[5]=u*m+p*y+d*A,r[8]=u*g+p*_+d*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,p=l*r-a*c,d=e*f+n*u+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/d;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($a.makeScale(t,e)),this}rotate(t){return this.premultiply($a.makeRotation(-t)),this}translate(t,e){return this.premultiply($a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$a=new qt;function pu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function M2(){let i=Wo("canvas");return i.style.display="block",i}var eh={};function Cr(i){i in eh||(eh[i]=!0,console.warn(i))}function S2(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function b2(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function w2(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=mi(i.r),i.g=mi(i.g),i.b=mi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Li?_a:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nh=[.64,.33,.3,.6,.15,.06],ih=[.2126,.7152,.0722],sh=[.3127,.329],rh=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[nr]:{primaries:nh,whitePoint:sh,transfer:_a,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:ih,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:nh,whitePoint:sh,transfer:le,toXYZ:rh,fromXYZ:oh,luminanceCoefficients:ih,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});var Ts,fc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=Wo("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},A2=0,Xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A2++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ja(s[a].image)):r.push(Ja(s[a]))}else r=Ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var T2=0,cn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rs,s=rs,r=qn,a=os,o=Nn,c=gi,l=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=ir(),this.name="",this.source=new Xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case F1:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case O1:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case F1:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case O1:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=eu;cn.DEFAULT_ANISOTROPY=1;var we=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],d=c[9],x=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(d+m)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(p+1)/2,w=(g+1)/2,A=(h+u)/4,T=(f+x)/4,I=(d+m)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=A/n,r=T/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=I/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-d)*(m-d)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(f-x)/v,this.z=(u-h)/v,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dc=class extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Xo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},qo=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var pc=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],p=r[a+1],d=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=d,t[e+3]=x;return}if(f!==x||c!==u||l!==p||h!==d){let m=1-o,g=c*u+l*p+h*d+f*x,v=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let w=Math.sqrt(y),A=Math.atan2(w,g*v);m=Math.sin(m*A)/w,o=Math.sin(o*A)/w}let _=o*v;if(c=c*m+u*_,l=l*m+p*_,h=h*m+d*_,f=f*m+x*_,m===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=w,l*=w,h*=w,f*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],p=r[a+2],d=r[a+3];return t[e]=o*d+h*f+c*p-l*u,t[e+1]=c*d+h*u+l*f-o*p,t[e+2]=l*d+h*p+o*u-c*f,t[e+3]=h*d-o*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),p=c(s/2),d=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*p*d,this._y=l*p*f-u*h*d,this._z=l*h*d+u*p*f,this._w=l*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+l*p*d,this._y=l*p*f-u*h*d,this._z=l*h*d-u*p*f,this._w=l*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-l*p*d,this._y=l*p*f+u*h*d,this._z=l*h*d+u*p*f,this._w=l*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-l*p*d,this._y=l*p*f+u*h*d,this._z=l*h*d-u*p*f,this._w=l*h*f+u*p*d;break;case"YZX":this._x=u*h*f+l*p*d,this._y=l*p*f+u*h*d,this._z=l*h*d-u*p*f,this._w=l*h*f-u*p*d;break;case"XZY":this._x=u*h*f-l*p*d,this._y=l*p*f-u*h*d,this._z=l*h*d+u*p*f,this._w=l*h*f+u*p*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new L,ah=new Oi,xi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uo.copy(n.boundingBox)),uo.applyMatrix4(t.matrixWorld),this.union(uo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),fo.subVectors(this.max,Sr),Es.subVectors(t.a,Sr),Cs.subVectors(t.b,Sr),Rs.subVectors(t.c,Sr),Ti.subVectors(Cs,Es),Ei.subVectors(Rs,Cs),$i.subVectors(Es,Rs);let e=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-$i.z,$i.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,$i.z,0,-$i.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-$i.y,$i.x,0];return!ja(e,Es,Cs,Rs,fo)||(e=[1,0,0,0,1,0,0,0,1],!ja(e,Es,Cs,Rs,fo))?!1:(po.crossVectors(Ti,Ei),e=[po.x,po.y,po.z],ja(e,Es,Cs,Rs,fo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},oi=[new L,new L,new L,new L,new L,new L,new L,new L],Ln=new L,uo=new xi,Es=new L,Cs=new L,Rs=new L,Ti=new L,Ei=new L,$i=new L,Sr=new L,fo=new L,po=new L,Ji=new L;function ja(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),c=t.dot(Ji),l=e.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var E2=new xi,br=new L,Qa=new L,cs=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):E2.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(Qa)),this.expandByPoint(br.copy(t.center).sub(Qa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new L,t1=new L,mo=new L,Ci=new L,e1=new L,go=new L,n1=new L,mc=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){t1.copy(t).add(e).multiplyScalar(.5),mo.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(t1);let r=t.distanceTo(e)*.5,a=-this.direction.dot(mo),o=Ci.dot(this.direction),c=-Ci.dot(mo),l=Ci.lengthSq(),h=Math.abs(1-a*a),f,u,p,d;if(h>0)if(f=a*c-o,u=a*o-c,d=r*h,f>=0)if(u>=-d)if(u<=d){let x=1/h;f*=x,u*=x,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-d?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=d?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(t1).addScaledVector(mo,u),p}intersectSphere(t,e){ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){e1.subVectors(e,t),go.subVectors(n,t),n1.crossVectors(e1,go);let a=this.direction.dot(n1),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ci.subVectors(this.origin,t);let c=o*this.direction.dot(go.crossVectors(Ci,go));if(c<0)return null;let l=o*this.direction.dot(e1.cross(Ci));if(l<0||c+l>a)return null;let h=-o*Ci.dot(n1);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class i{constructor(t,e,n,s,r,a,o,c,l,h,f,u,p,d,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,p,d,x,m)}set(t,e,n,s,r,a,o,c,l,h,f,u,p,d,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=d,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Is.setFromMatrixColumn(t,0).length(),r=1/Is.setFromMatrixColumn(t,1).length(),a=1/Is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,d=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+d*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=d+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,d=l*h,x=l*f;e[0]=u+x*o,e[4]=d*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-d,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,d=l*h,x=l*f;e[0]=u-x*o,e[4]=-a*f,e[8]=d+p*o,e[1]=p+d*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*f,d=o*h,x=o*f;e[0]=c*h,e[4]=d*l-p,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=p*l-d,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,d=o*c,x=o*l;e[0]=c*h,e[4]=x-u*f,e[8]=d*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*f+d,e[10]=u-x*f}else if(t.order==="XZY"){let u=a*c,p=a*l,d=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=a*h,e[9]=p*f-d,e[2]=d*f-p,e[6]=o*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(C2,t,R2)}lookAt(t,e,n){let s=this.elements;return mn.subVectors(t,e),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),Ri.crossVectors(n,mn),Ri.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),Ri.crossVectors(n,mn)),Ri.normalize(),xo.crossVectors(mn,Ri),s[0]=Ri.x,s[4]=xo.x,s[8]=mn.x,s[1]=Ri.y,s[5]=xo.y,s[9]=mn.y,s[2]=Ri.z,s[6]=xo.z,s[10]=mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],p=n[13],d=n[2],x=n[6],m=n[10],g=n[14],v=n[3],y=n[7],_=n[11],w=n[15],A=s[0],T=s[4],I=s[8],S=s[12],M=s[1],C=s[5],D=s[9],U=s[13],B=s[2],W=s[6],V=s[10],q=s[14],z=s[3],et=s[7],ct=s[11],pt=s[15];return r[0]=a*A+o*M+c*B+l*z,r[4]=a*T+o*C+c*W+l*et,r[8]=a*I+o*D+c*V+l*ct,r[12]=a*S+o*U+c*q+l*pt,r[1]=h*A+f*M+u*B+p*z,r[5]=h*T+f*C+u*W+p*et,r[9]=h*I+f*D+u*V+p*ct,r[13]=h*S+f*U+u*q+p*pt,r[2]=d*A+x*M+m*B+g*z,r[6]=d*T+x*C+m*W+g*et,r[10]=d*I+x*D+m*V+g*ct,r[14]=d*S+x*U+m*q+g*pt,r[3]=v*A+y*M+_*B+w*z,r[7]=v*T+y*C+_*W+w*et,r[11]=v*I+y*D+_*V+w*ct,r[15]=v*S+y*U+_*q+w*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],d=t[3],x=t[7],m=t[11],g=t[15];return d*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*p-n*c*p)+x*(+e*c*p-e*l*u+r*a*u-s*a*p+s*l*h-r*c*h)+m*(+e*l*f-e*o*p-r*a*f+n*a*p+r*o*h-n*l*h)+g*(-s*o*h-e*c*f+e*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],d=t[12],x=t[13],m=t[14],g=t[15],v=f*m*l-x*u*l+x*c*p-o*m*p-f*c*g+o*u*g,y=d*u*l-h*m*l-d*c*p+a*m*p+h*c*g-a*u*g,_=h*x*l-d*f*l+d*o*p-a*x*p-h*o*g+a*f*g,w=d*f*c-h*x*c-d*o*u+a*x*u+h*o*m-a*f*m,A=e*v+n*y+s*_+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return t[0]=v*T,t[1]=(x*u*r-f*m*r-x*s*p+n*m*p+f*s*g-n*u*g)*T,t[2]=(o*m*r-x*c*r+x*s*l-n*m*l-o*s*g+n*c*g)*T,t[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*p-n*c*p)*T,t[4]=y*T,t[5]=(h*m*r-d*u*r+d*s*p-e*m*p-h*s*g+e*u*g)*T,t[6]=(d*c*r-a*m*r-d*s*l+e*m*l+a*s*g-e*c*g)*T,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*p+e*c*p)*T,t[8]=_*T,t[9]=(d*f*r-h*x*r-d*n*p+e*x*p+h*n*g-e*f*g)*T,t[10]=(a*x*r-d*o*r+d*n*l-e*x*l-a*n*g+e*o*g)*T,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*p-e*o*p)*T,t[12]=w*T,t[13]=(h*x*s-d*f*s+d*n*u-e*x*u-h*n*m+e*f*m)*T,t[14]=(d*o*s-a*x*s-d*n*c+e*x*c+a*n*m-e*o*m)*T,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*u+e*o*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,p=r*h,d=r*f,x=a*h,m=a*f,g=o*f,v=c*l,y=c*h,_=c*f,w=n.x,A=n.y,T=n.z;return s[0]=(1-(x+g))*w,s[1]=(p+_)*w,s[2]=(d-y)*w,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(u+g))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(d+y)*T,s[9]=(m-v)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Is.set(s[0],s[1],s[2]).length(),a=Is.set(s[4],s[5],s[6]).length(),o=Is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);let l=1/r,h=1/a,f=1/o;return Dn.elements[0]*=l,Dn.elements[1]*=l,Dn.elements[2]*=l,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=f,Dn.elements[9]*=f,Dn.elements[10]*=f,e.setFromRotationMatrix(Dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=di){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),p,d;if(o===di)p=-(a+r)/(a-r),d=-2*a*r/(a-r);else if(o===Ho)p=-a/(a-r),d=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=d,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=di){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*l,p=(n+s)*h,d,x;if(o===di)d=(a+r)*f,x=-2*f;else if(o===Ho)d=r*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=x,c[14]=-d,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Is=new L,Dn=new xe,C2=new L(0,0,0),R2=new L(1,1,1),Ri=new L,xo=new L,mn=new L,ch=new xe,lh=new Oi,Zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ch.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ch,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lh.setFromEuler(this),this.setFromQuaternion(lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},I2=0,hh=new L,Ps=new Oi,ci=new xe,_o=new L,wr=new L,P2=new L,L2=new Oi,uh=new L(1,0,0),fh=new L(0,1,0),dh=new L(0,0,1),ph={type:"added"},D2={type:"removed"},Ls={type:"childadded",child:null},i1={type:"childremoved",child:null},Le=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Zn,n=new Oi,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new qt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(fh,t)}rotateZ(t){return this.rotateOnAxis(dh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(fh,t)}translateZ(t){return this.translateOnAxis(dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_o.copy(t):_o.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(wr,_o,this.up):ci.lookAt(_o,wr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(ci),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(D2),i1.child=t,this.dispatchEvent(i1),i1.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,P2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,L2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),d=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Le.DEFAULT_UP=new L(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=new L,li=new L,s1=new L,hi=new L,Ds=new L,Us=new L,mh=new L,r1=new L,o1=new L,a1=new L,c1=new we,l1=new we,h1=new we,is=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),li.subVectors(n,e),s1.subVectors(t,e);let a=Un.dot(Un),o=Un.dot(li),c=Un.dot(s1),l=li.dot(li),h=li.dot(s1),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,d=(a*h-o*c)*u;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(o,hi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return c1.setScalar(0),l1.setScalar(0),h1.setScalar(0),c1.fromBufferAttribute(t,e),l1.fromBufferAttribute(t,n),h1.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(c1,r.x),a.addScaledVector(l1,r.y),a.addScaledVector(h1,r.z),a}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),li.subVectors(t,e),Un.cross(li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Un.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ds.subVectors(s,n),Us.subVectors(r,n),r1.subVectors(t,n);let c=Ds.dot(r1),l=Us.dot(r1);if(c<=0&&l<=0)return e.copy(n);o1.subVectors(t,s);let h=Ds.dot(o1),f=Us.dot(o1);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Ds,a);a1.subVectors(t,r);let p=Ds.dot(a1),d=Us.dot(a1);if(d>=0&&p<=d)return e.copy(r);let x=p*l-c*d;if(x<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Us,o);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return mh.subVectors(r,s),o=(f-h)/(f-h+(p-d)),e.copy(s).addScaledVector(mh,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(n).addScaledVector(Ds,a).addScaledVector(Us,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},yo={h:0,s:0,l:0};function u1(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=v2(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=u1(a,r,t+1/3),this.g=u1(a,r,t),this.b=u1(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ee.fromWorkingColorSpace(Xe.copy(this),t),Math.round(qe(Xe.r*255,0,255))*65536+Math.round(qe(Xe.g*255,0,255))*256+Math.round(qe(Xe.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Ce){ee.fromWorkingColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(yo);let n=Za(Ii.h,yo.h,e),s=Za(Ii.s,yo.s,e),r=Za(Ii.l,yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Gt;Gt.NAMES=mu;var U2=0,ls=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=ir(),this.name="",this.blending=Gs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=A1,this.blendDst=T1,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Gs&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==A1&&(n.blendSrc=this.blendSrc),this.blendDst!==T1&&(n.blendDst=this.blendDst),this.blendEquation!==ns&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ae=class extends ls{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=tu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new L,vo=new ft,Ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=rn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=rn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=rn(e,this.array),n=rn(n,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ql&&(t.usage=this.usage),t}};var Zo=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $o=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},N2=0,An=new xe,f1=new Le,Ns=new L,gn=new xi,Ar=new xi,Fe=new L,de=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:N2++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pu(t)?$o:Zo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return f1.lookAt(t),f1.updateMatrix(),this.applyMatrix4(f1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(gn.min,Ar.min),gn.expandByPoint(Fe),Fe.addVectors(gn.max,Ar.max),gn.expandByPoint(Fe)):(gn.expandByPoint(Ar.min),gn.expandByPoint(Ar.max))}gn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Fe.fromBufferAttribute(o,l),c&&(Ns.fromBufferAttribute(t,l),Fe.add(Ns)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new L,c[I]=new L;let l=new L,h=new L,f=new L,u=new ft,p=new ft,d=new ft,x=new L,m=new L;function g(I,S,M){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),u.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),d.fromBufferAttribute(r,M),h.sub(l),f.sub(l),p.sub(u),d.sub(u);let C=1/(p.x*d.y-d.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(d.y).addScaledVector(f,-p.y).multiplyScalar(C),m.copy(f).multiplyScalar(p.x).addScaledVector(h,-d.x).multiplyScalar(C),o[I].add(x),o[S].add(x),o[M].add(x),c[I].add(m),c[S].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,S=v.length;I<S;++I){let M=v[I],C=M.start,D=M.count;for(let U=C,B=C+D;U<B;U+=3)g(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new L,_=new L,w=new L,A=new L;function T(I){w.fromBufferAttribute(s,I),A.copy(w);let S=o[I];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(A,S);let C=_.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,C)}for(let I=0,S=v.length;I<S;++I){let M=v[I],C=M.start,D=M.count;for(let U=C,B=C+D;U<B;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,f=new L;if(t)for(let u=0,p=t.count;u<p;u+=3){let d=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,d),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,d=0;for(let x=0,m=c.length;x<m;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let g=0;g<h;g++)u[d++]=l[p++]}return new Ke(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gh=new xe,Ki=new mc,Mo=new cs,xh=new L,So=new L,bo=new L,wo=new L,d1=new L,Ao=new L,_h=new L,To=new L,ce=class extends Le{constructor(t=new de,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ao.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(d1.fromBufferAttribute(f,t),a?Ao.addScaledVector(d1,h):Ao.addScaledVector(d1.sub(e),h))}e.add(Ao)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),Ki.copy(t.ray).recast(t.near),!(Mo.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(Mo,xh)===null||Ki.origin.distanceToSquared(xh)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Ki.copy(t.ray).applyMatrix4(gh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ki)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,x=u.length;d<x;d++){let m=u[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,w=y;_<w;_+=3){let A=o.getX(_),T=o.getX(_+1),I=o.getX(_+2);s=Eo(this,g,t,n,l,h,f,A,T,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=Eo(this,a,t,n,l,h,f,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let d=0,x=u.length;d<x;d++){let m=u[d],g=a[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,w=y;_<w;_+=3){let A=_,T=_+1,I=_+2;s=Eo(this,g,t,n,l,h,f,A,T,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let m=d,g=x;m<g;m+=3){let v=m,y=m+1,_=m+2;s=Eo(this,a,t,n,l,h,f,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function F2(i,t,e,n,s,r,a,o){let c;if(t.side===an?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===Ni,o),c===null)return null;To.copy(o),To.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(To);return l<e.near||l>e.far?null:{distance:l,point:To.clone(),object:i}}function Eo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,So),i.getVertexPosition(c,bo),i.getVertexPosition(l,wo);let h=F2(i,t,e,n,So,bo,wo,_h);if(h){let f=new L;is.getBarycoord(_h,So,bo,wo,f),s&&(h.uv=is.getInterpolatedAttribute(s,o,c,l,f,new ft)),r&&(h.uv1=is.getInterpolatedAttribute(r,o,c,l,f,new ft)),a&&(h.normal=is.getInterpolatedAttribute(a,o,c,l,f,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new L,materialIndex:0};is.getNormal(So,bo,wo,u.normal),h.face=u,h.barycoord=f}return h}var Be=class i extends de{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,n,e,t,a,r,0),d("z","y","x",1,-1,n,e,-t,a,r,1),d("x","z","y",1,1,t,n,e,s,a,2),d("x","z","y",1,-1,t,n,-e,s,a,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(f,2));function d(x,m,g,v,y,_,w,A,T,I,S){let M=_/T,C=w/I,D=_/2,U=w/2,B=A/2,W=T+1,V=I+1,q=0,z=0,et=new L;for(let ct=0;ct<V;ct++){let pt=ct*C-U;for(let Bt=0;Bt<W;Bt++){let Yt=Bt*M-D;et[x]=Yt*v,et[m]=pt*y,et[g]=B,l.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[g]=A>0?1:-1,h.push(et.x,et.y,et.z),f.push(Bt/T),f.push(1-ct/I),q+=1}}for(let ct=0;ct<I;ct++)for(let pt=0;pt<T;pt++){let Bt=u+pt+W*ct,Yt=u+pt+W*(ct+1),Y=u+(pt+1)+W*(ct+1),st=u+(pt+1)+W*ct;c.push(Bt,Yt,st),c.push(Yt,Y,st),z+=6}o.addGroup(p,z,S),p+=z,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function O2(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var B2={clone:Ks,merge:Je},z2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends ls{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z2,this.fragmentShader=k2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=O2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Jo=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pi=new L,yh=new ft,vh=new ft,Oe=class extends Jo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ya*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uc*2*Math.atan(Math.tan(Ya*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,yh,vh),e.subVectors(vh,yh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ya*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Fs=-90,Os=1,gc=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(Fs,Os,t,e);s.layers=this.layers,this.add(s);let r=new Oe(Fs,Os,t,e);r.layers=this.layers,this.add(r);let a=new Oe(Fs,Os,t,e);a.layers=this.layers,this.add(a);let o=new Oe(Fs,Os,t,e);o.layers=this.layers,this.add(o);let c=new Oe(Fs,Os,t,e);c.layers=this.layers,this.add(c);let l=new Oe(Fs,Os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ko=class extends cn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ys,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xc=class extends Fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ko(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:Di});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===os&&(e.minFilter=qn),new gc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},p1=new L,V2=new L,G2=new qt,fi=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=p1.subVectors(n,e).cross(V2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(p1),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||G2.getNormalMatrix(t),s=this.coplanarPoint(p1).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new cs,Co=new L,Nr=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=di){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],p=s[8],d=s[9],x=s[10],m=s[11],g=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,u-l,m-p,_-g).normalize(),n[1].setComponents(c+r,u+l,m+p,_+g).normalize(),n[2].setComponents(c+a,u+h,m+d,_+v).normalize(),n[3].setComponents(c-a,u-h,m-d,_-v).normalize(),n[4].setComponents(c-o,u-f,m-x,_-y).normalize(),e===di)n[5].setComponents(c+o,u+f,m+x,_+y).normalize();else if(e===Ho)n[5].setComponents(o,f,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(t){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function H2(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((p,d)=>p.start-d.start);let u=0;for(let p=1;p<f.length;p++){let d=f[u],x=f[p];x.start<=d.start+d.count+1?d.count=Math.max(d.count,x.start+x.count-d.start):(++u,f[u]=x)}f.length=u+1;for(let p=0,d=f.length;p<d;p++){let x=f[p];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Tn=class i extends de{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,p=[],d=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let y=0;y<l;y++){let _=y*f-r;d.push(_,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let y=v+l*g,_=v+l*(g+1),w=v+1+l*(g+1),A=v+1+l*g;p.push(y,_,A),p.push(_,w,A)}this.setIndex(p),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},W2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,X2=`#ifdef USE_ALPHAHASH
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
#endif`,q2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J2=`#ifdef USE_AOMAP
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
#endif`,K2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j2=`#ifdef USE_BATCHING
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
#endif`,Q2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,td=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ed=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,id=`#ifdef USE_IRIDESCENCE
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
#endif`,sd=`#ifdef USE_BUMPMAP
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dd=`#define PI 3.141592653589793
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
} // validated`,pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,md=`vec3 transformedNormal = objectNormal;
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
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Md=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sd=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Ad=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Id=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pd=`#ifdef USE_GRADIENTMAP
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
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nd=`uniform bool receiveShadow;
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
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vd=`PhysicalMaterial material;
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
#endif`,Gd=`struct PhysicalMaterial {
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
}`,Hd=`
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$d=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qd=`#if defined( USE_POINTS_UV )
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
#endif`,t3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r3=`#ifdef USE_MORPHTARGETS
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
#endif`,o3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f3=`#ifdef USE_NORMALMAP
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
#endif`,d3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,T3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C3=`float getShadowMask() {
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
}`,R3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I3=`#ifdef USE_SKINNING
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
#endif`,P3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L3=`#ifdef USE_SKINNING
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
#endif`,D3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,O3=`#ifdef USE_TRANSMISSION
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
#endif`,B3=`#ifdef USE_TRANSMISSION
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W3=`uniform sampler2D t2D;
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
}`,X3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$3=`#include <common>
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
}`,J3=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K3=`#define DISTANCE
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
}`,j3=`#define DISTANCE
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`uniform float scale;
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
}`,np=`uniform vec3 diffuse;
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
}`,ip=`#include <common>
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
}`,sp=`uniform vec3 diffuse;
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
}`,rp=`#define LAMBERT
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
}`,op=`#define LAMBERT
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
}`,ap=`#define MATCAP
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
}`,cp=`#define MATCAP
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
}`,lp=`#define NORMAL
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
}`,hp=`#define NORMAL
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
}`,up=`#define PHONG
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
}`,fp=`#define PHONG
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
}`,dp=`#define STANDARD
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
}`,pp=`#define STANDARD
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
}`,mp=`#define TOON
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
}`,gp=`#define TOON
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
}`,xp=`uniform float size;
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
}`,_p=`uniform vec3 diffuse;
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
}`,yp=`#include <common>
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
}`,vp=`uniform vec3 color;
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
}`,Mp=`uniform float rotation;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:W2,alphahash_pars_fragment:X2,alphamap_fragment:q2,alphamap_pars_fragment:Y2,alphatest_fragment:Z2,alphatest_pars_fragment:$2,aomap_fragment:J2,aomap_pars_fragment:K2,batching_pars_vertex:j2,batching_vertex:Q2,begin_vertex:td,beginnormal_vertex:ed,bsdfs:nd,iridescence_fragment:id,bumpmap_pars_fragment:sd,clipping_planes_fragment:rd,clipping_planes_pars_fragment:od,clipping_planes_pars_vertex:ad,clipping_planes_vertex:cd,color_fragment:ld,color_pars_fragment:hd,color_pars_vertex:ud,color_vertex:fd,common:dd,cube_uv_reflection_fragment:pd,defaultnormal_vertex:md,displacementmap_pars_vertex:gd,displacementmap_vertex:xd,emissivemap_fragment:_d,emissivemap_pars_fragment:yd,colorspace_fragment:vd,colorspace_pars_fragment:Md,envmap_fragment:Sd,envmap_common_pars_fragment:bd,envmap_pars_fragment:wd,envmap_pars_vertex:Ad,envmap_physical_pars_fragment:Fd,envmap_vertex:Td,fog_vertex:Ed,fog_pars_vertex:Cd,fog_fragment:Rd,fog_pars_fragment:Id,gradientmap_pars_fragment:Pd,lightmap_pars_fragment:Ld,lights_lambert_fragment:Dd,lights_lambert_pars_fragment:Ud,lights_pars_begin:Nd,lights_toon_fragment:Od,lights_toon_pars_fragment:Bd,lights_phong_fragment:zd,lights_phong_pars_fragment:kd,lights_physical_fragment:Vd,lights_physical_pars_fragment:Gd,lights_fragment_begin:Hd,lights_fragment_maps:Wd,lights_fragment_end:Xd,logdepthbuf_fragment:qd,logdepthbuf_pars_fragment:Yd,logdepthbuf_pars_vertex:Zd,logdepthbuf_vertex:$d,map_fragment:Jd,map_pars_fragment:Kd,map_particle_fragment:jd,map_particle_pars_fragment:Qd,metalnessmap_fragment:t3,metalnessmap_pars_fragment:e3,morphinstance_vertex:n3,morphcolor_vertex:i3,morphnormal_vertex:s3,morphtarget_pars_vertex:r3,morphtarget_vertex:o3,normal_fragment_begin:a3,normal_fragment_maps:c3,normal_pars_fragment:l3,normal_pars_vertex:h3,normal_vertex:u3,normalmap_pars_fragment:f3,clearcoat_normal_fragment_begin:d3,clearcoat_normal_fragment_maps:p3,clearcoat_pars_fragment:m3,iridescence_pars_fragment:g3,opaque_fragment:x3,packing:_3,premultiplied_alpha_fragment:y3,project_vertex:v3,dithering_fragment:M3,dithering_pars_fragment:S3,roughnessmap_fragment:b3,roughnessmap_pars_fragment:w3,shadowmap_pars_fragment:A3,shadowmap_pars_vertex:T3,shadowmap_vertex:E3,shadowmask_pars_fragment:C3,skinbase_vertex:R3,skinning_pars_vertex:I3,skinning_vertex:P3,skinnormal_vertex:L3,specularmap_fragment:D3,specularmap_pars_fragment:U3,tonemapping_fragment:N3,tonemapping_pars_fragment:F3,transmission_fragment:O3,transmission_pars_fragment:B3,uv_pars_fragment:z3,uv_pars_vertex:k3,uv_vertex:V3,worldpos_vertex:G3,background_vert:H3,background_frag:W3,backgroundCube_vert:X3,backgroundCube_frag:q3,cube_vert:Y3,cube_frag:Z3,depth_vert:$3,depth_frag:J3,distanceRGBA_vert:K3,distanceRGBA_frag:j3,equirect_vert:Q3,equirect_frag:tp,linedashed_vert:ep,linedashed_frag:np,meshbasic_vert:ip,meshbasic_frag:sp,meshlambert_vert:rp,meshlambert_frag:op,meshmatcap_vert:ap,meshmatcap_frag:cp,meshnormal_vert:lp,meshnormal_frag:hp,meshphong_vert:up,meshphong_frag:fp,meshphysical_vert:dp,meshphysical_frag:pp,meshtoon_vert:mp,meshtoon_frag:gp,points_vert:xp,points_frag:_p,shadow_vert:yp,shadow_frag:vp,sprite_vert:Mp,sprite_frag:Sp},dt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Xn={basic:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Je([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Je([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Je([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Je([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Je([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Je([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Je([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Je([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Je([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Je([dt.common,dt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Je([dt.lights,dt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Xn.physical={uniforms:Je([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Ro={r:0,b:0,g:0},Qi=new Zn,bp=new xe;function wp(i,t,e,n,s,r,a){let o=new Gt(0),c=r===!0?0:1,l,h,f=null,u=0,p=null;function d(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=d(v);_===null?g(o,c):_&&_.isColor&&(g(_,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let _=d(y);_&&(_.isCubeTexture||_.mapping===xa)?(h===void 0&&(h=new ce(new Be(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:Ks(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(bp.makeRotationFromEuler(Qi)),h.material.toneMapped=ee.getTransfer(_.colorSpace)!==le,(f!==_||u!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=_,u=_.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ce(new Tn(2,2),new $n({name:"BackgroundMaterial",uniforms:Ks(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ee.getTransfer(_.colorSpace)!==le,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||u!==_.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,f=_,u=_.version,p=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,y){v.getRGB(Ro,gu(i)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,g(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(o,c)},render:x,addToRenderList:m}}function Ap(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(M,C,D,U,B){let W=!1,V=f(U,D,C);r!==V&&(r=V,l(r.object)),W=p(M,U,D,B),W&&d(M,U,D,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,_(M,C,D,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,C,D){let U=D.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let W=B[C.id];W===void 0&&(W={},B[C.id]=W);let V=W[U];return V===void 0&&(V=u(c()),W[U]=V),V}function u(M){let C=[],D=[],U=[];for(let B=0;B<e;B++)C[B]=0,D[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:U,object:M,attributes:{},index:null}}function p(M,C,D,U){let B=r.attributes,W=C.attributes,V=0,q=D.getAttributes();for(let z in q)if(q[z].location>=0){let ct=B[z],pt=W[z];if(pt===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(pt=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(pt=M.instanceColor)),ct===void 0||ct.attribute!==pt||pt&&ct.data!==pt.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function d(M,C,D,U){let B={},W=C.attributes,V=0,q=D.getAttributes();for(let z in q)if(q[z].location>=0){let ct=W[z];ct===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor));let pt={};pt.attribute=ct,ct&&ct.data&&(pt.data=ct.data),B[z]=pt,V++}r.attributes=B,r.attributesNum=V,r.index=U}function x(){let M=r.newAttributes;for(let C=0,D=M.length;C<D;C++)M[C]=0}function m(M){g(M,0)}function g(M,C){let D=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;D[M]=1,U[M]===0&&(i.enableVertexAttribArray(M),U[M]=1),B[M]!==C&&(i.vertexAttribDivisor(M,C),B[M]=C)}function v(){let M=r.newAttributes,C=r.enabledAttributes;for(let D=0,U=C.length;D<U;D++)C[D]!==M[D]&&(i.disableVertexAttribArray(D),C[D]=0)}function y(M,C,D,U,B,W,V){V===!0?i.vertexAttribIPointer(M,C,D,B,W):i.vertexAttribPointer(M,C,D,U,B,W)}function _(M,C,D,U){x();let B=U.attributes,W=D.getAttributes(),V=C.defaultAttributeValues;for(let q in W){let z=W[q];if(z.location>=0){let et=B[q];if(et===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){let ct=et.normalized,pt=et.itemSize,Bt=t.get(et);if(Bt===void 0)continue;let Yt=Bt.buffer,Y=Bt.type,st=Bt.bytesPerElement,Tt=Y===i.INT||Y===i.UNSIGNED_INT||et.gpuType===Zc;if(et.isInterleavedBufferAttribute){let lt=et.data,Dt=lt.stride,kt=et.offset;if(lt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<z.locationSize;Ot++)g(z.location+Ot,lt.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ot=0;Ot<z.locationSize;Ot++)m(z.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let Ot=0;Ot<z.locationSize;Ot++)y(z.location+Ot,pt/z.locationSize,Y,ct,Dt*st,(kt+pt/z.locationSize*Ot)*st,Tt)}else{if(et.isInstancedBufferAttribute){for(let lt=0;lt<z.locationSize;lt++)g(z.location+lt,et.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let lt=0;lt<z.locationSize;lt++)m(z.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let lt=0;lt<z.locationSize;lt++)y(z.location+lt,pt/z.locationSize,Y,ct,pt*st,pt/z.locationSize*lt*st,Tt)}}else if(V!==void 0){let ct=V[q];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(z.location,ct);break;case 3:i.vertexAttrib3fv(z.location,ct);break;case 4:i.vertexAttrib4fv(z.location,ct);break;default:i.vertexAttrib1fv(z.location,ct)}}}}v()}function w(){I();for(let M in n){let C=n[M];for(let D in C){let U=C[D];for(let B in U)h(U[B].object),delete U[B];delete C[D]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let D in C){let U=C[D];for(let B in U)h(U[B].object),delete U[B];delete C[D]}delete n[M.id]}function T(M){for(let C in n){let D=n[C];if(D[M.id]===void 0)continue;let U=D[M.id];for(let B in U)h(U[B].object),delete U[B];delete D[M.id]}}function I(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Tp(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let p=0;for(let d=0;d<f;d++)p+=h[d];e.update(p,n,1)}function c(l,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<l.length;d++)a(l[d],h[d],u[d]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x]*u[x];e.update(d,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ep(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Nn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let I=T===Wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==gi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Yn&&!I)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=d>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:A}}function Cp(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||s;return s=u,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||d===null||d.length===0||r&&!m)r?h(null):l();else{let v=r?0:n,y=v*4,_=g.clippingState||null;c.value=_,_=h(d,u,y,p);for(let w=0;w!==y;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,d){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,d!==!0||m===null){let g=p+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,_=p;y!==x;++y,_+=4)a.copy(f[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Rp(i){let t=new WeakMap;function e(a,o){return o===U1?a.mapping=Ys:o===N1&&(a.mapping=Zs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===U1||o===N1)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new xc(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var jo=class extends Jo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ks=4,Mh=[.125,.215,.35,.446,.526,.582],ss=20,m1=new jo,Sh=new Gt,g1=null,x1=0,_1=0,y1=!1,es=(1+Math.sqrt(5))/2,Bs=1/es,bh=[new L(-es,Bs,0),new L(es,Bs,0),new L(-Bs,0,es),new L(Bs,0,es),new L(0,es,-Bs),new L(0,es,Bs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Qo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){g1=this._renderer.getRenderTarget(),x1=this._renderer.getActiveCubeFace(),_1=this._renderer.getActiveMipmapLevel(),y1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(g1,x1,_1),this._renderer.xr.enabled=y1,t.scissorTest=!1,Io(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),g1=this._renderer.getRenderTarget(),x1=this._renderer.getActiveCubeFace(),_1=this._renderer.getActiveMipmapLevel(),y1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:Wr,format:Nn,colorSpace:nr,depthBuffer:!1},s=wh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ip(r)),this._blurMaterial=Pp(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,m1)}_sceneToCubeUV(t,e,n,s){let o=new Oe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Sh),h.toneMapping=Ui,h.autoClear=!1;let p=new Ae({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),d=new ce(new Be,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Sh),x=!0);for(let g=0;g<6;g++){let v=g%3;v===0?(o.up.set(0,c[g],0),o.lookAt(l[g],0,0)):v===1?(o.up.set(0,0,c[g]),o.lookAt(0,l[g],0)):(o.up.set(0,c[g],0),o.lookAt(0,0,l[g]));let y=this._cubeSize;Io(s,v*y,g>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(d,o),h.render(t,o)}d.geometry.dispose(),d.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ys||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ah());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Io(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,m1)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=bh[(s-r-1)%bh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new ce(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,d=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ss-1),x=r/d,m=isFinite(r)?1+Math.floor(h*x):ss;m>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);let g=[],v=0;for(let T=0;T<ss;++T){let I=T/x,S=Math.exp(-I*I/2);g.push(S),T===0?v+=S:T<m&&(v+=2*S)}for(let T=0;T<g.length;T++)g[T]=g[T]/v;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=g,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=d,u.mipInt.value=y-n;let _=this._sizeLods[s],w=3*_*(s>y-ks?s-y+ks:0),A=4*(this._cubeSize-_);Io(e,w,A,3*_,2*_),c.setRenderTarget(e),c.render(f,m1)}};function Ip(i){let t=[],e=[],n=[],s=i,r=i-ks+1+Mh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-ks?c=Mh[a-i+ks-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,d=6,x=3,m=2,g=1,v=new Float32Array(x*d*p),y=new Float32Array(m*d*p),_=new Float32Array(g*d*p);for(let A=0;A<p;A++){let T=A%3*2/3-1,I=A>2?0:-1,S=[T,I,0,T+2/3,I,0,T+2/3,I+1,0,T,I,0,T+2/3,I+1,0,T,I+1,0];v.set(S,x*d*A),y.set(u,m*d*A);let M=[A,A,A,A,A,A];_.set(M,g*d*A)}let w=new de;w.setAttribute("position",new Ke(v,x)),w.setAttribute("uv",new Ke(y,m)),w.setAttribute("faceIndex",new Ke(_,g)),t.push(w),s>ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wh(i,t,e){let n=new Fn(i,t,e);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Io(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pp(i,t,e){let n=new Float32Array(ss),s=new L(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Ah(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Th(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function el(){return`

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
	`}function Lp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===U1||c===N1,h=c===Ys||c===Zs;if(l||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Qo(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Qo(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Dp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Up(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let d in u.attributes)t.remove(u.attributes[d]);for(let d in u.morphAttributes){let x=u.morphAttributes[d];for(let m=0,g=x.length;m<g;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let d in p){let x=p[d];for(let m=0,g=x.length;m<g;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(f){let u=[],p=f.index,d=f.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){let w=v[y+0],A=v[y+1],T=v[y+2];u.push(w,A,A,T,T,w)}}else if(d!==void 0){let v=d.array;x=d.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let w=y+0,A=y+1,T=y+2;u.push(w,A,A,T,T,w)}}else return;let m=new(pu(u)?$o:Zo)(u,1);m.version=x;let g=r.get(f);g&&t.remove(g),r.set(f,m)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function Np(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*a),e.update(p,n,1)}function l(u,p,d){d!==0&&(i.drawElementsInstanced(n,p,r,u*a,d),e.update(p,n,d))}function h(u,p,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,d);let m=0;for(let g=0;g<d;g++)m+=p[g];e.update(m,n,1)}function f(u,p,d,x){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)l(u[g]/a,p[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,x,0,d);let g=0;for(let v=0;v<d;v++)g+=p[v]*x[v];e.update(g,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Fp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Op(i,t,e){let n=new WeakMap,s=new we;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let S=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;p===!0&&(y=1),d===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*w*4*f),T=new qo(A,_,w,f);T.type=Yn,T.needsUpdate=!0;let I=y*4;for(let M=0;M<f;M++){let C=m[M],D=g[M],U=v[M],B=_*w*4*M;for(let W=0;W<C.count;W++){let V=W*I;p===!0&&(s.fromBufferAttribute(C,W),A[B+V+0]=s.x,A[B+V+1]=s.y,A[B+V+2]=s.z,A[B+V+3]=0),d===!0&&(s.fromBufferAttribute(D,W),A[B+V+4]=s.x,A[B+V+5]=s.y,A[B+V+6]=s.z,A[B+V+7]=0),x===!0&&(s.fromBufferAttribute(U,W),A[B+V+8]=s.x,A[B+V+9]=s.y,A[B+V+10]=s.z,A[B+V+11]=U.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new ft(_,w)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let d=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",d),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Bp(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var ta=class extends cn{constructor(t,e,n,s,r,a,o,c,l,h=Hs){if(h!==Hs&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hs&&(n=as),n===void 0&&h===Js&&(n=$s),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:xn,this.minFilter=c!==void 0?c:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},_u=new cn,Eh=new ta(1,1),yu=new qo,vu=new pc,Mu=new Ko,Ch=[],Rh=[],Ih=new Float32Array(16),Ph=new Float32Array(9),Lh=new Float32Array(4);function sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ya(i,t){let e=Rh[t];e===void 0&&(e=new Int32Array(t),Rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function Vp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Gp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Hp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Lh.set(n),i.uniformMatrix2fv(this.addr,!1,Lh),Ue(e,n)}}function Wp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Ph.set(n),i.uniformMatrix3fv(this.addr,!1,Ph),Ue(e,n)}}function Xp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),Ue(e,n)}}function qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function Zp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Jp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function t4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eh.compareFunction=fu,r=Eh):r=_u,e.setTexture2D(t||r,s)}function e4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vu,s)}function n4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Mu,s)}function i4(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||yu,s)}function s4(i){switch(i){case 5126:return zp;case 35664:return kp;case 35665:return Vp;case 35666:return Gp;case 35674:return Hp;case 35675:return Wp;case 35676:return Xp;case 5124:case 35670:return qp;case 35667:case 35671:return Yp;case 35668:case 35672:return Zp;case 35669:case 35673:return $p;case 5125:return Jp;case 36294:return Kp;case 36295:return jp;case 36296:return Qp;case 35678:case 36198:case 36298:case 36306:case 35682:return t4;case 35679:case 36299:case 36307:return e4;case 35680:case 36300:case 36308:case 36293:return n4;case 36289:case 36303:case 36311:case 36292:return i4}}function r4(i,t){i.uniform1fv(this.addr,t)}function o4(i,t){let e=sr(t,this.size,2);i.uniform2fv(this.addr,e)}function a4(i,t){let e=sr(t,this.size,3);i.uniform3fv(this.addr,e)}function c4(i,t){let e=sr(t,this.size,4);i.uniform4fv(this.addr,e)}function l4(i,t){let e=sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h4(i,t){let e=sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u4(i,t){let e=sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f4(i,t){i.uniform1iv(this.addr,t)}function d4(i,t){i.uniform2iv(this.addr,t)}function p4(i,t){i.uniform3iv(this.addr,t)}function m4(i,t){i.uniform4iv(this.addr,t)}function g4(i,t){i.uniform1uiv(this.addr,t)}function x4(i,t){i.uniform2uiv(this.addr,t)}function _4(i,t){i.uniform3uiv(this.addr,t)}function y4(i,t){i.uniform4uiv(this.addr,t)}function v4(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||_u,r[a])}function M4(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vu,r[a])}function S4(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Mu,r[a])}function b4(i,t,e){let n=this.cache,s=t.length,r=ya(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||yu,r[a])}function w4(i){switch(i){case 5126:return r4;case 35664:return o4;case 35665:return a4;case 35666:return c4;case 35674:return l4;case 35675:return h4;case 35676:return u4;case 5124:case 35670:return f4;case 35667:case 35671:return d4;case 35668:case 35672:return p4;case 35669:case 35673:return m4;case 5125:return g4;case 36294:return x4;case 36295:return _4;case 36296:return y4;case 35678:case 36198:case 36298:case 36306:case 35682:return v4;case 35679:case 36299:case 36307:return M4;case 35680:case 36300:case 36308:case 36293:return S4;case 36289:case 36303:case 36311:case 36292:return b4}}var _c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s4(e.type)}},yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w4(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},v1=/(\w+)(\])?(\[|\.)?/g;function Dh(i,t){i.seq.push(t),i.map[t.id]=t}function A4(i,t,e){let n=i.name,s=n.length;for(v1.lastIndex=0;;){let r=v1.exec(n),a=v1.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Dh(e,l===void 0?new _c(o,i,t):new yc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new vc(o),Dh(e,f)),e=f}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);A4(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Uh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var T4=37297,E4=0;function C4(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Nh=new qt;function R4(i){ee._getMatrix(Nh,ee.workingColorSpace,i);let t=`mat3( ${Nh.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case _a:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+C4(i.getShaderSource(t),a)}else return s}function I4(i,t){let e=R4(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function P4(i,t){let e;switch(t){case n2:e="Linear";break;case i2:e="Reinhard";break;case s2:e="Cineon";break;case r2:e="ACESFilmic";break;case a2:e="AgX";break;case c2:e="Neutral";break;case o2:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Po=new L;function L4(){ee.getLuminanceCoefficients(Po);let i=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D4(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function U4(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function N4(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function Oh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F4=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(F4,B4)}var O4=new Map;function B4(i,t){let e=$t[t];if(e===void 0){let n=O4.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Mc(e)}var z4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zh(i){return i.replace(z4,k4)}function k4(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function V4(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function G4(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Zs:t="ENVMAP_TYPE_CUBE";break;case xa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H4(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function W4(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tu:t="ENVMAP_BLENDING_MULTIPLY";break;case t2:t="ENVMAP_BLENDING_MIX";break;case e2:t="ENVMAP_BLENDING_ADD";break}return t}function X4(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function q4(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=V4(e),l=G4(e),h=H4(e),f=W4(e),u=X4(e),p=D4(e),d=U4(r),x=s.createProgram(),m,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rr).join(`
`),g.length>0&&(g+=`
`)):(m=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),g=[kh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?$t.tonemapping_pars_fragment:"",e.toneMapping!==Ui?P4("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,I4("linearToOutputTexel",e.outputColorSpace),L4(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Mc(a),a=Oh(a,e),a=Bh(a,e),o=Mc(o),o=Oh(o,e),o=Bh(o,e),a=zh(a),o=zh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=v+m+a,_=v+g+o,w=Uh(s,s.VERTEX_SHADER,y),A=Uh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(w).trim(),B=s.getShaderInfoLog(A).trim(),W=!0,V=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,A);else{let q=Fh(s,w,"vertex"),z=Fh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+q+`
`+z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||B==="")&&(V=!1);V&&(C.diagnostics={runnable:W,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:g}})}s.deleteShader(w),s.deleteShader(A),I=new Xs(s,x),S=N4(s,x)}let I;this.getUniforms=function(){return I===void 0&&T(this),I};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,T4)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E4++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var Y4=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=Y4++,this.code=t,this.usedTimes=0}};function Z4(i,t,e,n,s,r,a){let o=new Yo,c=new Sc,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,D,U){let B=D.fog,W=U.geometry,V=S.isMeshStandardMaterial?D.environment:null,q=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),z=q&&q.mapping===xa?q.image.height:null,et=d[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let ct=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=ct!==void 0?ct.length:0,Bt=0;W.morphAttributes.position!==void 0&&(Bt=1),W.morphAttributes.normal!==void 0&&(Bt=2),W.morphAttributes.color!==void 0&&(Bt=3);let Yt,Y,st,Tt;if(et){let ae=Xn[et];Yt=ae.vertexShader,Y=ae.fragmentShader}else Yt=S.vertexShader,Y=S.fragmentShader,c.update(S),st=c.getVertexShaderID(S),Tt=c.getFragmentShaderID(S);let lt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),kt=U.isInstancedMesh===!0,Ot=U.isBatchedMesh===!0,te=!!S.map,K=!!S.matcap,ot=!!q,P=!!S.aoMap,Pt=!!S.lightMap,nt=!!S.bumpMap,bt=!!S.normalMap,ut=!!S.displacementMap,Ut=!!S.emissiveMap,Mt=!!S.metalnessMap,R=!!S.roughnessMap,b=S.anisotropy>0,k=S.clearcoat>0,Z=S.dispersion>0,j=S.iridescence>0,$=S.sheen>0,Et=S.transmission>0,mt=b&&!!S.anisotropyMap,St=k&&!!S.clearcoatMap,Kt=k&&!!S.clearcoatNormalMap,rt=k&&!!S.clearcoatRoughnessMap,wt=j&&!!S.iridescenceMap,Nt=j&&!!S.iridescenceThicknessMap,zt=$&&!!S.sheenColorMap,At=$&&!!S.sheenRoughnessMap,jt=!!S.specularMap,Zt=!!S.specularColorMap,ue=!!S.specularIntensityMap,N=Et&&!!S.transmissionMap,gt=Et&&!!S.thicknessMap,X=!!S.gradientMap,J=!!S.alphaMap,vt=S.alphaTest>0,xt=!!S.alphaHash,Wt=!!S.extensions,be=Ui;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(be=i.toneMapping);let He={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:Yt,fragmentShader:Y,defines:S.defines,customVertexShaderID:st,customFragmentShaderID:Tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ot,batchingColor:Ot&&U._colorsTexture!==null,instancing:kt,instancingColor:kt&&U.instanceColor!==null,instancingMorph:kt&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:nr,alphaToCoverage:!!S.alphaToCoverage,map:te,matcap:K,envMap:ot,envMapMode:ot&&q.mapping,envMapCubeUVHeight:z,aoMap:P,lightMap:Pt,bumpMap:nt,normalMap:bt,displacementMap:u&&ut,emissiveMap:Ut,normalMapObjectSpace:bt&&S.normalMapType===f2,normalMapTangentSpace:bt&&S.normalMapType===uu,metalnessMap:Mt,roughnessMap:R,anisotropy:b,anisotropyMap:mt,clearcoat:k,clearcoatMap:St,clearcoatNormalMap:Kt,clearcoatRoughnessMap:rt,dispersion:Z,iridescence:j,iridescenceMap:wt,iridescenceThicknessMap:Nt,sheen:$,sheenColorMap:zt,sheenRoughnessMap:At,specularMap:jt,specularColorMap:Zt,specularIntensityMap:ue,transmission:Et,transmissionMap:N,thicknessMap:gt,gradientMap:X,opaque:S.transparent===!1&&S.blending===Gs&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:vt,alphaHash:xt,combine:S.combine,mapUv:te&&x(S.map.channel),aoMapUv:P&&x(S.aoMap.channel),lightMapUv:Pt&&x(S.lightMap.channel),bumpMapUv:nt&&x(S.bumpMap.channel),normalMapUv:bt&&x(S.normalMap.channel),displacementMapUv:ut&&x(S.displacementMap.channel),emissiveMapUv:Ut&&x(S.emissiveMap.channel),metalnessMapUv:Mt&&x(S.metalnessMap.channel),roughnessMapUv:R&&x(S.roughnessMap.channel),anisotropyMapUv:mt&&x(S.anisotropyMap.channel),clearcoatMapUv:St&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(S.sheenRoughnessMap.channel),specularMapUv:jt&&x(S.specularMap.channel),specularColorMapUv:Zt&&x(S.specularColorMap.channel),specularIntensityMapUv:ue&&x(S.specularIntensityMap.channel),transmissionMapUv:N&&x(S.transmissionMap.channel),thicknessMapUv:gt&&x(S.thicknessMap.channel),alphaMapUv:J&&x(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(bt||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(te||J),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Dt,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Bt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&ee.getTransfer(S.map.colorSpace)===le,decodeVideoTextureEmissive:Ut&&S.emissiveMap.isVideoTexture===!0&&ee.getTransfer(S.emissiveMap.colorSpace)===le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Wt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&S.extensions.multiDraw===!0||Ot)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function g(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let M=d[S.type],C;if(M){let D=Xn[M];C=B2.clone(D.uniforms)}else C=S.uniforms;return C}function w(S,M){let C;for(let D=0,U=h.length;D<U;D++){let B=h[D];if(B.cacheKey===M){C=B,++C.usedTimes;break}}return C===void 0&&(C=new q4(i,M,S,r),h.push(C)),C}function A(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function T(S){c.remove(S)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:w,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:I}}function $4(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function J4(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Vh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Gh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,p,d,x,m){let g=i[t];return g===void 0?(g={id:f.id,object:f,geometry:u,material:p,groupOrder:d,renderOrder:f.renderOrder,z:x,group:m},i[t]=g):(g.id=f.id,g.object=f,g.geometry=u,g.material=p,g.groupOrder=d,g.renderOrder=f.renderOrder,g.z=x,g.group=m),t++,g}function o(f,u,p,d,x,m){let g=a(f,u,p,d,x,m);p.transmission>0?n.push(g):p.transparent===!0?s.push(g):e.push(g)}function c(f,u,p,d,x,m){let g=a(f,u,p,d,x,m);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):e.unshift(g)}function l(f,u){e.length>1&&e.sort(f||J4),n.length>1&&n.sort(u||Vh),s.length>1&&s.sort(u||Vh)}function h(){for(let f=t,u=i.length;f<u;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function K4(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function j4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Gt};break;case"SpotLight":e={position:new L,direction:new L,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Q4(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var t5=0;function e5(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function n5(i){let t=new j4,e=Q4(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new xe,a=new xe;function o(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,d=0,x=0,m=0,g=0,v=0,y=0,_=0,w=0,A=0,T=0;l.sort(e5);for(let S=0,M=l.length;S<M;S++){let C=l[S],D=C.color,U=C.intensity,B=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*U,f+=D.g*U,u+=D.b*U;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],U);T++}else if(C.isDirectionalLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,z=e.get(C);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.directionalShadow[p]=z,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=C.shadow.matrix,v++}n.directional[p]=V,p++}else if(C.isSpotLight){let V=t.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(D).multiplyScalar(U),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[x]=V;let q=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,q.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=q.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=W,_++}x++}else if(C.isRectAreaLight){let V=t.get(C);V.color.copy(D).multiplyScalar(U),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=V,m++}else if(C.isPointLight){let V=t.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let q=C.shadow,z=e.get(C);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,n.pointShadow[d]=z,n.pointShadowMap[d]=W,n.pointShadowMatrix[d]=C.shadow.matrix,y++}n.point[d]=V,d++}else if(C.isHemisphereLight){let V=t.get(C);V.skyColor.copy(C.color).multiplyScalar(U),V.groundColor.copy(C.groundColor).multiplyScalar(U),n.hemi[g]=V,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==p||I.pointLength!==d||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==g||I.numDirectionalShadows!==v||I.numPointShadows!==y||I.numSpotShadows!==_||I.numSpotMaps!==w||I.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=d,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-A,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,I.directionalLength=p,I.pointLength=d,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=g,I.numDirectionalShadows=v,I.numPointShadows=y,I.numSpotShadows=_,I.numSpotMaps=w,I.numLightProbes=T,n.version=t5++)}function c(l,h){let f=0,u=0,p=0,d=0,x=0,m=h.matrixWorldInverse;for(let g=0,v=l.length;g<v;g++){let y=l[g];if(y.isDirectionalLight){let _=n.directional[f];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),f++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let _=n.rectArea[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),d++}else if(y.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:c,state:n}}function Hh(i){let t=new n5(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function i5(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hh(i),t.set(s,[o])):r>=a.length?(o=new Hh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var wc=class extends ls{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=h2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ac=class extends ls{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},s5=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r5=`uniform sampler2D shadow_pass;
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
}`;function o5(i,t,e){let n=new Nr,s=new ft,r=new ft,a=new we,o=new wc({depthPacking:u2}),c=new Ac,l={},h=e.maxTextureSize,f={[Ni]:an,[an]:Ni,[on]:on},u=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:s5,fragmentShader:r5}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new de;d.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ce(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let g=this.type;this.render=function(A,T,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Di),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=g!==ui&&this.type===ui,B=g===ui&&this.type!==ui;for(let W=0,V=A.length;W<V;W++){let q=A[W],z=q.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let et=z.getFrameExtents();if(s.multiply(et),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,z.mapSize.y=r.y)),z.map===null||U===!0||B===!0){let pt=this.type!==ui?{minFilter:xn,magFilter:xn}:{};z.map!==null&&z.map.dispose(),z.map=new Fn(s.x,s.y,pt),z.map.texture.name=q.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let ct=z.getViewportCount();for(let pt=0;pt<ct;pt++){let Bt=z.getViewport(pt);a.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),D.viewport(a),z.updateMatrices(q,pt),n=z.getFrustum(),_(T,I,z.camera,q,this.type)}z.isPointLightShadow!==!0&&this.type===ui&&v(z,I),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,C)};function v(A,T){let I=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Fn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,I,u,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,I,p,x,null)}function y(A,T,I,S){let M=null,C=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)M=C;else if(M=I.isPointLight===!0?c:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=M.uuid,U=T.uuid,B=l[D];B===void 0&&(B={},l[D]=B);let W=B[U];W===void 0&&(W=M.clone(),B[U]=W,T.addEventListener("dispose",w)),M=W}if(M.visible=T.visible,M.wireframe=T.wireframe,S===ui?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:f[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=I}return M}function _(A,T,I,S,M){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===ui)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let U=t.update(A),B=A.material;if(Array.isArray(B)){let W=U.groups;for(let V=0,q=W.length;V<q;V++){let z=W[V],et=B[z.materialIndex];if(et&&et.visible){let ct=y(A,et,S,M);A.onBeforeShadow(i,A,T,I,U,ct,z),i.renderBufferDirect(I,null,U,ct,A,z),A.onAfterShadow(i,A,T,I,U,ct,z)}}}else if(B.visible){let W=y(A,B,S,M);A.onBeforeShadow(i,A,T,I,U,W,null),i.renderBufferDirect(I,null,U,W,A,null),A.onAfterShadow(i,A,T,I,U,W,null)}}let D=A.children;for(let U=0,B=D.length;U<B;U++)_(D[U],T,I,S,M)}function w(A){A.target.removeEventListener("dispose",w);for(let I in l){let S=l[I],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var a5={[E1]:C1,[R1]:L1,[I1]:D1,[qs]:P1,[C1]:E1,[L1]:R1,[D1]:I1,[P1]:qs};function c5(i,t){function e(){let N=!1,gt=new we,X=null,J=new we(0,0,0,0);return{setMask:function(vt){X!==vt&&!N&&(i.colorMask(vt,vt,vt,vt),X=vt)},setLocked:function(vt){N=vt},setClear:function(vt,xt,Wt,be,He){He===!0&&(vt*=be,xt*=be,Wt*=be),gt.set(vt,xt,Wt,be),J.equals(gt)===!1&&(i.clearColor(vt,xt,Wt,be),J.copy(gt))},reset:function(){N=!1,X=null,J.set(-1,0,0,0)}}}function n(){let N=!1,gt=!1,X=null,J=null,vt=null;return{setReversed:function(xt){if(gt!==xt){let Wt=t.get("EXT_clip_control");gt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let be=vt;vt=null,this.setClear(be)}gt=xt},getReversed:function(){return gt},setTest:function(xt){xt?lt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(xt){X!==xt&&!N&&(i.depthMask(xt),X=xt)},setFunc:function(xt){if(gt&&(xt=a5[xt]),J!==xt){switch(xt){case E1:i.depthFunc(i.NEVER);break;case C1:i.depthFunc(i.ALWAYS);break;case R1:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case I1:i.depthFunc(i.EQUAL);break;case P1:i.depthFunc(i.GEQUAL);break;case L1:i.depthFunc(i.GREATER);break;case D1:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=xt}},setLocked:function(xt){N=xt},setClear:function(xt){vt!==xt&&(gt&&(xt=1-xt),i.clearDepth(xt),vt=xt)},reset:function(){N=!1,X=null,J=null,vt=null,gt=!1}}}function s(){let N=!1,gt=null,X=null,J=null,vt=null,xt=null,Wt=null,be=null,He=null;return{setTest:function(ae){N||(ae?lt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(ae){gt!==ae&&!N&&(i.stencilMask(ae),gt=ae)},setFunc:function(ae,In,si){(X!==ae||J!==In||vt!==si)&&(i.stencilFunc(ae,In,si),X=ae,J=In,vt=si)},setOp:function(ae,In,si){(xt!==ae||Wt!==In||be!==si)&&(i.stencilOp(ae,In,si),xt=ae,Wt=In,be=si)},setLocked:function(ae){N=ae},setClear:function(ae){He!==ae&&(i.clearStencil(ae),He=ae)},reset:function(){N=!1,gt=null,X=null,J=null,vt=null,xt=null,Wt=null,be=null,He=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,p=[],d=null,x=!1,m=null,g=null,v=null,y=null,_=null,w=null,A=null,T=new Gt(0,0,0),I=0,S=!1,M=null,C=null,D=null,U=null,B=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(z)[1]),V=q>=1):z.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),V=q>=2);let et=null,ct={},pt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Yt=new we().fromArray(pt),Y=new we().fromArray(Bt);function st(N,gt,X,J){let vt=new Uint8Array(4),xt=i.createTexture();i.bindTexture(N,xt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<X;Wt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(gt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return xt}let Tt={};Tt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),Tt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Tt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Tt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(qs),nt(!1),bt(Xl),lt(i.CULL_FACE),P(Di);function lt(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Dt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function kt(N,gt){return f[N]!==gt?(i.bindFramebuffer(N,gt),f[N]=gt,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=gt),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ot(N,gt){let X=p,J=!1;if(N){X=u.get(gt),X===void 0&&(X=[],u.set(gt,X));let vt=N.textures;if(X.length!==vt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Wt=vt.length;xt<Wt;xt++)X[xt]=i.COLOR_ATTACHMENT0+xt;X.length=vt.length,J=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,J=!0);J&&i.drawBuffers(X)}function te(N){return d!==N?(i.useProgram(N),d=N,!0):!1}let K={[ns]:i.FUNC_ADD,[Of]:i.FUNC_SUBTRACT,[Bf]:i.FUNC_REVERSE_SUBTRACT};K[zf]=i.MIN,K[kf]=i.MAX;let ot={[Vf]:i.ZERO,[Gf]:i.ONE,[Hf]:i.SRC_COLOR,[A1]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[Xf]:i.DST_ALPHA,[Wf]:i.ONE_MINUS_SRC_COLOR,[T1]:i.ONE_MINUS_SRC_ALPHA,[Zf]:i.ONE_MINUS_DST_COLOR,[qf]:i.ONE_MINUS_DST_ALPHA,[Jf]:i.CONSTANT_COLOR,[Kf]:i.ONE_MINUS_CONSTANT_COLOR,[jf]:i.CONSTANT_ALPHA,[Qf]:i.ONE_MINUS_CONSTANT_ALPHA};function P(N,gt,X,J,vt,xt,Wt,be,He,ae){if(N===Di){x===!0&&(Dt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),N!==Ff){if(N!==m||ae!==S){if((g!==ns||_!==ns)&&(i.blendEquation(i.FUNC_ADD),g=ns,_=ns),ae)switch(N){case Gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFunc(i.ONE,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ql:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,y=null,w=null,A=null,T.set(0,0,0),I=0,m=N,S=ae}return}vt=vt||gt,xt=xt||X,Wt=Wt||J,(gt!==g||vt!==_)&&(i.blendEquationSeparate(K[gt],K[vt]),g=gt,_=vt),(X!==v||J!==y||xt!==w||Wt!==A)&&(i.blendFuncSeparate(ot[X],ot[J],ot[xt],ot[Wt]),v=X,y=J,w=xt,A=Wt),(be.equals(T)===!1||He!==I)&&(i.blendColor(be.r,be.g,be.b,He),T.copy(be),I=He),m=N,S=!1}function Pt(N,gt){N.side===on?Dt(i.CULL_FACE):lt(i.CULL_FACE);let X=N.side===an;gt&&(X=!X),nt(X),N.blending===Gs&&N.transparent===!1?P(Di):P(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let J=N.stencilWrite;o.setTest(J),J&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(N){M!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),M=N)}function bt(N){N!==Df?(lt(i.CULL_FACE),N!==C&&(N===Xl?i.cullFace(i.BACK):N===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),C=N}function ut(N){N!==D&&(V&&i.lineWidth(N),D=N)}function Ut(N,gt,X){N?(lt(i.POLYGON_OFFSET_FILL),(U!==gt||B!==X)&&(i.polygonOffset(gt,X),U=gt,B=X)):Dt(i.POLYGON_OFFSET_FILL)}function Mt(N){N?lt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function R(N){N===void 0&&(N=i.TEXTURE0+W-1),et!==N&&(i.activeTexture(N),et=N)}function b(N,gt,X){X===void 0&&(et===null?X=i.TEXTURE0+W-1:X=et);let J=ct[X];J===void 0&&(J={type:void 0,texture:void 0},ct[X]=J),(J.type!==N||J.texture!==gt)&&(et!==X&&(i.activeTexture(X),et=X),i.bindTexture(N,gt||Tt[N]),J.type=N,J.texture=gt)}function k(){let N=ct[et];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function zt(N){Yt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Yt.copy(N))}function At(N){Y.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Y.copy(N))}function jt(N,gt){let X=l.get(gt);X===void 0&&(X=new WeakMap,l.set(gt,X));let J=X.get(N);J===void 0&&(J=i.getUniformBlockIndex(gt,N.name),X.set(N,J))}function Zt(N,gt){let J=l.get(gt).get(N);c.get(gt)!==J&&(i.uniformBlockBinding(gt,J,N.__bindingPointIndex),c.set(gt,J))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,ct={},f={},u=new WeakMap,p=[],d=null,x=!1,m=null,g=null,v=null,y=null,_=null,w=null,A=null,T=new Gt(0,0,0),I=0,S=!1,M=null,C=null,D=null,U=null,B=null,Yt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Dt,bindFramebuffer:kt,drawBuffers:Ot,useProgram:te,setBlending:P,setMaterial:Pt,setFlipSided:nt,setCullFace:bt,setLineWidth:ut,setPolygonOffset:Ut,setScissorTest:Mt,activeTexture:R,bindTexture:b,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:j,texImage2D:wt,texImage3D:Nt,updateUBOMapping:jt,uniformBlockBinding:Zt,texStorage2D:Kt,texStorage3D:rt,texSubImage2D:$,texSubImage3D:Et,compressedTexSubImage2D:mt,compressedTexSubImage3D:St,scissor:zt,viewport:At,reset:ue}}function Wh(i,t,e,n){let s=l5(n);switch(e){case ru:return i*t;case au:return i*t;case cu:return i*t*2;case Kc:return i*t/s.components*s.byteLength;case jc:return i*t/s.components*s.byteLength;case lu:return i*t*2/s.components*s.byteLength;case Qc:return i*t*2/s.components*s.byteLength;case ou:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case Oo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case z1:case V1:return Math.max(i,16)*Math.max(t,8)/4;case B1:case k1:return Math.max(i,8)*Math.max(t,8)/2;case G1:case H1:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case W1:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case X1:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case q1:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Y1:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Z1:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $1:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case J1:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case K1:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case j1:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Q1:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Vo:case rc:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hu:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cc:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l5(i){switch(i){case gi:case nu:return{byteLength:1,components:1};case Ur:case iu:case Wr:return{byteLength:2,components:1};case $c:case Jc:return{byteLength:2,components:4};case as:case Zc:case Yn:return{byteLength:4,components:1};case su:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function h5(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ft,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(R,b){return p?new OffscreenCanvas(R,b):Wo("canvas")}function x(R,b,k){let Z=1,j=Mt(R);if((j.width>k||j.height>k)&&(Z=k/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let $=Math.floor(Z*j.width),Et=Math.floor(Z*j.height);f===void 0&&(f=d($,Et));let mt=b?d($,Et):f;return mt.width=$,mt.height=Et,mt.getContext("2d").drawImage(R,0,0,$,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+$+"x"+Et+")."),mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function m(R){return R.generateMipmaps}function g(R){i.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,b,k,Z,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=b;if(b===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),b===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),b===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),b===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),b===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),b===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),b===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),b===i.RGBA){let Et=j?_a:ee.getTransfer(Z);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=Et===le?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(R,b){let k;return R?b===null||b===as||b===$s?k=i.DEPTH24_STENCIL8:b===Yn?k=i.DEPTH32F_STENCIL8:b===Ur&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===as||b===$s?k=i.DEPTH_COMPONENT24:b===Yn?k=i.DEPTH_COMPONENT32F:b===Ur&&(k=i.DEPTH_COMPONENT16),k}function w(R,b){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==xn&&R.minFilter!==qn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function A(R){let b=R.target;b.removeEventListener("dispose",A),I(b),b.isVideoTexture&&h.delete(b)}function T(R){let b=R.target;b.removeEventListener("dispose",T),M(b)}function I(R){let b=n.get(R);if(b.__webglInit===void 0)return;let k=R.source,Z=u.get(k);if(Z){let j=Z[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(R),Object.keys(Z).length===0&&u.delete(k)}n.remove(R)}function S(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let k=R.source,Z=u.get(k);delete Z[b.__cacheKey],a.memory.textures--}function M(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(b.__webglFramebuffer[Z]))for(let j=0;j<b.__webglFramebuffer[Z].length;j++)i.deleteFramebuffer(b.__webglFramebuffer[Z][j]);else i.deleteFramebuffer(b.__webglFramebuffer[Z]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Z])}else{if(Array.isArray(b.__webglFramebuffer))for(let Z=0;Z<b.__webglFramebuffer.length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[Z]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Z=0;Z<b.__webglColorRenderbuffer.length;Z++)b.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Z]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let k=R.textures;for(let Z=0,j=k.length;Z<j;Z++){let $=n.get(k[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(k[Z])}n.remove(R)}let C=0;function D(){C=0}function U(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function B(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function W(R,b){let k=n.get(R);if(R.isVideoTexture&&ut(R),R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(k,R,b);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+b)}function V(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Y(k,R,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+b)}function q(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){Y(k,R,b);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+b)}function z(R,b){let k=n.get(R);if(R.version>0&&k.__version!==R.version){st(k,R,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+b)}let et={[F1]:i.REPEAT,[rs]:i.CLAMP_TO_EDGE,[O1]:i.MIRRORED_REPEAT},ct={[xn]:i.NEAREST,[l2]:i.NEAREST_MIPMAP_NEAREST,[ho]:i.NEAREST_MIPMAP_LINEAR,[qn]:i.LINEAR,[Xa]:i.LINEAR_MIPMAP_NEAREST,[os]:i.LINEAR_MIPMAP_LINEAR},pt={[d2]:i.NEVER,[y2]:i.ALWAYS,[p2]:i.LESS,[fu]:i.LEQUAL,[m2]:i.EQUAL,[_2]:i.GEQUAL,[g2]:i.GREATER,[x2]:i.NOTEQUAL};function Bt(R,b){if(b.type===Yn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===qn||b.magFilter===Xa||b.magFilter===ho||b.magFilter===os||b.minFilter===qn||b.minFilter===Xa||b.minFilter===ho||b.minFilter===os)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,et[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,et[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,et[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ct[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ct[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,pt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xn||b.minFilter!==ho&&b.minFilter!==os||b.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Yt(R,b){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",A));let Z=b.source,j=u.get(Z);j===void 0&&(j={},u.set(Z,j));let $=B(b);if($!==R.__cacheKey){j[$]===void 0&&(j[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[$].usedTimes++;let Et=j[R.__cacheKey];Et!==void 0&&(j[R.__cacheKey].usedTimes--,Et.usedTimes===0&&S(b)),R.__cacheKey=$,R.__webglTexture=j[$].texture}return k}function Y(R,b,k){let Z=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Z=i.TEXTURE_3D);let j=Yt(R,b),$=b.source;e.bindTexture(Z,R.__webglTexture,i.TEXTURE0+k);let Et=n.get($);if($.version!==Et.__version||j===!0){e.activeTexture(i.TEXTURE0+k);let mt=ee.getPrimaries(ee.workingColorSpace),St=b.colorSpace===Li?null:ee.getPrimaries(b.colorSpace),Kt=b.colorSpace===Li||mt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let rt=x(b.image,!1,s.maxTextureSize);rt=Ut(b,rt);let wt=r.convert(b.format,b.colorSpace),Nt=r.convert(b.type),zt=y(b.internalFormat,wt,Nt,b.colorSpace,b.isVideoTexture);Bt(Z,b);let At,jt=b.mipmaps,Zt=b.isVideoTexture!==!0,ue=Et.__version===void 0||j===!0,N=$.dataReady,gt=w(b,rt);if(b.isDepthTexture)zt=_(b.format===Js,b.type),ue&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,zt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,zt,rt.width,rt.height,0,wt,Nt,null));else if(b.isDataTexture)if(jt.length>0){Zt&&ue&&e.texStorage2D(i.TEXTURE_2D,gt,zt,jt[0].width,jt[0].height);for(let X=0,J=jt.length;X<J;X++)At=jt[X],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,At.width,At.height,wt,Nt,At.data):e.texImage2D(i.TEXTURE_2D,X,zt,At.width,At.height,0,wt,Nt,At.data);b.generateMipmaps=!1}else Zt?(ue&&e.texStorage2D(i.TEXTURE_2D,gt,zt,rt.width,rt.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,wt,Nt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,zt,rt.width,rt.height,0,wt,Nt,rt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Zt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,zt,jt[0].width,jt[0].height,rt.depth);for(let X=0,J=jt.length;X<J;X++)if(At=jt[X],b.format!==Nn)if(wt!==null)if(Zt){if(N)if(b.layerUpdates.size>0){let vt=Wh(At.width,At.height,b.format,b.type);for(let xt of b.layerUpdates){let Wt=At.data.subarray(xt*vt/At.data.BYTES_PER_ELEMENT,(xt+1)*vt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,xt,At.width,At.height,1,wt,Wt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,At.width,At.height,rt.depth,wt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,zt,At.width,At.height,rt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,At.width,At.height,rt.depth,wt,Nt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,zt,At.width,At.height,rt.depth,0,wt,Nt,At.data)}else{Zt&&ue&&e.texStorage2D(i.TEXTURE_2D,gt,zt,jt[0].width,jt[0].height);for(let X=0,J=jt.length;X<J;X++)At=jt[X],b.format!==Nn?wt!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,At.width,At.height,wt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,X,zt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,At.width,At.height,wt,Nt,At.data):e.texImage2D(i.TEXTURE_2D,X,zt,At.width,At.height,0,wt,Nt,At.data)}else if(b.isDataArrayTexture)if(Zt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,zt,rt.width,rt.height,rt.depth),N)if(b.layerUpdates.size>0){let X=Wh(rt.width,rt.height,b.format,b.type);for(let J of b.layerUpdates){let vt=rt.data.subarray(J*X/rt.data.BYTES_PER_ELEMENT,(J+1)*X/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,rt.width,rt.height,1,wt,Nt,vt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,wt,Nt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,rt.width,rt.height,rt.depth,0,wt,Nt,rt.data);else if(b.isData3DTexture)Zt?(ue&&e.texStorage3D(i.TEXTURE_3D,gt,zt,rt.width,rt.height,rt.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,wt,Nt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,zt,rt.width,rt.height,rt.depth,0,wt,Nt,rt.data);else if(b.isFramebufferTexture){if(ue)if(Zt)e.texStorage2D(i.TEXTURE_2D,gt,zt,rt.width,rt.height);else{let X=rt.width,J=rt.height;for(let vt=0;vt<gt;vt++)e.texImage2D(i.TEXTURE_2D,vt,zt,X,J,0,wt,Nt,null),X>>=1,J>>=1}}else if(jt.length>0){if(Zt&&ue){let X=Mt(jt[0]);e.texStorage2D(i.TEXTURE_2D,gt,zt,X.width,X.height)}for(let X=0,J=jt.length;X<J;X++)At=jt[X],Zt?N&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,wt,Nt,At):e.texImage2D(i.TEXTURE_2D,X,zt,wt,Nt,At);b.generateMipmaps=!1}else if(Zt){if(ue){let X=Mt(rt);e.texStorage2D(i.TEXTURE_2D,gt,zt,X.width,X.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Nt,rt)}else e.texImage2D(i.TEXTURE_2D,0,zt,wt,Nt,rt);m(b)&&g(Z),Et.__version=$.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function st(R,b,k){if(b.image.length!==6)return;let Z=Yt(R,b),j=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let $=n.get(j);if(j.version!==$.__version||Z===!0){e.activeTexture(i.TEXTURE0+k);let Et=ee.getPrimaries(ee.workingColorSpace),mt=b.colorSpace===Li?null:ee.getPrimaries(b.colorSpace),St=b.colorSpace===Li||Et===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Kt=b.isCompressedTexture||b.image[0].isCompressedTexture,rt=b.image[0]&&b.image[0].isDataTexture,wt=[];for(let J=0;J<6;J++)!Kt&&!rt?wt[J]=x(b.image[J],!0,s.maxCubemapSize):wt[J]=rt?b.image[J].image:b.image[J],wt[J]=Ut(b,wt[J]);let Nt=wt[0],zt=r.convert(b.format,b.colorSpace),At=r.convert(b.type),jt=y(b.internalFormat,zt,At,b.colorSpace),Zt=b.isVideoTexture!==!0,ue=$.__version===void 0||Z===!0,N=j.dataReady,gt=w(b,Nt);Bt(i.TEXTURE_CUBE_MAP,b);let X;if(Kt){Zt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,jt,Nt.width,Nt.height);for(let J=0;J<6;J++){X=wt[J].mipmaps;for(let vt=0;vt<X.length;vt++){let xt=X[vt];b.format!==Nn?zt!==null?Zt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,0,0,xt.width,xt.height,zt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,jt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,0,0,xt.width,xt.height,zt,At,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt,jt,xt.width,xt.height,0,zt,At,xt.data)}}}else{if(X=b.mipmaps,Zt&&ue){X.length>0&&gt++;let J=Mt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,jt,J.width,J.height)}for(let J=0;J<6;J++)if(rt){Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,wt[J].width,wt[J].height,zt,At,wt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,wt[J].width,wt[J].height,0,zt,At,wt[J].data);for(let vt=0;vt<X.length;vt++){let Wt=X[vt].image[J].image;Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,0,0,Wt.width,Wt.height,zt,At,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,jt,Wt.width,Wt.height,0,zt,At,Wt.data)}}else{Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,zt,At,wt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,jt,zt,At,wt[J]);for(let vt=0;vt<X.length;vt++){let xt=X[vt];Zt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,0,0,zt,At,xt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,vt+1,jt,zt,At,xt.image[J])}}}m(b)&&g(i.TEXTURE_CUBE_MAP),$.__version=j.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Tt(R,b,k,Z,j,$){let Et=r.convert(k.format,k.colorSpace),mt=r.convert(k.type),St=y(k.internalFormat,Et,mt,k.colorSpace),Kt=n.get(b),rt=n.get(k);if(rt.__renderTarget=b,!Kt.__hasExternalTextures){let wt=Math.max(1,b.width>>$),Nt=Math.max(1,b.height>>$);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,$,St,wt,Nt,b.depth,0,Et,mt,null):e.texImage2D(j,$,St,wt,Nt,0,Et,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,j,rt.__webglTexture,0,nt(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,j,rt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(R,b,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let Z=b.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,$=_(b.stencilBuffer,j),Et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=nt(b);bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,$,b.width,b.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,$,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,R)}else{let Z=b.textures;for(let j=0;j<Z.length;j++){let $=Z[j],Et=r.convert($.format,$.colorSpace),mt=r.convert($.type),St=y($.internalFormat,Et,mt,$.colorSpace),Kt=nt(b);k&&bt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,St,b.width,b.height):bt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,St,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,St,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(b.depthTexture);Z.__renderTarget=b,(!Z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);let j=Z.__webglTexture,$=nt(b);if(b.depthTexture.format===Hs)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(b.depthTexture.format===Js)bt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function kt(R){let b=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Z){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=Z}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Dt(b.__webglFramebuffer,R)}else if(k){b.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Z]),b.__webglDepthbuffer[Z]===void 0)b.__webglDepthbuffer[Z]=i.createRenderbuffer(),lt(b.__webglDepthbuffer[Z],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),lt(b.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(R,b,k){let Z=n.get(R);b!==void 0&&Tt(Z.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&kt(R)}function te(R){let b=R.texture,k=n.get(R),Z=n.get(b);R.addEventListener("dispose",T);let j=R.textures,$=R.isWebGLCubeRenderTarget===!0,Et=j.length>1;if(Et||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=b.version,a.memory.textures++),$){k.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[mt]=[];for(let St=0;St<b.mipmaps.length;St++)k.__webglFramebuffer[mt][St]=i.createFramebuffer()}else k.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let mt=0;mt<b.mipmaps.length;mt++)k.__webglFramebuffer[mt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Et)for(let mt=0,St=j.length;mt<St;mt++){let Kt=n.get(j[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&bt(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let mt=0;mt<j.length;mt++){let St=j[mt];k.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[mt]);let Kt=r.convert(St.format,St.colorSpace),rt=r.convert(St.type),wt=y(St.internalFormat,Kt,rt,St.colorSpace,R.isXRRenderTarget===!0),Nt=nt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,wt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,k.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(k.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,b);for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)Tt(k.__webglFramebuffer[mt][St],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,St);else Tt(k.__webglFramebuffer[mt],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);m(b)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let mt=0,St=j.length;mt<St;mt++){let Kt=j[mt],rt=n.get(Kt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Bt(i.TEXTURE_2D,Kt),Tt(k.__webglFramebuffer,R,Kt,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),m(Kt)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,Z.__webglTexture),Bt(mt,b),b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)Tt(k.__webglFramebuffer[St],R,b,i.COLOR_ATTACHMENT0,mt,St);else Tt(k.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,mt,0);m(b)&&g(mt),e.unbindTexture()}R.depthBuffer&&kt(R)}function K(R){let b=R.textures;for(let k=0,Z=b.length;k<Z;k++){let j=b[k];if(m(j)){let $=v(R),Et=n.get(j).__webglTexture;e.bindTexture($,Et),g($),e.unbindTexture()}}}let ot=[],P=[];function Pt(R){if(R.samples>0){if(bt(R)===!1){let b=R.textures,k=R.width,Z=R.height,j=i.COLOR_BUFFER_BIT,$=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(R),mt=b.length>1;if(mt)for(let St=0;St<b.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<b.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let Kt=n.get(b[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,j,i.NEAREST),c===!0&&(ot.length=0,P.length=0,ot.push(i.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ot.push($),P.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let St=0;St<b.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let Kt=n.get(b[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function nt(R){return Math.min(s.maxSamples,R.samples)}function bt(R){let b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ut(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ut(R,b){let k=R.colorSpace,Z=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==nr&&k!==Li&&(ee.getTransfer(k)===le?(Z!==Nn||j!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),b}function Mt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=z,this.rebindTextures=Ot,this.setupRenderTarget=te,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=bt}function u5(i,t){function e(n,s=Li){let r,a=ee.getTransfer(s);if(n===gi)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===su)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nu)return i.BYTE;if(n===iu)return i.SHORT;if(n===Ur)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===Yn)return i.FLOAT;if(n===Wr)return i.HALF_FLOAT;if(n===ru)return i.ALPHA;if(n===ou)return i.RGB;if(n===Nn)return i.RGBA;if(n===au)return i.LUMINANCE;if(n===cu)return i.LUMINANCE_ALPHA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===jc)return i.RED_INTEGER;if(n===lu)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===Oo||n===Bo||n===zo||n===ko)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===B1||n===z1||n===k1||n===V1)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===B1)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===z1)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===k1)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===V1)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===G1||n===H1||n===W1)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===G1||n===H1)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===W1)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===X1||n===q1||n===Y1||n===Z1||n===$1||n===J1||n===K1||n===j1||n===Q1||n===tc||n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===X1)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===q1)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Y1)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Z1)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$1)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===J1)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===K1)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===j1)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Q1)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Vo||n===rc||n===oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Vo)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===ac||n===cc||n===lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Tc=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pi=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},f5={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(l,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;l.inputState.pinching&&u>p+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f5)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},d5=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p5=`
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

}`,Ec=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $n({vertexShader:d5,fragmentShader:p5,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cc=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,d=null,x=new Ec,m=e.getContextAttributes(),g=null,v=null,y=[],_=[],w=new ft,A=null,T=new Oe;T.viewport=new we;let I=new Oe;I.viewport=new we;let S=[T,I],M=new Tc,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=y[Y];return st===void 0&&(st=new Ir,y[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=y[Y];return st===void 0&&(st=new Ir,y[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=y[Y];return st===void 0&&(st=new Ir,y[Y]=st),st.getHandSpace()};function U(Y){let st=_.indexOf(Y.inputSource);if(st===-1)return;let Tt=y[st];Tt!==void 0&&(Tt.update(Y.inputSource,Y.frame,l||a),Tt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<y.length;Y++){let st=_[Y];st!==null&&(_[Y]=null,y[Y].disconnect(st))}C=null,D=null,x.reset(),t.setRenderTarget(g),p=null,u=null,f=null,s=null,v=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(g=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",B),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let st={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Fn(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let st=null,Tt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=m.stencil?Js:Hs,Tt=m.stencil?$s:as);let Dt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Fn(u.textureWidth,u.textureHeight,{format:Nn,type:gi,depthTexture:new ta(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(Y){for(let st=0;st<Y.removed.length;st++){let Tt=Y.removed[st],lt=_.indexOf(Tt);lt>=0&&(_[lt]=null,y[lt].disconnect(Tt))}for(let st=0;st<Y.added.length;st++){let Tt=Y.added[st],lt=_.indexOf(Tt);if(lt===-1){for(let kt=0;kt<y.length;kt++)if(kt>=_.length){_.push(Tt),lt=kt;break}else if(_[kt]===null){_[kt]=Tt,lt=kt;break}if(lt===-1)break}let Dt=y[lt];Dt&&Dt.connect(Tt)}}let V=new L,q=new L;function z(Y,st,Tt){V.setFromMatrixPosition(st.matrixWorld),q.setFromMatrixPosition(Tt.matrixWorld);let lt=V.distanceTo(q),Dt=st.projectionMatrix.elements,kt=Tt.projectionMatrix.elements,Ot=Dt[14]/(Dt[10]-1),te=Dt[14]/(Dt[10]+1),K=(Dt[9]+1)/Dt[5],ot=(Dt[9]-1)/Dt[5],P=(Dt[8]-1)/Dt[0],Pt=(kt[8]+1)/kt[0],nt=Ot*P,bt=Ot*Pt,ut=lt/(-P+Pt),Ut=ut*-P;if(st.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ut),Y.translateZ(ut),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Dt[10]===-1)Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let Mt=Ot+ut,R=te+ut,b=nt-Ut,k=bt+(lt-Ut),Z=K*te/R*Mt,j=ot*te/R*Mt;Y.projectionMatrix.makePerspective(b,k,Z,j,Mt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function et(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let st=Y.near,Tt=Y.far;x.texture!==null&&(x.depthNear>0&&(st=x.depthNear),x.depthFar>0&&(Tt=x.depthFar)),M.near=I.near=T.near=st,M.far=I.far=T.far=Tt,(C!==M.near||D!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,D=M.far),T.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,M.layers.mask=T.layers.mask|I.layers.mask;let lt=Y.parent,Dt=M.cameras;et(M,lt);for(let kt=0;kt<Dt.length;kt++)et(Dt[kt],lt);Dt.length===2?z(M,T,I):M.projectionMatrix.copy(T.projectionMatrix),ct(Y,M,lt)};function ct(Y,st,Tt){Tt===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(Tt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=uc*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let pt=null;function Bt(Y,st){if(h=st.getViewerPose(l||a),d=st,h!==null){let Tt=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let lt=!1;Tt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let kt=0;kt<Tt.length;kt++){let Ot=Tt[kt],te=null;if(p!==null)te=p.getViewport(Ot);else{let ot=f.getViewSubImage(u,Ot);te=ot.viewport,kt===0&&(t.setRenderTargetTextures(v,ot.colorTexture,u.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(v))}let K=S[kt];K===void 0&&(K=new Oe,K.layers.enable(kt),K.viewport=new we,S[kt]=K),K.matrix.fromArray(Ot.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ot.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(te.x,te.y,te.width,te.height),kt===0&&(M.matrix.copy(K.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(K)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let kt=f.getDepthInformation(Tt[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let Tt=0;Tt<y.length;Tt++){let lt=_[Tt],Dt=y[Tt];lt!==null&&Dt!==void 0&&Dt.update(lt,st,l||a)}pt&&pt(Y,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),d=null}let Yt=new xu;Yt.setAnimationLoop(Bt),this.setAnimationLoop=function(Y){pt=Y},this.dispose=function(){}}},ts=new Zn,m5=new xe;function g5(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,gu(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,y,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===an&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===an&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,ts.copy(_),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),m.envMapRotation.value.setFromMatrix4(m5.makeRotationFromEuler(ts)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x5(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(d(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(v,w);let A=t.render.frame;r[v.id]!==A&&(u(v),r[v.id]=A)}function h(v){let y=f();v.__bindingPointIndex=y;let _=i.createBuffer(),w=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let y=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let A=0,T=_.length;A<T;A++){let I=Array.isArray(_[A])?_[A]:[_[A]];for(let S=0,M=I.length;S<M;S++){let C=I[S];if(p(C,A,S,w)===!0){let D=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],B=0;for(let W=0;W<U.length;W++){let V=U[W],q=x(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+B,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,_,w){let A=v.value,T=y+"_"+_;if(w[T]===void 0)return typeof A=="number"||typeof A=="boolean"?w[T]=A:w[T]=A.clone(),!0;{let I=w[T];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return w[T]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function d(v){let y=v.uniforms,_=0,w=16;for(let T=0,I=y.length;T<I;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,C=S.length;M<C;M++){let D=S[M],U=Array.isArray(D.value)?D.value:[D.value];for(let B=0,W=U.length;B<W;B++){let V=U[B],q=x(V),z=_%w,et=z%q.boundary,ct=z+et;_+=et,ct!==0&&w-ct<q.storage&&(_+=w-ct),D.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=q.storage}}}let A=_%w;return A>0&&(_+=w-A),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:g}}var ea=class{constructor(t={}){let{canvas:e=M2(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let d=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=Ui,this.toneMappingExposure=1;let _=this,w=!1,A=0,T=0,I=null,S=-1,M=null,C=new we,D=new we,U=null,B=new Gt(0),W=0,V=e.width,q=e.height,z=1,et=null,ct=null,pt=new we(0,0,V,q),Bt=new we(0,0,V,q),Yt=!1,Y=new Nr,st=!1,Tt=!1,lt=new xe,Dt=new xe,kt=new L,Ot=new we,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function ot(){return I===null?z:1}let P=n;function Pt(E,F){return e.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),P===null){let F="webgl2";if(P=Pt(F,E),P===null)throw Pt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let nt,bt,ut,Ut,Mt,R,b,k,Z,j,$,Et,mt,St,Kt,rt,wt,Nt,zt,At,jt,Zt,ue,N;function gt(){nt=new Dp(P),nt.init(),Zt=new u5(P,nt),bt=new Ep(P,nt,t,Zt),ut=new c5(P,nt),bt.reverseDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),Ut=new Fp(P),Mt=new $4,R=new h5(P,nt,ut,Mt,bt,Zt,Ut),b=new Rp(_),k=new Lp(_),Z=new H2(P),ue=new Ap(P,Z),j=new Up(P,Z,Ut,ue),$=new Bp(P,j,Z,Ut),zt=new Op(P,bt,R),rt=new Cp(Mt),Et=new Z4(_,b,k,nt,bt,ue,rt),mt=new g5(_,Mt),St=new K4,Kt=new i5(nt),Nt=new wp(_,b,k,ut,$,p,c),wt=new o5(_,$,bt),N=new x5(P,Ut,bt,ut),At=new Tp(P,nt,Ut),jt=new Np(P,nt,Ut),Ut.programs=Et.programs,_.capabilities=bt,_.extensions=nt,_.properties=Mt,_.renderLists=St,_.shadowMap=wt,_.state=ut,_.info=Ut}gt();let X=new Cc(_,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(V,q,!1))},this.getSize=function(E){return E.set(V,q)},this.setSize=function(E,F,G=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=E,q=F,e.width=Math.floor(E*z),e.height=Math.floor(F*z),G===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(V*z,q*z).floor()},this.setDrawingBufferSize=function(E,F,G){V=E,q=F,z=G,e.width=Math.floor(E*G),e.height=Math.floor(F*G),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(pt)},this.setViewport=function(E,F,G,H){E.isVector4?pt.set(E.x,E.y,E.z,E.w):pt.set(E,F,G,H),ut.viewport(C.copy(pt).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(Bt)},this.setScissor=function(E,F,G,H){E.isVector4?Bt.set(E.x,E.y,E.z,E.w):Bt.set(E,F,G,H),ut.scissor(D.copy(Bt).multiplyScalar(z).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(E){ut.setScissorTest(Yt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){ct=E},this.getClearColor=function(E){return E.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(E=!0,F=!0,G=!0){let H=0;if(E){let O=!1;if(I!==null){let at=I.texture.format;O=at===tl||at===Qc||at===jc}if(O){let at=I.texture.type,_t=at===gi||at===as||at===Ur||at===$s||at===$c||at===Jc,Ct=Nt.getClearColor(),Rt=Nt.getClearAlpha(),Vt=Ct.r,Xt=Ct.g,It=Ct.b;_t?(d[0]=Vt,d[1]=Xt,d[2]=It,d[3]=Rt,P.clearBufferuiv(P.COLOR,0,d)):(x[0]=Vt,x[1]=Xt,x[2]=It,x[3]=Rt,P.clearBufferiv(P.COLOR,0,x))}else H|=P.COLOR_BUFFER_BIT}F&&(H|=P.DEPTH_BUFFER_BIT),G&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),St.dispose(),Kt.dispose(),Mt.dispose(),b.dispose(),k.dispose(),$.dispose(),ue.dispose(),N.dispose(),Et.dispose(),X.dispose(),X.removeEventListener("sessionstart",Ol),X.removeEventListener("sessionend",Bl),Zi.stop()};function J(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=Ut.autoReset,F=wt.enabled,G=wt.autoUpdate,H=wt.needsUpdate,O=wt.type;gt(),Ut.autoReset=E,wt.enabled=F,wt.autoUpdate=G,wt.needsUpdate=H,wt.type=O}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Wt(E){let F=E.target;F.removeEventListener("dispose",Wt),be(F)}function be(E){He(E),Mt.remove(E)}function He(E){let F=Mt.get(E).programs;F!==void 0&&(F.forEach(function(G){Et.releaseProgram(G)}),E.isShaderMaterial&&Et.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,G,H,O,at){F===null&&(F=te);let _t=O.isMesh&&O.matrixWorld.determinant()<0,Ct=If(E,F,G,H,O);ut.setMaterial(H,_t);let Rt=G.index,Vt=1;if(H.wireframe===!0){if(Rt=j.getWireframeAttribute(G),Rt===void 0)return;Vt=2}let Xt=G.drawRange,It=G.attributes.position,ne=Xt.start*Vt,fe=(Xt.start+Xt.count)*Vt;at!==null&&(ne=Math.max(ne,at.start*Vt),fe=Math.min(fe,(at.start+at.count)*Vt)),Rt!==null?(ne=Math.max(ne,0),fe=Math.min(fe,Rt.count)):It!=null&&(ne=Math.max(ne,0),fe=Math.min(fe,It.count));let me=fe-ne;if(me<0||me===1/0)return;ue.setup(O,H,Ct,G,Rt);let sn,re=At;if(Rt!==null&&(sn=Z.get(Rt),re=jt,re.setIndex(sn)),O.isMesh)H.wireframe===!0?(ut.setLineWidth(H.wireframeLinewidth*ot()),re.setMode(P.LINES)):re.setMode(P.TRIANGLES);else if(O.isLine){let Lt=H.linewidth;Lt===void 0&&(Lt=1),ut.setLineWidth(Lt*ot()),O.isLineSegments?re.setMode(P.LINES):O.isLineLoop?re.setMode(P.LINE_LOOP):re.setMode(P.LINE_STRIP)}else O.isPoints?re.setMode(P.POINTS):O.isSprite&&re.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)re.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))re.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Lt=O._multiDrawStarts,ri=O._multiDrawCounts,oe=O._multiDrawCount,Pn=Rt?Z.get(Rt).bytesPerElement:1,ws=Mt.get(H).currentProgram.getUniforms();for(let pn=0;pn<oe;pn++)ws.setValue(P,"_gl_DrawID",pn),re.render(Lt[pn]/Pn,ri[pn])}else if(O.isInstancedMesh)re.renderInstances(ne,me,O.count);else if(G.isInstancedBufferGeometry){let Lt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ri=Math.min(G.instanceCount,Lt);re.renderInstances(ne,me,ri)}else re.render(ne,me)};function ae(E,F,G){E.transparent===!0&&E.side===on&&E.forceSinglePass===!1?(E.side=an,E.needsUpdate=!0,lo(E,F,G),E.side=Ni,E.needsUpdate=!0,lo(E,F,G),E.side=on):lo(E,F,G)}this.compile=function(E,F,G=null){G===null&&(G=E),g=Kt.get(G),g.init(F),y.push(g),G.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(g.pushLight(O),O.castShadow&&g.pushShadow(O))}),E!==G&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(g.pushLight(O),O.castShadow&&g.pushShadow(O))}),g.setupLights();let H=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let at=O.material;if(at)if(Array.isArray(at))for(let _t=0;_t<at.length;_t++){let Ct=at[_t];ae(Ct,G,O),H.add(Ct)}else ae(at,G,O),H.add(at)}),y.pop(),g=null,H},this.compileAsync=function(E,F,G=null){let H=this.compile(E,F,G);return new Promise(O=>{function at(){if(H.forEach(function(_t){Mt.get(_t).currentProgram.isReady()&&H.delete(_t)}),H.size===0){O(E);return}setTimeout(at,10)}nt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let In=null;function si(E){In&&In(E)}function Ol(){Zi.stop()}function Bl(){Zi.start()}let Zi=new xu;Zi.setAnimationLoop(si),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(E){In=E,X.setAnimationLoop(E),E===null?Zi.stop():Zi.start()},X.addEventListener("sessionstart",Ol),X.addEventListener("sessionend",Bl),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,F,I),g=Kt.get(E,y.length),g.init(F),y.push(g),Dt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(Dt),Tt=this.localClippingEnabled,st=rt.init(this.clippingPlanes,Tt),m=St.get(E,v.length),m.init(),v.push(m),X.enabled===!0&&X.isPresenting===!0){let at=_.xr.getDepthSensingMesh();at!==null&&Wa(at,F,-1/0,_.sortObjects)}Wa(E,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(et,ct),K=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,K&&Nt.addToRenderList(m,E),this.info.render.frame++,st===!0&&rt.beginShadows();let G=g.state.shadowsArray;wt.render(G,E,F),st===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,O=m.transmissive;if(g.setupLights(),F.isArrayCamera){let at=F.cameras;if(O.length>0)for(let _t=0,Ct=at.length;_t<Ct;_t++){let Rt=at[_t];kl(H,O,E,Rt)}K&&Nt.render(E);for(let _t=0,Ct=at.length;_t<Ct;_t++){let Rt=at[_t];zl(m,E,Rt,Rt.viewport)}}else O.length>0&&kl(H,O,E,F),K&&Nt.render(E),zl(m,E,F);I!==null&&(R.updateMultisampleRenderTarget(I),R.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(_,E,F),ue.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(g=y[y.length-1],st===!0&&rt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Wa(E,F,G,H){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){H&&Ot.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Dt);let _t=$.update(E),Ct=E.material;Ct.visible&&m.push(E,_t,Ct,G,Ot.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){let _t=$.update(E),Ct=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ot.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ot.copy(_t.boundingSphere.center)),Ot.applyMatrix4(E.matrixWorld).applyMatrix4(Dt)),Array.isArray(Ct)){let Rt=_t.groups;for(let Vt=0,Xt=Rt.length;Vt<Xt;Vt++){let It=Rt[Vt],ne=Ct[It.materialIndex];ne&&ne.visible&&m.push(E,_t,ne,G,Ot.z,It)}}else Ct.visible&&m.push(E,_t,Ct,G,Ot.z,null)}}let at=E.children;for(let _t=0,Ct=at.length;_t<Ct;_t++)Wa(at[_t],F,G,H)}function zl(E,F,G,H){let O=E.opaque,at=E.transmissive,_t=E.transparent;g.setupLightsView(G),st===!0&&rt.setGlobalState(_.clippingPlanes,G),H&&ut.viewport(C.copy(H)),O.length>0&&co(O,F,G),at.length>0&&co(at,F,G),_t.length>0&&co(_t,F,G),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function kl(E,F,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[H.id]===void 0&&(g.state.transmissionRenderTarget[H.id]=new Fn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Wr:gi,minFilter:os,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let at=g.state.transmissionRenderTarget[H.id],_t=H.viewport||C;at.setSize(_t.z,_t.w);let Ct=_.getRenderTarget();_.setRenderTarget(at),_.getClearColor(B),W=_.getClearAlpha(),W<1&&_.setClearColor(16777215,.5),_.clear(),K&&Nt.render(G);let Rt=_.toneMapping;_.toneMapping=Ui;let Vt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),g.setupLightsView(H),st===!0&&rt.setGlobalState(_.clippingPlanes,H),co(E,G,H),R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let It=0,ne=F.length;It<ne;It++){let fe=F[It],me=fe.object,sn=fe.geometry,re=fe.material,Lt=fe.group;if(re.side===on&&me.layers.test(H.layers)){let ri=re.side;re.side=an,re.needsUpdate=!0,Vl(me,G,H,sn,re,Lt),re.side=ri,re.needsUpdate=!0,Xt=!0}}Xt===!0&&(R.updateMultisampleRenderTarget(at),R.updateRenderTargetMipmap(at))}_.setRenderTarget(Ct),_.setClearColor(B,W),Vt!==void 0&&(H.viewport=Vt),_.toneMapping=Rt}function co(E,F,G){let H=F.isScene===!0?F.overrideMaterial:null;for(let O=0,at=E.length;O<at;O++){let _t=E[O],Ct=_t.object,Rt=_t.geometry,Vt=H===null?_t.material:H,Xt=_t.group;Ct.layers.test(G.layers)&&Vl(Ct,F,G,Rt,Vt,Xt)}}function Vl(E,F,G,H,O,at){E.onBeforeRender(_,F,G,H,O,at),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(_,F,G,H,E,at),O.transparent===!0&&O.side===on&&O.forceSinglePass===!1?(O.side=an,O.needsUpdate=!0,_.renderBufferDirect(G,F,H,O,E,at),O.side=Ni,O.needsUpdate=!0,_.renderBufferDirect(G,F,H,O,E,at),O.side=on):_.renderBufferDirect(G,F,H,O,E,at),E.onAfterRender(_,F,G,H,O,at)}function lo(E,F,G){F.isScene!==!0&&(F=te);let H=Mt.get(E),O=g.state.lights,at=g.state.shadowsArray,_t=O.state.version,Ct=Et.getParameters(E,O.state,at,F,G),Rt=Et.getProgramCacheKey(Ct),Vt=H.programs;H.environment=E.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(E.isMeshStandardMaterial?k:b).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",Wt),Vt=new Map,H.programs=Vt);let Xt=Vt.get(Rt);if(Xt!==void 0){if(H.currentProgram===Xt&&H.lightsStateVersion===_t)return Hl(E,Ct),Xt}else Ct.uniforms=Et.getUniforms(E),E.onBeforeCompile(Ct,_),Xt=Et.acquireProgram(Ct,Rt),Vt.set(Rt,Xt),H.uniforms=Ct.uniforms;let It=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=rt.uniform),Hl(E,Ct),H.needsLights=Lf(E),H.lightsStateVersion=_t,H.needsLights&&(It.ambientLightColor.value=O.state.ambient,It.lightProbe.value=O.state.probe,It.directionalLights.value=O.state.directional,It.directionalLightShadows.value=O.state.directionalShadow,It.spotLights.value=O.state.spot,It.spotLightShadows.value=O.state.spotShadow,It.rectAreaLights.value=O.state.rectArea,It.ltc_1.value=O.state.rectAreaLTC1,It.ltc_2.value=O.state.rectAreaLTC2,It.pointLights.value=O.state.point,It.pointLightShadows.value=O.state.pointShadow,It.hemisphereLights.value=O.state.hemi,It.directionalShadowMap.value=O.state.directionalShadowMap,It.directionalShadowMatrix.value=O.state.directionalShadowMatrix,It.spotShadowMap.value=O.state.spotShadowMap,It.spotLightMatrix.value=O.state.spotLightMatrix,It.spotLightMap.value=O.state.spotLightMap,It.pointShadowMap.value=O.state.pointShadowMap,It.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Xt,H.uniformsList=null,Xt}function Gl(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Xs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Hl(E,F){let G=Mt.get(E);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function If(E,F,G,H,O){F.isScene!==!0&&(F=te),R.resetTextureUnits();let at=F.fog,_t=H.isMeshStandardMaterial?F.environment:null,Ct=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:nr,Rt=(H.isMeshStandardMaterial?k:b).get(H.envMap||_t),Vt=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xt=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),It=!!G.morphAttributes.position,ne=!!G.morphAttributes.normal,fe=!!G.morphAttributes.color,me=Ui;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(me=_.toneMapping);let sn=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=sn!==void 0?sn.length:0,Lt=Mt.get(H),ri=g.state.lights;if(st===!0&&(Tt===!0||E!==M)){let wn=E===M&&H.id===S;rt.setState(H,E,wn)}let oe=!1;H.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==ri.state.version||Lt.outputColorSpace!==Ct||O.isBatchedMesh&&Lt.batching===!1||!O.isBatchedMesh&&Lt.batching===!0||O.isBatchedMesh&&Lt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Lt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Lt.instancing===!1||!O.isInstancedMesh&&Lt.instancing===!0||O.isSkinnedMesh&&Lt.skinning===!1||!O.isSkinnedMesh&&Lt.skinning===!0||O.isInstancedMesh&&Lt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Lt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Lt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Lt.instancingMorph===!1&&O.morphTexture!==null||Lt.envMap!==Rt||H.fog===!0&&Lt.fog!==at||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Vt||Lt.vertexTangents!==Xt||Lt.morphTargets!==It||Lt.morphNormals!==ne||Lt.morphColors!==fe||Lt.toneMapping!==me||Lt.morphTargetsCount!==re)&&(oe=!0):(oe=!0,Lt.__version=H.version);let Pn=Lt.currentProgram;oe===!0&&(Pn=lo(H,F,O));let ws=!1,pn=!1,yr=!1,ge=Pn.getUniforms(),Wn=Lt.uniforms;if(ut.useProgram(Pn.program)&&(ws=!0,pn=!0,yr=!0),H.id!==S&&(S=H.id,pn=!0),ws||M!==E){ut.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),b2(lt),w2(lt),ge.setValue(P,"projectionMatrix",lt)):ge.setValue(P,"projectionMatrix",E.projectionMatrix),ge.setValue(P,"viewMatrix",E.matrixWorldInverse);let wi=ge.map.cameraPosition;wi!==void 0&&wi.setValue(P,kt.setFromMatrixPosition(E.matrixWorld)),bt.logarithmicDepthBuffer&&ge.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ge.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,pn=!0,yr=!0)}if(O.isSkinnedMesh){ge.setOptional(P,O,"bindMatrix"),ge.setOptional(P,O,"bindMatrixInverse");let wn=O.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),ge.setValue(P,"boneTexture",wn.boneTexture,R))}O.isBatchedMesh&&(ge.setOptional(P,O,"batchingTexture"),ge.setValue(P,"batchingTexture",O._matricesTexture,R),ge.setOptional(P,O,"batchingIdTexture"),ge.setValue(P,"batchingIdTexture",O._indirectTexture,R),ge.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&ge.setValue(P,"batchingColorTexture",O._colorsTexture,R));let vr=G.morphAttributes;if((vr.position!==void 0||vr.normal!==void 0||vr.color!==void 0)&&zt.update(O,G,Pn),(pn||Lt.receiveShadow!==O.receiveShadow)&&(Lt.receiveShadow=O.receiveShadow,ge.setValue(P,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Wn.envMap.value=Rt,Wn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(Wn.envMapIntensity.value=F.environmentIntensity),pn&&(ge.setValue(P,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&Pf(Wn,yr),at&&H.fog===!0&&mt.refreshFogUniforms(Wn,at),mt.refreshMaterialUniforms(Wn,H,z,q,g.state.transmissionRenderTarget[E.id]),Xs.upload(P,Gl(Lt),Wn,R)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Xs.upload(P,Gl(Lt),Wn,R),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ge.setValue(P,"center",O.center),ge.setValue(P,"modelViewMatrix",O.modelViewMatrix),ge.setValue(P,"normalMatrix",O.normalMatrix),ge.setValue(P,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let wn=H.uniformsGroups;for(let wi=0,Ai=wn.length;wi<Ai;wi++){let Wl=wn[wi];N.update(Wl,Pn),N.bind(Wl,Pn)}}return Pn}function Pf(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function Lf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,F,G){Mt.get(E.texture).__webglTexture=F,Mt.get(E.depthTexture).__webglTexture=G;let H=Mt.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){let G=Mt.get(E);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,G=0){I=E,A=F,T=G;let H=!0,O=null,at=!1,_t=!1;if(E){let Rt=Mt.get(E);if(Rt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(Rt.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Rt.__hasExternalTextures)R.rebindTextures(E,Mt.get(E.texture).__webglTexture,Mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(Rt.__boundDepthTexture!==It){if(It!==null&&Mt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(_t=!0);let Xt=Mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?O=Xt[F][G]:O=Xt[F],at=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?O=Mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?O=Xt[G]:O=Xt,C.copy(E.viewport),D.copy(E.scissor),U=E.scissorTest}else C.copy(pt).multiplyScalar(z).floor(),D.copy(Bt).multiplyScalar(z).floor(),U=Yt;if(ut.bindFramebuffer(P.FRAMEBUFFER,O)&&H&&ut.drawBuffers(E,O),ut.viewport(C),ut.scissor(D),ut.setScissorTest(U),at){let Rt=Mt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Rt.__webglTexture,G)}else if(_t){let Rt=Mt.get(E.texture),Vt=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Rt.__webglTexture,G||0,Vt)}S=-1},this.readRenderTargetPixels=function(E,F,G,H,O,at,_t){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Ct=Ct[_t]),Ct){ut.bindFramebuffer(P.FRAMEBUFFER,Ct);try{let Rt=E.texture,Vt=Rt.format,Xt=Rt.type;if(!bt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-H&&G>=0&&G<=E.height-O&&P.readPixels(F,G,H,O,Zt.convert(Vt),Zt.convert(Xt),at)}finally{let Rt=I!==null?Mt.get(I).__webglFramebuffer:null;ut.bindFramebuffer(P.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,F,G,H,O,at,_t){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&_t!==void 0&&(Ct=Ct[_t]),Ct){let Rt=E.texture,Vt=Rt.format,Xt=Rt.type;if(!bt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-H&&G>=0&&G<=E.height-O){ut.bindFramebuffer(P.FRAMEBUFFER,Ct);let It=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,It),P.bufferData(P.PIXEL_PACK_BUFFER,at.byteLength,P.STREAM_READ),P.readPixels(F,G,H,O,Zt.convert(Vt),Zt.convert(Xt),0);let ne=I!==null?Mt.get(I).__webglFramebuffer:null;ut.bindFramebuffer(P.FRAMEBUFFER,ne);let fe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await S2(P,fe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,It),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,at),P.deleteBuffer(It),P.deleteSync(fe),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,G=0){E.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);let H=Math.pow(2,-G),O=Math.floor(E.image.width*H),at=Math.floor(E.image.height*H),_t=F!==null?F.x:0,Ct=F!==null?F.y:0;R.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,_t,Ct,O,at),ut.unbindTexture()},this.copyTextureToTexture=function(E,F,G=null,H=null,O=0){E.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,G=null);let at,_t,Ct,Rt,Vt,Xt,It,ne,fe,me=E.isCompressedTexture?E.mipmaps[O]:E.image;G!==null?(at=G.max.x-G.min.x,_t=G.max.y-G.min.y,Ct=G.isBox3?G.max.z-G.min.z:1,Rt=G.min.x,Vt=G.min.y,Xt=G.isBox3?G.min.z:0):(at=me.width,_t=me.height,Ct=me.depth||1,Rt=0,Vt=0,Xt=0),H!==null?(It=H.x,ne=H.y,fe=H.z):(It=0,ne=0,fe=0);let sn=Zt.convert(F.format),re=Zt.convert(F.type),Lt;F.isData3DTexture?(R.setTexture3D(F,0),Lt=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),Lt=P.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),Lt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);let ri=P.getParameter(P.UNPACK_ROW_LENGTH),oe=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Pn=P.getParameter(P.UNPACK_SKIP_PIXELS),ws=P.getParameter(P.UNPACK_SKIP_ROWS),pn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,me.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,me.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Rt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Vt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xt);let yr=E.isDataArrayTexture||E.isData3DTexture,ge=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Wn=Mt.get(E),vr=Mt.get(F),wn=Mt.get(Wn.__renderTarget),wi=Mt.get(vr.__renderTarget);ut.bindFramebuffer(P.READ_FRAMEBUFFER,wn.__webglFramebuffer),ut.bindFramebuffer(P.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let Ai=0;Ai<Ct;Ai++)yr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(E).__webglTexture,O,Xt+Ai),E.isDepthTexture?(ge&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(F).__webglTexture,O,fe+Ai),P.blitFramebuffer(Rt,Vt,at,_t,It,ne,at,_t,P.DEPTH_BUFFER_BIT,P.NEAREST)):ge?P.copyTexSubImage3D(Lt,O,It,ne,fe+Ai,Rt,Vt,at,_t):P.copyTexSubImage2D(Lt,O,It,ne,fe+Ai,Rt,Vt,at,_t);ut.bindFramebuffer(P.READ_FRAMEBUFFER,null),ut.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ge?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Lt,O,It,ne,fe,at,_t,Ct,sn,re,me.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Lt,O,It,ne,fe,at,_t,Ct,sn,me.data):P.texSubImage3D(Lt,O,It,ne,fe,at,_t,Ct,sn,re,me):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,O,It,ne,at,_t,sn,re,me.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,O,It,ne,me.width,me.height,sn,me.data):P.texSubImage2D(P.TEXTURE_2D,O,It,ne,at,_t,sn,re,me);P.pixelStorei(P.UNPACK_ROW_LENGTH,ri),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,oe),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Pn),P.pixelStorei(P.UNPACK_SKIP_ROWS,ws),P.pixelStorei(P.UNPACK_SKIP_IMAGES,pn),O===0&&F.generateMipmaps&&P.generateMipmap(Lt),ut.unbindTexture()},this.copyTextureToTexture3D=function(E,F,G=null,H=null,O=0){return E.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,G,H,O)},this.initRenderTarget=function(E){Mt.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){A=0,T=0,I=null,ut.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var _i=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},na=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Rc=class extends cn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=xn,h=xn,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new xe,Xh=new xe,Lo=[],qh=new xi,_5=new xe,Tr=new ce,Er=new cs,js=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_5)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),qh.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Er.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),t.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),Xh.multiplyMatrices(n,zs),Tr.matrixWorld=Xh,Tr.raycast(t,Lo);for(let a=0,o=Lo.length;a<o;a++){let c=Lo[a];c.instanceId=r,c.object=this,e.push(c)}Lo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rc(new Float32Array(s*this.count),s,this.count,Kc,Yn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Jn=class extends cn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},En=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ft:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new L,s=[],r=[],a=[],o=new L,c=new xe;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(qe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(c.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Or=class extends En{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*f+this.aX,l=u*f+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ic=class extends Or{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Do=new L,M1=new nl,S1=new nl,b1=new nl,Qs=class extends En{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Do.subVectors(s[0],s[1]).add(s[0]),l=Do);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Do.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Do),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(l.distanceToSquared(f),p),x=Math.pow(f.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),d<1e-4&&(d=x),m<1e-4&&(m=x),M1.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,d,x,m),S1.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,d,x,m),b1.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,d,x,m)}else this.curveType==="catmullrom"&&(M1.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),S1.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),b1.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(M1.calc(c),S1.calc(c),b1.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function y5(i,t){let e=1-i;return e*e*t}function v5(i,t){return 2*(1-i)*i*t}function M5(i,t){return i*i*t}function Pr(i,t,e,n){return y5(i,t)+v5(i,e)+M5(i,n)}function S5(i,t){let e=1-i;return e*e*e*t}function b5(i,t){let e=1-i;return 3*e*e*i*t}function w5(i,t){return 3*(1-i)*i*i*t}function A5(i,t){return i*i*i*t}function Lr(i,t,e,n,s){return S5(i,t)+b5(i,e)+w5(i,n)+A5(i,s)}var ia=class extends En{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(t,s.x,r.x,a.x,o.x),Lr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pc=class extends En{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(t,s.x,r.x,a.x,o.x),Lr(t,s.y,r.y,a.y,o.y),Lr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends En{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lc=class extends En{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends En{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pr(t,s.x,r.x,a.x),Pr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends En{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Pr(t,s.x,r.x,a.x),Pr(t,s.y,r.y,a.y),Pr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},aa=class extends En{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Yh(o,c.x,l.x,h.x,f.x),Yh(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ft().fromArray(s))}return this}},ca=Object.freeze({__proto__:null,ArcCurve:Ic,CatmullRomCurve3:Qs,CubicBezierCurve:ia,CubicBezierCurve3:Pc,EllipseCurve:Or,LineCurve:sa,LineCurve3:Lc,QuadraticBezierCurve:ra,QuadraticBezierCurve3:oa,SplineCurve:aa}),Dc=class extends En{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ca[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ca[s.type]().fromJSON(s))}return this}},la=class extends Dc{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ra(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ia(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new aa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Or(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var ha=class i extends de{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new L,h=new ft;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(o,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ie=class i extends de{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],p=[],d=0,x=[],m=n/2,g=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(p,2));function v(){let _=new L,w=new L,A=0,T=(e-t)/n;for(let I=0;I<=r;I++){let S=[],M=I/r,C=M*(e-t)+t;for(let D=0;D<=s;D++){let U=D/s,B=U*c+o,W=Math.sin(B),V=Math.cos(B);w.x=C*W,w.y=-M*n+m,w.z=C*V,f.push(w.x,w.y,w.z),_.set(W,T,V).normalize(),u.push(_.x,_.y,_.z),p.push(U,1-M),S.push(d++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let M=x[S][I],C=x[S+1][I],D=x[S+1][I+1],U=x[S][I+1];(t>0||S!==0)&&(h.push(M,C,U),A+=3),(e>0||S!==r-1)&&(h.push(C,D,U),A+=3)}l.addGroup(g,A,0),g+=A}function y(_){let w=d,A=new ft,T=new L,I=0,S=_===!0?t:e,M=_===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,m*M,0),u.push(0,M,0),p.push(.5,.5),d++;let C=d;for(let D=0;D<=s;D++){let B=D/s*c+o,W=Math.cos(B),V=Math.sin(B);T.x=S*V,T.y=m*M,T.z=S*W,f.push(T.x,T.y,T.z),u.push(0,M,0),A.x=W*.5+.5,A.y=V*.5*M+.5,p.push(A.x,A.y),d++}for(let D=0;D<s;D++){let U=w+D,B=C+D;_===!0?h.push(B,B+1,U):h.push(B+1,B,U),I+=3}l.addGroup(g,I,_===!0?1:2),g+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},he=class i extends ie{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Br=class i extends de{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new L,_=new L,w=new L;for(let A=0;A<e.length;A+=3)p(e[A+0],y),p(e[A+1],_),p(e[A+2],w),c(y,_,w,v)}function c(v,y,_,w){let A=w+1,T=[];for(let I=0;I<=A;I++){T[I]=[];let S=v.clone().lerp(_,I/A),M=y.clone().lerp(_,I/A),C=A-I;for(let D=0;D<=C;D++)D===0&&I===A?T[I][D]=S:T[I][D]=S.clone().lerp(M,D/C)}for(let I=0;I<A;I++)for(let S=0;S<2*(A-I)-1;S++){let M=Math.floor(S/2);S%2===0?(u(T[I][M+1]),u(T[I+1][M]),u(T[I][M])):(u(T[I][M+1]),u(T[I+1][M+1]),u(T[I+1][M]))}}function l(v){let y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(_,1-w)}d(),f()}function f(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],w=a[v+4],A=Math.max(y,_,w),T=Math.min(y,_,w);A>.9&&T<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function p(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function d(){let v=new L,y=new L,_=new L,w=new L,A=new ft,T=new ft,I=new ft;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),A.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),I.set(a[M+4],a[M+5]),w.copy(v).add(y).add(_).divideScalar(3);let C=m(w);x(A,M+0,v,C),x(T,M+2,y,C),x(I,M+4,_,C)}}function x(v,y,_,w){w<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},_n=class i extends Br{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var zr=class extends la{constructor(t){super(t),this.uuid=ir(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new la().fromJSON(s))}return this}},T5={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Su(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,f,u,p;if(n&&(r=P5(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let d=e;d<s;d+=e)f=i[d],u=i[d+1],f<o&&(o=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);p=Math.max(l-o,h-c),p=p!==0?32767/p:0}return kr(r,a,e,o,c,p,0),a}};function Su(i,t,e,n,s){let r,a;if(s===G5(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Zh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Zh(r,i[r],i[r+1],a);return a&&va(a,a.next)&&(Gr(a),a=a.next),a}function hs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(va(e,e.next)||ve(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function kr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&F5(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?C5(i,n,s,r):E5(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Gr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=R5(hs(i),t,e),kr(i,t,e,n,s,r,2)):a===2&&I5(i,t,e,n,s,r):kr(hs(i),t,e,n,s,r,1);break}}}function E5(i){let t=i.prev,e=i,n=i.next;if(ve(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=u&&d.y>=f&&d.y<=p&&Vs(s,o,r,c,a,l,d.x,d.y)&&ve(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function C5(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ve(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,p=o<c?o<l?o:l:c<l?c:l,d=h<f?h<u?h:u:f<u?f:u,x=o>c?o>l?o:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,g=Uc(p,d,t,e,n),v=Uc(x,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==a&&Vs(o,h,c,f,l,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=d&&_.y<=m&&_!==s&&_!==a&&Vs(o,h,c,f,l,u,_.x,_.y)&&ve(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=x&&y.y>=d&&y.y<=m&&y!==s&&y!==a&&Vs(o,h,c,f,l,u,y.x,y.y)&&ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=d&&_.y<=m&&_!==s&&_!==a&&Vs(o,h,c,f,l,u,_.x,_.y)&&ve(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function R5(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!va(s,r)&&bu(s,n,n.next,r)&&Vr(s,r)&&Vr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Gr(n),Gr(n.next),n=i=r),n=n.next}while(n!==i);return hs(n)}function I5(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&z5(a,o)){let c=wu(a,o);a=hs(a,a.next),c=hs(c,c.next),kr(a,t,e,n,s,r,0),kr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function P5(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Su(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(B5(l));for(s.sort(L5),r=0;r<s.length;r++)e=D5(s[r],e);return e}function L5(i,t){return i.x-t.x}function D5(i,t){let e=U5(i,t);if(!e)return t;let n=wu(e,i);return hs(n,n.next),hs(e,e.next)}function U5(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Vs(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Vr(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&N5(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function N5(i,t){return ve(i.prev,i,t.prev)<0&&ve(t.next,i,i.next)<0}function F5(i,t,e,n){let s=i;do s.z===0&&(s.z=Uc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,O5(s)}function O5(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function Uc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function B5(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Vs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function z5(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!k5(i,t)&&(Vr(i,t)&&Vr(t,i)&&V5(i,t)&&(ve(i.prev,i,t.prev)||ve(i,t.prev,t))||va(i,t)&&ve(i.prev,i,i.next)>0&&ve(t.prev,t,t.next)>0)}function ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function va(i,t){return i.x===t.x&&i.y===t.y}function bu(i,t,e,n){let s=No(ve(i,t,e)),r=No(ve(i,t,n)),a=No(ve(e,n,i)),o=No(ve(e,n,t));return!!(s!==r&&a!==o||s===0&&Uo(i,e,t)||r===0&&Uo(i,n,t)||a===0&&Uo(e,i,n)||o===0&&Uo(e,t,n))}function Uo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function No(i){return i>0?1:i<0?-1:0}function k5(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&bu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vr(i,t){return ve(i.prev,i,i.next)<0?ve(i,t,i.next)>=0&&ve(i,i.prev,t)>=0:ve(i,t,i.prev)<0||ve(i,i.next,t)<0}function V5(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wu(i,t){let e=new Nc(i.i,i.x,i.y),n=new Nc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zh(i,t,e,n){let s=new Nc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function G5(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Dr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$h(t),Jh(n,t);let a=t.length;e.forEach($h);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Jh(n,e[c]);let o=T5.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function $h(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ua=class i extends de{constructor(t=new zr([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Ht(s,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:H5,y,_=!1,w,A,T,I;g&&(y=g.getSpacedPoints(h),_=!0,u=!1,w=g.computeFrenetFrames(h,!1),A=new L,T=new L,I=new L),u||(m=0,p=0,d=0,x=0);let S=o.extractPoints(l),M=S.shape,C=S.holes;if(!Dr.isClockWise(M)){M=M.reverse();for(let K=0,ot=C.length;K<ot;K++){let P=C[K];Dr.isClockWise(P)&&(C[K]=P.reverse())}}let U=Dr.triangulateShape(M,C),B=M;for(let K=0,ot=C.length;K<ot;K++){let P=C[K];M=M.concat(P)}function W(K,ot,P){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ot,P)}let V=M.length,q=U.length;function z(K,ot,P){let Pt,nt,bt,ut=K.x-ot.x,Ut=K.y-ot.y,Mt=P.x-K.x,R=P.y-K.y,b=ut*ut+Ut*Ut,k=ut*R-Ut*Mt;if(Math.abs(k)>Number.EPSILON){let Z=Math.sqrt(b),j=Math.sqrt(Mt*Mt+R*R),$=ot.x-Ut/Z,Et=ot.y+ut/Z,mt=P.x-R/j,St=P.y+Mt/j,Kt=((mt-$)*R-(St-Et)*Mt)/(ut*R-Ut*Mt);Pt=$+ut*Kt-K.x,nt=Et+Ut*Kt-K.y;let rt=Pt*Pt+nt*nt;if(rt<=2)return new ft(Pt,nt);bt=Math.sqrt(rt/2)}else{let Z=!1;ut>Number.EPSILON?Mt>Number.EPSILON&&(Z=!0):ut<-Number.EPSILON?Mt<-Number.EPSILON&&(Z=!0):Math.sign(Ut)===Math.sign(R)&&(Z=!0),Z?(Pt=-Ut,nt=ut,bt=Math.sqrt(b)):(Pt=ut,nt=Ut,bt=Math.sqrt(b/2))}return new ft(Pt/bt,nt/bt)}let et=[];for(let K=0,ot=B.length,P=ot-1,Pt=K+1;K<ot;K++,P++,Pt++)P===ot&&(P=0),Pt===ot&&(Pt=0),et[K]=z(B[K],B[P],B[Pt]);let ct=[],pt,Bt=et.concat();for(let K=0,ot=C.length;K<ot;K++){let P=C[K];pt=[];for(let Pt=0,nt=P.length,bt=nt-1,ut=Pt+1;Pt<nt;Pt++,bt++,ut++)bt===nt&&(bt=0),ut===nt&&(ut=0),pt[Pt]=z(P[Pt],P[bt],P[ut]);ct.push(pt),Bt=Bt.concat(pt)}for(let K=0;K<m;K++){let ot=K/m,P=p*Math.cos(ot*Math.PI/2),Pt=d*Math.sin(ot*Math.PI/2)+x;for(let nt=0,bt=B.length;nt<bt;nt++){let ut=W(B[nt],et[nt],Pt);lt(ut.x,ut.y,-P)}for(let nt=0,bt=C.length;nt<bt;nt++){let ut=C[nt];pt=ct[nt];for(let Ut=0,Mt=ut.length;Ut<Mt;Ut++){let R=W(ut[Ut],pt[Ut],Pt);lt(R.x,R.y,-P)}}}let Yt=d+x;for(let K=0;K<V;K++){let ot=u?W(M[K],Bt[K],Yt):M[K];_?(T.copy(w.normals[0]).multiplyScalar(ot.x),A.copy(w.binormals[0]).multiplyScalar(ot.y),I.copy(y[0]).add(T).add(A),lt(I.x,I.y,I.z)):lt(ot.x,ot.y,0)}for(let K=1;K<=h;K++)for(let ot=0;ot<V;ot++){let P=u?W(M[ot],Bt[ot],Yt):M[ot];_?(T.copy(w.normals[K]).multiplyScalar(P.x),A.copy(w.binormals[K]).multiplyScalar(P.y),I.copy(y[K]).add(T).add(A),lt(I.x,I.y,I.z)):lt(P.x,P.y,f/h*K)}for(let K=m-1;K>=0;K--){let ot=K/m,P=p*Math.cos(ot*Math.PI/2),Pt=d*Math.sin(ot*Math.PI/2)+x;for(let nt=0,bt=B.length;nt<bt;nt++){let ut=W(B[nt],et[nt],Pt);lt(ut.x,ut.y,f+P)}for(let nt=0,bt=C.length;nt<bt;nt++){let ut=C[nt];pt=ct[nt];for(let Ut=0,Mt=ut.length;Ut<Mt;Ut++){let R=W(ut[Ut],pt[Ut],Pt);_?lt(R.x,R.y+y[h-1].y,y[h-1].x+P):lt(R.x,R.y,f+P)}}}Y(),st();function Y(){let K=s.length/3;if(u){let ot=0,P=V*ot;for(let Pt=0;Pt<q;Pt++){let nt=U[Pt];Dt(nt[2]+P,nt[1]+P,nt[0]+P)}ot=h+m*2,P=V*ot;for(let Pt=0;Pt<q;Pt++){let nt=U[Pt];Dt(nt[0]+P,nt[1]+P,nt[2]+P)}}else{for(let ot=0;ot<q;ot++){let P=U[ot];Dt(P[2],P[1],P[0])}for(let ot=0;ot<q;ot++){let P=U[ot];Dt(P[0]+V*h,P[1]+V*h,P[2]+V*h)}}n.addGroup(K,s.length/3-K,0)}function st(){let K=s.length/3,ot=0;Tt(B,ot),ot+=B.length;for(let P=0,Pt=C.length;P<Pt;P++){let nt=C[P];Tt(nt,ot),ot+=nt.length}n.addGroup(K,s.length/3-K,1)}function Tt(K,ot){let P=K.length;for(;--P>=0;){let Pt=P,nt=P-1;nt<0&&(nt=K.length-1);for(let bt=0,ut=h+m*2;bt<ut;bt++){let Ut=V*bt,Mt=V*(bt+1),R=ot+Pt+Ut,b=ot+nt+Ut,k=ot+nt+Mt,Z=ot+Pt+Mt;kt(R,b,k,Z)}}}function lt(K,ot,P){c.push(K),c.push(ot),c.push(P)}function Dt(K,ot,P){Ot(K),Ot(ot),Ot(P);let Pt=s.length/3,nt=v.generateTopUV(n,s,Pt-3,Pt-2,Pt-1);te(nt[0]),te(nt[1]),te(nt[2])}function kt(K,ot,P,Pt){Ot(K),Ot(ot),Ot(Pt),Ot(ot),Ot(P),Ot(Pt);let nt=s.length/3,bt=v.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);te(bt[0]),te(bt[1]),te(bt[3]),te(bt[1]),te(bt[2]),te(bt[3])}function Ot(K){s.push(c[K*3+0]),s.push(c[K*3+1]),s.push(c[K*3+2])}function te(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return W5(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ca[s.type]().fromJSON(s)),new i(n,t.options)}},H5={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ft(r,a),new ft(o,c),new ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],p=t[s*3+1],d=t[s*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ft(a,1-c),new ft(l,1-f),new ft(u,1-d),new ft(x,1-g)]:[new ft(o,1-c),new ft(h,1-f),new ft(p,1-d),new ft(m,1-g)]}};function W5(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ln=class i extends Br{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},fa=class i extends Br{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var yn=class i extends de{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new L,u=new L,p=[],d=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],y=g/n,_=0;g===0&&a===0?_=.5/e:g===n&&c===Math.PI&&(_=-.5/e);for(let w=0;w<=e;w++){let A=w/e;f.x=-t*Math.cos(s+A*r)*Math.sin(a+y*o),f.y=t*Math.cos(a+y*o),f.z=t*Math.sin(s+A*r)*Math.sin(a+y*o),d.push(f.x,f.y,f.z),u.copy(f).normalize(),x.push(u.x,u.y,u.z),m.push(A+_,1-y),v.push(l++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let y=h[g][v+1],_=h[g][v],w=h[g+1][v],A=h[g+1][v+1];(g!==0||a>0)&&p.push(y,_,A),(g!==n-1||c<Math.PI)&&p.push(_,w,A)}this.setIndex(p),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kn=class i extends de{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new L,f=new L,u=new L;for(let p=0;p<=n;p++)for(let d=0;d<=s;d++){let x=d/s*r,m=p/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(d/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let d=1;d<=s;d++){let x=(s+1)*p+d-1,m=(s+1)*(p-1)+d-1,g=(s+1)*(p-1)+d,v=(s+1)*p+d;a.push(x,m,v),a.push(m,g,v)}this.setIndex(a),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Hr=class i extends de{constructor(t=new oa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new ft,h=new L,f=[],u=[],p=[],d=[];x(),this.setIndex(d),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(p,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),g()}function m(y){h=t.getPointAt(y/e,h);let _=a.normals[y],w=a.binormals[y];for(let A=0;A<=s;A++){let T=A/s*Math.PI*2,I=Math.sin(T),S=-Math.cos(T);c.x=S*_.x+I*w.x,c.y=S*_.y+I*w.y,c.z=S*_.z+I*w.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let w=(s+1)*(y-1)+(_-1),A=(s+1)*y+(_-1),T=(s+1)*y+_,I=(s+1)*(y-1)+_;d.push(w,A,I),d.push(A,T,I)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var tr=class extends ls{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uu,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function X5(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Fc=class extends er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=t,o=2*e-n;break;case Kl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jl:a=t,c=2*n-e;break;case Kl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),x=d*d,m=x*d,g=-u*m+2*u*x-u*d,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*d+1,y=(-1-p)*m+(1.5+p)*x+.5*d,_=p*m-p*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[l+w]+y*a[c+w]+_*a[f+w];return r}},Oc=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Bc=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},On=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Go:e=this.InterpolantFactoryMethodDiscrete;break;case hc:e=this.InterpolantFactoryMethodLinear;break;case qa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return qa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&X5(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===qa,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,p=f+n;for(let d=0;d!==n;++d){let x=e[f+d];if(x!==e[u+d]||x!==e[p+d]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};On.prototype.TimeBufferType=Float32Array;On.prototype.ValueBufferType=Float32Array;On.prototype.DefaultInterpolation=hc;var us=class extends On{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Go;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends On{};zc.prototype.ValueTypeName="color";var kc=class extends On{};kc.prototype.ValueTypeName="number";var Vc=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Oi.slerpFlat(r,0,a,l-o,a,l,c);return r}},da=class extends On{InterpolantFactoryMethodLinear(t){return new Vc(this.times,this.values,this.getValueSize(),t)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends On{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Go;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends On{};Gc.prototype.ValueTypeName="vector";var Hc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],d=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null}}},q5=new Hc,Wc=class{constructor(t){this.manager=t!==void 0?t:q5,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=class extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ma=class extends pa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},w1=new xe,Kh=new L,jh=new L,Xc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kh),jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jh),e.updateMatrixWorld(),w1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(w1),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(w1)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qc=class extends Xc{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ga=class extends pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new qc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var il="\\[\\]\\.:\\/",Y5=new RegExp("["+il+"]","g"),sl="[^"+il+"]",Z5="[^"+il.replace("\\.","")+"]",$5=/((?:WC+[\/:])*)/.source.replace("WC",sl),J5=/(WCOD+)?/.source.replace("WCOD",Z5),K5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),j5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),Q5=new RegExp("^"+$5+J5+K5+j5+"$"),tm=["material","materials","bones","map"],Yc=class{constructor(t,e,n){let s=n||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y5,"")}static parseTrackName(t){let e=Q5.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Yc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var a6=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function vn(i,t){let e=i.widths,n=e.findIndex(c=>c[0]>t),s=n<0?e.at(-1):e[n-1],r=n<0?s:e[n],a=s===r?0:(t-s[0])/(r[0]-s[0]),o=c=>s[c]+(r[c]-s[c])*a;return{edge:o(1),left:o(2),right:o(3)}}function em(i,t,e){return i.kerbs.some(([n,s,r])=>r===e&&t>=n&&t<s)}function Bi({profile:i,at:t,point:e,box:n,add:s,n:r,length:a,paint:o}){let c=a/r,l=[],h=[];for(let u=0;u<r;u++){let p=u*c,d=t(p),x=t(p+c),m=vn(i,p),g=vn(i,p+c),v=[];for(let y of[-1,1]){let _=y<0?"left":"right",w=e(d,y*m[_]),A=e(x,y*g[_]),T=A.x-w.x,I=A.z-w.z,S=A.y-w.y,M=Math.hypot(T,I),C=(w.x+A.x)/2,D=(w.z+A.z)/2,U=(w.y+A.y)/2,B=Math.atan2(S,M),W=Math.atan2(-I,T),V=(q,z,et,ct)=>n(C,U+q,D,Math.hypot(M,S)+.045,z,et,ct,B,W);if(i.streetBarriers){V(.35,.84,.38,o(p,y)),u%3===0&&n(w.x,w.y+1.14,w.z,.075,1,.075,3490129),V(1.58,.075,.09,3490129),v.push({p:w,q:A});continue}V(.58,1.3,.36,o(p,y)),u%2===0&&n(w.x,w.y+2.35,w.z,.095,2.7,.095,3358794);for(let q of[1.65,2.65,3.65]){let z=[w.x,w.y+q,w.z],et=[A.x,A.y+q,A.z],ct=[w.x,w.y+q+.045,w.z],pt=[A.x,A.y+q+.045,A.z];h.push(...z,...et,...ct,...ct,...et,...pt,...z,...ct,...et,...ct,...pt,...et)}v.push({p:w,q:A})}l.push(v)}if(!h.length)return{segments:l,step:c};let f=new de;return f.setAttribute("position",new Ht(h,3)),f.computeVertexNormals(),s(f,3556692,0,0,0),{segments:l,step:c}}function rl(i,{segments:t,step:e}){let n=Math.floor(i.d/e),s=t.length,r=Math.cos(i.h),a=Math.sin(i.h),o=Math.ceil(12/e);for(let c=n-o;c<=n+o;c++)for(let{p:l,q:h}of t[(c%s+s)%s]){let f=(l.x+h.x)/2-i.x,u=(l.z+h.z)/2-i.z,p=f*r-u*a,d=f*a+u*r,x=((l.x-h.x)*r-(l.z-h.z)*a)/2,m=((l.x-h.x)*a+(l.z-h.z)*r)/2;if(!(Math.abs(p)>2.83+Math.abs(x)||Math.abs(d)>1.25+Math.abs(m))&&Math.abs(p*m-d*x)<=2.83*Math.abs(m)+1.25*Math.abs(x))return!0}return!1}function zi({profile:i,at:t,point:e,box:n}){let s=[];function r(a,o,c,l,h,f,u,p=0){let d=t(a),x=e(d,o,c);s.push({pos:x,yaw:d.h+Math.PI/2+p,w:l,h,label:f,color:u})}for(let[a,o,c]of i.bridges){let l=t(a);for(let f of[-1,1]){let u=e(l,f*14.6);n(u.x,u.y+4,u.z,1.3,8,.95,3752530,0,l.h)}n(l.x,l.y+7.5,l.z,2.6,2.65,30.5,2700098,0,l.h);let h=e(l,0,7.5);h.x+=1.31*Math.cos(l.h),h.z-=1.31*Math.sin(l.h),s.push({pos:h,yaw:l.h+Math.PI/2,w:30.5,h:2.65,label:o,color:c})}for(let[a,o]of i.braking)for(let c of[150,100,50]){let l=vn(i,a-c);r(a-c,o*((o<0?l.left:l.right)-.5),2.18,2,1.25,String(c),"#fafafa")}return{sign:r,attach(a){let o=new Map;for(let{pos:c,yaw:l,w:h,h:f,label:u,color:p}of s){if(!o.has(u)){let x=document.createElement("canvas");x.width=h>4?1024:128,x.height=96;let m=x.getContext("2d"),g=x.width/2;if(m.fillStyle=p,m.fillRect(0,0,x.width,96),m.fillStyle=h>4?"white":"#141829",m.font="italic 900 68px sans-serif",m.textAlign="center",m.textBaseline="middle",m.fillText(u,g,51,x.width*(h>4?.72:.9)),h>4)for(let y of[70,x.width-70]){if(m.save(),m.translate(y,48),["NL","HU","AE"].includes(i.flag)){(i.flag==="AE"?["#007841","white","#16161d"]:["#ce1734","white",i.flag==="NL"?"#17449b":"#167444"]).forEach((w,A)=>{m.fillStyle=w,m.fillRect(-47,-27+A*18,94,18)}),i.flag==="AE"&&(m.fillStyle="#ce1734",m.fillRect(-47,-27,24,54)),m.restore();continue}if(i.flag==="US"||i.flag==="ES"){if(m.fillStyle="#ce1632",m.fillRect(-47,-26,94,52),i.flag==="ES")m.fillStyle="#ffc820",m.fillRect(-47,-13,94,26),m.fillStyle="#a82638",m.fillRect(-27,-7,9,14);else{m.fillStyle="white";for(let _=0;_<6;_++)m.fillRect(-47,-22+_*8,94,4);m.fillStyle="#143777",m.fillRect(-47,-26,40,28),m.fillStyle="white";for(let _=0;_<4;_++)for(let w=0;w<6;w++)m.fillRect(-45+6*w,-24+7*_,3,3)}m.restore();continue}if(["AU","CN","BH"].includes(i.flag)){if(m.fillStyle=i.flag==="AU"?"#092574":"#d71931",m.fillRect(-47,-27,94,54),i.flag==="BH"){m.fillStyle="white",m.beginPath(),m.moveTo(-47,-27);for(let _=0;_<5;_++)m.lineTo(-20,-27+_*10.8),m.lineTo(-8,-21.6+_*10.8);m.lineTo(-20,27),m.lineTo(-47,27),m.fill()}else if(i.flag==="CN"){m.fillStyle="#ffda16",m.font="24px sans-serif",m.fillText("\u2605",-30,-10),m.font="10px sans-serif";for(let[_,w]of[[-13,-21],[-6,-14],[-6,-5],[-13,3]])m.fillText("\u2605",_,w)}else{m.fillStyle="white",m.font="14px sans-serif";for(let[_,w]of[[-25,14],[22,-18],[9,-4],[36,-8],[22,17]])m.fillText("\u2726",_,w);m.fillRect(-47,-17,44,7),m.fillRect(-29,-27,7,27),m.fillStyle="#da1232",m.fillRect(-47,-15,44,3),m.fillRect(-27,-27,3,27)}m.restore();continue}if(["JP","GB","SG"].includes(i.flag)){if(m.fillStyle="white",m.fillRect(-47,-28,94,56),i.flag==="JP")m.fillStyle="#d81735",m.beginPath(),m.arc(0,0,18,0,2*Math.PI),m.fill();else if(i.flag==="SG")m.fillStyle="#ee1939",m.fillRect(-47,-28,94,28),m.fillStyle="white",m.font="bold 22px sans-serif",m.fillText("\u263E\u2726",-22,-12);else{m.fillStyle="#162965",m.fillRect(-47,-28,94,56);for(let[_,w]of[["white",11],["#d81735",5]]){m.strokeStyle=_,m.lineWidth=w;for(let A of[-25,25])m.beginPath(),m.moveTo(-44,A),m.lineTo(44,-A),m.stroke();m.fillStyle=_,m.fillRect(-47,-w,94,w*2),m.fillRect(-w,-28,w*2,56)}}m.restore();continue}if(["BR","MX","AT"].includes(i.flag)){i.flag==="BR"?(m.fillStyle="#00875c",m.fillRect(-47,-27,94,54),m.fillStyle="#ffda16",m.beginPath(),m.moveTo(-40,0),m.lineTo(0,-23),m.lineTo(40,0),m.lineTo(0,23),m.fill(),m.fillStyle="#17419b",m.beginPath(),m.arc(0,0,13,0,Math.PI*2),m.fill()):i.flag==="AT"?(m.fillStyle="#da1232",m.fillRect(-47,-27,94,54),m.fillStyle="white",m.fillRect(-47,-9,94,18)):(m.fillStyle="#00875c",m.fillRect(-47,-27,32,54),m.fillStyle="white",m.fillRect(-15,-27,30,54),m.fillStyle="#da1232",m.fillRect(15,-27,32,54),m.fillStyle="#a47741",m.beginPath(),m.arc(0,0,7,0,Math.PI*2),m.fill()),m.restore();continue}if(i.flag==="SA"){m.transform(1,0,-.38,1,0,0);for(let _=-1;_<=1;_++)m.fillStyle=["#15f9d1","white","#ff63bc"][_+1],m.fillRect(_*25-9,-27,18,54);m.restore();continue}if(i.flag==="AZ"){for(let _=0;_<3;_++)m.fillStyle=["#00b8dd","#ee1939","#00a05b"][_],m.fillRect(-47,-27+_*18,94,18);m.fillStyle="white",m.font="bold 22px sans-serif",m.fillText("\u263E\u2726",0,2),m.restore();continue}m.beginPath();for(let[_,w]of[[0,-37],[9,-18],[18,-23],[14,-3],[29,-13],[28,-4],[39,-3],[31,6],[35,11],[14,20],[17,25],[2,23],[2,36],[-2,36],[-2,23],[-17,25],[-14,20],[-35,11],[-31,6],[-39,-3],[-28,-4],[-29,-13],[-14,-3],[-18,-23],[-9,-18]])m.lineTo(_,w);m.fill(),m.restore()}let v=new Jn(x);v.colorSpace=Ce,v.anisotropy=4,o.set(u,new Ae({map:v}))}let d=new ce(new Tn(h,f),o.get(u));d.position.copy(c),d.rotation.y=l,a.add(d)}}}}function ki({profile:i,n:t,length:e,point:n,add:s,roadMesh:r,runoff:a}){let o=new Map;return r.segments=[],{segment(c,l,h,f){let u=e/t,p=c*u,d=vn(i,p).edge,x=vn(i,p+u).edge,m=[[],[]];for(let g of[-1,1]){let _=function(A,T,I,S=0){let M=n(l,g*A,S),C=n(h,g*T,S);o.has(I)||o.set(I,[]);let D=o.get(I);for(let U of g>0?[v,C,y,v,M,C]:[v,y,C,v,C,M])D.push(U.x,U.y,U.z);v=M,y=C},v=n(l,0),y=n(h,0);_(d-.06,x-.06,f),_(d+.14,x+.14,16777215),em(i,p+u/2,g)&&(_(d+1.12,x+1.12,i.flag==="BR"?[34652,16766247,16777215][c%3]:c%2?16777215:14487590,.075),_(d+1.2,x+1.2,10066329));let w=g<0?0:1;m[0][w]=v,m[1][w]=y,_(9.76,9.76,a(p))}r.segments.push(m)},finish(){for(let[c,l]of o){let h=new de;h.setAttribute("position",new Ht(l,3)),h.computeVertexNormals(),s(h,c,0,0,0)}}}}var{cos:or,sin:zn,PI:rr}=Math,jn=46766,Ma=1655426,Tu=7615148,Xr=16136336,hn=16053237,Eu=1589610,Au=3160405,nm=[jn,Ma,Tu,Xr];function Cu(i){let t=Math.min(1,Math.max(0,(Math.abs(i-2400)-61)/82));return Math.tan(rr/15*(1+or(rr*t))/2)}function ol(){let i=[],t=[],e=new Le;function n(r,a,o,c,l,h,f=0){e.position.copy(r),e.rotation.set(0,l,f,"YXZ"),e.scale.set(a,o,c),e.updateMatrix(),i.push(e.matrix.clone()),t.push(new Gt(h))}function s(r){let a=new js(new Be,new Ae,t.length);i.forEach((o,c)=>{a.setMatrixAt(c,o),a.setColorAt(c,t[c])}),r.add(a)}return{light:n,attach:s}}function im({at:i,point:t,box:e},n){for(let s=-270;s<241;s+=15){let r=i(s),a=(o,c,l,h,f,u)=>{let p=t(r,o,c);e(p.x,p.y,p.z,l,h,f,u,0,r.h)};a(24,5.1,15.2,11.3,14,hn),a(16.9,2,13,4,.32,Au),a(16.8,7.8,15.2,4.6,.48,Eu),a(22,11,15.6,.64,18,hn),n(t(r,16.42,5),15.2,.3,.2,r.h,jn),n(t(r,12.9,11),15.2,.34,.18,r.h,12845055);for(let o=0;o<10;o++)a(-16-o*1.35,1+o*.94,15.3,1.8,1.4,[Ma,Tu,jn,hn][Math.floor(o/3)]);a(-28,7,.45,14,.45,Au),a(-23,14,15.4,.6,19,hn),n(t(r,-13.4,14),15.1,.38,.16,r.h,s%30?Xr:jn);for(let o=0;o<6;o++){let c=t(r,-17-o*2,2.4+o*1.39);for(let l=-6;l<=6;l+=2)e(c.x+l*or(r.h),c.y,c.z-l*zn(r.h),1.35,.8,.65,[hn,Xr,Ma,jn][(l+6+o)%4],0,r.h)}}}function sm({at:i,point:t,box:e,add:n,path:s,night:r},a){for(let h=4550;h<5480;h+=15){let f=i(h),u=t(f,104);e(u.x,u.y-.72,u.z,37,.55,180,r?1201028:43468,0,f.h);let p=t(f,14);if(e(p.x,p.y,p.z,16,.3,5,13617072,0,f.h),a(t(f,16,.4),15.4,.16,.22,f.h,jn),(h-4550)%60===0&&h<5370){let d=t(f,41+10*zn(h));e(d.x,d.y+.1,d.z,12,1.4,4,hn,0,f.h),e(d.x,d.y+1.6,d.z,7,1.8,3,Eu,0,f.h),a(t(f,41+10*zn(h),2.6),7,.28,3.2,f.h,16770748),e(d.x,d.y+5,d.z,.13,10,.13,hn),n(new he(2.4,8,3),hn,d.x,d.y+6,d.z,0,f.h)}}let o=t(i(5510),83),{x:c,z:l}=o;n(new ie(56,58,1.5,24),r?1201028:43468,c,-1.2,l),e(c,2,l,39,4,30,hn),e(c,8,l,26,10,20,16771535),n(new yn(10,18,8,0,2*rr,0,rr/2),jn,c,13,l);for(let h=0;h<12;h++){let f=h*rr/6;n(new ie(.6,.65,9,6),hn,c+17*or(f),8,l+13*zn(f))}for(let[h,f,u]of[[15,2.4,30],[30,3.4,2],[36,1.6,11]])n(new ie(f*.87,f,u,10),hn,c+18,h,l-12);n(new he(2.4,8,10),jn,c+18,45,l-12);for(let h of[26,31,40])a(new L(c+18,h,l-12),4.6,.65,4.6,0,16769961);for(let h=310;h<5780;h+=22)for(let f of[-1,1]){if(h>2220&&h<2570||f===1&&h>4550&&h<5480)continue;let u=i(h),p=t(u,f*(17+2*zn(h)));if(s.some(x=>(x.x-p.x)**2+(x.z-p.z)**2<14**2))continue;let d=7+2*zn(h*1.2);e(p.x,p.y+d/2-1,p.z,.46,d+3,.46,9855812);for(let x=0;x<6;x++){let m=x*rr/3;n(new he(.91,4.7,4),x%2?2200933:5354332,p.x+1.8*or(m),p.y+d,p.z-1.8*zn(m),-1.79,m)}}for(let h=100;h<6e3;h+=72){let f=i(h),u=t(f,(h<4120||h>5540?1:-1)*(65+28*zn(h)));if(s.some(x=>(x.x-u.x)**2+(x.z-u.z)**2<34**2))continue;let p=29+20*zn(h*.56);e(u.x,u.y+p/2-3,u.z,22,p+6,21,2507888,0,f.h);for(let x=3;x<p;x+=4){let m=u.clone();m.y+=x,r?a(m,22.2,.75,21.2,f.h,x%3?5013950:16766609):e(m.x,m.y,m.z,22.2,1,21.2,11130858,0,f.h)}let d=u.clone();d.y+=p,a(d,22.5,.9,21.5,f.h,h%5?jn:Xr)}}function Ru(i){let{at:t,point:e,box:n}=i,s=ol(),r=Bi({...i,paint:(c,l)=>c>2290&&c<2510||c>5460&&c<5610?c%15<7.5?hn:Ma:nm[Math.floor(c/48+(l>0?2:0))%4]}),a=zi(i);for(let c=-5;c>=-90;c-=4){let l=t(c),h=((c+5)%8===0?-1:1)*2.6,f=e(l,h,.035);n(f.x,f.y,f.z,.16,.02,2.75,hn,0,l.h);for(let u of[-1,1]){let p=e(t(c-.72),h+u*1.35,.04);n(p.x,p.y,p.z,1.56,.02,.13,hn,0,l.h)}}for(let[c,l]of r.segments.entries()){let h=c*r.step;if(h<2240||h>2540)continue;let{p:f,q:u}=l[1];s.light(f.clone().lerp(u,.5).add(new L(0,1.26,0)),f.distanceTo(u)+.06,.14,.29,Math.atan2(f.z-u.z,u.x-f.x),c%16<8?Xr:jn)}im(i,s.light),sm(i,s.light);for(let[c,l]of[[443,1],[505,-1],[960,1],[1560,-1],[2350,1],[2400,1],[2450,1],[3040,-1],[4245,1],[5510,1],[5550,1]])for(let h=-1;h<=1;h++){let f=r.segments[Math.round((c+h*7)/r.step)][l>0?1:0],u=f.p,p=f.q,d=Math.atan2(p.z-u.z,u.x-p.x),x=u.x+.13*l*zn(d),m=u.z+.13*l*or(d);n(x,u.y+2.35,m,2.6,2.1,.16,1054005,0,d);for(let g of[-1,1]){let v=new L(x+.1*l*zn(d),u.y+2.35+.37*g,m+.1*l*or(d));s.light(v,1.21,.26,.12,d,16768834,g*.74)}}let o=ki({...i,runoff:c=>c>2230&&c<2550?7360937:298649});return{walls:r,road:o,attach(c){a.attach(c),s.attach(c)}}}var{sin:Se,cos:ze,PI:je}=Math,tt=16053759,ht=14358067,Jt=1325446,ke=4213091,Mn=1660023,yi=3795455,kn=16730794,ds=16764531;function Ve(i,t,e,n){let s=ol(),r=zi(i),a=Bi({...i,paint:t}),o=ki({...i,runoff:e}),{at:c,point:l,box:h,path:f}=i,u=(g,v)=>!f.some(y=>(y.x-g.x)**2+(y.z-g.z)**2<v*v);function p(g,v,y,_,w,A,T,I=0,S=!1){let M=c(g),C=l(M,v,y);S?s.light(C,_,w,A,M.h,T,I):h(C.x,C.y,C.z,_,w,A,T,I,M.h)}function d(g,v,y,_,w=!0,A=12){for(let T=g;T<v;T+=A){let I=c(T),S=l(I,y*23);if(u(S,20)){for(let M=0;M<9;M++){let C=y*(17+M*1.35);p(T,C,1+M*.9,12.4,1.8,1.5,_[Math.floor(M/3)]);for(let D=-5;D<=5;D+=2){let U=l(I,C,2.2+M*.9);U.x+=ze(I.h)*D,U.z-=Se(I.h)*D,s.light(U,1.32,.8,.68,I.h,[..._,tt,ke][Math.abs(D*3+M+T)%5])}}w&&(p(T,y*27,6.6,.4,14,.4,ke),p(T,y*23,13.4,12.7,.58,19,tt),p(T,y*13.4,13.4,12.35,.42,.18,_[0],0,!0))}}}function x(g,v,y,_){for(let w=g;w<v;w+=12)p(w,y*24,4.7,12.3,11,15,tt),p(w,y*16.4,2,10,4,.28,ke),p(w,y*16.3,7.8,12.1,4.3,.51,Mn),p(w,y*16,5.1,12.1,.58,.23,_,0,!0),p(w,y*22,10.6,12.3,.55,19,tt)}function m(g,v,y,_=12){for(let w=g;w<v;w+=_){let A=l(c(w),y*(23+5*Se(w)));if(!u(A,17))continue;let T=7+2*Se(7*w);h(A.x,A.y+T/2-3,A.z,.65,T+6,.65,6832937),i.add(new _n(T*.56),Se(w)>0?2520904:6590530,A.x,A.y+T,A.z)}}for(let g=0;g<22;g++){let v=-3-g*4,y=g%2?2.6:-2.6;p(v,y,.046,.16,.022,2.8,tt);for(let _ of[-1,1])p(v-.74,y+_*1.35,.05,1.6,.024,.13,tt)}return n({...i,light:s.light,sign:r.sign,clear:u,block:p,stands:d,pits:x,trees:m}),{walls:a,road:o,attach(g){r.attach(g),s.attach(g)}}}function Iu({at:i,point:t,light:e,box:n,add:s},r,a,o,c){let l=i(r),h=t(l,a),f=h.y+o+7,u=l.h+je/2,p=(d,x)=>new L(h.x+ze(u)*d,f+x,h.z-Se(u)*d);for(let d of[-1,1]){let x=p(d*o*.22,-(o+9)/2);n(x.x,x.y,x.z,1.6,o+15,2,tt,d*.37,u)}for(let d of[o,o*.94])s(new Kn(d,.52,5,48),tt,h.x,f,h.z,0,u);for(let d=0;d<32;d++){let x=d*je/16,m=p(o*ze(x),o*Se(x));e(m,o*.18,.73,1.24,u,d%2?c:tt,x+je/2),d%2===0&&e(p(o*.49*ze(x),o*.49*Se(x)),o,.32,.5,u,c,x),n(m.x,m.y-1.6,m.z,3.8,2.75,3,d%2?c:ke,0,u)}s(new ie(3,3,4,12),c,h.x,f,h.z,0,u,je/2)}function Pu(i){return Ve(i,t=>[17027,6364038,1214343,12066638][Math.floor(t/48)%4],()=>4550791,t=>{let{at:e,point:n,box:s,light:r,stands:a,pits:o,block:c,night:l,clear:h,trees:f}=t;o(-186,174,1,yi),a(-180,180,-1,[kn,Jt,6498221]),a(1460,1610,1,[Jt,ht,tt]),a(3760,4030,-1,[kn,Jt,tt],!1),f(650,1360,1,26),f(1920,2440,-1,22);for(let d of[-1,1]){for(let x=0;x<17;x++){let m=2756+5*x,g=je*(x+.5)/17,v=5+7*Se(g),y=d*8.15;c(m,y,v,5.65,.64,.8,tt,-Math.atan(.52*ze(g))),c(m,y,4.35,5.2,.42,.7,tt),c(m,y,2.5+v/2,.27,v-4,.36,tt),c(m,y,v+.43,5.65,.15,.25,ds,-Math.atan(.52*ze(g)),!0),c(m,y,3.25,5.9,.26,.4,tt,(x%2?1:-1)*.52)}for(let x of[2754,2840])c(x,d*8.5,3.8,2.1,8.5,2,tt)}let u=e(4070),p=n(u,162);u.h-=.75;for(let d=-1;d<=1;d++){let x=p.x+50*d*ze(u.h),m=p.z-50*d*Se(u.h);s(x,45,m,34,120,28,Mn,0,u.h);for(let g=0;g<24;g++)r(new L(x,10+4*g,m),34.4,1.35,28.5,u.h,l?g%5===0?ds:6730462:12049663);for(let g of[-1,1])s(x+g*16*ze(u.h),47,m-g*16*Se(u.h),1.6,115,30,tt,0,u.h)}s(p.x,106,p.z,174,6,40,tt,0,u.h),r(new L(p.x,108,p.z),175,1.6,41,u.h,yi);for(let d=0;d<9;d++){let x=n(e(3950),70+d*9);h(x,45)&&s(x.x,-5,x.z,65,.6,12,1932961,0,e(3950).h)}Iu(t,4550,85,43,yi);for(let d=0;d<4920;d+=43){let x=n(e(d),(d%2?-1:1)*(83+43*Se(d)));if(!h(x,36)||x.distanceTo(p)<110||d>3780&&d<4670)continue;let m=30+Math.round(34*(1+Se(d*1.4)));s(x.x,x.y+m/2-7,x.z,22,m+14,21,l?1385280:4220554);for(let g=4;g<m;g+=4)r(new L(x.x,x.y+g,x.z),22.3,1.25,21.3,0,l?[5011877,16766615,2177114][(d+g)%3]:10405342);r(new L(x.x,x.y+m,x.z),22.5,1.2,21.5,0,[kn,yi,ds][d%3])}})}function Lu(i){return Ve(i,t=>[tt,ht,2523991][Math.floor(t/10)%3],t=>t>5100&&t<5400?1476952:t>3500&&t<3880||t>2e3&&t<2300?12756346:6394707,t=>{let{block:e,stands:n,pits:s,trees:r,at:a,point:o,box:c,sign:l}=t;n(-193,300,-1,[ht,tt,Jt]),s(-196,185,1,ht),n(455,575,-1,[tt,ht,tt],!1),n(848,936,1,[ht,tt,Jt],!1),n(2590,2692,1,[ht,tt,ht],!1),n(5070,5170,-1,[ht,tt,Jt]),Iu(t,5100,-120,36,ht);for(let h of[-1,1])r(680,1820,h),r(1860,2210,h),r(2450,4550,h,11),r(4840,5010,h);for(let h of[-1,1]){for(let f of[2299,2347]){let u=o(a(f),14*h);c(u.x,u.y+3,u.z,2.4,11,2.4,9541795)}e(4690,h*14.8,-.52,58,1.05,.51,ht)}l(2305,0,9.25,17,1.38,"SUZUKA CIRCUIT","#c12030");for(let h=2662;h<=2722;h+=10)l(h,12,2.35,2.4,1.6,"\u276E","#ffe138",-.55)})}function Du(i){return Ve(i,t=>[Jt,tt,ht,tt][Math.floor(t/22)%4],t=>t>3480&&t<4150||t>5380&&t<5720?Jt:6068297,t=>{let{at:e,point:n,box:s,block:r,stands:a,pits:o,trees:c,light:l,clear:h,sign:f}=t;o(-160,200,1,ht);for(let u=-160;u<=200;u+=12){let p=m=>13+Math.abs(Math.sin((m+160)*je/120))*8,d=p(u+6)-p(u-6),x=(p(u+6)+p(u-6))/2;r(u,22,x,Math.hypot(12,d)+.24,.85,25,tt,-Math.atan(d/12)),r(u,10,x-.45,Math.hypot(12,d)+.2,.65,.82,ht,-Math.atan(d/12)),r(u,19,(x+10)/2,1.2,x-9,1.2,ke)}a(-139,226,-1,[Jt,tt,ht]),a(735,860,-1,[Jt,tt,Jt],!1),a(1820,1940,1,[Jt,tt,ht]),a(2720,3020,-1,[Jt,Jt,tt]),a(3710,3860,1,[ht,tt,Jt],!1),a(4880,5030,-1,[Jt,tt,ht],!1),a(5490,5680,-1,[Jt,ht,tt]);for(let[u,p]of[[350,650],[1160,1610],[3080,3390],[4200,4770],[5130,5320]])c(u,p,-1,22);for(let u=4290;u<4720;u+=84){let p=n(e(u),58);if(h(p,38)){r(u,58,4,62,12,29,9542045),r(u,43,4,48,8,.35,ke);for(let d of[-1,1])r(u,58+d*7.5,12,64,.55,16,tt,0);r(u,24,6,.22,14,.22,ke);for(let d=0;d<5;d++)r(u+d*.8,24,12.6-d*.12,.85,1.15-.12*d,1.15-.12*d,d%2?tt:ht)}}for(let[u,p,d]of[[3780,"BECKETTS",1],[4030,"CHAPEL",-1],[4915,"STOWE",-1],[5475,"CLUB",1]])f(u,d*10.4,2.6,6,1.3,p,"#172652");for(let u=3490;u<4110;u+=10){let p=Math.sin((u-3500)/44)>0?1:-1,d=e(u);h(n(d,p*19),16)&&(r(u,p*19,1.2,.15,3,.15,ke),l(n(d,p*19,2.8),.12,1,2.1,d.h,u%20?ht:Jt))}})}var Me=34652,Qn=16766247;function Uu(i){return Ve(i,t=>[Me,Qn,Jt][Math.floor(t/18)%3],()=>Me,({at:t,point:e,block:n,clear:s,stands:r,pits:a,trees:o})=>{a(-160,190,1,Me);for(let[c,l,h]of[[-210,222,-1],[273,388,1],[745,980,1],[1300,1450,1],[3090,3290,1],[3730,4030,-1]])r(c,l,h,[Me,Qn,Jt],c<0||c>3500);o(650,1200,-1),o(1430,1870,1),o(2810,3120,-1);for(let c=250;c<1510;c+=33){let l=83+31*Se(c),h=29+18*ze(c);if(s(e(t(c),l),35)){n(c,l,h/2-5,21,h+12,17,c%2?15711879:16376533);for(let f=4;f<h;f+=4)n(c,l-8.6,f,17,1.8,.4,Mn),n(c-10.55,l,f,.4,1.8,13,Mn)}}})}function Nu(i){return Ve(i,t=>Math.floor(t/20)%2?tt:ht,t=>t>290&&t<480||t>1190&&t<1440||t>3580&&t<4030?ht:7907650,({at:t,point:e,add:n,block:s,clear:r,stands:a,pits:o})=>{o(-150,180,1,ht),a(-145,223,-1,[ht,tt,ht]);for(let[h,f,u]of[[390,830,-1],[1150,1300,-1],[1930,2140,-1],[3590,3760,-1]])a(h,f,u,[16740379,ht,tt],!1);for(let h=420;h<3910;h+=13){let f=-34-18*(1+Se(h)),u=e(t(h),f);if(!r(u,21))continue;let p=12+4*ze(h);if(n(new he(5,p+6,5),h%2?1459767:2651217,u.x,u.y+p/2-3,u.z),h%5===0){let d=e(t(h),-220);r(d,150)&&n(new he(135,145+55*Se(h),7),4355420,d.x,d.y-15,d.z)}}let c=t(720),l=e(c,69);r(l,50)&&(n(new Kn(32,1.85,5,28),ke,l.x,l.y+25,l.z,0,c.h+je/2),s(720,69,4,12,10,26,6910333),s(720,69,10,14,2,28,ht))})}function Fu(i){return Ve(i,t=>[Me,tt,ht][Math.floor(t/20)%3],t=>t>3510&&t<4e3?13706882:Me,({at:t,point:e,block:n,clear:s,stands:r,pits:a,trees:o})=>{a(-78,275,1,Me),r(-80,342,-1,[Me,tt,ht]),r(1060,1250,-1,[ht,tt,Me],!1),r(1940,2060,1,[Me,tt,ht]);for(let c of[-1,1])o(360,1020,c,11),o(1370,1860,c),o(2400,3360,c,10);for(let[c,l,h]of[[3560,3650,-1],[3650,3730,1],[3730,3840,1],[3840,3950,-1]]){let f=c===3730?4:9;r(c,l,h,[Me,tt,ht],!1,f);for(let u=c;u<l;u+=f)if(s(e(t(u),h*35),30)){for(let p=0;p<8;p++)n(u,h*(29+p),10+p,14,2,1.4,[ht,tt,Me][Math.floor(p/3)]);if(n(u,h*37,11,14,23,1,ke),n(u,h*36,22,14,1.1,5,tt),u%24<12){n(u,h*35,25,.22,6,.22,ke);for(let p=0;p<3;p++)n(u+1+p*1.6,h*35,27,1.65,2.7,.14,[Me,tt,ht][p])}}}})}function Ou(i){return Ve(i,t=>[Me,Qn,Me,tt][Math.floor(t/24)%4],()=>1476186,({at:t,point:e,block:n,clear:s,stands:r,pits:a,trees:o})=>{a(-186,196,1,Me),r(-190,230,-1,[Me,Qn,Me]);for(let[c,l,h]of[[275,405,-1],[960,1100,-1],[1810,1970,-1],[3280,3410,1],[4050,4200,-1],[4630,4760,1]])r(c,l,h,[Me,tt,Qn],!1);for(let[c,l]of[[480,910],[1290,1780],[2020,3170],[3490,3990],[4850,5050]])o(c,l,-1,10),o(c,l,1,24);for(let c=2130;c<3230;c+=16)if(s(e(t(c),61),54)&&(n(c,61,.05,30,1,89,2725309),c%96===18)){n(c,47,1,10,1.4,3,tt),n(c,47,8,.22,14,.22,ke);for(let l=0;l<7;l++)n(c+l*.45,47,14-1.8*l,1+.9*l,1.85,.3,l===4?Qn:tt)}for(let c=3490;c<3840;c+=38){if(!s(e(t(c),-105),40))continue;let l=35+20*ze(c);n(c,-105,l/2-3,26,l+9,26,Mn);for(let h=5;h<l;h+=5)n(c,-105,h,27,.7,27,tt)}})}function Bu(i){return Ve(i,t=>Math.floor(t/32)%2?ht:tt,()=>3247753,({at:t,point:e,add:n,block:s,stands:r,pits:a,trees:o,clear:c})=>{a(-330,68,1,ht),r(-326,70,-1,[ht,tt,ht]);for(let l of[-246,-52]){for(let h of[-1,1])s(l,17*h,10,6,23,3,ke);s(l,0,20,19,7,63,Mn);for(let h of[16,20,24])s(l,0,h,20,.75,65,tt);for(let h=-30;h<=30;h+=5)s(l+9.6,h,20,.24,7,.35,ke);s(l,0,25,24,.9,69,ht)}for(let[l,h,f]of[[170,400,-1],[1090,1260,-1],[2600,2790,1],[4210,4480,-1]]){r(l,h,f,[ht,tt,Jt],!1);for(let u=l;u<h;u+=18){let p=e(t(u),f*24);c(p,21)&&(s(u,f*24,7,.6,16,.6,ke),n(new ie(11,1,3,12),tt,p.x,p.y+15,p.z),n(new ie(11,11,.4,12),ht,p.x,p.y+16.5,p.z))}}o(1380,2060,-1),o(2980,4160,1,16)})}function zu(i){return Ve(i,t=>Math.floor(t/32)%2?ht:tt,t=>t>500&&t<780||t>2430&&t<2700||t>4630&&t<4950?12920882:15123082,({at:t,point:e,add:n,block:s,stands:r,pits:a,clear:o})=>{a(-185,260,1,ht),r(-170,252,-1,[tt,ht,tt]),r(480,710,-1,[ht,tt,ht]),r(1210,1450,-1,[tt,ht,tt]),r(4680,4860,-1,[ht,tt,ht]);let c=e(t(315),43);for(let l=0;l<8;l++){let h=11+l*.72,f=c.y+3+l*5;n(new ie(h,h,6,20),Mn,c.x,f,c.z),n(new ie(h+2,h+2,.85,20),tt,c.x,f+2,c.z);for(let u=0;u<24;u++){let p=u*je/12;s(315+h*ze(p),43+h*Se(p),3+l*5,.7,4,.7,l%2?ht:ds,0,!0)}}n(new he(19,8,20),tt,c.x,c.y+46,c.z);for(let l=620;l<4850;l+=57){let h=-87+17*Se(l),f=e(t(l),h);o(f,58)&&n(new he(55,28+12*ze(l),8),l%2?13079127:15187586,f.x,f.y-4,f.z)}for(let l=1270;l<2350;l+=28){let h=e(t(l),24);if(o(h,19)){s(l,24,4,.72,12,.72,8803380);for(let f=0;f<6;f++)n(new he(1.45,7,4),3504459,h.x,h.y+10,h.z,1.4,f*je/3)}}})}function ku(i){return Ve(i,t=>[4986238,9904476,1331577][Math.floor(t/38)%3],()=>5722981,({at:t,point:e,add:n,block:s,clear:r,stands:a,pits:o,light:c})=>{o(-186,70,1,kn),a(-160,75,-1,[kn,Jt,tt]),a(1310,1480,-1,[yi,Jt,kn],!1),a(4950,5080,1,[kn,tt,Jt]);let l=e(t(1810),-80,41);n(new yn(45,28,18),2365009,l.x,l.y,l.z);for(let h=-9;h<=9;h++){let f=h*4.5,u=Math.sqrt(2025-f*f);n(new Kn(u,1.52,5,36),[yi,Jt,kn,ds][Math.floor((h+9)/5)],l.x,l.y+f,l.z,0,0,je/2)}for(let h of[-1,1])for(let f=3170;f<4990;f+=63){let u=h*(52+12*Se(f)),p=43+32*ze(f),d=[kn,yi,ds,12411135][Math.floor(f/63)%4];if(r(e(t(f),u),35)){s(f,u,p/2-4,42,p+10,29,f%2?2634580:4796503);for(let x=4;x<p;x+=5)s(f,u-h*14.6,x,40,.8,.3,d,0,!0),s(f+21.1,u,x,.3,.8,27,d,0,!0);for(let x of[-20,20])s(f+x,u-h*15,p/2,.8,p,.7,d,0,!0);s(f,u,p+1,44,2,31,d,0,!0)}}for(let h=3210;h<4900;h+=18){let f=t(h);for(let u of[-1,1])c(e(f,u*11,1.28),18,.15,.23,f.h,u<0?kn:yi)}})}function Vu(i){let t=Math.max(0,Math.min(1,(273.5-Math.abs(i-2490))/96));return-.24*t*t*(3-2*t)}function Gu(i){return Ve(i,t=>[ht,tt,7942508][Math.floor(t/25)%3],t=>t>2200&&t<2800?ht:12296320,({at:t,point:e,clear:n,block:s,stands:r,pits:a,trees:o})=>{a(-145,108,1,ht),r(-160,140,-1,[ht,Qn,ht]),r(2210,2780,-1,[ht,Qn,ht],!1,10);for(let c=2210;c<2780;c+=10){s(c,-33,10,14,24,7,11031608);for(let l=0;l<6;l++)s(c,-(29+l),10+l,14,2,1.6,l%3?ht:Qn);s(c,-30,20,14,.7,12,tt),s(c,-24,20,14,.8,.4,ht)}for(let c of[-1,1])for(let l=500;l<1240;l+=105)if(n(e(t(l),c*55),49)){s(l,c*55,4,82,18,55,14604230),s(l,c*27,6,78,8,.6,Mn);for(let h of[-37,37])s(l+h,c*26,7,2,16,2,ht);s(l,c*26,15,76,2,2,ht);for(let h=-30;h<=30;h+=10)s(l+h,c*55,14,5,2,54,tt)}for(let c of[-1,1])o(1400,2060,c,19),o(3100,3720,c,21),o(4e3,4480,c,17);r(4510,4640,1,[ht,Qn,ht]),r(4960,5110,-1,[ht,tt,ht])})}function Hu(i){return Ve(i,t=>[ht,tt,Jt][Math.floor(t/24)%3],t=>t>810&&t<1710||t>3450&&t<4560?[Jt,tt,ht][Math.floor(t/13)%3]:8756817,({at:t,point:e,add:n,box:s,stands:r,pits:a,trees:o})=>{a(-166,155,-1,Jt),r(-175,200,1,[ht,tt,Jt]);for(let[f,u,p]of[[255,393,1],[1210,1390,-1],[2180,2320,1],[3350,3500,1],[4930,5110,1]])r(f,u,p,[ht,tt,Jt],!1);o(1770,2120,1),o(2450,3150,-1,23);let c=t(4300),l=e(c,80),h=(f,u,p,d,x,m,g,v=0)=>s(l.x+f,l.y+u,l.z+p,d,x,m,g,v);for(let f of[-1,1]){h(f*4,32,0,1.4,74,7,tt);for(let u=0;u<8;u++)h(0,4+u*8,f*4,11,.85,.85,tt,u%2?je/4:-je/4)}h(0,66,0,23,4,17,Mn),h(0,63,0,25,1.3,18,tt);for(let f=-8;f<=8;f+=2){h(-7,29,f,.85,64,.85,ht);for(let u=0;u<10;u++){let p=(u+.5)*je/20;h(5-12*ze(p),61+12*Se(p),f,2.2,.9,.9,ht,je/2-p)}h(12,73,f,14,.9,.9,ht)}})}function Wu(i){return Ve(i,n=>[16738569,tt,Jt][Math.floor(n/24)%3],()=>15125132,({at:n,point:s,add:r,block:a,clear:o,stands:c,pits:l})=>{l(-160,213,1,16738569),c(-160,272,-1,[16738569,tt,16738569]);for(let[h,f,u]of[[333,542,-1],[845,1e3,1],[2240,2400,-1],[3090,3220,-1],[3520,3670,-1],[3760,3960,-1]]){c(h,f,u,[16738569,16738569,ht],!1,h===845?6:9);for(let p=h;p<f;p+=25)if(o(s(n(p),u*28),21)){a(p,u*28,12,.18,12,.18,ke);for(let d=0;d<3;d++)a(p+2,u*28,17-d*.87,4,.9,.13,[ht,tt,Jt][d])}}for(let h of[-1,1])for(let f=540;f<3480;f+=26){let u=h*(52+15*Se(f)),p=s(n(f),u);if(!o(p,36))continue;let d=12+6*ze(f),x=new ln(1,0).scale(25,d,24);r(x,f%3?15125132:10467928,p.x,p.y-2,p.z);for(let m=-2;m<=2;m++)a(f+m,u-h*8,d*.63,.33,3,.4,8559681,m*.21)}})}function Xu(i){return Ve(i,t=>[ht,tt,Me][Math.floor(t/22)%3],t=>t>2030&&t<2200?Me:12296557,({at:t,point:e,add:n,block:s,clear:r,stands:a,pits:o,trees:c})=>{o(-170,192,1,ht),a(-177,240,-1,[ht,tt,Me]);for(let l=-165;l<235;l+=16){for(let h of[-1,1])s(l+4*h,-23,15,8.6,.6,19,tt,h*.28);s(l,-13.6,14,.32,2.4,.32,ht)}for(let[l,h,f]of[[280,450,-1],[768,950,1],[2040,2160,-1],[3190,3340,-1],[3470,3600,1],[3700,3940,-1]])a(l,h,f,[ht,tt,Me],!1);for(let l of[-1,1]){for(let[h,f]of[[470,757],[970,2e3],[2210,3050]])c(h,f,l,10);for(let h=490;h<3330;h+=38){let f=e(t(h),l*(74+10*Se(h)));if(r(f,55)){n(new ln(1,0).scale(46,27+10*Se(h),43),4750901,f.x,f.y-7,f.z);for(let u=-2;u<=2;u++)n(new he(5,14,6),2578488,f.x+u*7,f.y+16+5*ze(u+h),f.z)}}}for(let[l,h]of[[2064,-1],[2185,1]])for(let f=0;f<4;f++)s(l+f*4,h*9.5,.67,.5,1.35,.5,f%2?tt:ht)})}function qu(i){return Ve(i,e=>Math.floor(e/32)%2?1202310:tt,()=>1297872,({at:e,point:n,block:s,clear:r,stands:a,pits:o,night:c})=>{o(-124,149,-1,1297872),a(-132,180,1,[Jt,1297872,tt]),a(1210,1390,1,[Jt,tt,1297872]),a(2440,2600,1,[1297872,tt,Jt]),a(3470,3750,1,[Jt,tt,1297872]);for(let l of[-1,1]){let h=c?l<0?11231743:yi:tt;for(let f=-8;f<=8;f++){let u=4580+f*6,p=19+14*Math.sqrt(1-(f/9)**2);s(u,l*34,p/2-3,6.4,p+6,30,Mn);for(let d=5;d<p;d+=5)s(u,l*18.8,d,6.3,.55,.5,tt);s(u,l*34,p,6.5,1.2,33,h,0,!0);for(let d=3;d<p;d+=7)for(let x of[-1,1])s(u,l*(17.3-1.6*Se(d*je/p)),d,9.3,.42,.45,h,x*.85,!0)}}s(4580,0,13,16,6,40,Mn);for(let l of[10,16])s(4580,0,l,17,.6,40,tt,0,!0);for(let l=-8;l<=8;l++)s(4571.8,l*2.2,13,.4,6,.45,c?kn:Jt,0,!0);for(let l=3780;l<4100;l+=26)r(n(e(l),46),41)&&(s(l,46,-1,36,1.6,63,1277344),s(l,31,1,20,3,7,tt),s(l,31,3,14,2,6,c?16766610:Mn,0,c),s(l,31,4.2,15,.55,7,tt),s(l,31,5.3,8,2,5,c?16766610:Mn,0,c),s(l,31,6.4,9,.5,6,tt),s(l,31,9,.22,6,.22,ke),s(l,31,12,.5,.5,.5,ds,0,!0))})}var Vi=14726524,un=16772557,Vn=12472371,qr=31079,vi=1530022,{PI:Te,sin:pe,cos:Qe}=Math;function Sa({box:i,light:t},e,n){let s=(o,c,l)=>new L(e.x+o*Qe(n)+l*pe(n),e.y+c,e.z-o*pe(n)+l*Qe(n));function r(o,c,l,h,f,u,p,d=0){let x=s(o,c,l);i(x.x,x.y,x.z,h,f,u,p,d,n)}return{part:r,detail:(o,c,l,h,f,u,p,d=0)=>t(s(o,c,l),h,f,u,n,p,d),pos:s}}function rm(i){let{at:t,point:e,clear:n,night:s}=i,r=[16774107,13732960,15516537,16047804,12638696,16776436,14920339],a=3290428;for(let o of[-1,1]){let c=0;for(let l=1100;l<5850;){let h=l>5150,f=h||l>3790||l>2480&&l<2670,u=f?16:8+c*7%5,p=c+++(o<0?3:0),d=l+u/2;l+=u+(p%9===0?5:.05);let x=(M,C)=>d>=M&&d<C;if(x(4680,4910)||x(3520,3930)||x(2940,3060)||x(1350,1490)||o>0&&(x(1120,1190)||x(1270,1570)||x(2110,2280)||x(2670,3200)||x(4070,4380))||o<0&&(x(1180,1330)||x(1970,2060)||x(2750,3170)||x(3200,3260)))continue;let m=t(d),g=h&&o<0?33:f?20:17.2,v=e(m,o*g);if(!n(v,Math.hypot(u/2,6.65)+8.15))continue;let{part:y,detail:_}=Sa(i,v,m.h+(o<0?Te:0));if(!f&&p%19===2&&d>1580&&d<2490){y(0,2,0,u,10,11,16775915),y(0,7,0,u+.55,.4,12,Vn),_(0,.62,5.55,u,1.24,.15,vi);for(let M of[-u*.32,0,u*.32])_(M,4.85,5.61,1.74,2.52,.23,vi),_(M,4.85,5.76,1.41,2.24,.15,M===0?6438956:2704228),_(M,1.37,5.65,1.94,2.75,.3,vi),_(M,1.37,5.84,1.58,2.53,.1,6766893);for(let M=0;M<9;M++){let C=Te*(M+.5)/9;_(.84*Qe(C),2.72+.84*pe(C),5.72,.24,.35,.3,vi,C)}_(0,3.55,6.1,3.8,.25,1.4,un),_(0,4.4,6.75,3.8,.11,.11,a);for(let M=-4;M<=4;M++)_(.44*M,4,6.75,.07,.8,.07,a);continue}let w=x(1490,1550)?4:f?d>3900&&d<4480?1+p%5:3+p%3:1+p%2,A=x(1490,1550)?9873774:x(2090,2150)&&o<0?10176592:x(2300,2370)&&o<0?5665210:h?[15642002,16766623,15187606,16773071][p%4]:r[p%7],T=3.6+w*3.1,I=p%5===0?vi:10185542;y(0,T/2-2,0,u,T+4,11,A),y(0,T,0,u+.4,.38,11.8,p%3?un:Vn),p%3===0&&(y(u*.2,T+.9,0,u*.45,1.8,5,un),y(u*.2,T+1.9,0,u*.5,.25,5.4,Vn)),_(0,.5,5.55,u,1,.15,p%5?10060919:vi);let S=f?4:3;for(let M=0;M<w;M++){let C=4.8+M*3.1;for(let D=0;D<S;D++){let U=u*((D+.5)/S-.5),B=(D+p+M*2)%4===0,W=!B&&(f?D%2===0:D===1&&M===0);if(_(U,C,5.58,1.65,W?2.45:1.75,.16,B?12036756:s&&(D+M+p)%3?16767892:2569280),_(U,C+.99,5.7,1.95,.19,.28,p%5?16377806:vi),!!W){_(U,C-1.24,6,2.85,.21,1.15,un),_(U,C-.49,6.54,2.85,.1,.1,a);for(let V of[-1,0,1])_(U+1.34*V,C-.86,6.54,.08,.8,.09,a)}}}if(f&&p%3!==1&&(!h||p%4===0)){_(0,1.45,5.62,u-2,2.9,.2,2506312),_(0,3.05,6.35,u-1,.42,1.85,p%2?qr:Vn);for(let M of[-4,0,4])_(M,1.4,5.8,.18,2.8,.16,un)}else _(-u*.24,1.5,5.65,2.1,3,.25,6766893),_(u*.19,1.38,5.68,u*.39,2.75,.25,p%2?10721162:5986128),_(-u*.24,3.1,5.75,2.6,.24,.45,I)}}}function om({at:i,point:t,block:e,light:n,clear:s,box:r,add:a,trees:o}){let c=[15841923,16771265,14850945,16108940,11129027,15981503];for(let l of[-1,1])o(475,755,l,16),o(2700,3070,l,26);for(let l=1500;l<5170;l+=32)for(let h of[-1,1]){if(h===1&&(l<1750||l>4e3&&l<4500||l>4650&&l<4910)||!s(t(i(l),h*49),36))continue;let f=10+5*pe(l);e(l,h*49,f/2-3,31,f+6,21,c[l%5]),e(l,h*49,f,32,.65,22,Vn);for(let u=3;u<f;u+=3)e(l,h*38,u,27,1.3,.55,5858674)}for(let l=4040;l<4490;l+=19){let h=7+2*pe(l);e(l,38,h/2-2,19,h+4,16,c[l%6]),e(l,38,h,19.5,.7,17,Vn),e(l,29.9,4,13,1.8,.4,4216166)}o(4710,4890,-1,22),o(1340,1480,-1,23);for(let l=1230;l<1650;l+=9){let h=i(l);for(let f of[18,43,66]){let u=t(h,f+2*pe(l));if(!s(u,15))continue;let p=f===18?1.9:4+2*pe(l);a(new ln(p,0),l%2?7439929:5468227,u.x,u.y+p*.48,u.z)}}for(let l of[-1,1])for(let h=1350;h<1620;h+=17){let f=t(i(h),l*93);if(!s(f,30))continue;let u=14+6*Qe(h);e(h,l*93,u/2-2,18,u+4,18,c[h%6]),e(h,l*93,u,18.3,.52,18.5,Vn)}for(let l=540;l<1100;l+=18){let h=i(l),f=t(h,-26);if(s(f,20)){r(f.x,f.y,f.z,.6,6,.6,7491893),a(new _n(3.4),4489267,f.x,f.y+4,f.z);for(let u=0;u<9;u++){let p=f.clone(),d=u*2.4;p.x+=3*Qe(d),p.z+=3*pe(d),p.y+=4+pe(u),n(p,.46,.48,.46,d,16751114)}}}for(let l=0;l<19;l++){let h=-1070+100*pe(l*7),f=460-116*l;s({x:h,z:f},205)&&a(new ln(1,0).scale(184,115+65*pe(l*4),197),l%2?5862744:7439193,h,-37,f)}}function am(i){let t=i.at(1405),e=i.point(t,28),{part:n,detail:s}=Sa(i,e,t.h),r=[10252116,11370597,11766384,9856592];for(let a=-4;a<=4;a++){let o=a*13;n(o-6.5,0,0,3.8,11,3.4,r[(a+4)%4]);for(let c of[-1,1]){let l=new zr;l.moveTo(6.5*c,5.45);for(let f=0;f<=8;f++){let u=f*Te/24;l.lineTo(c*(9.2*Qe(u)-4.6),5.45+9.2*pe(u))}l.lineTo(0,16),l.lineTo(6.5*c,16),l.closePath();let h=new ua(l,{depth:3.4,bevelEnabled:!1});h.translate(0,0,-1.7),i.add(h,11501665,e.x+o*Qe(t.h),e.y,e.z-o*pe(t.h),0,t.h);for(let f=0;f<8;f++){let u=(f+.5)*Te/24;n(o+c*(9.48*Qe(u)-4.6),5.45+9.48*pe(u),1.73,.54,1.26,.15,r[f%4],c*u)}}for(let c=0;c<12;c++)s(o+5.9*pe(c*27),14+c%4*.51,1.72,.8,.32,.13,r[c%4])}n(58.5,0,0,3.8,11,3.4,Vi),n(0,16.25,0,121,.55,3.65,9856078)}function cm({at:i,point:t,add:e,box:n}){let s=t(i(4435),154),r=(o,c,l,h)=>e(new ie(c,c,l,8),h,s.x,s.y+o,s.z),a=12820088;n(s.x,s.y+9,s.z,13,35,13,a);for(let o of[12,26])n(s.x,s.y+o,s.z,14,1.1,14,Vi);r(32,7.3,12,a);for(let[o,c,l]of[[38,7.2,12],[51,4.6,6],[58,3,4]]){r(o+l/2,c,l,a),r(o,c+1.1,1.35,Vi),r(o+l,c+.8,.86,un);for(let h=0;h<8;h++){let f=(h+.5)*Te/4,u=s.x+.93*c*pe(f),p=s.z+.93*c*Qe(f);n(u,s.y+o+l*.48,p,c*.35,l*.58,.3,4469547,0,f),e(new ie(c*.18,c*.18,.36,10),4469547,u,s.y+o+l*.77,p,0,f,Te/2);let d=f-Te/8;e(new ie(.42,.54,l+2,5),Vi,s.x+c*pe(d),s.y+o+l*.5+.8,s.z+c*Qe(d))}}n(s.x,s.y+64,s.z,.33,5,.33,4339253),n(s.x,s.y+65,s.z,2.7,.32,.32,4339253);for(let[o,c]of[[t(i(1786),152),11],[t(i(4435),154),8]]){c===8&&(o.x+=23),n(o.x,o.y+7,o.z,31,24,36,13608826),e(new ie(c,c,8,8),un,o.x,o.y+21,o.z),e(new yn(c,16,6,0,2*Te,0,Te/2),1453928,o.x,o.y+25,o.z);for(let l=0;l<8;l++)e(new Kn(c,.14,4,8,Te/2),Vi,o.x,o.y+25,o.z,0,l*Te/4);e(new he(1.2,5,8),14067254,o.x,o.y+27+c,o.z)}}function lm(i){let{at:t,point:e,box:n,add:s}=i,r=e(t(4810),39),a=.72,{part:o,detail:c,pos:l}=Sa(i,r,a),h=16775398,f=9670273,u=3490641,p=(x,m,g,v,y,_)=>{let w=l(x,m,g);s(new ie(v,v,y,16),_,w.x,w.y,w.z,0,a,Te/2)};o(0,6,0,29,25,15,h),o(9.6,21,0,10,14,15,h);for(let x of[-1,1])for(let m of[2,8,14,21])if(!(x<0&&m>14))for(let g of[-4,1,5])c(x*14.64,m,g,.27,3,2,u),c(x*14.82,m+1.6,g,.6,.36,2.5,f),c(x*14.82,m-1.6,g,.6,.26,2.5,f);for(let[x,m,g]of[[-5,18.6,20],[9.6,28,11]]){o(x,m,0,g,.72,16,f),o(x,m+1,7.65,g,.28,.35,f);for(let v of[-1,1]){o(x+v*(g/2-.65),m+1,7.5,.75,2,.75,f);let y=l(x+v*(g/2-.65),m+2.35,7.5);s(new fa(.73),Vi,y.x,y.y,y.z)}}for(let x of[-9.6,0,9.6]){o(x,2,7.6,4.2,5,.31,u),o(x,8.5,7.6,3.8,3.7,.3,u),p(x,10.35,7.65,1.9,.26,u);for(let m=0;m<10;m++){let g=(m+.5)*Te/10;o(x+2.18*Qe(g),10.35+2.18*pe(g),7.92,.5,.75,.32,f,g)}}for(let[x,m,g]of[[0,6,28],[-9.6,13,6],[9.6,13,6],[9.6,20,5]]){m>6&&(o(x,m+2,7.66,3.4,3.65,.4,u),o(x,m+4,7.95,4.25,.4,.82,f),o(x,m+2,7.92,.18,3.6,.18,un)),o(x,m,8.5,g,.48,2.6,f),o(x,m+1.4,9.7,g,.26,.25,f);for(let v=.25;v<g;v+=.55)c(x-g/2+v,m+.7,9.7,.21,1.3,.25,13288111)}p(9.6,26,7.85,1.28,.6,u),p(9.6,26,8.2,1.04,.2,un),c(9.6,26.38,8.35,.13,.8,.05,u),c(9.95,26,8.35,.8,.13,.05,u);for(let[x,m]of[[-4,14824769],[0,16107050],[4,vi]])o(x,9,10,.11,6,.11,f),o(x+.87,10.8,10,1.7,2.6,.14,m);for(let x=-5;x<=5;x++){let m=l(x*17,0,-38);if(!i.clear(m,23))continue;let g=Sa(i,m,a),v=14+4*pe(2*x);g.part(0,v/2-3,0,17,v+6,12,[un,15185020,15246215,11322575][(x+5)%4]),g.part(0,v,0,17,.6,13,Vn);for(let y=2;y<v-1;y+=3.4){for(let _ of[-6,-2,2,6])g.detail(_,y,6.1,2,2.1,.2,u);g.detail(0,y-1.1,6.4,16,.22,1,un)}}for(let x of[4695,4713,4875,4891]){let m=e(t(x),21);n(m.x,m.y+2,m.z,.55,7,.55,6439213),s(new _n(4.5),4948540,m.x,m.y+7,m.z)}let d=l(0,0,19);for(let[x,m,g,v]of[[.35,5,.8,f],[.78,4.6,.14,5484731],[1.6,.83,2,Vi],[2.5,2.7,.54,f],[3.3,.56,1.3,Vi],[4,1.4,.4,f]])s(new ie(m,m*.85,g,16),v,d.x,d.y+x,d.z);for(let x=0;x<12;x++){let m=x*Te/6;n(d.x+2.62*Qe(m),d.y+1.57,d.z+2.62*pe(m),.1,1.6,.1,11330287)}for(let x of[4870,4890]){let m=e(t(x),15);n(m.x,m.y+4,m.z,.65,11,.65,9527355);for(let g=0;g<8;g++){let v=g*Te/4;s(new he(1.34,6,4),g%2?4360257:3635030,m.x-2*Qe(v),m.y+10,m.z+2*pe(v),1.4,v)}}}function Yu(i){return Ve(i,t=>t>1300&&t<1500?5464164:t>450&&t<1080?3500376:t>2100&&t<2450?14603711:t>3480&&t<3780?11129820:Math.floor(t/42)%4?15195858:qr,t=>t<460||t>3790?13867907:12102296,t=>{hm(t),rm(t),om(t),am(t),cm(t),lm(t)})}function hm(i){let{at:t,point:e,add:n,block:s,clear:r,night:a,light:o,sign:c}=i,l=3162692,h=16381157;function f(d,x,m,g,v,y,_){let w=e(t(d),m,g),A=e(t(d+x),m,g),T=A.x-w.x,I=A.z-w.z,S=A.y-w.y;i.box((w.x+A.x)/2,(w.y+A.y)/2,(w.z+A.z)/2,Math.hypot(T,S,I)+.14,v,y,_,Math.atan2(S,Math.hypot(T,I)),Math.atan2(-I,T))}function u(d,x,m=2.3,g=!1){let v=e(t(d),x);if(!r(v,11.8))return;let y=m+3.1+.36*pe(d);g&&n(new ie(1.95,1.53,.85,8),12097134,v.x,v.y+.4,v.z),s(d,x,y/2-1,.46,y+2,.45,7424305),n(new _n(m).scale(1.16,.93,1.07),[5470258,7705658,4157743][Math.floor(d)%3],v.x,v.y+y,v.z)}function p(d,x,m=!1){let g=Math.sign(x),v=m?5.3:7;if(r(e(t(d),x),11.5)){s(d,x,v/2-.4,.16,v+1,.16,l),s(d,x,v,m?2.45:.2,.16,m?.19:2,l);for(let y of m?[-1,1]:[0]){let _=m?x:x-g*.86;s(d+y,_,v+.4,.47,.8,.48,a?16770723:h,0,!0),s(d+y,_,v+.88,.68,.18,.68,l)}}}for(let d=-285;d<410;d+=12)u(d,-15.8,3.8,!0),(d+285)%24===0&&(p(d+5,-13.1,!0),s(d+6,-17,.55,3,.24,.8,9195569),s(d+6,-17.35,.93,3,.8,.16,9195569)),s(d,-18,-.71,12.4,1.55,13,13079928);for(let d=480;d<810;d+=6)s(d,12.6,1.1,.13,3,.13,qr),s(d,12.6,2.4,6.2,.11,.15,qr),d%30===0&&p(d,13.2);for(let[d,x,m,g]of[[-826,-576,166,163],[-925,-510,120,125],[-710,-584,128,121]])n(new ln(1,1).scale(m,g,m),9007693,d,-37,x),n(new ln(1,0).scale(m*.81,g*.68,m*.84),8227908,d,-15,x+53);for(let d of[-1,1])for(let x=675;x<846;x+=8){let m=e(t(x),d*20);if(!r(m,18))continue;let g=7+2*pe(x);n(new ln(1,0).scale(8,g,8),x%3?10709318:11635039,m.x,m.y-1,m.z),n(new ln(3,0),8029246,m.x,m.y+g-2,m.z),d===1&&x%24===3&&s(x,26,g,10,6,9,un)}for(let d of[764,786,808]){s(d,12.6,1,.14,3,.14,l),s(d,12.6,2.4,.22,1.5,3.8,vi);for(let x of[12,13.4])for(let m of[-1,1])o(e(t(d-.21),x,2.4+m*.28),1,.22,.11,t(d).h+Te/2,h,m*.68)}for(let d=810;d<1080;d+=9){let x=d<1018?-15:15;r(e(t(d),x),13)&&(s(d,x,.4,9.3,3.6,.6,h),s(d,x,3.2,9.35,2.5,1.8,5470007))}for(let d of[840,902,962]){let x=e(t(d),-33);if(r(x,25)){s(d,-33,2,18,12,15,un);for(let m of[-1,1])s(d+5*m,-33,9,10.8,.65,17,Vn,m*.34)}}for(let d=1180;d<1330;d+=6)f(d,6,-13,1.3,4.5,1,11241318);for(let d=1360;d<1500;d+=22)p(d,-11.8,!0);for(let d of[1982,2002,2022,2042])u(d,-15,2.65,!0),s(d,-18,.83,2,.15,1,h),s(d,-18,.38,.16,.9,.16,l),s(d,-18,2.9,3.5,.18,2.8,Vn),s(d,-18,1.7,.1,3,.1,h);for(let d=2116;d<2275;d+=4)if(f(d,4,12.6,1.8,6,.58,d<2175?12627349:h),d%16===4){let x=e(t(d),17);r(x,14)&&n(new he(1.65,11,7),2448958,x.x,x.y+5,x.z)}for(let d=2300;d<2460;d+=22)u(d,-12.3,1.85);for(let d=2500;d<2720;d+=14)for(let x of[-1,1])u(d,x*12.7);for(let d=2690;d<3190;d+=6){let x=d<3010;if(f(d,6,14,1.2,5.7,1,x?11701099:h),s(d,14,4.9,.12,2,.12,l),s(d,14,5.8,6.35,.1,.1,l),x)for(let m=0;m<4;m++)s(d+pe(d+m)*2,13.46,.65+m*.9,1.4,.51,.11,m%2?10780772:13214848,0,!0);if(d%30===20){s(d,27,9,29,18,18,d%60===20?14325107:un);for(let m=0;m<4;m++)s(d,17.8,6+m*3,25,1.6,.5,3690594)}}for(let d of[-1,1]){s(2995,d*26,3.3,63,12,23,d<0?6908773:13288117),s(2995,d*26,9.5,64,.55,24,h);for(let x=-2;x<=2;x++)s(2995+x*11,d*14.3,2.4,8,5,.38,4215387);s(2995,d*14,6,60,.5,.5,d<0?14698546:h)}for(let d=3480;d<3780;d+=4){f(d,4,-15,1.1,5,.62,h);let x=1.8+.73*pe(d/11);s(d,-14.6,x,4.4,.72,.24,d%12===0?4557205:5271710,-.07*Qe(d/11),!0),d%16===0&&u(d,-12.5),d%24===0&&u(d,14,3)}for(let d of[3130,3880]){let x=e(t(d),-26);if(r(x,19)){s(d,-26,6.6,26,1.3,17,h),s(d,-26,6.8,26.2,.58,17.2,42348,0,!0);for(let m of[-7,7])s(d+m,-26,2.5,.85,8,.85,h),s(d+m,-24,1,1.5,2,.85,qr)}}s(3900,26,4,36,13,18,11977153);for(let d=0;d<7;d++)s(3900,16.75,6+d*.7,36,.24,.62,6450806);c(3900,16.1,4.45,14,1.8,"BIBLIOTECA","#00785c",-Te/2);for(let d of[-1,1]){for(let x=3920;x<4700;x+=16)u(x,12.5*d,2.25);for(let x=4895;x<5110;x+=15)u(x,12.8*d,3.2);for(let x=2250;x<5110;x+=48)p(x,12*d)}for(let d of[1590,1722,1870,2352,2410,2650,4018,4310]){let x=t(d);for(let m of[-1,1]){let g=e(x,m*8,9.4);o(g,16.2,.06,.06,x.h+Te/2,3420984,m*.065)}}for(let d of[4152,4445,4576]){let x=t(d);s(d,-12,2.9,.26,7.8,.26,l);for(let m=0;m<7;m++){let g=(m+.5)*Te/14;o(e(x,-7-5*Qe(g),6.7+4*pe(g)),1.28,.19,.19,x.h+Te/2,l,Te/2-g)}s(d,-7,9.8,.53,1.95,.76,2437170),s(d-.3,-7,9.25,.1,.38,.38,5439369,0,!0)}s(4764,14,3.2,8,.32,3.4,l),s(4764,14.9,1.4,8,3.6,.12,7706520),s(4764,14,.62,6,.2,.65,Vn);for(let d of[-3.8,3.8])s(4764+d,13.3,1.3,.16,3.6,.16,l);for(let d of[364,556,830,1590,2035,2375,2452,2664,3110,3775,4158,4560,4748,4948,5078]){let x=t(d),m=-Math.atan((t(d+1).y-t(d-1).y)/2);for(let g=-6;g<=6;g++)o(e(x,g,.047),2.6,.025,.49,x.h,14934489,m)}}var Zu={widths:[[0,8,11,11],[380,8,11,11],[470,7.3,12,10],[780,7.1,10,11],[940,7.4,12,10],[1015,7.6,13,10],[1120,7.3,11,10],[1250,7,10,11],[1470,7,10,10],[1900,6.8,10,10],[2100,6.7,9,11],[2195,6.7,11,9],[2300,6.7,9,11],[2475,7,11,9],[2700,7.4,11,10],[3170,7.3,11,10],[3410,6.9,10,10],[3770,7,11,10],[3830,7.4,13,10],[4100,7.6,11,11],[4710,7.3,10,10],[4840,7.1,10,12],[5e3,7.2,10,10],[5124,7.3,12,10],[5300,8,11,11],[5442,8,11,11]],kerbs:[[404,492,1],[507,568,-1],[785,872,-1],[951,991,-1],[992,1049,1],[1052,1118,-1],[1160,1230,1],[1433,1522,-1],[1995,2056,1],[2084,2144,-1],[2170,2223,1],[2269,2325,-1],[2440,2510,1],[2720,2800,1],[3130,3220,1],[3260,3313,1],[3340,3400,-1],[3416,3452,1],[3480,3526,-1],[3750,3793,-1],[3798,3875,1],[3884,3946,-1],[4780,4810,1],[4813,4888,-1],[4890,4945,1],[5079,5154,1],[5156,5224,-1]],bridges:[[0,"LA VALL D\u2019UIX\xD3","#00695f"],[302,"SUD-OEST","#115386"],[915,"SANT JOSEP","#0a7166"],[1650,"L\u2019ALC\xDADIA","#bd4e26"],[1960,"MESTRE CHAP\xCD","#115386"],[2580,"SEGORBE","#0a7166"],[3070,"ANDALUSIA","#115386"],[3640,"LA VALL","#00695f"],[4240,"COR DE JES\xDAS","#bd4e26"],[4670,"PLA\xC7A DE LA PAU","#00695f"],[5030,"JAUME I","#115386"]],braking:[[470,-1],[1015,-1],[1290,-1],[2110,1],[2304,1],[2470,-1],[3300,-1],[3828,-1],[4840,1],[5120,-1]],streetBarriers:!0,flag:"ES"};var $u={widths:[[0,8,11,11],[320,8,13,11],[440,7.3,15,11],[770,7,13,11],[920,7.6,11,15],[1150,7,12,12],[1310,7,11,13],[1760,7,15,11],[2100,7,14,11],[2340,7,15,11],[2580,7,11,15],[2890,7.6,12,11],[3180,7,14,11],[3240,7,11,14],[3590,7,14,11],[3850,8,15,11],[4020,8,11,11],[4259,8,11,11]],kerbs:[[378,444,1],[448,501,-1],[458,524,1],[528,581,-1],[723,789,1],[793,846,-1],[863,929,-1],[933,986,1],[933,999,-1],[1003,1056,1],[1263,1329,-1],[1333,1386,1],[1703,1769,1],[1773,1826,-1],[1803,1869,1],[1873,1926,-1],[2063,2129,1],[2133,2186,-1],[2303,2369,1],[2373,2426,-1],[2543,2609,-1],[2613,2666,1],[3143,3209,1],[3203,3269,-1],[3213,3266,-1],[3273,3326,1],[3543,3609,1],[3613,3666,-1],[3763,3829,1],[3833,3886,-1],[3873,3939,1],[3943,3996,-1]],braking:[[420,-1],[920,1],[1740,-1],[2100,-1],[2340,-1],[2580,1],[3180,-1],[3580,-1]],bridges:[[0,"ZANDVOORT","#cd4606"],[249,"TARZAN","#cd4606"],[628,"HOLLAND","#cd4606"],[1500,"APEX GP","#cd4606"],[1980,"ZANDVOORT","#cd4606"],[2950,"HOLLAND","#cd4606"],[3680,"APEX GP","#cd4606"]],flag:"NL"};var Ju={widths:[[0,8,11,11],[260,8,14,11],[370,7,15,11],[650,7.5,12,12],[860,7,11,15],[1060,7,14,11],[1540,7,11,15],[1790,7.2,15,11],[2100,6.8,14,11],[2150,6.8,11,14],[2330,7,11,14],[2460,7,14,11],[2660,7,11,14],[2840,7,14,11],[3120,7.5,12,12],[3260,7,15,11],[3530,7,11,15],[3820,7.2,15,11],[4150,8,11,11],[4381,8,11,11]],kerbs:[[323,389,1],[393,446,-1],[803,869,-1],[873,926,1],[888,954,-1],[958,1011,1],[1023,1089,1],[1093,1146,-1],[1503,1569,-1],[1573,1626,1],[1723,1789,1],[1793,1846,-1],[1803,1869,1],[1873,1926,-1],[2063,2129,1],[2113,2179,-1],[2133,2186,-1],[2183,2236,1],[2293,2359,-1],[2363,2416,1],[2423,2489,1],[2493,2546,-1],[2623,2689,-1],[2693,2746,1],[2803,2869,1],[2873,2926,-1],[3223,3289,1],[3293,3346,-1],[3473,3539,-1],[3543,3596,1],[3543,3609,-1],[3613,3666,1],[3723,3789,1],[3793,3846,-1],[3833,3899,1],[3903,3956,-1]],braking:[[360,-1],[850,1],[1540,1],[2100,-1],[2330,1],[2840,-1],[3260,-1],[3510,1],[3800,-1]],bridges:[[0,"HUNGARORING","#135d48"],[165,"BUDAPEST","#135d48"],[670,"APEX GP","#135d48"],[1350,"HUNGARY","#135d48"],[1930,"MOGYOR\xD3D","#135d48"],[3040,"BUDAPEST","#135d48"],[4130,"HUNGARORING","#135d48"]],flag:"HU"};var Ku={widths:[[0,8.2,11,11],[270,7.5,11,15],[500,7,11,14],[730,7,14,11],[1190,8,12,12],[1320,7.5,11,15],[1600,8.2,13,13],[2400,8.2,13,13],[2540,7,11,15],[2580,7,15,11],[2810,8,12,12],[3520,7.7,11,15],[3740,7.7,11,15],[4100,7,14,11],[4250,7,13,11],[4340,7,11,14],[4460,7,11,13],[4580,7.4,11,11],[4780,7,14,11],[4980,7.2,15,11],[5160,8.2,11,11],[5281,8.2,11,11]],kerbs:[[233,299,-1],[303,356,1],[483,549,-1],[553,606,1],[653,719,1],[723,776,-1],[743,809,1],[813,866,-1],[1283,1349,-1],[1353,1406,1],[2503,2569,-1],[2553,2619,1],[2573,2626,1],[2623,2676,-1],[3503,3569,-1],[3573,3626,1],[3603,3669,-1],[3673,3726,1],[3703,3769,-1],[3773,3826,1],[4063,4129,1],[4133,4186,-1],[4193,4259,1],[4263,4316,-1],[4313,4379,-1],[4383,4436,1],[4423,4489,-1],[4493,4546,1],[4743,4809,1],[4813,4866,-1],[4943,5009,1],[5013,5066,-1]],braking:[[270,1],[1320,1],[2540,1],[3540,1],[4100,-1],[4460,1],[4780,-1],[4980,-1]],bridges:[[0,"YAS MARINA","#00677e"],[950,"ABU DHABI","#00677e"],[1880,"APEX GP","#00677e"],[2310,"YAS ISLAND","#00677e"],[3270,"ABU DHABI","#00677e"],[3840,"YAS MARINA","#00677e"],[5140,"APEX GP","#00677e"]],flag:"AE"};var ju={widths:[[0,8,11,11],[145,7,10,14],[360,7.4,13,10],[600,7.7,11,11],[1340,7.5,12,10],[1420,7,14,10],[1690,7,10,12],[1900,6.8,10,13],[1950,6.8,13,10],[2100,7,10,13],[2540,7.6,12,11],[3070,7,10,13],[3300,8.35,11,11],[4870,8.35,11,11],[5020,7,10,14],[5070,7,13,10],[5150,7,10,12],[5900,8,11,11],[6201,8,11,11]],kerbs:[[103,169,-1],[173,226,1],[183,249,-1],[253,306,1],[313,379,1],[383,436,-1],[443,509,1],[513,566,-1],[1383,1449,1],[1453,1506,-1],[1663,1729,-1],[1733,1786,1],[1863,1929,-1],[1923,1989,1],[1933,1986,1],[1993,2046,-1],[2053,2119,-1],[2123,2176,1],[2523,2589,1],[2593,2646,-1],[2843,2909,-1],[2913,2966,1],[3033,3099,-1],[3103,3156,1],[4983,5049,-1],[5033,5099,1],[5053,5106,1],[5103,5156,-1],[5103,5169,-1],[5173,5226,1],[5903,5969,-1],[5973,6026,1]],braking:[[1420,-1],[1900,1],[2090,1],[3070,1],[5020,1]],bridges:[[0,"LAS VEGAS","#622190"],[780,"NEVADA","#622190"],[1240,"APEX GP","#622190"],[2310,"LAS VEGAS","#622190"],[2900,"THE STRIP","#622190"],[3980,"NEVADA","#622190"],[4820,"LAS VEGAS","#622190"],[5700,"APEX GP","#622190"]],flag:"US"};var Qu={widths:[[0,8,11,11],[215,7,10,13],[265,7,13,10],[600,7.5,11,11],[1300,7,10,13],[1350,7,13,10],[1690,7,14,11],[1780,7,11,14],[2030,7,13,11],[2140,7,11,13],[2260,8,13,11],[2740,8,13,11],[3090,7,11,13],[3300,7,13,11],[3770,7,14,11],[4050,7,11,13],[4210,7,13,11],[4580,7,11,14],[4740,7,14,11],[5050,7.3,14,11],[5200,8,11,11],[5474,8,11,11]],kerbs:[[178,244,-1],[223,289,1],[248,301,1],[293,346,-1],[338,404,1],[408,461,-1],[1263,1329,-1],[1303,1369,1],[1333,1386,1],[1343,1409,-1],[1373,1426,-1],[1413,1466,1],[1503,1569,1],[1573,1626,-1],[1663,1729,1],[1723,1789,-1],[1733,1786,-1],[1793,1846,1],[1823,1889,1],[1893,1946,-1],[1983,2049,1],[2053,2106,-1],[2103,2169,-1],[2173,2226,1],[2293,2359,1],[2363,2416,-1],[2413,2479,1],[2483,2536,-1],[2533,2599,1],[2603,2656,-1],[2653,2719,1],[2723,2776,-1],[3053,3119,-1],[3123,3176,1],[3243,3309,1],[3313,3366,-1],[3513,3579,-1],[3583,3636,1],[3703,3769,-1],[3743,3809,1],[3773,3826,1],[3813,3866,-1],[3993,4059,-1],[4063,4116,1],[4193,4259,1],[4263,4316,-1],[4543,4609,-1],[4613,4666,1],[4703,4769,1],[4773,4826,-1],[5013,5079,1],[5083,5136,-1]],braking:[[215,1],[1300,1],[1700,-1],[2140,1],[3090,1],[3780,-1],[4580,1],[5050,-1]],bridges:[[0,"MADRID","#b21d3c"],[665,"IFEMA","#b21d3c"],[1120,"MADRID","#b21d3c"],[2220,"LA MONUMENTAL","#b21d3c"],[2910,"APEX GP","#b21d3c"],[3580,"MADRID","#b21d3c"],[4400,"IFEMA","#b21d3c"],[5280,"ESPA\xD1A","#b21d3c"]],flag:"ES"};var t0={widths:[[0,8.2,11,11],[240,8.4,12,14],[340,8,11,15],[620,7.5,14,12],[850,7,11,14],[940,7,14,11],[1060,7,11,14],[1220,7,14,11],[1410,7,11,14],[1580,7,14,11],[1660,7,11,14],[2260,7,11,15],[2480,8,13,13],[3460,7.6,11,15],[3700,7.1,15,11],[3990,7,11,15],[4210,7.5,15,11],[4500,7.5,15,11],[4750,7,11,15],[5040,7.6,11,15],[5320,8.2,11,11],[5514,8.2,11,11]],kerbs:[[303,369,-1],[373,426,1],[543,609,1],[613,666,-1],[823,889,-1],[893,946,1],[903,969,1],[973,1026,-1],[1003,1069,-1],[1073,1126,1],[1133,1199,1],[1203,1256,-1],[1223,1289,1],[1293,1346,-1],[1373,1439,-1],[1443,1496,1],[1543,1609,1],[1613,1666,-1],[1623,1689,-1],[1693,1746,1],[1823,1889,-1],[1893,1946,1],[2223,2289,-1],[2293,2346,1],[3423,3489,-1],[3493,3546,1],[3653,3719,1],[3723,3776,-1],[3743,3809,1],[3813,3866,-1],[3853,3919,-1],[3923,3976,1],[3943,4009,-1],[4013,4066,1],[4163,4229,1],[4233,4286,-1],[4283,4349,1],[4353,4406,-1],[4403,4469,1],[4473,4526,-1],[4703,4769,-1],[4773,4826,1],[5003,5069,-1],[5073,5126,1]],braking:[[340,1],[860,1],[1410,1],[2260,1],[3460,1],[3690,-1],[3980,1],[4740,1],[5040,1]],bridges:[[0,"AUSTIN","#183574"],[175,"TEXAS","#183574"],[780,"APEX GP","#183574"],[2040,"AUSTIN","#183574"],[2700,"TEXAS","#183574"],[3250,"APEX GP","#183574"],[4620,"AUSTIN","#183574"],[5340,"TEXAS","#183574"]],flag:"US"};var e0={widths:[[0,8,11,11],[240,8,12,11],[340,7,14,11],[460,7,11,14],[940,7.6,11,11],[1060,7,15,11],[1220,7,11,14],[1420,7,13,11],[1860,7,14,11],[2140,7.4,11,12],[2650,7.5,12,11],[3180,7.8,11,12],[3300,7,11,15],[3420,7,15,11],[3900,7.7,11,11],[4100,7,14,11],[4400,7,13,11],[4620,7,11,14],[4790,7.5,14,11],[5140,8,11,11],[5278,8,11,11]],kerbs:[[303,369,1],[373,426,-1],[418,484,-1],[488,541,1],[1023,1089,1],[1093,1146,-1],[1173,1239,-1],[1243,1296,1],[1383,1449,1],[1453,1506,-1],[1823,1889,1],[1893,1946,-1],[2163,2229,1],[2233,2286,-1],[2443,2509,1],[2513,2566,-1],[3253,3319,-1],[3323,3376,1],[3383,3449,1],[3453,3506,-1],[4063,4129,1],[4133,4186,-1],[4323,4389,1],[4393,4446,-1],[4583,4649,-1],[4653,4706,1],[4743,4809,1],[4813,4866,-1]],braking:[[340,-1],[1060,-1],[1860,-1],[3290,1],[4100,-1],[4620,1]],bridges:[[0,"MELBOURNE","#005654"],[172,"ALBERT PARK","#005654"],[880,"AUSTRALIA","#005654"],[1670,"APEX GP","#005654"],[3120,"MELBOURNE","#005654"],[3890,"VICTORIA","#005654"],[4510,"APEX GP","#005654"]],flag:"AU"};var n0={widths:[[0,8.3,12,11],[150,8,14,11],[400,7.2,15,11],[525,7,11,14],[800,7.5,12,13],[1190,7.7,15,11],[1620,7.5,11,15],[1980,7.3,15,11],[2170,7,11,14],[2490,7.4,13,13],[2750,7,11,15],[2890,7.4,14,11],[3190,8.2,15,12],[4220,8,12,12],[4420,7.3,15,11],[4780,7,11,15],[5070,8.3,12,11],[5451,8.3,12,11]],kerbs:[[148,214,1],[218,271,-1],[333,399,1],[403,456,-1],[478,544,-1],[548,601,1],[595,661,-1],[665,718,1],[1153,1219,1],[1223,1276,-1],[1603,1669,-1],[1673,1726,1],[1903,1969,1],[1973,2026,-1],[2123,2189,-1],[2193,2246,1],[2233,2299,-1],[2303,2356,1],[2713,2779,-1],[2783,2836,1],[2813,2879,1],[2883,2936,-1],[3013,3079,1],[3083,3136,-1],[4373,4439,1],[4443,4496,-1],[4743,4809,-1],[4813,4866,1]],braking:[[185,-1],[1190,-1],[2160,1],[2750,1],[4410,-1],[4780,1]],bridges:[[0,"SHANGHAI","#b02032"],[980,"CHINA","#b02032"],[1820,"APEX GP","#b02032"],[2550,"SHANGHAI","#b02032"],[3450,"APEX GP","#b02032"],[4200,"CHINA","#b02032"],[5e3,"SHANGHAI","#b02032"]],flag:"CN"};var i0={widths:[[0,8.2,11,11],[400,8.3,13,12],[580,7.5,15,11],[660,7.2,11,14],[790,7.5,13,11],[1380,7.6,15,11],[1730,7,13,11],[1850,7,11,14],[2120,7,15,11],[2500,7,11,13],[2580,7,11,15],[3010,7.5,12,12],[3320,7,11,15],[3650,7,14,11],[3980,7,15,11],[4520,7.8,13,13],[4780,7.3,15,11],[5140,8.2,11,11],[5412,8.2,11,11]],kerbs:[[543,609,1],[613,666,-1],[623,689,-1],[693,746,1],[743,809,1],[813,866,-1],[1343,1409,1],[1413,1466,-1],[1703,1769,1],[1773,1826,-1],[1813,1879,-1],[1883,1936,1],[2083,2149,1],[2153,2206,-1],[2453,2519,-1],[2523,2576,1],[2543,2609,-1],[2613,2666,1],[3283,3349,-1],[3353,3406,1],[3643,3709,1],[3713,3766,-1],[3943,4009,1],[4013,4066,-1],[4743,4809,1],[4813,4866,-1]],braking:[[580,-1],[1380,-1],[2120,-1],[2580,1],[3320,1],[3980,-1],[4780,-1]],bridges:[[0,"BAHRAIN","#aa1330"],[370,"SAKHIR","#aa1330"],[1180,"BAHRAIN","#aa1330"],[1940,"APEX GP","#aa1330"],[3090,"SAKHIR","#aa1330"],[4480,"BAHRAIN","#aa1330"],[5110,"APEX GP","#aa1330"]],flag:"BH"};var s0={widths:[[0,8,11,10],[210,8,12,12],[320,7,11,15],[420,7,14,11],[650,7.3,12,15],[1200,7.6,13,12],[1390,7,11,15],[1800,7,13,13],[2050,7,15,12],[2300,6.8,14,11],[2450,7,11,14],[2740,6.9,14,11],[2950,7,11,14],[3240,7.2,12,15],[3700,7.6,12,12],[4110,8,11,10],[4309,8,11,10]],kerbs:[[283,349,-1],[353,406,1],[383,449,1],[453,506,-1],[553,619,-1],[623,676,1],[1353,1419,-1],[1423,1476,1],[1553,1619,-1],[1623,1676,1],[1973,2039,1],[2043,2096,-1],[2093,2159,1],[2163,2216,-1],[2273,2339,1],[2343,2396,-1],[2403,2469,-1],[2473,2526,1],[2698,2764,1],[2768,2821,-1],[2913,2979,-1],[2983,3036,1],[3193,3259,-1],[3263,3316,1],[3613,3679,-1],[3683,3736,1]],braking:[[320,1],[1390,1],[2010,-1],[2310,-1],[2735,-1],[3230,1]],bridges:[[0,"INTERLAGOS","#005741"],[183,"S DO SENNA","#005741"],[1160,"S\xC3O PAULO","#005741"],[1820,"APEX GP","#005741"],[3110,"JUN\xC7\xC3O","#005741"],[4080,"BRASIL","#005741"]],flag:"BR"};var r0={widths:[[0,8,11,11],[250,8,13,12],[340,7,15,11],[650,7.6,14,13],[1150,8,14,12],[1260,7.3,15,11],[1600,7.5,13,13],[2070,7,15,11],[2370,7,13,13],[2600,7.2,11,15],[2920,7.3,11,15],[3300,7,14,14],[3670,7,15,12],[3880,7.3,15,11],[4110,8,11,11],[4318,8,11,11]],kerbs:[[303,369,1],[373,426,-1],[1223,1289,1],[1293,1346,-1],[2043,2109,1],[2113,2166,-1],[2183,2249,1],[2253,2306,-1],[2563,2629,-1],[2633,2686,1],[2893,2959,-1],[2963,3016,1],[3023,3089,1],[3093,3146,-1],[3623,3689,1],[3693,3746,-1],[3833,3899,1],[3903,3956,-1]],braking:[[340,-1],[1260,-1],[2080,-1],[2600,1],[3660,-1],[3870,-1]],bridges:[[0,"SPIELBERG","#183670"],[715,"AUSTRIA","#183670"],[1070,"REMUS","#183670"],[1880,"APEX GP","#183670"],[3410,"STEIERMARK","#183670"],[4130,"AUSTRIA","#183670"]],flag:"AT"};var o0={widths:[[0,8.35,11,11],[950,8.35,12,12],[1150,7.4,15,11],[1240,7,11,14],[1310,7,14,11],[1760,7.6,13,13],[2e3,7,11,15],[2060,7,14,11],[2220,6.9,14,11],[2600,7.4,12,14],[3050,7.4,14,13],[3510,7.5,14,12],[3610,7,14,11],[3770,6.7,10,12],[3870,6.8,12,10],[3990,7,13,11],[4210,8.35,11,11],[4304,8.35,11,11]],kerbs:[[1113,1179,1],[1183,1236,-1],[1203,1269,-1],[1263,1329,1],[1273,1326,1],[1333,1386,-1],[1973,2039,-1],[2023,2089,1],[2043,2096,1],[2093,2146,-1],[2173,2239,1],[2243,2296,-1],[2523,2589,-1],[2593,2646,1],[2623,2689,1],[2693,2746,-1],[2713,2779,-1],[2783,2836,1],[2903,2969,1],[2973,3026,-1],[2993,3059,-1],[3063,3116,1],[3563,3629,1],[3633,3686,-1],[3743,3809,-1],[3813,3866,1],[3823,3889,1],[3893,3946,-1],[3943,4009,1],[4013,4066,-1],[4083,4149,1],[4153,4206,-1]],braking:[[1150,-1],[2010,1],[2210,-1],[3600,-1],[3780,1]],bridges:[[0,"M\xC9XICO","#006451"],[515,"APEX GP","#006451"],[934,"HERMANOS RODR\xCDGUEZ","#006451"],[1790,"M\xC9XICO","#006451"],[3430,"FORO SOL","#006451"],[3920,"CDMX","#006451"]],flag:"MX"};var a0={widths:[[0,8.2,10.4,10.6],[260,8,10,11],[305,7.5,9.3,12],[380,7.3,10.6,9.2],[447,7.5,9.2,12.5],[552,7,9.1,9.2],[840,7,10.4,8.6],[940,7.2,9,9],[1570,7.2,9,9],[1660,7,8.6,11.8],[1890,6.8,11,8.7],[2100,6.7,8.5,10.4],[2470,6.4,8.4,8.5],[2650,6.1,8.6,7.6],[2750,6,7.5,7.5],[2850,6,7.5,7.5],[2940,6.2,8,10.4],[3040,6.7,8.5,8.5],[3470,7,11,8.6],[3650,7.2,9,9],[4190,7.3,10.5,9],[4250,7.3,9,10.5],[4500,7.6,9.3,9.8],[4630,8,9.7,12],[4790,8.2,10.4,10.6]],kerbs:[[240,281,1],[285,327,-1],[332,395,1],[416,483,-1],[490,536,1],[564,611,-1],[808,889,1],[894,944,-1],[1580,1633,1],[1640,1696,-1],[1705,1750,1],[1840,1911,1],[1922,1960,-1],[2042,2124,-1],[2138,2180,1],[2472,2565,-1],[2641,2677,1],[2684,2748,-1],[2833,2878,1],[2920,2985,-1],[2990,3034,1],[3410,3441,-1],[3443,3520,1],[3530,3590,-1],[3662,3720,-1],[4193,4244,1],[4246,4310,-1],[4316,4350,1],[4535,4610,-1],[4637,4685,-1],[4694,4750,1]],bridges:[[0,"SINGAPORE","#452995"],[197,"MARINA BAY","#0c466e"],[749,"APEX GP","#bd285a"],[1170,"SINGAPORE","#452995"],[1535,"RAFFLES","#0c466e"],[1800,"APEX GP","#bd285a"],[2310,"CITY HALL","#452995"],[2552,"SINGAPORE","#0c466e"],[3190,"MARINA BAY","#bd285a"],[3380,"APEX GP","#452995"],[3810,"SINGAPORE","#0c466e"],[4080,"MARINA BAY","#bd285a"],[4490,"APEX GP","#452995"]],braking:[[302,1],[441,1],[854,-1],[1660,1],[1890,-1],[2100,1],[2510,1],[2650,-1],[2945,1],[3475,-1],[4220,-1]],flag:"SG"};var c0={widths:[[0,8,11,11],[350,8,13.8,11],[590,7.7,14,10.6],[780,7.4,12,13],[880,7.2,10.6,14],[991,7.2,14,10.3],[1160,7.3,10.8,14],[1310,7.4,14,10.4],[1520,7.5,11,14],[1800,7.8,12,12],[2060,7.4,14,10.6],[2225,7.1,13.8,10.2],[2300,7.2,10.5,10.5],[2400,7.2,10.5,10.5],[2550,7.3,13,11],[2680,7.4,10.5,14],[2830,7.5,12,12],[3450,7.8,12,13],[3590,7.5,10.8,14],[3750,7.4,11,14],[3880,7.8,13,13],[4630,7.9,11.2,11.2],[4705,7.9,11.2,11.2],[4760,8,11.6,14],[5060,8,13,13],[5180,7.5,14,10.4],[5220,7.5,10.4,14],[5370,7.8,14,11],[5570,8,11,11]],kerbs:[[376,413,-1],[420,525,1],[569,666,1],[680,754,-1],[815,908,-1],[955,1043,1],[1106,1192,-1],[1234,1401,1],[1462,1565,-1],[1580,1660,1],[2001,2035,-1],[2040,2080,1],[2195,2246,1],[2249,2289,-1],[2510,2590,1],[2620,2656,1],[2659,2733,-1],[2739,2805,1],[2910,3020,1],[3480,3533,1],[3558,3635,-1],[3680,3796,-1],[3808,3900,1],[4678,4721,1],[4728,4820,-1],[4830,4915,1],[5100,5146,-1],[5151,5198,1],[5200,5244,-1],[5250,5338,1],[5350,5404,-1]],bridges:[[0,"SUZUKA CIRCUIT","#b81e33"],[290,"APEX GP","#172342"],[755,"SUZUKA","#b81e33"],[1770,"JAPAN","#172342"],[1990,"APEX GP","#b81e33"],[2460,"SUZUKA","#172342"],[3300,"JAPAN","#b81e33"],[3460,"APEX GP","#172342"],[4120,"SUZUKA CIRCUIT","#b81e33"],[4540,"130R","#172342"],[5060,"JAPAN","#b81e33"],[5550,"SUZUKA","#172342"]],braking:[[430,-1],[860,1],[2050,-1],[2220,-1],[2675,1],[3570,1],[4740,1],[5170,-1]],flag:"JP"};var l0={widths:[[0,8.3,11.5,11],[280,8.3,14,11],[545,8,11,14],[805,7.8,14,11],[952,7.5,10.8,14],[1170,7.8,11.5,13],[1700,8,13,13],[1890,7.7,11,14],[2110,7.8,14,11],[2430,8,13,12],[2800,8.2,12,12],[3010,8,14,11.3],[3400,8,13.5,13.5],[3540,7.9,11.4,14],[3630,7.8,14,11],[3790,7.6,11,14],[3930,7.5,14,11],[4100,7.9,11,14],[4330,8,13,13],[4890,8,14,11.2],[5080,8,14,11.3],[5420,7.6,10.8,14],[5510,7.6,14,10.9],[5680,7.9,14,11.5],[5810,8.3,11.5,11]],kerbs:[[220,278,-1],[282,390,1],[398,469,-1],[518,605,-1],[742,769,-1],[775,846,1],[900,997,-1],[1005,1050,1],[1115,1190,-1],[1195,1260,1],[1755,1813,1],[1820,1946,-1],[2e3,2212,1],[2240,2337,-1],[2410,2470,1],[2890,2956,-1],[2961,3084,1],[3095,3180,-1],[3464,3500,1],[3510,3562,-1],[3580,3697,1],[3740,3840,-1],[3882,4009,1],[4042,4140,-1],[4147,4240,1],[4800,4870,-1],[4880,5060,1],[5075,5170,-1],[5406,5473,-1],[5481,5550,1],[5603,5724,1],[5730,5800,-1]],bridges:[[0,"SILVERSTONE","#172652"],[211,"APEX GP","#be2840"],[695,"BRITAIN","#172652"],[1420,"WELLINGTON","#be2840"],[1720,"APEX GP","#172652"],[2680,"SILVERSTONE","#be2840"],[2880,"COPSE","#172652"],[3380,"MAGGOTTS","#be2840"],[4260,"HANGAR STRAIGHT","#172652"],[4750,"APEX GP","#be2840"],[5310,"SILVERSTONE","#172652"]],braking:[[320,-1],[800,-1],[950,1],[1850,1],[3e3,-1],[3560,1],[3910,-1],[4910,-1],[5420,1]],flag:"GB"};var h0={widths:[[0,8.3,10.3,10.5],[350,8.3,10.5,10.6],[440,7.8,9.6,13.8],[500,7.5,13,9.5],[600,7.5,9.5,9.8],[885,7.4,9.2,9.5],[960,7,8.7,12.6],[1040,7,10,8.7],[1160,7.1,10.7,8.9],[1230,7.2,9,10],[1340,7.1,9,10.2],[1410,7.2,10.4,9],[1560,7.3,10.5,9],[1660,7.4,9.2,11],[1890,7.6,9.6,9.6],[2260,7.8,9.7,11.3],[2400,8.1,10.4,13.5],[2510,7.8,9.9,12],[2650,7.5,9.5,9.5],[2940,7.4,9,9.7],[3050,7,11,8.6],[3140,7.1,8.8,11],[3470,7.4,9.3,9.4],[3980,7.6,9.6,9.6],[4170,7.4,9.6,10.1],[4250,7,8.6,12.3],[4360,7.1,10.8,8.7],[4500,7.3,10.6,9],[4800,7.6,9.8,10],[5390,7.8,10,11],[5520,7.7,9.6,14],[5600,7.9,10,12],[5830,8.3,10.3,10.5]],kerbs:[[370,414,1],[418,465,-1],[476,528,1],[530,590,-1],[629,685,-1],[895,939,1],[941,980,-1],[995,1056,1],[1110,1177,1],[1200,1260,-1],[1315,1368,-1],[1394,1447,1],[1538,1614,1],[1642,1700,-1],[1720,1776,1],[2240,2290,1],[2310,2480,-1],[2495,2577,1],[2630,2700,1],[2790,2840,1],[2932,3002,-1],[3018,3092,1],[3105,3186,-1],[3190,3250,1],[3330,3380,-1],[3565,3618,1],[3680,3752,-1],[3878,3935,1],[4158,4217,1],[4220,4300,-1],[4325,4390,1],[4465,4524,1],[4560,4620,-1],[4740,4830,-1],[5390,5470,1],[5480,5582,-1],[5584,5660,1]],bridges:[[0,"JEDDAH CORNICHE","#162460"],[310,"APEX GP","#007b81"],[811,"RED SEA","#1965b8"],[1480,"JEDDAH","#883779"],[1950,"APEX GP","#007b81"],[2200,"CORNICHE","#162460"],[2670,"JEDDAH","#883779"],[2900,"APEX GP","#007b81"],[3500,"RED SEA","#1965b8"],[4080,"JEDDAH","#883779"],[4660,"CORNICHE","#162460"],[5010,"RED SEA","#1965b8"],[5360,"APEX GP","#007b81"],[5830,"JEDDAH","#883779"]],braking:[[440,1],[959,1],[1555,-1],[2315,1],[3040,-1],[4245,1],[5500,1]],flag:"SA"};function u0(i,t,e){let n=i*(.16+.26/(1+(t/32)**2)),s=Math.tan(n);return-Math.atan(s/(1+e*.87*s/3.2))}function f0(i=Math.random){return{bias:(i()-.5)*4.6,phase:i()*Math.PI*2,rhythm:65+i()*75,apex:1.6+i()*1.7,lateral:0,pass:0,passing:null}}function d0(i,t){return i.id===1?t:t*(1+.045*(1+Math.sin(i.d/93+i.phase)))}function p0(i,t,e,n,s,r){let a=i.d/i.rhythm+i.phase,o=i.bias+1.65*Math.sin(a)+.85*Math.sin(a*2.37)-i.apex*Math.tanh(n*3),c=o,l=32,h=null,f=-s,u=s;for(let g=-1;g<t.length;g++){let v=g<0?e:t[g];if(v===i)continue;let y=v.d-i.d;y>0&&y<l&&Math.abs(v.l-i.l)<3.2&&(l=y,h=v),Math.abs(y)<6.5&&(v.l<i.l?f=Math.max(f,v.l+2.35):u=Math.min(u,v.l-2.35))}if(i.passing&&(i.passing.d-i.d<-8||i.passing.d-i.d>36)&&(i.passing=null),!i.passing&&h&&l<22&&i.speed>=h.speed-2&&(i.passing=h,i.pass=Math.abs(h.l)>s-3?-Math.sign(h.l):i.l>=h.l?1:-1),i.passing){let g=i.passing.l+3.1*i.pass;c=i.pass>0?Math.max(g,o):Math.min(g,o)}f<=u?c=Math.max(f,Math.min(u,c)):c=i.l;let p=Math.min(3.9,i.speed*.16),d=Math.max(-p,Math.min(p,(c-i.l)*1.32));i.lateral+=(d-i.lateral)*Math.min(1,r*6);let x=i.l+i.lateral*r,m=f<=u?Math.max(Math.min(f,i.l),Math.min(Math.max(u,i.l),x)):x;i.l=Math.max(-s,Math.min(s,m))}var m0={widths:[[0,8.3,10,10],[130,8,9.8,10],[180,7.5,9,12],[240,7.3,9,9.2],[470,7.2,9,9.5],[525,7,8.8,11],[600,7,9,9],[1350,7,8.8,9.6],[1395,6.8,8.4,11],[1460,6.7,8.2,8.5],[1624,6.6,10,8.1],[1700,6.5,8,8],[1950,6.2,7.7,9],[2010,6.1,8.7,7.6],[2100,6.1,7.7,7.7],[2350,6.1,7.8,7.8],[2400,5.9,9.1,7.4],[2445,5.7,7.1,7.2],[2520,5.2,6.7,6.8],[2575,4.7,6.2,6.4],[2600,4.1,5.5,6.2],[2613,3.8,5.2,5.3],[2621,3.66,3.98,3.98],[2626,3.66,3.98,3.98],[2631,3.75,4.32,4.32],[2642,3.7,4.1,4.1],[2665,4.1,4.6,4.7],[2695,4.4,5.3,5.9],[2710,4.6,6.5,6.1],[2730,5,6.6,6.6],[2779,5.2,6.7,8.1],[2820,5.6,7.1,7.3],[3080,6.3,7.9,8.1],[3630,6.6,8.2,9.6],[3900,6.5,8,8.3],[3980,6.6,8.2,10.6],[4040,7.3,9.1,9.1],[4400,7.7,9.3,9.3],[4650,8,9.7,9.7],[5100,8.3,10,10]],kerbs:[[145,166,1],[166,202,-1],[208,253,1],[501,542,-1],[548,595,1],[1370,1410,-1],[1413,1454,1],[1606,1641,1],[1643,1675,-1],[1935,1978,-1],[1990,2032,1],[2384,2418,1],[2423,2450,-1],[2596,2614,-1],[2702,2723,1],[2762,2798,-1],[2805,2852,1],[3150,3210,-1],[3375,3412,-1],[3613,3650,-1],[3655,3690,1],[3963,3995,-1],[4004,4048,1],[4180,4210,1],[4400,4445,-1],[4550,4608,1]],bridges:[[0,"BAKU CITY CIRCUIT","#163c79"],[436,"AZERBAIJAN","#007ea5"],[780,"APEX GP","#102546"],[1310,"BAKU","#c61f40"],[1810,"AZERBAIJAN","#007ea5"],[2290,"BAKU","#c61f40"],[2490,"OLD CITY","#173370"],[3020,"BAKU CITY CIRCUIT","#163c79"],[3520,"APEX GP","#102546"],[3880,"BAKU","#c61f40"],[4290,"AZERBAIJAN","#007ea5"],[4850,"BAKU CITY CIRCUIT","#163c79"],[5560,"APEX GP","#102546"]],braking:[[180,1],[520,1],[1394,1],[1625,-1],[1950,1],[2400,-1],[2608,1],[3632,1],[3980,1]],flag:"AZ"};var al=14068850,ba=16111002,Yr=2437960,{sin:ti,cos:ar,PI:Rm}=Math;function Im({at:i,point:t,box:e,add:n,profile:s}){let r=a=>t(i(a),-vn(s,a).left-2.8);for(let a=2430;a<2780;a+=4){let o=r(a),c=r(a+4),l=(o.x+c.x)/2,h=(o.z+c.z)/2,f=(o.y+c.y)/2,u=Math.hypot(c.x-o.x,c.z-o.z),p=Math.atan2(o.z-c.z,c.x-o.x);e(l,f+3.5,h,u+.45,10,2.4,a%12===2?13411178:al,0,p),e(l,f+8.35,h,u+.45,.45,2.65,ba,0,p);for(let d of[-1,1])e(l+d*u*.25*ar(p),f+9,h-d*u*.25*ti(p),u*.27,1.3,1.8,ba,0,p);for(let d=0;d<4;d++){let x=ti(d*39+a)*.35*u;e(l+x*ar(p),f+2+d*1.35,h-x*ti(p),1.2,.52,2.44,d%2?14991756:12686945,0,p)}}for(let a of[2440,2510,2593,2644,2690,2742,2772]){let l=function(h,f,u,p){n(new ie(f,f,u,14),p,o.x,o.y+h,o.z)},o=t(i(a),-vn(s,a).left-6.7),c=a===2593?18:14;l(c/2-2,5.65,c+4,al);for(let h of[2,8,c-1])l(h,5.85,.46,ba);for(let h=0;h<14;h++){let f=h*Rm/7;e(o.x+5.23*ti(f),o.y+c+.75,o.z+5.23*ar(f),1.42,1.6,1.05,ba,0,f),e(o.x+5.59*ti(f),o.y+c-3.1,o.z+5.59*ar(f),.34,1.55,.18,5324598,0,f)}if(a===2593){e(o.x,o.y+21,o.z,.12,7,.12,Yr);for(let h=0;h<3;h++)e(o.x+2,o.y+24-h*.8,o.z,4,.8,.08,[46559,14820422,41827][h])}}}function Pm({at:i,point:t,box:e,add:n,path:s}){let r=[16768936,14988170,15653568,12047063,16173974];for(let a=0;a<5995;a+=23)for(let o of[-1,1]){if(o<0&&a>2410&&a<2800||o>0&&(a>4010||a<160)||o<0&&a>5530)continue;let c=i(a),l=a>2360&&a<2810,h=l?13:24+ti(a)*4,f=t(c,o*h);if(s.some(g=>(g.x-f.x)**2+(g.z-f.z)**2<(l?11:17)**2))continue;let u=l?4:4+Math.floor(6*(1+ti(a*3.4))*.5),p=l?14:20,d=u*3.2,x=(g,v,y,_,w,A)=>{let T=t(c,o*(h+g),v);e(T.x,T.y,T.z,y,_,w,A,0,c.h)};x(0,d/2-1,p,d+2,l?7:12,r[a%5]),x(0,d,p+.6,.75,l?7.6:12.6,16772832);let m=l?-3.55:-6.05;for(let g=0;g<u;g++)x(m,1.8+3.2*g,p-1.6,1.95,.2,l?4999498:3429488);for(let g=-3;g<=3;g++){let v=g*p/8,y=t(c,o*(h+m-.18));e(y.x+v*ar(c.h),y.y+d/2,y.z-v*ti(c.h),.52,d,.36,16574155,0,c.h)}if(l)for(let g=0;g<3;g++)x(m-.6,4+g*3.2,p,.3,1.5,13284764)}for(let[a,o]of[[1394,133],[1394,151],[1394,169],[1411,166],[1429,172],[1445,187],[1463,192]]){let c=i(2640).y;e(a,c+6,o,17.8,24,16,16767137),e(a,c+18,o,18,.7,16.3,16773080);for(let l=0;l<5;l++){e(a,c+2+l*3.3,o-8,16,.21,.9,al);for(let h=-2;h<=2;h++)e(a+h*3,c+3.4+l*3.3,o-8,1.8,2.4,.15,Yr)}}for(let a of[2599,2606,2638,2678,2687,2730,2743,2812]){let o=t(i(a),10);s.some(c=>(c.x-o.x)**2+(c.z-o.z)**2<81)||(e(o.x,o.y+3,o.z,.46,7,.46,7424051),n(new _n(3.35),5604674,o.x,o.y+6,o.z))}for(let a=0;a<3;a++){let o=t(i(2840+a*52),-145);for(let c=0;c<12;c++){let l=19-c*c*.12;n(new ie(l-1,l,9,10),c%2?3508143:5480381,o.x+18*ti(c*.35+a),o.y+4+c*(9-a*.9),o.z+c*c*.21)}}for(let a=4700;a<5500;a+=20){let o=i(a),c=t(o,16),l=t(o,78);e(l.x,l.y-.9,l.z,23,.4,120,2329271,0,o.h),e(c.x,c.y-.15,c.z,21,.4,8,14337696,0,o.h),e(c.x,c.y+3,c.z,.45,6,.45,8934961),n(new _n(3.5),4755541,c.x,c.y+6,c.z)}for(let a=5540;a<5990;a+=15){let o=i(a);for(let l=0;l<9;l++){let h=t(o,-15-l*1.5,1+l*.94);e(h.x,h.y,h.z,15.2,1.7,1.65,[1416644,15279166,2010738][Math.floor(l/3)],0,o.h)}let c=t(o,-24,13);e(c.x,c.y,c.z,15.3,.65,19,16186111,0,o.h),e(c.x,c.y-6,c.z,.42,12,.42,Yr)}for(let a=5650;a<6e3;a+=14){let o=i(a);for(let[c,l,h,f,u,p]of[[22,4,14,9,12,14870766],[16,2,12,4,.3,Yr],[16,6.5,14,2,.4,2651019],[21,9,14,.5,14,889007]]){let d=t(o,c,l);e(d.x,d.y,d.z,h,f,u,p,0,o.h)}}}function g0(i){let t=Bi({...i,paint:(s,r)=>s>=2570&&s<2795?Math.floor(s/5)%2?16381156:13837122:[622252,14953032,36203,16119021][Math.floor(s/55+r+4)%4]}),{attach:e}=zi(i);for(let s of[2602,2608,2614]){let r=i.at(s),a=i.point(r,vn(i.profile,s).right-.15,2.3);i.box(a.x,a.y,a.z,2.4,1.8,.12,Yr,0,r.h);for(let o of[-1,1])i.box(a.x+.09*ti(r.h),a.y+.32*o,a.z+.09*ar(r.h),1.05,.21,.15,16768039,o*.7,r.h)}Im(i),Pm(i);let n=ki({...i,runoff:()=>9604745});return{walls:t,attach:e,road:n}}var x0={widths:[[0,8.3,10.5,10.6],[320,8.3,11,11],[420,7.8,14,12],[600,7.8,12,14],[840,7.6,10.8,10.8],[930,7.6,12,10.6],[990,7.6,10.5,10.9],[1190,7.7,10,10],[1420,7.7,12,11],[1460,7.7,10,13],[1560,7.7,11,10],[2110,7.9,10.2,10.6],[2210,7.8,13,10],[2290,7.8,10,12],[2360,7.8,10,10.4],[2820,8,11,12],[2900,8,14,11.2],[2980,8,11,12],[3300,7.9,10.7,10.7],[3990,7.9,11.3,10.6],[4080,7.8,13.8,11],[4110,7.6,14,10.8],[4124,7.6,13,12.6],[4143,7.6,12,10],[4156,7.6,11,9.1],[4210,7.6,10.7,9.1],[4280,8,10.5,9.8],[4340,8.3,10.5,10.6]],kerbs:[[404,431,1],[438,476,-1],[496,578,1],[586,640,-1],[880,915,-1],[916,951,1],[966,1005,-1],[1015,1068,1],[1184,1254,1],[1410,1436,1],[1436,1480,-1],[1504,1550,1],[1554,1610,-1],[2155,2195,-1],[2196,2228,1],[2238,2280,-1],[2283,2355,1],[2820,2872,-1],[2878,2928,1],[2932,3008,-1],[4036,4091,-1],[4095,4119,1],[4122,4149,-1],[4150,4210,1]],bridges:[[0,"APEX GP","#12233f"],[340,"APEX GP","#12233f"],[855,"MONTR\xC9AL","#c51531"],[1365,"QU\xC9BEC","#1654aa"],[2110,"APEX GP","#12233f"],[2780,"CANADA","#c51531"],[3490,"QU\xC9BEC","#1654aa"],[4020,"CANADA","#c51531"],[4220,"MONTR\xC9AL","#c51531"]],braking:[[450,1],[930,-1],[1450,1],[2210,-1],[2890,-1],[4105,-1]]};function _0(i){let{at:t,point:e,box:n,add:s,path:r,length:a}=i,o=13373995,c=16118511,l=4543330,h=Bi({...i,paint:(d,x)=>x===1&&d>4148&&d<4210?1265575:d>4040||d<350||d>2820&&d<3010?Math.floor(d/12)%2?o:c:Math.floor(d/25)%5?12699083:o}),{sign:f,attach:u}=zi(i);for(let d of[4175,4197])f(d,8.85,.65,19,1.12,"BIENVENUE AU QU\xC9BEC","#134fa7",-Math.PI/2);for(let d=-125;d<190;d+=12){let m=function(g,v,y,_,w,A){let T=e(x,g,v);n(T.x,T.y,T.z,y,_,w,A,0,x.h)},x=t(d);m(25,4,12.2,9,13,c),m(18.4,2,10,4,.3,l),m(18.4,6.6,12,2.4,.4,2577010),m(24,9.3,12.5,.65,17,o)}for(let[d,x,m]of[[-142,214,-1],[350,428,1],[2760,2856,-1],[4030,4100,-1]])for(let g=d;g<x;g+=10){let v=t(g);for(let _=0;_<10;_++){let w=e(v,m*(17+_*1.35),1+_*.82);n(w.x,w.y,w.z,10.3,1.6,1.5,l,0,v.h);for(let A=-4;A<=4;A++)n(w.x+A*Math.cos(v.h),w.y+1.1,w.z-A*Math.sin(v.h),.83,.85,.77,[o,c,o,2385580,15109170][Math.abs(A*7+_*3+g)%5],0,v.h)}let y=e(v,m*27);n(y.x,y.y+6,y.z,.33,13,.4,l),n(y.x,y.y+12.6,y.z,10.4,.4,13,c,0,v.h)}for(let d=245;d<a-170;d+=8)for(let x of[-1,1]){if(x<0&&(d<440||d>2740&&d<2890||d>4010))continue;let m=t(d),g=e(m,x*(21+5*Math.sin(d)));if(r.some(y=>(y.x-g.x)**2+(y.z-g.z)**2<225))continue;let v=7+3*Math.sin(d*1.37);n(g.x,g.y+v/2-2,g.z,.55,v+5,.55,6374967),s(new _n(v*.52),d%3?2388036:6723638,g.x,g.y+v,g.z)}let p=ki({...i,runoff:d=>d>4075&&d<4205?3573877:8885138});return{walls:h,attach:u,road:p}}function y0(i,t){i.finish=null,i.laps=[],i.splits=new Float32Array(Math.ceil(t/5)+1),i.nextSplit=0}function cl(i,t,e,n){if(!(i.d<=t))for(;i.nextSplit<i.splits.length&&i.nextSplit*5<=i.d;){let s=i.nextSplit*5;i.splits[i.nextSplit++]=e-n*(i.d-s)/(i.d-t)}}function v0(i,t,e){if(t.finish&&i.finish)return t.finish-i.finish;if(t.d<0||t.d>i.d)return null;let n=Math.floor(t.d/5);if(n>=i.nextSplit)return null;let s=n+1<i.nextSplit,r=s?5:i.d-n*5,a=s?i.splits[n+1]:e,o=r>0?(t.d-n*5)/r:0;return Math.max(0,e-(i.splits[n]*(1-o)+a*o))}function M0(i){if(i==null)return"\u2014";let t=Math.round(i*10),e=Math.floor(t/600),n=(t%600/10).toFixed(1);return e?"+"+e+":"+n.padStart(4,"0"):"+"+n+" s"}var Dm={"Aston Martin":"#009879","Red Bull":"#2341ab",Ferrari:"#ff2438",Mercedes:"#00e2cd",Williams:"#298cff",McLaren:"#ff8100",Alpine:"#fa82bc",Audi:"#c9cbd4",Haas:"#eceef5","Racing Bulls":"#7688ff",Cadillac:"#555d6b"},S0=[["ALO","Fernando Alonso","Aston Martin"],["VER","Max Verstappen","Red Bull"],["LEC","Charles Leclerc","Ferrari"],["ANT","Kimi Antonelli","Mercedes"],["SAI","Carlos Sainz","Williams"],["NOR","Lando Norris","McLaren"],["RUS","George Russell","Mercedes"],["PIA","Oscar Piastri","McLaren"],["HAM","Lewis Hamilton","Ferrari"],["GAS","Pierre Gasly","Alpine"],["HAD","Isack Hadjar","Red Bull"],["ALB","Alexander Albon","Williams"],["BEA","Oliver Bearman","Haas"],["HUL","Nico H\xFClkenberg","Audi"],["PER","Sergio P\xE9rez","Cadillac"],["COL","Franco Colapinto","Alpine"],["LAW","Liam Lawson","Racing Bulls"],["STR","Lance Stroll","Aston Martin"],["BOR","Gabriel Bortoleto","Audi"],["BOT","Valtteri Bottas","Cadillac"],["LIN","Arvid Lindblad","Racing Bulls"],["CAM","Rafael C\xE2mara","Haas"]].map(([i,t,e])=>({code:i,name:t,team:e,color:i==="ALO"?"#00a88d":Dm[e]}));function b0(i,t,e){let n=S0.slice(0,i-1);return i===22&&e&&(n[20]=S0[21]),[{code:"T\xFA",name:"T\xFA",team:"Apex GP",color:t},...n]}var{sin:Aa,cos:A0,PI:w0}=Math,Mi=14948144,ps=16775922,Um=34896,Zr=1516338,wa=8556701,Nm=[Um,ps,Mi],T0=[[610,"RETTIFILO",-1],[1820,"ROGGIA",1],[3630,"ASCARI",1],[4810,"PARABOLICA",-1]],ll=[[-205,180,-1,!0],[475,603,-1,!1],[625,700,1,!1],[1700,1820,1,!1],[1920,2e3,-1,!1],[3520,3620,1,!1],[3710,3835,-1,!1],[4660,4820,-1,!1],[4830,5190,-1,!1],[5220,5510,-1,!0]];function E0(i){return T0.some(([t])=>i>t-50&&i<t+(t===4810?410:t===3630?245:110))}function C0(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Jn(n);return s.colorSpace=Ce,s.anisotropy=4,new Ae({map:s,side:on})}function Fm(i){return C0(1024,512,(t,e,n)=>{t.fillStyle="#451821",t.fillRect(0,0,e,n);for(let s=0;s<14;s++){let r=s*36;for(let a=0;a<47;a++){let o=a*22+i()*5,c=r+i()*8,l=i()<.78?"#ec1429":["#fff4cd","#132649","#ffb614","#941422"][Math.floor(i()*4)];t.fillStyle=l,t.fillRect(o,c+14,19,23),i()<.36&&(t.fillRect(o-2,c+2,4,19),t.fillRect(o+17,c+2,4,19)),t.fillStyle=i()<.75?"#ffc591":"#995840",t.fillRect(o+4,c+4,11,11),t.fillStyle=i()<.65?"#ba001b":"#29151c",t.fillRect(o+3,c,14,6)}}for(let s of[70,670])for(let r=0;r<3;r++)t.fillStyle=["#009550","#fff","#ec1029"][r],t.fillRect(s+80*r,s===70?160:295,80,113)})}function R0({box:i,add:t,at:e,point:n,path:s,gradeAt:r,length:a}){let o=814,c=()=>(o=Math.imul(o,1664525)+1013904223>>>0)/4294967296,l=(y,_,w,A,T,I,S)=>{let M=e(y),C=n(M,_,w);i(C.x,C.y,C.z,A,T,I,S,-Math.atan(r(y)),M.h)},h=[],f=[],u=[],p=[],d=[],x=[];function m(y,_,w,A,T,I){l(y,_*w,A-1.6,.105,3.8,.105,wa);let S=e(y),M=n(S,_*w,A),C=S.h+_*.78;for(let D=0;D<6;D++)for(let[U,B]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let W=(D+U)/6;u.push(M.x+W*T*Math.cos(C),M.y-T*.6*B,M.z-W*T*Math.sin(C)),p.push(...new Gt(I?Nm[Math.floor(D/2)]:Mi).toArray()),d.push(W,y*.18)}}for(let[y,_,w,A]of ll)for(let T=y;T<_;T+=12){let I=e(T),S=e(T+12),M=n(I,w*26);if(!s.some(C=>(C.x-M.x)**2+(C.z-M.z)**2<21**2)){l(T+6,w*25,-1,12.4,6,16,Zr),l(T+6,w*33,3,12.3,17,1.3,wa),l(T+6,w*17,2,12.3,1.6,.8,Mi);for(let[C,D]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let U=n(C?S:I,w*(17+16*D),2.6+10*D);h.push(U.x,U.y,U.z),f.push(C*.5+Math.floor((T-y)/12)%2*.5,D)}for(let C=0;C<9;C++){let D=(C+.5)/9,U=n(I,w*16.9),B=n(S,w*16.9),W=U.x+(B.x-U.x)*D,V=U.z+(B.z-U.z)*D,q=U.y+(B.y-U.y)*D+3.1+c()*.28,z=[Mi,Mi,Mi,ps,11077400,15938343,16502305][Math.floor(c()*7)],et=(ct,pt,Bt,Yt,Y)=>i(W+ct*A0(I.h),q+pt,V-ct*Aa(I.h),Bt,Yt,.42,Y,0,I.h);et(0,0,.72,1.12,z),et(0,.77,.39,.45,C%3?16760455:10378810),C%2===0&&(et(-.45,.64,.18,1.12,z),et(.45,.64,.18,1.12,z),et(0,1.26,1.12,.19,C%4?Mi:ps))}A&&(l(T,w*31,9,.55,17,.55,ps),l(T+6,w*24,16,12.5,.7,21,Zr),l(T+6,w*13.6,15.85,12.5,.65,.3,Mi)),m(T+3,w,18,6,3.9,c()<.52),m(T+8,w,27,12,4.7,c()<.34),A||m(T+1,w,32,16,5.6,!0)}}for(let y=-240;y<165;y+=12){l(y,25,3,12.3,14,16,ps),l(y,16.9,2,10.5,4,.45,Zr),l(y,16.6,4.6,12.4,.85,.55,Mi);for(let _ of[6.8,10.2])l(y,25,_,12,3,17,2314866),l(y,25,_+1.6,12.3,.52,19,ps)}let g=n(e(200),32);for(let y=0;y<5;y++)t(new ie(8,8,3.6,16),2446200,g.x,g.y+2+y*4,g.z),t(new ie(9,9,.6,16),ps,g.x,g.y+4+y*4,g.z);for(let[y,_,w]of T0){let A=y-215;l(A,0,8.5,1.4,2.6,26,Zr);for(let T of[-1,1])l(A,12*T,4,1,8,1,wa);x.push([A,0,8.5,25,2.35,_]);for(let T of[150,100,50])l(y-T,w*12.3,1.7,.2,3.4,.2,wa),x.push([y-T,w*12.3,3.35,3.7,2,String(T)])}x.push([0,0,8,22,2.4,"MONZA"],[5370,0,8.5,25,2.6,"FORZA TIFOSI!"]);for(let y of[-1,1])l(5370,12*y,4,.8,8,.8,Zr);let v=new ln(1,0);for(let y=0;y<a;y+=11)for(let _ of[-1,1]){let w=20+c()*12;if(ll.some(([M,C,D])=>D===_&&[y,y-a].some(U=>U>M-12&&U<C+22))||_===1&&(y<240||y>a-265))continue;let A=e(y),T=n(A,w*_);if(s.some(M=>(M.x-T.x)**2+(M.z-T.z)**2<21**2))continue;let I=7+c()*7,S=5+c()*4;i(T.x,T.y+2,T.z,1.1,I+6,1.1,6768690),t(v.clone().scale(S,S*1.25,S),[2121017,4228396,2126668,7379505][Math.floor(c()*4)],T.x,T.y+I,T.z,0,c()*3)}return y=>{let _=(D,U,B,W,V)=>{let q=new de;q.setAttribute("position",new Ht(D,3)),q.setAttribute(U,new Ht(B,W));let z=new ce(q,V);return y.add(z),q};_(h,"uv",f,2,Fm(c));let A=_(u,"color",p,3,new Ae({vertexColors:!0,side:on})).attributes.position;A.setUsage(du);let T=[],I=[],S=x.length,M=C0(1024,S*96,(D,U)=>{x.forEach(([B,W,V,q,z,et],ct)=>{let pt=/^\d/.test(et);if(D.fillStyle=pt?"#fff":"#c70823",D.fillRect(0,ct*96,U,96),!pt)for(let Yt=0;Yt<3;Yt++)D.fillStyle=["#008a52","#fff","#ed1936"][Yt],D.fillRect(Yt*45,ct*96,45,96);D.fillStyle=pt?"#12162b":"#fff",D.textAlign="center",D.font="italic 900 79px sans-serif",D.save(),D.translate(U/2,ct*96+76),D.scale(pt?6:1.2,1),D.fillText(et,0,0,pt?150:590),D.restore();let Bt=e(B-.91);for(let[Yt,Y]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let st=n(Bt,W+(Yt-.5)*q,V+(Y-.5)*z);T.push(st.x,st.y,st.z),I.push(.002+Yt*.996,1-(ct+.98-Y*.96)/S)}})});_(T,"uv",I,2,M);let C=-1;return D=>{let U=Math.floor(D*24);if(U!==C){C=U;for(let B=0;B<A.count;B++){let W=d[B*2];A.setY(B,u[B*3+1]+W*.46*Math.sin(U*.28+d[B*2+1]-W*5))}A.needsUpdate=!0}}}}function I0(i){let n=i.createBuffer(1,132300,22050),s=n.getChannelData(0);for(let[o,c,l]of[[420,85,.28],[790,120,.37],[1240,210,.16],[2600,550,.13]]){let h=Math.exp(-Math.PI*c/22050),f=2*h*A0(2*w0*o/22050),u=h*h,p=0,d=0;for(let x=0;x<132300;x++){let m=f*p-u*d+(Math.random()-.5)*(1-h);d=p,p=m,s[x]+=m*l*(.8+.2*Aa(x*2*w0*(o%13+3)/132300))}}for(let o=0;o<450;o++){let c=Math.floor(Math.random()*132300);for(let l=0;l<600;l++)s[(c+l)%132300]+=(Math.random()-.5)*.11*Math.exp(-l/120)}let r=i.createBufferSource(),a=i.createGain();return a.gain.value=0,r.buffer=n,r.loop=!0,r.connect(a).connect(i.destination),r.start(),{update(o,c){let l=1/0;for(let[f,u]of ll)l=Math.min(l,Math.max(0,f-o,o-u),Math.max(0,f-o+5793,o-5793-u));let h=Math.max(0,1-l/105)*(.26+.08*Aa(c*2.7)+.035*Aa(c*6));a.gain.setTargetAtTime(h,i.currentTime,.12)},mute(){a.gain.cancelScheduledValues(i.currentTime),a.gain.value=0},dispose(){r.stop(),r.disconnect(),a.disconnect()}}}var hl=[[480,.1,-.05],[660,-12,-.077],[828,-24.6,-.068],[875,-26.6,0],[915,-23.8,.14],[980,-13.6,.17],[1080,2.9,.16],[1128,10.1,.135],[1175,13.4,.015],[1260,14.4,.014],[1430,17,.018],[1670,23,.038]];function D0(i,t){if(i<=480||i>=1670)return t;let e=hl.findIndex(u=>u[0]>i),[n,s,r]=hl[e-1],[a,o,c]=hl[e],l=(i-n)/(a-n),h=s+(o-s)*l*l*(3-2*l)+(a-n)*l*(1-l)*(r*(1-l)-c*l),f=Math.min(1,(i-480)/150,(1670-i)/225);return t+(h-t)*f*f*(3-2*f)}var cr=16118503,ul=14688306,P0=16763163,Gi=1517110,L0=3298153,{cos:lr,sin:hr,atan:Om,PI:Bm}=Math,U0=[[680,"EAU ROUGE"],[1470,"KEMMEL"],[2100,"LES COMBES"],[4130,"POUHON"],[6480,"SPA \u2022 FRANCORCHAMPS"]];function N0({at:i,point:t,path:e,box:n,add:s,gradeAt:r}){let a=27,o=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;function c(d,x,m,g,v,y,_,w=!0){let A=i(d),T=t(A,x,m);n(T.x,T.y,T.z,g,v,y,_,w?-Om(r(d)):0,A.h)}function l(d,x,m){for(let g=d;g<x;g+=10){c(g,m*30,-1,10.3,12,9,Gi);for(let v=0;v<5;v++){let y=m*(18+v*2.7);c(g,y,.7+v*1.35,10.25,3.6,3.1,8688537),c(g,y,2.5+v*1.35,10.3,.48,3.2,v%2?2967651:3364470);for(let _=0;_<6;_++)c(g-4+_*1.6,y,3.1+v*1.35,1.3,.82,1,[ul,cr,P0,1136528,Gi][Math.floor(o()*5)])}c(g,31*m,7,1,16,1,Gi,!1),c(g,25*m,14,10.5,.75,20,2702675),c(g,15*m,13.8,10.5,.95,.45,cr)}}l(-135,65,-1),l(540,650,-1),l(975,1095,-1),l(6760,6810,1);for(let[d,x,m]of[[-160,105,3],[425,660,2]])for(let g=d;g<x;g+=12){c(g,25,2,12.4,11,16,cr),c(g,16.9,2,10,4,.4,Gi),c(g,16.6,4.4,12.2,.65,.6,ul);for(let v=1;v<m;v++)c(g,25,3+v*3.6,12.2,3.4,16.6,L0),c(g,25,4.8+v*3.6,12.5,.45,18.5,cr)}let h=i(968),f=t(h,35,3);n(f.x,f.y-3,f.z,20,16,13,10309680,0,h.h);for(let d of[-1,1]){let x=t(h,35+d*3.8,9.7);n(x.x,x.y,x.z,22,.55,9,2897218,0,h.h,d*.46)}for(let d=-2;d<=2;d++)n(f.x+d*3.7*lr(h.h)+6.6*hr(h.h),f.y+2,f.z-d*3.7*hr(h.h)+6.6*lr(h.h),2,2,.2,cr,0,h.h);for(let d of[-1,1]){for(let x=-1;x<=1;x++){let m=x*3.4;n(f.x+d*10.1*lr(h.h)+m*hr(h.h),f.y+2,f.z-d*10.1*hr(h.h)+m*lr(h.h),.2,2.6,1.9,L0,0,h.h)}n(f.x+d*10.15*lr(h.h),f.y-1,f.z-d*10.15*hr(h.h),.35,.4,13.2,cr,0,h.h)}for(let[d]of U0){for(let x of[-1,1])c(d,12*x,4,1.15,8,1.15,Gi,!1);c(d,0,8.35,1.6,2.9,26,Gi,!1)}let u=[new he(1,1,5),new he(1,1,4)],p=[1460285,2122564,2846800,1392693,4423240];for(let d=0;d<7004;d+=d>650&&d<1600?5:12)for(let x of[-1,1]){let m=i(d);for(let g=0;g<2;g++){let v=x*((g?51:20)+o()*(g?34:14));if(!g&&(d<200||d>6750||d>395&&d<690||d>930&&d<1110))continue;let y=t(m,v);if(e.some((T,I)=>I%3===0&&(T.x-y.x)**2+(T.z-y.z)**2<19**2))continue;let _=12+o()*12+(g?10:0),w=4+o()*4;if(!g&&(d>610&&d<1540||d%3===0)){let T=_*.85;n(y.x,y.y-.5,y.z,.75,12,.75,5650218);for(let I=0;I<3;I++){let S=w*(.96-I*.18),M=u[0].clone().scale(S,T*.53,S);s(M,p[(a>>>8)%3+I],y.x,y.y+T*(.32+.24*I),y.z,0,I*.55)}continue}let A=u[g].clone().scale(w,_+12,w);s(A,p[Math.floor(o()*p.length)],y.x,y.y+_/2-6,y.z,0,o()*Bm)}}for(let d of[175,790,1195,2010,3350,4920,6570])for(let x=0;x<6;x++){let m=d+x*9;c(m,-14,4,.12,8,.12,Gi,!1);for(let g=0;g<3;g++)c(m,-14.5-g,7,.1,2.3,1,[Gi,P0,ul][g],!1)}}function F0(i,t){for(let[e,n]of U0){let s=document.createElement("canvas");s.width=1024,s.height=112;let r=s.getContext("2d");r.fillStyle="#132136",r.fillRect(0,0,1024,112);for(let l of[0,906])for(let h=0;h<3;h++)r.fillStyle=["#050711","#ffd51a","#ef2330"][h],r.fillRect(l+39*h,0,39,112);r.font="italic 900 68px sans-serif",r.textAlign="center",r.fillStyle="white",r.fillText(n,512,81,750);let a=new Jn(s);a.colorSpace=Ce;let o=new ce(new Be(.04,2.72,25.9),new Ae({map:a})),c=t(e);o.rotation.y=c.h,o.position.set(c.x+.85*lr(c.h),c.y+8.35,c.z-.85*hr(c.h)),i.add(o)}}var $r=[[0,0],[150,1],[265,3],[340,9],[560,28],[790,39],[870,40],[990,37],[1130,26],[1200,22],[1310,16],[1380,13],[1500,6],[1550,5],[1790,5],[1920,4],[2070,0],[2160,-1],[2370,0],[2540,-1],[2880,-1],[3040,-1],[3200,0],[3337,0]];function B0(i){let t=(i-Math.floor(i))*3337,e=$r.findIndex(([u])=>u>t),[n,s]=$r[e-1],[r,a]=$r[e],o=(t-n)/(r-n),[c,l]=$r[e-2]??[n-100,s],[h,f]=$r[e+1]??[r+100,a];return s+(a-s)*o*o*(3-2*o)+(r-n)*o*(1-o)*((1-o)*(a-l)/(r-c)-o*(f-s)/(h-n))}var Ta=1518406,Jr=16772819,fl=15609925,O0=3371658,Si=16777215,{cos:Hi,sin:Wi,PI:dl}=Math;function z0({box:i,add:t,at:e,point:n,path:s,length:r}){let a=new Tn(1100,1150);t(a,237241,270,-3.3,-475,0,0,-dl/2);function o(u,p,d,x){let m=(g,v,y,_,w,A,T)=>i(u+x*(g*Hi(d)+y*Wi(d)),v,p+x*(y*Hi(d)-g*Wi(d)),_*x,w,A*x,T,0,d);m(0,-1.7,0,23,3.8,6,Si),m(0,.1,0,22,.55,6.1,Ta),m(0,.6,0,23,.5,6.4,Jr),m(1,1.8,0,15,2,5.5,Si),m(1,2.5,0,15.2,.9,5.6,O0),m(1,3.2,0,16,.5,6,Si),m(2,4.2,0,10,1.7,4.5,Ta),m(2,5,0,11,.4,5,Si),m(3,6.9,0,.2,4,.2,Si),m(4,8.2,0,2,.8,.15,fl),m(4,7.5,0,2,.6,.15,Si),m(1,5.85,0,4,.85,2,Si),m(1,6.6,0,1.3,1,1.3,Si)}for(let u=0;u<16;u++)o(-184,-165-u*16,.14,.82+u%4*.14),o(-110+u*17,-117-Math.max(0,u-12)*4,dl/2,1+u%3*.14),u%2===0&&o(-55+u*20,-264,.55,1.5);for(let u=0;u<100;u++)i(-160+u*79%500,-3.23,-140-u*43%400,2+u%8,.025,.42,7728619);let c=[16766882,16182757,15243899,16303728,15780792];function l(u,p,d,x,m){let g=(y,_,w,A,T,I,S)=>i(u.x+y*Hi(p)+w*Wi(p),u.y+_,u.z+w*Hi(p)-y*Wi(p),A,T,I,S,0,p),v=c[d%5];g(0,m*1.65-6,0,x,m*3.3+12,15,v);for(let y=0;y<m;y++)g(0,y*3.3+1.6,0,x*.91,1.9,15.15,O0),g(0,y*3.3+2.9,0,x+.8,.4,17,Jr);for(let y=-1;y<2;y++)g(y*x*.28,m*1.65,0,.61,m*3.3,15.4,v);g(0,3.25,0,x,1,18,d%2?fl:1214865),g(0,m*3.3+.7,0,x*.64,1.4,10,Jr)}let h=(u,p)=>!s.some(d=>(d.x-u.x)**2+(d.z-u.z)**2<p*p);for(let u=0;u<r/25;u++){let p=u*25,d=e(p);for(let x of[-1,1]){if(p>1480&&p<3050&&x<0||p>1530&&p<1910)continue;let m=n(d,x*28);h(m,25)&&l(m,d.h,u+(x+1),22,4+u*7%6)}if(u%2===0){let x=n(d,-68);(p<1450||p>3100)&&h(x,40)&&l(x,d.h,u,36,9+u%8)}}let f=e(895);for(let u of[-1,1]){let p=n(f,u*37);if(h(p,26))for(let d of[-1,1]){let x=p.x+d*14*Hi(f.h),m=p.z-d*14*Wi(f.h);i(x,p.y+9,m,10,27,10,Jr,0,f.h),t(new ie(4,6,5,8),3503473,x,p.y+25,m),t(new he(4,8,8),2839390,x,p.y+31,m),i(x,p.y+36,m,.3,4,.3,16757760)}}for(let u of[2460,3050]){let p=e(u);for(let d of[-1,1]){let x=n(p,d*12);i(x.x+Hi(p.h),x.y+4,x.z-Wi(p.h),.65,8,.65,Ta,0,p.h)}}for(let u of[220,1070,1220,1920,2e3,2350,2890]){let p=e(u),d=n(p,-12.7);i(d.x,d.y+2,d.z,.2,4,.2,Ta),i(d.x,d.y+3.6,d.z,.22,1.8,2.4,fl,0,p.h),i(d.x,d.y+3.6,d.z,.26,.56,2.4,Si,0,p.h)}for(let u=0;u<r;u+=36){if(u>1520&&u<1930)continue;let p=n(e(u),u>2450&&u<3e3?-16:16);if(h(p,14)){i(p.x,p.y+2,p.z,.47,10,.47,9198647);for(let d=0;d<7;d++){let x=d*2*dl/7;t(new he(.92,5,4),d%2?43127:27221,p.x+2*Hi(x),p.y+6.6,p.z-2*Wi(x),-1.86,x)}}}for(let u=1540;u<1900;u+=5){let p=e(u);i(p.x,p.y+7.6,p.z,7,1.2,32,2503494,0,p.h);let d=n(p,13.7);i(d.x,p.y+3.4,d.z,7,7.4,1.2,6647944,0,p.h);for(let x of[-1,1]){let m=n(p,x*7);i(m.x,p.y+6.92,m.z,4.7,.18,.55,16774834,0,p.h)}if(u%15===0){let x=n(p,-13.7);i(x.x,p.y+3.4,x.z,1.6,7.4,1.2,Jr,0,p.h)}u%30===0&&l({...p,y:p.y+19},p.h,u,32,3)}}function k0(i,t){let e=document.createElement("canvas");e.width=1024,e.height=96;let n=e.getContext("2d");n.fillStyle="#d91136",n.fillRect(0,0,1024,96),n.fillStyle="white",n.font="italic 900 68px sans-serif",n.textAlign="center",n.fillText("M O N A C O    /    A P E X   G P",512,73);let s=new Jn(e);s.colorSpace=Ce;let r=new Ae({map:s});for(let a of[0,1540,2460,3050]){let o=t(a),c=new ce(new Be(.8,2.1,25),r);c.rotation.y=o.h,c.position.set(o.x+Hi(o.h),o.y+(a===1540?7:8),o.z-Wi(o.h)),i.add(c)}}var zm=[[2402,1414],[2231,1379],[2020,1336],[1969,1325],[1946,1310],[1930,1282],[1870,1128],[1824,1012],[1800,982],[1764,954],[1725,946],[1660,945],[1640,940],[1636,928],[1645,915],[1699,902],[1750,905],[1787,919],[1831,959],[1862,978],[1993,1030],[2041,1049],[2069,1056],[2150,1048],[2307,1033],[2424,995],[2560,941],[2590,932],[2642,939],[2664,933],[2670,915],[2660,874],[2665,856],[2681,847],[2732,832],[2751,824],[2764,806],[2759,776],[2731,675],[2736,645],[2762,625],[2886,589],[2967,572],[3032,572],[3134,601],[3211,629],[3306,666],[3393,716],[3425,741],[3461,781],[3475,815],[3505,840],[3526,866],[3545,924],[3600,977],[3653,1047],[3720,1135],[3764,1193],[3773,1218],[3767,1238],[3746,1250],[3694,1249],[3437,1229],[3166,1210],[3039,1200],[2834,1185],[2798,1185],[2775,1197],[2761,1226],[2737,1398],[2728,1447],[2713,1470],[2687,1474],[2599,1455]],Ea=Math.atan2(35,171);function km(i,t){let e=i-2402,n=t-1414;return[e*Math.cos(Ea)+n*Math.sin(Ea),n*Math.cos(Ea)-e*Math.sin(Ea)]}var V0=zm.map(i=>km(...i)),G0=[0,5,10,17,26,34,40,43,44,43,39,31,20,8,-1,-3,1,10,25,44,67,92,119,144,166,184,196,204,211,218,225,231,234,236,235,231,225,215,202,188,174,164,161,166,178,192,204,212,215,213,208,201,192,180,167,151,134,119,106,95,87,81,81,85,93,103,113,122,131,141,151,161,170,177,180,180,179,178,179,180,180,177,170,161,151,139,127,114,102,93,88,88,90,92,91,87,79,67,54,40,26,13,1,-10,-22,-34,-46,-60,-75,-90,-106,-119,-128,-129,-124,-113,-101,-90,-80,-71,-62,-53,-45,-39,-35,-34,-34,-36,-36,-36,-34,-32,-30,-29,-27,-25,-22,-16,-9,-2,2,1,-5,-16,-29,-42,-54,-65,-74,-82,-88,-92,-92,-89,-81,-69,-52,-35,-19,-7];var H0={"es-2026":[0,-1,-3,-5,-7,-8,-7,-6,-4,-2,-2,-3,-6,-9,-13,-16,-17,-17,-16,-13,-9,-6,-2,1,5,8,11,13,16,19,21,24,27,30,33,36,39,42,45,49,52,56,59,62,65,69,72,76,78,80,82,85,88,92,96,100,104,107,110,113,115,117,119,120,120,122,125,133,144,156,162,159,150,139,132,131,137,147,160,174,188,201,211,218,220,216,209,200,192,187,185,186,186,186,187,187,186,184,177,169,158,147,137,129,124,122,123,125,127,128,127,124,119,113,106,100,93,88,84,81,81,81,82,80,76,69,61,55,54,58,67,76,83,86,85,81,77,74,73,74,77,82,88,93,99,105,113,122,133,142,150,155,158,157,152,143,131,117,106,98,93,91,91,92,95,102,113,128,144,156,164,168,171,174,178,179,175,166,151,133,115,98,84,73,65,57,51,44,36,30,28,34,48,64,78,83,79,66,51,37,25,18,12,8,5,3,1,0,0,0,-1,-1,-2,-3,-4,-4,-3,-2,-1,-1,-3,-5,-7,-8,-8,-6,-5,-3,-2,-2,-2,-4,-5,-6,-6,-5,-3,-2,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,-1,-2,-3,-4,-4,-3,-2,-1,0,0,0],"it-1922":[0,0,0,-1,-1,-2,-2,-1,0,2,4,6,8,9,11,12,13,13,13,12,11,9,7,6,6,7,9,12,16,19,23,26,29,32,35,38,41,45,48,51,54,58,62,66,70,74,77,80,83,85,87,88,88,87,85,81,77,72,68,64,63,63,66,70,74,78,81,82,82,82,80,79,78,77,77,78,80,82,85,88,91,94,96,98,100,100,100,98,97,95,92,89,86,83,81,78,76,74,73,72,73,74,76,79,83,88,92,97,101,104,105,105,104,100,95,88,80,71,62,53,46,41,39,39,42,47,54,62,70,79,86,93,99,103,105,107,107,107,106,106,106,106,106,107,107,107,106,105,104,103,102,102,101,101,101,100,99,98,96,94,90,87,84,82,81,82,84,87,90,92,93,92,90,87,83,78,73,68,63,58,55,52,50,49,49,49,49,49,48,46,44,41,38,35,32,28,23,18,13,8,3,-1,-5,-9,-13,-17,-22,-26,-31,-36,-40,-43,-46,-47,-47,-45,-43,-39,-35,-31,-27,-23,-21,-19,-19,-20,-23,-27,-31,-36,-41,-45,-49,-52,-54,-56,-57,-58,-58,-58,-57,-56,-54,-52,-50,-49,-48,-48,-49,-52,-55,-58,-61,-64,-65,-65,-64,-63,-60,-57,-54,-51,-48,-45,-43,-41,-38,-36,-34,-32,-30,-29,-28,-26,-25,-23,-22,-20,-19,-17,-15,-13,-11,-9,-7,-6,-4,-2,-1],"be-1925":[0,6,13,21,29,37,45,53,60,66,70,72,73,72,69,65,60,55,48,41,34,27,20,12,4,-5,-15,-26,-38,-52,-66,-81,-97,-114,-131,-148,-164,-180,-194,-207,-218,-227,-234,-239,-241,-241,-238,-233,-226,-217,-205,-192,-177,-161,-143,-124,-105,-85,-64,-44,-24,-4,15,34,51,68,84,100,114,127,140,151,161,170,177,184,190,195,199,203,207,211,215,220,225,231,238,246,254,264,273,283,293,304,314,323,332,340,348,355,361,367,372,377,382,387,392,396,400,404,408,411,414,417,419,423,426,431,436,442,449,456,463,470,477,482,486,488,489,488,486,482,477,470,463,455,447,437,427,417,406,395,383,372,361,351,341,333,325,318,312,305,298,290,280,269,255,239,220,200,178,155,132,108,86,65,44,25,8,-8,-24,-38,-51,-64,-76,-89,-101,-113,-125,-137,-150,-163,-177,-191,-205,-220,-236,-251,-267,-282,-298,-312,-326,-339,-351,-362,-372,-381,-388,-395,-400,-405,-408,-411,-412,-412,-411,-409,-407,-403,-399,-396,-392,-389,-387,-386,-386,-387,-390,-394,-399,-405,-411,-416,-422,-426,-430,-433,-434,-435,-435,-435,-434,-434,-434,-434,-435,-438,-442,-447,-453,-460,-467,-475,-482,-488,-492,-495,-495,-494,-491,-486,-480,-473,-467,-460,-453,-447,-441,-435,-430,-424,-419,-413,-406,-399,-392,-385,-378,-371,-364,-357,-351,-345,-339,-333,-327,-322,-316,-310,-304,-297,-290,-284,-276,-269,-262,-255,-247,-240,-234,-228,-223,-218,-215,-213,-212,-212,-212,-213,-213,-213,-212,-210,-207,-202,-195,-188,-180,-171,-161,-151,-142,-132,-122,-113,-104,-96,-88,-82,-76,-72,-69,-67,-67,-68,-70,-74,-78,-82,-85,-88,-90,-90,-89,-86,-81,-75,-68,-61,-53,-46,-39,-32,-26,-21,-16,-11,-6],"jp-1962":[0,-5,-11,-17,-24,-31,-39,-47,-55,-63,-69,-75,-80,-85,-91,-96,-102,-108,-114,-119,-122,-124,-125,-124,-122,-120,-119,-118,-118,-120,-123,-127,-131,-134,-136,-136,-134,-132,-129,-125,-122,-118,-114,-109,-101,-91,-80,-67,-55,-45,-39,-34,-32,-29,-25,-20,-11,-1,11,23,36,48,59,68,76,81,83,83,82,81,80,80,80,82,84,88,95,105,118,131,144,153,159,160,157,152,147,143,140,139,139,139,138,136,133,129,125,122,120,120,119,120,120,120,120,119,117,115,114,112,112,113,115,119,124,128,131,133,133,131,129,128,128,131,137,146,158,173,189,204,218,230,238,243,245,246,245,244,242,239,236,234,232,231,232,235,240,246,251,255,256,254,250,244,238,232,227,222,218,216,214,213,214,217,222,229,237,247,256,264,270,274,275,274,273,272,273,274,277,280,282,284,285,285,284,283,281,277,271,262,251,237,221,206,191,179,169,161,156,153,152,152,153,155,157,158,159,159,159,159,158,157,157,158,160,164,169,175,183,190,195,199,200,197,191,183,173,162,152,144,138,136,137,140,146,152,158,163,168,171,173,174,174,174,175,175,177,179,181,185,188,191,194,197,199,200,202,203,204,205,205,206,206,206,205,204,201,196,187,175,160,143,125,107,91,76,64,54,46,41,37,35,33,32,30,27,23,19,15,10,5],"gb-1948":[0,-1,-1,-1,-1,-1,-1,-1,0,1,1,2,3,4,5,7,8,10,12,15,17,19,22,24,26,27,28,29,29,29,28,28,28,28,28,28,28,28,27,26,25,24,22,20,18,15,12,9,7,4,2,1,0,-1,-1,-1,-1,-1,-2,-2,-3,-5,-6,-8,-11,-14,-17,-20,-24,-27,-29,-30,-31,-31,-30,-29,-28,-27,-27,-26,-27,-28,-30,-31,-34,-36,-38,-40,-42,-44,-45,-46,-48,-50,-52,-55,-58,-60,-63,-64,-65,-64,-63,-60,-58,-54,-51,-47,-44,-41,-38,-36,-35,-34,-34,-35,-36,-38,-40,-43,-45,-48,-51,-54,-57,-61,-64,-68,-72,-75,-79,-81,-83,-84,-85,-85,-85,-84,-84,-84,-84,-84,-85,-86,-87,-89,-90,-91,-92,-92,-91,-90,-89,-87,-85,-82,-79,-76,-73,-70,-67,-63,-60,-57,-53,-49,-46,-42,-38,-34,-30,-27,-24,-22,-21,-20,-20,-19,-19,-19,-18,-17,-15,-14,-12,-10,-8,-6,-4,-2,0,2,3,4,5,5,5,5,6,6,7,9,10,12,14,15,16,16,16,15,13,12,11,10,10,10,11,12,13,14,15,16,18,19,20,22,23,23,24,24,23,23,22,21,20,20,19,18,17,16,14,12,10,8,5,2,0,-3,-5,-7,-9,-11,-12,-14,-14,-15,-15,-16,-16,-17,-17,-18,-18,-18,-18,-18,-17,-17,-17,-17,-18,-19,-20,-21,-22,-23,-24,-25,-25,-24,-23,-21,-19,-16,-14,-11,-8,-5,-3,-1,0,1,1,1],"br-1940":[0,2,2,1,1,1,3,5,7,8,9,8,6,2,-3,-10,-19,-28,-39,-49,-60,-71,-80,-90,-98,-105,-112,-118,-124,-130,-136,-143,-150,-157,-163,-169,-175,-181,-187,-195,-204,-214,-223,-232,-239,-245,-248,-250,-252,-254,-258,-264,-272,-280,-289,-296,-301,-304,-306,-307,-308,-310,-314,-319,-325,-332,-338,-345,-352,-360,-369,-378,-388,-397,-405,-411,-414,-415,-414,-413,-411,-410,-409,-408,-407,-405,-402,-395,-386,-375,-362,-348,-336,-325,-316,-307,-298,-287,-274,-259,-243,-228,-215,-203,-194,-185,-177,-170,-163,-158,-155,-155,-157,-162,-169,-177,-186,-196,-206,-217,-227,-235,-242,-245,-244,-240,-233,-223,-213,-201,-189,-176,-165,-154,-145,-140,-139,-143,-150,-162,-176,-192,-208,-225,-241,-256,-271,-284,-296,-307,-317,-326,-335,-342,-348,-351,-352,-350,-345,-338,-330,-322,-313,-304,-295,-286,-278,-268,-258,-246,-232,-216,-199,-180,-162,-143,-125,-108,-93,-81,-71,-63,-56,-51,-46,-40,-34,-28,-22,-17,-15,-16,-20,-27,-35,-42,-47,-50,-50,-47,-44,-40,-38,-37,-38,-40,-42,-44,-43,-40,-34,-27,-18,-10,-4],"bh-2002":[0,3,6,9,12,15,17,18,19,20,20,19,18,17,17,17,17,19,20,20,19,16,12,8,5,4,5,7,10,14,18,23,27,32,38,43,48,54,59,64,68,72,75,79,84,89,96,102,109,115,121,127,133,138,143,148,153,157,161,165,169,172,174,176,176,176,175,174,174,174,176,180,185,190,195,198,200,200,199,196,193,190,187,184,181,178,175,171,168,163,158,153,147,140,134,127,121,116,112,109,106,104,102,100,98,96,93,91,88,84,81,78,75,73,72,72,73,74,76,77,78,79,79,78,78,77,75,74,71,69,66,64,62,61,61,61,62,62,63,64,64,65,66,67,68,69,70,71,71,70,68,66,63,60,57,54,51,49,48,48,49,52,55,58,62,66,70,75,80,84,89,93,96,99,102,105,109,112,117,122,127,133,140,147,155,162,170,178,186,193,199,204,207,209,209,207,203,198,192,186,180,176,172,170,168,166,165,163,162,160,159,158,157,157,156,154,152,148,144,139,133,127,120,114,107,101,94,88,82,77,73,71,69,69,68,68,67,66,65,63,61,59,57,55,52,50,48,46,43,41,38,34,31,28,27,27,27,28,28,27,25,21,16,11,6,2,0,-2,-3,-3,-2],"at-1969":[0,1,3,5,9,14,20,27,36,45,56,67,81,95,109,124,139,151,162,172,179,184,187,189,189,189,189,188,188,188,189,191,194,197,201,205,209,214,219,224,229,235,242,249,257,266,276,288,301,315,330,347,364,383,404,425,447,470,493,516,539,560,580,597,611,621,628,631,632,630,626,620,613,605,596,588,579,570,562,554,547,541,536,530,526,521,515,510,504,498,491,484,476,468,460,452,443,434,424,414,404,393,382,371,360,349,339,329,320,312,306,301,298,296,296,297,298,300,302,305,308,311,314,316,318,319,319,317,314,308,301,291,280,268,254,239,223,208,194,180,168,157,149,142,137,134,133,133,134,136,139,142,145,148,151,154,157,160,163,168,173,179,186,193,200,206,212,217,222,225,228,231,233,234,234,234,232,229,225,220,214,207,198,189,179,168,157,145,132,119,106,93,81,71,61,53,46,40,35,31,27,23,20,16,13,11,8,6,4,3,2,1,0,0,0],"hu-1986":[0,-11,-22,-32,-41,-48,-53,-56,-58,-59,-60,-61,-64,-69,-75,-83,-91,-100,-108,-115,-120,-124,-126,-128,-130,-131,-133,-134,-136,-137,-137,-137,-138,-139,-140,-141,-143,-146,-149,-154,-160,-167,-177,-187,-199,-210,-221,-232,-240,-248,-255,-263,-270,-279,-288,-298,-308,-316,-324,-330,-335,-339,-341,-343,-343,-342,-339,-335,-329,-322,-313,-304,-295,-286,-278,-271,-266,-263,-260,-259,-258,-258,-257,-257,-256,-254,-251,-247,-241,-233,-224,-214,-203,-192,-181,-170,-160,-150,-141,-131,-122,-114,-108,-103,-100,-100,-103,-107,-112,-118,-122,-125,-127,-128,-126,-123,-118,-113,-106,-100,-94,-89,-86,-85,-85,-87,-89,-90,-91,-90,-88,-86,-81,-77,-71,-66,-60,-55,-50,-46,-43,-41,-39,-39,-39,-40,-40,-42,-43,-44,-45,-46,-48,-49,-50,-52,-53,-55,-57,-59,-62,-66,-70,-76,-82,-89,-96,-103,-110,-116,-122,-126,-129,-130,-129,-127,-122,-117,-111,-105,-99,-93,-88,-84,-78,-72,-64,-55,-44,-33,-21,-9,1,9,15,18,18,16,14,11,9,9,9,11,15,18,22,26,29,32,35,37,39,39,38,35,29,21,11],"nl-1948":[0,2,3,4,6,7,8,8,8,8,8,7,6,6,7,8,9,11,14,16,17,17,17,15,13,10,7,4,1,-1,-2,-3,-3,-2,-1,0,1,1,2,2,2,1,1,0,-2,-3,-5,-7,-8,-8,-8,-8,-7,-6,-4,-3,-2,-1,-1,-2,-3,-5,-7,-10,-13,-15,-17,-18,-19,-20,-20,-19,-18,-16,-14,-11,-8,-5,-1,2,5,8,10,11,12,11,11,10,9,8,8,8,8,7,7,7,6,5,4,4,2,1,-1,-4,-7,-10,-14,-17,-19,-21,-22,-23,-23,-22,-22,-21,-21,-21,-21,-21,-22,-23,-23,-23,-23,-22,-20,-18,-15,-13,-11,-9,-8,-8,-9,-10,-12,-14,-16,-18,-19,-20,-21,-21,-20,-19,-17,-16,-14,-12,-10,-9,-9,-9,-9,-11,-12,-13,-15,-16,-18,-19,-21,-22,-23,-24,-25,-26,-27,-27,-27,-26,-25,-24,-22,-21,-19,-17,-16,-14,-13,-12,-11,-10,-9,-7,-6,-5,-3,-2,-1,0,2,3,4,4,5,4,4,3,2,1,-1,-2,-3,-4,-5,-5,-5,-5,-4,-3,-1],"us-2012":[0,7,14,20,27,34,42,53,66,83,102,122,144,164,183,198,207,211,209,201,189,174,157,140,124,108,94,82,72,66,62,62,64,67,71,75,76,76,75,73,71,69,68,67,66,64,62,60,57,54,52,50,49,49,49,49,50,50,51,52,53,55,56,58,60,61,61,61,60,58,57,56,56,57,59,62,67,73,80,89,100,112,125,138,151,163,173,180,183,182,177,168,156,141,125,107,90,74,60,50,43,41,43,47,54,62,70,78,86,93,100,105,108,108,105,98,88,75,61,47,34,22,12,5,1,0,1,5,10,17,23,30,36,42,48,52,56,58,58,56,52,48,42,36,30,25,20,17,15,15,15,16,16,15,14,11,7,2,-2,-7,-11,-13,-15,-14,-13,-11,-9,-8,-10,-13,-18,-23,-28,-32,-34,-33,-29,-24,-17,-10,-3,3,8,12,14,15,14,13,11,9,9,8,9,10,13,16,20,26,32,38,44,49,52,55,56,57,57,58,59,61,65,69,75,80,85,89,91,89,85,77,67,56,43,30,18,6,-5,-15,-23,-28,-32,-34,-34,-33,-34,-35,-38,-43,-49,-56,-64,-72,-79,-86,-92,-97,-100,-102,-101,-99,-94,-88,-81,-75,-69,-65,-62,-59,-57,-56,-54,-53,-51,-49,-46,-43,-39,-36,-33,-30,-27,-25,-23,-19,-14,-7],"it-1953":[0,3,6,9,12,14,17,18,19,18,16,14,11,9,9,9,12,16,21,26,31,34,36,35,34,32,29,27,25,24,24,24,25,26,28,30,31,33,34,34,33,32,29,27,24,21,18,16,15,14,15,17,19,22,24,25,26,26,26,25,25,24,24,25,26,28,30,33,36,39,42,45,47,49,51,53,55,57,60,63,68,74,82,91,101,112,123,134,144,154,162,170,178,185,193,201,208,216,224,232,239,247,254,261,268,276,283,290,297,303,308,311,314,316,316,316,314,310,305,299,291,282,272,262,251,241,231,221,210,200,190,180,172,165,159,155,151,147,144,142,139,138,138,139,142,146,152,159,166,174,181,188,195,202,208,213,218,223,227,232,237,242,249,257,265,273,280,286,291,293,294,294,292,290,288,286,284,282,279,275,271,265,259,254,248,243,238,234,230,226,222,218,213,207,201,193,183,171,156,139,120,101,82,64,49,36,25,17,11,6,3,0,-3,-5,-8,-10,-12,-14,-15,-16,-16,-15,-14,-12,-10,-8,-7,-6,-6,-6,-8,-10,-12,-14,-16,-17,-17,-16,-16,-14,-12,-10,-8,-5,-3],"de-1932":[0,-6,-12,-18,-23,-26,-28,-27,-25,-22,-17,-12,-7,-2,2,5,7,9,10,11,12,13,14,16,18,20,24,28,34,41,48,56,63,69,74,77,79,81,81,82,82,83,84,86,87,89,91,93,95,97,98,98,97,96,94,94,94,95,97,101,104,108,111,113,115,116,116,117,119,121,124,127,131,135,138,141,144,145,145,145,144,143,142,141,140,138,136,134,130,127,122,118,112,107,101,96,91,86,83,81,80,80,81,81,81,80,78,75,72,69,68,67,68,70,74,79,83,88,92,95,98,99,101,102,102,103,103,103,104,105,107,110,114,119,123,126,128,128,127,125,123,119,116,112,109,104,100,96,92,89,86,84,82,80,79,79,78,77,76,74,72,68,63,56,49,41,32,24,17,11,6,2,0,-2,-3,-4,-5,-5,-6,-6,-6,-5,-5,-3,-2,0,1,1,-1,-4,-8,-13,-17,-21,-24,-24,-24,-23,-22,-21,-21,-22,-23,-23,-24,-23,-21,-18,-14,-9,-4,1,5,7,9,9,8,7,6,5,6,6,8,9,10,10,8,5],"de-1927":[0,-2,-5,-7,-9,-11,-13,-14,-16,-17,-19,-21,-24,-27,-32,-37,-42,-47,-52,-57,-61,-65,-69,-73,-78,-83,-89,-94,-99,-104,-107,-111,-113,-115,-116,-117,-118,-120,-122,-125,-129,-136,-144,-154,-166,-177,-189,-199,-207,-213,-217,-219,-219,-217,-214,-210,-205,-199,-191,-183,-174,-164,-155,-147,-141,-136,-133,-132,-132,-132,-134,-137,-141,-146,-152,-158,-165,-173,-182,-191,-201,-212,-223,-234,-245,-255,-264,-271,-278,-283,-287,-291,-295,-298,-302,-305,-308,-313,-317,-323,-330,-337,-346,-356,-366,-378,-390,-402,-415,-428,-440,-452,-464,-475,-486,-496,-506,-515,-522,-529,-534,-538,-540,-540,-540,-538,-535,-531,-526,-519,-511,-502,-492,-481,-470,-459,-448,-437,-426,-417,-408,-399,-391,-382,-373,-363,-351,-339,-325,-311,-296,-281,-266,-250,-235,-221,-210,-200,-193,-188,-184,-182,-180,-179,-177,-175,-173,-171,-168,-167,-166,-166,-168,-171,-174,-179,-185,-190,-196,-201,-204,-205,-204,-200,-196,-192,-190,-190,-194,-201,-212,-224,-239,-253,-266,-279,-290,-300,-309,-317,-323,-328,-332,-333,-333,-330,-327,-323,-317,-312,-306,-301,-295,-290,-284,-278,-271,-263,-255,-245,-233,-220,-206,-192,-178,-165,-153,-142,-131,-120,-109,-97,-86,-74,-64,-53,-44,-36,-28,-22,-17,-14,-13,-12,-12,-13,-13,-12,-11,-9,-6,-3,0,2,3,3,2],"pt-2008":[0,-3,-5,-6,-7,-7,-8,-8,-9,-9,-10,-11,-12,-12,-12,-11,-9,-5,1,9,17,25,33,39,43,46,46,45,44,44,44,46,49,51,54,55,55,53,50,46,41,38,36,37,41,47,54,63,72,81,88,94,99,104,109,115,122,129,138,146,154,159,161,159,155,147,138,126,114,102,90,81,74,71,71,75,84,95,109,124,139,152,164,173,179,183,185,185,185,185,184,183,181,178,175,170,165,160,154,148,143,138,136,136,139,146,156,168,181,192,200,205,207,205,201,196,190,183,177,170,164,158,154,152,154,158,166,177,190,203,217,229,241,250,257,262,263,261,254,243,229,213,195,178,162,148,138,131,129,130,134,141,147,153,156,157,156,154,152,154,158,166,176,187,196,203,206,206,203,199,193,187,180,173,165,158,152,147,142,139,136,134,132,129,127,125,123,121,118,113,107,98,87,74,60,46,31,17,4,-7,-17,-24,-29,-32,-32,-29,-25,-20,-14,-9,-4,1,4,7,10,14,17,22,27,32,37,41,45,47,48,47,44,39,32,25,17,10,4],"my-1999":[0,-6,-11,-16,-19,-21,-22,-21,-20,-19,-17,-15,-12,-8,-3,2,7,10,11,8,1,-8,-20,-31,-42,-50,-57,-62,-67,-72,-78,-86,-95,-104,-113,-121,-130,-138,-147,-155,-163,-169,-173,-176,-176,-176,-173,-170,-166,-162,-157,-152,-147,-143,-139,-134,-129,-123,-115,-104,-92,-78,-63,-49,-36,-26,-20,-16,-16,-17,-19,-21,-23,-24,-25,-27,-28,-30,-31,-32,-31,-30,-27,-23,-19,-15,-11,-8,-7,-7,-9,-11,-14,-17,-19,-20,-19,-18,-15,-13,-10,-9,-7,-7,-7,-8,-11,-14,-17,-20,-22,-23,-23,-22,-21,-19,-18,-18,-17,-17,-18,-19,-21,-25,-29,-35,-41,-47,-52,-55,-55,-52,-46,-40,-33,-28,-25,-25,-25,-27,-29,-30,-30,-27,-23,-16,-7,4,16,29,40,50,58,64,70,75,80,86,91,94,96,94,88,80,69,57,46,35,27,20,16,12,10,6,1,-6,-14,-25,-35,-45,-53,-60,-64,-66,-67,-67,-66,-65,-63,-61,-59,-58,-57,-58,-60,-61,-63,-63,-64,-64,-64,-65,-66,-66,-64,-59,-50,-38,-24,-9,5,17,26,31,32,31,28,25,23,23,25,30,35,41,46,50,53,55,55,54,52,49,46,42,39,37,36,36,38,38,38,35,30,25,20,17,15,16,17,17,16,12,7,2,-3,-6,-6,-3,2,9,16,23,27,29,27,24,19,14,9,7,7,8,10,11,12,12,9,5],"tr-2005":[0,5,10,15,19,22,23,22,19,14,7,-2,-13,-26,-41,-55,-69,-83,-95,-105,-112,-118,-121,-121,-119,-115,-108,-99,-88,-76,-62,-47,-31,-16,0,16,31,46,61,75,89,102,115,128,140,152,163,172,179,184,185,182,177,169,159,148,139,131,126,123,121,120,119,117,114,110,104,97,89,81,72,62,52,41,30,19,8,-3,-14,-23,-32,-40,-47,-54,-60,-66,-73,-80,-87,-93,-100,-106,-111,-115,-116,-115,-111,-104,-95,-85,-73,-61,-49,-37,-26,-16,-6,3,11,19,28,36,45,54,63,71,78,83,87,90,92,93,94,94,96,97,98,99,100,101,101,100,98,96,92,88,82,74,66,57,46,35,23,9,-5,-20,-36,-52,-69,-85,-100,-115,-128,-141,-153,-164,-174,-183,-191,-198,-204,-209,-213,-215,-216,-215,-212,-208,-203,-196,-188,-179,-170,-162,-155,-150,-147,-147,-148,-151,-154,-158,-162,-165,-168,-170,-171,-172,-172,-172,-171,-170,-167,-163,-157,-150,-141,-131,-121,-111,-100,-89,-78,-68,-57,-47,-38,-29,-23,-18,-15,-14,-16,-20,-26,-33,-43,-54,-65,-77,-88,-97,-105,-111,-116,-120,-122,-124,-124,-124,-123,-120,-116,-110,-103,-96,-88,-81,-73,-66,-59,-51,-44,-36,-28,-21,-14,-8,-4,-1,0,0,-2,-5,-9,-13,-15,-17,-18,-17,-16,-14,-12,-10,-7,-4],"fr-1969":[0,1,3,5,8,10,13,15,16,17,17,17,16,14,11,9,6,5,5,7,10,13,17,21,24,26,27,27,27,26,26,25,25,25,25,25,24,23,22,22,22,23,26,29,33,38,43,48,53,59,66,72,79,86,93,99,103,106,106,104,99,93,86,79,71,64,57,51,46,41,36,31,26,22,19,17,17,18,21,25,30,37,45,54,63,72,81,89,96,103,109,115,121,127,132,137,141,145,148,150,151,152,153,152,151,150,147,144,140,135,129,124,119,114,111,109,108,107,107,106,104,100,96,90,83,76,69,63,56,51,46,42,39,38,37,38,39,40,41,42,43,44,45,45,45,43,41,37,32,27,21,16,11,6,2,-1,-4,-7,-10,-12,-15,-19,-23,-27,-31,-35,-39,-42,-46,-49,-52,-55,-57,-59,-61,-63,-65,-66,-67,-67,-67,-66,-64,-62,-61,-60,-59,-60,-62,-66,-70,-74,-79,-84,-88,-91,-95,-98,-101,-103,-106,-109,-112,-115,-118,-120,-122,-123,-124,-124,-123,-123,-122,-121,-121,-120,-120,-120,-120,-120,-120,-121,-122,-122,-123,-124,-124,-124,-123,-121,-119,-117,-114,-111,-108,-106,-104,-102,-100,-98,-96,-94,-92,-90,-88,-86,-84,-83,-82,-80,-79,-77,-75,-73,-69,-65,-60,-54,-49,-45,-41,-39,-38,-39,-41,-43,-45,-48,-49,-50,-50,-50,-48,-46,-43,-39,-35,-31,-26,-21,-17,-12,-8,-5,-2,-1,0,0,0,-1,-1],"fr-1960":[0,-4,-7,-11,-15,-19,-23,-27,-30,-34,-38,-42,-46,-52,-58,-65,-71,-78,-84,-90,-95,-99,-102,-104,-104,-103,-101,-98,-95,-92,-89,-86,-84,-81,-79,-76,-73,-69,-65,-61,-57,-52,-47,-42,-37,-32,-28,-23,-19,-14,-10,-5,0,5,10,14,18,23,27,31,35,40,45,50,56,62,68,74,81,87,92,98,103,107,112,117,123,129,136,143,149,154,156,156,153,149,143,136,129,122,116,110,105,100,95,90,86,81,77,73,68,63,57,51,45,38,32,26,21,16,11,7,3,-2,-7,-12,-17,-23,-29,-35,-40,-46,-51,-56,-61,-65,-67,-69,-69,-68,-65,-61,-56,-50,-45,-39,-33,-27,-22,-16,-10,-4,1,7,13,19,25,31,38,44,51,58,64,70,75,81,86,92,98,104,111,118,125,132,139,145,151,156,161,165,169,173,175,177,178,178,177,175,172,169,165,161,156,151,145,138,131,123,114,105,95,84,74,64,54,45,37,29,21,14,7,0,-6,-12,-16,-19,-21,-20,-18,-14,-9,-3,4,10,14,18,19,19,17,15,11,7,4],"it-1914":[0,5,11,18,26,33,40,45,49,51,50,46,39,29,16,2,-14,-30,-46,-59,-70,-77,-80,-78,-70,-58,-41,-21,1,23,44,63,79,92,103,112,119,126,133,141,149,159,169,179,190,201,213,224,236,248,259,269,277,282,286,286,284,280,273,266,257,247,237,227,217,207,198,190,184,180,178,179,181,186,192,199,206,213,218,222,223,222,218,213,205,197,188,180,171,163,156,148,139,129,118,105,90,73,56,37,18,0,-18,-34,-50,-63,-75,-86,-95,-103,-109,-114,-119,-122,-125,-127,-129,-130,-130,-129,-127,-124,-120,-114,-107,-99,-88,-77,-63,-48,-32,-14,4,23,42,61,78,93,106,116,124,129,132,134,135,135,136,136,136,137,138,138,138,137,136,135,134,132,131,131,132,133,136,139,142,146,149,153,156,158,160,160,160,159,158,155,152,148,143,137,130,121,113,103,93,84,75,67,61,55,51,48,45,43,41,39,38,36,34,33,33,33,34,35,37,38,39,38,37,36,34,33,33,34,37,41,46,52,57,60,61,60,55,48,38,26,13,-1,-15,-28,-40,-51,-60,-68,-73,-77,-78,-79,-77,-75,-72,-68,-64,-60,-56,-53,-49,-46,-43,-40,-36,-33,-30,-27,-24,-22,-19,-17,-14,-11,-8,-4],"pt-1972":[0,-3,-5,-6,-7,-7,-8,-9,-10,-11,-12,-12,-13,-15,-18,-24,-31,-40,-50,-59,-68,-76,-83,-88,-93,-97,-101,-105,-109,-114,-119,-124,-128,-130,-130,-128,-122,-116,-110,-105,-104,-107,-114,-123,-133,-142,-149,-153,-154,-152,-148,-142,-134,-125,-116,-107,-100,-93,-88,-84,-80,-78,-76,-75,-75,-76,-77,-79,-82,-84,-85,-85,-83,-80,-75,-68,-60,-52,-43,-35,-28,-22,-17,-15,-15,-16,-18,-21,-23,-25,-26,-25,-24,-22,-19,-16,-13,-11,-9,-9,-10,-11,-12,-13,-12,-10,-8,-4,-1,1,2,3,2,0,-3,-6,-11,-17,-24,-32,-42,-53,-66,-80,-95,-109,-123,-136,-147,-155,-159,-160,-159,-155,-149,-143,-135,-127,-117,-106,-93,-78,-62,-46,-30,-17,-7,1,5,7,8,9,10,11,14,19,24,31,38,45,52,59,64,68,71,72,70,66,61,54,47,42,37,35,34,34,36,39,41,43,46,48,51,54,57,60,62,62,60,56,49,41,33,25,19,15,13,12,14,15,17,18,18,17,15,12,8,4],"za-1961":[0,-2,-2,0,2,4,6,6,4,-2,-10,-22,-35,-49,-62,-74,-82,-88,-91,-91,-90,-89,-87,-86,-85,-83,-81,-78,-74,-69,-63,-56,-49,-42,-37,-32,-29,-27,-25,-22,-17,-11,-3,8,20,34,48,63,77,91,105,117,127,137,144,150,154,156,156,155,153,151,148,146,145,145,145,146,148,150,151,153,153,153,150,146,140,133,124,115,106,98,92,88,87,88,91,95,100,105,111,116,122,128,136,144,153,161,168,172,174,173,170,165,159,153,147,143,139,135,131,126,120,112,103,93,83,75,70,66,66,67,72,78,86,97,110,124,140,157,174,192,211,228,246,263,279,294,307,319,328,336,340,341,338,330,317,300,280,259,238,219,202,189,177,166,156,144,132,118,103,87,72,57,44,33,25,19,17,16,18,22,26,30,34,37,39,39,38,37,36,36,36,37,39,40,41,41,40,37,33,27,21,14,8,2,-2,-6,-8,-9,-10,-11,-12,-14,-17,-19,-21,-23,-24,-24,-24,-23,-21,-17,-13,-8,-2,4,9,12,14,14,13,10,6,3],"us-1956":[0,-3,-6,-10,-14,-18,-23,-28,-34,-39,-46,-53,-60,-67,-75,-83,-91,-100,-109,-118,-128,-137,-147,-156,-166,-175,-184,-192,-201,-209,-216,-224,-230,-235,-239,-241,-242,-240,-236,-229,-219,-207,-192,-176,-159,-142,-126,-110,-97,-84,-74,-65,-58,-53,-48,-45,-42,-40,-39,-38,-37,-36,-36,-35,-33,-31,-28,-25,-21,-17,-12,-7,-1,4,10,15,20,25,31,36,41,46,51,56,62,67,73,78,83,89,94,99,103,108,113,117,122,127,132,136,141,146,150,154,157,159,161,161,161,159,157,154,151,146,140,133,125,115,105,94,83,73,64,56,50,44,39,33,27,20,13,5,-4,-13,-23,-34,-45,-56,-68,-81,-93,-106,-118,-129,-141,-151,-162,-171,-181,-190,-200,-209,-218,-228,-237,-245,-252,-258,-262,-264,-264,-260,-254,-245,-234,-221,-206,-190,-174,-159,-144,-129,-116,-104,-92,-81,-72,-63,-54,-47,-40,-34,-28,-23,-19,-15,-12,-9,-7,-5,-4,-3,-3,-4,-5,-7,-9,-12,-16,-20,-25,-30,-36,-41,-45,-49,-51,-50,-47,-42,-34,-25,-15,-4,6,15,22,27,30,32,32,32,31,29,28,28,28,29,31,33,36,39,41,43,45,47,48,49,50,51,52,52,53,53,54,54,54,54,54,53,52,51,49,48,46,44,41,39,37,34,32,29,27,24,21,19,16,13,11,8,5,3],"au-1953":[0,-1,-3,-5,-6,-8,-10,-12,-13,-15,-16,-18,-19,-20,-21,-21,-22,-22,-22,-22,-22,-21,-21,-20,-19,-18,-17,-16,-15,-13,-11,-10,-8,-6,-4,-2,0,2,3,5,6,8,9,9,9,9,9,8,7,5,3,1,-1,-3,-5,-7,-9,-11,-12,-13,-13,-13,-12,-11,-9,-6,-4,-1,3,6,10,13,17,20,23,26,28,30,31,32,33,33,33,32,31,30,29,27,25,23,21,19,17,15,13,10,7,5,2,0,-3,-6,-8,-11,-13,-15,-16,-17,-18,-19,-19,-18,-18,-16,-15,-13,-11,-9,-7,-5,-4,-2,0,1,1,2,2,2,2,2,1,0,0,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,2,4,5,7,10,12,15,18,21,23,26,28,30,32,34,35,36,36,37,37,36,35,35,33,32,31,30,28,27,25,24,22,20,19,17,15,14,12,10,9,7,6,4,3,3,2,2,2,3,3,4,5,6,7,7,8,8,8,8,8,7,6,5,4,2,1,0,-2,-4,-5,-7,-8,-9,-11,-12,-13,-14,-15,-16,-16,-17,-17,-18,-18,-17,-17,-17,-16,-15,-14,-12,-11,-9,-8,-6,-4,-2,-1,0,2,2,3,3,4,3,3,2,1],"cn-2004":[0,-1,-1,-2,-2,-2,-2,-3,-3,-3,-3,-4,-4,-5,-5,-6,-7,-8,-8,-9,-10,-10,-11,-11,-11,-11,-10,-10,-9,-8,-7,-6,-5,-4,-3,-1,0,1,2,3,4,4,5,6,7,8,8,9,9,10,10,10,11,11,11,11,11,10,10,10,9,9,8,7,6,5,4,4,3,2,1,0,0,-1,-1,-1,-2,-2,-2,-1,-1,-1,0,1,1,2,3,4,6,7,8,9,10,10,11,12,12,12,12,12,12,12,11,11,11,10,10,9,9,9,8,8,8,7,7,6,6,6,5,5,5,4,4,4,4,3,3,3,2,2,1,1,0,0,-1,-1,-2,-2,-2,-2,-2,-2,-1,0,0,1,2,2,3,4,4,5,5,6,6,6,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,7,7,7,7,7,7,8,8,9,9,10,11,12,13,14,14,15,16,16,16,16,16,16,16,15,15,14,14,13,13,13,12,12,12,12,12,12,12,12,12,12,11,11,11,10,10,10,9,9,8,8,8,8,8,9,9,9,10,10,11,11,11,12,12,13,13,14,14,15,15,16,16,17,18,18,19,19,20,20,20,20,19,19,18,17,17,15,14,13,12,11,10,9,7,6,5,4,3,2,1,1],"sa-2021":[0,0,0,0,-1,-2,-2,-3,-4,-5,-6,-7,-8,-9,-10,-11,-11,-12,-12,-12,-12,-12,-12,-11,-11,-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,-1,0,0,0,0,0,-1,-1,-2,-3,-4,-4,-5,-6,-7,-8,-9,-10,-11,-12,-13,-14,-15,-16,-16,-17,-18,-19,-20,-21,-21,-22,-23,-24,-25,-26,-27,-28,-29,-31,-32,-34,-35,-37,-39,-40,-42,-43,-44,-45,-45,-45,-44,-43,-41,-38,-35,-32,-28,-24,-20,-16,-12,-9,-5,-2,1,4,6,8,10,12,13,14,15,15,16,16,16,16,16,15,15,14,13,12,11,10,9,8,7,5,4,3,2,2,1,1,0,0,0,0,0,0,1,1,0,0,0,-1,-1,-2,-3,-4,-5,-7,-8,-9,-10,-11,-12,-13,-14,-14,-15,-15,-15,-15,-15,-14,-13,-12,-11,-9,-8,-6,-4,-2,0,1,2,3,4,4,4,4,3,2,0,-1,-3,-4,-6,-8,-9,-10,-11,-12,-13,-14,-14,-14,-14,-14,-15,-15,-15,-15,-15,-16,-16,-17,-17,-18,-19,-19,-20,-20,-20,-20,-19,-18,-17,-16,-14,-13,-11,-8,-6,-4,-3,-1,1,2,3,4,5,6,6,6,6,6,6,6,6,6,5,5,4,4,3,3,2,1,1,0,0,0,0,0,0,1,1,2,3,4,5,5,6,7,8,8,9,9,10,10,11,11,11,12,12,12,13,13,13,13,14,14,13,13,13,12,12,11,10,9,8,7,6,5,4,3,2,1,0,-1,-1,-1,-1,-1,-1,-1,-1,0,0],"us-2022":[0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-3,-3,-3,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0],"ca-1978":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-1,-1,-1,-1,-1,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,1,1,2,2,3,4,5,6,7,9,10,11,13,14,15,16,16,16,16,16,15,15,14,12,11,10,9,8,8,7,7,6,6,7,7,7,7,8,8,8,8,8,8,7,7,6,6,5,4,4,3,2,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"az-2016":[0,-1,-1,-2,-2,-3,-3,-4,-4,-4,-4,-4,-4,-4,-3,-2,-1,0,2,4,6,8,11,13,16,19,22,25,28,31,35,38,42,46,50,54,58,63,67,71,74,78,81,84,86,87,89,89,89,89,88,87,85,83,81,79,76,73,70,68,65,62,60,57,55,53,51,49,47,46,45,44,44,44,44,44,44,45,46,48,49,51,52,54,56,58,59,61,62,64,65,66,67,68,69,69,70,70,70,70,69,69,68,66,64,62,60,57,55,52,49,46,43,41,39,37,36,36,36,37,39,41,44,47,51,55,60,64,69,74,79,83,88,93,97,102,107,113,118,124,131,139,147,155,164,174,184,194,204,215,225,235,244,253,261,268,275,281,286,291,295,298,300,301,302,302,302,300,298,295,291,286,280,273,265,256,247,236,224,211,198,185,171,157,144,130,117,105,93,83,73,64,57,50,44,39,35,31,28,26,24,22,21,20,19,19,18,18,18,18,18,18,18,18,19,19,19,20,20,20,20,20,21,21,21,21,21,22,22,23,24,25,26,28,30,32,34,36,38,40,42,44,45,46,47,47,47,47,46,46,45,44,44,44,44,44,45,46,47,48,50,52,54,56,57,59,60,61,61,62,62,61,61,60,59,58,56,54,52,50,48,45,43,40,36,33,30,26,23,20,17,14,11,9,7,5,4,3,2,1],"sg-2008":[0,-1,-3,-5,-7,-9,-11,-13,-16,-18,-21,-23,-25,-27,-29,-30,-31,-32,-32,-31,-30,-29,-27,-24,-20,-16,-10,-4,2,10,18,26,35,44,52,60,68,74,80,84,87,89,89,87,84,81,76,70,63,57,50,43,36,30,24,19,15,11,9,6,5,4,3,3,2,2,2,1,1,0,-1,-2,-4,-6,-7,-9,-11,-13,-14,-16,-17,-18,-19,-19,-20,-20,-20,-21,-21,-21,-22,-23,-24,-25,-27,-29,-31,-34,-36,-39,-42,-45,-47,-48,-49,-50,-49,-48,-45,-42,-37,-32,-26,-19,-13,-5,2,9,16,23,29,35,41,45,49,53,56,58,60,62,64,65,67,68,70,72,74,76,78,81,84,87,90,93,97,100,102,105,108,110,112,113,114,115,115,115,114,113,111,109,106,104,100,97,94,90,87,84,82,80,79,78,78,78,79,81,83,85,88,90,93,96,99,101,103,105,106,107,108,108,107,106,105,103,101,99,96,94,92,90,88,87,87,87,87,88,89,91,93,95,97,99,101,102,104,105,105,105,105,104,103,101,98,95,91,87,82,76,70,64,57,51,44,38,32,27,22,18,14,11,9,7,6,4,3,2,1],"mx-1962":[0,-1,-2,-3,-3,-4,-4,-4,-4,-3,-3,-3,-3,-3,-3,-3,-4,-4,-5,-6,-8,-10,-12,-14,-16,-19,-22,-24,-27,-29,-32,-34,-35,-36,-37,-37,-37,-36,-35,-34,-32,-31,-29,-28,-27,-26,-26,-26,-26,-28,-29,-31,-33,-35,-38,-40,-41,-43,-44,-44,-44,-44,-43,-42,-40,-39,-37,-35,-33,-32,-30,-29,-27,-26,-26,-25,-25,-25,-25,-26,-26,-27,-28,-29,-30,-31,-32,-33,-34,-34,-35,-35,-36,-36,-36,-36,-35,-35,-34,-33,-32,-32,-30,-29,-28,-27,-26,-25,-24,-24,-23,-24,-24,-25,-27,-30,-33,-37,-41,-46,-51,-56,-61,-66,-70,-74,-77,-80,-81,-82,-81,-79,-77,-74,-70,-66,-61,-57,-52,-47,-43,-39,-35,-32,-29,-27,-25,-23,-22,-21,-21,-20,-20,-20,-21,-21,-22,-22,-23,-24,-24,-25,-25,-26,-26,-26,-26,-26,-25,-25,-24,-24,-23,-23,-23,-22,-23,-23,-24,-25,-26,-27,-29,-30,-32,-33,-34,-34,-35,-34,-33,-32,-29,-27,-23,-20,-16,-12,-8,-4,0,3,5,7,9,10,10,10,9,8,7,6,4,3,1],"us-2023":[0,-2,-4,-5,-7,-8,-8,-9,-9,-9,-8,-8,-7,-6,-5,-4,-3,-2,0,1,2,3,3,4,5,5,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,8,8,8,8,7,7,6,5,5,4,3,2,0,-1,-2,-4,-5,-7,-8,-10,-12,-13,-15,-16,-17,-19,-20,-21,-22,-23,-24,-24,-25,-26,-26,-26,-27,-27,-27,-27,-27,-27,-26,-26,-25,-24,-23,-22,-21,-20,-18,-17,-15,-14,-12,-10,-8,-7,-5,-3,-2,-1,1,2,2,3,3,4,4,3,3,2,2,1,0,0,-1,-1,-2,-2,-3,-3,-3,-2,-2,-2,-1,0,1,2,3,4,6,7,9,11,13,15,17,19,22,24,27,29,32,35,38,40,43,46,48,51,53,56,58,60,62,64,66,68,70,71,73,74,75,76,77,78,79,80,81,82,82,83,84,84,85,86,86,87,88,88,89,90,90,91,92,92,93,94,94,95,95,96,96,97,97,98,98,98,99,99,99,100,100,101,101,102,103,103,104,105,106,107,107,108,109,110,111,112,113,114,115,115,116,117,117,118,118,119,119,119,119,118,118,117,116,115,114,113,112,111,109,108,107,105,104,102,101,99,98,96,94,93,91,89,87,85,83,80,78,76,73,71,68,65,63,60,58,55,52,49,47,44,41,38,35,32,29,25,22,19,16,13,10,7,5,2],"qa-2004":[0,-1,-2,-3,-4,-4,-5,-5,-6,-6,-6,-6,-5,-5,-5,-4,-3,-3,-2,-1,0,0,1,2,2,3,3,3,3,3,3,3,2,2,1,0,-1,-2,-3,-4,-5,-6,-6,-7,-8,-9,-9,-10,-10,-11,-11,-12,-12,-13,-13,-14,-15,-16,-17,-19,-20,-21,-23,-24,-25,-26,-28,-28,-29,-30,-30,-30,-30,-30,-29,-28,-27,-26,-24,-22,-20,-18,-16,-14,-12,-10,-7,-5,-3,-1,1,3,4,5,6,7,7,8,8,7,7,6,6,5,4,3,2,1,0,-1,-2,-2,-3,-4,-4,-5,-5,-5,-5,-4,-4,-3,-2,-1,0,1,1,2,2,2,1,1,0,-1,-2,-3,-4,-5,-5,-5,-5,-4,-3,-2,0,1,3,4,6,7,8,9,10,10,11,11,11,11,10,10,10,10,9,9,9,8,7,7,6,5,4,2,1,0,-2,-3,-4,-6,-7,-8,-9,-10,-10,-10,-9,-9,-7,-6,-4,-1,1,4,7,10,13,16,18,20,22,24,25,25,26,26,25,25,24,24,23,22,21,21,20,20,20,19,19,19,19,19,19,19,18,18,17,17,16,15,14,13,13,12,11,11,10,10,10,10,11,11,11,12,12,13,13,13,13,14,14,13,13,13,13,12,12,11,11,10,10,9,9,8,8,7,6,6,5,4,3,2,1],"ae-2009":[0,0,-1,-1,0,0,1,2,3,5,6,7,7,8,8,7,7,6,4,3,1,0,-2,-3,-4,-5,-5,-5,-5,-5,-4,-3,-1,0,1,3,4,5,6,6,6,6,6,6,5,5,4,3,2,1,0,-1,-2,-3,-3,-4,-4,-4,-4,-4,-4,-3,-3,-3,-2,-2,-1,-1,-1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,2,3,3,4,4,5,5,5,6,5,5,4,4,3,2,1,0,-1,-2,-3,-4,-4,-4,-4,-4,-4,-4,-3,-2,-1,0,1,1,2,3,4,4,5,5,6,6,7,8,8,9,10,12,13,14,16,17,19,21,22,24,25,26,27,28,28,28,28,28,27,27,26,25,24,22,21,19,18,16,15,13,11,9,8,6,4,1,-1,-3,-5,-7,-10,-12,-14,-16,-17,-19,-20,-21,-21,-22,-22,-22,-21,-20,-20,-18,-17,-16,-15,-13,-12,-11,-9,-8,-7,-6,-4,-3,-2,-1,0,2,3,4,5,6,7,8,9,10,10,11,11,12,12,12,12,12,12,12,11,11,10,9,9,8,7,6,5,4,3,2,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,1,2,3,4,4,5,5,5,5,4,4,3,2,1,1],"ar-1952":[0,-3,-6,-9,-12,-15,-18,-20,-23,-25,-27,-29,-31,-33,-35,-36,-38,-39,-41,-42,-43,-43,-44,-44,-44,-44,-44,-43,-42,-41,-40,-39,-38,-37,-36,-35,-33,-32,-30,-29,-27,-25,-22,-20,-17,-14,-11,-8,-5,-2,0,2,4,4,4,4,2,0,-3,-6,-10,-14,-19,-23,-28,-32,-36,-40,-44,-47,-49,-51,-52,-53,-54,-54,-53,-53,-52,-50,-48,-46,-44,-42,-40,-38,-36,-33,-32,-30,-28,-27,-26,-25,-25,-25,-25,-25,-25,-26,-26,-26,-26,-25,-24,-23,-21,-19,-16,-13,-9,-6,-2,2,6,10,14,17,20,23,25,28,29,31,32,33,34,35,35,36,37,37,38,39,41,42,44,46,48,50,52,55,57,60,62,64,66,67,68,69,69,69,68,67,65,63,60,58,54,51,47,43,38,33,28,22,16,10,3,-5,-13,-21,-30,-39,-49,-58,-68,-77,-86,-94,-102,-109,-115,-119,-122,-124,-125,-123,-121,-116,-111,-103,-95,-86,-76,-66,-55,-45,-34,-25,-16,-8,-1,4,9,12,14,15,15,15,13,11,9,6,3],"us-1909":[0,1,1,2,2,3,3,4,5,5,6,6,7,8,8,9,9,10,11,11,12,12,13,13,14,14,15,15,15,15,15,16,16,16,16,15,15,15,15,15,15,15,14,14,14,14,14,13,13,13,13,13,13,13,12,12,12,12,12,12,12,12,12,12,11,11,11,11,11,11,11,11,11,10,10,10,10,10,10,10,10,9,9,9,9,9,8,8,8,8,8,7,7,7,7,6,6,6,6,5,5,5,5,4,4,4,3,3,3,2,2,2,1,1,0,0,0,-1,-1,-1,-2,-2,-3,-3,-4,-4,-4,-5,-5,-6,-6,-7,-7,-8,-8,-9,-9,-10,-10,-11,-11,-12,-12,-13,-13,-13,-14,-14,-14,-14,-14,-14,-13,-13,-13,-13,-12,-12,-12,-11,-11,-10,-10,-9,-9,-8,-8,-7,-6,-5,-5,-4,-3,-2,-1,-1,0,0,1,1,2,2,2,1,1,1,1,0,0,-1,-1,-2,-2,-2,-2,-3,-3,-2,-2,-2,-2,-1,-1,-1],"br-1977":[0,1,1,2,2,2,2,3,3,3,3,3,2,2,2,2,2,1,1,1,0,0,-1,-1,-2,-2,-3,-3,-3,-3,-3,-3,-2,-2,-1,0,1,2,3,4,4,5,5,5,5,5,5,4,3,2,1,0,-1,-2,-3,-4,-4,-4,-4,-4,-4,-3,-2,-2,-1,0,1,2,3,3,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,4,5,6,7,8,9,11,13,15,17,20,23,26,29,32,35,38,40,43,45,46,48,49,49,50,50,49,49,48,48,47,46,45,43,42,41,40,38,37,36,35,34,32,31,30,30,29,28,27,26,25,24,23,21,20,18,16,14,12,10,7,5,3,1,-1,-2,-4,-5,-6,-6,-6,-6,-6,-6,-5,-4,-4,-3,-2,-1,0,1,2,2,3,3,3,3,3,3,3,2,2,1,0,-1,-1,-2,-3,-4,-4,-5,-5,-6,-6,-6,-6,-6,-5,-5,-4,-4,-4,-3,-3,-3,-3,-3,-3,-3,-3,-3,-4,-4,-5,-5,-5,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-5,-5,-5,-5,-5,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-4,-4,-3,-3,-2,-1,-1],"ru-2014":[0,-1,-3,-4,-6,-8,-9,-11,-13,-15,-16,-18,-19,-21,-22,-23,-24,-24,-25,-25,-25,-26,-26,-26,-26,-26,-26,-27,-27,-28,-28,-29,-29,-30,-31,-31,-32,-32,-33,-33,-33,-33,-33,-32,-32,-32,-31,-31,-30,-29,-29,-29,-28,-28,-28,-28,-28,-28,-27,-27,-27,-27,-26,-26,-25,-25,-24,-23,-23,-22,-22,-21,-20,-20,-19,-19,-18,-17,-17,-16,-15,-14,-13,-12,-11,-10,-9,-8,-8,-7,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-7,-7,-7,-8,-8,-8,-9,-9,-9,-10,-10,-10,-10,-11,-11,-11,-12,-12,-12,-12,-12,-12,-12,-12,-11,-11,-11,-10,-9,-9,-8,-7,-7,-6,-6,-5,-5,-5,-5,-5,-5,-6,-6,-6,-7,-7,-8,-8,-9,-9,-9,-10,-10,-10,-10,-10,-9,-9,-9,-9,-8,-8,-8,-8,-7,-7,-7,-7,-7,-8,-8,-8,-9,-9,-10,-10,-11,-12,-12,-13,-14,-15,-16,-16,-17,-18,-18,-19,-19,-19,-19,-19,-19,-19,-19,-19,-18,-18,-17,-17,-16,-15,-15,-14,-14,-13,-13,-12,-12,-12,-13,-13,-14,-14,-15,-16,-18,-19,-21,-22,-24,-26,-27,-29,-30,-32,-33,-34,-36,-36,-37,-38,-38,-38,-38,-38,-38,-37,-37,-36,-35,-34,-33,-32,-30,-29,-28,-26,-25,-24,-22,-21,-20,-18,-17,-15,-14,-12,-11,-9,-7,-6,-4,-2,0,2,4,6,7,9,10,11,12,13,13,13,13,13,13,12,11,10,9,8,7,6,5,4,3,1]};var Vm=new Int8Array([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-2,-2,-2,-2,-2,-2,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-4,-4,-4,-4,-4,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-6,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-7,-8,-8,-7,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-8,-7,-7,-8,-7,-7,-7,-7,-7,-7,-7,-7,-7,-6,-6,-6,-6,-6,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-3,-3,-3,-3,-3,-2,-2,-2,-2,-2,-1,-1,-1,-1,-1,0,0,0,0,1,1,1,1,2,2,2,2,2,3,3,3,3,3,4,4,4,4,4,4,4,4,5,5,5,5,5,5,6,6,6,6,6,6,6,6,6,6,6,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,8,8,8,8,8,8,8,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,12,12,12,12,12,12,12,12,12,12,12,11,11,11,11,11,11,11,11,11,10,10,10,10,10,10,9,9,9,9,9,9,8,8,8,8,8,7,7,7,6,6,6,5,5,5,4,4,4,4,3,3,3,3,2,2,1,1,1,1,0,0,0,0,-1,-1,-1,-1,-2,-2,-2,-3,-3,-3,-3,-3,-3,-3,-4,-4,-4,-4,-4,-4,-4,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-5,-4,-4,-4,-4,-4,-4,-4,-4,-3,-3,-3,-3,-2,-2,-2,-2,-1,-1,-1,-1,0,0,0,0,1,1,1,2,2,2,3,3,3,3,4,4,4,5,5,5,6,6,6,6,7,7,7,8,8,8,8,9,9,9,10,10,10,11,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,17,16,16,16,16,16,16,16,16,16,16,16,16,16,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,13,13,13,13,13,14,14,14,14,15,15,15,15,15,15,16,16,16,16,17,17,17,17,18,18,18,18,18,19,19,19,19,19,20,20,20,20,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,21,21,21,21,21,21,21,21,21,21,20,20,20,20,20,19,19,19,19,19,18,18,18,18,17,17,17,17,17,16,16,16,16,15,15,15,14,14,14,14,14,13,13,13,12,12,12,12,11,11,11,11,10,10,10,10,9,9,9,9,8,8,8,8,8,7,7,7,7,7,6,6,6,6,6,6,5,5,5,5,5,5,5,4,4,4,4,4,4,4,4,4,3,3,3,3,3,3,3,3,3,3,3,3,2,3,2,2,2,2,2,2,2,2,2,2,2,2,1,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]);function W0(i){return Float32Array.from(i,(t,e)=>{let n=0;for(let s=-4;s<=4;s++)n+=i[(e+s+i.length)%i.length];return n/9})}var Kr=W0(W0(Vm));function X0(i){let t=(i-Math.floor(i))*Kr.length,e=Math.floor(t),n=t-e;return Kr[e]*(1-n)+Kr[(e+1)%Kr.length]*n-Kr[0]}var ur=[{name:"Madrid",id:"es-2026",points:[[0,0],[-191.08,.16],[-203.33,4.94],[-212.46,46.77],[-219.17,52.52],[-250.07,52.78],[-285.83,52.09],[-316.05,44.99],[-351.2,22.51],[-373.64,-7.83],[-476.17,-260.5],[-532.28,-393.47],[-547.16,-444.84],[-555.62,-479.54],[-558.9,-500.3],[-564.3,-563.39],[-560.28,-629.37],[-549.33,-677.69],[-533.44,-729.01],[-506.43,-775.2],[-482.81,-802.49],[-473.62,-811.54],[-472.14,-820.01],[-481.47,-828],[-488.54,-837.96],[-485.45,-848.2],[-476.35,-857.27],[-469.93,-868.73],[-468.11,-893.48],[-473.16,-940.29],[-478.82,-972.69],[-490.39,-1000.45],[-500.61,-1021.07],[-504.18,-1043.69],[-509.69,-1123.92],[-515.09,-1154.35],[-525.48,-1170.57],[-524.35,-1180.47],[-511.87,-1187.13],[-489.72,-1198.57],[-476.32,-1213.92],[-473.34,-1230.97],[-476.43,-1252.83],[-497.24,-1314.31],[-496.96,-1330.25],[-479.58,-1436.53],[-469.31,-1477.49],[-454.02,-1492.73],[-423.56,-1508.73],[-389.35,-1527.92],[-373.63,-1549.1],[-369.39,-1577.28],[-370.07,-1594.63],[-391.28,-1689.41],[-389.86,-1719.32],[-382.19,-1748.83],[-364.66,-1773.43],[-341.08,-1793.12],[-309.16,-1802.63],[-276.52,-1801.91],[-242.6,-1794.16],[-212.03,-1771.24],[-184.67,-1736.86],[-170.88,-1700.54],[-172.06,-1661.17],[-180.57,-1626.82],[-200.38,-1592.64],[-226.73,-1561.07],[-240.12,-1545.83],[-362.9,-1437.9],[-426.43,-1369.74],[-433.05,-1357.06],[-432.65,-1337.6],[-414.78,-1313.72],[-351.52,-1250.84],[-326.64,-1220.07],[-317.54,-1196.47],[-315.24,-1173.51],[-334.29,-1064.57],[-334.42,-1042.59],[-327.12,-1015.57],[-314.53,-986.72],[-299.77,-963.38],[-277.36,-943.7],[-249.69,-928.89],[-114.64,-905.27],[-89.68,-911.57],[-63.51,-920.83],[-51.31,-921.87],[-42.52,-910.81],[-15.45,-849.6],[16.33,-761.37],[21.95,-739.64],[30.63,-720.54],[49.67,-703.38],[69.76,-696.12],[151,-692.58],[188.8,-685.29],[224.98,-665.24],[246.22,-635.45],[254.41,-610.09],[255.44,-356.9],[254.45,-326],[257.42,-310.4],[272.95,-305.76],[299.19,-318.86],[313.83,-320.04],[409.97,-315.14],[416.93,-304.51],[424.53,-239.68],[429.95,-155.49],[429.48,-45],[426.42,-16.62],[408.05,-1.57],[383.27,-.24]]},{name:"M\xF3naco",id:"mc-1929",points:[[0,0],[-10.06,-1.34],[-18.05,-6.1],[-28.21,-15.21],[-34.95,-22.96],[-50.72,-45.54],[-138.43,-162.54],[-144.79,-170.77],[-144.67,-180.07],[-138.55,-189.6],[-130.4,-195.06],[-119.44,-197.49],[-108.56,-195.39],[-99.75,-193],[-92.35,-191.7],[-82.52,-193.46],[-74.51,-196.52],[-58.59,-201.92],[-45.06,-204.75],[-37.28,-205.11],[-32.17,-207.02],[-29.28,-211.62],[-29.24,-217.92],[-32.42,-223.59],[-38.43,-226.83],[-44.72,-225.61],[-52.26,-219.88],[-86.28,-206.46],[-93.82,-205.36],[-100.24,-207.2],[-104.64,-210.37],[-108.53,-214.07],[-110.69,-225.83],[-110.01,-242.79],[-110.63,-252.32],[-111.5,-262.17],[-112.1,-275.65],[-109.07,-289.22],[-103.44,-295.18],[-91.78,-294.54],[-28.98,-272.97],[33.44,-243.52],[71.96,-220.83],[98.19,-200.58],[126.25,-170.94],[148.2,-139.93],[173.75,-96.91],[188.17,-41.99],[193.4,-10.29],[202.24,50.44],[203.84,89.97],[200.42,146.59],[195.52,182.23],[193.5,201.32],[197.8,205.97],[202.32,207.58],[207.32,210.27],[211.85,214.15],[212.22,222.6],[210.78,233.95],[200.36,243.86],[197.97,250.29],[181.81,349.29],[174.41,398.65],[168.15,444.24],[166.35,456.82],[165.32,465.27],[169.55,472.85],[184.72,487.34],[199.78,500.28],[215.31,511.68],[226.86,518.1],[247.54,527.43],[284.36,538.75],[293.65,541.12],[300.75,540.31],[308.45,536.73],[320.79,527.4],[330.56,521.58],[339.5,520.48],[351.32,522.52],[433.88,532.52],[448.68,533.18],[453.37,533.42],[459.14,535.49],[462.79,540.37],[465.83,549.62],[467.26,558.38],[472.06,561.76],[483.69,563.66],[511.8,562.59],[533.38,560.41],[550.96,556.86],[574.96,548.92],[597.8,536.77],[609.01,526.17],[620.04,513.83],[625.4,507.61],[630.54,505.2],[644.27,504.78],[650.27,508.78],[652.16,516.42],[651.08,547.48],[648.81,564.3],[645.85,574.94],[641.63,583.94],[635.37,588.54],[630.54,591.05],[621.75,588.57],[614.3,587.85],[604.83,588.03],[580.02,598.25],[557.36,604.4],[540.29,609.36],[510.26,611.03],[428.36,610.06],[402.26,608.69],[375,605.04],[335.41,599.04],[284.77,588.44],[252.57,578.77],[228.36,569.97],[203.58,559.58],[187.22,549.44],[172.85,539.23],[163.83,533.66],[155.59,529.75],[142.29,526.43],[134.11,524.22],[130.1,520.16],[128.92,512.48],[129.9,494.93],[133.64,480.15],[137.2,459.42],[142.06,430.5],[145.11,404.49],[145.55,336.12],[146.51,298.11],[150.96,264.35],[155.78,241.74],[154.77,222.66],[146.17,165.8],[143.78,141.26],[146.22,107.24],[150.49,79.49],[153.86,52.81],[153.14,37.02],[147.48,16.39],[136.33,-3.37],[125.66,-15.84],[112.94,-23.79],[98.25,-27.53],[83.86,-29.16],[67.21,-28.27],[50.76,-25.39],[38.63,-16.75],[25.25,-8.99],[19.09,-5.12],[12.73,-1.73]]},{name:"Monza",id:"it-1922",points:[[0,0],[-430.4,7.82],[-610.97,9.83],[-618.45,8.8],[-623.19,4.12],[-624.84,-2.13],[-624.66,-10.07],[-624.87,-17.49],[-626.13,-24.25],[-630.26,-28.53],[-635.83,-31.63],[-640.58,-32.08],[-645.77,-31.54],[-740.67,4.3],[-766.84,10.69],[-790.7,14.57],[-817,15.41],[-945.2,18.97],[-966.38,17.4],[-986.21,14.83],[-1007.72,10.09],[-1031.12,3.27],[-1054.11,-5.01],[-1080.28,-18.05],[-1102.18,-32],[-1127.43,-51.24],[-1150.21,-72.55],[-1171.61,-96.74],[-1190.65,-123.05],[-1209.64,-153.05],[-1223.87,-183.62],[-1237.33,-217.48],[-1248.27,-256.23],[-1256.1,-296.24],[-1285.89,-452.21],[-1317.35,-643.73],[-1319.53,-655.1],[-1323.36,-660.73],[-1329.08,-665.23],[-1352.19,-669.27],[-1358.67,-671.42],[-1363.35,-675.55],[-1366.7,-683.12],[-1374.17,-708.75],[-1383.31,-736.56],[-1400.54,-775.6],[-1479.72,-949.64],[-1484.98,-964.84],[-1486.5,-979.57],[-1485.32,-994.03],[-1482.27,-1004.53],[-1477.52,-1014.82],[-1472.16,-1024.62],[-1460.85,-1037.39],[-1451.67,-1044.84],[-1440.09,-1050.66],[-1426.84,-1054.38],[-1342.13,-1070.99],[-1197.65,-1100.84],[-1184.55,-1101.72],[-1175.9,-1100.27],[-1168.22,-1097.38],[-1162.41,-1091.95],[-1153.97,-1081.7],[-1078.16,-970.38],[-1014.58,-880.04],[-975.55,-823.75],[-955.85,-796.57],[-929.58,-766.38],[-909.35,-744.81],[-889.57,-726.49],[-789.02,-631.13],[-714.08,-563.83],[-560.22,-421.1],[-467.48,-335.2],[-453.1,-323.68],[-444.28,-319.5],[-435.89,-319.43],[-425.93,-320.46],[-404.37,-325.98],[-392.52,-328.15],[-375.26,-329.94],[-365.71,-329.52],[-353.38,-327.03],[-338.77,-322.98],[-323.66,-315.3],[-307.77,-304.41],[-294.36,-291.46],[-284.32,-280.9],[-276.85,-275.65],[-267.08,-272.03],[-249.39,-269.63],[-169.64,-268.18],[-84.64,-266.79],[676.26,-266.76],[703.7,-266.31],[716.64,-264.44],[730.25,-259.34],[741.66,-251.67],[752.11,-242.57],[762.87,-229.34],[770.23,-214.36],[775.3,-196.78],[775.76,-181.47],[774.14,-166.97],[769.54,-149.8],[763.9,-133],[756.84,-120.2],[747.37,-104.81],[731.77,-86.97],[717.32,-74.35],[701.61,-63.01],[682.67,-52.67],[661.57,-42.65],[639.73,-34.35],[620.78,-29.57],[591.9,-23.37],[562.75,-19.88],[535.14,-16.55],[480.54,-9.48],[432.63,-3.58],[380.43,.88],[311.56,1.98],[93.32,1.85]]},{name:"Spa-Francorchamps",id:"be-1925",points:[[0,0],[-228.91,.01],[-237.25,-3.38],[-241.6,-11.69],[-239.56,-22.65],[-230.92,-31.22],[-195.94,-54.37],[-112.91,-111.61],[-67.86,-136.19],[-16.02,-158.94],[33.86,-177.39],[80.5,-187.95],[346.52,-235.87],[362.66,-240.72],[384.4,-252.43],[424.02,-272.92],[446.3,-279.08],[472.34,-280.14],[494.17,-277.87],[516.63,-271.8],[555.21,-255.5],[569.42,-250.72],[583.73,-248.34],[604.01,-247.86],[765.75,-254.16],[868.55,-258.26],[904.32,-255.22],[930.11,-251.58],[969.51,-242.11],[1211.03,-182.77],[1578.27,-93.56],[1666.11,-71.33],[1679.03,-65.4],[1691.38,-55.36],[1698.14,-41.82],[1701.24,-25.94],[1700.75,-8.27],[1703.88,4.18],[1709.82,14.88],[1721.04,27.13],[1735.1,34.2],[1827.17,62.72],[1841.08,71.18],[1852.18,81.4],[1860.63,99.36],[1863.49,116.57],[1887.78,406.97],[1885.76,423.27],[1878.61,436.63],[1866.59,448.18],[1851.87,454.82],[1835.48,456.08],[1821.71,452.54],[1808.52,445.96],[1798.93,435.13],[1790.82,420.81],[1788.3,405.27],[1784.35,282.19],[1779.95,266.55],[1773.01,255.36],[1762.49,246.38],[1747.25,239.12],[1615.36,213.51],[1563.62,199.35],[1409.31,146.3],[1322.01,113.72],[1306.71,108.8],[1288.33,107.04],[1271.42,108.98],[1251.12,114.8],[1233.17,123.94],[1217.59,136.32],[1205.23,151.61],[1170.36,203.92],[1160.77,226.04],[1155.29,248.15],[1152.44,272.17],[1153.96,293.94],[1160.31,321.85],[1170.45,343.15],[1187.3,369.78],[1286.37,495],[1374.36,606.59],[1386.5,626.66],[1392.09,645.36],[1391.98,666.61],[1387.3,685.32],[1379.22,700.53],[1367.44,713.69],[1354.22,723.08],[1328.33,736.43],[1314.47,746.93],[1302.15,762.16],[1294.36,779.99],[1290.49,798.18],[1292.14,816.59],[1297.77,830.97],[1306.02,849.3],[1389.84,1009.4],[1392.77,1022.22],[1392.41,1035.62],[1388.01,1049.57],[1379.18,1062.96],[1366.77,1071.83],[1292.62,1105.06],[1248.82,1124.54],[1233.09,1126.67],[1214.82,1127.84],[1199.12,1125.64],[1181.95,1120.64],[1166.06,1112.51],[1148.85,1099.28],[1136.25,1084.28],[1120.14,1064.88],[1095.61,1035.73],[1071.8,995.94],[1053.62,956.83],[1035.6,902.89],[1013.63,817.51],[1007.02,771.02],[1006.76,734.48],[1014.19,551.44],[1013.13,523.7],[1009.15,495.69],[1002.59,468.15],[993.08,442.38],[982.11,417.15],[958,378.09],[933.06,343.38],[875.22,263.67],[861.84,247.8],[845.78,233.68],[823.35,219.92],[800.77,211.81],[735.48,202.01],[663.72,190.95],[574.63,176.28],[543.37,167.62],[507.23,155.59],[474.86,142.37],[447.85,130.33],[325.2,70.68],[318.31,64.76],[315.53,56.85],[317.86,48.52],[326.81,37.17],[334.16,24.34],[337.35,14.53],[334.29,5.07],[327.89,-.57],[316.23,-2.42],[217.1,.43]]},{name:"Suzuka",id:"jp-1962",points:[[0,0],[-189,.65],[-412.44,-.54],[-434.79,-2.22],[-454.08,-8.82],[-469.71,-16.89],[-482.52,-27.83],[-491.19,-37.72],[-519.9,-82.86],[-525.16,-97.39],[-525.68,-112.6],[-523.77,-123.44],[-516.04,-139.41],[-505.62,-151.15],[-490.19,-160.76],[-470.22,-165.07],[-440.85,-161.97],[-289.15,-144.83],[-268.75,-148.44],[-256.77,-156.16],[-240.96,-169.71],[-213.22,-202.74],[-194.61,-215.51],[-176.56,-220.47],[-158.33,-220.42],[-144.24,-215.88],[-75.12,-183.94],[-55.42,-178.19],[-34.69,-177.85],[-16.64,-182.46],[2.28,-191.43],[17.47,-204.06],[50.02,-242.23],[68.2,-257.25],[84.12,-264.68],[104.32,-269.28],[125.58,-267.32],[144.13,-261.57],[159.36,-253.36],[171.72,-242.91],[180.34,-231.76],[216.45,-169.97],[224.58,-158.4],[238.02,-146.46],[248.85,-140.94],[266.22,-134.98],[283.66,-133.11],[305.54,-139.04],[329.29,-148.63],[356.65,-160.67],[378.91,-172.8],[393.82,-183.19],[412.67,-199.55],[430.79,-220.78],[444.11,-238.28],[452.02,-255.52],[456.62,-271],[463.77,-295.14],[468.77,-322.59],[469,-358.72],[465.08,-390.36],[437.88,-532.2],[435.95,-539.96],[442.65,-553.46],[518.97,-664.76],[525.34,-670.73],[535.99,-673.87],[546.5,-670.05],[554.38,-665.66],[632.01,-627.99],[770.74,-548.69],[796.36,-534.26],[808.46,-525.92],[819.15,-515.19],[829.34,-502.98],[837.87,-487.88],[845.79,-472.23],[870.26,-423.85],[874.7,-417.22],[881.13,-414.03],[888.7,-413.1],[896.85,-415.47],[903.99,-420.1],[908.56,-426.5],[909.63,-437.2],[906.13,-449.68],[884.24,-508.83],[868.92,-554.86],[860.8,-583.33],[857.24,-604.26],[856.99,-619.96],[857.58,-646.09],[862.46,-670.1],[871.65,-691.84],[892.31,-725.87],[914.87,-755.61],[934.39,-775.92],[961.35,-797.05],[992.65,-818.73],[1030.59,-840.61],[1056.32,-852.94],[1081.3,-861.75],[1106.71,-867.96],[1136.13,-872.39],[1170.19,-873.93],[1196.85,-871.54],[1224.13,-866.61],[1314.23,-835.67],[1355.76,-824.65],[1373.62,-821.72],[1390.41,-823.93],[1406.39,-831.78],[1421.59,-844.42],[1435.97,-862.69],[1447.29,-881.26],[1457.12,-900.46],[1463.7,-921.65],[1464.56,-942.7],[1458.53,-960.82],[1448.8,-973.94],[1432.66,-985.75],[1418.31,-991.7],[1402.53,-996.1],[1385.61,-995.3],[1355.02,-991.36],[1319.03,-984.55],[1282.94,-978.66],[1240.35,-968.55],[1193.96,-955.07],[1148.28,-939.83],[1102.42,-918.47],[1060.33,-900.26],[1021.3,-878.1],[959.78,-840.58],[889.55,-801.38],[807.3,-751.65],[728.08,-700.37],[671.82,-666.07],[596.85,-623.58],[581.52,-612.34],[569.42,-598.57],[559.87,-581.27],[551.86,-563.4],[540.27,-528.85],[532.4,-494.78],[528.14,-464.22],[527.07,-429.85],[531.29,-360.47],[536.88,-265.58],[536.87,-240.51],[535.54,-223.75],[533.93,-208.75],[532.34,-198.48],[529.6,-194.47],[523.48,-191.24],[502.72,-188.06],[488.25,-185.35],[480.33,-179.94],[476.1,-172.21],[474.8,-160.02],[475.82,-137.41],[474.23,-114.25],[467.64,-92.36],[452.97,-71.12],[436.67,-53.49],[416.5,-37.27],[392.74,-24.02],[371.08,-14],[339.78,-4.85],[306.98,-.5],[269.75,1.03]]},{name:"Silverstone",id:"gb-1948",points:[[0,0],[-187.64,-.54],[-220.55,-5.51],[-245.24,-16.21],[-260.83,-28.67],[-278.56,-53.38],[-288.7,-80.65],[-295.84,-114.46],[-305.02,-171.57],[-314.62,-227.72],[-317.64,-289.08],[-317.83,-327.52],[-314.38,-420.36],[-309.34,-499.42],[-309.79,-530.51],[-318.93,-560.37],[-337.49,-602.58],[-344.78,-626.35],[-342.82,-643.6],[-336.91,-663.51],[-297.99,-743.78],[-292.94,-777.05],[-295.64,-801.42],[-305.13,-822.82],[-332.35,-868.93],[-337.79,-889.53],[-336.5,-913.09],[-329.33,-934],[-308.25,-955.78],[-282.48,-970.89],[-247.59,-987.19],[-220.44,-1000.05],[-200.63,-1016.15],[-176.55,-1049.27],[-128.4,-1122.8],[135.55,-1518.69],[220.21,-1627.47],[243.76,-1653.83],[262.04,-1667.38],[282.72,-1675.58],[303.79,-1678.93],[322.62,-1675.68],[343.2,-1669.03],[360.24,-1659.68],[374.88,-1645.74],[386.46,-1624.6],[389.79,-1616.48],[406.04,-1570.8],[425.1,-1529.55],[446.42,-1495.02],[461.22,-1473.7],[477.94,-1451.65],[507.69,-1415.25],[572.93,-1321.5],[579.81,-1316.19],[589.81,-1314.17],[600.26,-1318.04],[633.45,-1342.98],[644.29,-1345.69],[654.69,-1343.64],[663.23,-1339.19],[674.71,-1326.09],[686.79,-1311.27],[701.4,-1287.85],[711.37,-1263.27],[717.74,-1238.47],[722.53,-1210.67],[722.37,-1199.63],[719.33,-1188.85],[712.4,-1178.97],[695.79,-1157.23],[446.77,-886.98],[390.92,-827.22],[379.4,-816.08],[360.11,-805.75],[337.88,-802.49],[320.02,-803.54],[295.58,-807.86],[227.88,-824.43],[205.47,-829.13],[182.16,-832.23],[155.15,-830.96],[130.38,-826.94],[107.53,-816.81],[-44.78,-716.79],[-54.62,-711.42],[-66.46,-706.68],[-78.22,-706.62],[-86.8,-710.63],[-94.27,-718.67],[-98.36,-727.41],[-114.98,-814.23],[-121.21,-826.86],[-130.58,-835.07],[-142.27,-836.68],[-155.75,-832.08],[-164.73,-822.39],[-170.97,-811.89],[-183.56,-785.1],[-193.71,-762.33],[-201.86,-739.83],[-207.07,-717.74],[-211.24,-694.33],[-211.8,-669.7],[-207.94,-658.29],[-196.72,-643.1],[226.37,-181.82],[238.14,-172.84],[254.75,-162.41],[275.82,-157.39],[298.29,-157.94],[321.86,-166.88],[330.87,-176.12],[337.85,-190.24],[353.97,-265.63],[360.63,-280.78],[373.02,-292.4],[390.75,-299.18],[409.55,-300.18],[429.68,-293.01],[443.32,-281.84],[451.16,-269.52],[456.83,-255.39],[456.75,-240.65],[452.47,-225.18],[438.92,-200.6],[369.01,-88.49],[347.96,-67.71],[327.71,-50.54],[298.98,-30],[275.85,-16.78],[247.32,-7.72],[222.81,-2.11],[171.76,-.32]]},{name:"Interlagos",id:"br-1940",points:[[0,0],[-234.71,1.2],[-259.44,1.36],[-274.36,4.01],[-298.11,12.53],[-305.61,18.11],[-312.27,27.17],[-314.91,37.14],[-315.43,48.71],[-313.86,55.21],[-301.98,77.19],[-287.16,99.39],[-283.82,107.51],[-282.95,117.21],[-284.69,126.36],[-292.21,138.36],[-316.18,161.79],[-330.82,181.47],[-339.17,196.74],[-344.9,211.2],[-349.12,224.67],[-351.84,245.37],[-352.38,261.56],[-350.38,282.2],[-344.62,302.52],[-335.35,323.51],[-324.05,341.45],[-311.02,356.66],[-298.24,368.75],[-283.27,379.92],[-200.68,429.72],[-158.7,452.58],[-87.48,491.5],[3.79,540.13],[152.63,622.63],[206.31,652.36],[243.96,673.28],[261.48,682.99],[272.87,687.88],[284.29,689.51],[292.55,688.65],[303.03,684.88],[313.35,675.91],[321.85,664.57],[330.27,647.22],[354.94,595.2],[362.73,574.42],[365.12,560.9],[366.97,544.09],[366.33,527.6],[361.78,512.01],[357.49,497.22],[350.18,481.67],[339.61,465.82],[322.42,443.45],[261.52,368.8],[223.62,324.42],[191.17,286.58],[158.97,245.97],[140.81,224.3],[127.22,207.68],[119.9,196.66],[116.4,185.55],[115.01,170.66],[116.88,155.12],[123.14,132.68],[129.44,118.26],[136.25,107.24],[143.82,97.77],[158.39,81.97],[168.79,74.92],[178.31,70.9],[191.33,67.99],[208.11,67.5],[232.61,67.81],[254.92,68.61],[295.32,72.32],[311.7,75.21],[327.92,79.64],[339.35,86.64],[344.03,94.47],[345.19,99.4],[345.65,105.31],[344.63,112.95],[340.7,120.28],[335.38,127.68],[312.93,145.59],[305.38,153.16],[300.71,159.35],[297.32,166.39],[295.05,173.09],[294.11,180.86],[295.28,192.11],[302.23,206.84],[310.64,216.24],[320.83,222.72],[330.17,225.72],[341.56,227.02],[351.25,225.05],[367.58,219.08],[378.39,212.65],[415.77,189.78],[437.65,178.68],[456.36,171.93],[479.71,169.53],[507.79,170.22],[524.57,171.52],[539.41,173.7],[551.03,177.7],[557.94,184.4],[561.82,189.49],[562.29,196.25],[562.28,201.73],[559.52,208.09],[554.43,215.02],[502.82,241.45],[459.3,264.56],[453.36,268.95],[442.01,278.83],[434.37,288.59],[429.37,297.01],[424.7,307.73],[420.87,317.83],[417.73,329.78],[415.66,349.28],[416.66,364.81],[421.54,382.27],[430.14,400.89],[439.29,412.38],[449.69,424.81],[482.18,459.28],[520.82,498.05],[562.77,541.45],[568.09,544.91],[574.87,547.16],[582.15,547],[590.39,545.29],[598.49,540.08],[611,526.07],[625.47,504.77],[655.46,461.69],[660.3,453.01],[665.14,441.59],[668.62,416.98],[670.38,395.08],[672.21,346.65],[670.89,330.09],[665.94,296.6],[663.15,279.98],[652.97,239.47],[646.96,222.88],[639.23,208.06],[631.01,192.91],[621.78,179.93],[610.23,167.52],[594.69,154.94],[577.57,143.65],[541.87,123.64],[496.47,100.23],[452.92,81.29],[407.7,56.23],[373.31,38.77],[349.86,25.24],[332.12,18.22],[307.32,11.4],[277.4,5.3],[254.44,2.96],[227.25,1.96],[187.69,2.16],[62.96,.36]]},{name:"Melbourne",id:"au-1953",points:[[0,0],[-125.54,1.01],[-314.5,-.53],[-325.41,-.62],[-335.26,-5.85],[-338.19,-9.52],[-339.7,-14.14],[-344.24,-25.01],[-348.32,-39.64],[-356.98,-54.88],[-369.82,-71.43],[-380.22,-82.56],[-404.51,-100.23],[-419.31,-106.8],[-436.87,-111.54],[-453.35,-112.96],[-486.6,-112.86],[-524.44,-111.13],[-579.17,-110.11],[-649.26,-112.26],[-677.42,-113.16],[-758.95,-122.25],[-800.89,-128.22],[-848.64,-138.75],[-946.89,-165.4],[-973.24,-174.07],[-991.72,-181.84],[-998.35,-189.82],[-1000.5,-198.05],[-996.75,-209.35],[-975.94,-239.01],[-937.97,-296.53],[-934.65,-304.27],[-933.45,-310.03],[-934.39,-315.69],[-941.21,-329.46],[-951.38,-340.98],[-1047.73,-430.72],[-1082.97,-463.68],[-1085.08,-467.39],[-1086.75,-489.31],[-1084.49,-505.57],[-1064.74,-627.74],[-1058.06,-652.52],[-1014.7,-755.71],[-997.04,-793.37],[-987.1,-833.52],[-979.65,-864.1],[-972.64,-874.12],[-965.94,-880.98],[-955.97,-883.57],[-937.96,-882.11],[-919.15,-883.34],[-895.81,-887.37],[-871.89,-898.27],[-846.58,-918.11],[-825.26,-937.57],[-805.4,-952.28],[-779.45,-964.89],[-754.33,-973.85],[-721.65,-978.75],[-697.65,-980.13],[-668.6,-976.35],[-636.35,-967.76],[-608.86,-953.61],[-588.58,-941.68],[-572.94,-930.29],[-462.13,-853.94],[-450.29,-842.37],[-438.08,-826.44],[-428.28,-807.47],[-421.42,-789.81],[-417.37,-766.5],[-415.4,-746.77],[-411.94,-723.81],[-407.25,-709.31],[-400.69,-694.18],[-391.57,-678.62],[-307.92,-556.2],[-296.83,-542.14],[-282.69,-526.42],[-269.01,-512.75],[-242.98,-489.12],[-220.85,-472.75],[-193.47,-455.97],[-165.56,-441.15],[-138.71,-431.23],[-112.82,-423.03],[-75.2,-414.78],[-50.91,-410.17],[-10.44,-409.02],[112.21,-416.41],[130.4,-418.74],[145.3,-423.12],[155.76,-426.84],[173.66,-436.43],[187.93,-448.52],[203.33,-465.2],[217.73,-479.78],[231.22,-494.39],[243.54,-505.94],[256.24,-513.63],[271.39,-518.89],[282.28,-521.93],[305.65,-523.32],[438.51,-534.18],[487.56,-538.63],[516.25,-536.07],[537.19,-534.55],[564.5,-528.4],[600.04,-514.29],[641.87,-493.9],[768.18,-424.43],[847.43,-379.23],[867.96,-365.19],[878.49,-358.28],[884.03,-353.12],[881.91,-346.29],[873.73,-327.87],[835.66,-238.15],[796.05,-146.11],[792.38,-139.6],[785.04,-130.52],[774.33,-121.21],[759.77,-115.12],[742.33,-111.66],[730.52,-111.15],[715.42,-114.43],[604.45,-147.2],[542.62,-161.72],[534.34,-163.65],[528.06,-163.33],[523.51,-161.29],[517.62,-155.87],[515.92,-149.61],[521.52,-59.27],[521.52,-47.47],[518.88,-37.44],[514.07,-26.33],[508.64,-17.59],[502.23,-11.32],[493.15,-5.22],[478.96,1.6],[465.69,3.88],[459.65,3.95]]},{name:"Shangh\xE1i",id:"cn-2004",points:[[0,0],[-95.09,.54],[-111.8,-1.94],[-131.46,-6.75],[-147.62,-16.64],[-158.38,-24.64],[-171.78,-38.65],[-180.72,-51.69],[-186.64,-65.48],[-189.85,-80.78],[-191.92,-95.91],[-188.89,-110.71],[-184.23,-127.4],[-178.91,-139.58],[-172.14,-150.84],[-162.43,-159.78],[-150.32,-166.54],[-126.1,-170.79],[-105.89,-165.85],[-91.58,-155.96],[-86.77,-147.24],[-84.21,-138.5],[-86.35,-127.71],[-93.3,-113.3],[-105.44,-92.04],[-109.47,-82.74],[-107.96,-72.09],[-101.21,-59.69],[-86.81,-49.78],[-68.5,-49.07],[-57.7,-52.84],[-49.23,-61.51],[-41.28,-70.42],[-32.49,-82.79],[-25.45,-97.18],[-20.1,-114.27],[-19.29,-129.61],[-24.08,-148.04],[-27.6,-159.64],[-40.25,-185.93],[-75.79,-249.01],[-101.09,-306.38],[-123.67,-346.87],[-151.31,-399.45],[-158.33,-422.76],[-160.29,-438.78],[-171.41,-563.77],[-175.51,-601.45],[-178.07,-638.19],[-176.52,-646.95],[-169.89,-652.88],[-159.01,-654.56],[-142.89,-647.31],[-128.2,-631.38],[-116.5,-615.61],[-105.58,-596.25],[-90.03,-569.83],[-78.49,-539.01],[-60.28,-475.83],[-35.99,-390.7],[-27.42,-366.55],[-17.74,-346.93],[-6.03,-328.41],[9.6,-314.31],[27.06,-302.5],[45.74,-293.71],[68.63,-288.12],[89.81,-287.17],[111.21,-289.49],[133.87,-296.98],[156.23,-307.63],[175.12,-321.3],[199.32,-351.5],[236.54,-397.37],[250.81,-410.57],[264.31,-418.59],[279.95,-423.34],[302.29,-427.13],[321.76,-423.98],[337.82,-418.45],[351.22,-409.24],[362.22,-397.41],[369.58,-387.5],[375.55,-376.33],[396.85,-288.16],[404.11,-275.07],[415.24,-268.58],[427.19,-267.83],[438.62,-269.38],[492.08,-312.89],[500.13,-322.24],[502.48,-331.83],[501.53,-342.35],[443.65,-534.19],[406.25,-648.91],[365.83,-777.29],[357.34,-782.57],[347.41,-782.36],[336.77,-776.85],[323.59,-767.73],[310.74,-757.95],[300.01,-754.06],[287.6,-753.32],[276.1,-758.3],[266.72,-771.91],[256.35,-791.12],[252.35,-805.59],[250.86,-818.29],[252.89,-836.2],[257.84,-851.67],[264.32,-866.2],[272.69,-879.24],[290.01,-893.29],[304.93,-899.93],[324.25,-903.33],[343.87,-902.76],[359,-900.66],[376.76,-895.3],[398.83,-883.96],[412.55,-873.64],[426.31,-861.14],[443.11,-835.43],[455.72,-803.78],[585.8,-435.92],[667.6,-209.1],[709.95,-90.99],[746.45,15.4],[796.1,150.83],[849.9,293.33],[852.18,305.2],[849.15,315.21],[840.3,320.59],[829.1,316.82],[808.3,299.86],[797.01,286.81],[784.5,271.99],[677.76,14.73],[671.63,9.01],[658.79,4.73],[446.68,3.07]]},{name:"Bar\xE9in",id:"bh-2002",points:[[0,0],[-336.04,6.58],[-556.24,8.16],[-566.29,4.44],[-568.26,-4.26],[-566.16,-13.85],[-561.29,-21.17],[-517.5,-68.81],[-513.44,-81.4],[-515.08,-94.91],[-544.42,-172.74],[-547.42,-191.58],[-547.13,-208.78],[-471.58,-732.1],[-467.22,-750.09],[-457.82,-760.03],[-445.3,-762.92],[-433.26,-761.69],[-419.47,-756.45],[-405.32,-745.94],[-393.75,-733.5],[-379.28,-716.4],[-329.92,-656.11],[-275.38,-608.34],[-262.73,-596.56],[-245.09,-587.41],[-193.32,-567.39],[-181.99,-560.23],[-173.68,-548.74],[-166.81,-537.28],[-163.81,-518.54],[-170.52,-461.37],[-169.24,-446.04],[-165.38,-430.34],[-158.01,-417.6],[-142.64,-402.45],[8.43,-294.23],[18.92,-283.54],[22.23,-267.71],[14.95,-257.38],[-.6,-253.04],[-24.54,-252.5],[-190.83,-272.37],[-294.89,-283.41],[-315.38,-284.84],[-334.06,-280.95],[-347.93,-276.19],[-361.59,-267.25],[-400.09,-218.07],[-402.88,-211.44],[-400.55,-204.46],[-393.05,-200.72],[-264.8,-189.63],[-179.54,-188.99],[-26.25,-187.98],[133.8,-189.69],[279.68,-190.63],[303.48,-194.16],[317.2,-204.31],[324.25,-219.43],[327.48,-240.26],[324.92,-261.42],[318.46,-287.69],[304.1,-314.28],[286.84,-336.44],[262.86,-357.78],[239.73,-370.37],[172.76,-392.56],[144.41,-405.4],[127.6,-418.19],[112.14,-435.24],[98.07,-455.85],[89.36,-485.01],[87.26,-517.38],[91.48,-540.66],[104.64,-572.06],[140.87,-654.81],[152.16,-671.93],[165.54,-686.75],[178.27,-694.45],[192.47,-703.92],[205.54,-704.54],[219.38,-698.11],[233.67,-684.6],[249.21,-665.85],[620.67,-69.67],[626.96,-58.78],[628.36,-41.06],[621.41,-33.04],[565.24,-3.19],[542.43,.29],[499.11,1.75],[261.26,5.36]]},{name:"Yeda",id:"sa-2021",points:[[0,0],[-432.47,2.53],[-441.64,7.92],[-444.68,14.19],[-445.03,47.87],[-449.79,55.41],[-455.92,61.5],[-465.48,64.59],[-477.23,64.12],[-505.41,48.66],[-567.62,2.85],[-577,-2.92],[-596.97,-10.18],[-655.08,-19.93],[-839.17,-48.68],[-875.36,-58.02],[-889.1,-55.69],[-911.64,-28.91],[-925.66,-17.43],[-939.36,-9.32],[-969.22,-2.08],[-996.66,-2.06],[-1027.11,-10.78],[-1048.97,-22.81],[-1060.3,-33.9],[-1085.43,-66.05],[-1100.46,-79.69],[-1117.59,-89.47],[-1146.34,-96.64],[-1197.35,-101.51],[-1222.82,-95.18],[-1232.81,-89.08],[-1253.83,-73.43],[-1264.93,-65.75],[-1275.99,-60.99],[-1299.39,-62.55],[-1389.74,-94.78],[-1408.51,-104.57],[-1427.07,-132.67],[-1432.65,-151.83],[-1433.34,-192.83],[-1435.45,-205.28],[-1451.53,-224.82],[-1489.49,-245.19],[-1519.37,-262.2],[-1560.22,-291.7],[-1584.99,-311.77],[-1629.4,-335.19],[-1660.32,-348.41],[-1696.54,-359.07],[-1839.19,-401.71],[-2025.04,-452.25],[-2038.2,-452],[-2056.53,-446.42],[-2070.29,-436.05],[-2084.49,-417.78],[-2088.24,-395.88],[-2085.74,-379.71],[-2080.92,-362.44],[-2062.92,-343.44],[-2034.76,-327.56],[-2007.25,-319.83],[-1983.63,-317.87],[-1918.73,-330.72],[-1887.42,-338.79],[-1845.32,-340.07],[-1819.92,-337.5],[-1785.58,-330.3],[-1760.36,-320.63],[-1731.63,-307.49],[-1703.86,-286.62],[-1681.37,-265.69],[-1655.12,-238.6],[-1629.1,-214.96],[-1597.62,-197.85],[-1574.63,-190.55],[-1557.01,-184.63],[-1545.83,-173.8],[-1537.62,-160.38],[-1534.19,-142.49],[-1535.55,-106.85],[-1523.94,-77.51],[-1510.11,-61.01],[-1496.64,-52.13],[-1468.95,-36.95],[-1435.75,-24.26],[-1412.89,-16.58],[-1386.58,-10.12],[-1357.94,-5.06],[-1320.05,-4.92],[-1247.39,-13.1],[-1192.59,-16.74],[-1148.21,-13.34],[-1110.21,-5.57],[-1075.57,7.71],[-1054.77,16.99],[-1008.5,32.12],[-994.5,33.89],[-972.3,37.98],[-930.14,38.25],[-902.35,35.09],[-871.54,28.49],[-823.77,16.94],[-788.27,10.29],[-752.26,8.38],[-699.9,11.31],[-663.05,19.02],[-622.51,30.37],[-586.38,43.72],[-554.55,59.1],[-512.83,81.83],[-499.02,91.79],[-486.45,100.91],[-473.43,104.2],[-459.32,104.93],[-441.91,100.02],[-429.06,92.71],[-400.62,74.77],[-381.52,67.6],[-357.05,63.22],[-275.59,72.24],[-255.91,78.64],[-235.76,93.68],[-211.15,119.78],[-125.85,207.28],[-98.38,230.76],[-65.02,253.4],[-40.3,265.95],[-17.33,275.41],[38,288.91],[96.11,293.12],[131.75,295.1],[166.15,296.56],[209.03,297.83],[256.45,293.55],[314.28,283.32],[347.36,273.47],[386.14,260.2],[435.34,239.89],[487.82,209.81],[528.4,178.67],[615.44,114.23],[632.9,94.23],[633.79,77.35],[629.76,60.88],[617.76,47.28],[601.77,42.77],[496.09,31.8],[278.86,5.83],[193.67,1.64],[122.52,.43]]},{name:"Miami",id:"us-2022",points:[[0,0],[-241.2,-.44],[-249.13,-6.59],[-252.47,-14.81],[-253.43,-27.9],[-233.45,-78.37],[-229.63,-97.94],[-239.71,-122.7],[-258.24,-144.04],[-272.76,-175.56],[-275.48,-199.81],[-258.55,-247.46],[-228.5,-284.36],[-207.11,-305.32],[-171.02,-328.9],[-139.08,-341.56],[-96.08,-347.39],[138.04,-351.16],[171.71,-351.59],[185.6,-357.21],[200.71,-365.03],[213.95,-375.85],[228.69,-392.96],[238.75,-411.19],[246.63,-433.67],[256.3,-454.79],[275.61,-471.73],[296.13,-481.99],[323.23,-484.87],[353.67,-479.52],[382.39,-472.97],[408.53,-475.51],[431.69,-484.15],[453.84,-503.89],[472.2,-525.2],[485.75,-546.12],[491.79,-567.98],[492.19,-597.42],[483.55,-623.07],[471.33,-641.43],[459.35,-651.46],[447.12,-655.85],[428.4,-654.79],[411.53,-644.33],[393.54,-626.77],[370.18,-612.4],[315.81,-592.73],[216.79,-555.91],[127.48,-496.83],[-7.8,-404.92],[-53.73,-393.22],[-111.71,-380.7],[-158.29,-370.43],[-219.75,-354.82],[-278.7,-330.62],[-332.76,-297.98],[-383.41,-253.77],[-423.64,-203.77],[-514.64,-88],[-566.75,-19.68],[-590.59,15.32],[-646.99,112.1],[-674.33,169.08],[-675.81,186.94],[-666.53,195.26],[-653.41,198.06],[-624.87,197.68],[-603.66,199.51],[-585.97,210.42],[-574.06,225.83],[-566.28,248.77],[-570.52,266.91],[-580.39,280.33],[-620.75,302.12],[-638.53,316.81],[-643.64,327.67],[-648.81,348.47],[-646.65,397.18],[-640.39,404.24],[-628.1,402.09],[-615.11,403.15],[-606.42,416.39],[-590.35,478.23],[-583.59,486.29],[-572.62,487.69],[-529.83,466.21],[68.12,123.76],[547.73,-144.72],[559.16,-156.76],[555.38,-169.28],[542.43,-179.75],[517.36,-184],[480.33,-187.47],[444.3,-185.18],[418.82,-177.05],[400.4,-163.41],[381.98,-140.12],[342.75,-79.79],[316.87,-52.26],[280.77,-25.29],[239.86,-7.2],[195.18,.07]]},{name:"Montreal",id:"ca-1978",points:[[0,0],[-111.78,.49],[-194.21,1.03],[-254.52,-1.72],[-302.88,-10.56],[-428.72,-52.61],[-444.71,-53.11],[-456.56,-44.78],[-481.58,-10],[-488.83,-3.57],[-500.78,-2.26],[-511.78,-6.02],[-521.93,-13.81],[-528.43,-26.01],[-530.77,-40.19],[-527.16,-57.35],[-519.05,-75.39],[-496.83,-117.84],[-480.04,-146.39],[-458.02,-172.33],[-433.67,-196.42],[-364.81,-249.35],[-320.9,-280.15],[-308.19,-285.03],[-298.6,-284.84],[-289.46,-282.44],[-270.36,-271.41],[-258.14,-266.44],[-247.54,-265.64],[-237.91,-268.31],[-132.84,-323.01],[-118.91,-333.69],[-96.2,-354.86],[-80.79,-367.14],[-55.88,-378.85],[-30.95,-383.07],[-6.06,-384.43],[13.3,-382.66],[152.92,-352.76],[164.64,-350.29],[174.91,-353.3],[183.99,-360.86],[190.9,-375.89],[190.26,-398.16],[191.31,-410.68],[198.57,-424.67],[209.38,-435.61],[219.96,-442.78],[232.43,-448.67],[243.24,-451.57],[264.1,-454.26],[289.33,-455.07],[320.49,-455.51],[345.76,-451.14],[454.51,-437.22],[512.18,-424.11],[558.46,-412.93],[608.74,-398.11],[647.99,-384.19],[678.65,-372.07],[823.09,-302.06],[835.65,-292.8],[839.27,-282.56],[839.34,-272.67],[837.49,-258.49],[838.79,-246.91],[842.67,-235.19],[852.12,-221.41],[864.11,-209.97],[881.38,-198.29],[1025.47,-128.82],[1104.73,-96.59],[1161.55,-79.44],[1220.45,-64.64],[1239.98,-61],[1260.87,-58.99],[1401.83,-58.03],[1410.16,-57.23],[1417.14,-54.8],[1422.97,-46.96],[1422.46,-34.33],[1418.23,-27.18],[1411.01,-23.05],[1405.54,-22.37],[1374.69,-25.53],[1327.6,-30.75],[1311.91,-32.15],[1293.73,-29.85],[1249.17,-18.54],[1209.64,-8.47],[961.62,32.1],[929.8,36.22],[272.61,35.32],[245.41,35.24],[237,32.11],[231.51,24.82],[229.69,13.53],[224.38,5.4],[217.36,1.06],[207.49,-.54],[93.45,.42]]},{name:"Red Bull Ring",id:"at-1969",points:[[0,0],[-89.52,-.28],[-311.65,.38],[-326.21,-2.37],[-333.42,-13.53],[-341.13,-48.8],[-373.48,-130.81],[-407.56,-223.65],[-432.31,-304.2],[-453.51,-382.75],[-480.35,-540.52],[-488.09,-582.72],[-503.55,-634.14],[-531.79,-696.71],[-582.77,-785.33],[-630.02,-867.07],[-631.59,-876.71],[-628.7,-885.74],[-620.1,-888.27],[-602.38,-886.74],[-547.9,-878.69],[-494.51,-866.55],[-440.06,-851.36],[-389.46,-832.35],[-331.83,-806.51],[-157.3,-721.61],[-76.26,-687.98],[103.18,-631.63],[116.61,-622.6],[122.97,-610.06],[123.4,-597.95],[119.38,-586.47],[111.65,-576.67],[86.54,-555.62],[67.58,-542.27],[34.9,-526.02],[1.7,-518.1],[-36.54,-515.92],[-76.32,-520.02],[-115.43,-533.29],[-263.4,-599.64],[-284.88,-602.64],[-303.4,-601.16],[-320.85,-594.89],[-337.54,-584.73],[-350.1,-570.69],[-359.25,-554.13],[-364.42,-538.1],[-366.62,-519.67],[-365.38,-505.28],[-325.55,-354.39],[-316.66,-337.25],[-300.13,-319.33],[-278.53,-307.99],[-255.88,-304.11],[-229.94,-307.52],[-212.48,-315.28],[-192.86,-329.61],[-174.27,-343.64],[-155.41,-354.84],[-134.44,-362.24],[-110.37,-368.92],[-78.46,-371.76],[-46.4,-370.19],[194.92,-310.83],[380.7,-265.8],[400.05,-260.14],[417.29,-248.37],[429.84,-232.55],[438.14,-213.49],[442.08,-190.18],[445.73,-53.28],[444.81,-41.07],[440.3,-33.06],[434.2,-27.55],[416.37,-19.89],[393.79,-13.5],[365.2,-7.57],[333.4,-3.08],[296.59,-.97]]},{name:"Hungaroring",id:"hu-1986",points:[[0,0],[-255.83,-.44],[-330.81,.26],[-340.52,-3.38],[-348.52,-8.38],[-354.04,-16.77],[-355.77,-25.33],[-354.49,-33.02],[-350.84,-40.61],[-343.17,-48.84],[-330.3,-59.08],[-293.75,-86.73],[-266.51,-101.72],[-239.39,-112.63],[-209.21,-121.87],[-183.99,-125.88],[-163.63,-127.31],[44.37,-128.01],[57.59,-130.57],[68.3,-135.68],[77.35,-142.88],[82.7,-151.25],[88.41,-160.48],[90.77,-170.31],[91.43,-180.21],[90.68,-188.27],[87.92,-198.14],[80.82,-209.25],[75.9,-214.71],[66.91,-220.34],[58.34,-226.16],[-27.48,-259.01],[-40.43,-267.46],[-48.33,-275.94],[-52.37,-285.37],[-57.43,-297.39],[-61.15,-309.2],[-84.68,-421.69],[-128.12,-623.42],[-133.51,-656.62],[-134.5,-688.64],[-133.04,-725.3],[-134.06,-734.42],[-136.15,-742.84],[-141.04,-750.32],[-149.32,-756.51],[-279.82,-853.5],[-288,-862.34],[-294.19,-872.18],[-298.92,-883.19],[-301.94,-894.84],[-300.54,-907.31],[-297.1,-920.13],[-291.93,-931.49],[-284.54,-940.06],[-273.45,-948.31],[-261.04,-954.07],[-244.24,-958.77],[-222.82,-961.03],[-207.17,-962.12],[-188.5,-962.9],[-168.17,-963.03],[-139.46,-959.16],[-15.26,-940.08],[-6.61,-935.6],[-1.27,-931.05],[2.95,-925.03],[3.35,-917.4],[1.99,-907.65],[1.06,-899.53],[2.6,-894.09],[8.84,-886.97],[17.04,-880.15],[114.16,-808.01],[129.14,-799.9],[136.91,-797.98],[144.25,-796.59],[152.81,-796.57],[160.69,-799.58],[174.44,-806.54],[230.76,-839.26],[244.48,-843.49],[254.66,-844.21],[263.84,-844.13],[274.95,-840.18],[282.19,-834.58],[290.81,-828.08],[298,-819.04],[304.05,-807.81],[361.61,-709.73],[373.71,-693.8],[382.58,-684.81],[393.44,-676.83],[405.2,-670],[517.19,-630.56],[531.48,-622.61],[539.11,-615.19],[545.62,-607.73],[551.06,-598.71],[555.87,-589.04],[558.28,-578.89],[558.51,-567.14],[549.29,-404.47],[543.26,-257.11],[540.33,-207.92],[536.95,-199.27],[531.76,-193.72],[525.49,-190.15],[518.32,-189.14],[509.92,-189.7],[412.07,-207.02],[397.22,-208.55],[332.43,-209.28],[322.59,-207.42],[313.37,-204.77],[303.99,-199.31],[297.33,-192.72],[291.16,-180.44],[290.47,-169.24],[291.9,-158.88],[294.27,-150.82],[300.2,-142.05],[307.7,-134.66],[317.33,-129.68],[326.76,-127.11],[453.97,-126.46],[478.63,-124.77],[488.41,-121.05],[499.34,-113.69],[509.88,-103.34],[517.26,-91.88],[520.99,-80.08],[523.66,-68.15],[522.96,-55.52],[517.67,-39.96],[510.16,-26.6],[499.3,-15.26],[485.11,-6.68],[469.99,-2.04],[453.36,-.87]]},{name:"Zandvoort",id:"nl-1948",points:[[0,0],[-284.47,1.72],[-389.41,1.04],[-402.87,-3.45],[-413.32,-12.82],[-420.33,-24.89],[-422.86,-37.74],[-419.99,-52.06],[-413.75,-63.83],[-403.62,-72.95],[-390.56,-78.83],[-360.23,-78.58],[-269.5,-79.34],[-229.18,-84.26],[-189.91,-95.96],[-155.66,-112.97],[-139.94,-115.7],[-127.04,-111.93],[-107.77,-101.64],[-94.03,-87.62],[-56.34,-48.79],[-42.3,-40.64],[-27.64,-42.99],[-15.49,-47.6],[-5.35,-57.55],[-.46,-70.22],[-.6,-83.41],[-8.28,-100.5],[-71.26,-174.18],[-95.29,-210.6],[-110.78,-244.21],[-121.24,-275.3],[-128.45,-305.84],[-130.78,-328.79],[-137.75,-365.04],[-148.04,-396.86],[-161.71,-416.73],[-179.61,-440.04],[-208.75,-464.87],[-248.49,-491.72],[-270.92,-511.79],[-286.77,-531.4],[-302.46,-559.48],[-311.73,-582.89],[-346.58,-682.13],[-350.88,-706.61],[-349.28,-731.67],[-342.9,-751.67],[-333.48,-766.76],[-322.02,-782.41],[-306.38,-794.75],[-288.33,-804.2],[-269.29,-810.17],[-248.41,-812.64],[-223.26,-809.54],[-143.97,-790.6],[-110.17,-785.56],[-14.44,-782.17],[-.69,-766.97],[11.15,-746.04],[19.01,-724.53],[25.28,-697.94],[27.35,-668.47],[25.78,-635.33],[17.87,-599.81],[6.28,-575.04],[-3.88,-567.15],[-17.08,-564.75],[-36.65,-568.87],[-52.59,-579.83],[-69.97,-598.5],[-91.8,-633.71],[-116.22,-666.2],[-142.87,-694],[-163.48,-706.89],[-181.85,-707.32],[-199.12,-701.14],[-213.38,-688.13],[-222.16,-666.39],[-221.17,-650.61],[-199.73,-575.47],[-169.18,-503.57],[-127.73,-430.98],[-84.22,-373.17],[-54.76,-338.45],[-19.79,-301.2],[15.9,-266.53],[50.75,-240.72],[61.49,-230.37],[63.55,-220.63],[55.45,-207.28],[42.27,-191.12],[39.82,-175.5],[45.91,-159.36],[59.71,-146.91],[74.33,-143.36],[87.9,-144.58],[110.63,-158.66],[297.89,-278.4],[311.08,-284.85],[326.49,-286.85],[340.73,-285.64],[350.7,-282.84],[366.81,-272.33],[377.01,-258.14],[406.19,-192.08],[411.19,-178.21],[416.45,-157.15],[418.43,-133.9],[417.85,-113.85],[409.7,-84.05],[396.41,-61.29],[383.93,-44.32],[364.49,-27.58],[345.73,-16.94],[312.65,-5.43],[287.16,-1.9],[14.25,.1]]},{name:"Bak\xFA",id:"az-2016",points:[[0,0],[-163.99,.79],[-173.81,3.52],[-182.13,10.15],[-186.58,18.05],[-189.29,31.03],[-185.89,124.69],[-183.11,228.35],[-181.49,334.3],[-176.81,341.35],[-169.13,346.28],[-13.84,349.31],[175.2,355.11],[438.92,349.23],[666.97,342.52],[687.33,340.13],[699.09,321.44],[701.21,118.2],[706.76,107.03],[764.6,105.36],[877.74,104.96],[959.42,93.33],[1006.27,85.58],[1030.49,72.75],[1038.83,51.89],[1039.64,23.14],[1047.77,13.05],[1065.19,6.04],[1229.87,-36.11],[1345.76,-66.37],[1393.94,-77.9],[1410.17,-82.28],[1421.84,-77.84],[1426.45,-62.37],[1416.54,94.49],[1415.09,119.1],[1421.81,125.44],[1435.39,126.46],[1447.24,141.61],[1457.32,152.87],[1481.19,161.37],[1494.41,169.13],[1498.88,177.53],[1496.56,192.85],[1493.86,223.7],[1497.47,240.92],[1511.48,245.26],[1574.97,248.77],[1633.03,249.62],[1764.72,244.37],[1865.82,229.95],[1892.24,223.23],[1913.87,204.96],[1966.01,141.26],[2028.6,63.51],[2036.82,47.3],[2103.23,-140.14],[2111.64,-156.99],[2111.07,-168.1],[1966.76,-343.58],[1940.67,-372.58],[1912.07,-405.9],[1891.51,-426.41],[1877.27,-428.92],[1857.65,-415.84],[1814.72,-381.81],[1768.12,-343.9],[1724.08,-307.68],[1713.67,-301.58],[1527.87,-236.24],[1501.1,-226.53],[1478.23,-204.44],[1424.74,-118.98],[1411.45,-101.05],[1394.17,-90],[1364.07,-82.67],[1121.25,-18.7],[1077.33,-8.52],[1052.07,-5.66],[980.48,-3.29],[827.38,-2.97],[679.22,-1.05],[533.42,-.56],[420.46,.04],[166.04,.68]]},{name:"Singapur",id:"sg-2008",points:[[0,0],[-218.09,-.79],[-246.19,-1.79],[-259.52,-6.38],[-270.45,-15.57],[-318.81,-57.53],[-326.63,-64.96],[-328.92,-71.98],[-328.78,-80.46],[-325.21,-99.43],[-308.5,-186.95],[-275.69,-320.94],[-268.87,-337.57],[-260.83,-347.56],[-250.36,-354.86],[-230.76,-359.49],[-212.21,-357.99],[-201.33,-355.96],[-195.15,-358.71],[-191.27,-377.53],[-188.18,-397.12],[-168.96,-496.61],[-115.87,-776.89],[-107.21,-810.49],[-97.51,-833.56],[-82.03,-856.51],[19.28,-944.81],[61.56,-982.71],[68.22,-989.08],[71.24,-999.07],[70.66,-1012.12],[65.59,-1022.53],[60.3,-1029.62],[7.71,-1055.16],[-32.21,-1070.27],[-153.73,-1111.03],[-398.1,-1194.19],[-402.99,-1197.64],[-407.1,-1201.89],[-411.12,-1209.36],[-411.89,-1217.74],[-410.32,-1227.7],[-407.83,-1232.06],[-391.7,-1241.62],[-373.81,-1250.95],[-354.13,-1257.02],[-343.79,-1265.01],[-303.18,-1303.81],[-280.31,-1322.75],[-265.44,-1334.5],[-252.59,-1341.26],[-222.84,-1345.86],[-209.63,-1342.84],[-199.76,-1339.05],[-188.72,-1331.53],[-180.85,-1333.6],[-175.65,-1344.07],[-166.01,-1363.35],[-152.6,-1379.2],[-134.82,-1398.49],[-118.13,-1413.01],[-105.16,-1417.3],[-87.69,-1417.74],[-72.59,-1416.37],[-46.45,-1395.85],[64.72,-1312.33],[208.36,-1204.74],[234.35,-1185.58],[245.67,-1169.41],[249.7,-1162.83],[250.98,-1142.53],[237.88,-1126.52],[219.56,-1106.52],[112.27,-1028.53],[107.01,-1020.97],[107.75,-1014.05],[118.75,-1006.19],[183.85,-960.96],[258.29,-902.18],[270.15,-891.63],[272.08,-882.76],[263.23,-868.42],[256.89,-860.33],[75.43,-625.42],[53.92,-585.95],[44.65,-557.8],[-24.96,-201.37],[-24.1,-187.05],[-18.11,-167.8],[-9.6,-151.44],[6.54,-139.54],[22.77,-134.89],[62.49,-132.33],[117.38,-135.44],[207.96,-154.97],[227.52,-160.94],[243.52,-164.6],[262.57,-165.16],[286.47,-161.94],[338.92,-149.49],[358.63,-137.56],[369.55,-123.34],[369.11,-112.66],[365.3,-103.45],[351.71,-94.55],[343.49,-89.85],[335.18,-85.38],[325.52,-76.62],[311.27,-55.4],[303.43,-37],[302.51,-12.75],[295.92,-1.12],[286.3,3.96],[271.78,5.69],[152.53,-.56]]},{name:"Austin",id:"us-2012",points:[[0,0],[-210.66,-.87],[-266.12,2.35],[-306.78,7.74],[-320.89,10.95],[-325.84,12.89],[-329.68,17.18],[-331.75,22.77],[-331.24,29.01],[-329.65,33.82],[-325.62,37.99],[-233.77,96.57],[-191.79,124.04],[-180.54,133.8],[-172.33,143.28],[-163.72,155.13],[-157.46,167.56],[-150.82,184.2],[-148.02,200.63],[-146.63,216.2],[-147.54,234.28],[-151.96,249.77],[-159.04,269.34],[-197.6,375.58],[-213.21,419.24],[-214.7,431],[-214.33,443.42],[-214.08,453.81],[-211.01,466.08],[-207.99,476.27],[-198.28,505.18],[-197.8,516.8],[-197.72,530.71],[-202.09,543.48],[-206.3,552.87],[-218.61,573.88],[-227,591.79],[-230.12,604.28],[-230.29,614.3],[-228.22,626.08],[-222.19,637.28],[-211.66,656.22],[-204.57,668],[-197.87,681.92],[-194.69,693.39],[-192.62,705.17],[-191.98,717.94],[-192.4,730.27],[-195.3,745.83],[-199.83,762.12],[-206.3,777.81],[-214.56,792.94],[-223.35,803.97],[-231.98,811.34],[-239.42,816.64],[-253.64,822.5],[-354.56,846.89],[-363.99,849.67],[-371.54,855.62],[-375.42,862.64],[-383.07,883.36],[-389.43,910.97],[-391.93,933.55],[-391.2,960.23],[-391.83,978.66],[-395.14,992],[-401.26,1003.47],[-407.12,1010.78],[-417.38,1018.87],[-431.61,1024.72],[-444.35,1026.87],[-457.08,1025.47],[-464.92,1023.75],[-473.8,1020.72],[-482.91,1016.62],[-492.8,1015.1],[-500.98,1017.6],[-507.16,1022.48],[-617.4,1157.3],[-623.66,1166.89],[-626.75,1173.99],[-627.79,1180.89],[-631.24,1337.23],[-634.52,1474.39],[-634.34,1528.75],[-629.61,1556.93],[-626.53,1562.55],[-621.67,1566.06],[-616.58,1566],[-610.32,1565.72],[-604.91,1563.43],[-600.28,1559.21],[-594.87,1552.26],[-487.99,1393.96],[-410.39,1287.57],[-321.57,1174.3],[-211.06,1044.48],[-139.63,966.11],[-72.39,895.14],[131.83,694.09],[153.23,669.87],[154.82,665.37],[152.95,660.2],[149.89,657.25],[143.15,655.23],[115.53,650.46],[9.55,620.82],[-41.27,602.31],[-46.82,598.07],[-51.57,589.25],[-52.66,581.36],[-50.08,572.68],[-46.14,567.6],[-37.74,559],[6.35,529.58],[12,528.37],[18.16,528.88],[24.93,530.18],[32.63,533.42],[59.2,549.74],[69.97,555.94],[82.23,559.54],[131.43,565.91],[138.04,566.06],[144.59,564.29],[150.11,561.2],[178.81,542.52],[183.89,537.94],[185.41,533.36],[185.62,527.26],[183.06,521.23],[176.72,516.91],[54.74,468.68],[2.73,445.88],[-7.52,436.6],[-15.45,425.63],[-20.51,415.64],[-25.04,405.24],[-31.87,384.64],[-37.74,360.6],[-37.87,349.42],[-34.12,335.87],[-27.78,322.81],[-.56,270.14],[6.32,261.33],[14.42,254.23],[31,243.13],[47.43,233.56],[65.25,226.84],[85.74,220.7],[106.08,217.93],[120.92,217.52],[135.56,223.2],[237.97,252.98],[313.47,270.66],[322.22,271.67],[330.02,269.61],[338.87,265.17],[345.31,259.53],[352.67,249.62],[360.95,237.16],[367.42,226.13],[470.06,33.9],[474.16,20.78],[473.17,12.24],[470.11,4.63],[464.73,1.54],[457.95,.24],[450.28,-.34],[316.02,-1.61]]},{name:"Ciudad de M\xE9xico",id:"mx-1962",points:[[0,0],[-361.47,1.62],[-478.58,3.02],[-601.23,9.48],[-660.63,10.58],[-814.24,10.93],[-1082.24,9.59],[-1137.9,6.46],[-1147.66,4.16],[-1153.14,.68],[-1156.59,-5.66],[-1158.1,-11.73],[-1157.51,-77.97],[-1159.58,-83.51],[-1163.43,-88.23],[-1193.19,-99.22],[-1201.79,-102.25],[-1207,-108.34],[-1207.9,-114.61],[-1208.19,-155.83],[-1204.76,-193.33],[-1196.29,-230.43],[-1185.45,-264.27],[-1094.2,-485.58],[-982.15,-732.62],[-975.13,-749.44],[-975.22,-758.96],[-978.2,-766.49],[-983.38,-771.58],[-1030.15,-791.8],[-1035.01,-795.37],[-1036.59,-801.98],[-1034.4,-808.12],[-1027.98,-815.88],[-956.08,-888.08],[-948.6,-892.85],[-941.99,-894.8],[-935.57,-893.59],[-919.49,-886.36],[-916.11,-880.57],[-914.33,-868.15],[-910.11,-575.85],[-908.33,-567.13],[-903.42,-559.43],[-896.94,-553.4],[-887.44,-548.48],[-840.65,-528.15],[-823.28,-516.4],[-812.71,-508.38],[-800.95,-492.12],[-787.37,-467.6],[-775.39,-453.5],[-762.72,-444.22],[-749.35,-438.17],[-731.69,-433.29],[-595.98,-432.09],[-580.57,-429.58],[-570.31,-423.09],[-565.21,-418.55],[-560.54,-411.82],[-535.67,-360.99],[-528.67,-351.34],[-518.65,-342.79],[-495.3,-332.91],[-389.39,-294.13],[-359.34,-286.32],[-316.8,-282.32],[19.54,-281.8],[26.65,-280.24],[30.88,-276.58],[34.96,-270.32],[36.84,-261.62],[54.44,-177.91],[69.56,-120.41],[73.01,-114.07],[78.57,-110.04],[85.76,-107.93],[94.23,-110.15],[102.28,-119.83],[111.5,-139.09],[117.51,-145.22],[125.07,-149.44],[134.27,-150.31],[145.43,-147.09],[158.51,-143.13],[170.76,-141.18],[227.51,-143.03],[237.19,-141.27],[242.07,-138.27],[246.68,-131.98],[248.27,-125.36],[246.93,-108.8],[241.97,-86.45],[234.01,-67.25],[221.68,-43.85],[205.89,-26.78],[184.79,-12.1],[164.72,-3.51],[144.54,-.06],[114.53,.54]]},{name:"Las Vegas",id:"us-2023",points:[[0,0],[-82.51,-.1],[-99.91,-.2],[-115.94,2.91],[-130.27,11.93],[-136.81,27.21],[-136.33,42.23],[-128.41,62.97],[-117.66,79.89],[-104.16,93.41],[-88.36,103.2],[-44.9,116.8],[5.77,120.04],[21.85,124.32],[47.06,142.52],[57.69,154.99],[69.94,183.75],[74.04,202.02],[74.48,222],[65.79,263.5],[50.99,290.3],[-583.58,863.62],[-596.76,868.27],[-608.48,864.91],[-723.41,730.6],[-758.87,691.21],[-782.04,674.79],[-796.67,672.82],[-840.16,669.67],[-864.29,672.31],[-887.39,678.46],[-906.53,685.06],[-927.81,697.74],[-951.61,714.58],[-963.75,726.57],[-961.87,737.83],[-947.01,758.88],[-945.28,769.32],[-949.01,782.94],[-960.8,797.49],[-971.83,805.38],[-1020.3,815.28],[-1031.67,819.63],[-1053.29,824.95],[-1066.25,841.5],[-1062.79,865.37],[-1041.07,896.14],[-860.2,1110.3],[-802.69,1197.66],[-792.29,1234.17],[-796.2,1288.2],[-823.04,1355.41],[-877.06,1469.78],[-880.93,1515.86],[-875.94,1555.62],[-862.89,1588.94],[-840.63,1639.47],[-809.94,1691.97],[-803.04,1696.74],[-793.41,1698.6],[-774.15,1689.63],[-759.63,1684.99],[-628.34,1651.07],[-549.11,1632.16],[-508.59,1622.98],[-468.7,1615.08],[-399.04,1600.72],[-312.85,1573],[-253.21,1545.86],[-185.3,1513.89],[-137.32,1490.29],[-91.88,1464.17],[-47.37,1435.99],[15.6,1392.13],[50.32,1364.26],[91.46,1330.81],[198.03,1234.78],[258.94,1179.93],[305.22,1138.44],[555.94,931.55],[682.9,823.5],[745.13,768.31],[822.17,704.15],[824.46,694.58],[821.33,687.06],[808.83,673.49],[803.67,659.87],[806.23,616.63],[799.86,586.48],[781.39,555.21],[680.8,437.03],[544.15,286.94],[433.97,161.47],[378.96,101.24],[327.65,57.49],[271.34,14.1],[253.06,6.03],[236.45,1.15],[220.39,-.27]]},{name:"Lusail",id:"qa-2004",points:[[0,0],[-319.85,-.56],[-444.31,-.21],[-464.08,-6.53],[-481.36,-18.98],[-492.05,-33.6],[-496.76,-49.95],[-497.39,-71.43],[-490.07,-91.61],[-477.24,-107.4],[-322.07,-197.02],[-311.45,-207.88],[-301.56,-224.5],[-296.56,-247.09],[-302.59,-270.86],[-313.67,-288.66],[-328.68,-299.75],[-447.22,-360.92],[-462.09,-371.6],[-473.15,-383.93],[-482.73,-397.6],[-488.45,-412.79],[-595.07,-720.84],[-597.85,-736.12],[-593.42,-754.94],[-586.03,-771.34],[-573.11,-785.03],[-558.91,-793.48],[-473.4,-820.58],[-458.42,-820.64],[-441.11,-814.87],[-427.74,-806.73],[-416.44,-795.52],[-408.93,-780.59],[-340.89,-581.14],[-333.92,-570.26],[-323.31,-563.97],[-312.17,-561.6],[-301.77,-563.84],[-291.13,-569.7],[-282.68,-581.19],[-280.44,-591.21],[-279.37,-605.28],[-246.72,-870.43],[-240.45,-885.51],[-228.29,-901.67],[-213.53,-912.76],[-195.62,-917.92],[-177.06,-916.93],[-161.05,-911.76],[-148.46,-904.5],[-138.6,-893.63],[-129.41,-876.98],[-126.54,-865.74],[-122.04,-841.23],[-110.79,-810.49],[-97.71,-782.85],[-81.75,-757.03],[-60.44,-731.57],[-45.22,-715.36],[-16.25,-691.03],[-5.33,-677.98],[1.36,-662.26],[3.32,-648.22],[1.97,-631.58],[-35.95,-491.5],[-35.53,-477.17],[-32.75,-464.85],[-23.23,-453.37],[-12.51,-444.98],[6.44,-437.4],[31.39,-441.19],[67.31,-451.45],[113.86,-472.12],[155.28,-497.65],[189.42,-527.98],[218.15,-561.29],[241.58,-596.37],[259.84,-638.73],[340.88,-834.65],[353.76,-849.62],[373.77,-864.08],[393.5,-872.78],[420.33,-876.33],[523.4,-875.48],[539.02,-871.44],[551.47,-864.6],[563.45,-855.52],[575.15,-837.5],[645.71,-712.12],[649.12,-699.34],[648,-683.81],[644.81,-668.86],[634.63,-651.95],[475.17,-463.1],[466.87,-448],[463.06,-430.55],[464.74,-413.03],[470.9,-397.94],[676.62,-92.35],[683.8,-72.95],[684.71,-54.95],[677.2,-33.74],[667.45,-19.89],[653.46,-8.83],[632.66,-1.17]]},{name:"Yas Marina",id:"ae-2009",points:[[0,0],[-241.28,-.81],[-254.36,1.62],[-265.12,10.08],[-273.5,22.67],[-276.56,35.89],[-275,50.42],[-259.39,216.52],[-255.32,234.98],[-248.21,249.16],[-235.12,263.61],[-223.57,271.48],[-159.32,301.63],[-138.57,316.03],[-123.53,329.63],[-110.49,345.87],[-101.02,360.71],[-94.15,372.96],[-87.33,398.73],[-86.2,417.78],[-88.7,438.01],[-96.12,461.36],[-107.2,485.43],[-132.79,547.08],[-145.26,593.65],[-150.54,627.25],[-151.58,656.85],[-153.89,809.51],[-154.7,905.79],[-153.82,917.09],[-152.75,926.3],[-146.91,936.39],[-136.19,948.05],[-129.23,951.59],[-120.95,953.63],[-112.76,953.43],[-103.69,951.22],[-96.38,945.64],[-91.65,940.14],[-85.34,930.73],[-64.58,889.1],[-41.8,827.85],[125.56,491.77],[190.71,361.7],[226.89,289.11],[254.29,232.75],[284.46,162.24],[345.5,33.16],[402.69,-82.81],[409.03,-94.01],[411.47,-102.73],[410.98,-108.05],[407.19,-113.83],[397.03,-115.57],[358.69,-116.31],[350.38,-117.46],[344.79,-126.4],[334.64,-210.56],[332.35,-226.42],[323.52,-261.97],[314.56,-287.82],[293.38,-330],[268.04,-369.3],[234.53,-407.16],[90.95,-556.46],[58.35,-591.28],[32.3,-615.92],[-2.87,-646.18],[-33.34,-669.87],[-83.3,-703.07],[-129.18,-731.8],[-197.16,-776.23],[-226.54,-793.06],[-244.04,-795.59],[-263.06,-794.43],[-281.33,-787.01],[-291.54,-779.59],[-298.73,-771.87],[-306.48,-760.08],[-311.59,-748.27],[-315.17,-737.14],[-316.19,-718.04],[-314.29,-703.8],[-310.72,-689.78],[-304.46,-676.83],[-294.75,-664.53],[-282.13,-653.27],[-268.32,-644.76],[-247.34,-638.72],[-79.53,-601.57],[-59,-595.93],[-50.26,-592.71],[-41.23,-587.99],[42.04,-518.51],[50.28,-510.32],[55.39,-501.56],[59.65,-483.75],[67.12,-381.74],[64.64,-374.14],[59.01,-369.56],[51.32,-368.5],[-25.89,-367.69],[-35.32,-365.2],[-41.43,-363.02],[-48.29,-357.71],[-55.86,-347.25],[-59.19,-333.51],[-68.9,-264.96],[-65.03,-252.46],[-59.2,-244.5],[-49.44,-239.12],[-35.76,-234.09],[-23.68,-230.73],[-7.35,-227.91],[9.03,-226.87],[170.28,-229.22],[184.03,-228.32],[201.25,-225.26],[217.75,-219.95],[228.82,-214.5],[235.55,-206.41],[242.37,-196.74],[274.8,-112.18],[292.2,-72.97],[295.43,-61.68],[296.77,-47.07],[296.19,-34.85],[294.39,-20.34],[290.61,-10.8],[283.82,-4.47],[276.12,-1.85],[259.2,-1.17]]},{name:"Imola",id:"it-1953",points:[[0,0],[-32.67,-.21],[-236.78,-42.42],[-309.57,-49.56],[-351.96,-49.7],[-564.45,-29.14],[-668.72,-3.7],[-681.64,4.95],[-687.8,12.67],[-689.58,19.8],[-696.99,53.09],[-702.57,63.7],[-715.49,72.8],[-811.21,122.3],[-825.44,138.42],[-977.68,523.11],[-979.44,533.35],[-979.11,545.8],[-962.27,605.28],[-962.2,614.73],[-967.45,626.33],[-973.37,634.27],[-1155.79,792.36],[-1160.98,801.41],[-1162.82,812.09],[-1160.42,823.53],[-1153.55,837.15],[-1144.73,844.54],[-1134.75,847.47],[-1119.46,847.14],[-823.77,806.63],[-790.09,804.05],[-740.27,806.47],[-704.15,811.43],[-654.92,820.41],[-604.43,829.27],[-578.26,834.2],[-561.79,830.74],[-549.33,824.43],[-533.27,808.63],[-517.23,779.16],[-492.75,716.83],[-487.13,689.55],[-485.52,658.63],[-490.61,627.2],[-527.94,456.92],[-527.54,446.24],[-522.53,433.97],[-501.73,400.8],[-474.56,357.91],[-466.54,353.73],[-455.87,352.54],[-448.44,355.71],[-407.61,371.76],[-395.09,373.34],[31.67,367.46],[37.18,369.76],[42.61,382.39],[46.68,393.48],[51.32,396.23],[60.32,396.38],[230.22,325.1],[251.65,312.94],[322.28,263.5],[362.64,226.3],[401.71,186.54],[497.11,91.79],[516.44,77.86],[537.48,67.37],[662.79,10.75],[672.21,1.46],[673.45,-13.12],[670.82,-24.66],[632.32,-104.44],[623.42,-111.93],[613.68,-114.86],[600.05,-115.32],[589.16,-112.46],[420.65,-47.2],[360.82,-23.63],[328.25,-11.61],[299.85,-4.96],[280.68,-1.37]]},{name:"Hockenheim",id:"de-1932",points:[[0,0],[-135.18,.87],[-257.95,6.05],[-266.02,3.52],[-272.53,-2.47],[-314.96,-52.21],[-333.68,-75.19],[-350.05,-97.91],[-363.2,-120.13],[-373.57,-140.92],[-389.61,-177.89],[-417.3,-254.47],[-505.93,-492.23],[-506.04,-500.45],[-503.13,-510.04],[-496.23,-515.84],[-485.36,-520.12],[-467.59,-522.03],[-447.52,-520],[-432.3,-514.08],[-412.13,-503.83],[-400.56,-500.09],[-389.99,-497.88],[-373.54,-498.09],[-360.45,-500.81],[-344.83,-509.02],[-304.14,-535.25],[-262.7,-564.04],[-221.82,-595.53],[-184.42,-625.7],[-157.8,-649.21],[-127.23,-679.87],[-99.62,-711.55],[-76.71,-739.69],[-48.43,-778.65],[-30.45,-806.33],[-11.01,-839.06],[3.29,-867.57],[19.5,-905.66],[33.36,-944],[44.07,-984.27],[53.31,-1030.99],[64.6,-1120.81],[91.49,-1420.88],[93.91,-1429.74],[99.22,-1435.82],[107,-1437.31],[113.69,-1435.53],[118.46,-1430.79],[120.92,-1423.86],[137.59,-1295.6],[173.06,-1027.61],[171.83,-1010.49],[165.52,-993.89],[29.29,-783.64],[24.59,-773.94],[27.01,-764.6],[37.48,-754.76],[56.8,-744.03],[82.81,-733.78],[106.09,-730.2],[130.13,-731.5],[153.96,-736.21],[166.34,-736.45],[177.69,-733.3],[187.13,-728.73],[195.76,-721.23],[206.3,-707.96],[213.7,-694.35],[218.75,-679.45],[224.82,-652.08],[244.48,-509.51],[265.79,-341.23],[266.27,-326.6],[264.3,-311.78],[259.65,-299.64],[251.87,-287.15],[244.01,-277.04],[233.86,-268.12],[221.47,-260.7],[205.49,-254.04],[180.99,-248.19],[-9.85,-198.88],[-21.1,-193.82],[-30.51,-186.4],[-36.49,-176.36],[-40.63,-165.5],[-40.66,-154.44],[-37,-144.09],[-31.29,-134.13],[-22.85,-126.24],[-12.61,-120.79],[.15,-116.96],[66.89,-107.7],[78.57,-107.79],[91.87,-109.92],[105.28,-115.88],[115.77,-124.23],[135.96,-143.17],[147.6,-151.36],[159.79,-156.06],[175.63,-159.87],[230.85,-169.04],[244.63,-168.6],[253.58,-166.61],[261.73,-161.7],[269.65,-155.03],[275.18,-143.7],[279,-127.53],[288.96,-69.57],[289.85,-50.94],[286.87,-39.93],[281.41,-28.66],[272.22,-16.85],[258.79,-8.55],[242.69,-2.92],[224.25,.12],[204.98,1.3]]},{name:"N\xFCrburgring",id:"de-1927",points:[[0,0],[-397.29,1.48],[-478.24,.31],[-513.06,-4.37],[-546.43,-9.48],[-618.31,-23.32],[-628.4,-31.15],[-630.97,-39.91],[-626.7,-49.83],[-614.6,-58],[-586.21,-74.38],[-557.12,-84.34],[-504.22,-99.35],[-494.58,-105.89],[-484.75,-116.51],[-477.02,-131.16],[-474.19,-149.17],[-475.06,-163.81],[-479.59,-178.04],[-488.13,-191.1],[-495.85,-198.27],[-547.55,-237.09],[-573.62,-252.22],[-597.63,-264.79],[-619.29,-270.08],[-633.44,-270.78],[-643.63,-267.01],[-654.3,-256.76],[-662.34,-244.49],[-661.96,-226.87],[-653.46,-211.16],[-630.85,-190.51],[-619.47,-178.05],[-615.88,-167.79],[-616.92,-153.66],[-624.48,-143.58],[-648.13,-123.69],[-684.38,-95.33],[-746.25,-52.24],[-777.96,-30.68],[-805.42,-12.42],[-825.12,-1.34],[-896.63,34.07],[-964.16,69.55],[-985.46,80.12],[-994.48,87.14],[-1002.75,94.12],[-1010.54,106.33],[-1015.48,118.41],[-1018.77,132.48],[-1018.54,148.06],[-1016.57,157.32],[-1004.3,192.5],[-989.16,234.06],[-987.13,248.45],[-989.79,259.99],[-994.02,268.37],[-1001.34,276.31],[-1006.31,279.83],[-1018.5,286.48],[-1036.1,286.08],[-1090.36,269.02],[-1163.73,248.15],[-1200.7,240.19],[-1238.93,233.49],[-1304.9,229.9],[-1341.26,229.36],[-1379.33,233.1],[-1417.25,237.78],[-1454.45,244.77],[-1527.85,263.24],[-1545.31,263.3],[-1558.57,257.01],[-1567.13,248.67],[-1573.54,236.5],[-1575.46,222.7],[-1572.88,209.34],[-1565.42,198.06],[-1556.13,189.26],[-1543.53,183.81],[-1514.6,183.8],[-1282.49,185.33],[-1255.13,185.48],[-1241.91,182.71],[-1226.12,176.69],[-1209.83,167.38],[-1191.81,150.96],[-1179.09,132.98],[-1163.01,101.16],[-1152.68,86.94],[-1132.27,66.76],[-1112.2,54],[-900.97,-53.18],[-808.96,-99.97],[-774.09,-119.45],[-766.4,-129.86],[-761.31,-145.9],[-760.8,-154.41],[-763.13,-162.61],[-811.44,-289.42],[-812.74,-308.13],[-809.53,-322.12],[-802.3,-335.37],[-788.77,-350.16],[-777.28,-357.22],[-761.82,-362.3],[-734.37,-365.55],[-569.52,-380.13],[-405.61,-395.19],[-391.25,-393.49],[-373.66,-390.57],[-353.39,-383.21],[-285.13,-344.88],[10.39,-169.95],[16.13,-169.84],[21.07,-174.02],[26.56,-183.65],[33.78,-194.7],[41.87,-199.49],[57.75,-195.29],[115.51,-173.28],[147.25,-155.26],[251.92,-89.3],[264.22,-76.86],[269.86,-59.93],[268.97,-42.33],[264.71,-29.72],[258.29,-20.07],[246.25,-8.36],[231.19,-.97],[3.62,.02],[3.62,.02]]},{name:"Portim\xE3o",id:"pt-2008",points:[[0,0],[-317.59,.65],[-392.9,-.33],[-401.84,-2.18],[-408.64,-9.04],[-415.01,-20.57],[-418.88,-33.95],[-443.43,-99.62],[-458.9,-145.14],[-458.91,-159.07],[-455.37,-168.92],[-390.42,-282.15],[-382.42,-287.03],[-374.92,-287.8],[-368.4,-286.74],[-361.32,-282.48],[-356.05,-273.12],[-335.33,-191.86],[-329.64,-178.78],[-319.49,-166.34],[-312.62,-161.31],[-300.81,-154.2],[-279.94,-149.63],[222.9,-148.15],[245.69,-149.01],[255.56,-155.56],[258.51,-164.94],[256.05,-175.61],[248.78,-183.62],[231.28,-190.26],[99.19,-244.21],[72.57,-254.04],[40.08,-259.58],[16.34,-259.45],[-5.92,-256.41],[-153.43,-226.02],[-168.63,-226.65],[-183.62,-232.74],[-195.76,-241.51],[-208.56,-257.95],[-254.97,-327.56],[-255.85,-336.11],[-254.72,-345.19],[-248.37,-357.55],[-238.06,-365.99],[-227.6,-368.59],[65.01,-328.07],[78.33,-326.97],[95.9,-328.98],[110.1,-331.69],[130.07,-341.58],[150.32,-358.03],[260.77,-475.13],[275.11,-483.52],[298.07,-491.34],[333.87,-494.43],[347.63,-492.47],[357.66,-487.17],[363.58,-480.48],[368.87,-469.63],[371.1,-309.37],[373.45,-298.35],[380.71,-281.5],[392.49,-262.32],[409.13,-245.97],[430.37,-234.28],[542.86,-182.51],[554.26,-180.77],[564.17,-184.26],[576.34,-191.16],[582.27,-204.84],[583.28,-217.09],[580.73,-223.45],[496.67,-347.03],[493.77,-362.16],[494.86,-377.06],[504.3,-393.69],[521.55,-404.55],[539.21,-410.87],[550.9,-412.09],[573.59,-410.22],[585.73,-406.24],[599.12,-399.41],[611.38,-388.67],[631.43,-362.94],[715.75,-238.27],[726.81,-213.4],[733.5,-192.19],[736.2,-176],[737.58,-151.63],[735.49,-129.64],[727.98,-103.33],[718.81,-83.67],[707.25,-64.52],[691.71,-46.79],[673.94,-29.72],[652.85,-17.58],[632.57,-8.24],[606.27,.37],[10.28,.03]]},{name:"Sepang",id:"my-1999",points:[[0,0],[-300.09,.74],[-313.7,-1.46],[-325.58,-8.62],[-333.38,-18.24],[-337.05,-30.75],[-336.51,-44.48],[-330.39,-58.43],[-317.93,-68.33],[-301.85,-72.04],[-283.81,-66.94],[-250.75,-52.09],[-239.22,-53.06],[-228.86,-61.78],[-224.84,-73.12],[-226.72,-88.6],[-235.65,-104.86],[-256.59,-135.08],[-265.04,-153.19],[-269.81,-174.23],[-271.25,-195.12],[-269.39,-218.52],[-259.16,-275.68],[-247.95,-302],[-231.5,-328.46],[-215.73,-345.09],[-192.04,-363.3],[-167.63,-376.68],[-142.61,-383.69],[-2.54,-417.29],[102.84,-449.32],[173.58,-473.45],[219.25,-489.91],[234.98,-494.88],[246.33,-493.53],[255.66,-486.57],[258.21,-473.92],[268.78,-366.56],[276.03,-311.11],[287.11,-243.7],[297.01,-217.25],[308.92,-197.97],[330.44,-177.82],[352.23,-163.86],[374.42,-156.43],[396.55,-153.67],[422.15,-155.51],[448.8,-163.5],[468.18,-175.17],[507.03,-210.62],[525.43,-219.81],[553.81,-227.1],[577.4,-226],[600.35,-221.06],[618.51,-211.84],[634.24,-197.15],[816.54,47.09],[816.75,58.32],[811.1,70.64],[770.87,144.41],[760.03,150.77],[747.65,152.67],[563.76,148.68],[390.28,155.07],[294.82,163.01],[285.3,169.58],[281.47,181.38],[288.35,195.48],[352.55,237.92],[366.06,253.88],[374.6,276.55],[377.98,299.7],[374.62,332.09],[368.02,359],[359.83,385.12],[341.1,417.84],[314.36,450.69],[300.56,457.92],[287.8,459.02],[273.76,455.23],[262.97,446.93],[66.74,257.46],[52.48,250.88],[33.68,248.27],[12.61,251.81],[-67.06,284.89],[-88.01,289.67],[-112.57,291.04],[-133.88,289.12],[-173.07,278.78],[-199.25,265.47],[-215.7,250.16],[-236.77,217.38],[-243.2,193.55],[-243.29,179.32],[-232.19,164.21],[-210.4,157.17],[634.57,70.68],[647.33,61.15],[657.66,41.75],[654.58,24.63],[640.69,7.75],[616.15,1.9]]},{name:"Estambul",id:"tr-2005",points:[[0,0],[-232.23,3.18],[-251.31,7.54],[-262.66,21.59],[-263.1,34.93],[-261.01,97.3],[-258.96,130.28],[-263.77,153.53],[-276.52,185.61],[-304.07,217.14],[-343.77,242.06],[-418.86,267.73],[-460.85,275.78],[-512.33,281.86],[-603.94,280.33],[-660.82,271.29],[-692.37,265.11],[-735.81,249.4],[-755.87,248.1],[-778.99,253.22],[-803.3,269.13],[-818.42,290.59],[-827.65,312.71],[-833.15,387.61],[-838.6,401.86],[-850.81,409.24],[-866.51,405.99],[-912.81,390.37],[-954.86,381.67],[-978.61,382.79],[-990.92,392.31],[-996.02,405.72],[-997.65,472.32],[-993.09,488.18],[-980.71,502.46],[-657.16,760.77],[-637.87,782.87],[-633.08,800.93],[-637.06,816.84],[-644.39,829.79],[-656.89,838.58],[-691.11,850.74],[-718.4,851.47],[-740.83,848.31],[-847.03,805.28],[-933.89,764.99],[-977.23,742.14],[-998.79,732.67],[-1013.94,733.41],[-1094.18,758.13],[-1105.63,768.51],[-1143.06,833.28],[-1146.33,850.71],[-1143.05,867.78],[-1125.09,920.45],[-1106.4,953.8],[-1076.33,997.93],[-1060.53,1009.4],[-1034.93,1016.86],[-998.48,1019.73],[-512.35,978.58],[-482.64,969.47],[-470.98,959.36],[-469.01,943.14],[-480.2,912.71],[-486.71,887.57],[-481.41,861.91],[-242.09,440.57],[-219.21,421.17],[-185.22,400.54],[472.07,202.97],[485.45,193.68],[491.1,178.45],[491.4,163.26],[482.27,145.32],[470.3,137.83],[430.32,132.86],[420.41,125.8],[416.56,116.47],[421.79,98.31],[447.09,32.62],[448.13,19.29],[440.71,8.53],[427.4,5.78]]},{name:"Paul Ricard",id:"fr-1969",points:[[0,0],[-303.67,.01],[-459.31,-1.01],[-467.07,1.54],[-472.5,6.37],[-475.2,12.35],[-474.95,18.18],[-472.34,24.04],[-434.74,76.66],[-428,88.61],[-425.87,96.24],[-425.29,105.74],[-425.75,118.7],[-428.93,133.58],[-435.16,147.57],[-444.11,159.7],[-455.35,169.52],[-469.42,178.97],[-484.83,184.11],[-498.86,185.54],[-512.62,184.11],[-540.72,179.03],[-566.13,176.66],[-593.21,176.81],[-619.55,180.34],[-643.62,186.05],[-666.9,195.22],[-688.84,205.34],[-711.61,220.01],[-734.2,237.2],[-750.3,253.38],[-764.73,271.08],[-777.88,290.33],[-790.09,310.83],[-798.69,330.54],[-803.82,343.69],[-809.06,354.26],[-815.2,362.85],[-822.95,369.45],[-832.65,374.17],[-844.18,375.67],[-855.83,374.73],[-865.22,371.93],[-872.67,367.65],[-880.73,361.89],[-890.12,352.64],[-900.04,339.61],[-905.07,328.3],[-908.66,316.47],[-910.96,303.1],[-911.5,292.86],[-911.25,216.76],[-912.05,190.33],[-914.51,162.52],[-919.48,131.28],[-923.96,114.24],[-927.7,104.63],[-932.28,96.2],[-939.18,89.55],[-946.96,84.83],[-955.84,81.08],[-968.46,78.08],[-982.27,77.39],[-999.8,78.26],[-1016.1,81.42],[-1030.57,87.12],[-1042.2,94],[-1052.6,102.62],[-1061.85,113.58],[-1069.37,125.18],[-1076.15,137.63],[-1080,148.55],[-1082.75,159.18],[-1083.44,170.21],[-1083.86,182.43],[-1081.48,195.89],[-1079.29,206.69],[-1074.88,217.2],[-1069.36,226.86],[-1063.67,235.14],[-929.58,409.71],[-920.34,421.86],[-912.61,430.41],[-904.71,437.7],[-892.05,446.41],[-878.53,455.31],[-866.59,460.79],[-852.76,465.39],[-836.99,468.66],[-819.78,471.39],[-803.08,471.84],[-789.1,471.14],[-776.79,469.06],[-765.47,466.33],[-676.15,440.65],[-570.59,409.19],[-469.42,378.41],[-349.17,341.66],[-241.51,309.87],[-227.65,306.6],[-213.95,304.72],[-107.27,299.44],[-87.9,298.56],[-76.69,300.67],[-33.53,316.01],[-24.38,316.89],[-13.23,315.69],[-4.59,311.07],[1.11,306.73],[5.03,299.12],[7.18,291.61],[14.87,246.11],[17.46,237.56],[23.05,231.34],[30.86,227.36],[128.7,197.72],[438.12,104.25],[563.48,66.97],[936.64,-46.02],[1023.84,-72.19],[1033.27,-74.04],[1042.54,-73.81],[1048.75,-71.96],[1056.03,-69.65],[1064.64,-66.26],[1072.08,-61.98],[1115.1,-37.3],[1124.7,-33.4],[1134.99,-28.62],[1147.87,-25.26],[1160.97,-20.67],[1172.18,-18.7],[1192.4,-16.85],[1210.8,-16.43],[1225.95,-18.02],[1241.71,-22.03],[1254.62,-27.23],[1262.15,-31.7],[1268.84,-38.76],[1274.65,-47.1],[1277.84,-55.55],[1279.87,-65.64],[1280.13,-72.41],[1278.27,-79.69],[1255.9,-146.42],[1252.44,-154.99],[1249.88,-158.36],[1244.81,-161.79],[1238.82,-162.55],[1232.23,-160.06],[1222.14,-151.82],[1190.61,-118.58],[1180.26,-110.7],[1168.96,-104.06],[1157.32,-101.08],[1147.32,-101.46],[1137.5,-103.22],[1130.34,-106.32],[1121.89,-111.1],[1116.27,-116.06],[1112.04,-120.82],[1107.75,-128.07],[1095.59,-151.17],[1091.74,-156.22],[1086.46,-160.74],[1080.35,-164.08],[1072.58,-164.75],[1061.2,-165.33],[1001.08,-158.51],[953.04,-151.64],[912.57,-141.29],[877.14,-132.11],[857.89,-128.81],[836.93,-125.32],[812.57,-124.01],[780.67,-122.14],[735.57,-123.39],[700.95,-122.81],[676.63,-126.16],[642.94,-131.47],[630.4,-131.17],[614.54,-129.04],[555.63,-120.48],[539.16,-115.93],[528.59,-109.15],[520.34,-100.91],[513.65,-90.63],[509.42,-78.73],[508.11,-68.49],[508.31,-55.48],[508.07,-44.79],[505.32,-34.02],[500.35,-26.31],[493.6,-19.21],[483.63,-11.62],[472.67,-4.54],[461.25,-.47],[452.65,.05],[387.06,-.17],[300.17,-.71],[203.41,.94],[108.37,.02]]},{name:"Magny-Cours",id:"fr-1960",points:[[0,0],[-196.55,.67],[-218.62,9.11],[-233.28,18.31],[-269.81,61.36],[-314.67,117.99],[-318.81,131.15],[-324.99,161.85],[-339.94,191.54],[-354.94,208.36],[-363.8,215.04],[-385.85,228.01],[-408.38,233.55],[-429.74,234.52],[-446.93,233.08],[-469.58,225.82],[-489.88,213.13],[-505.52,199.69],[-519.57,178.64],[-526.13,158.96],[-528.18,141.37],[-526.04,115.46],[-507.44,38.08],[-493.67,-5.39],[-479.57,-36.19],[-466.94,-58.45],[-320.87,-264.64],[-304.34,-285.16],[-270.28,-321.31],[-239.66,-348.39],[37.03,-548.6],[46.93,-552.61],[55.58,-547.89],[58.17,-540.31],[55.42,-530.54],[6.82,-447.58],[-89.52,-358.12],[-102.8,-346.68],[-263.55,-137.37],[-270.02,-131.86],[-280.67,-129.31],[-307.35,-127.26],[-322.83,-122.67],[-341.88,-110.66],[-356.36,-96.53],[-380.95,-64.45],[-408.24,-16.93],[-429.58,33.29],[-432.72,56.84],[-429.48,78.35],[-419.27,95.18],[-399.35,105.59],[-384.09,103.79],[-372.86,99.44],[-363.67,87.81],[-358.72,75.3],[-355.14,38.14],[-351.44,25.04],[-341.72,4.82],[-325.86,-16.53],[-305.93,-32.76],[-242.78,-74.8],[-225.98,-88.33],[-210.84,-102.08],[-13.76,-351.92],[-3.31,-357.32],[55.18,-366.73],[64.7,-372.31],[85.08,-395.09],[96.57,-409.94],[117.02,-441.55],[126.63,-461.87],[162.87,-550.83],[169.39,-553.76],[188.06,-546.61],[201.41,-532.61],[211.3,-514.91],[220.2,-482.92],[225.76,-450.37],[226.29,-408.35],[232.07,-257.88],[235.99,-225.11],[248.03,-178.18],[265.53,-141.52],[351.69,-8.2],[351.58,-1.24],[346.35,5.97],[314.19,19.39],[263.12,28.58],[249.67,27.05],[246.44,17.39],[244.59,7.58],[239.38,1.69],[210.29,.39]]},{name:"Mugello",id:"it-1914",points:[[0,0],[-83.25,-.18],[-155.52,-2.23],[-281.06,-16.07],[-384.06,-26.34],[-494,-25.77],[-661.26,-17.55],[-679.22,-19.84],[-691.26,-24.97],[-702.41,-31.63],[-713.98,-49.26],[-718.35,-66.6],[-716.29,-83.15],[-708.96,-98.03],[-698.47,-110.99],[-671.5,-123.89],[-640.76,-132.69],[-554.08,-153.88],[-543.58,-157.89],[-535.68,-164.16],[-527.64,-174.18],[-522.96,-186.28],[-519.62,-214.64],[-512.07,-262.35],[-504.36,-275.82],[-492.1,-286.76],[-480.66,-293.83],[-467.84,-298.89],[-451.55,-300.58],[-432.28,-298.62],[-113.1,-247.01],[-102.07,-247.92],[-92.73,-250.71],[-85.22,-254.61],[-78.07,-259.84],[-67.13,-270.72],[-38.97,-303.73],[-28.49,-312.38],[-18.15,-317.02],[-6.62,-320.09],[4.95,-320.9],[14.95,-320.04],[37.45,-315.22],[294.52,-245.46],[303.85,-241.23],[314.04,-235.09],[321.99,-227.69],[327.63,-221.1],[331.97,-212.51],[368.22,-130.14],[374.8,-120.37],[389.76,-105.23],[404.71,-95.53],[418.65,-89.16],[434.54,-85.76],[452.77,-83.94],[469.65,-84.58],[591.8,-94.85],[609.86,-96.38],[628.21,-96.45],[648.95,-93.12],[664.56,-88.72],[681.8,-79.88],[695.72,-70.59],[709.16,-55.3],[719.13,-39.33],[726.12,-21.58],[731.45,4.11],[733.74,16.25],[734.52,30.47],[729.09,119.53],[726.86,135.45],[719.16,154.36],[710.34,168.06],[698.18,182.21],[680.81,193.96],[667.03,200.15],[639.47,209.27],[390.17,268.02],[380.28,269.04],[365.78,267.66],[354.02,261.26],[344.49,253.87],[334.91,239.04],[310.03,185],[303.22,175.24],[294.6,167.44],[283.14,161.18],[264.11,155.68],[244.1,156.94],[-60.28,200.93],[-75.25,202.03],[-93.6,199.13],[-109.12,193.02],[-120.6,184.83],[-130.04,173.01],[-135.91,159.67],[-139.24,141.95],[-136.33,122.12],[-128.56,105.82],[-117.98,94.93],[-101.46,84],[-84.43,79.07],[-61.23,77.87],[-17.71,84.75],[63.75,106.45],[74.33,106.43],[85.71,104.92],[98.77,100.38],[156.66,74.47],[167.07,72.69],[188.75,75.16],[568.1,159.08],[580.34,158.68],[596.51,158.35],[608.27,155.26],[629.73,145.28],[640.45,136.08],[652.63,119.28],[658.64,102.02],[660.01,78.23],[655.38,63.02],[643.74,42.53],[628.12,26.72],[608.59,14.96],[583.06,5.27],[547.56,-.29],[379.18,-.78]]},{name:"Estoril",id:"pt-1972",points:[[0,0],[-431.76,-.28],[-441.47,-4.02],[-449.38,-14.45],[-451.66,-25.64],[-448.51,-38.6],[-409.75,-95.86],[-384.16,-179.64],[-367.44,-245.38],[-359.7,-260.83],[-349.98,-269.41],[-333.38,-275.16],[-241.44,-287.86],[-138.63,-297.04],[-124.91,-293.72],[-113.77,-283.77],[-108.47,-267.59],[-110.21,-250.69],[-119.38,-235.3],[-134.53,-224.94],[-165.94,-214.56],[-276.87,-193.25],[-289.11,-186.3],[-298.93,-179.36],[-307.13,-165.19],[-308.12,-149.44],[-305.48,-137.72],[-296.21,-122.63],[-282.19,-113.89],[-265.56,-110.6],[-251.28,-112.21],[-13.47,-166.46],[-2.04,-166.78],[11.64,-163.54],[475.4,-48.46],[490.99,-48.87],[501.43,-53.61],[511.41,-61.62],[520.21,-76.15],[523.21,-88.04],[522.33,-106.24],[517.92,-123.52],[510.55,-139.76],[501.64,-151.82],[488.11,-163.97],[473.97,-171.87],[135.8,-258.56],[125.51,-265.82],[115.99,-278.4],[111.97,-289.5],[110.03,-303.03],[112.43,-314.55],[118.28,-328.84],[129.39,-341.93],[143.01,-353.68],[330.41,-467.16],[343.01,-472.48],[356.29,-475.73],[371.51,-476.67],[390.27,-470.08],[410.93,-457.09],[456.04,-412.35],[505.06,-353.68],[517.94,-323.04],[526.5,-259.33],[533.41,-242.98],[545.59,-232.4],[566.85,-228.73],[635.32,-234.26],[658.53,-229.38],[683.9,-216.64],[703.28,-201.68],[721.24,-174.44],[728.41,-148.57],[730.35,-116.54],[724.33,-87.47],[712.18,-60.98],[698.25,-40.94],[674.71,-21.91],[653.98,-10.41],[627.03,-1.96],[598.55,.04]]},{name:"Buenos Aires",id:"ar-1952",points:[[0,0],[-276.07,-.97],[-346.41,-5.96],[-362.02,-14.1],[-371.09,-33.12],[-369.15,-56.94],[-358.87,-79.92],[-345.92,-92.86],[-265.12,-146.95],[-245.56,-153.81],[-216.6,-153.58],[-27.15,-120.91],[-11.4,-125.23],[-1.2,-130.04],[6.97,-139.69],[12.23,-151.7],[11.34,-170.53],[6.48,-182.64],[-3.29,-193.46],[-173.78,-287.36],[-193.29,-288.48],[-206.51,-286.18],[-227.41,-277.33],[-246.78,-260.76],[-264.25,-231.67],[-277.65,-217],[-290.02,-206.21],[-363.36,-167.46],[-387.41,-161.91],[-417.53,-166.89],[-440.52,-183.48],[-455.68,-206.82],[-460.52,-232.97],[-456.55,-259.57],[-438.33,-285.52],[-423.72,-294.16],[-36.09,-495.32],[-5.91,-502.31],[28.18,-504.06],[56.11,-500.16],[87.85,-489.74],[124.25,-468.31],[255.33,-322.18],[263.3,-302.99],[262.61,-290.16],[253.56,-275.4],[235.8,-267.86],[219.92,-268.76],[206.3,-278.34],[160.33,-331.6],[147.26,-338.13],[124.23,-342.31],[109.51,-348.51],[97.25,-362.08],[67.19,-400.12],[50,-409.63],[30.62,-410.95],[12.51,-407.16],[-57.55,-366.3],[-69.15,-353.15],[-74.25,-338.48],[-74.45,-324.11],[-68.44,-309.67],[-59.58,-296.38],[222.72,-143.76],[237.43,-143.41],[249.21,-149.06],[254.66,-159.98],[257.69,-176.13],[257.55,-197.46],[264.08,-208.77],[282.58,-212.38],[335.3,-205.47],[356.08,-200.44],[376.47,-185.33],[566.71,30.43],[573.43,43.73],[568.25,59.88],[554.04,73.33],[536.76,77.57],[521.15,74.06],[494.7,61.33],[486.9,50.63],[487.79,33.48],[483.07,23.38],[471.18,13.19],[454.88,6.62],[429.5,2.34],[351.45,-1.15]]},{name:"Kyalami",id:"za-1961",points:[[0,0],[-249.52,-.01],[-277.07,-5.35],[-600.84,-91.72],[-641.79,-97.64],[-654.96,-93.18],[-664.21,-79.71],[-664.52,-64.62],[-663.44,-56.29],[-611.68,29.99],[-607.35,46.57],[-607.12,64.41],[-634.2,136.25],[-633.67,165.54],[-620.37,230.74],[-614.54,240.84],[-603.28,249.69],[-590.72,251.83],[-452.94,235.92],[-132.51,201.77],[-105.8,203.69],[-78.19,212.75],[-51.34,227.6],[-32.17,245.21],[-16.95,267.73],[-5.86,293.97],[-2.22,318.58],[-2.73,342.74],[-43.82,526.62],[-41.1,541.42],[-35.02,555.47],[-23.7,568.02],[-7.98,575.67],[8.61,576.48],[228.78,553.24],[243.17,548.62],[254.76,541.41],[266.81,530.54],[277.22,518.87],[283.99,506.3],[292.7,477.97],[301.22,463.69],[312.84,451.86],[325.97,442.86],[342.22,434.67],[359.83,429.98],[376.76,428.18],[390.66,428.18],[414.79,433.37],[426.33,437.38],[553.25,500.5],[563.81,509.57],[622.4,562.77],[722.12,622.94],[737.35,625.9],[751.83,620.39],[761.6,610.65],[766.25,594.73],[755.94,548.79],[744.35,526.64],[728.71,512.45],[439.96,385.62],[415.76,378.2],[383.42,374.35],[351.58,376.53],[317.82,387.03],[294.75,398.94],[210.67,457.49],[171.39,477.14],[98.39,501.19],[79.08,495.7],[67.52,479.72],[66.45,456.97],[88.09,405.81],[97.02,368.93],[99.97,335.7],[99.16,279.71],[93.45,229.09],[99.82,216.74],[108.94,206.77],[260.65,41.57],[266.8,26.32],[260.81,13.54],[249.39,3.36],[225.13,.18]]},{name:"Watkins Glen",id:"us-1956",points:[[0,0],[-330.18,.7],[-344.39,-4.32],[-356.93,-17.6],[-361.63,-37.73],[-362.16,-56.91],[-334.58,-292.02],[-323.17,-323.11],[-308.26,-350.15],[-284.05,-375.62],[-255.69,-395.7],[-229.73,-408.55],[-203.41,-417.65],[-183.95,-421.85],[-122.69,-432.51],[-99.03,-441.76],[-76.13,-453.83],[-48.92,-474.4],[-26.28,-498.61],[29.8,-577.24],[62.34,-609.19],[91.9,-632.72],[122.59,-650.98],[175.6,-673.81],[219.62,-683.62],[259.38,-689.2],[1030.16,-767.69],[1049.93,-767.31],[1070.86,-762.82],[1088.63,-755.82],[1106.92,-744.58],[1122.62,-730.62],[1138.5,-709.03],[1148.58,-684.83],[1152.69,-661.87],[1153.35,-635.8],[1147.7,-611.35],[1135.51,-586.7],[1118.59,-564.86],[929.68,-386.52],[919.77,-366.05],[916.35,-349.39],[918.21,-325.37],[930.25,-298.43],[944.32,-283.87],[962.59,-272.87],[976.44,-268.15],[1007.65,-267.48],[1314.33,-303.87],[1330.8,-301.38],[1348.25,-294.35],[1358.47,-285.93],[1368.7,-272.5],[1375.43,-253.42],[1375.93,-233],[1369.38,-213.58],[1358.26,-197.8],[1341.62,-184.76],[1325.33,-174.86],[1304.99,-170.68],[776.79,-89.65],[759.08,-92.39],[745.69,-101.74],[734.13,-116.81],[730.5,-132.74],[731.28,-155.46],[737.41,-181.09],[811.4,-369.68],[811.55,-388.74],[807.77,-403.43],[794.99,-420.14],[778.84,-432.67],[757.44,-440.82],[739.07,-440.15],[459.98,-355.13],[442.51,-342.93],[428.18,-328.65],[416.17,-309.69],[411.31,-289.81],[409.05,-277.42],[410.23,-59.62],[399.77,-35.66],[383.1,-18.35],[360.56,-4.09],[334.08,1.08]]},{name:"Indian\xE1polis",id:"us-1909",points:[[0,0],[-662.65,.12],[-672.77,-2.71],[-677.85,-7.76],[-680.27,-16.04],[-680.53,-35.26],[-680.11,-64.92],[-681.58,-76.61],[-685.58,-87.36],[-690.39,-96.09],[-700.33,-105.06],[-712.81,-110.89],[-724.65,-112.42],[-737.42,-111.85],[-773.82,-108.89],[-786.47,-109.02],[-798.65,-110.55],[-820.36,-116.56],[-844.41,-128.39],[-862.5,-142.1],[-872.31,-152.47],[-884.34,-168.91],[-899.53,-199.87],[-916.13,-237.26],[-918.54,-246.5],[-917.74,-258.34],[-914.22,-267.43],[-902.42,-284.42],[-886.79,-296.81],[-879.45,-300.68],[-866.98,-305.12],[-855.91,-306.32],[-824.1,-306.87],[-777.25,-306.56],[-741.68,-307.16],[-732.23,-306.1],[-719.84,-302.29],[-706.69,-295.39],[-695.85,-285.1],[-608,-159.93],[-594.56,-147.41],[-577.08,-140.04],[-567.74,-139.24],[-552.22,-141.19],[-541.58,-144.59],[-527.34,-155.24],[-518.12,-164.97],[-511.74,-175.17],[-506.47,-188.81],[-504.86,-202.04],[-505.28,-215.92],[-510.12,-233.52],[-538.52,-275.94],[-543.44,-285.64],[-545.05,-294.87],[-544.39,-303.99],[-537.75,-317.62],[-526.35,-329.17],[-506.51,-339.94],[-495.19,-343.59],[-484.35,-344.62],[49.15,-344.93],[62.16,-346.64],[65.25,-348.01],[75.21,-352.38],[86.47,-360.78],[97.2,-372.69],[100.91,-378.97],[106.87,-393.74],[109.27,-405.13],[110.51,-414.51],[108.72,-451.3],[108.32,-467.71],[110.15,-479.98],[116.34,-493.61],[121.54,-501.19],[129.37,-508.66],[136.37,-512.88],[146.67,-516.82],[157.41,-519.6],[167.61,-524.15],[175.18,-529.07],[181.41,-536.56],[185.84,-545.29],[188.66,-553.77],[189.88,-562.01],[190.26,-576.13],[185.9,-651.13],[188.73,-660.93],[195.33,-670.07],[201.98,-674.48],[210,-678.44],[236.87,-686.15],[262.56,-689.74],[277.15,-689.42],[290.58,-688.14],[349.31,-678.58],[425.9,-666.39],[442.6,-661.04],[461.11,-654.35],[485.35,-638.57],[507.51,-621.31],[523.3,-604.39],[542.15,-575.32],[555.84,-543.24],[562.21,-519.47],[566.46,-489.15],[572,-407.74],[575.6,-303.27],[576.46,-242.26],[573.59,-218.77],[568.21,-194.16],[562.67,-176.67],[558.11,-165.83],[543.68,-136.32],[532.31,-117.83],[508.63,-87.36],[488.73,-69.48],[478.25,-59.67],[460.67,-46.25],[424.2,-24.42],[387.46,-10.58],[350.11,-3.59],[329.12,-1.62],[297.41,.34]]},{name:"Jacarepagu\xE1",id:"br-1977",points:[[0,0],[-240.25,-.54],[-273.24,-4.32],[-298.38,-16.11],[-320.9,-40.17],[-334.17,-62.92],[-340.93,-89.19],[-341.07,-118.64],[-335.51,-147.22],[-317.57,-170.12],[-299.62,-189.09],[-274.99,-198.42],[-261.83,-199.83],[-129.41,-196.87],[-106.53,-205.52],[-93.01,-218.84],[-82.92,-233.73],[-78.66,-252.63],[-79,-411.56],[-85.21,-430.64],[-94.92,-444.64],[-107.32,-456.84],[-128.94,-468.2],[-148.35,-472.49],[-171.16,-473.73],[-187.95,-472.3],[-215.15,-457.22],[-366.34,-350.73],[-427.83,-287.39],[-441.45,-273.27],[-443.58,-261.8],[-442.33,-88.15],[-450.13,-70.13],[-472.47,-58.67],[-501.49,-55.38],[-535.87,-69.38],[-558.41,-77.25],[-582.16,-78.83],[-600.96,-63.79],[-614.52,-36.52],[-613.45,-8.88],[-598.41,14.77],[-577.18,31.75],[-558.69,39.19],[-384.32,74.78],[93.81,81.27],[395.49,71.06],[424.06,60.81],[447.73,44.85],[464.32,23.3],[473.95,-1.36],[480.36,-26.34],[479.84,-47.47],[477.55,-72.07],[473.51,-93.97],[462.83,-114.15],[448.22,-134.65],[429.68,-152.1],[408.04,-166.49],[375.85,-176.46],[334.44,-185.93],[302.36,-194.99],[291.73,-205.73],[279.3,-225],[277.25,-241.97],[279.84,-263.45],[306.4,-411.6],[307.57,-426.89],[307.07,-446.22],[303.06,-460.7],[295.51,-477.3],[286.22,-491.31],[274.67,-500.47],[148.23,-596.42],[133.27,-601.96],[116.99,-602.34],[97.63,-597.41],[81.4,-586.88],[65.63,-567.02],[60.94,-549.92],[57.26,-212.48],[63.87,-196.33],[75.43,-185.37],[93,-175.78],[371.09,-110.91],[387.01,-97.38],[396.74,-79],[400.88,-59.68],[394.35,-38.18],[385.2,-21.39],[368.98,-8.17],[344.86,-.63]]},{name:"Sochi",id:"ru-2014",points:[[0,0],[-199.87,-.21],[-234.25,-7.09],[-274.03,-21.28],[-310.79,-41.46],[-353.14,-76.83],[-460.08,-173.78],[-619.2,-317.4],[-788.7,-471.35],[-795.22,-484.3],[-794.53,-491.01],[-784.85,-501.23],[-771.72,-516.56],[-764.83,-531.92],[-737.31,-668.97],[-734.79,-713.41],[-744.03,-760.46],[-769.26,-808.06],[-806.4,-846.23],[-849.69,-870.77],[-895.31,-882.34],[-933.17,-882.92],[-974.44,-876.28],[-1012.57,-859.04],[-1049.74,-831.53],[-1076.2,-800.15],[-1150.72,-677.81],[-1162.25,-668.61],[-1175.09,-667.16],[-1191.65,-673.51],[-1536.57,-844.75],[-1545.52,-851.01],[-1554.56,-863.96],[-1555.11,-877.3],[-1550.88,-889.19],[-1441.75,-1057.34],[-1419.97,-1080.59],[-1399.87,-1095.81],[-1375.25,-1108.93],[-1274.4,-1149],[-1264.87,-1150.63],[-1256.88,-1146.06],[-1248.55,-1138.92],[-1068.16,-934.35],[-1062.27,-930.15],[-1054.49,-927.76],[-1046.2,-927.43],[-981.16,-949.54],[-972.06,-953.69],[-960.98,-959.7],[-952.53,-966.91],[-800.33,-1165.13],[-792.39,-1170.26],[-783.59,-1172],[-773.2,-1171.3],[-762.95,-1167.13],[-688.56,-1114.78],[-659.94,-1087.11],[-634.46,-1060.21],[-604.29,-1020.33],[-580.84,-983.05],[-557.89,-937.93],[-539.59,-893.26],[-505.8,-815.82],[-491.23,-772.21],[-480.21,-725.06],[-470.15,-672.85],[-442.76,-488.59],[-431.12,-440.68],[-415.73,-400.5],[-393.77,-358.78],[-365.71,-319.28],[-334.12,-286.01],[-279.95,-238.9],[-275.53,-226.34],[-279.77,-217.33],[-329.71,-159.38],[-332.99,-145.21],[-328.95,-127.29],[-317.9,-112.26],[-298.08,-93.07],[-268.89,-75.99],[-234.07,-66.6],[-196.1,-64.83],[-110.57,-62.01],[-102.25,-64.5],[-97.08,-69],[-95.84,-80.6],[-92.33,-136],[-87.06,-149.14],[-74.96,-160.34],[-59.78,-163.9],[70.72,-163.84],[191.81,-166.87],[284.98,-166.58],[297.39,-160.91],[301.71,-146.65],[321.09,-23.91],[321.48,-11.63],[315.75,-3.3],[305.3,-.01]]}];var Gm=i=>i===44?G0:H0[ur[i-5]?.id];function q0(i,t){if(i<4){let u=2*Math.PI*t,[p,d,x]=[[4,1,3],[8,2,4],[25,4,2],[16,3,4]][i];return p*(1-Math.cos(u))+d*(1-Math.cos(u*x))}if(i===6)return B0(t);if(i===4)return X0(t);i===22&&(t=-t),i===10&&(t=t-Math.floor(t)+3142.73/5890.98);let e=Gm(i);if(!e)return 0;let n=e.length,s=(t-Math.floor(t))*n,r=Math.floor(s),a=s-r,o=e[(r+n-1)%n],c=e[r],l=e[(r+1)%n],h=e[(r+2)%n],f=(2*c+a*(l-o+a*(2*o-5*c+4*l-h+a*(3*(c-l)+h-o))))/20;return i===8?D0((t-Math.floor(t))*7004,f):f}function Y0(i){let n=i.map(h=>h.x),s=i.map(h=>h.z),r=Math.min(...n)-240,a=Math.min(...s)-240,o=Math.ceil((Math.max(...n)+240-r)/18),c=Math.ceil((Math.max(...s)+240-a)/18),l=new Float32Array((o+1)*(c+1)).fill(1/0);for(let h of i){let f=(h.x-r)/18,u=(h.z-a)/18;for(let p=Math.floor(u)-2;p<=Math.ceil(u)+2;p++)for(let d=Math.floor(f)-2;d<=Math.ceil(f)+2;d++){let x=p*(o+1)+d,m=Math.hypot(d-f,p-u)*18;l[x]=Math.min(l[x],h.y-1.1-15*Math.abs(h.bank||0)+Math.max(0,m-39)*.3)}}for(let h=0;h<2;h++)for(let f=0;f<l.length;f++){let u=h?l.length-1-f:f;if(Number.isFinite(l[u]))continue;let p=h?1:-1,d=u%(o+1)===(h?o:0)?1/0:l[u+p];l[u]=Math.min(d,l[u+p*(o+1)]??1/0)}return{ys:l,step:18,left:r,top:a,cols:o,rows:c}}var Ye=[[[0,0],[-240,0],[-355,105],[-290,215],[-60,180],[80,295],[290,290],[370,75],[245,0]],[[0,0],[-210,0],[-335,-95],[-460,40],[-345,215],[-110,315],[55,204],[245,308],[352,208],[292,0]],[[0,0],[-195,0],[-285,120],[-450,85],[-490,284],[-275,410],[-75,262],[60,364],[238,358],[373,110],[210,0]],[[0,0],[-180,0],[-300,0],[-350,0],[-370,5],[-385,20],[-390,40],[-385,60],[-370,75],[-350,80],[-260,80],[-225,80],[-195,95],[-165,128],[-135,143],[-95,143],[5,143],[40,149],[65,170],[72,200],[65,230],[40,251],[5,257],[-100,257],[-145,253],[-190,225],[-235,221],[-282,243],[-301,288],[-285,341],[-234,373],[-140,380],[80,380],[145,377],[193,340],[211,277],[240,248],[293,235],[330,210],[352,143],[344,75],[297,25],[225,0],[120,0]]];Ye.push([[0,0],[-232.57,0],[-362.44,0],[-495.64,0],[-636.8,0],[-684.61,1.74],[-696.64,-.29],[-705.99,-3.04],[-711.8,-6.84],[-719.06,-15.62],[-724.02,-24.69],[-726.42,-32.22],[-727.01,-40.61],[-726.94,-71.16],[-728.21,-80],[-733.32,-94.08],[-739.63,-104.06],[-751.75,-116.37],[-761.92,-121.25],[-845.18,-153.19],[-854.73,-158.95],[-863.42,-165.65],[-874.74,-174.83],[-883.4,-184.79],[-889.49,-194.42],[-895.56,-205.25],[-901.44,-217.86],[-904.95,-231.48],[-906.84,-249.38],[-906.13,-259.66],[-904.61,-269.68],[-903.06,-278.83],[-892.62,-307.08],[-881.79,-324.56],[-867.85,-341.06],[-856.48,-350.22],[-842.77,-360.87],[-827.1,-370.29],[-809.25,-378.34],[-779.09,-388.27],[-753.59,-394.37],[-732.23,-397.07],[-713.97,-397.01],[-481.11,-397.35],[-471.22,-394.76],[-460.51,-389.23],[-446.12,-375.41],[-440.76,-364.24],[-437.95,-354.21],[-437.24,-341.08],[-439.11,-324.55],[-442.62,-312.49],[-454.13,-293.39],[-464.95,-282.32],[-484.16,-268.97],[-496.4,-262.21],[-511.56,-256.75],[-528.17,-254.21],[-554.97,-252.02],[-721.99,-253.09],[-731.38,-250.1],[-738.49,-245.8],[-745.71,-238.57],[-749.29,-231.38],[-751.71,-224.44],[-752.1,-215.73],[-749.96,-206.56],[-747.26,-200],[-739.29,-191.56],[-734.71,-188.26],[-610.52,-106.35],[-590.65,-96.69],[-568.57,-88.52],[-543.54,-82.12],[-522.85,-79.47],[-422.67,-79],[-408.89,-80.84],[-400.16,-83.41],[-389.66,-92.71],[-382.87,-105.18],[-380.23,-119.44],[-381.13,-148],[-379.11,-165.12],[-376.05,-175.81],[-370.98,-187.68],[-367.07,-194.98],[-317.07,-266.76],[-260.91,-347.87],[-249.35,-358.82],[-235.87,-367.35],[-224.64,-372.59],[-213.29,-376.82],[-197.64,-377.77],[-186.66,-377.83],[-168.48,-374.57],[-153.71,-369.26],[263.52,-122.58],[278.82,-114.35],[290.16,-112.18],[299.03,-113.27],[307.8,-117.64],[315.33,-126.04],[319.92,-134.95],[322,-144.92],[323.14,-158.24],[320.3,-176.81],[316.76,-187.17],[310.58,-200.67],[304.29,-211.65],[296.83,-221.98],[286.41,-231.82],[268.23,-243.15],[254.7,-250.23],[231.16,-257.18],[210.34,-265.65],[198.8,-273.31],[187.14,-289.05],[183.06,-300.25],[181.63,-315.78],[183.53,-330.17],[189.02,-341.81],[196.33,-353.03],[206.73,-361.67],[211.79,-365.47],[228.82,-371.72],[243.13,-372.71],[257.53,-369.22],[383.86,-327.44],[396.49,-323.43],[409.7,-316.64],[419.39,-308.99],[430.21,-296.65],[439.12,-283.4],[444.42,-269.43],[446.52,-256.59],[446.49,-227.84],[446.29,-195.63],[445.17,-167.17],[445.86,-149.7],[445.88,-89.19],[445.16,-74.17],[442.41,-63.18],[438.14,-52.12],[431.94,-41.41],[422.12,-29.58],[412.03,-20.05],[395.55,-9.42],[379.16,-2.39],[347.87,0]]);Ye.push(...ur.map(i=>i.points));var ms=Ye[6],[Z0,$0]=ms[117],Ca=Math.atan2(ms[116][1]-ms[118][1],ms[116][0]-ms[118][0]);Ye[6]=[...ms.slice(117),...ms.slice(0,117)].map(([i,t])=>[(i-Z0)*Math.cos(Ca)+(t-$0)*Math.sin(Ca),(t-$0)*Math.cos(Ca)-(i-Z0)*Math.sin(Ca)]);Ye[6].splice(48,31,[-608,-675],[-618,-686],[-620,-695],[-616,-703],[-607,-709],[-595,-710],[-581,-710],[-570,-712],[-555,-719],[-537,-727],[-518.25,-734],[-510.25,-739],[-505.25,-747],[-505.25,-756],[-510.25,-764],[-518.25,-769],[-529,-769],[-548,-760],[-564,-751],[-575,-746],[-585,-745],[-594,-749],[-599,-758],[-602,-771],[-605,-787],[-608,-802]);var Hm=[0,4,8,10,10,10,10,9,7,6,6,6,8,11,16,20,22,22,22,22,21,14,4,0];Ye[21]=Ye[21].map(([i,t],e)=>[i,t-(Hm[e-58]??0)]);Ye[22]=[Ye[22][0],...Ye[22].slice(1).reverse()].map(([i,t])=>[-i,-t]);var Xi=Ye[10],jr=Xi[70].map((i,t)=>i+.43*(Xi[71][t]-i)),Ra=Math.atan2(Xi[71][1]-Xi[70][1],Xi[70][0]-Xi[71][0]);Ye[10]=[jr,...Xi.slice(71),...Xi.slice(0,71)].map(([i,t])=>[(i-jr[0])*Math.cos(Ra)-(t-jr[1])*Math.sin(Ra),(t-jr[1])*Math.cos(Ra)+(i-jr[0])*Math.sin(Ra)]);Ye.push(V0);function J0(i,t,e,n,s,r,a){let o=e/n,c=Array.from({length:n},(y,_)=>i(_*o)),l=y=>(y+n)%n,h=Math.round(15/o),f=Math.round(62/o),u=c.map((y,_)=>{let w=c[l(_+h)].h-c[l(_-h)].h;return Math.atan2(Math.sin(w),Math.cos(w))/(2*h*o)}),p=u.map((y,_)=>4.8*Math.tanh(90*(u[l(_+f)]*.48+u[l(_-f)]*.48-y)));for(let y=0;y<4;y++)p=p.map((_,w)=>{let A=0;for(let T=-4;T<=4;T++)A+=p[l(w+T)];return A/9});a&&(p=p.map((y,_)=>y*Math.min(1,(a(_*o)-2)/4.8)));let d=u.map((y,_)=>{let w=0;for(let A=-h;A<=h;A++)w+=Math.abs(u[l(_+A)]);return w/=h*2+1,Math.min(s*s,(r+Math.abs(c[_].bank)*9.81)/Math.max(1e-4,w))}),x=d.slice();for(let y=2*n-1;y>=0;y--){let _=y%n;x[_]=Math.min(x[_],x[l(_+1)]+2*o*r)}let m=[],g=[];for(let y=0;y<n;y++){let _=l(y+1),w=new Gt(x[y]>x[_]+o*r*.7?16724041:x[y]<s*s*.98&&d[y]<s*s*.98?16763428:2555794);for(let[A,T]of[[y,-1],[_,1],[_,-1],[y,-1],[y,1],[_,1]]){let I=t(c[A],p[A]+T*.57,c[A].bank?.09:.055);m.push(I.x,I.y,I.z),g.push(w.r,w.g,w.b)}}let v=new de;return v.setAttribute("position",new Ht(m,3)),v.setAttribute("color",new Ht(g,3)),new ce(v,new Ae({vertexColors:!0,transparent:!0,opacity:.77,depthWrite:!1,side:on,forceSinglePass:!0}))}function K0(i,t){if(!t.length)return;let e=new js(new Be(.36,.86,3.8),new Ae({color:16775647}),t.length),n=new Le;t.forEach(({p:s,h:r},a)=>{n.position.copy(s),n.rotation.y=r,n.updateMatrix(),e.setMatrixAt(a,n.matrix)}),i.add(e)}function j0(i,t){let e=new pi;i.add(e);let n=new Fn(448,96),s=new Oe(26,448/96,.3,210),r=new L,a=[];for(let c of[-1,1]){let h=function(m,g,v,y,_,w,A,T){let I=new ce(new Be(_,w,A),new tr({color:T}));return I.position.set(g,v,y),m.add(I),I},l=new pi;l.position.set(-.56,.915,.69*c),l.rotation.y=-c*.22,e.add(l);let f=1053988,u=h(e,-.52,.796,.505*c,.045,.032,.31,f);a.push({housing:l,arm:u,side:c}),h(l,0,-.08,-c*.088,.05,.075,.042,f),h(l,0,0,0,.098,.161,.395,f),h(l,-.008,.079,0,.116,.026,.394,t),h(l,-.007,0,c*.195,.096,.148,.017,t);let p=new Tn(.365,.132),d=p.attributes.uv;for(let m=0;m<d.count;m++)d.setX(m,(c>0?1:.59)-.59*d.getX(m));let x=new ce(p,new Ae({map:n.texture,fog:!1}));x.rotation.y=Math.PI/2,x.position.x=.051,l.add(x)}let o=-1/0;return{pair:e,dispose:()=>n.dispose(),update(c,l,h,f){let u=innerWidth/innerHeight<1.78?.245:.03;for(let{housing:m,arm:g,side:v}of a)m.position.y=.915+u,g.position.y=.796+u/2,g.rotation.x=-v*Math.atan2(.11+u,.29),g.scale.z=Math.hypot(.11+u,.29)/.31;let p=performance.now();if(p-o<80)return;o=p,s.position.set(1.7,1.52,0).applyQuaternion(h.quaternion).add(h.position),r.set(14,.35,0).applyQuaternion(h.quaternion).add(h.position),s.up.set(0,1,0).applyQuaternion(h.quaternion),s.lookAt(r);let d=l.background,x=f.visible;i.visible=f.visible=!1,l.background=l.fog.color,c.setRenderTarget(n),c.render(l,s),c.setRenderTarget(null),l.background=d,f.visible=x,i.visible=!0}}}function Q0(i,t,e){let n=i.getContext("2d");n.clearRect(0,0,640,360),n.strokeStyle="#ddf6ff66",n.lineWidth=.85,n.beginPath();for(let s=1;s<=145;s++){let r=(s*173.7+t*23)%640,a=(s*93.1+t*(330+s%7*39))%380-10;n.moveTo(r,a),n.lineTo(r+1.5+(r-320)*e*38e-5,a+5+s%6)}n.stroke()}function ef(i,t,e,n,s){if(!Number.isFinite(i?.x)||!Number.isFinite(i?.y))return;let r=Math.PI/180,a=t*r,o=i.x*Math.cos(a)-i.y*Math.sin(a),c=i.x*Math.sin(a)+i.y*Math.cos(a);if(Math.hypot(o,c)<1.3)return;(!e||e.rotation!==t)&&(e={rotation:t,sign:Math.sign(c)||1,angle:Math.atan2(-o*(Math.sign(c)||1),Math.abs(c))});let l=Math.atan2(-o*e.sign,c*e.sign)-e.angle,h=Math.atan2(Math.sin(l),Math.cos(l))/r,f=Math.min(1,Math.max(0,Math.abs(h)-1.5)/([42,30,21][n]-1.5)),u=Math.sign(h)*f*(.62+.38*f);return{center:e,value:s?-u:u}}function nf(i,t,e,n,s=1,r=0){let a=i.speed,o=(Math.abs(t)<Math.abs(i.wheel)?18:10)*[.65,1,1.8][i.profile??1];i.wheel+=(t-i.wheel)*(1-Math.exp(-o*n)),Math.abs(i.wheel)<.001&&(i.wheel=0);let c=[34,31,28][e]*s-Math.sign(i.wheel)*9.81*r,l=i.wheel*Math.sign(a)*Math.min(Math.abs(a)/12,1.65,c/Math.max(Math.abs(a),1))*n;i.x-=Math.cos(i.h-l/2)*a*n,i.z+=Math.sin(i.h-l/2)*a*n,i.h-=l}function sf(i,t){for(let e=0;e<5;e++){let n=t(i.d),s=i.x-n.x,r=i.z-n.z;i.l=-s*Math.sin(n.h)-r*Math.cos(n.h);let a=-s*Math.cos(n.h)+r*Math.sin(n.h);if(Math.abs(a)<.001||e===4)return n;i.d+=a}}function pl(i,t,e,n,s,r=1,a=1){if(t.brake)return i>0?Math.max(0,i-42*s*a):Math.max(e?-6:-10,i-8*s);if(t.gas||t.boost){let o=e?14:n;return i>o?Math.max(o,i-(e?32:15)*s):Math.min(o,i+s*(i<0?32:e?8:t.boost?32*a:16*r*a))}return Math.sign(i)*Math.max(0,Math.abs(i)-(e?24:7)*s)}var Ia=9.45;function rf(i,t,e){let n=[];for(let s=0;s<e;s++){let r=i(s*t/e),a=Math.sin(r.h)*Ia,o=Math.cos(r.h)*Ia;n.push([{x:r.x+a,z:r.z+o},{x:r.x-a,z:r.z-o}])}return{sections:n,step:t/e}}function tf(i,t,e,n){if(Math.min(i.x,t.x,e.x)>.1||Math.max(i.x,t.x,e.x)<-.1||Math.min(i.z,t.z,e.z)>n+.195||Math.max(i.z,t.z,e.z)<n-.195)return!1;function a(o,c,l){let h=c.z-o.z,f=o.x-c.x,u=.1*Math.abs(h)+.195*Math.abs(f),p=o.x*h+(o.z-n)*f,d=l.x*h+(l.z-n)*f;return Math.min(p,d)>u||Math.max(p,d)<-u}return!a(i,t,e)&&!a(t,e,i)&&!a(e,i,t)}function of(i,{sections:t,step:e,segments:n}){let s=Math.cos(i.h),r=Math.sin(i.h),a=h=>({x:(h.x-i.x)*s-(h.z-i.z)*r+1.59,z:(h.x-i.x)*r+(h.z-i.z)*s}),o=t.length,c=Math.floor(i.d/e),l=h=>t[(h%o+o)%o];for(let h of[0,1,-1,2,-2]){let f=n?.[((c+h)%o+o)%o],u=f?f[0]:l(c+h),p=f?f[1]:l(c+h+1),d=a(u[0]),x=a(u[1]),m=a(p[0]),g=a(p[1]);for(let v of[-.87,.87])if(tf(d,g,m,v)||tf(d,x,g,v))return!1}return!0}function Pa(i){return 78+i*5}var Wm={gas:!0},Xm=[3.5,2.5,1.7];function af(i,t){return i===1?1:i===2?.995:i===3?.985:.985-.085*(i-3)/(t-3)}function cf(i,t,e,n,s,r,a=1,o=1,c=0){let l=Pa(t)*a,h=l/(1+n*Xm[e]*[.87,1,1.15][t]/(o+Math.abs(c)*.32)),f=i>h?Math.max(h,i-42*r*o):Math.min(h,pl(i,Wm,!1,l,r,a,o));return Math.max(0,f-9.81*s*r)}function ml(i,t,e,n,s,r,a=3){let o=(i.length+1)*n;if(t>=o||e<o||i.length>=a)return;let c=s-r*(e-o)/(e-t);i.push({end:c,duration:c-(i.at(-1)?.end??0)})}function lf(i,t,e){let n=t.d-i.d,s=i.l-t.l;if((Math.abs(n)>5.3||Math.abs(s)>2.6)&&(t.touching=!1),Math.abs(n)>=4.85||Math.abs(s)>=2.13)return;if(!t.touching&&e>=(i.nextImpact??0)){let a=(i.speed-t.speed)*Math.sign(n),o=Math.min(.04,.02+Math.abs(i.speed-t.speed)*8e-4),c=o,l=o;if(Math.abs(n)>2&&a>0){let h=Math.min(.1,.04+a*.002),f=Math.min(.025,.01+a*5e-4),u=i.speed<0?n<0&&Math.abs(i.speed)>t.speed:n>0;c=u?h:f,l=u?f:h}i.speed*=1-c,t.speed*=1-l,i.nextImpact=e+1}t.touching=!0;let r=i.l+(s>0?-2.25:2.25);Math.abs(r)>9&&(r=i.l-Math.sign(i.l)*2.25),t.l=r}function hf(i){function t(e,n,s){let r=Math.max(0,Math.min(1,(Math.abs(i-e)-n)/s));return(1+Math.cos(Math.PI*r))/2}return Math.tan(Math.PI/10*(t(918,34,75)-t(3850,67,105)))}function ff(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new de,l=0;for(let h=0;h<i.length;++h){let f=i[h],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0,f=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=i[u].attributes.position.count}c.setIndex(f)}for(let h in r){let f=uf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let d=uf(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(d)}}return c}function uf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ke(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<e;d++){let x=h.getComponent(u,d);o.setComponent(u+f,d,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var yt=i=>document.querySelector(i),El=yt("#sky"),Ss=yt("aside"),Pe=yt("dialog"),mf=yt("section"),qm=yt("center"),no=["#ff2537","#ff891d","#ffe125","#00e6af","#2483ff","#ac59ff","#ffffff"],Cl=["F\xE1cil","Intermedio","Profesional"],xs=["Costa Solar","Dunas Rojas","Valle Alpino","Sierra Brava","Montmel\xF3",...ur.map(i=>i.name),"La Vall d\u2019Uix\xF3"],ii,Yi,Q={pilots:6,rounds:3,color:0,setup:1,level:0,sound:!0,sens:2,cockpit:!0,night:!1,rain:!1,line:!1,mirror:!1,seasons:{},best:{}};try{Object.assign(Q,JSON.parse(localStorage.apex1||"{}"))}catch{}delete Q.hills;Q.sideMirrors||(Q.mirror=!0,Q.sideMirrors=!0,Cn());function Cn(){try{localStorage.apex1=JSON.stringify(Q)}catch{yt("footer").textContent="Almacenamiento no disponible"}}var{sin:$e,cos:Ze,PI:bn}=Math,Da=(i,t,e)=>Math.max(t,Math.min(i,e));function La(i,t,e){let n="";for(let s=0;s<10;s++)n+='<path transform="rotate('+(-92+s*21)+')" d="M0 0 Q38 -50 102 2 L66 -8 57 -19 61 -7 33 -10 26 -18 28 -8Z"/>';return'<g fill="#282047" transform="translate('+i+" "+t+") scale("+e+')"><path d="M-11 0 Q18 -112 0 -208 Q35 -110 9 0Z"/><g transform="translate(0 -201)">'+n+"</g></g>"}El.innerHTML=`<svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="none">
<defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#148cdf"/><stop offset=".43" stop-color="#55d5fa"/><stop offset=".78" stop-color="#ffb799"/><stop offset="1" stop-color="#ff7768"/></linearGradient>
<linearGradient id="b" x2="0" y2="1"><stop stop-color="#636182"/><stop offset="1" stop-color="#1b1b38"/></linearGradient>
<radialGradient id="c"><stop stop-color="#ffed96"/><stop offset="1" stop-color="#ffae72" stop-opacity="0"/></radialGradient></defs>
<path fill="url(#a)" d="M0 0H1440V500H0Z"/><circle fill="url(#c)" cx="546" cy="342" r="248"/><circle fill="#fff5c3" cx="546" cy="342" r="95"/>
<path fill="#fff1df" opacity=".8" d="M0 205L156 179 220 189 370 193 236 207 0 212ZM630 167L806 146 890 151 988 168ZM220 269L342 251 464 265ZM569 312L826 282 930 317Z"/>
<path fill="#99679b" d="M0 419V274L171 323 230 304 378 379 447 358 555 395 762 302 847 336 1100 206 1440 322V435Z"/>
<path fill="#ff9877" d="M230 304L378 379 267 349 285 355ZM762 302L707 363 731 325 555 395Z"/>
<path fill="#53477c" d="M0 425V252L80 294 175 360 258 363 405 425ZM580 424L755 370 848 300 1100 403V429Z"/>
<path fill="#29bed6" d="M0 421H1440V490H0Z"/><path fill="#ffe397" d="M418 423H634L514 430 618 435 408 442 580 434Z"/>
${La(45,458,1.11)+La(186,451,.79)+La(788,453,.98)+La(850,454,.64)}
<path fill="url(#b)" d="M0 462H1440V900H0Z"/>
<path stroke="#262241" stroke-width="12" d="M0 448H1440M0 463H1440"/><path stroke="#fff1dc" stroke-width="5" d="M0 441H1440M0 452H1440"/>
<path fill="#db455a" d="M0 493L1440 461V470L0 518Z"/><path stroke="white" stroke-width="13" stroke-dasharray="75" d="M0 500L1440 463"/>
<path fill="#ffffff38" d="M0 740L970 529 0 765ZM397 900L1440 568 473 900Z"/></svg>`;var Fa=new ea({canvas:yt("#view"),alpha:!0,antialias:!0}),Rn=new na,Ie=new Oe(36,1,.1,600),mr=new ga(16772566,2.25);mr.position.set(-5,9,4);var Rl=new ma(16775935,9733069,1.7);Rn.add(mr,Rl);var ye=1316391,gl=3158853,Sn=16448255;function Oa(){let i=[];function t(e,n,s,r,a,o=0,c=0,l=0){e.rotateX(l),e.rotateZ(o),e.rotateY(c),e.translate(s,r,a),e.index&&(e=e.toNonIndexed()),e.deleteAttribute("uv");let h=[],f=new Gt(n);for(let u=0;u<e.attributes.position.count;u++)h.push(f.r,f.g,f.b);e.setAttribute("color",new Ht(h,3)),i.push(e)}return{add:t,box:(e,n,s,r,a,o,c,...l)=>t(new Be(r,a,o),c,e,n,s,...l),finish:()=>new ce(ff(i),new tr({vertexColors:!0,flatShading:!0,roughness:.65}))}}function yl(i,t=!0,e=!1){let{add:n,box:s,finish:r}=Oa(),a=[];function o(h,f){let u=[],p=h.map(([x,m,g,v])=>[[-g,0],[g,0],[g,v*.64],[g*.67,v],[-g*.67,v],[-g,v*.64]].map(([y,_])=>[x,m+_,y]));for(let x=1;x<p.length;x++)for(let m=0;m<6;m++){let g=p[x-1],v=p[x],y=(m+1)%6;u.push(...g[m],...v[m],...v[y],...g[m],...v[y],...g[y])}for(let x of[p[0].slice().reverse(),p.at(-1)])for(let m=1;m<5;m++)u.push(...x[0],...x[m+1],...x[m]);let d=new de;d.setAttribute("position",new Ht(u,3)),d.computeVertexNormals(),n(d,f,0,0,0)}if(s(.55,.14,0,2.9,.09,1.74,ye),o([[-2.65,.18,.12,.12],[-1.42,.34,.21,.23],[-.65,.18,.31,.52],[.45,.16,.39,.55],[2.12,.18,.22,.24]],i),e){let h=[];for(let u=0;u<=24;u++){let p=u*bn/24;h.push(new L(.26-.83*$e(p),.78+.22*$e(p),.425*Ze(p)))}let f=new Qs(h);n(new Hr(f,28,.044,8,!1),1120298,0,0,0),n(new Hr(f,28,.011,5,!1),i,0,.039,0),s(-.56,.84,0,.063,.33,.041,ye,-.17),s(-.09,.701,0,.95,.05,.6,ye),s(-1.28,.65,0,.014,.3,.014,ye);for(let u of[-1,1])s(.13,.655,.36*u,1.32,.19,.175,i),s(.13,.735,.285*u,1.2,.09,.062,gl),s(-.93,.63,.17*u,.49,.018,.033,Sn,.16)}else o([[.32,.56,.27,.54],[.68,.46,.32,.61],[1.94,.34,.18,.12]],i),s(.31,.951,0,.08,.2,.29,ye),s(.02,.71,0,.7,.07,.53,ye),n(new yn(.215,12,8),16764696,.075,.795,0),n(new yn(.222,12,8,0,bn*2,1.08,.72),ye,.075,.795,0),s(-.38,.783,0,.07,.24,.055,ye,-.23),n(new Kn(.36,.036,6,16),ye,-.016,.9,0,0,0,bn/2);s(-2.39,.104,0,.59,.075,2.03,ye),s(-2.25,.182,0,.29,.06,2,i,.21),s(2.22,.93,0,.4,.13,1.85,ye,.19),s(2.24,1.057,0,.36,.065,1.86,i,.14),s(2.19,.67,0,.1,.57,.13,ye),s(2.29,.34,0,.09,.13,.17,16722234);for(let h of[-1,1]){s(-2.38,.195,h,.65,.27,.055,i),s(2.21,.91,.92*h,.52,.45,.06,i),s(-2.44,.247,.59*h,.22,.04,.79,Sn,.21),s(-2.15,.269,.61*h,.22,.06,.75,ye,.34),s(.42,.397,.55*h,1.69,.41,.54,i),s(-.437,.42,.55*h,.03,.24,.42,ye),s(.47,.35,.825*h,1.58,.11,.015,Sn,.075),s(-.41,.7,.505*h,.2,.093,.19,i),s(-.41,.663,.38*h,.045,.04,.26,ye),s(-1.61,.451,.183*h,1.53,.042,.024,Sn,.155,-h*.057);for(let f of[-1.59,1.61]){let m=function(g,v,y,_){d(new ie(g,g,v,t?24:12),_,f,.39,y*h,0,0,bn/2)},u=f<0?.39:.49;for(let g of[-1,1])s(f+g*.23,.34,.54*h,.065,.069,.89,ye,0,g*h*.59);let p=e&&f<0?Oa():null,d=p?.add??n,x=p?.box??s;if(m(.39,u,.87,1447460),m(.323,u+.008,.87,16762666),m(.301,u+.013,.87,ye),m(.228,u+.018,.87,gl),m(.197,u+.022,.87,592661),t)for(let g=0;g<6;g++)x(f,.39,(.884+u/2)*h,.395,.026,.014,gl,g*bn/6);if(m(.073,u+.065,.87,10923450),p){for(let v of[.2,1.8,4.35])x(f+.388*Ze(v),.39+.388*$e(v),.87*h,.005,.056,.335,2697528,v),x(f+.31*Ze(v),.39+.31*$e(v),(.87-u/2-.006)*h,.032,.085,.006,16767846,v);let g=p.finish();g.position.set(f,.39,.87*h),g.geometry.translate(-f,-.39,-.87*h),g.rotation.order="YXZ",a.push(g)}}}let c=r(),l=new ce(new ha(1,24),new Ae({color:1052450,transparent:!0,opacity:.66}));return l.scale.set(3.12,1.28,1),l.rotation.x=-bn/2,l.position.y=.036,c.add(l),e&&(c.userData.frontTyres=a,c.add(...a)),c}function Ym(){let{box:i,add:t,finish:e}=Oa();i(0,0,0,.062,.17,.35,1053476),i(.033,.014,0,.012,.099,.156,3754342),i(.041,.014,0,.008,.084,.144,529190);for(let r=-6;r<=6;r++)i(.036,.077,r*.02,.009,.012,.012,r<0?65433:r<4?16730411:5685247);for(let r of[-1,1]){i(.047,.021,r*.05,.01,.006,.029,63231),i(.047,-.006,r*.05,.01,.005,.033,16765227),i(0,0,r*.175,.079,.193,.05,ye);for(let o=0;o<3;o++)t(new ie(.013,.013,.012,8),[16724273,55290,16770867][o],.039,.042-o*.044,r*.119,bn/2);i(.092,-.102,r*.191,.27,.078,.09,ye,-.61),i(.061,-.075,r*.19,.053,.085,.098,15790329,-.61);let a=new yn(1,10,7).scale(.06,.085,.052);t(a,15199231,.034,-.012,r*.184),i(.086,-.015,r*.185,.018,.072,.062,2700618),i(.098,-.01,r*.185,.01,.012,.054,16337458),t(new yn(1,8,6).scale(.031,.047,.021),Sn,.065,.028,r*.155,.36)}let n=e(),s=new Ae({color:16777215});for(let[r,a]of[[1,0],[.5,-1],[-.5,-1],[-1,0],[-.5,1],[.5,1],[0,0]]){let o=new ce(new Be(.004,a?.004:.021,a?.022:.004),s);o.position.set(.049,.014+r*.027,a*.012),n.add(o)}return n.position.set(-.238,.803,0),n}var Zm=new L,tn,Ba,Ms;function gf(){nn.visible=!Q.cockpit,tn.visible=Q.cockpit,yt("#mirrorToggle").hidden=!Q.cockpit,Ie.fov=Q.cockpit?62:65,Ie.updateProjectionMatrix()}var nn,vl=.66,dn=!1,Hn=!1;function oo(){if(!dn){let i=innerWidth<=innerHeight;Ie.fov=32,Ie.setViewOffset(innerWidth,innerHeight,i?0:innerWidth*.176,innerHeight*(i?.207:-.105),innerWidth,innerHeight);let t=Math.max(7.5,(i?11:17.5)/Ie.aspect);Ie.position.set(-$e(vl)*t,.31*t,Ze(vl)*t),Ie.lookAt(0,.45,0)}Fa.render(Rn,Ie)}function Il(){Fa.setPixelRatio(Math.min(1,Math.sqrt(105e4/(innerWidth*innerHeight)))),Fa.setSize(innerWidth,innerHeight),Ie.aspect=innerWidth/innerHeight,Ie.updateProjectionMatrix(),oo()}window.onresize=Il;var to;yt("#view").onpointerdown=i=>{to=i.clientX,yt("#view").setPointerCapture(i.pointerId)};yt("#view").onpointermove=i=>{to!=null&&!dn&&(vl+=(i.clientX-to)*.009,to=i.clientX,oo())};window.addEventListener("pointerup",()=>to=null);function Ua(i){i.traverse(t=>{t.isInstancedMesh&&t.dispose(),t.geometry?.dispose(),t.material?.map?.dispose(),t.material?.dispose()}),Rn.remove(i)}function xf(){nn&&Ua(nn),nn=yl(no[Q.color]),Rn.add(nn),oo()}var Ml=(i,t)=>"<div class=row>"+t.map((e,n)=>`<button data-${i}="${n}" class="${Q[i]===n?"on":""}">${e}</button>`).join("")+"</div>",Ge=(i,t,e="go")=>`<button id="${i}" class="${e}">${t}</button>`;function Ga(){Ss.innerHTML=`<h1>Tu monoplaza</h1><label>Color</label><div class="row colors">${no.map((i,t)=>`<button aria-label="${["Rojo","Naranja","Amarillo","Verde","Azul","Violeta","Blanco"][t]}" style="background:${i}" data-color="${t}" class="${Q.color===t?"on":""}">${Q.color===t?"\u2714":""}</button>`).join("")}</div>
<label>Configuraci\xF3n</label>${Ml("setup",["Agarre","Equilibrado","Velocidad"])}
<label>Dificultad</label>${Ml("level",Cl)}${Ge("next","Continuar")}`,yt("#next").onclick=Ha}Ss.onclick=i=>{for(let t of["setup","color","level"])i.target.dataset[t]!=null&&(Q[t]=+i.target.dataset[t],Cn(),Ga(),t==="color"&&xf())};var ni,Ft,bi=new URLSearchParams(location.search).get("circuit")==="la-vall"?8:0,za;function $m(i){let t=Ye[i],e=t.map(l=>l[0]),n=t.map(l=>l[1]),s=Math.min(...e),r=Math.min(...n),a=Math.max(...e)-s,o=Math.max(...n)-r,c=Math.max(a,o)*.08;return`<svg viewBox="${s-c} ${r-c} ${a+2*c} ${o+2*c}"><polygon points="${t.join(" ")}" fill="none" stroke="#ffdf32" stroke-linejoin="round" stroke-width="${c*.65}"/></svg>`}function ka(){ni=!1;let i=9,t=bi===8?[44,3,0,1,2]:Array.from({length:5},(e,n)=>4+bi*5+n);Ss.innerHTML='<h1>Circuitos</h1><div class="row pagination"><button id="prev">\u276E</button><span>'+(bi===8?"Originales":"F1 \xB7 "+(1+5*bi)+"\u2013"+(5+5*bi)+" de 40")+'</span><button id="more">\u276F</button></div>'+t.map(e=>`<button id="t${e}" class="track">${$m(e)}<span>${xs[e]}</span><small>${gr(Q.best[_f(e)])}</small></button>`).join("")+Ge("back","\u2039 Volver","wide"),t.forEach(e=>yt("#t"+e).onclick=()=>yf(e)),yt("#prev").onclick=()=>{bi=(bi+i-1)%i,ka()},yt("#more").onclick=()=>{bi=(bi+1)%i,ka()},yt("#back").onclick=Ha}function Ha(){let i=Q.seasons[Q.level];Ss.innerHTML=`<h1>Modo de juego</h1><label>${Cl[Q.level]}</label>${Ge("quick","Carrera r\xE1pida")}${Ge("season",i?"Continuar temporada":"Temporada","wide")}<p>${i?"GP "+(i.round+1)+"/5 \xB7 "+i.points[0]+" puntos":"5 grandes premios por temporada"}</p>${Ge("back","\u2039 Garaje","wide")}`,yt("#back").onclick=Ga,yt("#quick").onclick=ka,yt("#season").onclick=()=>{ni=!0,Q.series??={},za=i?i.calendar??[0,1,2,3,4]:Array.from({length:5},(t,e)=>4+5*(Q.series[Q.level]||0)+e),yf(za[i?.round||0])}}function gr(i){if(i==null)return"--:--";let t=Math.round(i*100);return Math.floor(t/6e3)+":"+String(Math.floor(t/100)%60).padStart(2,"0")+"."+String(t%100).padStart(2,"0")}function _f(i){let t=ni?3:Q.rounds;return Q.level+"-"+i+"-hills"+(t===3?"":"-"+t)}function df(i,t,e,n){return`<label>${t}<select id="${i}">${Array.from({length:n-e+1},(s,r)=>`<option ${Q[i]===e+r?"selected":""}>${e+r}</option>`).join("")}</select></label>`}function ys(i,t=4){return(se(i+t).y-se(i-t).y)/(t*2)}function yf(i){Ft=i,Ss.innerHTML=`<h1>${xs[i]}</h1><label>${ni?"GP "+(za.indexOf(i)+1)+"/5":"Carrera r\xE1pida"} \xB7 ${Cl[Q.level]}</label><p>${i===44?"5.442 m \xB7 Urbano extra \xB7 <a style='color:#9fe9d6' href='https://www.openstreetmap.org/copyright' target='_blank' rel='noopener'>\xA9 OpenStreetMap</a>":i===20?"4.259 m \xB7 Dunas, Tarzan y curvas peraltadas. ":i===19?"4.381 m \xB7 Colinas y enlazadas de Mogyor\xF3d. ":i===27?"5.281 m \xB7 Puerto y paso bajo el hotel. ":i===25?"6.201 m \xB7 La esfera y la recta del Strip. ":i===5?"5.474 m \xB7 IFEMA y La Monumental con peralte. ":i===23?"5.514 m \xB7 Subida a la primera curva y torre de observaci\xF3n. ":i===12?"5.278 m \xB7 Albert Park y curvas del lago. ":i===13?"5.451 m \xB7 Espiral inicial y horquilla al final de la recta. ":i===14?"5.412 m \xB7 Sakhir y torre del desierto. ":i===11?"4.309 m \xB7 Eses de Senna y subida de Jun\xE7\xE3o. ":i===18?"4.318 m \xB7 Remus y curvas de la colina. ":i===24?"4.304 m \xB7 Recta principal y Foro Sol. ":i===22?"4.928 m \xB7 Marina Bay, puente Anderson y Singapore Flyer. ":i===9?"5.807 m \xB7 Las eses, Degner y 130R. ":i===10?"5.891 m \xB7 Copse, Maggotts, Becketts y Chapel. ":i===15?"6.175 m \xB7 Corniche, curva 13 peraltada y paseo del mar Rojo. ":i===21?"6.003 m \xB7 Casco antiguo, subida del castillo y recta del Caspio. ":i===7?"5.793 m \xB7 Rettifilo, Roggia, Ascari y Parab\xF3lica. ":i===8?"7.004 m \xB7 Eau Rouge, Raidillon y Kemmel. ":i===6?"3.337 m \xB7 Casino, t\xFAnel y puerto. ":i===4?"4.657 m \xB7 14 curvas. ":i===3?"Dos horquillas, chicanes y una recta larga. ":""}</p><button id="gridPreview">Pole \xB7 Fernando Alonso <span>Ver parrilla \u203A</span></button><div class="conditions"><button id="night">\u263E Noche</button><button id="wet">\u2602 Lluvia</button></div>${ni?"<label>6 pilotos \xB7 3 vueltas</label>":`<div class="gridOptions">${df("pilots","Pilotos",2,22)}${df("rounds","Vueltas",1,99)}</div>`}${Ge("start","A pista")}${Ge("back","\u2039 Volver","wide")}`;for(let[e,n]of[["night","#night"],["rain","#wet"]]){let s=yt(n);s.setAttribute("aria-pressed",Q[e]),s.onclick=()=>{Q[e]=!Q[e],s.setAttribute("aria-pressed",Q[e]),Cn()}}if(yt("#back").onclick=ni?Ha:ka,!ni)for(let e of["pilots","rounds"])yt("#"+e).onchange=n=>{Q[e]=Number(n.target.value),Cn()};let t=()=>b0(ni?6:Q.pilots,no[Q.color],Q.alternate);yt("#gridPreview").onclick=()=>{let[e,...n]=t();Pe.innerHTML='<h2>Parrilla de salida</h2><div class="gridList">'+[...n,e].map((s,r)=>`<div style="border-color:${s.color}"><b>${r+1}</b>${s.name}<small>${s.team}</small></div>`).join("")+"</div>"+Ge("closeGrid","Volver"),yt("#closeGrid").onclick=()=>Pe.close(),Pe.showModal()},yt("#start").onclick=()=>{Yi=ni?3:Q.rounds,ii=t(),ii.length===22&&(Q.alternate=!Q.alternate,Cn()),yt("#fieldSize").textContent=ii.length,e6()}}function vf(){yt("#sound").innerHTML=`<svg width="25" height="25" viewBox="0 0 24 24" fill="white"><path d="M2 9H6L12 4V20L6 15H2Z"/><path fill="none" stroke="white" stroke-width="2" d="${Q.sound?"M15 8Q19 12 15 16M18 5Q25 12 18 19":"M15 9L22 16M15 16L22 9"}"/></svg>`}yt("#sound").onclick=()=>{Q.sound=!Q.sound,Cn(),vf()};var Jm=["Suave","Normal","Directo"];Q.directDefault||(Q.sens=2,Q.directDefault=!0,Cn());document.querySelectorAll(".reload").forEach(i=>i.onclick=()=>location.reload());yt("#settings").onclick=()=>{Pe.innerHTML="<h2>Ajustes</h2><label>Sensibilidad de giro</label>"+Ml("sens",Jm)+"<p>Suave 42\xB0 \xB7 Normal 30\xB0 \xB7 Directo 21\xB0</p><p>"+t6()+"</p>"+Ge("ok","Listo"),Pe.querySelectorAll("[data-sens]").forEach(i=>i.onclick=()=>{Q.sens=+i.dataset.sens,Cn(),Pe.close(),yt("#settings").click()}),yt("#ok").onclick=()=>Pe.close(),Pe.showModal()};vf();Il();xf();Ga();var ei,Gn=[],Qt,fn,it,Ne,dr,io,en={},bs=0,so=null,xr=!1,fr,gs,pr;function se(i){let t=(i/Qt%1+1)%1*2048,e=Math.floor(t),n=fn[e],s=fn[e+1],r=t-e;return{x:n.x+(s.x-n.x)*r,z:n.z+(s.z-n.z)*r,bank:n.bank+(s.bank-n.bank)*r,y:n.y+(s.y-n.y)*r,h:n.h+Pl(s.h-n.h)*r}}function Pl(i){return Math.atan2($e(i),Ze(i))}function Re(i,t,e=0){return new L(i.x-$e(i.h)*t,e+i.y+(i.bank||0)*Da(t,-15,15),i.z-Ze(i.h)*t)}var Sl,Ll,Qr,Na,Km={44:[Zu,Yu],20:[$u,Wu],19:[Ju,Xu],27:[Ku,qu],25:[ju,ku],5:[Qu,Gu],23:[t0,Hu],12:[e0,Ou],13:[n0,Bu],14:[i0,zu],11:[s0,Uu],18:[r0,Nu],24:[o0,Fu],9:[c0,Lu],10:[l0,Du],22:[a0,Pu],15:[h0,Ru],17:[x0,_0],21:[m0,g0]},bl;function jm(){let i=yt("#map"),t=fn.filter((f,u)=>u%4===0),e=t.map(f=>f.x),n=t.map(f=>f.z),s=Math.min(...e),r=Math.min(...n),a=Math.max(...e)-s,o=Math.max(...n)-r,c=Math.max(a/180,o/105),l=c*9;i.setAttribute("viewBox",[s-l,r-l,a+2*l,o+2*l].join(" "));let h=t.map(f=>f.x+","+f.z).join(" ");i.innerHTML=[["#10152b",6],["white",2.5]].map(([f,u])=>`<polyline points="${h}" fill="none" stroke="${f}" stroke-width="${u*c}" stroke-linejoin="round"/>`).join("")+ii.map((f,u)=>`<circle stroke="#10152b" stroke-width="${c*1.6}" fill="${f.color}" r="${c*(u===0?6:3.6)}"/>`).reverse().join(""),bl=Array.from(i.querySelectorAll("circle")).reverse()}var Dl,ro,Va,eo;function Mf(){Va.visible=Q.line,Ms&&(Ms.pair.visible=Q.mirror);for(let i of["line","mirror"]){let t=yt("#"+i+"Toggle");t.setAttribute("aria-pressed",Q[i]);let e=()=>{Q[i]=!Q[i],Mf(),Cn()};t.onpointerdown=n=>{n.button===0&&(n.preventDefault(),e())},t.onclick=n=>{n.detail===0&&e()}}}var pf=0;function Qm(){let[i,t]=Km[Ft]??[];Na=i;let e=Ft===15,n=Ft===27||Ft===25||e||Ft===22||Ft===14,s=Ft===7,r=Ft===8,a=Ft===6,o=Ft>=3?2:Ft,c=new Qs(Ye[Ft].map(([g,v])=>new L(g,0,v)),!0);c.arcLengthDivisions=3e3,Qt=c.getLength(),fn=c.getSpacedPoints(2048).map((g,v)=>{let y=c.getTangentAt(v/2048);return g.h=Math.atan2(y.z,-y.x),g}),fn.forEach((g,v)=>{g.y=q0(Ft,v/2048),g.bank=Ft===5?Vu(Qt*v/2048):e?Cu(Qt*v/2048):xs[Ft]==="Zandvoort"?hf(Qt*v/2048):0}),jm(),xs[Ft]==="Suzuka"&&fn.forEach((g,v)=>{v>1350&&(g.y+=4.5*(1+Ze(bn*Math.min(1,Math.hypot(g.x-610,g.z+633)/150))))});let{add:l,box:h,finish:f}=Oa(),u=Math.ceil(Qt/(Ft===20?2.5:i?2.8:s?3.5:5)),p=Ft===44?12034930:Ft===27?12627352:Ft===20?12037746:Ft===19?6657097:Ft===25?4735319:Ft===5?12690552:Ft===14?13937782:Ft===22?3294041:e?12036496:s?6658375:r?5804869:a?11577755:[3650960,15898709,6863698][o];Sl=rf(se,Qt,u);let d=t?.({profile:i,at:se,point:Re,box:h,add:l,path:fn,length:Qt,n:u,roadMesh:Sl,night:Q.night});Qr=d?.walls,eo=Q.rain?.78:1;let x=[];if(Va=J0(se,Re,Qt,u,Pa(Q.setup),[34,31,28][Q.setup]*eo,i?g=>vn(i,g).edge:null),Mf(),a)z0({box:h,add:l,at:se,point:Re,path:fn,length:Qt});else{let{ys:g,step:v,left:y,top:_,cols:w,rows:A}=Y0(fn),T=new Tn(w*v,A*v,w,A);T.rotateX(-bn/2).translate(y+w*v/2,0,_+A*v/2);let I=T.attributes.position;for(let S=0;S<g.length;S++)I.setY(S,n&&Ft!==14?Math.min(g[S],-2):g[S]);T.computeVertexNormals(),l(T,p,0,0,0)}let m=s?R0({box:h,add:l,at:se,point:Re,path:fn,gradeAt:ys,length:Qt}):null;if(r&&N0({at:se,point:Re,path:fn,box:h,add:l,gradeAt:ys}),Ft===4){h(-60,0,-22,380,.03,18,5593195),h(-60,5,-36,360,10,14,13883884);for(let g=0;g<36;g++){let v=115-g*10;h(v,2,-28.9,8,4,.2,2567234),h(v,7,-28.9,9.7,3,.2,2115691),h(v,5,-28,10,1,2,15940917),h(v,9,38,.7,18,.7,4412534)}for(let g=0;g<12;g++)h(-60,1+g*.97,17+g*1.9,360,1.1,2,[15020611,15838754,2442649][Math.floor(g/4)]);h(-60,18,28,370,.6,28,Sn),h(-60,17.4,14,370,1,.5,14889272)}for(let g=0;g<u;g++){let _=function(S,M,C,D=0,U=0,B=0){let W=new de().setFromPoints([Re(v,S,-U),Re(y,M,-B),Re(y,S,-U),Re(v,S,-U),Re(v,M,-B),Re(y,M,-B)]);W.computeVertexNormals(),l(W,C,0,D,0)},v=se(Qt*g/u),y=se(Qt*(g+1)/u);if((Q.night||n)&&g%10===0&&!(Ft===27&&Math.abs(g*Qt/u-4580)<40)&&!(Ft===22&&g*Qt/u>2745&&g*Qt/u<2850)&&!(Ft===9&&Math.abs(g*Qt/u-2323)<35)&&!(a&&g*Qt/u>1540&&g*Qt/u<1900))for(let S of n?[-1,1]:[g%20?1:-1]){let M=n?vn(i,g*Qt/u)[S===1?"right":"left"]+1:12.6,C=Re(v,S*M);h(C.x,C.y+4.4,C.z,.21,8.8,.21,6649482);let D=Re(v,S*(M-1.6),8.9+v.bank*S*1.6);x.push({p:D,h:v.h})}let w=s&&E0(g*Qt/u);{let S=w?13020545:r&&(g*Qt/u>850&&g*Qt/u<1210||g*Qt/u>6450)?2454881:p;w?(_(-15,-10.65,S),_(10.65,15,S),_(-10.65,-9.45,35154),_(9.45,10.65,35154)):(_(-15,i?-9.76:-9.45,S),_(i?9.76:9.45,15,S)),a?(_(-15,-15,9010546,0,58,0),_(15,15,9010546,0,0,58)):xs[Ft]==="Suzuka"&&g/u>.66&&Math.hypot(v.x-610,v.z+633)<85?(_(15,-15,3487818,-.55),_(-15,-15,3487818,0,.55,0),_(15,15,3487818,0,0,.55)):(_(-25,-15,p,0,12,0),_(15,25,p,0,0,12))}let A=Q.night?[6910605,6581896,5529208,4674668,4279140,3950174][Math.min(g%10,10-g%10)]:0,T=a&&g*Qt/u>1540&&g*Qt/u<1900?2434873:Q.night?Ft===22?5724277:e?6450825:A:Q.rain?3358289:4277336,I=!s&&!r&&g%3===0?11250619:T;if(d){d.road.segment(g,v,y,T);continue}if(v.bank||y.bank)for(let S=0;S<4;S++)_(-3.93+S*1.965,-3.93+(S+1)*1.965,T);else _(-3.93,3.93,T);for(let S of[-1,1]){let M=function(q,z,et){S<0?_(-z,-q,et):_(q,z,et)};M(3.93,4.07,I),w?(M(4.07,8.05,T),M(8.05,8.34,35154)):M(4.07,8.34,T),M(8.34,8.52,Sn),M(8.52,Ia,g%2?r?16763928:Sn:16004164);let C=Re(v,S*13);if(Ft>=5&&fn.some(q=>(q.x-C.x)**2+(q.z-C.z)**2<121&&Math.abs(q.y-C.y)<4))continue;let D=Re(y,S*13),U=D.x-C.x,B=D.z-C.z,W=D.y-C.y;if(h((C.x+D.x)/2,(C.y+D.y)/2+.39,(C.z+D.z)/2,Math.hypot(U,W,B)+.12,1.08,.45,s?[35154,Sn,14095918][Math.floor(g/4)%3]:r?g%10<5?14953776:16763670:g%6<3?Sn:a?14229562:2503767,Math.atan2(W,Math.hypot(U,B)),Math.atan2(-B,U)),a){g%2===0&&h(C.x,C.y+2.35,C.z,.15,3,.15,3950166);for(let q of[1.35,3.8])h((C.x+D.x)/2,(C.y+D.y)/2+q,(C.z+D.z)/2,Math.hypot(U,W,B)+.12,.08,.08,5594992,Math.atan2(W,Math.hypot(U,B)),Math.atan2(-B,U));continue}if(xs[Ft]==="Suzuka"&&g/u>.66&&Math.hypot(v.x-610,v.z+633)<150)continue;let V=Pl(se(Qt*g/u+18).h-v.h);if(g%2===0&&V*S>.21){h(C.x,C.y+1.85,C.z,.18,2,2.7,ye,0,v.h);for(let q of[-1,1])h(C.x+.14*Ze(v.h),C.y+1.85+q*.39,C.z-.14*$e(v.h),.12,.32,1.45,16767764,0,v.h,q*S*.68)}else!s&&g%15===0&&(h(C.x,C.y+2.4,C.z,.14,4.8,.14,ye),h(C.x,C.y+3.8,C.z,.28,2.4,1.15,g%2?16722005:16768039,0,v.h),h(C.x,C.y+4,C.z,.31,.48,1.17,Sn,0,v.h));if(!s&&!r&&g%7===0&&!(Ft===4&&v.x<140&&v.x>-260&&Math.abs(v.z)<1)){if(C=Re(v,S*(19+8*$e(g))),fn.some(z=>(z.x-C.x)**2+(z.z-C.z)**2<225))continue;let q=5+3*Ze(g);if(h(C.x,C.y+q/2,C.z,.52,q,.52,7684149),Ft===0)for(let z=0;z<6;z++)l(new he(1,5,4),z%2?33633:44146,C.x+1.9*Ze(z*bn/3),C.y+q,C.z-1.9*$e(z*bn/3),-1.75,z*bn/3);else l(new he(2.6,q+3,6),Ft===1?13129008:25158,C.x,C.y+q*.84,C.z)}}if(!s&&!r&&!a&&g%16===0){let S=Re(v,-70),M=25+24*$e(g);if(fn.some(C=>Math.hypot(C.x-S.x,C.z-S.z)<48))continue;l(new he(31,M+20,7),[6579105,12011314,5470112][o],S.x,S.y+M/2,S.z)}}for(let g=0;g<24;g++)for(let v=0;v<2;v++)h(v*.75,se(-v*.75).y+.025,g*.75-8.625,.75,.02,.75,(g+v)%2?Sn:ye,-Math.atan(ys(0)));if(!i){for(let g of[-1,1])h(0,4,11*g,1,8,1,ye);h(0,8,0,1,2.4,23,ye);for(let g=-9;g<=9;g++)h(0,8,g,1.04,1,1,g%2?Sn:16759332)}d?.road.finish(),ei=f(),d?.attach(ei),Dl=m?.(ei),r&&F0(ei,se),a&&k0(ei,se),ei.add(Va),K0(ei,x),Rn.add(ei),Rn.fog=Ft===44?new _i(12640764,110,610):n?new _i(11395313,90,375):s?new _i(13821685,90,430):r?new _i(11392238,105,535):new _i([16764609,16767892,12381439][o],55,265),document.body.style.background="linear-gradient("+["#218ff5,#83e6ff 20%,#ffcec1","#ff8542,#ffbe55 20%,#ffdb94","#288af0,#7fceff 20%,#bcecff"][o]+" 36%)",yt("#rain").hidden=!Q.rain,(Q.night||Q.rain)&&(Rn.fog=new _i(Q.night?1120561:9676988,35,Q.rain?182:n?470:290),document.body.style.background=Q.night?"linear-gradient(#05071b,#18294e 33%,#111931 55%)":"linear-gradient(#40546c,#93a8bc 40%)",mr.intensity=Q.night?n?1.38:.78:1.15,mr.color.set(Q.night?11389695:14740991),Rl.intensity=Q.night?n?1.52:1.12:1.65,ei.material.roughness=Q.rain?.28:.65)}var Sf=0,wl=!1,Ul=!1;function t6(){return window.isSecureContext?wl?"Sensor \xB7 Permiso denegado":window.DeviceMotionEvent?xr&&dn?"Sensor activo \xB7 "+Math.round(bs*100)+" %":Ul?"Levanta la tablet como un volante":dn?"Sin lecturas \xB7 Revisa permisos":"Conexi\xF3n segura \xB7 Prueba el sensor en pista":"Sensor no disponible":""}function bf(i){if(!dn||Hn)return;let t=ef(i.accelerationIncludingGravity,screen.orientation?.angle??window.orientation??0,so,Q.sens,Q.reverse);Ul=!t&&Number.isFinite(i.accelerationIncludingGravity?.x),t&&(so=t.center,bs=t.value,Sf=performance.now(),xr||(xr=!0))}window.addEventListener("devicemotion",bf);async function e6(){yt("#start").disabled=!0;try{fr??=new AudioContext,fr.resume(),Ft===7&&Q.sound&&(ro=I0(fr)),gs||(gs=fr.createOscillator(),pr=fr.createGain(),pr.gain.value=0,gs.type="triangle",gs.connect(pr).connect(fr.destination),gs.start())}catch{}try{window.DeviceMotionEvent?.requestPermission&&(wl=await DeviceMotionEvent.requestPermission()!=="granted")}catch{wl=!0}Ul=!1,dn=!0,Hn=!1,en={},so=null,xr=!1,bs=0;for(let i of[Ss,El,yt("header"),yt("footer")])i.hidden=!0;mf.hidden=!1,Ie.clearViewOffset(),Ie.fov=65,Ie.updateProjectionMatrix(),Qm(),tn=yl(no[Q.color],!0,!0),Ba=Ym(),tn.add(Ba),Ms=j0(tn,no[Q.color]),Ms.pair.visible=Q.mirror,Rn.add(tn),gf(),Gn=ii.slice(1).map((i,t)=>{let e=yl(i.color,!1);return Rn.add(e),{id:t+1,m:e,power:af(t+1,ii.length-1)}}),Af()}var Al;function wf(){return[it,...Gn].sort((i,t)=>(i.finish??1/0)-(t.finish??1/0)||t.d-i.d)}function n6(){if(Ne<Al)return;Al=Ne+.15;let i=wf(),t=i.indexOf(it);yt("#rank").textContent=t+1+"\xBA",yt("#tower").innerHTML=i.map((e,n)=>{if(n&&Math.abs(n-t)>1)return"";let s=e.laps.at(-1),r=n?M0(v0(i[n-1],e,Ne)):s?gr(s.duration):"L\xEDder";return`<div class="${e===it?"mine":""}"><b>${n+1}</b><strong style="border-color:${ii[e.id].color}">${ii[e.id].code}</strong><span>${r}</span></div>`}).join("")}function Af(){Al=0,cancelAnimationFrame(Ll),en={},so=null,bs=0,Hn=!1,it={d:-6-4*Gn.length,k:100,m:nn,id:0,roll:0},Tf(Gn.length%2?2.6:-2.6),Gn.forEach((i,t)=>Object.assign(i,f0(),{d:-5-t*4,l:t%2?2.6:-2.6,speed:0,touching:!1}));for(let i of[it,...Gn])y0(i,Yi*Qt);yt("#split").textContent="",Ne=0,dr=3,io=performance.now(),Nl(io)}var xl={KeyW:"gas",KeyS:"brake",KeyA:"left",KeyD:"right",ArrowUp:"gas",ArrowDown:"brake",ArrowLeft:"left",ArrowRight:"right",Space:"boost"};function i6(i){if(!dn||Hn)return;if(i.code==="Escape"&&i.type==="keydown")return ao();let t=xl[i.code];t&&(i.preventDefault(),en[i.code]=i.type==="keydown",en[t]=Object.keys(xl).some(e=>xl[e]===t&&en[e]))}window.onkeydown=window.onkeyup=i6;for(let i of["gas","brake","boost"]){let t=yt("#"+i);t.onpointerdown=e=>{t.setPointerCapture(e.pointerId),en[i]=!0},t.onlostpointercapture=()=>en[i]=!1}function Tf(i){let t=se(it.d),e=Re(t,i);Object.assign(it,{x:e.x,z:e.z,h:t.h,l:i,wheel:0,speed:0,blocked:!1})}function s6(){!dn||Hn||Tf(0)}yt("#recover").onclick=s6;function r6(i){Ne+=i;let t=se(it.d).bank,e=en.left?-1:en.right?1:bs,n=en.boost&&it.k>0&&!en.brake&&it.speed>=0;it.k=Da(it.k+i*(n?-27:en.brake&&it.speed>0?13:1.6),0,100);let s=Pa(Q.setup)+(n?22:0);if(it.speed=pl(it.speed,{gas:en.gas,brake:en.brake,boost:n},of(it,Sl),s,i,1,eo),it.speed!==0){let p=9.81*ys(it.d)*Ze(it.h-se(it.d).h);it.speed=Math.sign(it.speed)*Math.max(0,Math.abs(it.speed)-Math.sign(it.speed)*p*i)}it.profile=Q.sens;let{x:r,z:a,h:o,l:c,d:l}=it;nf(it,e,Q.setup,i,eo,t);let h=sf(it,se);(Qr?rl(it,Qr):Math.abs(it.l)>11.5-1.6*Math.abs($e(it.h-h.h)))?Object.assign(it,{x:r,z:a,h:o,l:c,d:l,speed:0,blocked:!0}):it.speed!==0&&(it.blocked=!1),it.roll=(it.roll+it.speed*i/.39)%(2*bn),cl(it,l,Ne,i),ml(it.laps,l,it.d,Qt,Ne,i,Yi);let f=Ft===21?Gn.slice().sort((p,d)=>d.d-p.d):Gn,u;for(let p of f){let d=0,x=0;for(let w=0;w<95;w+=18){let A=Pl(se(p.d+w+21).h-se(p.d+w).h);w===0&&(x=A),d=Math.max(d,Math.abs(A)*(1-w/150))}p.speed=cf(p.speed,Q.setup,Q.level,d0(p,d),ys(p.d),i,p.power,eo,Ft===20||Ft===15||Ft===5?se(p.d).bank:0);let m=p.d,g=Na?(p.d+Qt)%Qt:0,v=Ft===21&&g>2490&&g<2820;if(Ft===21&&g>2150&&g<2820&&u){let w=u.d-p.d-6;p.speed=Math.min(p.speed,Math.max(0,w/i))}p.d+=i*p.speed,cl(p,m,Ne,i);let y=Na?vn(Na,g).edge:7.6,_=Math.min(5.4,y-1.6);if(p0(p,Gn,it,x,_,i),lf(it,p,Ne),v){let w=3.6*Math.max(0,1-Math.min(g-2490,2820-g)/85),A=Math.min(_,w+.45);p.l=Da(p.l,-A,A),Math.abs(p.d-it.d)<4.85&&Math.abs(p.l-it.l)<2.13&&(p.l=Da(it.l+(it.l>0?-2.17:2.17),-2.2,2.2))}if(Qr&&Math.abs(p.l)>2.1){let w=se(p.d),A=Re(w,p.l);A.h=w.h,A.d=p.d,rl(A,Qr)&&(p.l=Math.sign(p.l)*2)}u=p,p.finish||(ml(p.laps,m,p.d,Qt,Ne,i,Yi),p.laps.length===Yi&&(p.finish=p.laps.at(-1).end))}}function Nl(i){if(Hn||!dn)return;xr&&i-Sf>650&&(xr=!1,bs=0);let t=Math.min(.15,(i-io)/1e3);if(io=i,dr>0)dr-=t;else for(;t>0;)r6(Math.min(t,.016)),t-=.016;for(let n of[it,...Gn]){let s=se(n.d),r=n===it?it.h-s.h:0,a=ys(n.d)+(s.bank?n.l*(se(n.d+4).bank-se(n.d-4).bank)/8:0);n.m.rotation.order="YXZ",n.m.rotation.x=Math.atan(s.bank*Ze(r)+a*$e(r)*(s.bank?1:0)),n.m.rotation.z=-Math.atan(a*Ze(r)-s.bank*$e(r)),bl[n.id].setAttribute("cx",s.x),bl[n.id].setAttribute("cy",s.z),n===it?(nn.position.set(it.x,s.y+s.bank*it.l,it.z),nn.rotation.y=it.h):(n.m.position.copy(Re(s,n.l)),n.m.rotation.y=s.h-Math.atan2(n.lateral,Math.max(14,n.speed)))}if(Q.cockpit){tn.position.copy(nn.position),tn.rotation.copy(nn.rotation);for(let o of tn.userData.frontTyres)o.rotation.y=u0(it.wheel,it.speed,Math.sign(o.position.z)),o.rotation.z=it.roll;Ba.rotation.x=-it.wheel*1.05;let n=Math.min(8,1+Math.floor(Math.abs(it.speed)/11)),s=[0,6,91,79,102,109,125,7,127][n];Ba.children.forEach((o,c)=>o.visible=!!(s&1<<c));let r=ys(it.d,8)*Ze(it.h-se(it.d).h);se(it.d).bank||(tn.rotation.z=-Math.atan(r)),Ie.position.set(.74,1.47,0).applyQuaternion(tn.quaternion).add(tn.position);let a=Zm.set(-9.26,-.55,0).applyQuaternion(tn.quaternion).add(tn.position);Ie.up.set(0,1,0).applyQuaternion(tn.quaternion),Ie.lookAt(a)}else Ie.up.set(0,1,0),Ie.position.set(it.x+9*Ze(it.h),4.2+se(it.d-9).y+se(it.d-9).bank*it.l,it.z-9*$e(it.h)),Ie.lookAt(it.x-10*Ze(it.h),.53+se(it.d+10).y+se(it.d+10).bank*it.l,it.z+10*$e(it.h));Dl?.(Ne-dr),ro?.update(it.d%Qt,Ne),yt("#lap").textContent=Math.min(Yi,it.laps.length+1)+"/"+Yi;let e=it.laps.at(-1);yt("#timer").textContent=gr(Ne-(e?.end??0)),yt("#split").hidden=!e||Ne-e.end>6,e&&(yt("#split").textContent="V"+it.laps.length+" \xB7 "+gr(e.duration)),n6(),yt("#speed").textContent=(it.speed<0?"R ":"")+Math.round(Math.abs(it.speed)*3.6),qm.textContent=dr>0?Math.ceil(dr):Ne<.8?"\xA1YA!":"",yt("#boost").style.setProperty("--k",it.k+"%"),gs&&(gs.frequency.value=64+Math.abs(it.speed)%23*5+Math.abs(it.speed)*1.7,pr.gain.value=Q.sound?.055:0),Q.mirror&&Q.cockpit&&Ms.update(Fa,Rn,nn,Va),Q.rain&&i-pf>33&&(Q0(yt("#rain"),i/1e3,Math.abs(it.speed)),pf=i),oo(),it.d>=Qt*Yi?o6():Ll=requestAnimationFrame(Nl)}function Ef(){Hn=!0,en={},pr&&(pr.gain.value=0),ro?.mute()}function ao(){Ef(),Pe.innerHTML="<h2>Pausa</h2><p>Centra la tablet para recalibrar.</p>"+Ge("resume","Reanudar")+Ge("restart","Reiniciar carrera","wide")+Ge("pauseFull","Pantalla completa","wide")+Ge("camera",Q.cockpit?"Ver desde atr\xE1s":"Ver desde el cockpit","wide")+Ge("reverse",Q.reverse?"Giro invertido":"Giro normal","wide")+Ge("exit","Salir al garaje","wide"),yt("#pauseFull").onclick=()=>vs(!0),_r(),yt("#restart").onclick=()=>{Pe.close(),vs(),Af()},yt("#resume").onclick=()=>{Pe.close(),vs(),so=null,bs=0,Hn=!1,io=performance.now(),Ll=requestAnimationFrame(Nl)},yt("#camera").onclick=()=>{Q.cockpit=!Q.cockpit,Cn(),gf(),yt("#resume").click()},yt("#reverse").onclick=()=>{Q.reverse=!Q.reverse,Cn(),yt("#reverse").textContent=Q.reverse?"Giro invertido":"Giro normal"},yt("#exit").onclick=Cf,Pe.showModal()}yt("#pause").onclick=ao;Pe.oncancel=i=>{dn&&i.preventDefault()};document.onvisibilitychange=()=>{document.hidden&&dn&&!Hn&&ao(),document.hidden||_r()};function o6(){Ef(),Ne=it.laps.at(-1).end,it.finish=Ne;let i=wf(),t=i.indexOf(it)+1,e=_f(Ft);Q.best[e]=Math.min(Q.best[e]||1/0,Ne);let n=t+"\xBA puesto",s=xs[Ft]+" \xB7 "+gr(Ne)+'<div class="splits">'+it.laps.map((r,a)=>"<span>V"+(a+1)+" <em>"+gr(r.duration)+"</em></span>").join("")+"</div>";if(ni){let r=Q.seasons[Q.level]??={round:0,calendar:za,points:ii.map(()=>0)};i.forEach((o,c)=>r.points[o.id]+=[25,18,15,12,10,8][c]),r.round++;let a=ii.map(({name:o},c)=>({name:o,p:r.points[c]})).sort((o,c)=>c.p-o.p);s+="<label>Temporada \xB7 "+r.round+"/5</label>"+a.map(o=>"<div class=row><span>"+o.name+"</span><em>"+o.p+" pts</em></div>").join(""),r.round===5&&(Q.series[Q.level]=((Q.series[Q.level]||0)+1)%8,n=a.findIndex(o=>o.name==="T\xFA")+1+"\xBA en temporada",s=t+"\xBA \xB7 "+s,delete Q.seasons[Q.level])}Cn(),Pe.innerHTML="<h2>"+n+"</h2>"+s+Ge("exit","Continuar"),yt("#exit").onclick=()=>{Cf(),Ha()},Pe.showModal()}function Cf(){Pe.close(),dn=!1,window.addEventListener("devicemotion",bf),Ms.dispose(),Ms=null,Ua(tn),nn.visible=!0,nn.rotation.set(0,0,0,"XYZ"),Ie.up.set(0,1,0),mr.intensity=2.25,mr.color.set(16772566),Rl.intensity=1.7,ro?.dispose(),ro=null,Dl=null,Ua(ei),Gn.forEach(i=>Ua(i.m)),nn.position.set(0,0,0),nn.rotation.y=0,Rn.fog=Rn.background=null,mf.hidden=!0;for(let i of[Ss,El,yt("header"),yt("footer")])i.hidden=!1;Ga(),oo()}var _l=document.documentElement,qi=yt("#fullscreen"),Fl=yt("#restoreFull");Fl.innerHTML=qi.innerHTML;Fl.onclick=()=>vs(!0);window.addEventListener("pageshow",_r);window.addEventListener("focus",_r);var _s=()=>document.fullscreenElement||document.webkitFullscreenElement,Tl=navigator.standalone||matchMedia("(display-mode: standalone)").matches;async function Rf(){try{await screen.orientation?.lock?.("landscape")}catch{}}yt("#rotate").onclick=()=>_s()||Tl?Rf():vs();matchMedia("(orientation: portrait)").addEventListener("change",i=>{i.matches&&dn&&!Hn&&ao()});function _r(){(_s()||Tl)&&Rf();let i=!!_s()||matchMedia("(display-mode: fullscreen)").matches;Fl.hidden=i,yt("#pauseFull")&&(yt("#pauseFull").hidden=i),qi.hidden=!!Tl,qi.title=_s()?"Salir de pantalla completa":"Pantalla completa",qi.setAttribute("aria-label",qi.title),qi.setAttribute("aria-pressed",String(!!_s())),requestAnimationFrame(Il)}async function vs(i=!1){if(!(_s()||matchMedia("(display-mode: fullscreen)").matches))try{await(_l.requestFullscreen||_l.webkitRequestFullscreen).call(_l,{navigationUI:"hide"})}catch{if(i){if(Pe.open&&yt("#pauseFull")){yt("#pauseFull").textContent="El navegador no lo permite";return}if(dn&&!Hn){ao(),yt("#pauseFull").textContent="El navegador no lo permite";return}Pe.innerHTML="<h2>Pantalla completa</h2><p>El navegador no ha permitido la pantalla completa. Prueba a a\xF1adir el juego a la pantalla de inicio y abrirlo desde su icono.</p>"+Ge("closeFull","Volver"),yt("#closeFull").onclick=()=>Pe.close(),Pe.showModal()}}}document.addEventListener("click",i=>{qi.contains(i.target)||vs()},{capture:!0,once:!0});qi.onclick=()=>{_s()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):vs(!0)};for(let i of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(i,_r);_r();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
